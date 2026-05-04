import { useState } from "react";

const Icon = ({ name, size = 16, color = "currentColor" }) => {
  const s = { width: size, height: size, display: "inline-block", flexShrink: 0 };
  const icons = {
    globe:      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    users:      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    user:       <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
    building:   <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="1"/><path d="M9 3v18M3 9h6M3 15h6M15 9h6M15 15h6M15 3v18"/></svg>,
    shield:     <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
    lock:       <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
    key:        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"/></svg>,
    eye:        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    server:     <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><rect x="2" y="2" width="20" height="8" rx="2"/><rect x="2" y="14" width="20" height="8" rx="2"/><line x1="6" y1="6" x2="6.01" y2="6"/><line x1="6" y1="18" x2="6.01" y2="18"/></svg>,
    database:   <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>,
    cloud:      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
    mail:       <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    file:       <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/></svg>,
    filetext:   <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
    check:      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><polyline points="20,6 9,17 4,12"/></svg>,
    x:          <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    minus:      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    alert:      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
    bar:        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    layers:     <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><polygon points="12,2 2,7 12,12 22,7"/><polyline points="2,17 12,22 22,17"/><polyline points="2,12 12,17 22,12"/></svg>,
    cpu:        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>,
    git:        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg>,
    link:       <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
    credit:     <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><rect x="1" y="4" width="22" height="16" rx="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
    pen:        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>,
    filter:     <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"/></svg>,
    clock:      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>,
    trending:   <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><polyline points="23,6 13.5,15.5 8.5,10.5 1,18"/><polyline points="17,6 23,6 23,12"/></svg>,
    zap:        <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><polygon points="13,2 3,14 12,14 11,22 21,10 12,10"/></svg>,
    inbox:      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><polyline points="22,12 16,12 14,15 10,15 8,12 2,12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>,
    search:     <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    settings:   <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    vote:       <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14,2 14,8 20,8"/><polyline points="9,15 11,17 15,13"/></svg>,
    scan:       <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><line x1="7" y1="12" x2="17" y2="12"/></svg>,
    flag:       <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>,
    briefcase:  <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>,
    refresh:    <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><polyline points="1,4 1,10 7,10"/><polyline points="23,20 23,14 17,14"/><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"/></svg>,
    world:      <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
    download:   <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  };
  return icons[name] || <svg style={s} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8"><circle cx="12" cy="12" r="10"/></svg>;
};

const C = {
  bg:"#0a0a0a", surf:"#111111", card:"#161616", raised:"#1c1c1c",
  border:"#252525", border2:"#1e1e1e",
  white:"#eeeeee", dim:"#888888", muted:"#444444",
  gold:"#c8a84b",
};

function Arrow({ label, dimmed }) {
  const col = dimmed ? C.muted : C.dim;
  return (
    <div style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:0 }}>
      <div style={{ width:1, height:18, background:col }} />
      {label && (
        <span style={{ fontSize:8, fontWeight:700, letterSpacing:"0.14em", color:col, textTransform:"uppercase",
          background:C.bg, padding:"1px 10px", border:`1px solid ${C.border2}`, lineHeight:1.8 }}>{label}</span>
      )}
      <svg width="10" height="7"><polygon points="5,7 0,0 10,0" fill={col}/></svg>
    </div>
  );
}

function SectionHead({ icon, title, sub }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, padding:"10px 14px",
      background:C.card, borderBottom:`1px solid ${C.border}` }}>
      <div style={{ width:28, height:28, borderRadius:4, border:`1px solid ${C.border}`,
        background:C.raised, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <Icon name={icon} size={14} color={C.dim} />
      </div>
      <div>
        <span style={{ fontSize:11, fontWeight:800, letterSpacing:"0.14em", color:C.white, textTransform:"uppercase" }}>{title}</span>
        {sub && <div style={{ fontSize:9, color:C.muted, marginTop:1 }}>{sub}</div>}
      </div>
    </div>
  );
}

function FeatureRow({ icon, label, sub, full, basic, note }) {
  const [fIncl, bIncl] = [full, basic];
  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 80px 80px",
      borderBottom:`1px solid ${C.border2}`, minHeight:40 }}>
      <div style={{ display:"flex", alignItems:"flex-start", gap:9, padding:"8px 14px" }}>
        <Icon name={icon} size={13} color={C.muted} style={{ marginTop:1 }} />
        <div>
          <div style={{ fontSize:11, fontWeight:600, color:C.white, lineHeight:1.3 }}>{label}</div>
          {sub && <div style={{ fontSize:9, color:C.muted, marginTop:2, lineHeight:1.5 }}>{sub}</div>}
          {note && <div style={{ fontSize:9, color:C.gold, marginTop:2, fontStyle:"italic" }}>{note}</div>}
        </div>
      </div>
      {/* Full col */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center",
        borderLeft:`1px solid ${C.border2}`, background:fIncl?"#161616":"transparent" }}>
        {fIncl
          ? <Icon name="check" size={14} color="#c0c0c0" />
          : <Icon name="minus" size={14} color={C.muted} />}
      </div>
      {/* Basic col */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"center",
        borderLeft:`1px solid ${C.border2}`, background:bIncl?"#141414":"transparent" }}>
        {bIncl
          ? <Icon name="check" size={14} color="#888" />
          : <Icon name="minus" size={14} color="#2a2a2a" />}
      </div>
    </div>
  );
}

