'use client';
import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import {
  Eye, EyeOff, Lock, User, Gem, ArrowRight,
  Shield, BarChart3, Map, Info, CheckCircle2,
} from 'lucide-react';
import { useRouter } from 'next/navigation';

const DEMO_EMAIL    = 'admin@endiama.ao';
const DEMO_PASSWORD = 'Endiama@123';

// Mina a céu aberto com caminhões e cava mineira
const HERO_IMG = '/mina_ceu_aberto.jpeg';

const FEATURES = [
  { icon: BarChart3, label: 'Dashboards Executivos', desc: 'KPIs e análise em tempo real'  },
  { icon: Map,       label: 'Mapa das Minas',        desc: 'Zonas mineiras de Angola'      },
  { icon: Shield,    label: 'Auditoria & Segurança', desc: 'Rastreabilidade total'          },
  { icon: Gem,       label: 'Produção Diamantífera', desc: 'Monitorização operacional'      },
] as const;

export default function LoginPage() {
  const router = useRouter();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState('');

  const heroRef = useRef<HTMLDivElement>(null);
  const bgRef   = useRef<HTMLImageElement>(null);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current || !bgRef.current) return;
    const { left, top, width, height } = heroRef.current.getBoundingClientRect();
    const px = ((e.clientX - left) / width  - 0.5) * 14;
    const py = ((e.clientY - top)  / height - 0.5) * 10;
    bgRef.current.style.transform = `translate(calc(-5% + ${px}px), calc(-5% + ${py}px)) scale(1.12)`;
  }, []);

  const onMouseLeave = useCallback(() => {
    if (bgRef.current)
      bgRef.current.style.transform = 'translate(-5%, -5%) scale(1.12)';
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Preencha todos os campos para continuar.');
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    router.push('/portal/dashboard');
  };

  const fillDemo = () => { setEmail(DEMO_EMAIL); setPassword(DEMO_PASSWORD); };

  return (
    <div className="min-h-screen flex" style={{ background: '#0c1a0e' }}>

      {/* ══════════════════════════════════════════════════════
          PAINEL ESQUERDO — hero mineiro
          NOTE: display controlled ONLY by className, never by inline style
         ══════════════════════════════════════════════════════ */}
      <div
        ref={heroRef}
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        className="hidden lg:flex flex-col"
        style={{
          position: 'relative',
          width: '55%',
          minHeight: '100vh',
          overflow: 'hidden',
          flexShrink: 0,
        }}
      >
        {/* ── Imagem real de mina a céu aberto ── */}
        <img
          ref={bgRef}
          src={HERO_IMG}
          alt=""
          aria-hidden="true"
          style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '110%',
            height: '110%',
            objectFit: 'cover',
            objectPosition: 'center 35%',
            transform: 'translate(-5%, -5%) scale(1.12)',
            transition: 'transform 0.14s ease-out',
            willChange: 'transform',
          }}
        />

        {/* ── Overlay verde institucional escuro ── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0,
            background:
              'linear-gradient(150deg,' +
              'rgba(3,14,5,0.96) 0%,' +
              'rgba(6,28,10,0.93) 20%,' +
              'rgba(10,48,18,0.88) 45%,' +
              'rgba(18,70,30,0.80) 68%,' +
              'rgba(32,95,50,0.65) 100%)',
          }}
        />

        {/* ── Vinheta lateral e inferior ── */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute', inset: 0,
            background: 'radial-gradient(ellipse 80% 90% at 45% 55%, transparent 35%, rgba(0,0,0,0.5) 100%)',
          }}
        />

        {/* ── Conteúdo sobre o hero ── */}
        <div
          style={{
            position: 'relative', zIndex: 10,
            display: 'flex', flexDirection: 'column',
            height: '100%', minHeight: '100vh',
            padding: '40px 48px',
            boxSizing: 'border-box',
          }}
        >
          {/* Logotipo institucional — sem texto duplicado */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            style={{ display: 'flex', alignItems: 'center', flexShrink: 0 }}
          >
            <Image
              src="/logo_horizontal.png"
              alt="ENDIAMA E.P."
              width={200}
              height={60}
              style={{ objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
            />
          </motion.div>

          {/* Bloco central — título + subtítulo + cards */}
          <div style={{
            flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center',
            paddingTop: 20, paddingBottom: 20,
          }}>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{
                color: '#4caf50', fontSize: '0.62rem', fontWeight: 700,
                letterSpacing: '0.22em', textTransform: 'uppercase', margin: '0 0 12px',
              }}
            >
              Sistema de Gestão Integrada
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              style={{
                color: '#fff',
                fontSize: 'clamp(2.2rem, 3vw, 3rem)',
                fontWeight: 800,
                lineHeight: 1.0,
                letterSpacing: '-0.025em',
                margin: '0 0 6px',
              }}
            >
              Portal Mineiro
            </motion.h2>
            <motion.h2
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38 }}
              style={{
                color: '#6ec172',
                fontSize: 'clamp(2.2rem, 3vw, 3rem)',
                fontWeight: 800,
                lineHeight: 1.0,
                letterSpacing: '-0.025em',
                margin: '0 0 20px',
              }}
            >
              ENDIAMA
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.43 }}
              style={{
                color: '#a8d4ab',
                fontSize: '0.87rem',
                lineHeight: 1.65,
                maxWidth: 330,
                margin: '0 0 32px',
              }}
            >
              Plataforma executiva integrada para monitorização, gestão e análise
              das operações diamantíferas de Angola.
            </motion.p>

            {/* Grid de cards — 2 colunas, alturas iguais */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gridTemplateRows: '1fr 1fr',
                gap: 10,
                maxWidth: 420,
              }}
            >
              {FEATURES.map((feat, i) => (
                <motion.div
                  key={feat.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.52 + i * 0.07 }}
                  style={{
                    background: 'rgba(255,255,255,0.085)',
                    backdropFilter: 'blur(6px)',
                    border: '1px solid rgba(255,255,255,0.13)',
                    borderRadius: 12,
                    padding: '13px 13px 11px',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'default',
                    transition: 'all 0.2s ease',
                  }}
                  whileHover={{
                    backgroundColor: 'rgba(255,255,255,0.14)',
                    y: -2,
                  }}
                >
                  <div style={{
                    width: 30, height: 30, borderRadius: 8,
                    background: 'rgba(26,92,42,0.5)',
                    border: '1px solid rgba(110,193,114,0.2)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 9, flexShrink: 0,
                  }}>
                    <feat.icon size={14} color="#81c784" />
                  </div>
                  <p style={{
                    color: '#fff', fontSize: '0.76rem', fontWeight: 600,
                    lineHeight: 1.3, margin: '0 0 3px',
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                  }}>
                    {feat.label}
                  </p>
                  <p style={{
                    color: '#8ec991', fontSize: '0.67rem', lineHeight: 1.35, margin: 0,
                    overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis',
                  }}>
                    {feat.desc}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Rodapé do hero */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.85 }}
            style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              flexShrink: 0,
            }}
          >
            <p style={{ color: '#3d7a43', fontSize: '0.62rem', margin: 0 }}>
              © {new Date().getFullYear()} ENDIAMA E.P. — Sistema de Uso Exclusivo Interno
            </p>
            <p style={{ color: '#3d7a43', fontSize: '0.62rem', margin: 0 }}>v1.0.0</p>
          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════════
          PAINEL DIREITO — formulário de login
         ══════════════════════════════════════════════════════ */}
      <div
        className="flex-1 flex items-center justify-center overflow-y-auto"
        style={{
          background: 'linear-gradient(145deg, #eef4ef 0%, #f5f8f5 55%, #eaf3eb 100%)',
          padding: '40px 28px',
          minHeight: '100vh',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          style={{ width: '100%', maxWidth: 420 }}
        >
          {/* Logo mobile — apenas em telas pequenas */}
          <div className="lg:hidden" style={{
            display: 'flex', justifyContent: 'center', marginBottom: 36,
          }}>
            <Image
              src="/logo_horizontal.png"
              alt="ENDIAMA E.P."
              width={180}
              height={56}
              style={{ objectFit: 'contain' }}
            />
          </div>

          {/* Cabeçalho do formulário */}
          <div style={{ marginBottom: 28 }}>
            <h2 style={{
              fontSize: '1.75rem', fontWeight: 800, color: '#071509',
              letterSpacing: '-0.025em', lineHeight: 1.1, margin: '0 0 7px',
            }}>
              Bem-vindo
            </h2>
            <p style={{ fontSize: '0.82rem', color: '#5a7860', margin: 0, lineHeight: 1.5 }}>
              Acesso restrito a utilizadores autorizados
            </p>
          </div>

          {/* Cartão do formulário */}
          <div style={{
            background: '#ffffff',
            borderRadius: 18,
            border: '1px solid #dde9de',
            boxShadow: '0 2px 24px rgba(10,50,18,0.08), 0 1px 3px rgba(10,50,18,0.05)',
            overflow: 'hidden',
          }}>
            {/* Barra de identidade no topo */}
            <div style={{
              height: 4,
              background: 'linear-gradient(90deg, #041008 0%, #0f3d1c 30%, #1a5c2a 60%, #4caf50 100%)',
            }} />

            <div style={{ padding: '26px 28px 24px' }}>
              <form onSubmit={handleLogin} noValidate>

                {/* Campo Utilizador */}
                <div style={{ marginBottom: 18 }}>
                  <label style={{
                    display: 'block', fontSize: '0.77rem', fontWeight: 600,
                    color: '#1a2e1c', marginBottom: 7, letterSpacing: '0.01em',
                  }}>
                    Utilizador / Email
                  </label>
                  <div style={{ position: 'relative' }}>
                    <User
                      size={15} color="#86ab8a"
                      style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
                    />
                    <input
                      type="text"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="utilizador@endiama.ao"
                      autoComplete="username"
                      style={{
                        width: '100%', height: 44, paddingLeft: 38, paddingRight: 14,
                        borderRadius: 11, border: '1.5px solid #d4e6d6',
                        background: '#f6faf6', fontSize: '0.83rem', color: '#1a2e1c',
                        outline: 'none', boxSizing: 'border-box',
                        fontFamily: 'inherit',
                        transition: 'all 0.18s ease',
                      }}
                      onFocus={e => {
                        e.target.style.borderColor = '#1a5c2a';
                        e.target.style.background = '#fff';
                        e.target.style.boxShadow = '0 0 0 3px rgba(26,92,42,0.1)';
                      }}
                      onBlur={e => {
                        e.target.style.borderColor = '#d4e6d6';
                        e.target.style.background = '#f6faf6';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                  </div>
                </div>

                {/* Campo Senha */}
                <div style={{ marginBottom: 16 }}>
                  <div style={{
                    display: 'flex', justifyContent: 'space-between',
                    alignItems: 'center', marginBottom: 7,
                  }}>
                    <label style={{ fontSize: '0.77rem', fontWeight: 600, color: '#1a2e1c', letterSpacing: '0.01em' }}>
                      Senha
                    </label>
                    <button
                      type="button"
                      style={{
                        fontSize: '0.72rem', color: '#1a5c2a', fontWeight: 600,
                        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                        fontFamily: 'inherit',
                      }}
                    >
                      Recuperar acesso
                    </button>
                  </div>
                  <div style={{ position: 'relative' }}>
                    <Lock
                      size={15} color="#86ab8a"
                      style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
                    />
                    <input
                      type={showPass ? 'text' : 'password'}
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="••••••••"
                      autoComplete="current-password"
                      style={{
                        width: '100%', height: 44, paddingLeft: 38, paddingRight: 44,
                        borderRadius: 11, border: '1.5px solid #d4e6d6',
                        background: '#f6faf6', fontSize: '0.83rem', color: '#1a2e1c',
                        outline: 'none', boxSizing: 'border-box',
                        fontFamily: 'inherit',
                        transition: 'all 0.18s ease',
                      }}
                      onFocus={e => {
                        e.target.style.borderColor = '#1a5c2a';
                        e.target.style.background = '#fff';
                        e.target.style.boxShadow = '0 0 0 3px rgba(26,92,42,0.1)';
                      }}
                      onBlur={e => {
                        e.target.style.borderColor = '#d4e6d6';
                        e.target.style.background = '#f6faf6';
                        e.target.style.boxShadow = 'none';
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass(v => !v)}
                      style={{
                        position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)',
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: '#86ab8a', display: 'flex', alignItems: 'center', padding: 0,
                        transition: 'color 0.15s',
                      }}
                    >
                      {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </div>

                {/* Lembrar-me */}
                <div style={{ marginBottom: 20 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 9, cursor: 'pointer', userSelect: 'none' }}>
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={e => setRemember(e.target.checked)}
                      style={{ width: 15, height: 15, accentColor: '#1a5c2a', cursor: 'pointer' }}
                    />
                    <span style={{ fontSize: '0.77rem', color: '#4a6b4e' }}>
                      Lembrar-me neste dispositivo
                    </span>
                  </label>
                </div>

                {/* Mensagem de erro */}
                <AnimatePresence>
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      style={{ overflow: 'hidden', marginBottom: 16 }}
                    >
                      <div style={{
                        background: '#fef2f2', border: '1px solid #fecaca',
                        borderRadius: 10, padding: '10px 14px',
                        fontSize: '0.78rem', color: '#dc2626',
                        display: 'flex', alignItems: 'center', gap: 8,
                      }}>
                        <svg width="15" height="15" fill="currentColor" viewBox="0 0 20 20" style={{ flexShrink: 0 }}>
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        {error}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Botão entrar */}
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileTap={{ scale: 0.985 }}
                  whileHover={loading ? {} : { scale: 1.01 }}
                  style={{
                    width: '100%', height: 44, borderRadius: 11,
                    background: 'linear-gradient(135deg, #041008 0%, #1a5c2a 45%, #2d7a40 100%)',
                    border: 'none', cursor: loading ? 'not-allowed' : 'pointer',
                    color: '#fff', fontWeight: 700, fontSize: '0.86rem',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                    boxShadow: '0 4px 18px rgba(10,50,18,0.28)',
                    letterSpacing: '0.01em',
                    fontFamily: 'inherit',
                    opacity: loading ? 0.75 : 1,
                    transition: 'opacity 0.2s',
                  }}
                >
                  {loading ? (
                    <>
                      <svg width="16" height="16" fill="none" viewBox="0 0 24 24"
                        style={{ animation: 'loginSpin 0.75s linear infinite' }}>
                        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25" />
                        <path fill="currentColor" opacity="0.8" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      A autenticar…
                    </>
                  ) : (
                    <>
                      Entrar no Portal
                      <ArrowRight size={16} />
                    </>
                  )}
                </motion.button>
              </form>
            </div>
          </div>

          {/* Caixa de acesso demo */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            style={{
              marginTop: 14,
              background: 'rgba(255,255,255,0.88)',
              backdropFilter: 'blur(8px)',
              border: '1px solid #c5e4c8',
              borderRadius: 14,
              padding: '14px 16px',
              boxShadow: '0 2px 12px rgba(10,50,18,0.06)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
              <div style={{
                width: 30, height: 30, borderRadius: 8,
                background: 'rgba(26,92,42,0.1)', border: '1px solid #c5e4c8',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0, marginTop: 1,
              }}>
                <Info size={14} color="#1a5c2a" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <p style={{
                    fontSize: '0.65rem', fontWeight: 700, color: '#1a5c2a',
                    textTransform: 'uppercase', letterSpacing: '0.16em', margin: 0,
                  }}>
                    Acesso Demo
                  </p>
                  <button
                    type="button"
                    onClick={fillDemo}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 5,
                      fontSize: '0.66rem', fontWeight: 600, color: '#1a5c2a',
                      background: '#e8f5e9', border: '1px solid #c5e4c8',
                      borderRadius: 7, padding: '4px 10px',
                      cursor: 'pointer', fontFamily: 'inherit',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <CheckCircle2 size={11} />
                    Usar credenciais
                  </button>
                </div>
                {[
                  { label: 'Utilizador', value: DEMO_EMAIL },
                  { label: 'Senha',      value: DEMO_PASSWORD },
                ].map(row => (
                  <div key={row.label} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 5 }}>
                    <span style={{
                      fontSize: '0.69rem', color: '#5a8060', fontWeight: 500,
                      width: 58, flexShrink: 0,
                    }}>
                      {row.label}
                    </span>
                    <code style={{
                      fontSize: '0.69rem', fontFamily: '"Courier New", monospace', color: '#0a1e0b',
                      background: '#f0f9f1', border: '1px solid #d4e6d6',
                      borderRadius: 5, padding: '2px 8px',
                      userSelect: 'all', overflow: 'hidden',
                      textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 220,
                    }}>
                      {row.value}
                    </code>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <p style={{ textAlign: 'center', fontSize: '0.69rem', color: '#7a9b7e', marginTop: 20 }}>
            Problemas de acesso?{' '}
            <span style={{ color: '#1a5c2a', fontWeight: 600, cursor: 'pointer' }}>
              Contacte o administrador
            </span>
          </p>
        </motion.div>
      </div>

      <style>{`@keyframes loginSpin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
