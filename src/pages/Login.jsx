import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Stethoscope, User, Activity, AlertCircle, Shield, ChevronRight } from 'lucide-react';
import api from '../services/api';

export default function Login({ address, connectWallet, userProfile, setProfile }) {
  const navigate = useNavigate();
  const [loadingRole, setLoadingRole] = useState(null);
  const [error, setError] = useState(null);

  const handleAuth = (role) => {
    setError(null);
    setLoadingRole(role);
    setTimeout(() => {
      setLoadingRole(null);
      if (role === 'patient') {
        setProfile({ fullName: 'Demo Patient', role: 'patient' });
        navigate('/patient');
      } else {
        setProfile({ fullName: 'Dr. Demo', role: 'doctor' });
        navigate('/doctor');
      }
    }, 900);
  };

  /* ── shared styles ── */
  const card = (accent) => ({
    background: '#ffffff',
    border: `1.5px solid ${accent === 'blue' ? '#a5c8fa' : '#6ee7b7'}`,
    borderRadius: 16,
    padding: '32px 28px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 14,
    flex: 1,
    boxShadow: `0 4px 24px ${accent === 'blue' ? 'rgba(29,111,219,0.08)' : 'rgba(5,150,105,0.08)'}`,
    transition: 'transform 0.18s, box-shadow 0.18s',
    cursor: 'default',
    position: 'relative',
    overflow: 'hidden',
  });

  const btn = (accent) => ({
    width: '100%',
    padding: '12px 0',
    borderRadius: 10,
    border: 'none',
    cursor: loadingRole ? 'not-allowed' : 'pointer',
    fontSize: 14,
    fontWeight: 700,
    color: '#ffffff',
    background: accent === 'blue' ? '#1d6fdb' : '#059669',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
    opacity: loadingRole && loadingRole !== (accent === 'blue' ? 'patient' : 'doctor') ? 0.4 : 1,
    fontFamily: 'inherit',
    transition: 'background 0.15s',
  });

  return (
    <div style={{
      display: 'flex',
      height: '100vh',
      width: '100vw',
      overflow: 'hidden',
      fontFamily: "'Inter', sans-serif",
      background: '#f0f7ff',
    }}>

      {/* ══ LEFT PANEL – Branding ══ */}
      <div style={{
        flex: '0 0 45%',
        background: 'linear-gradient(145deg, #1d6fdb 0%, #1251a3 60%, #0d3b7a 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 48px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* ── Animated medical blockchain illustration (no text) ── */}

        {/* Logo — kept at top */}
        <div style={{ position:'absolute', top:32, left:0, right:0, display:'flex', justifyContent:'center', alignItems:'center', gap:10, zIndex:10 }}>
          <div style={{ width:36, height:36, borderRadius:10, background:'rgba(255,255,255,0.18)', display:'flex', alignItems:'center', justifyContent:'center', border:'1px solid rgba(255,255,255,0.25)' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width:18, height:18 }}>
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <span style={{ fontSize:20, fontWeight:800, color:'#fff', letterSpacing:'-0.3px' }}>MedChain</span>
        </div>

        {/* Full-panel SVG animation */}
        <svg viewBox="0 0 420 600" style={{ width:'100%', height:'100%', position:'absolute', inset:0 }} xmlns="http://www.w3.org/2000/svg">
          <defs>
            {/* Glows */}
            <radialGradient id="glow1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.35"/>
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="glow2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#34d399" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#34d399" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="glow3" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#a78bfa" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#a78bfa" stopOpacity="0"/>
            </radialGradient>
            {/* Pulse filter */}
            <filter id="blur4">
              <feGaussianBlur stdDeviation="4"/>
            </filter>
            <filter id="blur8">
              <feGaussianBlur stdDeviation="8"/>
            </filter>
          </defs>

          {/* Background ambient glows */}
          <ellipse cx="100" cy="180" rx="120" ry="120" fill="url(#glow1)" filter="url(#blur8)"/>
          <ellipse cx="320" cy="420" rx="110" ry="110" fill="url(#glow2)" filter="url(#blur8)"/>
          <ellipse cx="280" cy="160" rx="90" ry="90" fill="url(#glow3)" filter="url(#blur8)"/>

          {/* ── Blockchain network lines ── */}
          {/* Node positions: A(210,180) B(100,290) C(320,290) D(155,400) E(265,400) F(210,490) */}
          <line x1="210" y1="180" x2="100" y2="290" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
          <line x1="210" y1="180" x2="320" y2="290" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
          <line x1="100" y1="290" x2="320" y2="290" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
          <line x1="100" y1="290" x2="155" y2="400" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
          <line x1="320" y1="290" x2="265" y2="400" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
          <line x1="155" y1="400" x2="265" y2="400" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
          <line x1="155" y1="400" x2="210" y2="490" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
          <line x1="265" y1="400" x2="210" y2="490" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>

          {/* Animated data packets travelling along lines */}
          <circle r="3" fill="#60a5fa" filter="url(#blur4)" opacity="0.9">
            <animateMotion dur="3s" repeatCount="indefinite" path="M210,180 L100,290"/>
          </circle>
          <circle r="3" fill="#34d399" filter="url(#blur4)" opacity="0.9">
            <animateMotion dur="2.5s" repeatCount="indefinite" path="M320,290 L155,400"/>
          </circle>
          <circle r="3" fill="#a78bfa" filter="url(#blur4)" opacity="0.9">
            <animateMotion dur="3.5s" repeatCount="indefinite" path="M100,290 L320,290"/>
          </circle>
          <circle r="3" fill="#f9a8d4" filter="url(#blur4)" opacity="0.9">
            <animateMotion dur="4s" repeatCount="indefinite" path="M155,400 L210,490"/>
          </circle>

          {/* ── Blockchain nodes ── */}
          {/* Node A – top centre (Heart cross) */}
          <circle cx="210" cy="180" r="30" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5">
            <animate attributeName="r" values="30;33;30" dur="3s" repeatCount="indefinite"/>
          </circle>
          <circle cx="210" cy="180" r="22" fill="rgba(96,165,250,0.2)"/>
          {/* Medical cross */}
          <rect x="204" y="170" width="12" height="20" rx="3" fill="white" opacity="0.85"/>
          <rect x="200" y="174" width="20" height="12" rx="3" fill="white" opacity="0.85"/>

          {/* Node B – left (Lock) */}
          <circle cx="100" cy="290" r="26" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
            <animate attributeName="r" values="26;29;26" dur="4s" repeatCount="indefinite"/>
          </circle>
          <circle cx="100" cy="290" r="19" fill="rgba(167,139,250,0.25)"/>
          {/* Lock icon */}
          <rect x="91" y="291" width="18" height="12" rx="3" fill="white" opacity="0.85"/>
          <path d="M94 291 Q94 283 100 283 Q106 283 106 291" fill="none" stroke="white" strokeWidth="2" opacity="0.85"/>
          <circle cx="100" cy="297" r="2" fill="#1d6fdb" opacity="0.9"/>

          {/* Node C – right (Shield) */}
          <circle cx="320" cy="290" r="26" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
            <animate attributeName="r" values="26;29;26" dur="3.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="320" cy="290" r="19" fill="rgba(52,211,153,0.25)"/>
          {/* Shield icon */}
          <path d="M320 280 L311 284 L311 292 Q311 300 320 304 Q329 300 329 292 L329 284 Z" fill="none" stroke="white" strokeWidth="1.8" opacity="0.85"/>
          <path d="M315 292 L318 295 L325 288" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.85" fill="none"/>

          {/* Node D – lower left (Chain link) */}
          <circle cx="155" cy="400" r="22" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5">
            <animate attributeName="r" values="22;25;22" dur="5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="155" cy="400" r="15" fill="rgba(249,168,212,0.25)"/>
          {/* DNA double helix mini */}
          <path d="M149 393 Q155 397 161 393" stroke="white" strokeWidth="1.6" fill="none" opacity="0.85"/>
          <path d="M149 400 Q155 404 161 400" stroke="white" strokeWidth="1.6" fill="none" opacity="0.85"/>
          <path d="M149 407 Q155 403 161 407" stroke="white" strokeWidth="1.6" fill="none" opacity="0.85"/>
          <line x1="152" y1="393" x2="152" y2="407" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>
          <line x1="158" y1="393" x2="158" y2="407" stroke="rgba(255,255,255,0.4)" strokeWidth="1"/>

          {/* Node E – lower right (File) */}
          <circle cx="265" cy="400" r="22" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5">
            <animate attributeName="r" values="22;25;22" dur="4.5s" repeatCount="indefinite"/>
          </circle>
          <circle cx="265" cy="400" r="15" fill="rgba(251,191,36,0.2)"/>
          {/* File icon */}
          <rect x="258" y="392" width="14" height="16" rx="2" fill="none" stroke="white" strokeWidth="1.6" opacity="0.85"/>
          <path d="M258 396 L272 396" stroke="white" strokeWidth="1.2" opacity="0.7"/>
          <path d="M258 400 L272 400" stroke="white" strokeWidth="1.2" opacity="0.7"/>
          <path d="M258 404 L267 404" stroke="white" strokeWidth="1.2" opacity="0.7"/>

          {/* Node F – bottom centre (bottom block) */}
          <circle cx="210" cy="490" r="20" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5">
            <animate attributeName="r" values="20;23;20" dur="3.8s" repeatCount="indefinite"/>
          </circle>
          <circle cx="210" cy="490" r="13" fill="rgba(96,165,250,0.25)"/>
          {/* Chain blocks */}
          <rect x="202" y="484" width="8" height="6" rx="1.5" fill="white" opacity="0.7"/>
          <rect x="212" y="484" width="8" height="6" rx="1.5" fill="white" opacity="0.7"/>
          <rect x="202" y="492" width="8" height="6" rx="1.5" fill="white" opacity="0.7"/>
          <rect x="212" y="492" width="8" height="6" rx="1.5" fill="white" opacity="0.7"/>

          {/* ── ECG heartbeat line at bottom ── */}
          <path
            d="M20,540 L70,540 L85,520 L95,560 L110,510 L125,555 L140,540 L400,540"
            fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
          >
            <animate attributeName="stroke-dasharray" from="0,800" to="800,0" dur="2.5s" repeatCount="indefinite"/>
          </path>
          {/* ECG glow */}
          <path
            d="M20,540 L70,540 L85,520 L95,560 L110,510 L125,555 L140,540 L400,540"
            fill="none" stroke="rgba(96,165,250,0.4)" strokeWidth="6" strokeLinecap="round" filter="url(#blur4)"
          >
            <animate attributeName="stroke-dasharray" from="0,800" to="800,0" dur="2.5s" repeatCount="indefinite"/>
          </path>

          {/* Floating micro-dots */}
          {[[50,100],[370,200],[60,470],[380,350],[200,90],[210,560]].map(([cx,cy],i)=>(
            <circle key={i} cx={cx} cy={cy} r="3" fill="rgba(255,255,255,0.25)">
              <animate attributeName="opacity" values="0.15;0.6;0.15" dur={`${2+i*0.5}s`} repeatCount="indefinite"/>
              <animate attributeName="cy" values={`${cy};${cy-10};${cy}`} dur={`${3+i*0.4}s`} repeatCount="indefinite"/>
            </circle>
          ))}
        </svg>
      </div>

      {/* ══ RIGHT PANEL – Login ══ */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 40px',
        background: '#f0f7ff',
        overflowY: 'auto',
      }}>
        <div style={{ width:'100%', maxWidth:480 }}>

          {/* Heading */}
          <div style={{ textAlign:'center', marginBottom:36 }}>
            <h2 style={{ fontSize:26, fontWeight:800, color:'#0d1b2a', margin:'0 0 8px', letterSpacing:'-0.3px' }}>
              Choose Your Portal
            </h2>
            <p style={{ fontSize:13, color:'#4a6282', margin:0, lineHeight:1.6 }}>
              Select your role to securely access the MedChain platform.
            </p>
          </div>

          {/* Error banner */}
          {error && (
            <div style={{ display:'flex', alignItems:'flex-start', gap:10, background:'#fee2e2', border:'1px solid #fca5a5', borderRadius:10, padding:'12px 16px', marginBottom:24 }}>
              <AlertCircle style={{ width:16, height:16, color:'#dc2626', flexShrink:0, marginTop:1 }} />
              <div>
                <p style={{ fontSize:13, fontWeight:600, color:'#991b1b', margin:0 }}>Authentication Error</p>
                <p style={{ fontSize:12, color:'#b91c1c', margin:'4px 0 0' }}>{error}</p>
              </div>
            </div>
          )}

          {/* ── Side-by-side portal cards ── */}
          <div style={{ display:'flex', gap:16 }}>

            {/* Patient Card */}
            <div style={card('blue')}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 8px 32px rgba(29,111,219,0.14)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 24px rgba(29,111,219,0.08)'; }}
            >
              {/* Top accent line */}
              <div style={{ position:'absolute', top:0, left:0, right:0, height:4, background:'linear-gradient(90deg,#1d6fdb,#60a5fa)', borderRadius:'16px 16px 0 0' }} />

              <div style={{ width:64, height:64, borderRadius:'50%', background:'#dbeafe', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <User style={{ width:30, height:30, color:'#1d6fdb' }} />
              </div>

              <h3 style={{ fontSize:18, fontWeight:700, color:'#0d1b2a', margin:0, textAlign:'center' }}>Patient Portal</h3>

              <button style={btn('blue')} onClick={() => !loadingRole && handleAuth('patient')} disabled={!!loadingRole}
                onMouseEnter={e => { if (!loadingRole) e.currentTarget.style.background='#1558b8'; }}
                onMouseLeave={e => { e.currentTarget.style.background='#1d6fdb'; }}
              >
                {loadingRole === 'patient' ? (
                  <div style={{ width:18, height:18, border:'2px solid rgba(255,255,255,0.4)', borderTopColor:'#fff', borderRadius:'50%', animation:'spin 0.7s linear infinite' }} />
                ) : (
                  <><Shield style={{ width:14, height:14 }} /><span>Login as Patient</span><ChevronRight style={{ width:14, height:14 }} /></>
                )}
              </button>
            </div>

            {/* Doctor Card */}
            <div style={card('green')}
              onMouseEnter={e => { e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 8px 32px rgba(5,150,105,0.14)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform='translateY(0)'; e.currentTarget.style.boxShadow='0 4px 24px rgba(5,150,105,0.08)'; }}
            >
              <div style={{ position:'absolute', top:0, left:0, right:0, height:4, background:'linear-gradient(90deg,#059669,#34d399)', borderRadius:'16px 16px 0 0' }} />

              <div style={{ width:64, height:64, borderRadius:'50%', background:'#d1fae5', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <Activity style={{ width:30, height:30, color:'#059669' }} />
              </div>

              <h3 style={{ fontSize:18, fontWeight:700, color:'#0d1b2a', margin:0, textAlign:'center' }}>Doctor Portal</h3>

              <button style={{ ...btn('green'), background:'#059669' }} onClick={() => !loadingRole && handleAuth('doctor')} disabled={!!loadingRole}
                onMouseEnter={e => { if (!loadingRole) e.currentTarget.style.background='#047857'; }}
                onMouseLeave={e => { e.currentTarget.style.background='#059669'; }}
              >
                {loadingRole === 'doctor' ? (
                  <div style={{ width:18, height:18, border:'2px solid rgba(255,255,255,0.4)', borderTopColor:'#fff', borderRadius:'50%', animation:'spin 0.7s linear infinite' }} />
                ) : (
                  <><Shield style={{ width:14, height:14 }} /><span>Login as Doctor</span><ChevronRight style={{ width:14, height:14 }} /></>
                )}
              </button>
            </div>
          </div>


        </div>
      </div>

      {/* Spin keyframe */}
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