function PortalCard({ icon, title, rows, badge }) {
  return (
    <div style={{ flex:1, minWidth:220, border:`1px solid ${C.border}`, borderRadius:6, overflow:"hidden" }}>
      <div style={{ padding:"8px 12px", background:C.card, borderBottom:`1px solid ${C.border}`,
        display:"flex", alignItems:"center", gap:8 }}>
        <Icon name={icon} size={14} color={C.dim} />
        <span style={{ fontSize:11, fontWeight:800, letterSpacing:"0.1em", textTransform:"uppercase", color:C.white }}>{title}</span>
        {badge && <span style={{ marginLeft:"auto", fontSize:9, fontWeight:700, letterSpacing:"0.08em",
          background:`${C.gold}22`, border:`1px solid ${C.gold}44`, color:C.gold, borderRadius:999, padding:"1px 7px" }}>{badge}</span>}
      </div>
      {/* Column headers */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 70px 70px",
        background:C.raised, borderBottom:`1px solid ${C.border2}` }}>
        <div style={{ padding:"4px 12px", fontSize:8, fontWeight:700, letterSpacing:"0.12em", color:C.muted, textTransform:"uppercase" }}>Feature</div>
        <div style={{ padding:"4px 8px", fontSize:8, fontWeight:700, letterSpacing:"0.1em", color:C.gold, textTransform:"uppercase", textAlign:"center", borderLeft:`1px solid ${C.border2}` }}>₦10M</div>
        <div style={{ padding:"4px 8px", fontSize:8, fontWeight:700, letterSpacing:"0.1em", color:C.dim, textTransform:"uppercase", textAlign:"center", borderLeft:`1px solid ${C.border2}` }}>₦2.9M</div>
      </div>
      {rows.map(([label, f, b, note], i) => (
        <div key={i} style={{ display:"grid", gridTemplateColumns:"1fr 70px 70px",
          borderBottom:`1px solid ${C.border2}`,
          background: i%2===0 ? C.surf : C.bg }}>
          <div style={{ padding:"6px 12px" }}>
            <div style={{ fontSize:10, color:C.dim, lineHeight:1.4 }}>{label}</div>
            {note && <div style={{ fontSize:9, color:C.gold, fontStyle:"italic", marginTop:1 }}>{note}</div>}
          </div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", borderLeft:`1px solid ${C.border2}` }}>
            {f ? <Icon name="check" size={12} color="#b0b0b0" /> : <Icon name="minus" size={12} color="#2a2a2a" />}
          </div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", borderLeft:`1px solid ${C.border2}` }}>
            {b ? <Icon name="check" size={12} color="#777" /> : <Icon name="minus" size={12} color="#222" />}
          </div>
        </div>
      ))}
    </div>
  );
}

function MiniCard({ icon, label, sub, full, basic, note }) {
  const incl = full || basic;
  return (
    <div style={{ flex:"0 1 170px", border:`1px solid ${incl?C.border:C.border2}`,
      borderRadius:6, padding:"9px 10px",
      background: incl ? C.surf : "#0d0d0d",
      opacity: incl ? 1 : 0.28 }}>
      <div style={{ display:"flex", alignItems:"center", gap:7, marginBottom:5 }}>
        <Icon name={icon} size={13} color={incl?C.dim:"#2a2a2a"} />
        <span style={{ fontSize:11, fontWeight:700, color:incl?C.white:"#2a2a2a" }}>{label}</span>
      </div>
      <div style={{ fontSize:9.5, color:C.muted, lineHeight:1.5 }}>{sub}</div>
      {note && incl && <div style={{ fontSize:9, color:C.gold, marginTop:3, fontStyle:"italic" }}>{note}</div>}
      {!incl && <div style={{ fontSize:8, color:"#252525", marginTop:4, fontWeight:700, letterSpacing:"0.1em" }}>NOT INCLUDED</div>}
      {/* Plan dots */}
      <div style={{ display:"flex", gap:5, marginTop:6, alignItems:"center" }}>
        <div style={{ display:"flex", alignItems:"center", gap:3 }}>
          <div style={{ width:5, height:5, borderRadius:"50%", background:full?C.gold:"#2a2a2a" }} />
          <span style={{ fontSize:8, color:full?C.gold:"#2a2a2a" }}>₦10M</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:3 }}>
          <div style={{ width:5, height:5, borderRadius:"50%", background:basic?C.dim:"#2a2a2a" }} />
          <span style={{ fontSize:8, color:basic?C.dim:"#2a2a2a" }}>₦2.9M</span>
        </div>
      </div>
    </div>
  );
}

