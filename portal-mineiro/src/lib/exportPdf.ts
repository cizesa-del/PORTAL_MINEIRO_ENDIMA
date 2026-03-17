'use client';

import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type React from 'react';
import { KPI_DATA, OPERATIONS_DATA, ALERTS_DATA } from '@/data/mock';

// ─── A4 constants (mm) ────────────────────────────────────────────────────────
const PW      = 210;          // page width
const PH      = 297;          // page height
const ML      = 14;           // horizontal margin
const CW      = PW - ML * 2;  // content width = 182 mm


// ─── Logo ─────────────────────────────────────────────────────────────────────

async function fetchLogoDataUrl(): Promise<string | null> {
  try {
    const res = await fetch('/logo_horizontal.png');
    if (!res.ok) return null;
    const blob = await res.blob();
    return new Promise<string | null>(resolve => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror  = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

// ─── Chart capture ────────────────────────────────────────────────────────────

async function captureElement(
  el: HTMLElement,
): Promise<{ dataUrl: string; width: number; height: number } | null> {
  try {
    const canvas = await html2canvas(el, {
      scale           : 2,
      useCORS         : true,
      backgroundColor : '#ffffff',
      logging         : false,
      allowTaint      : true,
      imageTimeout    : 0,
    });
    return { dataUrl: canvas.toDataURL('image/png'), width: canvas.width, height: canvas.height };
  } catch {
    return null;
  }
}

// ─── Safe text helper ─────────────────────────────────────────────────────────
// jsPDF Helvetica uses WinAnsi encoding — replace chars outside that range
// (▲ ▼ — … are the main offenders) with safe ASCII equivalents.

function safe(text: string): string {
  return text
    .replace(/▲/g, '(+)')
    .replace(/▼/g, '(-)')
    .replace(/→/g, '(=)')
    .replace(/—/g,  '-')
    .replace(/–/g,  '-')
    .replace(/…/g,  '...')
    .replace(/·/g,  '|')
    .replace(/•/g,  '*');
}

// ─── Header (25 mm tall) ──────────────────────────────────────────────────────

function drawHeader(pdf: jsPDF, logo: string | null, period: string): void {
  // Main green bar
  pdf.setFillColor('#1a5c2a');
  pdf.rect(0, 0, PW, 25, 'F');

  // Bottom accent stripe
  pdf.setFillColor('#2d7a40');
  pdf.rect(0, 23, PW, 2, 'F');

  // Logo — placed left, vertically centred in the bar
  let textX = ML;
  if (logo) {
    try {
      pdf.addImage(logo, 'PNG', ML, 3.5, 16, 16);
      textX = ML + 20;
    } catch {
      // logo failed — text-only fallback
    }
  }

  // Company name
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(11);
  pdf.setTextColor('#ffffff');
  pdf.text('PORTAL MINEIRO ENDIAMA E.P.', textX, 11.5);

  // Sub-title
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(7.5);
  pdf.setTextColor('#c8e6c9');
  pdf.text('Relatorio Executivo de Operacoes Mineiras', textX, 18.5);

  // Right — period + timestamp
  const now  = new Date();
  const date = now.toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const time = now.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
  pdf.setFontSize(7);
  pdf.setTextColor('#c8e6c9');
  pdf.text(`Periodo: ${period}`, PW - ML, 11, { align: 'right' });
  pdf.text(`Emitido: ${date} as ${time}`, PW - ML, 18, { align: 'right' });
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function drawFooter(pdf: jsPDF, page: number, total: number): void {
  const fy = PH - 8;

  pdf.setDrawColor('#c8e6c9');
  pdf.setLineWidth(0.4);
  pdf.line(ML, fy - 4, PW - ML, fy - 4);

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(6.5);
  pdf.setTextColor('#7a9b7e');
  pdf.text(
    'ENDIAMA E.P. - Empresa Nacional de Diamantes de Angola | Portal Mineiro ENDIAMA E.P. | Documento Confidencial',
    ML,
    fy,
  );
  pdf.text(`Pagina ${page} de ${total}`, PW - ML, fy, { align: 'right' });
}

// ─── Section title bar ────────────────────────────────────────────────────────

function drawSectionTitle(pdf: jsPDF, title: string, y: number): number {
  const H = 8;
  pdf.setFillColor('#f0f7f1');
  pdf.setDrawColor('#d9eedd');
  pdf.setLineWidth(0.3);
  pdf.rect(ML, y, CW, H, 'FD');

  // Left accent bar
  pdf.setFillColor('#1a5c2a');
  pdf.rect(ML, y, 3, H, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(7.5);
  pdf.setTextColor('#1a2e1c');
  pdf.text(safe(title), ML + 6, y + 5.5);

  return y + H;
}

// ─── KPI grid — 2 rows x 3 cols ──────────────────────────────────────────────

function drawKpiGrid(pdf: jsPDF, y: number): number {
  const colW = CW / 3;
  const rowH = 20;
  const gap  = 2;

  KPI_DATA.forEach((kpi, i) => {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const x   = ML + col * colW;
    const ky  = y + row * (rowH + gap);

    const trendColor =
      kpi.trend === 'up'   ? '#1a5c2a' :
      kpi.trend === 'down' ? '#ef4444' : '#6b7280';

    // Card background + border
    pdf.setFillColor('#ffffff');
    pdf.setDrawColor('#e8f0e9');
    pdf.setLineWidth(0.3);
    pdf.roundedRect(x + 1, ky, colW - 2, rowH, 1.5, 1.5, 'FD');

    // Top colour accent
    pdf.setFillColor(trendColor);
    pdf.rect(x + 1, ky, colW - 2, 1.5, 'F');

    // Value
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(11);
    pdf.setTextColor('#1a2e1c');
    const valStr = kpi.unit ? `${kpi.value} ${kpi.unit}` : String(kpi.value);
    pdf.text(safe(valStr), x + 4, ky + 9.5);

    // Label
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(6.5);
    pdf.setTextColor('#4a6b4e');
    pdf.text(safe(kpi.title), x + 4, ky + 14.5);

    // Trend line — ASCII-safe arrows
    const arrow  = kpi.trend === 'up' ? '(+)' : kpi.trend === 'down' ? '(-)' : '(=)';
    const change = `${arrow} ${Math.abs(kpi.change)}%  ${safe(kpi.changeLabel)}`;
    pdf.setFontSize(5.5);
    pdf.setTextColor(trendColor);
    pdf.text(change, x + 4, ky + rowH - 1.5);
  });

  return y + 2 * (rowH + gap) + 2;
}

// ─── Insert chart image with capped height ────────────────────────────────────

function addChartImage(
  pdf    : jsPDF,
  capture: { dataUrl: string; width: number; height: number } | null,
  y      : number,
  maxH   = 65,
): number {
  if (!capture) return y + 4;
  const ratio = capture.height / capture.width;
  const imgH  = Math.min(CW * ratio, maxH);
  pdf.addImage(capture.dataUrl, 'PNG', ML, y, CW, imgH);
  return y + imgH + 4;
}

// ─── Alerts table ─────────────────────────────────────────────────────────────

function drawAlertsTable(pdf: jsPDF, y: number): number {
  const rowH = 11;

  const sevColor: Record<string, string> = {
    critico: '#ef4444', alto: '#f97316', medio: '#f59e0b', baixo: '#3b82f6', info: '#10b981',
  };
  const statusLabel: Record<string, string> = {
    pendente: 'Pendente', reconhecido: 'Reconhecido', resolvido: 'Resolvido',
  };
  const statusColor: Record<string, string> = {
    pendente: '#d97706', reconhecido: '#2563eb', resolvido: '#16a34a',
  };

  // Table column header
  pdf.setFillColor('#f0f7f1');
  pdf.setDrawColor('#d9eedd');
  pdf.setLineWidth(0.3);
  pdf.rect(ML, y, CW, 7, 'FD');
  pdf.setFillColor('#1a5c2a');
  pdf.rect(ML, y, 3, 7, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(6.5);
  pdf.setTextColor('#1a5c2a');
  pdf.text('TITULO', ML + 8, y + 4.8);
  pdf.text('CATEGORIA', ML + CW * 0.58, y + 4.8);
  pdf.text('ESTADO',    ML + CW * 0.76, y + 4.8);
  pdf.text('DATA',      ML + CW * 0.91, y + 4.8);
  y += 7;

  ALERTS_DATA.slice(0, 5).forEach((alert, i) => {
    const ry = y + i * rowH;

    pdf.setFillColor(i % 2 === 0 ? '#ffffff' : '#fafcfa');
    pdf.rect(ML, ry, CW, rowH, 'F');
    pdf.setDrawColor('#f0f4f1');
    pdf.line(ML, ry + rowH, ML + CW, ry + rowH);

    // Severity dot (use RGB integers)
    const sc = sevColor[alert.severity] || '#7a9b7e';
    pdf.setFillColor(
      parseInt(sc.slice(1, 3), 16),
      parseInt(sc.slice(3, 5), 16),
      parseInt(sc.slice(5, 7), 16),
    );
    pdf.circle(ML + 4.5, ry + rowH / 2, 1.5, 'F');

    // Title (truncate with ASCII ellipsis)
    const title = safe(
      alert.title.length > 40 ? alert.title.slice(0, 40) + '...' : alert.title,
    );
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7);
    pdf.setTextColor('#1a2e1c');
    pdf.text(title, ML + 8, ry + 7);

    // Category
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(6.5);
    pdf.setTextColor('#4a6b4e');
    pdf.text(safe(alert.category), ML + CW * 0.58, ry + 7);

    // Status
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(6.5);
    pdf.setTextColor(statusColor[alert.status] || '#7a9b7e');
    pdf.text(statusLabel[alert.status] || alert.status, ML + CW * 0.76, ry + 7);

    // Date
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(6);
    pdf.setTextColor('#7a9b7e');
    const d = new Date(alert.createdAt);
    pdf.text(
      d.toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit' }),
      ML + CW * 0.91,
      ry + 7,
    );
  });

  return y + 5 * rowH + 3;
}

// ─── Operations table ─────────────────────────────────────────────────────────

function drawOpsTable(pdf: jsPDF, y: number): number {
  const rowH    = 9;   // slightly compact to stay within page
  const headerH = 8;

  // Header bar
  pdf.setFillColor('#1a5c2a');
  pdf.rect(ML, y, CW, headerH, 'F');

  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(6.5);
  pdf.setTextColor('#ffffff');
  pdf.text('MINA',            ML + 4,           y + 5.5);
  pdf.text('PROVINCIA',       ML + CW * 0.27,   y + 5.5);
  pdf.text('PRODUCAO (ct)',   ML + CW * 0.52,   y + 5.5, { align: 'right' });
  pdf.text('PERFORMANCE',     ML + CW * 0.55,   y + 5.5);
  pdf.text('ESTADO',          ML + CW * 0.84,   y + 5.5);
  y += headerH;

  OPERATIONS_DATA.forEach((op, i) => {
    const ry = y + i * rowH;

    pdf.setFillColor(i % 2 === 0 ? '#ffffff' : '#fafcfa');
    pdf.rect(ML, ry, CW, rowH, 'F');
    pdf.setDrawColor('#f0f4f1');
    pdf.line(ML, ry + rowH, ML + CW, ry + rowH);

    // Mine name
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7);
    pdf.setTextColor('#1a2e1c');
    pdf.text(safe(op.mineName), ML + 4, ry + 6);

    // Province
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(6.5);
    pdf.setTextColor('#4a6b4e');
    pdf.text(safe(op.province), ML + CW * 0.27, ry + 6);

    // Production
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7);
    pdf.setTextColor('#1a5c2a');
    pdf.text(
      op.todayProduction.toLocaleString('pt-PT'),
      ML + CW * 0.52,
      ry + 6,
      { align: 'right' },
    );

    // Performance mini-bar
    const barX   = ML + CW * 0.55;
    const barW   = 26;
    const fillW  = (Math.min(op.performanceIndex, 100) / 100) * barW;
    const perfC  =
      op.performanceIndex >= 90 ? '#1a5c2a' :
      op.performanceIndex >= 70 ? '#f59e0b' : '#ef4444';

    pdf.setFillColor('#e8f0e9');
    pdf.roundedRect(barX, ry + 3, barW, 2.5, 1, 1, 'F');
    if (fillW > 0.5) {
      pdf.setFillColor(perfC);
      pdf.roundedRect(barX, ry + 3, fillW, 2.5, 1, 1, 'F');
    }
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(6.5);
    pdf.setTextColor(perfC);
    pdf.text(`${op.performanceIndex}%`, barX + barW + 2, ry + 6);

    // Status pill
    const sm =
      op.status === 'ativo'      ? { bg: '#f0fdf4', fg: '#16a34a', label: 'Activo'    } :
      op.status === 'manutencao' ? { bg: '#fffbeb', fg: '#d97706', label: 'Manutencao'} :
                                   { bg: '#fef2f2', fg: '#dc2626', label: 'Inactivo'  };
    pdf.setFillColor(sm.bg);
    pdf.roundedRect(ML + CW * 0.84, ry + 1.5, 22, 6, 1.5, 1.5, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(6);
    pdf.setTextColor(sm.fg);
    pdf.text(sm.label, ML + CW * 0.84 + 11, ry + 6, { align: 'center' });
  });

  return y + OPERATIONS_DATA.length * rowH + 3;
}

// ─── Main export ──────────────────────────────────────────────────────────────

export interface DashboardExportRefs {
  productionChart: React.RefObject<HTMLDivElement | null>;
  mineChart      : React.RefObject<HTMLDivElement | null>;
  revenueChart   : React.RefObject<HTMLDivElement | null>;
}

export async function exportDashboardPdf(
  refs  : DashboardExportRefs,
  period: string,
): Promise<void> {
  // Capture logo + 3 chart screenshots in parallel
  const [logo, prodCapture, mineCapture, revCapture] = await Promise.all([
    fetchLogoDataUrl(),
    refs.productionChart.current ? captureElement(refs.productionChart.current) : null,
    refs.mineChart.current       ? captureElement(refs.mineChart.current)       : null,
    refs.revenueChart.current    ? captureElement(refs.revenueChart.current)    : null,
  ]);

  const TOTAL_PAGES = 3;
  const page = { current: 1 };

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const now = new Date();
  const dateStr = now.toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit', year: 'numeric' });
  const timeStr = now.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });

  // ── PAGE 1 ── KPIs + Production chart + Mine chart ────────────────────────
  drawHeader(pdf, logo, period);

  let y = 29;

  // Intro line
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor('#4a6b4e');
  pdf.text(
    `Dashboard Executivo  |  ${safe(period)}  |  Emitido em ${dateStr} as ${timeStr}`,
    ML, y + 5,
  );
  y += 12;

  // KPIs
  y = drawSectionTitle(pdf, 'INDICADORES CHAVE DE PERFORMANCE (KPI)', y);
  y += 3;
  y = drawKpiGrid(pdf, y);
  y += 6;

  // Production daily chart
  y = drawSectionTitle(pdf, 'PRODUCAO DIARIA - ULTIMOS 30 DIAS (CARATS)', y);
  y += 3;
  y = addChartImage(pdf, prodCapture, y, 60);
  y += 2;

  // Mine distribution chart
  y = drawSectionTitle(pdf, 'DISTRIBUICAO DE PRODUCAO POR MINA', y);
  y += 3;
  y = addChartImage(pdf, mineCapture, y, 65);

  drawFooter(pdf, 1, TOTAL_PAGES);

  // ── PAGE 2 ── Revenue chart + Alerts ──────────────────────────────────────
  pdf.addPage();
  page.current = 2;
  drawHeader(pdf, logo, period);

  y = 29;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor('#4a6b4e');
  pdf.text(`Continuacao  |  Dashboard Executivo ENDIAMA E.P.  |  ${dateStr}`, ML, y + 5);
  y += 12;

  // Revenue chart
  y = drawSectionTitle(pdf, 'RECEITA MENSAL COMPARATIVA - 2026 vs 2025 (M USD)', y);
  y += 3;
  y = addChartImage(pdf, revCapture, y, 70);
  y += 5;

  // Alerts
  y = drawSectionTitle(pdf, 'ALERTAS RECENTES DO SISTEMA', y);
  y += 3;
  y = drawAlertsTable(pdf, y);

  drawFooter(pdf, 2, TOTAL_PAGES);

  // ── PAGE 3 ── Operations table ────────────────────────────────────────────
  pdf.addPage();
  page.current = 3;
  drawHeader(pdf, logo, period);

  y = 29;

  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(8);
  pdf.setTextColor('#4a6b4e');
  pdf.text(`Continuacao  |  Resumo Operacional  |  ${dateStr}`, ML, y + 5);
  y += 12;

  y = drawSectionTitle(pdf, 'RESUMO OPERACIONAL - ESTADO DAS MINAS', y);
  y += 3;
  drawOpsTable(pdf, y);

  drawFooter(pdf, 3, TOTAL_PAGES);

  // ── Save ──────────────────────────────────────────────────────────────────
  const fileDateStr = now.toISOString().split('T')[0];
  pdf.save(`relatorio-executivo-endiama-dashboard-${fileDateStr}.pdf`);
}
