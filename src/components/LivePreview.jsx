import React, { useEffect, useRef, useState } from 'react';

/* ── Shared token ── */
const Y = '#ffe17c';
const B = '#171e19';
const S = '#b7c6c2';

/* ═══════════════════════════════════════════════════════════════════
   1.  Dark Mode Mastery UI Kit
   — Cycling button / toggle states in a dark Figma-like canvas
═══════════════════════════════════════════════════════════════════ */
const PreviewUIKit = () => {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => (t + 1) % 4), 900);
    return () => clearInterval(id);
  }, []);

  const variants = [
    { label: 'DEFAULT',  bg: Y, color: B, shadow: `3px 3px 0 ${B}` },
    { label: 'HOVER',    bg: B, color: Y, shadow: `3px 3px 0 ${Y}` },
    { label: 'ACTIVE',   bg: '#ff6b35', color:'#fff', shadow: 'none' },
    { label: 'DISABLED', bg: S, color: '#777', shadow: 'none', opacity: 0.6 },
  ];
  const v = variants[tick];

  return (
    <div style={{ width:'100%', height:'100%', background:'#0f1112', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1.25rem', padding:'1.5rem', fontFamily:'monospace' }}>
      {/* Simulated component canvas */}
      <div style={{ width:'100%', maxWidth:'260px', display:'flex', flexDirection:'column', gap:'0.75rem' }}>
        {/* Top label */}
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <span style={{ fontSize:'0.6rem', color:'#444', letterSpacing:'0.12em', textTransform:'uppercase' }}>Button State</span>
          <span style={{ fontSize:'0.6rem', background: v.bg === Y ? Y : '#333', color: v.bg === Y ? B : '#aaa', padding:'0.15rem 0.5rem', border:`1.5px solid ${v.bg === Y ? B : '#555'}`, fontWeight:800 }}>{v.label}</span>
        </div>

        {/* Main animated button */}
        <div style={{
          padding: '0.7rem 1.5rem',
          background: v.bg,
          color: v.color,
          border: `2px solid ${v.bg === B ? Y : B}`,
          boxShadow: v.shadow,
          fontFamily: 'var(--font-heading)',
          fontWeight: 900, fontSize: '0.85rem',
          textAlign:'center', letterSpacing:'-0.02em',
          transition: 'all 0.3s cubic-bezier(0.4,0,0.2,1)',
          transform: tick === 2 ? 'translate(3px,3px)' : 'translate(0,0)',
          opacity: v.opacity || 1,
        }}>
          ★ ADD TO CART
        </div>

        {/* Input field below */}
        <div style={{ border:`2px solid #333`, padding:'0.45rem 0.75rem', display:'flex', alignItems:'center', gap:'0.5rem', background:'#1a1f20' }}>
          <div style={{ width:'8px', height:'8px', background: tick % 2 === 0 ? Y : 'transparent', border:`1.5px solid ${Y}`, transition:'all 0.3s' }} />
          <span style={{ fontSize:'0.7rem', color: tick % 2 === 0 ? Y : '#555', transition:'color 0.3s' }}>email@neo.dev</span>
        </div>

        {/* Toggle row */}
        <div style={{ display:'flex', gap:'0.5rem', alignItems:'center' }}>
          {['Light','Dark','System'].map((m, i) => (
            <div key={m} style={{
              flex:1, padding:'0.3rem', fontSize:'0.6rem', fontWeight:800, textAlign:'center',
              background: i === (tick % 3) ? Y : '#1a1f20',
              color: i === (tick % 3) ? B : '#555',
              border:`2px solid ${i === (tick % 3) ? B : '#333'}`,
              boxShadow: i === (tick % 3) ? `2px 2px 0 ${B}` : 'none',
              transition:'all 0.3s',
            }}>{m}</div>
          ))}
        </div>
      </div>

      {/* Bottom ruler */}
      <div style={{ display:'flex', gap:'6px', opacity:0.3 }}>
        {Array.from({length:12}).map((_,i)=>(
          <div key={i} style={{ width:'1px', height: i%3===0?'10px':'6px', background:'#fff' }} />
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   2.  Snappy Framer Physics
   — Spring ball that bounces with Physics curve visualization
═══════════════════════════════════════════════════════════════════ */
const PreviewPhysics = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [pressed, setPressed] = useState(false);
  const ref = useRef(null);

  // Auto-bounce demo
  useEffect(() => {
    let t = 0;
    const id = setInterval(() => {
      t += 0.08;
      const x = Math.sin(t * 1.3) * 55;
      const y = Math.abs(Math.sin(t * 0.9)) * -60;
      setPos({ x, y });
    }, 16);
    return () => clearInterval(id);
  }, []);

  return (
    <div ref={ref} style={{ width:'100%', height:'100%', background:B, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1rem', padding:'1.5rem', overflow:'hidden', position:'relative' }}>
      {/* Grid backdrop */}
      <div style={{ position:'absolute', inset:0, backgroundImage:`radial-gradient(rgba(255,225,124,0.06) 1px, transparent 1px)`, backgroundSize:'24px 24px', pointerEvents:'none' }} />

      {/* Label */}
      <div style={{ position:'absolute', top:'1rem', left:'1rem', fontSize:'0.6rem', color:`${Y}88`, fontFamily:'monospace', letterSpacing:'0.1em' }}>SPRING PHYSICS DEMO</div>

      {/* Bouncing ball */}
      <div style={{
        width:'48px', height:'48px',
        background: Y, border:`3px solid ${Y}`,
        boxShadow: `0 0 0 3px ${B}, 0 0 0 5px ${Y}44`,
        position:'absolute', top:`calc(55% + ${pos.y}px)`, left:`calc(50% + ${pos.x}px)`,
        transform:'translate(-50%, -50%)',
        transition:'top 30ms linear, left 30ms linear',
        borderRadius:'2px',
        display:'flex', alignItems:'center', justifyContent:'center',
      }}>
        <div style={{ width:'8px', height:'8px', background: B, borderRadius:'50%' }} />
      </div>

      {/* Ground line */}
      <div style={{ position:'absolute', bottom:'28%', left:'10%', right:'10%', height:'2px', background:`${Y}40`, borderTop:`2px dashed ${Y}30` }} />

      {/* Physics curve viz (static decorative) */}
      <svg style={{ position:'absolute', bottom:'0.75rem', right:'0.75rem', opacity:0.4 }} width="60" height="28" viewBox="0 0 60 28">
        <polyline points="0,24 8,24 16,4 24,20 32,8 40,18 48,12 56,14 60,14" stroke={Y} strokeWidth="1.5" fill="none" />
      </svg>

      {/* Code badge */}
      <div style={{ position:'absolute', top:'1rem', right:'1rem', background:`${Y}15`, border:`1px solid ${Y}33`, padding:'0.2rem 0.5rem', fontSize:'0.6rem', color: Y, fontFamily:'monospace' }}>
        stiffness: 280
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   3.  The Freelance OS — Kanban board with sliding tasks
═══════════════════════════════════════════════════════════════════ */
const TASKS = [
  { label:'Invoice #042', col:0, color: Y },
  { label:'Brand Deck',   col:1, color: S },
  { label:'API Review',   col:2, color:'#ff6b35' },
  { label:'Kick-off Call',col:0, color: Y },
  { label:'Figma Export', col:1, color: S },
];

const PreviewFreelance = () => {
  const [phase, setPhase] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setPhase(p => (p + 1) % 3), 1600);
    return () => clearInterval(id);
  }, []);

  const cols = ['BACKLOG','IN PROGRESS','DONE'];
  const colBg = ['#1a1f20','#222827','#1a201d'];

  // Move a task between phases
  const tasks = TASKS.map((t, i) => ({ ...t, col: (t.col + (i % 2 === 0 ? phase : 0)) % 3 }));

  return (
    <div style={{ width:'100%', height:'100%', background:'#121516', display:'flex', flexDirection:'column', gap:0, padding:'0.75rem', overflow:'hidden', fontFamily:'monospace' }}>
      {/* Top bar */}
      <div style={{ display:'flex', alignItems:'center', gap:'0.4rem', marginBottom:'0.6rem' }}>
        <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#ff5f57' }} />
        <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#febc2e' }} />
        <div style={{ width:'8px', height:'8px', borderRadius:'50%', background:'#28c840' }} />
        <span style={{ marginLeft:'0.5rem', fontSize:'0.6rem', color:'#444', letterSpacing:'0.08em' }}>FREELANCE OS — KANBAN</span>
      </div>

      {/* 3-column board */}
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:'0.4rem', flex:1, overflow:'hidden' }}>
        {cols.map((col, ci) => (
          <div key={col} style={{ background:colBg[ci], border:`1.5px solid #2a3030`, borderRadius:'2px', padding:'0.4rem', display:'flex', flexDirection:'column', gap:'0.3rem', overflow:'hidden' }}>
            <div style={{ fontSize:'0.55rem', fontWeight:800, color:ci===1?Y:'#555', letterSpacing:'0.1em', borderBottom:`1px solid #2a3030`, paddingBottom:'0.3rem' }}>{col}</div>
            {tasks.filter(t => t.col === ci).map((t, i) => (
              <div key={t.label+i} style={{
                background:'#0f1314', border:`1.5px solid ${t.color}44`,
                borderLeft:`3px solid ${t.color}`,
                padding:'0.35rem 0.4rem', fontSize:'0.58rem', color:'#ccc',
                transition:'all 0.4s cubic-bezier(0.34,1.56,0.64,1)',
                transform: `translateY(${ci===1?'-2px':'0'})`,
              }}>{t.label}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   4.  Geometric Essentials Icons
   — Icon grid rotating and highlighting
═══════════════════════════════════════════════════════════════════ */
const ICON_PATHS = [
  'M8 2l6 6-6 6M2 8h12',       // arrow right
  'M4 4h8v8H4z',                // square
  'M8 2l6 12H2L8 2z',           // triangle
  'M2 8a6 6 0 1012 0 6 6 0 01-12 0z', // circle
  'M2 2h4v4H2zM10 2h4v4h-4zM2 10h4v4H2zM10 10h4v4h-4z', // grid
  'M8 2v12M2 8h12',             // plus
  'M3 3l10 10M13 3L3 13',       // X
  'M2 4h12M2 8h8M2 12h10',      // menu
  'M5 2l6 6-6 6',               // chevron
];

const PreviewIcons = () => {
  const [active, setActive] = useState(0);
  const [hue, setHue] = useState(0);
  useEffect(() => {
    const id1 = setInterval(() => setActive(a => (a + 1) % ICON_PATHS.length), 700);
    const id2 = setInterval(() => setHue(h => (h + 1) % 360), 30);
    return () => { clearInterval(id1); clearInterval(id2); };
  }, []);

  return (
    <div style={{ width:'100%', height:'100%', background:'#f8f7f3', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1rem', padding:'1.25rem' }}>
      {/* Big featured icon */}
      <div style={{ width:'64px', height:'64px', border:`2px solid ${B}`, boxShadow:`3px 3px 0 ${B}`, background: active % 2 === 0 ? Y : B, display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s' }}>
        <svg width="24" height="24" viewBox="0 0 16 16" fill="none" stroke={active % 2 === 0 ? B : Y} strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
          <path d={ICON_PATHS[active]} />
        </svg>
      </div>

      {/* Grid of mini icons */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(5, 32px)', gap:'6px' }}>
        {ICON_PATHS.concat(ICON_PATHS.slice(0,1)).map((path, i) => (
          <div key={i} style={{
            width:'32px', height:'32px',
            border:`2px solid ${i === active ? B : '#d0cfc8'}`,
            background: i === active ? Y : '#fff',
            boxShadow: i === active ? `2px 2px 0 ${B}` : 'none',
            display:'flex', alignItems:'center', justifyContent:'center',
            transition:'all 0.2s',
          }}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={i === active ? B : '#888'} strokeWidth="2" strokeLinecap="square">
              <path d={path} />
            </svg>
          </div>
        ))}
      </div>

      {/* Label */}
      <div style={{ fontSize:'0.6rem', fontFamily:'monospace', color:'#888', letterSpacing:'0.1em' }}>300+ ICONS · 16×16 GRID</div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   5.  Lo-Fi Wireframe System
   — Wireframe blocks building up, then disappearing
═══════════════════════════════════════════════════════════════════ */
const PreviewWireframe = () => {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setStep(s => (s + 1) % 8), 500);
    return () => clearInterval(id);
  }, []);

  const blocks = [
    { x:0, y:0, w:'100%', h:'18px', label:'NAV' },
    { x:0, y:26, w:'40%', h:'60px', label:'HERO TEXT' },
    { x:'42%', y:26, w:'58%', h:'60px', label:'HERO IMG' },
    { x:0, y:94, w:'31%', h:'40px', label:'CARD' },
    { x:'34%', y:94, w:'31%', h:'40px', label:'CARD' },
    { x:'68%', y:94, w:'32%', h:'40px', label:'CARD' },
    { x:0, y:142, w:'60%', h:'16px', label:'SECTION' },
    { x:0, y:166, w:'100%', h:'14px', label:'FOOTER' },
  ];

  return (
    <div style={{ width:'100%', height:'100%', background:'#fff', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'1.25rem', fontFamily:'monospace' }}>
      {/* Fake browser bar */}
      <div style={{ width:'100%', maxWidth:'280px', border:`2px solid ${B}`, boxShadow:`3px 3px 0 ${B}` }}>
        <div style={{ background:'#f0f0f0', borderBottom:`2px solid ${B}`, padding:'0.3rem 0.5rem', display:'flex', gap:'0.35rem', alignItems:'center' }}>
          {['#e06c75','#e5c07b','#98c379'].map(c => <div key={c} style={{ width:'7px', height:'7px', borderRadius:'50%', background:c }} />)}
          <div style={{ flex:1, height:'10px', background:'#ddd', marginLeft:'0.3rem', border:'1px solid #ccc' }} />
        </div>

        {/* Wireframe canvas */}
        <div style={{ position:'relative', height:'190px', background:'#fff', overflow:'hidden', padding:'0.4rem' }}>
          {blocks.map((b, i) => (
            <div key={i} style={{
              position:'absolute', top:b.y, left:b.x, width:b.w, height:b.h,
              border:`1.5px dashed ${B}`,
              background: i < step ? '#f5f5f5' : 'transparent',
              display:'flex', alignItems:'center', justifyContent:'center',
              transition:'all 0.25s ease',
              opacity: i < step ? 1 : 0,
              transform: i < step ? 'none' : 'translateY(4px)',
            }}>
              {i < step && <span style={{ fontSize:'0.45rem', color:'#bbb', letterSpacing:'0.08em', userSelect:'none' }}>{b.label}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   6.  CSS Bento Grid System
   — Tiles snapping into a bento layout
═══════════════════════════════════════════════════════════════════ */
const BENTO_TILES = [
  { gridColumn:'span 2', gridRow:'span 2', bg:B,   color:Y   },
  { gridColumn:'span 1', gridRow:'span 1', bg:Y,   color:B   },
  { gridColumn:'span 1', gridRow:'span 1', bg:S,   color:B   },
  { gridColumn:'span 1', gridRow:'span 2', bg:'#ff6b35', color:'#fff' },
  { gridColumn:'span 2', gridRow:'span 1', bg:'#fff', color:B  },
  { gridColumn:'span 1', gridRow:'span 1', bg:B,   color:S   },
];

const labels = ['HERO','STAT','TAG','VISUAL','CTA TEXT','INFO'];

const PreviewBento = () => {
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    if (visible < BENTO_TILES.length) {
      const id = setTimeout(() => setVisible(v => v + 1), 300);
      return () => clearTimeout(id);
    } else {
      const id = setTimeout(() => setVisible(0), 1500);
      return () => clearTimeout(id);
    }
  }, [visible]);

  return (
    <div style={{ width:'100%', height:'100%', background:'#f2f0eb', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'1.25rem', gap:'0.75rem' }}>
      <span style={{ fontSize:'0.6rem', fontFamily:'monospace', color:'#888', letterSpacing:'0.1em' }}>CSS GRID LAYOUT</span>

      <div style={{
        display:'grid', gridTemplateColumns:'repeat(4, 1fr)', gridTemplateRows:'repeat(3, 44px)',
        gap:'6px', width:'100%', maxWidth:'280px',
      }}>
        {BENTO_TILES.map((tile, i) => (
          <div key={i} style={{
            gridColumn: tile.gridColumn, gridRow: tile.gridRow,
            background: i < visible ? tile.bg : 'transparent',
            border: `2px solid ${i < visible ? B : '#ddd'}`,
            boxShadow: i < visible ? `3px 3px 0 ${B}` : 'none',
            display:'flex', alignItems:'center', justifyContent:'center',
            transition: 'all 0.25s cubic-bezier(0.34,1.56,0.64,1)',
            transform: i < visible ? 'none' : 'scale(0.85)',
            opacity: i < visible ? 1 : 0,
          }}>
            {i < visible && (
              <span style={{ fontSize:'0.5rem', fontWeight:800, fontFamily:'monospace', color: tile.color, letterSpacing:'0.06em' }}>
                {labels[i]}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   7.  Scroll Reveal Animation Kit
   — Elements sliding + fading in from below, staggered
═══════════════════════════════════════════════════════════════════ */
const PreviewScrollReveal = () => {
  const [step, setStep] = useState(-1);
  useEffect(() => {
    const reset = () => {
      setStep(-1);
      let i = 0;
      const advance = () => { setStep(s => s + 1); if (++i < 5) setTimeout(advance, 350); };
      setTimeout(advance, 400);
    };
    reset();
    const id = setInterval(reset, 3500);
    return () => clearInterval(id);
  }, []);

  const items = [
    { w: '80%', h: '12px', bg: B },
    { w: '60%', h: '8px', bg: '#555' },
    { w: '100%', h: '60px', bg: Y, border: true },
    { w: '45%', h: '8px', bg: S },
    { w: '30%', h: '28px', bg: B },
  ];

  return (
    <div style={{ width:'100%', height:'100%', background:'#f9f9f9', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'1.5rem', gap:'0.6rem', overflow:'hidden', position:'relative' }}>
      <div style={{ position:'absolute', top:'0.75rem', left:'0.75rem', fontSize:'0.55rem', fontFamily:'monospace', color:'#aaa', letterSpacing:'0.08em' }}>SCROLL TRIGGER</div>
      <div style={{ position:'absolute', top:'0.75rem', right:'0.75rem', display:'flex', alignItems:'center', gap:'0.35rem' }}>
        <div style={{ width:'6px', height:'6px', borderRadius:'50%', background: step >= 0 ? '#4caf50' : '#ddd', transition:'background 0.3s' }} />
        <span style={{ fontSize:'0.5rem', fontFamily:'monospace', color:'#aaa' }}>IntersectionObserver</span>
      </div>
      {items.map((item, i) => (
        <div key={i} style={{
          width: item.w, height: item.h,
          background: item.bg,
          border: item.border ? `2px solid ${B}` : 'none',
          boxShadow: item.border ? `3px 3px 0 ${B}` : 'none',
          opacity: step >= i ? 1 : 0,
          transform: step >= i ? 'translateY(0)' : 'translateY(20px)',
          transition: `all 0.4s cubic-bezier(0.34,1.4,0.64,1) ${i * 0.05}s`,
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          {item.border && step >= i && <span style={{ fontSize:'0.6rem', fontWeight:900, fontFamily:'monospace', color:B }}>REVEAL →</span>}
        </div>
      ))}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   8.  Figma Component System
   — Components snapping into a Figma-like artboard
═══════════════════════════════════════════════════════════════════ */
const PreviewFigma = () => {
  const [docked, setDocked] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setDocked(d => (d + 1) % 5), 600);
    return () => clearInterval(id);
  }, []);

  const components = [
    { label: 'NAV', w: '100%', h: '20px', bg: B, color: Y },
    { label: 'HERO', w: '100%', h: '52px', bg: Y, color: B },
    { label: 'CARD', w: '30%', h: '40px', bg: S, color: B },
    { label: 'BTN', w: '40%', h: '22px', bg: '#ff6b35', color: '#fff' },
    { label: 'FOOTER', w: '100%', h: '18px', bg: '#222', color: Y },
  ];

  return (
    <div style={{ width:'100%', height:'100%', background:'#1e1e1e', display:'flex', gap:0, overflow:'hidden', fontFamily:'monospace' }}>
      {/* Left panel */}
      <div style={{ width:'52px', background:'#2c2c2c', borderRight:'1px solid #3a3a3a', padding:'0.5rem 0.35rem', display:'flex', flexDirection:'column', gap:'4px' }}>
        <div style={{ fontSize:'0.4rem', color:'#555', letterSpacing:'0.06em', marginBottom:'4px' }}>LAYERS</div>
        {components.map((c, i) => (
          <div key={i} style={{ fontSize:'0.45rem', color: i < docked ? Y : '#555', padding:'2px 4px', background: i < docked ? '#3a3a3a' : 'transparent', borderRadius:'2px', whiteSpace:'nowrap', overflow:'hidden', transition:'all 0.2s' }}>
            □ {c.label}
          </div>
        ))}
      </div>

      {/* Canvas */}
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'0.75rem', background:'#1e1e1e' }}>
        <div style={{ width:'100%', maxWidth:'160px', border:'1px solid #3a3a3a', background:'#2c2c2c', display:'flex', flexDirection:'column', gap:'3px', padding:'3px' }}>
          {components.map((c, i) => (
            <div key={i} style={{
              width:c.w, height:c.h, background: i < docked ? c.bg : 'transparent',
              border: `1px solid ${i < docked ? 'transparent' : '#3a3a3a'}`,
              display:'flex', alignItems:'center', justifyContent:'center',
              opacity: i < docked ? 1 : 0.2,
              transform: i < docked ? 'scaleY(1)' : 'scaleY(0)',
              transition:'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
              transformOrigin:'top',
            }}>
              {i < docked && <span style={{ fontSize:'0.45rem', fontWeight:800, color:c.color }}>{c.label}</span>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   9.  Creator Dashboard Notion
   — Animated stat bars and metrics filling up
═══════════════════════════════════════════════════════════════════ */
const PreviewDashboard = () => {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    let v = 0;
    const id = setInterval(() => {
      v = (v + 2) % 102;
      setPct(v);
    }, 30);
    return () => clearInterval(id);
  }, []);

  const metrics = [
    { label: 'Revenue', value: Math.floor(pct * 183), bar: pct },
    { label: 'Followers', value: Math.floor(pct * 94), bar: pct * 0.7 },
    { label: 'Projects', value: Math.floor(pct * 0.4), bar: pct * 0.4 },
    { label: 'MRR', value: Math.floor(pct * 23), bar: pct * 0.85 },
  ];

  return (
    <div style={{ width:'100%', height:'100%', background:'#111', display:'flex', flexDirection:'column', padding:'0.85rem', gap:'0.6rem', fontFamily:'monospace', overflow:'hidden' }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:'0.55rem', color:'#555', letterSpacing:'0.1em' }}>CREATOR DASHBOARD</span>
        <div style={{ fontSize:'0.5rem', color:'#4caf50' }}>● LIVE</div>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0.4rem' }}>
        {metrics.map((m, i) => (
          <div key={m.label} style={{ background:'#1a1a1a', border:`1px solid #2a2a2a`, padding:'0.4rem 0.5rem', borderRadius:'2px' }}>
            <div style={{ fontSize:'0.45rem', color:'#666', marginBottom:'2px' }}>{m.label}</div>
            <div style={{ fontSize:'0.75rem', fontWeight:800, color: i === 0 ? Y : S, lineHeight:1 }}>{m.value.toLocaleString()}</div>
            <div style={{ marginTop:'4px', height:'3px', background:'#222', borderRadius:'1px', overflow:'hidden' }}>
              <div style={{ height:'100%', width:`${Math.min(m.bar, 100)}%`, background: i === 0 ? Y : S, transition:'width 0.05s linear' }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ flex:1, border:'1px solid #222', padding:'0.4rem', display:'flex', alignItems:'flex-end', gap:'3px' }}>
        {Array.from({length:16}).map((_, i) => (
          <div key={i} style={{ flex:1, background: i < (pct / 7) ? Y : '#222', height:`${30 + Math.sin(i * 0.8) * 20}px`, transition:'background 0.1s', borderRadius:'1px 1px 0 0' }} />
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   10. Motion Typography Pack
   — Cycles through typewriter, glitch, and split-reveal text effects
═══════════════════════════════════════════════════════════════════ */
const WORDS = ['BRUTAL.', 'DESIGN.', 'MOTION.'];

const PreviewMotionType = () => {
  const [mode, setMode] = useState(0); // 0=typewriter, 1=glitch, 2=split
  const [chars, setChars] = useState(0);
  const [glitch, setGlitch] = useState(false);
  const [splitIn, setSplitIn] = useState(false);

  useEffect(() => {
    const cycle = [
      // Typewriter
      () => {
        setMode(0); setChars(0); setSplitIn(false); setGlitch(false);
        let c = 0;
        const t = setInterval(() => { c++; setChars(c); if (c >= WORDS[0].length) clearInterval(t); }, 110);
        return t;
      },
      // Glitch
      () => {
        setMode(1); setChars(WORDS[1].length); setSplitIn(false);
        let g = 0;
        const t = setInterval(() => { setGlitch(v => !v); if (++g > 10) clearInterval(t); }, 120);
        return t;
      },
      // Split reveal
      () => {
        setMode(2); setSplitIn(false); setGlitch(false); setChars(WORDS[2].length);
        setTimeout(() => setSplitIn(true), 80);
      },
    ];

    let idx = 0;
    const run = () => { cycle[idx % cycle.length](); idx++; };
    run();
    const id = setInterval(run, 1800);
    return () => clearInterval(id);
  }, []);

  const word = WORDS[mode];
  const glitchChars = '!@#$%&*X';

  return (
    <div style={{ width:'100%', height:'100%', background:B, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'0.75rem', padding:'1.5rem', overflow:'hidden' }}>
      <div style={{ fontSize:'0.55rem', fontFamily:'monospace', color:`${Y}66`, letterSpacing:'0.1em' }}>
        {mode === 0 ? 'TYPEWRITER' : mode === 1 ? 'GLITCH' : 'SPLIT REVEAL'}
      </div>

      {mode === 0 && (
        <div style={{ fontFamily:'var(--font-heading)', fontWeight:900, fontSize:'clamp(1.4rem, 4vw, 2.2rem)', color:Y, letterSpacing:'-0.04em', minHeight:'2.5rem' }}>
          {word.slice(0, chars)}<span style={{ opacity: chars % 2 === 0 ? 1 : 0 }}>|</span>
        </div>
      )}

      {mode === 1 && (
        <div style={{ fontFamily:'monospace', fontWeight:900, fontSize:'clamp(1.4rem, 4vw, 2.2rem)', color: glitch ? '#ff6b35' : Y, letterSpacing:'-0.04em', textShadow: glitch ? `2px 0 #ff6b35, -2px 0 ${S}` : 'none', transition:'color 0.05s', minHeight:'2.5rem' }}>
          {glitch ? word.split('').map((c, i) => i % 3 === 1 ? glitchChars[i % glitchChars.length] : c).join('') : word}
        </div>
      )}

      {mode === 2 && (
        <div style={{ display:'flex', gap:'2px', minHeight:'2.5rem', alignItems:'center' }}>
          {word.split('').map((c, i) => (
            <span key={i} style={{
              fontFamily:'var(--font-heading)', fontWeight:900, fontSize:'clamp(1.4rem, 4vw, 2.2rem)', color:Y,
              opacity: splitIn ? 1 : 0,
              transform: splitIn ? 'translateY(0)' : 'translateY(20px)',
              transition:`all 0.4s cubic-bezier(0.34,1.56,0.64,1) ${i * 0.06}s`,
            }}>{c === ' ' ? '\u00a0' : c}</span>
          ))}
        </div>
      )}

      {/* Effect pills */}
      <div style={{ display:'flex', gap:'4px' }}>
        {['TW','GL','SP'].map((t, i) => (
          <div key={t} style={{ padding:'0.15rem 0.4rem', fontSize:'0.5rem', fontWeight:800, fontFamily:'monospace', background: mode === i ? Y : '#222', color: mode === i ? B : '#555', border:`1px solid ${mode === i ? B : '#333'}`, transition:'all 0.3s' }}>{t}</div>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   11. SVG Icon Animator
   — Stroke draw-on animation cycling through icons
═══════════════════════════════════════════════════════════════════ */
const ANIM_ICONS = [
  { path: 'M3 12l2 2 4-4m5-5l-9 9', label: 'CHECK', len: 40 },
  { path: 'M12 2v20M2 12h20', label: 'PLUS', len: 48 },
  { path: 'M5 12h14M12 5l7 7-7 7', label: 'ARROW', len: 50 },
  { path: 'M4 4l16 16M20 4L4 20', label: 'CLOSE', len: 46 },
  { path: 'M12 22c5.52 0 10-4.48 10-10S17.52 2 12 2 2 6.48 2 12s4.48 10 10 10z', label: 'CIRCLE', len: 63 },
];

const PreviewSVGAnimator = () => {
  const [idx, setIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let p = 0;
    const id = setInterval(() => {
      p += 3;
      if (p > 110) { p = 0; setIdx(i => (i + 1) % ANIM_ICONS.length); }
      setProgress(Math.min(p, 100));
    }, 16);
    return () => clearInterval(id);
  }, []);

  const icon = ANIM_ICONS[idx];
  const dash = icon.len;
  const offset = dash - (progress / 100) * dash;

  return (
    <div style={{ width:'100%', height:'100%', background:'#f8f7f3', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:'1rem', padding:'1.5rem' }}>
      <div style={{ fontSize:'0.55rem', fontFamily:'monospace', color:'#aaa', letterSpacing:'0.12em' }}>HOVER TO ANIMATE</div>

      {/* Big animated icon */}
      <div style={{ width:'80px', height:'80px', border:`2px solid ${B}`, boxShadow:`4px 4px 0 ${B}`, background:'#fff', display:'flex', alignItems:'center', justifyContent:'center' }}>
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={B} strokeWidth="2" strokeLinecap="square">
          <path d={icon.path} strokeDasharray={dash} strokeDashoffset={offset} style={{ transition:'stroke-dashoffset 0.05s linear' }} />
        </svg>
      </div>

      <div style={{ fontSize:'0.6rem', fontWeight:900, fontFamily:'monospace', color:B, letterSpacing:'0.1em' }}>{icon.label}</div>

      {/* Mini grid */}
      <div style={{ display:'flex', gap:'6px' }}>
        {ANIM_ICONS.map((ic, i) => (
          <div key={i} style={{ width:'24px', height:'24px', border:`2px solid ${i === idx ? B : '#ddd'}`, background: i === idx ? Y : '#fff', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.2s' }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke={i === idx ? B : '#ccc'} strokeWidth="2.5" strokeLinecap="square">
              <path d={ic.path} />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   12. Neo-Brutalist Landing Kit
   — Sections stacking in from top, cycling through hero/features/pricing
═══════════════════════════════════════════════════════════════════ */
const SECTIONS = [
  { label: 'HERO', bg: Y, color: B, h: '56px', content: '★ STOP WAITING. BUILD.' },
  { label: 'FEATURES', bg: '#fff', color: B, h: '36px', content: '✓ Fast  ✓ Bold  ✓ Brutal' },
  { label: 'CTA', bg: B, color: Y, h: '30px', content: 'GET STARTED →' },
  { label: 'PRICING', bg: S, color: B, h: '36px', content: '₹ 2,999  /  one-time' },
  { label: 'FOOTER', bg: '#222', color: Y, h: '20px', content: 'ZEROBLUR © 2025' },
];

const PreviewLandingKit = () => {
  const [visible, setVisible] = useState(0);
  useEffect(() => {
    if (visible < SECTIONS.length) {
      const t = setTimeout(() => setVisible(v => v + 1), 400);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setVisible(0), 2000);
      return () => clearTimeout(t);
    }
  }, [visible]);

  return (
    <div style={{ width:'100%', height:'100%', background:'#f0f0f0', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'1rem', gap:'0.5rem', overflow:'hidden' }}>
      <div style={{ fontSize:'0.55rem', fontFamily:'monospace', color:'#aaa', letterSpacing:'0.1em', marginBottom:'0.25rem' }}>8-SECTION LANDING KIT</div>
      <div style={{ width:'100%', maxWidth:'280px', display:'flex', flexDirection:'column', gap:'3px' }}>
        {SECTIONS.map((s, i) => (
          <div key={i} style={{
            width:'100%', height: i < visible ? s.h : '0px',
            background: s.bg, border: i < visible ? `2px solid ${B}` : 'none',
            boxShadow: i < visible ? `3px 3px 0 ${B}` : 'none',
            display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden',
            transition: 'height 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.2s',
            opacity: i < visible ? 1 : 0,
          }}>
            {i < visible && (
              <span style={{ fontSize:'0.55rem', fontWeight:800, fontFamily:'monospace', color:s.color, whiteSpace:'nowrap', letterSpacing:'-0.01em' }}>
                {s.content}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════════════
   Registry — maps product ID → preview component
═══════════════════════════════════════════════════════════════════ */

const PREVIEWS = {
  'ui-kit-dark-mode':          PreviewUIKit,
  'code-snippet-animate':      PreviewPhysics,
  'notion-template-freelance': PreviewFreelance,
  'icon-pack-geometric':       PreviewIcons,
  'ui-kit-wireframe':          PreviewWireframe,
  'code-snippet-grid':         PreviewBento,
  'code-snippet-scroll':       PreviewScrollReveal,
  'figma-design-system':       PreviewFigma,
  'notion-dashboard-pro':      PreviewDashboard,
  'motion-typography':         PreviewMotionType,
  'svg-icon-animator':         PreviewSVGAnimator,
  'landing-page-kit':          PreviewLandingKit,
};

const LivePreview = ({ productId }) => {
  const Component = PREVIEWS[productId];
  if (!Component) return (
    <div style={{ width:'100%', height:'100%', background:'var(--sage)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'2rem' }}>
      📦
    </div>
  );
  return <Component />;
};

export default LivePreview;