function PipelineRow({ included }) {
  const stages = [
    ["S1","Expression\nof Interest","Auto-ack."],
    ["S2","Preliminary\nScreening","Analyst"],
    ["S3","Document\nSubmission","Originator"],
    ["S4","Due\nDiligence","DD Team"],
    ["S5","Investment\nCommittee","IC Vote"],
    ["S6","Deal\nStructuring","Legal"],
    ["S7","Platform\nListing","Go Live"],
  ];
  const active = true; // pipeline always present, just manual vs auto
  return (
    <div style={{ display:"flex", alignItems:"center", overflowX:"auto", padding:"4px 0" }}>
      {stages.map((s,i) => (
        <div key={i} style={{ display:"flex", alignItems:"center" }}>
          <div style={{ border:`1px solid ${C.border}`, borderRadius:5,
            padding:"6px 8px", minWidth:74, textAlign:"center", background:C.card }}>
            <div style={{ fontSize:10, fontWeight:800, color:C.gold, letterSpacing:"0.04em" }}>{s[0]}</div>
            <div style={{ fontSize:9, color:C.white, marginTop:3, lineHeight:1.35, whiteSpace:"pre-line" }}>{s[1]}</div>
            <div style={{ fontSize:8, color:C.muted, marginTop:2, fontStyle:"italic" }}>{s[2]}</div>
          </div>
          {i < stages.length-1 && (
            <svg width="22" height="12" style={{ flexShrink:0 }}>
              <defs><marker id={`a${i}${included}`} markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto">
                <polygon points="0,0 5,2.5 0,5" fill={C.dim} />
              </marker></defs>
              <line x1="0" y1="6" x2="16" y2="6" stroke={C.dim} strokeWidth="1.2"
                strokeDasharray={included?"none":"4 2"} markerEnd={`url(#a${i}${included})`} />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}

export default function WorkflowDiagram() {
  const [tab, setTab] = useState("diagram");

  return (
    <div style={{ background:C.bg, minHeight:"100vh", fontFamily:"'SF Mono','Consolas','Courier New',monospace", color:C.white }}>

      {/* TOPBAR */}
      <div style={{ background:C.surf, borderBottom:`1px solid ${C.border}`, padding:"14px 20px", position:"sticky", top:0, zIndex:50 }}>
        <div style={{ maxWidth:960, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
          <div>
            <div style={{ fontSize:8, letterSpacing:"0.22em", color:C.muted, textTransform:"uppercase", marginBottom:3 }}>Platform Architecture · Ali3n Technology</div>
            <div style={{ fontSize:17, fontWeight:900, color:C.white, letterSpacing:"0.08em" }}>COFUNDAFRICA — FULL WORKFLOW DIAGRAM</div>
          </div>
          <div style={{ display:"flex", gap:0, border:`1px solid ${C.border}`, borderRadius:5, overflow:"hidden" }}>
            {[["diagram","Full Diagram"],["compare","Feature Comparison"]].map(([id,label]) => (
              <button key={id} onClick={() => setTab(id)} style={{
                padding:"8px 18px", border:"none", cursor:"pointer",
                background: tab===id ? C.white : C.surf,
                borderRight:`1px solid ${C.border}`, transition:"background 0.15s",
              }}>
                <span style={{ fontSize:11, fontWeight:700, color:tab===id?C.bg:C.dim }}>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:960, margin:"0 auto", padding:"20px 16px 60px" }}>

        {tab === "diagram" ? (
          <div>
            {/* LEGEND */}
            <div style={{ display:"flex", alignItems:"center", gap:16, marginBottom:20,
              padding:"10px 14px", border:`1px solid ${C.border}`, borderRadius:6, background:C.surf }}>
              <span style={{ fontSize:10, fontWeight:700, color:C.muted, letterSpacing:"0.1em", textTransform:"uppercase" }}>Legend</span>
              <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                <Icon name="check" size={13} color={C.gold} />
                <div style={{ width:6, height:6, borderRadius:"50%", background:C.gold }} />
                <span style={{ fontSize:10, color:C.dim }}>₦8.5M–₦10M plan</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                <Icon name="check" size={13} color={C.dim} />
                <div style={{ width:6, height:6, borderRadius:"50%", background:C.dim }} />
                <span style={{ fontSize:10, color:C.dim }}>₦2.9M plan included</span>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:5 }}>
                <Icon name="minus" size={13} color="#2a2a2a" />
                <span style={{ fontSize:10, color:"#333" }}>Not included</span>
              </div>
            </div>

            {/* ── LAYER 1: USERS ── */}
            <div style={{ border:`1px solid ${C.border}`, borderRadius:7, overflow:"hidden" }}>
              <SectionHead icon="users" title="Layer 1 — Users" sub="Everyone who accesses the platform" />
              <div style={{ padding:12, background:C.surf, display:"flex", flexWrap:"wrap", gap:10 }}>
                <MiniCard icon="globe"     label="Diaspora Investors" sub="UK · USA · Canada · EU · Asia. Browse and invest in projects." full basic note="Full KYC required before investing" />
                <MiniCard icon="building"  label="Project Originators" sub="African companies submitting projects through the pipeline." full basic note="KYB company verification required" />
                <MiniCard icon="shield"    label="Admin Team" sub="CoFundAfrica staff managing projects, users and compliance." full basic />
                <MiniCard icon="vote"      label="Investment Committee" sub="3–5 member approval panel. Role within Admin portal — not a separate portal." full basic note="Majority vote to pass Stage 5" />
                <MiniCard icon="search"    label="DD Specialists" sub="External due diligence experts. View-only, Stage 4 access only." full={true} basic={false} />
                <MiniCard icon="user"      label="Public Visitor" sub="Anyone browsing the marketing website. No account needed." full basic />
              </div>
            </div>

            <Arrow label="every user passes through" />

            {/* ── LAYER 2: SECURITY ── */}
            <div style={{ border:`1px solid ${C.border}`, borderRadius:7, overflow:"hidden" }}>
              <SectionHead icon="shield" title="Layer 2 — Security Gate" sub="All authentication, identity verification and access control" />
              {/* col headers */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 80px 80px",
                background:C.raised, borderBottom:`1px solid ${C.border2}` }}>
                <div style={{ padding:"5px 14px", fontSize:8, fontWeight:700, letterSpacing:"0.12em", color:C.muted, textTransform:"uppercase" }}>Control</div>
                <div style={{ padding:"5px 8px", fontSize:8, fontWeight:700, letterSpacing:"0.1em", color:C.gold, textTransform:"uppercase", textAlign:"center", borderLeft:`1px solid ${C.border2}` }}>₦10M</div>
                <div style={{ padding:"5px 8px", fontSize:8, fontWeight:700, letterSpacing:"0.1em", color:C.dim, textTransform:"uppercase", textAlign:"center", borderLeft:`1px solid ${C.border2}` }}>₦2.9M</div>
              </div>
              <div style={{ background:C.surf }}>
                <FeatureRow icon="lock"   label="HTTPS / TLS Encryption" sub="All data encrypted in transit. 256-bit." full basic />
                <FeatureRow icon="key"    label="Role-Based Access Control (RBAC)" sub="Each user type sees only their permitted area." full basic note="Full RBAC (₦10M) vs simplified roles (₦2.9M)" />
                <FeatureRow icon="scan"   label="KYC Identity Verification" sub="Gov ID + liveness check via Smile Identity API." full basic note="Subscription (₦10M) vs pay-as-you-go ~$1/user (₦2.9M)" />
                <FeatureRow icon="building" label="KYB Business Verification" sub="Company reg, director checks, beneficial owners." full basic />
                <FeatureRow icon="eye"    label="2-Factor Authentication (2FA)" sub="Phone code required for all admin accounts." full={true} basic={false} />
                <FeatureRow icon="flag"   label="Sanctions Screening (Comply Advantage)" sub="Real-time OFAC, UN, EU, UK HM Treasury checks." full={true} basic={false} />
                <FeatureRow icon="search" label="PEP Screening" sub="Politically Exposed Persons database check." full={true} basic={false} />
                <FeatureRow icon="zap"    label="WAF + DDoS Protection (Cloudflare)" sub="Blocks automated attacks before they reach the platform." full={true} basic={false} />
                <FeatureRow icon="clock"  label="Rate Limiting" sub="Auto-block brute force and bot login attempts." full={true} basic={false} />
              </div>
            </div>

            <Arrow label="grants access to" />

            {/* ── LAYER 3: PORTALS ── */}
            <div style={{ border:`1px solid ${C.border}`, borderRadius:7, overflow:"hidden" }}>
              <SectionHead icon="cpu" title="Layer 3 — The Three Portals" sub="3 role-based dashboards on one platform. IC is a role inside Admin, not a separate portal." />
              <div style={{ padding:12, background:C.surf, display:"flex", flexWrap:"wrap", gap:10 }}>
                <PortalCard icon="globe" title="Investor Portal" badge="Diaspora Investors" rows={[
                  ["Registration + KYC onboarding flow", true, true],
                  ["Browse & filter projects (sector, SDG, return type)", true, true],
                  ["Investment Information Memorandum (IIM) viewer", true, true],
                  ["Capital commitment — select investment structure", true, true],
                  ["Portfolio dashboard — returns, milestones", true, true],
                  ["Document vault — signed agreements, reports", true, false],
                  ["Escrow-linked subscription payment flow", true, false],
                  ["Quarterly notifications + update alerts", true, true],
                ]} />
                <PortalCard icon="building" title="Originator Portal" badge="Project Originators" rows={[
                  ["EOI submission form — auto-acknowledgement", true, true],
                  ["Real-time pipeline stage tracker", true, true],
                  ["Document upload system (100MB, categorised)", true, true, "₦10M: versioned + DMS | ₦2.9M: basic upload"],
                  ["Admin message inbox + deadline tracking", true, true],
                  ["Term sheet review + DocuSign e-signature", true, false],
                  ["Post-listing milestone reporting dashboard", true, true],
                  ["In-app + email notifications", true, true],
                ]} />
                <PortalCard icon="settings" title="Admin Dashboard" badge="Internal Team + IC (as role)" rows={[
                  ["Master pipeline view — all 7 stages, filterable", true, true],
                  ["Screening scorecard tool (Stage 2)", true, true],
                  ["IC vote/approval workflow — majority vote, logged", true, true],
                  ["Due diligence workspace — assign pillars", true, false],
                  ["User management — KYC status, roles", true, true],
                  ["Compliance dashboard + SAR filing", true, false],
                  ["Platform analytics — capital, sectors, geographies", true, false],
                  ["Audit log viewer (immutable record)", true, false],
                ]} />
              </div>
              {/* IC note */}
              <div style={{ margin:"0 12px 12px", padding:"8px 12px",
                border:`1px solid ${C.border2}`, borderRadius:5, background:C.card,
                display:"flex", gap:8, alignItems:"flex-start" }}>
                <Icon name="vote" size={13} color={C.gold} />
                <span style={{ fontSize:10, color:C.muted, lineHeight:1.6 }}>
                  <strong style={{ color:C.dim }}>Investment Committee (IC)</strong> — 3–5 members with a dedicated view inside the Admin Dashboard. They review DD reports, cast votes (majority required), and all decisions are permanently logged. They log in through the Admin portal using their own credentials and role.
                </span>
              </div>
            </div>

            <Arrow label="project originators flow through" />

            {/* ── LAYER 4: PIPELINE ── */}
            <div style={{ border:`1px solid ${C.border}`, borderRadius:7, overflow:"hidden" }}>
              <SectionHead icon="refresh" title="Layer 4 — 7-Stage Project Onboarding Pipeline" sub="Both plans include all 7 stages. Difference: automated triggers (₦10M) vs manual admin management (₦2.9M)" />
              <div style={{ padding:12, background:C.surf }}>
                <PipelineRow included={true} />
                {/* Plan note */}
                <div style={{ marginTop:10, display:"grid", gridTemplateColumns:"1fr 1fr", gap:8 }}>
                  <div style={{ padding:"8px 12px", border:`1px solid ${C.border}`, borderRadius:5, background:C.card }}>
                    <div style={{ fontSize:9, fontWeight:700, color:C.gold, letterSpacing:"0.1em", marginBottom:5 }}>₦8.5M – ₦10M PIPELINE</div>
                    {["Automated stage transitions with logic rules","System notifications trigger at each stage","Deadline tracking and auto-reminders built in","Third-party DD specialist access management","Full audit trail per stage"].map((t,i) => (
                      <div key={i} style={{ display:"flex", gap:6, alignItems:"flex-start", marginBottom:3 }}>
                        <Icon name="check" size={11} color="#b0b0b0" />
                        <span style={{ fontSize:10, color:C.dim, lineHeight:1.4 }}>{t}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ padding:"8px 12px", border:`1px solid ${C.border2}`, borderRadius:5, background:C.raised }}>
                    <div style={{ fontSize:9, fontWeight:700, color:C.dim, letterSpacing:"0.1em", marginBottom:5 }}>₦2.9M PIPELINE</div>
                    {["All 7 stages present as a manual workflow","Admin manually moves projects between stages","Email notifications triggered at each stage","Basic deadline visibility for admin team","Pipeline tracker visible to originator"].map((t,i) => (
                      <div key={i} style={{ display:"flex", gap:6, alignItems:"flex-start", marginBottom:3 }}>
                        <Icon name="check" size={11} color="#777" />
                        <span style={{ fontSize:10, color:C.muted, lineHeight:1.4 }}>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* DD Pillars */}
                <div style={{ marginTop:10, padding:"8px 12px", background:C.card, borderRadius:5, border:`1px solid ${C.border2}` }}>
                  <div style={{ fontSize:8, fontWeight:700, letterSpacing:"0.12em", color:C.gold, marginBottom:7 }}>STAGE 4 — 6 DUE DILIGENCE PILLARS</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
                    {[["credit","Commercial"],["cpu","Technical"],["filetext","Legal"],["flag","Environmental & Social"],["scan","AML / KYC"],["briefcase","Management"]].map(([ic,lab]) => (
                      <div key={lab} style={{ display:"flex", alignItems:"center", gap:5,
                        padding:"3px 10px", borderRadius:999, border:`1px solid ${C.border}`, background:C.raised }}>
                        <Icon name={ic} size={11} color={C.muted} />
                        <span style={{ fontSize:10, color:C.dim }}>{lab}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Arrow label="powered by" />

            {/* ── LAYER 5: BACKEND ── */}
            <div style={{ border:`1px solid ${C.border}`, borderRadius:7, overflow:"hidden" }}>
              <SectionHead icon="server" title="Layer 5 — Backend & Infrastructure" sub="The technology stack running underneath both plans" />
              <div style={{ padding:12, background:C.surf, display:"flex", flexWrap:"wrap", gap:10 }}>
                <MiniCard icon="cpu"      label="NestJS API"           sub="All server logic, workflows, security and routing." full basic />
                <MiniCard icon="database" label="PostgreSQL Database"  sub="Financial-grade ACID-compliant database." full={true} basic={true} note="AWS RDS (₦10M) / Supabase (₦2.9M)" />
                <MiniCard icon="cloud"    label="File Storage"         sub="All uploaded documents, encrypted and access-controlled." full basic note="AWS S3 (₦10M) / Cloudflare R2 (₦2.9M)" />
                <MiniCard icon="mail"     label="Email Engine"         sub="Transactional emails for all workflow notifications." full={true} basic={true} note="SendGrid (₦10M) / Custom SMTP (₦2.9M)" />
                <MiniCard icon="file"     label="Audit Log Engine"     sub="Immutable, permanent record. Cannot be altered by anyone." full={true} basic={false} />
                <MiniCard icon="git"      label="CI/CD Pipeline"       sub="Auto-deploy on every code push. GitHub Actions." full={true} basic={false} />
                <MiniCard icon="zap"      label="Rate Limiting Layer"  sub="Protects API from brute force and abuse." full={true} basic={false} />
                <MiniCard icon="server"   label="VPS / Cloud Hosting"  sub="Server that runs the full platform." full={true} basic={true} note="AWS EC2 (₦10M) / DigitalOcean VPS (₦2.9M)" />
              </div>
            </div>

            <Arrow label="connects to" />

            {/* ── LAYER 6: INTEGRATIONS ── */}
            <div style={{ border:`1px solid ${C.border}`, borderRadius:7, overflow:"hidden" }}>
              <SectionHead icon="link" title="Layer 6 — Third-Party Integrations" sub="External services the platform connects to" />
              <div style={{ padding:12, background:C.surf, display:"flex", flexWrap:"wrap", gap:10 }}>
                <MiniCard icon="scan"     label="Smile Identity"       sub="KYC — Government ID + liveness verification." full={true} basic={true} note="Subscription (₦10M) / PAYG $1/user (₦2.9M)" />
                <MiniCard icon="flag"     label="Comply Advantage"     sub="AML — Real-time sanctions and PEP screening." full={true} basic={false} />
                <MiniCard icon="pen"      label="DocuSign"             sub="Legal e-signatures for term sheets and agreements." full={true} basic={false} />
                <MiniCard icon="credit"   label="Escrow Bank (NGN)"    sub="Licensed Nigerian bank. Funds ring-fenced per project." full={true} basic={false} note="Wema / Stanbic / GTB — TBC with client" />
                <MiniCard icon="world"    label="Escrow Bank (Intl)"   sub="USD / GBP / EUR diaspora flows. SWIFT-enabled." full={true} basic={false} />
                <MiniCard icon="cloud"    label="AWS (EC2 + RDS)"      sub="Cloud hosting. Nigerian region availability." full={true} basic={false} />
                <MiniCard icon="server"   label="DigitalOcean VPS"     sub="Cost-effective hosting for entry-level plan." full={false} basic={true} />
                <MiniCard icon="globe"    label="Cloudflare CDN"       sub="DDoS protection and global performance." full={true} basic={false} />
                <MiniCard icon="mail"     label="SendGrid"             sub="Transactional email delivery at scale." full={true} basic={false} />
                <MiniCard icon="lock"     label="SSL Certificate"      sub="Let's Encrypt. Free, auto-renewing HTTPS." full basic />
                <MiniCard icon="file"     label="Domain Registration"  sub=".com or .africa domain name." full basic />
              </div>
            </div>

            {/* PLAN SUMMARY */}
            <div style={{ marginTop:16, display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {[
                { price:"₦8.5M – ₦10M", timeline:"4–5 months", col:C.gold, items:[
                  "All 3 portals — production grade",
                  "Automated 7-stage pipeline with logic",
                  "Full KYC + AML + Sanctions screening",
                  "DocuSign legal e-signatures",
                  "Escrow bank integration (NGN + Intl)",
                  "Immutable audit trail",
                  "2FA for admin accounts",
                  "Platform analytics + SDG reporting",
                  "Security penetration testing",
                  "AWS cloud (Nigerian region)",
                ]},
                { price:"₦2.9M", timeline:"6–8 weeks", col:C.dim, items:[
                  "All 3 portals — simplified, functional",
                  "Manual 7-stage pipeline (admin-managed)",
                  "KYC verification (pay-as-you-go)",
                  "Basic document upload system",
                  "Email notification engine",
                  "IC voting workflow",
                  "Basic portfolio dashboard",
                  "DigitalOcean VPS hosting",
                  "Domain + SSL certificate",
                  "Post-launch support (6 months)",
                ]},
              ].map((p,i) => (
                <div key={i} style={{ border:`1px solid ${i===0?p.col+"55":C.border}`, borderRadius:7, overflow:"hidden" }}>
                  <div style={{ padding:"10px 14px", background:C.card, borderBottom:`1px solid ${C.border}` }}>
                    <div style={{ fontSize:8, fontWeight:700, letterSpacing:"0.14em", color:C.muted, textTransform:"uppercase", marginBottom:4 }}>
                      {i===0 ? "— Recommended MVP" : "— Entry Level"}
                    </div>
                    <div style={{ fontSize:22, fontWeight:900, color:p.col }}>{p.price}</div>
                    <div style={{ fontSize:10, color:C.muted, marginTop:2 }}>{p.timeline}</div>
                  </div>
                  <div style={{ padding:"10px 14px", background:C.surf }}>
                    {p.items.map((item,j) => (
                      <div key={j} style={{ display:"flex", alignItems:"flex-start", gap:7, marginBottom:5 }}>
                        <Icon name="check" size={12} color={p.col} />
                        <span style={{ fontSize:10.5, color:C.dim, lineHeight:1.4 }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

          </div>
        ) : (
          /* ── COMPARISON TAB ── */
          <div>
            <div style={{ fontSize:11, color:C.muted, marginBottom:14, lineHeight:1.7 }}>
              Complete feature list. Both plans include all 3 portals. The difference is depth of automation, compliance tooling, and third-party integrations.
            </div>
            <div style={{ border:`1px solid ${C.border}`, borderRadius:7, overflow:"hidden" }}>
              {/* Header */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 130px 130px",
                background:C.card, borderBottom:`1px solid ${C.border}` }}>
                <div style={{ padding:"8px 14px", fontSize:9, fontWeight:700, letterSpacing:"0.12em", color:C.muted, textTransform:"uppercase" }}>Feature</div>
                <div style={{ padding:"8px 14px", fontSize:9, fontWeight:700, letterSpacing:"0.1em", color:C.gold, textTransform:"uppercase", textAlign:"center", borderLeft:`1px solid ${C.border}` }}>₦8.5M – ₦10M</div>
                <div style={{ padding:"8px 14px", fontSize:9, fontWeight:700, letterSpacing:"0.1em", color:C.dim, textTransform:"uppercase", textAlign:"center", borderLeft:`1px solid ${C.border}` }}>₦2.9M</div>
              </div>
              {[
                ["PORTALS & DASHBOARDS", null, null, true],
                ["Marketing Website (full, SEO-optimised, CMS)", true, true],
                ["Investor Portal — full", true, false],
                ["Investor Portal — simplified (no escrow, no vault)", false, true],
                ["Originator Portal — full (DocuSign, DMS, versioning)", true, false],
                ["Originator Portal — simplified (basic upload, email)", false, true],
                ["Admin Dashboard — full (analytics, compliance, audit log)", true, false],
                ["Admin Dashboard — simplified (pipeline management, IC)", false, true],
                ["IC Voting Workflow (role within Admin)", true, true],
                ["PIPELINE & WORKFLOW", null, null, true],
                ["Full 7-Stage Pipeline (automated logic per stage)", true, false],
                ["Full 7-Stage Pipeline (manual admin management)", false, true],
                ["6-Pillar DD Framework workspace", true, false],
                ["Pipeline visible to originator in real time", true, true],
                ["SECURITY & COMPLIANCE", null, null, true],
                ["HTTPS / TLS Encryption", true, true],
                ["Role-Based Access Control (RBAC)", true, true],
                ["2-Factor Authentication (2FA) for admins", true, false],
                ["KYC Identity Verification (Smile Identity)", true, true],
                ["KYB Business Verification", true, true],
                ["AML Sanctions Screening (Comply Advantage)", true, false],
                ["PEP Screening", true, false],
                ["WAF + DDoS Protection (Cloudflare)", true, false],
                ["Immutable Audit Trail", true, false],
                ["Security Penetration Testing", true, false],
                ["INTEGRATIONS", null, null, true],
                ["Escrow Bank — Nigeria (NGN, per-project)", true, false],
                ["Escrow Bank — International (USD/GBP/EUR)", true, false],
                ["DocuSign e-Signatures", true, false],
                ["SendGrid Email", true, false],
                ["Custom SMTP Email (in-house)", false, true],
                ["AWS Cloud Hosting (Nigerian region)", true, false],
                ["DigitalOcean VPS Hosting", false, true],
                ["REPORTING & ANALYTICS", null, null, true],
                ["Platform analytics dashboard", true, false],
                ["Investor portfolio dashboard", true, true],
                ["SDG impact reporting", true, false],
                ["Exportable PDF/Excel reports", true, false],
                ["POST-LAUNCH", null, null, true],
                ["6-month support retainer included", true, true],
                ["Staff training and documentation", true, true],
              ].map((row, i) => {
                if (row[3]) return (
                  <div key={i} style={{ display:"grid", gridTemplateColumns:"1fr 130px 130px",
                    background:C.raised, borderBottom:`1px solid ${C.border2}` }}>
                    <div style={{ padding:"5px 14px", fontSize:8, fontWeight:700, letterSpacing:"0.14em", color:C.muted, textTransform:"uppercase" }}>{row[0]}</div>
                    <div style={{ borderLeft:`1px solid ${C.border2}` }} />
                    <div style={{ borderLeft:`1px solid ${C.border2}` }} />
                  </div>
                );
                const [label, full, basic] = row;
                return (
                  <div key={i} style={{ display:"grid", gridTemplateColumns:"1fr 130px 130px",
                    background: i%2===0 ? C.surf : C.bg, borderBottom:`1px solid ${C.border2}` }}>
                    <div style={{ padding:"6px 14px", fontSize:11, color:C.dim, display:"flex", alignItems:"center" }}>{label}</div>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", borderLeft:`1px solid ${C.border2}` }}>
                      {full ? <Icon name="check" size={13} color="#b8b8b8" /> : <Icon name="minus" size={13} color="#2a2a2a" />}
                    </div>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"center", borderLeft:`1px solid ${C.border2}` }}>
                      {basic ? <Icon name="check" size={13} color="#888" /> : <Icon name="minus" size={13} color="#222" />}
                    </div>
                  </div>
                );
              })}
              {/* Bottom row */}
              <div style={{ display:"grid", gridTemplateColumns:"1fr 130px 130px", background:C.card, borderTop:`1px solid ${C.border}` }}>
                <div style={{ padding:"10px 14px", fontSize:11, fontWeight:700, color:C.white }}>Ready to onboard real investors at launch?</div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6, borderLeft:`1px solid ${C.border}`, padding:"10px" }}>
                  <Icon name="check" size={14} color={C.gold} />
                  <span style={{ fontSize:10, fontWeight:700, color:C.gold }}>FULLY</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:6, borderLeft:`1px solid ${C.border}`, padding:"10px" }}>
                  <Icon name="check" size={14} color={C.dim} />
                  <span style={{ fontSize:10, fontWeight:700, color:C.dim }}>PARTIALLY</span>
                </div>
              </div>
            </div>
            <div style={{ marginTop:12, padding:"10px 14px", border:`1px solid ${C.border}`, borderRadius:6,
              background:C.surf, display:"flex", gap:9, alignItems:"flex-start" }}>
              <Icon name="alert" size={13} color={C.muted} />
              <span style={{ fontSize:11, color:C.muted, lineHeight:1.7 }}>
                <strong style={{ color:C.dim }}>Both plans include all 3 portals.</strong> The ₦2.9M plan is a functional, launchable platform — originators can submit projects, admins can manage the pipeline, and verified investors can browse and commit capital. The ₦8.5M–₦10M plan adds full automation, deep compliance tooling, legal integrations, and institutional-grade security required to scale.
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
