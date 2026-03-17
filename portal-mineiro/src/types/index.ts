// ============================================
// PORTAL MINEIRO ENDIAMA - Type Definitions
// ============================================

export type StatusType = 'ativo' | 'inativo' | 'manutencao' | 'suspenso' | 'critico';
export type SeverityType = 'critico' | 'alto' | 'medio' | 'baixo' | 'info';
export type RoleType = 'admin' | 'gestor' | 'operador' | 'analista' | 'visualizador';
export type ModuleType = 'dashboard' | 'operacoes' | 'minas' | 'mapa' | 'alertas' | 'relatorios' | 'utilizadores' | 'auditoria' | 'sap' | 'configuracoes';

export interface Mine {
  id: string;
  name: string;
  province: string;
  status: StatusType;
  operator: string;
  type: 'aluvionar' | 'kimberlito' | 'industrial' | 'artisanal';
  coordinates: [number, number]; // [lat, lng]
  productionAvg: number; // carats/day
  riskLevel: 'baixo' | 'medio' | 'alto';
  area: number; // km²
  depth?: number; // meters
  workers: number;
  concessionNumber: string;
  startYear: number;
  description: string;
  province_code: string;
}

export interface ProductionRecord {
  date: string;
  mineId: string;
  carats: number;
  revenue: number; // USD
  quality: 'gem' | 'near-gem' | 'industrial';
  shift: 'manha' | 'tarde' | 'noite';
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: SeverityType;
  mineId?: string;
  mineName?: string;
  createdAt: string;
  status: 'pendente' | 'reconhecido' | 'resolvido';
  category: 'producao' | 'seguranca' | 'equipamento' | 'ambiental' | 'financeiro' | 'sistema';
  assignedTo?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: RoleType;
  department: string;
  status: 'ativo' | 'inativo' | 'suspenso';
  lastLogin: string;
  createdAt: string;
  avatar?: string;
  permissions: string[];
  mineAccess: string[];
}

export interface Report {
  id: string;
  title: string;
  category: 'producao' | 'financeiro' | 'operacional' | 'auditoria' | 'ambiental';
  format: 'PDF' | 'Excel' | 'CSV';
  status: 'gerado' | 'agendado' | 'processando' | 'erro';
  createdAt: string;
  scheduledAt?: string;
  generatedBy: string;
  size?: string;
  period: string;
}

export interface AuditLog {
  id: string;
  user: string;
  userId: string;
  action: string;
  module: string;
  detail: string;
  ip: string;
  timestamp: string;
  status: 'sucesso' | 'falha' | 'aviso';
}

export interface KPICard {
  id: string;
  title: string;
  value: string | number;
  unit?: string;
  change: number; // percentage
  changeLabel: string;
  trend: 'up' | 'down' | 'stable';
  icon: string;
  color: string;
}

export interface SAPModule {
  id: string;
  name: string;
  code: string;
  description: string;
  status: 'conectado' | 'desconectado' | 'sincronizando' | 'erro';
  lastSync: string;
  recordsSync: number;
  category: 'MM' | 'PM' | 'FI-CO' | 'BI' | 'HR' | 'SD';
}

export interface NavItem {
  id: ModuleType;
  label: string;
  icon: string;
  path: string;
  badge?: number;
  children?: NavItem[];
}

export interface ChartDataPoint {
  label: string;
  value: number;
  secondary?: number;
}

export interface OperationCard {
  id: string;
  mineId: string;
  mineName: string;
  province: string;
  todayProduction: number;
  targetProduction: number;
  equipmentActive: number;
  equipmentTotal: number;
  stockLevel: number; // percentage
  performanceIndex: number; // percentage
  shift: string;
  supervisor: string;
  status: StatusType;
}
