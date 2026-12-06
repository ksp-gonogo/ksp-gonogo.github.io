import{j as n}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{r as u}from"./ext-react-C0MU9AHG.js";import g,{css as J,keyframes as Gn,createGlobalStyle as Yn}from"./ext-styled-components-DAuodqsN.js";import{q as tn,e as Xn,u as nn,v as Kn,b as ut,g as Ke,N as Vn,l as qn,m as Jn,C as Zn,r as ft}from"./TinyEssentials-ENEXD5bb.js";import{E as at,cj as ot,bd as K,ab as oe,ci as we,c9 as Ne,n as Qn,F as ye,m as je,y as ke,bf as er,cc as ht,ck as tr,a2 as se,be as Z,bR as pt,cl as nr,cm as rr,cn as ar,aX as or,co as sr,bU as ir,aT as mt,aB as $e,bb as rn,cg as lr,cp as an,ch as vt,g as cr,c5 as le,e as ie,a0 as dr,cq as ur,bW as fr,aw as hr,W as pr,bc as re,cr as mr,$ as on,c8 as Me,aL as vr,al as gr,bP as Ve,c1 as xr,c0 as br,cs as st,bA as wr,b8 as yr,X as jr,l as Pe,B as sn,I as qe,i as kr,ct as it,c7 as ln,bz as $r,ac as cn,bZ as Mr,bH as _r,ca as gt,aH as Er,cu as Rr,cb as xt,bO as bt,ad as Sr}from"./Modal-Cp385Jhl.js";import{dU as He,e3 as wt,dK as _e,c7 as Ir,fv as Tr,ga as Cr,e1 as Ee,dJ as yt,a9 as Ar,fO as ue,fu as dn}from"./context-DFn2Ufef.js";import"./ksp-enum-names-CmLYfuW3.js";import"./logger-2_QM1wvD.js";import"./use-command-u8ggRvy-.js";import{J as ce,N as de,p as Je,K as un,M as Lr,v as Dr,e as ae,O as Nr,H as Pr,l as zr,w as Fr,q as jt}from"./contributionsRead-CSNn4bES.js";import{a as Or,r as Hr,b as Br}from"./Notice-Bm1jtD9N.js";import{r as Ur}from"./ext-react-dom-DVisZhm3.js";import{l as Wr}from"./plan-J2qbqT2j.js";import"./use-transmissions-CKlk4lCU.js";import"./provider-patches-qFmK88TT.js";import{r as Gr}from"./control-frame-to-read-frame-BTjZvcUy.js";import{d as ge,a as Yr,e as Xr}from"./resource-transfer-Duep8oEX.js";function Rl({items:e,onSelect:t,onDismiss:r,"aria-label":o,style:a,header:s,footer:i,emptyLabel:l="No actions",otherLabel:d="Other"}){const m=u.useRef(null),p=u.useId(),[x,b]=u.useState(0),h=tn(e,d),c=h.flatMap(([,k])=>k),v=c.length;u.useEffect(()=>{const k=m.current;if(!k)return;if(v===0){k.focus();return}k.querySelectorAll('[role="menuitem"]')[x]?.focus()},[x,v]),u.useEffect(()=>{const k=y=>{const j=m.current;j&&y.target instanceof Node&&!j.contains(y.target)&&r()};return document.addEventListener("pointerdown",k),()=>document.removeEventListener("pointerdown",k)},[r]);const $=u.useCallback(k=>{if(k.key==="Escape"){k.stopPropagation(),r();return}if(k.key==="Tab"){r();return}if(c.length!==0)switch(k.key){case"ArrowDown":k.preventDefault(),b(y=>Math.min(y+1,c.length-1));break;case"ArrowUp":k.preventDefault(),b(y=>Math.max(y-1,0));break;case"Home":k.preventDefault(),b(0);break;case"End":k.preventDefault(),b(c.length-1);break}},[c.length,r]);return n.jsxs(Qr,{ref:m,role:v>0?"menu":void 0,"aria-label":o,onKeyDown:$,tabIndex:-1,style:a,children:[s,c.length===0?n.jsx(at,{layout:"fill",children:l}):h.map(([k,y],j)=>n.jsxs("div",{...h.length>1?{role:"group","aria-labelledby":`${p}-group-${j}`}:{role:"none"},children:[h.length>1?n.jsx(ea,{id:`${p}-group-${j}`,"aria-hidden":"true",children:k}):null,y.map(E=>{const f=c.indexOf(E);if(E.command)return n.jsx(qr,{item:E,command:E.command,tabIndex:f===x?0:-1,onFocus:()=>b(f),onSelect:t},E.key);const M=E.disabled||E.unavailable!==void 0;return n.jsx(Vr,{tip:Kr(E),children:n.jsx(fn,{type:"button",role:"menuitem","aria-label":E["aria-label"],"data-predicted":E.advise?"at-risk":void 0,"aria-disabled":M||void 0,$disabled:M,tabIndex:f===x?0:-1,onFocus:()=>b(f),onClick:()=>{M||t(E.key)},children:E.label})},E.key)})]},k)),i]})}function Kr(e){return e.advise?`Likely to be refused: ${e.advise}.`:e.unavailable??e.tip}function Vr({tip:e,children:t}){return e?n.jsx(K,{text:e,children:t}):t}function qr({item:e,command:t,tabIndex:r,onFocus:o,onSelect:a}){const s=ot({command:t,unavailable:e.unavailable,advise:e.advise}),{control:i}=s,l=u.useRef(!1),d=i.command.handle.railed===!0,m=e.confirmLabel!==void 0;u.useEffect(()=>{l.current&&!d&&!i.isSent&&(l.current=!1,a(e.key))},[i.isSent,d,a,e.key]);const p=s.word??(i.isArmed?e.confirmLabel:null);return n.jsxs(n.Fragment,{children:[n.jsx(K,{text:s.tip??e.tip,children:n.jsxs(fn,{type:"button",role:"menuitem","aria-label":e["aria-label"],"aria-disabled":e.disabled||s.inert||void 0,$disabled:e.disabled||s.inert,tabIndex:r,onFocus:o,"data-command-edge":s.edge["data-command-edge"],"data-command-phase":s.edge["data-command-phase"],"data-stream":s.edge["data-stream"],"data-predicted":s.edge["data-predicted"],onClick:()=>{if(e.disabled||s.inert)return;const x=i.isArmed;i.press(m),!(m&&!x)&&(d?a(e.key):l.current=!0)},children:[n.jsx(Jr,{children:e.label}),n.jsx(Zr,{"aria-hidden":"true",children:p})]})}),n.jsx(oe,{visuallyHidden:!0,children:s.announce})]})}const Jr=g.span`
  flex: 1;
`,Zr=g.span`
  position: absolute;
  inset-inline-end: var(--gap-related);
  top: 50%;
  transform: translateY(-50%);
  padding-inline: var(--gap-related-dense);
  background: var(--color-surface-raised);
  pointer-events: none;
  &:empty {
    display: none;
  }
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Qr=g.div`
  position: absolute;
  min-width: 180px;
  max-width: 280px;
  max-height: 280px;
  overflow-y: auto;
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  padding: var(--inset-menu-list);
  z-index: var(--z-dropdown);
`,ea=g.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  padding: var(--inset-menu-group-label);
`,fn=g.button`
  position: relative;
  /* A border of its own, clear at rest, so the state edges of a command are drawn on the item's box as on every other input. */
  border: var(--border-width-hairline) solid transparent;
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  width: 100%;
  text-align: left;
  background: transparent;
  color: var(--color-text-primary);
  font: inherit;
  font-size: var(--font-size-compact);
  padding: var(--inset-menu-item);
  cursor: pointer;

  &:hover[aria-disabled="false"],
  &:hover:not([aria-disabled]) {
    background: var(--color-border-subtle);
  }

  ${we}
  /* The background marks the focused row where the ring meets the menu border. */
  &:focus-visible {
    background: var(--color-border-subtle);
  }

  &[aria-disabled="true"] {
    color: var(--color-text-faint);
    cursor: default;
  }

  ${Ne}

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`;function Sl({settings:e,values:t,onChange:r}){return e.length===0?null:n.jsx(n.Fragment,{children:e.flatMap(o=>o.fields.map(a=>{const i=t?.[o.namespace]?.[a.key]??a.default,l=a.label??a.key,d=`augment-setting-${o.namespace}-${a.key}`;return a.type===He.Bool?n.jsx(Qn,{children:n.jsx(Xn,{checked:!!i,onChange:m=>r(o.namespace,a.key,m),label:l})},`${o.namespace}.${a.key}`):n.jsxs(ye,{children:[n.jsx(je,{htmlFor:d,children:l}),n.jsx(ke,{id:d,type:a.type===He.Number?"number":"text",value:i===void 0?"":String(i),onChange:m=>{const p=m.target.value;if(a.type!==He.Number){r(o.namespace,a.key,p);return}if(p===""){r(o.namespace,a.key,void 0);return}const x=Number(p);Number.isFinite(x)&&r(o.namespace,a.key,x)}})]},`${o.namespace}.${a.key}`)}))})}function Il({fallback:e,gap:t="related-dense",children:r,...o}){return n.jsxs(n.Fragment,{children:[n.jsx(hn,{$gap:t,...o,children:r}),n.jsx(ta,{children:e})]})}const hn=g.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>ce[e]};
`,ta=g.div`
  ${hn}:not(:empty) + & {
    display: none;
  }
`,kt=12,Te=8;function na(e,t,r){return{left:$t(e.x,t.w,r.w),top:$t(e.y,t.h,r.h)}}function $t(e,t,r){const o=e+kt;if(o+t<=r-Te)return o;const a=e-kt-t;return a>=Te?a:Math.max(Te,r-Te-t)}const ra="–";function Tl({min:e,max:t,wrapsAt:r,className:o,...a}){const s=wt(e),i=wt(t);return e==null||t==null||s===null||i===null?n.jsx(De,{className:o,children:de}):r!==void 0&&Math.abs(i-s)>=r/2?n.jsx(De,{className:o,children:"(precesses)"}):n.jsx(er,{of:e.unit,separate:!0,...a,children:n.jsx(aa,{min:e,max:t,className:o})})}function aa({min:e,max:t,className:r}){const o=ht(e);return ht(t),tr(e)?n.jsx(De,{className:r,children:n.jsxs(sa,{children:[n.jsx("span",{"aria-hidden":"true",children:"~"}),n.jsx(se,{children:"approximately "}),n.jsx(Z,{value:e})]})}):n.jsxs(De,{className:r,children:[n.jsx("span",{"aria-hidden":"true",children:n.jsx(Z,{value:e,hideUnitInGroup:!0})}),n.jsx(se,{children:Je(e,o)}),n.jsx(oa,{"aria-hidden":"true",children:ra}),n.jsx(se,{children:" to "}),n.jsx(Z,{value:t})]})}const De=g.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-figure-parts);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,oa=g.span`
  color: var(--color-text-faint);
`,sa=g.span`
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
`,ia={app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"};function Cl({surface:e,pad:t,bordered:r=!1,radius:o,children:a,...s}){return n.jsx(la,{$surface:e,$pad:t,$bordered:r,$radius:o,...s,children:a})}const la=g.div`
  ${({$surface:e})=>e&&`background: ${ia[e]};`}
  ${({$bordered:e})=>e&&"border: var(--border-width-hairline) solid var(--color-border-subtle);"}
  ${({$radius:e})=>e&&`border-radius: ${un[e]};`}
  ${({$pad:e})=>e&&`padding: var(${Lr[e]});`}
`,pn=u.forwardRef(function({equalWidth:t=!0,gap:r,children:o,...a},s){return n.jsx(ca,{ref:s,$equalWidth:t,$gap:r,...a,children:o})}),ca=g.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${({$equalWidth:e})=>e?"1fr":"auto"};
  align-items: stretch;
  width: max-content;
  max-width: 100%;
  gap: ${({$gap:e})=>e?ce[e]:"var(--gap-related)"};
`,da="3px",ua=g(Br)`
  --gap-related: var(--gap-related-compact);
  --gap-section: var(--gap-section-compact);
  --bleed-inline: 0px;

  position: relative;
  background: var(--color-surface-sunken);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  ${({$standalone:e})=>e?"padding: var(--inset-surface-standalone);":"padding: var(--inset-surface);"}
  ${({$tone:e})=>e?`border-left: var(--border-width-strong) solid ${pt(e)};`:""}
  ${({$identityColor:e})=>e?`
    &::before {
      content: "";
      position: absolute;
      top: -1px;
      left: 50%;
      transform: translateX(-50%);
      width: var(--size-mark);
      height: ${da};
      background: ${e};
      border-radius: var(--radius-regular) var(--radius-regular) 0 0;
    }
  `:""}
  ${({$dimmed:e,$tone:t})=>e?`
    --color-text-primary: var(--color-text-muted);
    color: var(--color-text-muted);
    ${t?`border-left-color: color-mix(in srgb, ${pt(t)} 50%, transparent);`:""}
    &::before {
      opacity: 0.5;
    }
  `:""}
`;function fa({tone:e,dimmed:t,identityColor:r,standalone:o,...a}){return Hr(ua,{...a,$tone:e,$dimmed:t,$identityColor:r,$standalone:o})}const Al=Object.assign(fa,Or);function Ll(e,t){if(!t)return{disabled:!1,disabledReason:void 0,predictedOutcome:void 0,tip:void 0};const r=`${t.charAt(0).toUpperCase()}${t.slice(1)}`;return e.gateStopsPress===!0?{disabled:!0,disabledReason:r,predictedOutcome:void 0,tip:void 0}:{disabled:!1,disabledReason:void 0,predictedOutcome:"at-risk",tip:`Likely to be refused: ${t}.`}}function Dl({options:e,value:t,onChange:r,disabledReason:o,"aria-label":a,"aria-labelledby":s}){const i=o!==void 0&&o!=="",l=u.useRef([]),d=u.useRef(null),m=e.findIndex(b=>b.value===t),p=nn(()=>d.current,()=>l.current[m],String(m),!0),x=(b,h)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(b.key)||(b.preventDefault(),i))return;const c=h===0?1:0;r(e[c].value),l.current[c]?.focus()};return n.jsx(K,{text:i?o:void 0,children:n.jsxs(mn,{ref:d,role:"radiogroup","aria-label":a,"aria-labelledby":s,"aria-disabled":i||void 0,$disabled:i,children:[p&&m>=0&&n.jsx(gn,{"aria-hidden":"true",$tone:e[m].tone??"neutral",style:{left:p.left,width:p.width}}),e.map((b,h)=>{const c=b.value===t;return n.jsx(xn,{ref:v=>{l.current[h]=v},type:"button",role:"radio","aria-checked":c,"aria-disabled":i||void 0,tabIndex:c?0:-1,$chosen:c,$tone:b.tone??"neutral",onClick:()=>{!i&&!c&&r(b.value)},onKeyDown:v=>x(v,h),children:b.label},b.value)})]})})}const mn=g.div`
  position: relative;
  display: inline-flex;
  align-self: flex-start;
  width: fit-content;
  padding: var(--inset-segment-track);
  gap: var(--gap-related);
  border-radius: var(--radius-regular);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  background: var(--color-surface-sunken);
  opacity: ${({$disabled:e})=>e?.55:1};
`,vn={neutral:"var(--color-neutral-on-status)",info:"var(--color-info-status)",go:"var(--color-go-on-status)",caution:"var(--color-caution-status)",warn:"var(--color-warn-status)",nogo:"var(--color-nogo-status)",offline:"var(--color-offline-on-status)"},ha={neutral:"var(--color-neutral-status)",info:"var(--color-info-on-status)",go:"var(--color-go-status)",caution:"var(--color-caution-on-status)",warn:"var(--color-warn-on-status)",nogo:"var(--color-nogo-on-status)",offline:"var(--color-offline-status)"},gn=g.span`
  position: absolute;
  top: var(--inset-segment-track);
  bottom: var(--inset-segment-track);
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>vn[e]};
  ${Kn("background")}
`,xn=g.button`
  position: relative;
  border: none;
  border-radius: var(--radius-regular);
  padding: var(--inset-control);
  font: inherit;
  font-size: var(--font-size-compact);
  cursor: pointer;
  background: transparent;
  color: var(--color-text-muted);
  transition: color var(--duration-base) var(--ease-standard);
  ${({$chosen:e,$tone:t})=>e?`background: ${vn[t]}; color: ${ha[t]};`:""}
  /* The fill behind the chosen side is its background, so the side itself takes only the words' colour. */
  background: transparent;

  &[aria-disabled="true"] {
    cursor: not-allowed;
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }

  @media (pointer: coarse) {
    min-height: 44px;
  }
`,pa="Its state has not been read yet";function Nl({control:e,on:t,off:r,onWord:o="ON",offWord:a="OFF",tone:s="go",tip:i,"aria-label":l}){const{toggleView:d,pressWith:m}=e,p=u.useRef([]),x=u.useRef(null),[b,h]=u.useState(null),c=d!==null&&d.shown!==null&&d.shown!==void 0,v=c?d.on?"on":"off":null,$=v===null?-1:v==="on"?0:1,k=nn(()=>x.current,()=>p.current[$],String($),!0);if(!d)return null;const y=nr(e,i),j=!c,E=y.cannotPress||j,f=y.cannotPressReason??(j?pa:null),M=d.confirmation==="sent",T=d.sentence,w=I=>{E||(h(I),m(I==="on"?t:r))},R={on:o,off:a};return n.jsxs(n.Fragment,{children:[n.jsx(K,{text:y.toggleTip??(E?f??void 0:void 0),children:n.jsxs(ma,{ref:x,role:"group","aria-label":l,"aria-disabled":E||void 0,$disabled:!1,"data-command-phase":e.phase,"data-command-edge":y.edge,"data-stream":y.stream,"data-predicted":y.predicted,children:[k&&v!==null&&n.jsx(gn,{"aria-hidden":"true",$tone:v==="on"?s:"neutral",style:{left:k.left,width:k.width}}),["on","off"].map((I,z)=>{const U=v===I,L=M&&b===I?d.word:R[I],_=[R[I],...d.reserve.filter(D=>D!==o&&D!==a)],A=n.jsx(or,{shown:L,reserve:_});return n.jsx(xn,{ref:D=>{p.current[z]=D},type:"button","aria-label":U&&d.marking?.caption?`${R[I]}, ${d.marking.caption}`:R[I],"aria-pressed":c?U:void 0,"aria-disabled":E||void 0,"data-held-button":U&&d.marking?"":void 0,$chosen:U,$tone:I==="on"?s:"neutral",onClick:()=>w(I),children:U&&d.marking?n.jsx(rr,{kind:d.marking.kind,caption:d.marking.caption,children:A}):A},I)})]})}),n.jsx(oe,{visuallyHidden:!0,children:y.markCarriesIt?"":T??""})]})}const ma=g(mn)`
  ${ar}
`;function Pl({oneWaySeconds:e,delayReading:t,className:r}){const o=_e("s",e);return n.jsxs(va,{className:r,role:"group","aria-label":"Signal delay",children:["one-way ~",n.jsx(Z,{value:sr(o,t),...o.lessThan(60)?{scale:"never",decimals:1}:{}})]})}const va=g.div`
  /* Non-growing: it shares the console's corner row, and its text is short by construction. */
  flex: 0 0 auto;
  padding: var(--inset-chip-readout);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  white-space: nowrap;
  color: var(--color-text-muted);
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`;function zl(e){const t=ir(),r=u.useId(),o=e!==null;u.useEffect(()=>{if(!(!t||!e))return t.register({id:r,...e})},[t,r,o]),u.useEffect(()=>{!t||!e||t.update(r,e)},[t,r,e])}function ga(e,t,r){return Math.abs(e-t)<r/10}function xa({commanded:e,expected:t,lastSeen:r,step:o}){const a=(l,d)=>l!=null&&d!=null&&ga(l,d,o),s=r??null;return{expected:t!=null&&!a(t,e)&&!a(t,s)?t:null,lastSeen:s,onCommanded:a(s,e)}}function bn({kind:e}){return n.jsx("svg",{"aria-hidden":"true",width:_t,height:_t,viewBox:"0 0 16 16",style:{display:"block",overflow:"visible"},children:e==="held"?n.jsx("rect",{x:"2",y:"2",width:"12",height:"12",style:Et.held}):n.jsx("polygon",{points:"8,1.5 14.8,14 1.2,14",style:Et.modelled})})}function Mt({kind:e,caption:t,left:r}){return n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,style:{...ja,left:r},children:[n.jsx(bn,{kind:e}),n.jsx(se,{children:t})]})}function Be({kind:e,caption:t,main:r=!1,children:o}){return r?n.jsx($e,{kind:e,caption:t,"data-role":e==="modelled"?"expected":"last-seen","data-held":e==="held"?"":void 0,children:o}):n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,"data-held":e==="held"?"":void 0,style:$a,children:[n.jsx(bn,{kind:e}),o,n.jsxs(se,{"data-unit-currency":"",children:[", ",t]})]})}const ba={display:"flex",alignItems:"center",gap:"var(--gap-related)"},wa={flex:1,position:"relative",display:"flex",alignItems:"center"},ya={width:"100%"},ja={position:"absolute",top:"50%",transform:"translate(-50%, -50%)",display:"flex",pointerEvents:"none"},_t=16,Et={held:{fill:mt.held.color,stroke:"var(--color-surface-app)",strokeWidth:3,paintOrder:"stroke"},modelled:{fill:mt.modelled.color,stroke:"var(--color-surface-app)",strokeWidth:3,strokeLinejoin:"round",paintOrder:"stroke"}},ka={fontSize:"var(--font-size-compact)",color:"var(--color-text-primary)",fontVariantNumeric:"tabular-nums",minWidth:"36px",textAlign:"right"},$a={display:"inline-flex",alignItems:"center",gap:"var(--gap-figure-parts)",fontSize:"var(--font-size-caption)",color:"var(--color-text-faint)"};function Fl({at:e,atAspect:t,narrow:r,wide:o,children:a,...s}){return n.jsx(_a,{$query:Ma(e,t),$narrow:r,$wide:o,...s,children:a})}function Ma(e,t){const r=[e===void 0?void 0:`(min-width: ${e}px)`,t===void 0?void 0:`(aspect-ratio >= ${t})`].filter(o=>o!==void 0);return r.length===0?void 0:r.join(" and ")}const _a=g.div`
  ${({$narrow:e})=>e}
  ${({$query:e,$wide:t})=>e===void 0?"":J`
          @container ${e} {
            ${t}
          }
        `}
`;function Ol({slot:e,component:t,filter:r}){const o=Dr(e),a=r?o.filter(r):o;return a.length===0?null:n.jsx(t,{entries:a})}function Hl({label:e,lead:t,children:r,tone:o="neutral",aligned:a=!1,...s}){const i=u.useContext(wn);return n.jsxs(Ra,{$aligned:a,$grouped:a&&i,...s,children:[n.jsx(Sa,{children:e}),n.jsxs(Ia,{$tone:o,children:[t,r]})]})}const wn=u.createContext(!1);function Bl({children:e,...t}){return n.jsx(Ea,{...t,children:n.jsx(wn.Provider,{value:!0,children:e})})}const Ze="1.5ch",Ea=g.div`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  column-gap: ${Ze};
  container-type: inline-size;
  min-width: 0;

  @container (max-width: 15rem) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 0.5em;
  }
`,Ra=g.div`
  align-items: baseline;
  gap: var(--gap-data-line);
  min-width: 0;
  ${({$aligned:e,$grouped:t})=>e?t?J`
        display: grid;
        column-gap: ${Ze};
        grid-column: 1 / -1;
        grid-template-columns: subgrid;
      `:J`
      display: flex;
      flex-wrap: wrap;
      column-gap: ${Ze};
      & > :first-child {
        flex: 0 0 auto;
        min-width: 7ch;
      }
      & > :last-child {
        flex: 1 1 10ch;
      }
    `:J`
        display: flex;
        flex-wrap: wrap;
      `}
`,Sa=g.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,Ia=g.span`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--gap-data-line);
  font-size: var(--font-size-value);
  font-variant-numeric: tabular-nums;
  min-width: 0;
  color: ${({$tone:e})=>rn[e]};
`;function Ta(e,t){return e.value!==void 0?n.jsx(Z,{value:e.value(t)??null}):e.render(t)}function Ul({columns:e,rows:t,sections:r,rowKey:o,caption:a,empty:s,rowDetail:i,className:l}){const d=r??(t?[{id:"",title:null,rows:[...t]}]:[]),m=d.reduce((c,v)=>c+v.rows.length,0),[p,x]=u.useState(null),b=lr(p),h=an(p);return n.jsxs(Ca,{className:l,children:[n.jsx(Aa,{ref:x,tabIndex:h,children:n.jsxs(La,{children:[n.jsx(Da,{children:a}),n.jsx("thead",{children:n.jsx("tr",{children:e.map(c=>n.jsx(Na,{scope:"col",$align:c.align??"start",style:{width:c.width,minWidth:c.minWidth},children:c.header},c.key))})}),m===0&&s!==void 0&&n.jsx("tbody",{children:n.jsx("tr",{children:n.jsx(Ha,{colSpan:e.length,children:s})})}),d.map(c=>n.jsxs("tbody",{children:[c.title!==null&&c.title!==void 0&&n.jsx("tr",{children:n.jsx(Pa,{scope:"rowgroup",colSpan:e.length,children:c.title})}),c.rows.map(v=>{const $=o(v),k=i?.(v),y=k!=null&&k!==!1&&k!=="";return n.jsxs(u.Fragment,{children:[n.jsx(za,{$hasDetail:y,children:e.map(j=>n.jsx(Fa,{as:j.rowHeader?"th":void 0,scope:j.rowHeader?"row":void 0,$align:j.align??"start",children:Ta(j,v)},j.key))}),y?n.jsx("tr",{children:n.jsx(Oa,{colSpan:e.length,children:k})}):null]},$)})]},c.id))]})}),n.jsx(vt,{$position:"left",$visible:b.left}),n.jsx(vt,{$position:"right",$visible:b.right})]})}const Ca=g.div`
  position: relative;
  min-width: 0;
  margin-inline: calc(-1 * var(--bleed-inline));
`,Aa=g.div`
  display: flex;
  padding-inline: var(--bleed-inline);
  overflow-x: auto;
  min-width: 0;
  ${we}
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`,La=g.table`
  width: 100%;
  border-collapse: collapse;
  font-size: var(--font-size-compact);
`,Da=g.caption`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,Na=g.th`
  text-align: ${({$align:e})=>e};
  position: sticky;
  top: 0;
  /* Local sibling ordering over its own rows, not a rung on the app ladder. */
  z-index: 1;
  background: var(--color-surface-panel);
  color: var(--color-text-faint);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  white-space: nowrap;
  padding: var(--inset-table-cell);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Pa=g.th`
  text-align: start;
  background: var(--color-surface-raised);
  color: var(--color-text-muted);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  padding: var(--inset-table-section);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,za=g.tr`
  &:not(:last-child) > td,
  &:not(:last-child) > th {
    border-bottom: ${({$hasDetail:e})=>e?"none":"1px solid var(--color-border-subtle)"};
  }
`,Fa=g.td`
  text-align: ${({$align:e})=>e};
  font-weight: inherit;
  color: var(--color-text-primary);
  padding: var(--inset-table-cell);
  font-variant-numeric: tabular-nums;
  vertical-align: baseline;
`,Oa=g.td`
  padding: var(--inset-table-detail);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ha=g.td`
  color: var(--color-text-faint);
  font-style: italic;
  padding: var(--inset-table-empty);
`;function Ba(e){const t=e.reason;switch(t){case"beyond-horizon":return e.resolvesByWaiting?"NOT YET COMPUTED":"CANNOT MODEL";case"under-physics":case"model-inapplicable":case"contested":case"insufficient-history":return"CANNOT MODEL";case"frame-unavailable":return"FRAME UNAVAILABLE";case"input-absent":return null;default:return t}}function Wl({declined:e,layout:t="inline"}){return n.jsx(K,{text:e.note,focusable:!0,children:n.jsx(at,{role:"status",layout:t,children:Ba(e)??"NO DATA"})})}function Gl({label:e,children:t,"aria-label":r,className:o,variant:a="popover",panelHeight:s="cap",chevron:i=!0,asButton:l=!1,buttonSize:d="md",defaultOpen:m=!1,open:p,onOpenChange:x}){const[b,h]=u.useState(m),c=p??b,v=R=>{h(R),x?.(R)},$=u.useId(),k=u.useRef(null),[y,j]=u.useState(null),E=an(y),f=a==="inline"&&i,M=typeof e=="function"?e(c):e,T={ref:k,type:"button","aria-expanded":c,"aria-controls":$,"aria-label":r,onClick:()=>v(!c)},w=n.jsxs(n.Fragment,{children:[M,f&&n.jsx(Ya,{$open:c,children:n.jsx(cr,{size:"var(--icon-size-control)"})})]});return n.jsxs(Ua,{className:o,$variant:a,onKeyDown:R=>{R.key==="Escape"&&c&&(v(!1),k.current?.focus())},children:[l?n.jsx(Ga,{...T,variant:"ghost",size:d,$inline:a==="inline",children:w}):n.jsx(Wa,{...T,$variant:a,$align:a==="inline"&&!i?"end":"between",children:w}),c&&n.jsx(Xa,{ref:j,id:$,role:"group",tabIndex:E,$variant:a,$panelHeight:s,children:t})]})}const Ua=g.div`
  position: relative;
  display: ${({$variant:e})=>e==="inline"?"flex":"inline-flex"};
  flex-direction: column;
  width: ${({$variant:e})=>e==="inline"?"100%":"auto"};
`,Wa=g.button`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-glyph);
  padding: var(--inset-glyph-button);
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  ${({$variant:e,$align:t})=>e==="inline"&&J`
      justify-content: ${t==="end"?"flex-end":"space-between"};
      width: 100%;
      text-align: start;
      border-radius: var(--radius-regular);
      &:hover {
        background: var(--color-surface-sunken);
      }
    `}
  ${le}
`,Ga=g(ie)`
  ${({$inline:e})=>e&&J`
      align-self: flex-end;
    `}
`,Ya=g.span`
  display: inline-flex;
  flex-shrink: 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: transform var(--duration-base) var(--ease-standard);
  }
  transform: rotate(${({$open:e})=>e?90:0}deg);
`,Xa=g.div`
  ${({$variant:e})=>e==="popover"?J`
          position: absolute;
          top: 100%;
          right: 0;
          /* Local sibling ordering: lifts the popped panel above following rows, off the app z ladder. */
          z-index: 1;
          margin-top: var(--gap-disclosure);
        `:J`
          position: static;
          width: 100%;
          margin-top: var(--gap-disclosure);
        `}
  /* An accordion body grows in flow up to a cap, then scrolls, never spilling past the row below. */
  ${({$variant:e,$panelHeight:t})=>e==="inline"&&t==="cap"?J`
          max-height: 16rem;
          overflow-y: auto;
          ${we}
        `:""}
  padding: var(--inset-surface);
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`;function Yl({space:e,...t}){return n.jsx(Ka,{$space:e,...t})}const Ka=g.hr`
  border: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  width: 100%;
  margin: ${({$space:e})=>e?`${ce[e]} 0`:"0"};
`,Va=160,qa=24,Ja="...";function Xl({children:e,limit:t=Va,subject:r,className:o}){const[a,s]=u.useState(!1),i=u.useId(),l=Za(e,t);if(l===void 0)return n.jsx(n.Fragment,{children:e});const d=a?"Show less":"Show more";return n.jsxs(Qa,{className:o,children:[n.jsx("span",{id:i,children:a?e:`${l}${Ja}`})," ",n.jsx(eo,{type:"button","data-expandable-toggle":"","aria-controls":i,"aria-expanded":a,"aria-label":r===void 0?void 0:`${d} of ${r}`,onClick:()=>s(m=>!m),children:d})]})}function Za(e,t){if(e.length<=t+qa)return;const r=e.lastIndexOf(" ",t);return r<=0?e.slice(0,t):e.slice(0,r)}const Qa=g.span`
  /* Long prose may carry a word wider than its column, and a broken word beats a sideways scroll. */
  overflow-wrap: break-word;
`,eo=g(dr)`
  /* Sits on the text's baseline as the paragraph's last word, so the cut and its undo read as one. */
  white-space: nowrap;
`;function Kl(e,t){const r=t.map(s=>s==null?null:Ir(e,s.index)),o=r.length>0&&r.every(s=>s?.currency==="exact"),a=r.reduce((s,i)=>i?.currency!=="held"||i.asOfUt===null?s:s===null?i.asOfUt:Math.min(s,i.asOfUt),null);return s=>{const i=o?Tr(s):s;return a===null?i:{state:"held",value:i,asOfUt:_e("ut",a),grade:"held",reckoning:{status:"none"}}}}function to({anchor:e,style:t,children:r,...o}){const a=u.useContext(ur),[s,i]=u.useState(null),[l,d]=u.useState(null),m=u.useRef(e);m.current=e;const p=u.useCallback(()=>{if(!s)return;const x=m.current,b=typeof x=="function"?x():x;if(!b)return;const h=s.getBoundingClientRect(),c=na(b,{w:h.width,h:h.height},{w:window.innerWidth,h:window.innerHeight});d(v=>v&&v.left===c.left&&v.top===c.top?v:c)},[s]);return u.useLayoutEffect(()=>{p()}),u.useLayoutEffect(()=>{if(!s)return;const x=typeof ResizeObserver>"u"?null:new ResizeObserver(p);return x?.observe(s),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{x?.disconnect(),window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0)}},[s,p]),typeof document>"u"?null:Ur.createPortal(n.jsx(no,{ref:i,style:{...t,left:l?.left??0,top:l?.top??0,visibility:l===null?"hidden":t?.visibility},...o,children:r}),a??document.body)}const no=g.div`
  position: fixed;
  z-index: var(--z-dropdown);
`,ro=Gn`
  from { transform: translateX(0); }
  to { transform: translateX(var(--flow-stride)); }
`,ao=g.g`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${ro} 0.6s linear infinite;
  }
`;function Vl({stride:e,children:t}){return n.jsx(ao,{style:{"--flow-stride":`${e}px`},children:t})}function te({gap:e,inset:t=!1,wrap:r=!1,children:o,...a}){return n.jsx(oo,{$gap:e,$inset:t,$wrap:r,...a,children:o})}const oo=g.span`
  display: inline-flex;
  gap: ${({$gap:e})=>e?ce[e]:"var(--gap-related)"};
  flex-shrink: ${({$wrap:e})=>e?1:0};
  ${({$wrap:e})=>e&&"flex-wrap: wrap; min-width: 0;"}
  ${({$inset:e})=>e&&"margin-left: var(--gap-inline-cluster);"}
`;function ql({groups:e,label:t,labelHidden:r=!1,placeholder:o="Filter...",maxHeight:a="14rem",maxLines:s=4,emptyLabel:i="Nothing matches the filter",segment:l="filters"}){const d=fr({segment:l,label:t,placeholder:o}),m=e.flatMap(p=>{const x=p.items.filter(b=>d.matches(`${p.label} ${b.label} ${b.tags?.join(" ")??""} ${b.searchText??""}`));return x.length>0?[{...p,items:x}]:[]});return n.jsx(so,{"data-label-hidden":r?"":void 0,children:n.jsx(hr,{filter:d,children:n.jsx(pr,{framed:!0,maxHeight:a,"aria-label":t,children:n.jsx(ae,{gap:"related-compact",children:m.length===0?n.jsx(at,{children:i}):m.map(p=>n.jsxs(ae,{gap:"related-dense",children:[n.jsx(re,{size:"xs",level:"muted",children:p.label}),n.jsx(io,{items:p.items,maxLines:s,unbounded:d.active})]},p.id))})})})})}const so=g.div`
  &[data-label-hidden] label {
    ${mr}
  }
`;function io({items:e,maxLines:t,unbounded:r}){const[o,a]=u.useState(void 0),[s,i]=u.useState(!1),l=u.useRef(null),d=u.useRef(null),m=u.useRef(void 0),p=s||r,x=p||o===void 0?e:e.slice(0,o),b=e.length-x.length,h=e.map(v=>v.id).join("\0"),c=u.useRef(h);return u.useLayoutEffect(()=>{if(c.current!==h&&(c.current=h,o!==void 0)){a(void 0);return}const v=d.current;if(p||!v||!l.current?.clientWidth)return;const $=Array.from(v.children),k=[...new Set($.map(y=>y.offsetTop))].sort((y,j)=>y-j);if(!(k.length<=t))if(o===void 0){const y=k[t-1]??0,j=$.filter(E=>E.offsetTop<=y).length;a(Math.max(1,j-1))}else a(Math.max(0,o-1))}),u.useLayoutEffect(()=>{const v=l.current;if(p||!v||typeof ResizeObserver>"u")return;let $=v.clientWidth;const k=new ResizeObserver(()=>{v.clientWidth===0||v.clientWidth===$||($=v.clientWidth,a(void 0))});return k.observe(v),()=>k.disconnect()},[p]),u.useLayoutEffect(()=>{if(!s||m.current===void 0)return;const v=d.current?.children[m.current];m.current=void 0,v instanceof HTMLElement&&v.focus()},[s]),n.jsx("div",{ref:l,children:n.jsx(te,{gap:"related-dense",wrap:!0,children:n.jsxs("span",{ref:d,style:{display:"contents"},children:[x.map(v=>n.jsx(ie,{variant:"ghost",onClick:v.onSelect,children:v.tags&&v.tags.length>0?n.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"var(--gap-glyph)"},children:[v.label,v.tags.map($=>n.jsx(on,{label:$},$))]}):v.label},v.id)),b>0?n.jsx(ie,{variant:"ghost",onClick:()=>{m.current=x.length,i(!0)},children:`Show ${b} more`}):null]})})})}function Jl({action:e,below:t,resting:r,children:o,...a}){const s=e!=null&&e!==!1;return n.jsxs(co,{...a,children:[n.jsxs(lo,{children:[r===void 0?null:n.jsx(Qe,{"data-gives-way":s||void 0,children:r}),s?n.jsx(et,{children:e}):null,t==null||t===!1?null:n.jsx(tt,{children:t})]}),o]})}const lo=g.div`
  position: absolute;
  top: calc(0.5rem - 1px);
  left: 0.8rem;
  z-index: var(--z-sticky);
  transform: translateX(-50%);
  display: grid;
  /* As tall as the control at least, so what rests in a row with no action stands where it does in the others. */
  grid-auto-rows: minmax(1.5rem, auto);
  justify-items: center;
  align-items: center;
`,Qe=g.div`
  grid-area: 1 / 1;
  pointer-events: none;
  font-size: var(--font-size-compact);
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    display: none;
  }
`,et=g.div`
  grid-area: 1 / 1;
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,tt=g.div`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,co=g.div`
  position: relative;
  isolation: isolate;
  &:hover ${et}, &:focus-within ${et},
  &:hover ${tt}, &:focus-within ${tt} {
    opacity: 1;
  }
  &:hover ${Qe}[data-gives-way],
  &:focus-within ${Qe}[data-gives-way] {
    opacity: 0;
  }
`;function Zl(e){return n.jsx(uo,{...e})}const uo=g.span`
  display: none;
  @media (hover: none) {
    display: inline;
  }
`,Rt=12,fo=8,ho=120;function Ql({trigger:e,"aria-label":t,children:r}){const[o,a]=u.useState(!1),s=u.useRef(null),i=u.useRef(null),l=u.useRef(null),d=u.useId(),m=u.useCallback(()=>{i.current!==null&&(clearTimeout(i.current),i.current=null)},[]),p=()=>{m(),a(!0)},x=()=>{m(),i.current=setTimeout(()=>a(!1),ho)},b=u.useCallback(()=>{m(),a(!1)},[m]);u.useEffect(()=>m,[m]),u.useEffect(()=>{if(!o)return;const c=v=>{v.key==="Escape"&&(v.stopPropagation(),b())};return document.addEventListener("keydown",c,!0),()=>document.removeEventListener("keydown",c,!0)},[o,b]);const h=()=>{const c=s.current?.getBoundingClientRect();if(!c)return null;const v=l.current?.offsetHeight??0,$=c.top-v-2*Rt;return{x:c.left,y:$+Rt>=fo?$:c.bottom}};return n.jsxs(n.Fragment,{children:[n.jsx(po,{ref:s,type:"button","aria-label":t,"aria-describedby":o?d:void 0,onPointerEnter:p,onPointerLeave:x,onFocus:p,onBlur:b,children:e}),o&&n.jsx(to,{anchor:h,onPointerEnter:m,onPointerLeave:x,children:n.jsx(mo,{ref:l,id:d,role:"tooltip",children:r})})]})}const po=g.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: default;

  ${le}
`,mo=g.div`
  padding: var(--inset-popover);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  max-width: min(22rem, calc(100vw - 2 * var(--inset-popover)));
  overflow-wrap: anywhere;
`,vo=4,go=80,St=60,xo=30,nt=24,bo=32,It=56,Tt=nt;function Ue(e,t,r){const{min:o,max:a,step:s}=t,i=e+r*s,l=Math.min(a,Math.max(o,i));if(!Number.isFinite(o))return l;const d=o+Math.round((l-o)/s)*s;return Math.min(a,Math.max(o,d))}function wo(e){if(e.command)return n.jsx(yo,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(yn,{...o,onChange:o.onChange})}function yo(e){const{command:t,unavailable:r,...o}=e,a=Me({command:t,unavailable:r}),[s,i]=u.useState(null);return n.jsx(yn,{...o,value:s??o.value,disabled:a.inert,onChange:i,onCommit:l=>{i(null),a.send(l)},input:a,status:n.jsx(oe,{visuallyHidden:!0,children:a.announce})})}function yn(e){const{value:t,min:r,max:o,step:a,orientation:s="horizontal",onChange:i,onCommit:l,input:d,status:m,format:p,"aria-label":x,label:b=x,disabled:h=!1,width:c,height:v}=e,$=s==="vertical",k=Math.max(nt,c??($?Tt:It)),y=Math.max(nt,v??($?It:Tt)),j=e.mode==="rate",E=r??Number.NEGATIVE_INFINITY,f=o??Number.POSITIVE_INFINITY,M={min:E,max:f,step:a},T=u.useRef(null),w=u.useRef(t);w.current=t;const R=u.useRef(i);R.current=i;const I=(e.mode==="rate"?e.stepsPerSecond:void 0)??xo,[z,U]=u.useState(0),L=p?p(t):String(Math.round(t)),_=f>E&&Number.isFinite(f-E)?(t-E)/(f-E):.5,A=u.useRef(null),D=C=>{h||C!==t&&(A.current=C,i(C))},F=C=>{if(!l){D(C);return}h||C===t||l(C)};u.useEffect(()=>{if(!j||z===0||h)return;const C=setInterval(()=>{const B=Math.max(E,Math.min(f,w.current+z*I*a*(St/1e3)));B!==w.current&&(A.current=B,R.current(B))},St);return()=>clearInterval(C)},[j,z,h,a,I,E,f]);const Y=C=>{if(h)return;let B=null;switch(C.key){case"ArrowRight":case"ArrowUp":B=Ue(t,M,1);break;case"ArrowLeft":case"ArrowDown":B=Ue(t,M,-1);break;case"Home":if(!Number.isFinite(E))return;B=E;break;case"End":if(!Number.isFinite(f))return;B=f;break;default:return}C.preventDefault(),F(B)},H=C=>s==="vertical"?C.clientY:C.clientX,V=C=>{h||(T.current={start:H(C),startValue:t},C.currentTarget.setPointerCapture(C.pointerId))},W=C=>{if(h||!T.current)return;const B=s==="vertical"?T.current.start-H(C):H(C)-T.current.start;if(j){const ne=B/go;U(Math.max(-1,Math.min(1,ne)));return}const Re=B/vo;D(Ue(T.current.startValue,M,Re))},G=C=>{if(!T.current)return;T.current=null,U(0);const B=A.current;A.current=null,l&&B!==null&&l(B),C.currentTarget.hasPointerCapture(C.pointerId)&&C.currentTarget.releasePointerCapture(C.pointerId)},q=n.jsxs($o,{...d?.edge,role:"slider","aria-label":x,"aria-orientation":s,"aria-valuenow":Number.isFinite(t)?t:void 0,"aria-valuemin":r,"aria-valuemax":o,"aria-valuetext":L,"aria-disabled":h||void 0,tabIndex:h?-1:0,$orientation:s,$disabled:h,$width:k,$height:y,$compact:($?k:y)<bo,onKeyDown:Y,onPointerDown:V,onPointerMove:W,onPointerUp:G,onPointerCancel:G,children:[n.jsx(Mo,{$orientation:s,style:s==="vertical"?{transform:`translateY(${(.5-_)*100}%)`}:{transform:`translateX(${(.5-_)*100}%)`},"aria-hidden":"true"}),n.jsx(_o,{$orientation:s,"aria-hidden":"true"}),n.jsx(Eo,{"aria-hidden":"true",children:d?.word??L})]});return n.jsxs(jo,{children:[b!==!1&&n.jsx(ko,{"aria-hidden":"true",children:b}),d?n.jsx(K,{text:d.tip,children:q}):q,m]})}const jo=g.div`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--gap-related-packed);
`,ko=g.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  white-space: nowrap;
`,$o=g.div`
  position: relative;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  width: ${e=>e.$width}px;
  height: ${e=>e.$height}px;
  padding: ${e=>e.$compact?"var(--inset-jog-wheel-compact)":"var(--inset-jog-wheel)"};
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  cursor: ${e=>e.$disabled?"not-allowed":e.$orientation==="vertical"?"ns-resize":"ew-resize"};
  touch-action: none;
  user-select: none;
  opacity: ${e=>e.$disabled?.5:1};

  ${le}

  ${Ne}
`,Mo=g.div`
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    ${e=>e.$orientation==="vertical"?"0deg":"90deg"},
    var(--color-border-subtle) 0 1px,
    transparent 1px ${e=>e.$orientation==="vertical"?"8px":"10px"}
  );
  opacity: 0.6;
  pointer-events: none;
`,_o=g.div`
  position: absolute;
  background: var(--color-accent-fg);
  pointer-events: none;
  ${e=>e.$orientation==="vertical"?"left: 0; right: 0; height: 2px; top: 50%;":"top: 0; bottom: 0; width: 2px; left: 50%;"}
`,Eo=g.span`
  /* Last DOM sibling, so it paints over the absolute tape and caret without a z-index. */
  position: relative;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
  background: var(--color-surface-raised);
  padding: var(--inset-jog-wheel-label);
  pointer-events: none;
`;function ec({lock:e}){const t=Cr(e)?Ro(e):e,r=t.hint===void 0?t.reason:`${t.reason}. ${t.hint}`;return n.jsx(K,{text:r,focusable:!0,children:n.jsxs(Io,{role:"status","aria-label":r,children:[n.jsx(vr,{size:"1.2em"}),n.jsx(To,{children:So(t)})]})})}function Ro(e){const t=[{capability:{kind:"topic",id:""},missing:e.locked}];return{...Wr(t,Nr),locks:t}}function So(e){const t=[...new Set(e.locks.flatMap(r=>r.missing.map(o=>o.name)))];return t.length>0?t.join(", "):e.reason}const Io=g.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-figure-parts);
  max-width: 100%;
  min-width: 0;
  color: var(--color-text-muted);
  font-size: var(--font-size-caption);
  line-height: var(--line-height-flush);
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: uppercase;
`,To=g.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Co=g.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--gap-related-comfortable) var(--gap-section);
  font-size: var(--font-size-2xs);
  color: var(--color-text-primary);
`,Ao=g.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related-comfortable);
`,Lo=g.span`
  display: inline-block;
  flex: none;
  ${({$shape:e,$background:t})=>e==="line"?`width: 24px; height: 0; border-top: 2px solid ${t}; opacity: 0.6;`:e==="ramp"?`width: 72px; height: 8px; border-radius: var(--radius-regular); background: ${t};`:`width: 14px; height: 9px; background: ${t};`}
`,tc=.35;function nc({label:e,shape:t,background:r,swatchLabel:o}){return n.jsxs(Ao,{children:[n.jsx(Lo,{$shape:t,$background:r,...o===void 0?{"aria-hidden":!0}:{role:"img","aria-label":o}}),n.jsx("span",{"aria-hidden":o===void 0?void 0:!0,children:e})]})}function rc({children:e}){return n.jsx(Co,{"data-map-legend":!0,children:e})}const Ct=1.4,At=1.7,Do="var(--icon-size-standalone)",No=1.8,Ce="M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12",Lt="M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10",Dt="M7.76 7.76L4.2 4.2M16.24 7.76L19.8 4.2M16.24 16.24L19.8 19.8M7.76 16.24L4.2 19.8",Nt="M7 4.5V19.5M17 4.5V19.5",fe=(e,t)=>`M${e-2.5} ${t-2.5}l5 5M${e+2.5} ${t-2.5}l-5 5`,jn={prograde:{colour:"prograde",paths:[Ce,"M12 6V2.5M6 12H2.5M18 12H21.5"],dot:[12,12]},retrograde:{colour:"prograde",paths:[Ce,fe(12,12),"M7.76 7.76L5.3 5.3M16.24 7.76L18.7 5.3M12 18V21.5"]},normal:{colour:"normal",paths:["M12 4.5L19 17H5Z"],dot:[12,13]},antiNormal:{colour:"normal",paths:["M12 19.5L5 7H19Z",fe(12,11)]},radialOut:{colour:"radial",paths:[Lt,"M10 4.5L12 2.5L14 4.5M19.5 10L21.5 12L19.5 14M10 19.5L12 21.5L14 19.5M4.5 10L2.5 12L4.5 14"],dot:[12,12]},radialIn:{colour:"radial",paths:[Lt,"M10 2.5L12 4.5L14 2.5M21.5 10L19.5 12L21.5 14M10 21.5L12 19.5L14 21.5M2.5 10L4.5 12L2.5 14",fe(12,12)]},maneuver:{colour:"maneuver",paths:["M12 5L19 12L12 19L5 12Z","M12 5V2"],dot:[12,12]},target:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5"],dot:[12,12]},antiTarget:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5",fe(12,12)]},relativePlus:{colour:"target",paths:[Ce,Dt],dot:[12,12]},relativeMinus:{colour:"target",paths:[Ce,Dt,fe(12,12)]},parallelPlus:{colour:"target",paths:[Nt],dot:[12,12]},parallelMinus:{colour:"target",paths:[Nt,fe(12,12)]}},ac=Object.keys(jn);function Pt({shape:e,colour:t,strokeWidth:r,dotRadius:o}){return n.jsxs("g",{fill:"none",stroke:t,strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",children:[e.paths.map(a=>n.jsx("path",{d:a},a)),e.dot&&n.jsx("circle",{cx:e.dot[0],cy:e.dot[1],r:o,fill:t,stroke:"none"})]})}function Q(e,t){const r=jn[e],o=`var(--color-marker-${r.colour})`,a=u.forwardRef(({size:s=Do,strokeWidth:i=No,label:l,style:d,...m},p)=>{const x={ref:p,xmlns:"http://www.w3.org/2000/svg",...typeof s=="number"?{width:s,height:s,style:d}:{style:{width:s,height:s,...d}},viewBox:"0 0 24 24","data-marker":e},b=n.jsxs(n.Fragment,{children:[n.jsx(Pt,{shape:r,colour:"currentColor",strokeWidth:i+Ct,dotRadius:At+Ct/2}),n.jsx(Pt,{shape:r,colour:o,strokeWidth:i,dotRadius:At})]});return l?n.jsx("svg",{...x,role:"img","aria-label":l,...m,children:b}):n.jsx("svg",{...x,"aria-hidden":"true",...m,children:b})});return a.displayName=t,a}const kn=Q("prograde","ProgradeIcon"),Po=Q("retrograde","RetrogradeIcon"),$n=Q("normal","NormalIcon"),zo=Q("antiNormal","AntiNormalIcon"),Fo=Q("radialOut","RadialOutIcon"),Mn=Q("radialIn","RadialInIcon"),Oo=Q("maneuver","ManeuverIcon"),Ho=Q("target","TargetIcon"),Bo=Q("antiTarget","AntiTargetIcon"),Uo=Q("relativePlus","RelativePlusIcon"),Wo=Q("relativeMinus","RelativeMinusIcon"),Go=Q("parallelPlus","ParallelPlusIcon"),Yo=Q("parallelMinus","ParallelMinusIcon"),oc=kn,sc=Mn,ic=$n,lc={prograde:kn,retrograde:Po,normal:$n,antiNormal:zo,radialOut:Fo,radialIn:Mn,maneuver:Oo,target:Ho,antiTarget:Bo,relativePlus:Uo,relativeMinus:Wo,parallelPlus:Go,parallelMinus:Yo};function Xo(e,t){const r=o=>{let a=o;return t.map((s,i)=>{const l=i===t.length-1?a/s:Math.trunc(a/s);return a-=l*s,l})};return e.map((o,a)=>{const s=i=>r(i)[a];return{key:o,name:o,suffix:()=>o,width:a===0?4:2,pad:a===0?1:2,min:0,fraction:a===e.length-1,read:s,write:(i,l)=>(i??0)+(l-s(i??0))*t[a]}})}const Ko=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Vo(){const{epochMs:e}=Ee();return e===void 0?qo():Jo(e)}function qo(){const e=Ee(),t=a=>Math.max(0,a)%e.year,r=a=>t(a)%e.day,o=(a,s,i,l,d,m,p,x)=>({key:a,name:s,suffix:()=>i,width:l,pad:d,min:m,fraction:!1,read:x,write:(b,h)=>{const c=Math.floor(Math.max(0,b??0));return c+(h-x(c))*p}});return[o("year","YEAR","Y",4,1,1,e.year,a=>Math.floor(Math.max(0,a)/e.year)+1),o("day","DAY","D",String(Math.ceil(e.year/e.day)).length,1,1,e.day,a=>Math.floor(t(a)/e.day)+1),o("hour","HR","h",2,2,0,e.hour,a=>Math.floor(r(a)/e.hour)),o("minute","MIN","min",2,2,0,e.minute,a=>Math.floor(r(a)%e.hour/e.minute)),o("second","SEC","s",2,2,0,1,a=>Math.floor(r(a)%e.minute))]}function Jo(e){const t=a=>new Date(e+Math.max(0,a)*1e3),r=a=>[a.getUTCDate(),a.getUTCMonth(),a.getUTCFullYear(),a.getUTCHours(),a.getUTCMinutes(),a.getUTCSeconds()],o=(a,s,i,l,d,m,p,x,b)=>({key:a,name:s,suffix:i,word:b,width:l,pad:d,min:m,fraction:!1,read:h=>r(t(h))[p]+x,write:(h,c)=>{const v=r(t(h??0));v[p]=c-x;const $=new Date(0);return $.setUTCFullYear(v[2],v[1],v[0]),$.setUTCHours(v[3],v[4],v[5],0),Math.round(($.getTime()-e)/1e3)}});return[o("day","DAY",()=>"d",2,2,1,0,0),o("month","MONTH",a=>a===null?"mon":"",2,2,1,1,1,a=>Ko[t(a).getUTCMonth()]),o("year","YEAR",()=>"y",4,1,1,2,0),o("hour","HR",()=>"h",2,2,0,3,0),o("minute","MIN",()=>"min",2,2,0,4,0),o("second","SEC",()=>"s",2,2,0,5,0)]}function Zo(e){return e.replace(/\D/g,"").length}function _n(e,t){const r=Math.round(t*1e6)/1e6,[o,a]=String(r).split("."),s=o.padStart(e.pad,"0");return a===void 0?s:`${s}.${a}`}function Qo(e){return e.trim()!==""&&Number.isFinite(Number(e))}function zt(e,t){return e.word?.(t)??_n(e,e.read(t))}const es=new Set([" ",":","."]);function En({label:e,parts:t,value:r,onChange:o,disabled:a,describedBy:s,labelParts:i=!1,labelledBy:l,edge:d,onBlur:m}){const p=u.useId(),x=u.useRef({}),b=u.useRef(null),[h,c]=u.useState(null);u.useLayoutEffect(()=>{if(b.current===null)return;const f=x.current[b.current];b.current=null,f&&document.activeElement===f&&f.select()});const v=(f,M,T)=>{const w=Number(M),R=f.fraction?w:Math.round(w);return Math.max(0,f.write(T,Math.max(f.min,R)))},$=f=>h===null||h.key!==f.key?null:Object.is(h.against,r)?h:null,k=f=>{f!==void 0&&(b.current=f,x.current[f]?.focus())},y=(f,M,T)=>{const w=t[f],R=$(w)?.from??r;if(!Qo(M)){const U=M.trim()===""&&R!==null&&R!==r;c({key:w.key,text:M,from:R,against:U?R:r}),U&&o(R);return}const I=v(w,M,R),z=!M.includes(".")&&Zo(M)>=w.width;c(z?null:{key:w.key,text:M,from:R,against:I}),o(I),z&&document.activeElement===T&&k(t[f+1]?.key??w.key)},j=(f,M)=>{const T=t[M],{key:w}=f;if(w==="ArrowUp"||w==="ArrowDown"){if(f.preventDefault(),r===null)return;c(null),b.current=T.key;const I=w==="ArrowUp"?1:-1;o(Math.max(0,T.write(r,T.read(r)+I)));return}if(w==="ArrowLeft"||w==="ArrowRight"){f.preventDefault(),k(t[M+(w==="ArrowLeft"?-1:1)]?.key);return}const R=$(T);if(w==="Backspace"){if(f.preventDefault(),R===null&&r!==null){c({key:T.key,text:"",from:r,against:r});return}if(R!==null&&R.text!==""){y(M,R.text.slice(0,-1),f.currentTarget);return}k(t[M-1]?.key);return}if(!(w.length!==1||f.ctrlKey||f.metaKey||f.altKey)){if(f.preventDefault(),/\d/.test(w)){y(M,`${R?.text??""}${w}`,f.currentTarget);return}if(w==="."&&T.fraction){const I=R?.text??(r===null?"":_n(T,T.read(r)));I.includes(".")||y(M,`${I}.`,f.currentTarget);return}es.has(w)&&k(t[M+1]?.key)}},E=r===null?"no value":t.map(f=>`${zt(f,r)} ${f.suffix(r)}`.trim()).join(" ");return n.jsx(ts,{...d,role:l?"group":void 0,"aria-labelledby":l,"data-disabled":a?"":void 0,onBlur:m,children:t.map((f,M)=>{const T=$(f),w=T!==null?T.text:r===null?"":zt(f,r),R=`${p}-${f.key}`;return n.jsxs(ns,{children:[i?n.jsx(se,{as:"label",htmlFor:R,children:f.name}):null,n.jsx(rs,{...d,ref:I=>{x.current[f.key]=I},id:R,type:f.word?"text":"number",role:f.word?"spinbutton":void 0,inputMode:f.fraction?"decimal":"numeric","aria-label":`${e} ${f.name}`,"aria-describedby":r===null?s:void 0,"aria-valuenow":r===null?void 0:f.read(r),"aria-valuetext":E,min:f.word?void 0:f.min,step:f.word?void 0:f.fraction?"any":1,disabled:a,placeholder:r===null?de:void 0,style:{width:`${Math.max(f.pad,w.length,1)}ch`},value:w.endsWith(".")?w.slice(0,-1):w,onFocus:I=>I.currentTarget.select(),onMouseUp:I=>I.preventDefault(),onBlur:()=>c(null),onKeyDown:I=>j(I,M),onChange:I=>y(M,f.word?I.target.value.replace(/\D/g,""):I.target.value,I.currentTarget)}),f.suffix(r)===""?null:n.jsx(as,{"aria-hidden":"true",children:f.suffix(r)})]},f.key)})})}const ts=g.div`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  column-gap: var(--gap-related-dense);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  padding: var(--inset-field);
  min-height: var(--control-height);
  min-width: 0;
  ${Ne}

  &[data-disabled] {
    opacity: 0.5;
  }
`,ns=g.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-unit-suffix);
`,rs=g.input`
  appearance: textfield;
  -moz-appearance: textfield;
  background: transparent;
  border: 0;
  padding: 0;
  margin: 0;
  color: var(--color-text-primary);
  font-family: inherit;
  font-size: var(--font-size-compact);
  font-variant-numeric: tabular-nums;
  text-align: right;

  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    appearance: none;
    margin: 0;
  }

  &::placeholder {
    color: var(--color-text-faint);
  }

  ${le}

  @media (pointer: coarse) {
    /* 16px stops iOS Safari zooming on focus, and the ladder's largest step is 16px. */
    font-size: var(--font-size-lg);
  }
`,as=g.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-faint);
`;function os(e){const{year:t,day:r,hour:o,minute:a}=Ee(),s=Number.isFinite(e)?Math.max(0,e):0,i=Math.floor(s/t)+1,l=s%t,d=Math.floor(l/r)+1,m=l%r;return{year:i,day:d,hour:Math.floor(m/o),minute:Math.floor(m%o/a),second:Math.floor(m%a)}}function cc(e){const{year:t,day:r,hour:o,minute:a}=Ee();return(e.year-1)*t+(e.day-1)*r+e.hour*o+e.minute*a+e.second}function Ae(e){return Pr(_e("s",e))}function ss(e){return e.command?n.jsx(is,{...e,command:e.command}):n.jsx(Rn,{value:e.value,label:e.label,steps:e.steps,onChange:e.onChange,disabled:e.disabled})}function is({command:e,unavailable:t,...r}){const o=Me({command:e,unavailable:t});return n.jsx(Rn,{value:r.value,label:r.label,steps:r.steps,onChange:o.send,disabled:o.inert,input:o})}const ls=g.span`
  position: absolute;
  inset-block-start: 0;
  inset-inline-end: 0;
  padding-inline: var(--gap-related-dense);
  background: var(--color-surface-sunken);
  color: var(--color-text-muted);
  pointer-events: none;
  &:empty {
    display: none;
  }
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,cs=g.div`
  position: relative;
`;function Rn({value:e,onChange:t,label:r,disabled:o,steps:a,input:s}){const l=`${u.useId()}-absent`,d=e!==null&&Number.isFinite(e)?e:null,m=Ee(),{"data-command-phase":p,...x}=s?.edge??{"data-command-phase":""},b=a??[m.minute,10*m.minute,m.hour,m.day],[h,c]=u.useState(null),v=s&&h!==null?h:d,$=()=>{h!==null&&(c(null),h!==d&&t(h))},k=j=>{v!==null&&(c(null),t(v+j))},y=n.jsxs(ae,{gap:"related-dense",role:"group","aria-label":r,onBlur:j=>{s&&!j.currentTarget.contains(j.relatedTarget)&&$()},onKeyDown:j=>{s&&(j.key==="Enter"&&$(),j.key==="Escape"&&c(null))},children:[n.jsx(En,{label:r,parts:Vo(),value:v,disabled:o,describedBy:l,labelParts:!0,edge:x,onChange:j=>s?c(j):t(j)}),v===null&&n.jsx(re,{id:l,level:"muted",size:"sm",children:`${de} no ${r.toLowerCase()} to show. Type one to state it.`}),b.length===0?null:n.jsxs(gr,{gap:"related-packed",wrap:!0,justify:"start",children:[n.jsx(re,{level:"faint",size:"sm",children:"NUDGE"}),b.map(j=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||v===null,"aria-label":`${r} earlier by ${Ae(j)}`,onMouseDown:E=>E.preventDefault(),onClick:()=>k(-j),children:`-${Ae(j)}`},`minus-${j}`)),b.map(j=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||v===null,"aria-label":`${r} later by ${Ae(j)}`,onMouseDown:E=>E.preventDefault(),onClick:()=>k(j),children:`+${Ae(j)}`},`plus-${j}`))]})]});return s?n.jsx(K,{text:s.tip,children:n.jsxs(cs,{children:[y,n.jsx(ls,{"aria-hidden":"true",children:s.word}),n.jsx(oe,{visuallyHidden:!0,children:s.announce})]})}):y}const ds=g.span`
  margin-left: 0.6em;
  color: var(--color-text-muted);
`;function us({observed:e,modelled:t,write:r}){if(t==null)return null;if(r===void 0){const o=t;return Ve(e,o,xr())?n.jsx(Ft,{children:n.jsx(Z,{value:o})}):null}return Ve(e,t,br(r))?n.jsx(Ft,{children:r(t)}):null}function Ft({children:e}){return n.jsx(ds,{"data-modelled-alongside":"",children:n.jsx($e,{"data-held":"",kind:"modelled",caption:st,children:e})})}function dc({value:e}){return n.jsxs(n.Fragment,{children:[n.jsx(Z,{value:e}),n.jsx(us,{observed:e.value,modelled:wr(e)})]})}const fs={pending:"○",active:"◐",reached:"●",failed:"✕"},hs={pending:"var(--color-text-muted)",active:"var(--color-go-text)",reached:"var(--color-go-text)",failed:"var(--color-nogo-text)"},ps={fontSize:"var(--font-size-xs)"};function ms(e,t){return t&&(e==="pending"||e==="active")?"expected to fail":e}function vs({state:e,expectedToFail:t}){const r=t&&(e==="pending"||e==="active");return n.jsx("span",{style:{...ps,color:r?"var(--color-nogo-mark)":hs[e]},"aria-hidden":"true",children:r?"●":fs[e]})}function uc({state:e,expectedToFail:t,title:r,optional:o,depth:a,source:s,description:i,held:l,lead:d,trailing:m,as:p="li"}){const x=n.jsx(vs,{state:e,expectedToFail:t});return n.jsxs(p,{style:a?{...Ot,marginLeft:`${a*1.5}ch`}:Ot,children:[d,l===void 0?x:n.jsx($e,{caption:zr(l),children:x}),n.jsxs("div",{style:gs,children:[n.jsxs("span",{style:e==="pending"?{...Ht,color:"var(--color-text-muted)"}:Ht,children:[r,o&&n.jsx("span",{style:xs,children:" (optional)"})]}),s!==void 0&&n.jsx("span",{style:bs,children:s}),i&&n.jsx("span",{style:ws,children:i})]}),n.jsx(se,{children:ms(e,t)}),m]})}const Ot={display:"flex",gap:"var(--gap-related)",alignItems:"baseline"},gs={display:"flex",flexDirection:"column",gap:"var(--gap-line)",minWidth:0,flex:"1 1 auto"},Ht={fontSize:"var(--font-size-value)"},xs={color:"var(--color-text-muted)",fontStyle:"italic"},bs={fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)",letterSpacing:"calc(0.03em * var(--tracking-scale))"},ws={fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"};function fc({panZoom:e,label:t,style:r,onMouseMove:o,children:a}){const{style:s,ref:i,...l}=e.viewportProps;return n.jsxs(ys,{...l,ref:i,onMouseMove:o,"aria-label":t,style:{...s,...r},children:[a,n.jsx(js,{role:"status",children:e.hint!==null&&n.jsx(ks,{children:e.hint})})]})}const ys=g.div`
  position: relative;
  width: 100%;
  height: 100%;
  user-select: none;
  ${we}
`,js=g.div`
  position: absolute;
  bottom: var(--gap-related);
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--z-base);
  max-width: calc(100% - 16px);
  pointer-events: none;
`,ks=g.div`
  padding: var(--inset-control);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  font-size: var(--font-size-compact);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;function hc({filled:e,of:t,tone:r="info",label:o}){const a=`${e} of ${t}`;return n.jsx($s,{role:"img","aria-label":o===void 0?a:`${o}: ${a}`,"data-pips":"",children:Array.from({length:t},(s,i)=>n.jsx(Ms,{$colour:yr[r],$filled:i<e},i))})}const $s=g.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  flex: none;
`,Ms=g.span`
  width: 1em;
  height: 1em;
  border-radius: var(--radius-circle);
  border: var(--border-width-strong) solid ${({$colour:e})=>e};
  background: ${({$colour:e,$filled:t})=>t?e:"transparent"};
`;function pc({id:e,label:t,value:r,options:o,onChange:a,hint:s}){const i=o.findIndex(l=>Gr(l.choice,r));return n.jsxs(ye,{children:[n.jsx(je,{htmlFor:e,children:t}),n.jsxs(jr,{id:e,value:i===-1?"":String(i),onChange:l=>{const d=o[Number(l.target.value)];d!==void 0&&a(d.choice)},children:[i===-1&&n.jsx("option",{value:"",disabled:!0}),o.map((l,d)=>n.jsx("option",{value:d,children:l.label},`${l.choice.kind}-${l.choice.bodyIndex??"none"}`))]}),s!==void 0&&n.jsx(Pe,{children:s})]})}const _s=400,Es=8,Rs=["a[href]","button","input","select","textarea","label","summary","audio","video","[contenteditable]:not([contenteditable='false'])","[role='button']","[role='link']","[role='slider']","[role='switch']","[role='checkbox']","[role='radio']","[role='tab']"].join(",");function Ss(e,t){const r=t.closest(Rs);return r!==null&&e.contains(r)}function Bt(e,t,r){const o=document.createRange();for(const a of e.childNodes)if(!(a.nodeType!==Node.TEXT_NODE||!a.textContent?.trim())){o.selectNodeContents(a);for(const s of o.getClientRects?.()??[])if(t>=s.left&&t<=s.right&&r>=s.top&&r<=s.bottom)return!0}return!1}function Is(e,t){let r,o,a=!1,s=!1;const i=()=>{s&&document.activeElement===e&&e.blur()},l=()=>{i(),s=!1},d=h=>{a=!0,window.getSelection()?.removeAllRanges(),t(h)},m=h=>{r?.();const c=h.target;if(h.button!==0||h.isPrimary===!1||!(c instanceof Element)||!e.contains(c)||Ss(e,c))return;o=h.pointerType||"mouse";const v=h.clientX,$=h.clientY,k=o==="mouse"&&!Bt(c,v,$);k&&h.preventDefault(),s=document.activeElement!==e;let y=$,j=!1;const E=window.setTimeout(()=>d(y),_s),f=w=>{if(y=w.clientY,a){window.getSelection()?.removeAllRanges();return}j||Math.hypot(w.clientX-v,y-$)<=Es||(window.clearTimeout(E),k?d(y):j=!0)},M=()=>{i(),r?.()},T=w=>{a&&w.preventDefault()};window.addEventListener("pointermove",f),window.addEventListener("pointerup",M),window.addEventListener("pointercancel",M),document.addEventListener("selectstart",T),r=()=>{r=void 0,a=!1,o=void 0,window.clearTimeout(E),window.removeEventListener("pointermove",f),window.removeEventListener("pointerup",M),window.removeEventListener("pointercancel",M),document.removeEventListener("selectstart",T)}},p=h=>{const c=h.target;c instanceof Element&&e.toggleAttribute("data-over-text",Bt(c,h.clientX,h.clientY))},x=h=>{a&&h.cancelable&&h.preventDefault()},b=h=>{o&&o!=="mouse"&&h.preventDefault()};return e.addEventListener("pointerdown",m),e.addEventListener("pointermove",p),e.addEventListener("touchmove",x,{passive:!1}),e.addEventListener("contextmenu",b),e.addEventListener("click",l),()=>{r?.(),e.removeAttribute("data-over-text"),e.removeEventListener("pointerdown",m),e.removeEventListener("pointermove",p),e.removeEventListener("touchmove",x),e.removeEventListener("contextmenu",b),e.removeEventListener("click",l)}}const mc=u.forwardRef(function({drop:t,lifted:r=!1,offset:o=0,onPickUp:a,gap:s,children:i,...l},d){const m=u.useRef(null);u.useImperativeHandle(d,()=>m.current,[]);const p=u.useRef(a);p.current=a;const x=a!==void 0;return u.useEffect(()=>{if(!(!x||!m.current))return Is(m.current,b=>p.current?.(b))},[x]),n.jsxs(As,{ref:m,"data-drop":t,"data-grabbable":x||void 0,$gap:s,...l,children:[r?n.jsx(Ts,{}):null,n.jsx(Cs,{"data-lifted":r||void 0,style:r?{transform:`translateY(${o}px)`}:void 0,children:i})]})}),Ts=Yn`
  * {
    cursor: grabbing !important;
    user-select: none !important;
  }
`,Cs=g.div`
  &[data-lifted] {
    position: relative;
    z-index: var(--z-sticky);
    background: var(--color-surface-panel);
    border-radius: var(--radius-regular);
    outline: var(--border-width-hairline) solid var(--color-focus);
    pointer-events: none;
  }
`,As=g.div`
  position: relative;
  &[data-grabbable] {
    cursor: grab;
  }
  &[data-grabbable][data-over-text] {
    cursor: auto;
  }
  @media (pointer: coarse) {
    &[data-grabbable] {
      user-select: none;
      -webkit-touch-callout: none;
    }
  }
  &:focus-visible {
    outline: var(--border-width-strong) solid var(--color-focus);
    outline-offset: var(--border-width-strong);
    border-radius: var(--radius-regular);
  }
  &[data-drop]::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    z-index: calc(var(--z-sticky) + 1);
    height: var(--border-width-strong);
    background: var(--color-focus);
    pointer-events: none;
  }
  &[data-drop="before"]::after {
    top: calc(${({$gap:e})=>ce[e]} / -2 - var(--border-width-hairline));
  }
  &[data-drop="after"]::after {
    bottom: calc(
      ${({$gap:e})=>ce[e]} / -2 - var(--border-width-hairline)
    );
  }
`,Ut=1.3,Ls=g.div`
  flex: none;
  font-size: var(--font-size-value);
  line-height: ${Ut};
  height: ${({$lines:e})=>e*Ut}em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${({$lines:e})=>e};
`;function vc({lines:e,children:t,title:r}){return n.jsx(K,{text:r,children:n.jsx(Ls,{$lines:e,children:t})})}const Ds=g.span`
  /* Its own theme colour rather than whatever the nearest element gives it, so no ancestor's default can reach the words. */
  color: var(--color-neutral-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
`;function gc({job:e,transfer:t}){const r=ge(e.fromPartIds,t.titleOf),o=ge(e.toPartIds,t.titleOf),a=`${r} → ${o}`;return n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsx(Ds,{style:Ns,children:a}),t.held&&n.jsx(sn,{tone:"info",children:"held"})]}),n.jsxs(te,{wrap:!0,children:[n.jsxs(te,{wrap:!0,children:[n.jsx(ut,{children:"Moved"}),n.jsxs(re,{size:"sm",children:[n.jsx(Z,{value:e.moved,decimals:1}),e.requested!=null?n.jsxs(n.Fragment,{children:[" / ",n.jsx(Z,{value:e.requested,decimals:1})]}):" / until full"]})]}),n.jsxs(te,{children:[n.jsx(ut,{children:"Rate"}),n.jsx(re,{size:"sm",children:n.jsx(Z,{value:e.rate??_e("units/s",0),decimals:1})})]})]}),n.jsx(te,{children:n.jsx(ie,{size:"sm",variant:"ghost",command:t.stop.with({all:!1,transferId:e.id},{label:`Stop ${e.resource} transfer, ${a}`}),children:"Stop"})})]})}const Ns={fontSize:"var(--font-size-value)",color:"var(--color-text-primary)",flex:1,minWidth:0},Ps=[{role:null,label:"Off"},{role:"from",label:"From"},{role:"to",label:"To"}];function zs({tank:e,transfer:t,state:r}){const{pick:o,setRole:a}=r,s=o.from.includes(e.partId)?"from":o.to.includes(e.partId)?"to":null,i=e.flowMode===yt.Out?"out only":e.flowMode===yt.In?"in only":null;return n.jsxs("fieldset",{style:Sn,children:[n.jsx("legend",{style:Hs,children:e.title}),n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsxs(re,{size:"sm",children:[n.jsx(Z,{value:e.amount,decimals:1})," /"," ",n.jsx(Z,{value:e.capacity,decimals:0})]}),i&&n.jsx(on,{label:i}),e.locked&&n.jsx(sn,{tone:"warn",children:"Locked"})]}),n.jsx(pn,{equalWidth:!1,children:Ps.map(({role:l,label:d})=>{const m=l===null?void 0:t.blockReason(e,l,o);return n.jsx(Ke,{size:"sm",pressed:s===l,disabled:m!==void 0,disabledReason:m,onClick:()=>a(e.partId,l),children:d},d)})})]})]})}function xc({transfer:e,state:t,form:r,onStarted:o,onCancel:a}){const[s,i]=u.useState(!0),[l,d]=u.useState(""),m=u.useId(),{pick:p}=t,x=e.tanks(p.resource),b=s?null:Number(l),h=Yr(p,b),c=n.jsx(ae,{children:x.map(f=>n.jsx(zs,{tank:f,transfer:e,state:t},f.partId))}),v=e.running.some(f=>f.resource===p.resource&&f.fromPartIds.some(M=>p.from.includes(M))&&f.toPartIds.some(M=>p.to.includes(M)));u.useEffect(()=>{v&&o?.()},[v,o]);const $=f=>f.length>0?ge(f,e.titleOf):"none",k=`${$(p.from)} → ${$(p.to)}`,y=`Transfer ${p.resource}, ${ge(p.from,e.titleOf)} to ${ge(p.to,e.titleOf)}`,j=n.jsxs(te,{children:[n.jsxs(pn,{equalWidth:!1,"aria-label":"Amount",children:[n.jsx(Ke,{size:"sm",pressed:s,onClick:()=>i(!0),children:"Until full"}),n.jsx(Ke,{size:"sm",pressed:!s,onClick:()=>i(!1),children:"Units"})]}),!s&&n.jsx(ke,{"aria-label":"Amount in units",inputMode:"decimal",value:l,onChange:f=>d(f.target.value),style:Ws})]}),E=n.jsx(ie,{id:m,"aria-label":y,size:"sm",variant:"primary",unavailable:h,command:e.start.with(Xr(p,b),{label:y}),children:"Transfer"});return r==="tray"?n.jsxs(te,{wrap:!0,style:Fs,children:[n.jsx(K,{text:k,announce:!1,children:n.jsx("label",{htmlFor:m,style:Os,children:k})}),j,n.jsxs(te,{children:[a&&n.jsx(qe,{type:"button","aria-label":"Cancel",onClick:a,children:n.jsx(kr,{size:14})}),E]})]}):n.jsxs(ae,{children:[c,n.jsxs(te,{wrap:!0,style:Us,children:[n.jsxs("fieldset",{style:Sn,children:[n.jsx("legend",{style:Bs,children:"Amount"}),j]}),n.jsxs(te,{children:[a&&n.jsx(ie,{size:"sm",variant:"ghost",onClick:a,children:"Cancel"}),E]})]})]})}const Fs={flexWrap:"wrap",width:"100%",columnGap:"var(--gap-related-compact)"},Os={flex:"1 1 0",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},Sn={border:0,margin:0,padding:0,minWidth:0},Hs={padding:0,fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},Bs={padding:0,fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)"},Us={justifyContent:"space-between",flexWrap:"wrap"},Ws={width:"6em"};function Gs(e){if(e.command)return n.jsx(Ys,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(In,{...o})}function Ys({command:e,unavailable:t,children:r,onClick:o,...a}){const s=ot({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(K,{text:s.tip,children:n.jsxs(In,{...a,...s.edge,as:"button",interactive:!0,onClick:i=>{s.inert||(s.control.press(!1),o?.(i))},children:[r,n.jsx(Xs,{"aria-hidden":"true",children:s.word})]})}),n.jsx(oe,{visuallyHidden:!0,children:s.announce})]})}const Xs=g.span`
  position: absolute;
  inset-inline-end: var(--gap-related);
  top: 50%;
  transform: translateY(-50%);
  padding-inline: var(--gap-related-dense);
  background: var(--color-surface-sunken);
  pointer-events: none;
  &:empty {
    display: none;
  }
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`;function In({as:e,interactive:t=!1,selected:r=!1,wrap:o=!1,nested:a=!1,type:s,children:i,...l}){return n.jsx(Vs,{as:e??"li",type:s??(e==="button"?"button":void 0),$interactive:t,$selected:r,$wrap:o,$nested:a,...l,children:i})}const Tn=g.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
  color: var(--color-text-primary);
`,Ks="min(12ch, 100%)",Vs=g.li`
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap-row);
  font-size: var(--font-size-compact);
  padding: var(--inset-row);
  ${({$wrap:e})=>e?`
  flex-wrap: wrap;
  row-gap: var(--gap-row-wrap);

  & > ${Tn} {
    min-width: ${Ks};
  }
`:""}
  ${({$interactive:e})=>e?J`
  width: 100%;
  border: none;
  background: transparent;
  color: var(--color-text-primary);
  padding: var(--inset-row-pressable);
  border-radius: var(--radius-regular);
  cursor: pointer;
  text-align: left;
  font-family: inherit;

  &:hover {
    background: var(--color-surface-panel);
  }

  ${we}
`:""}
  ${({$interactive:e,$selected:t})=>e&&t?`
  ${ln("go")}

  &:hover {
    background: var(--color-go-status);
  }
`:""}
  /* After the interactive block, whose padding shorthand would reset it. */
  ${({$nested:e})=>e?"padding-left: var(--indent-row);":""}

  ${it}
`,bc=Object.assign(Gs,{Name:Tn}),wc={reached:{alpha:1,width:1},ahead:{alpha:.6,width:.5}};function yc(e,t){return e>t?"ahead":"reached"}const qs=65,Cn=38,Js=72,Zs=Js-Cn,An=55,rt=137.508,Qs=10,ei=1.5,ti=64,ni=60,ri=241,ai=rt-Math.floor(rt),xe=[{aliases:["liquidfuel"],hue:40},{aliases:["lqdhydrogen","hydrogen"],hue:205},{aliases:["electriccharge","ec"],hue:50},{aliases:["carbondioxide","co2","waste"],hue:65},{aliases:["monopropellant","monoprop"],hue:95},{aliases:["oxidizer"],hue:15},{aliases:["oxygen","air"],hue:190},{aliases:["water"],hue:215},{aliases:["ore"],hue:28},{aliases:["food"],hue:130},{aliases:["xenon"],hue:275},{aliases:["ablator"],hue:5},{aliases:["nitrogen","ammonia"],hue:175}];function Ln(e,t){const r=Math.abs(e-t)%360;return r>180?360-r:r}const oi=xe.map((e,t)=>{let r=1/0;for(let a=0;a<xe.length;a++)a!==t&&(r=Math.min(r,Ln(e.hue,xe[a].hue)));const o=r/2;return Math.max(0,Math.min(Qs,o-ei))}),si=xe.map((e,t)=>({aliases:e.aliases,centre:e.hue,radius:oi[t]}));function ii(e,t=xe){return t.find(r=>r.aliases.some(o=>e.includes(o)))}function Dn(e){let t=2166136261;for(let r=0;r<e.length;r++)t^=e.charCodeAt(r),t=Math.imul(t,16777619);return t>>>0}function Wt(e,t){return(e%t+t)%t}function li(e){const r=Dn(`light:${e}`)/4294967295;return Cn+r*Zs}function ci(e){const t=ii(e);if(!t)return;const r=t.aliases.length===1?An:li(e);return{hue:t.hue,lightness:r}}function di(e){return si.some(({centre:t,radius:r})=>Ln(e,t)<r)}function ui(e){const t=Dn(e);let r=Wt(t*rt,360);const o=ni+(t>>>8)%ri+ai;let a=0;for(;di(r)&&a<ti;)r=Wt(r+o,360),a++;return r}function jc(e){const t=e.trim().toLowerCase(),r=ci(t),o=r?.hue??ui(t),a=r?.lightness??An;return`hsl(${Math.round(o)}deg ${qs}% ${Math.round(a)}%)`}function kc(e){if(e.command)return n.jsx(fi,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(Nn,{...o})}function fi({command:e,unavailable:t,children:r,onClick:o,...a}){const s=ot({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(K,{text:s.tip,children:n.jsxs(Nn,{...a,...s.edge,onClick:i=>{s.inert||(s.send(),o?.(i))},children:[r,n.jsx(hi,{"aria-hidden":"true",children:s.word})]})}),n.jsx(oe,{visuallyHidden:!0,children:s.announce})]})}function Nn({selected:e,gap:t="caption",layout:r="stack",selectedLook:o="fill",children:a,...s}){return n.jsx(pi,{type:"button","aria-pressed":s["aria-expanded"]===void 0?e:void 0,$selected:e,$gap:t,$layout:r,$look:o,...s,children:a})}const hi=g.span`
  position: absolute;
  inset-inline-end: var(--gap-related);
  top: 50%;
  transform: translateY(-50%);
  padding-inline: var(--gap-related-dense);
  background: var(--color-surface-sunken);
  color: var(--color-text-muted);
  pointer-events: none;
  &:empty {
    display: none;
  }
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,pi=g.button`
  display: flex;
  ${({$layout:e})=>e==="split"?J`
          justify-content: space-between;
          align-items: baseline;
          > :first-child {
            flex: 1;
            min-width: 0;
          }
        `:J`
          flex-direction: column;
        `}
  gap: ${({$gap:e})=>ce[e]};
  width: 100%;
  text-align: left;
  padding: var(--inset-selectable-row);
  border-radius: ${un.regular};
  border: var(--border-width-hairline) solid
    ${({$selected:e,$look:t})=>e?t==="outline"?"var(--color-accent-fg)":"transparent":"var(--color-border-subtle)"};
  ${({$selected:e,$look:t})=>e?t==="outline"?"background: var(--color-surface-raised); color: inherit;":ln("go"):"background: transparent; color: inherit;"}
  cursor: pointer;
  font-family: inherit;

  ${({$selected:e})=>e?"":J`
          @media (hover: hover) {
            &:hover:not(:disabled):not([aria-disabled="true"]) {
              border-color: var(--color-border-strong);
            }
          }
        `}

  &:disabled,
  &[aria-disabled="true"] {
    opacity: 0.4;
    cursor: not-allowed;
  }

  ${le}

  &[data-command-phase] {
    position: relative;
  }

  ${it}
`,mi=u.forwardRef(function(t,r){return t.command?n.jsx(vi,{...t,command:t.command,forwardedRef:r}):t.figure!==void 0?n.jsx(Pn,{...t,forwardedRef:r}):n.jsx(zn,{ref:r,type:"range",...t})});function vi({command:e,unavailable:t,forwardedRef:r,...o}){const a=Me({command:e,unavailable:t});return n.jsx(Pn,{...o,forwardedRef:r,input:a,disabled:o.disabled})}function Pn({forwardedRef:e,input:t,value:r,min:o,max:a,step:s,figure:i,expected:l,expectedCaption:d=st,lastSeen:m,lastSeenCaption:p="last reported",disabled:x,onChange:b,"aria-label":h,...c}){const[v,$]=u.useState(null);u.useEffect(()=>{if(v===null)return;const w=()=>$(null);return window.addEventListener("pointerup",w),window.addEventListener("pointercancel",w),()=>{window.removeEventListener("pointerup",w),window.removeEventListener("pointercancel",w)}},[v]);const[k,y]=u.useState(null),j=t?.control.isSent===!0;u.useEffect(()=>{j||y(null)},[j]);const E=v??k??r,f=xa({commanded:E,expected:l,lastSeen:m,step:s}),M=w=>`calc(8px + ${(w-o)/(a-o||1)} * (100% - 16px))`,T=w=>{t&&!t.inert&&y(w),t?.send(w)};return n.jsxs("div",{style:ba,children:[n.jsx(K,{text:t?.tip,children:n.jsxs("div",{style:wa,children:[n.jsx(zn,{...c,...t?.edge,ref:e,type:"range",min:o,max:a,step:s,value:E??o,onPointerDown:()=>$(E??o),onChange:w=>{const R=Number(w.target.value);v!==null?$(R):T(R),b?.(w)},onPointerUp:w=>T(Number(w.currentTarget.value)),disabled:x,"aria-label":h,style:ya}),f.expected!==null&&n.jsx(Mt,{kind:"modelled",caption:d,left:M(f.expected)}),f.lastSeen!==null&&n.jsx(Mt,{kind:"held",caption:p,left:M(f.lastSeen)})]})}),n.jsxs("span",{style:{...ka,position:"relative"},children:[E===null?de:i(E),t&&n.jsx(gi,{"aria-hidden":"true",children:t.word})]}),n.jsx(oe,{visuallyHidden:!0,children:t?.announce??null})]})}const gi=g.span`
  position: absolute;
  inset-inline-end: 0;
  top: 50%;
  transform: translateY(-50%);
  padding-inline: var(--gap-related-dense);
  background: var(--color-surface-sunken);
  pointer-events: none;
  &:empty {
    display: none;
  }
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,zn=g.input`
  width: 100%;
  min-width: 0;
  margin: 0;
  background: none;
  accent-color: var(--color-accent-fg);
  cursor: pointer;

  ${le}
  ${it}
  border-radius: var(--radius-pill);

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;function xi({label:e,children:t,detail:r,tone:o="neutral",...a}){return n.jsxs(bi,{...a,children:[n.jsx(wi,{children:e}),n.jsx(yi,{$tone:o,children:t}),r!=null&&n.jsx(ji,{children:r})]})}const bi=g.dl`
  display: flex;
  flex-direction: column;
  gap: var(--gap-caption);
  margin: 0;
  min-width: 0;
  padding: var(--inset-surface);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`,wi=g.dt`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,yi=g.dd`
  margin: 0;
  min-width: 0;
  /* Bottom-aligned, so figures line up across the strip even where one label wraps. */
  margin-top: auto;
  display: flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: var(--gap-figure-parts);
  font-size: var(--font-size-figure);
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  font-variant-numeric: tabular-nums;
  color: ${({$tone:e})=>rn[e]};
`,ji=g.dd`
  margin: 0;
  min-width: 0;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function $c({slot:e}){const t=Fr(e);return t.length===0?null:n.jsx(n.Fragment,{children:t.map(r=>n.jsx(xi,{label:r.label,detail:r.detail,tone:r.tone??"neutral",children:n.jsx(ki,{entry:r})},r.id))})}function ki({entry:e}){if(e.value!==void 0)return n.jsx(Z,{value:e.value});if(e.text===void 0)return n.jsx(Vn,{});const t=$r(e.held);return t===null?n.jsx(n.Fragment,{children:e.text}):n.jsx($e,{kind:t.kind,caption:t.caption,children:e.text})}function Mc(e){return e.command?n.jsx($i,{...e,command:e.command}):n.jsx(Fn,{steps:e,value:e.value,onChange:e.onChange,label:e.label,format:e.format??String,disabled:e.disabled??!1,marks:e,"data-testid":e["data-testid"],tip:e.disabled||e.value===null?e.disabledReason:void 0,children:e.children})}function $i(e){const{command:t,unavailable:r,value:o}=e,a=e.format??String,s=Me({command:t,unavailable:r});return n.jsx(Fn,{steps:e,value:o,onChange:s.send,label:e.label,format:a,disabled:s.inert,marks:e,"data-testid":e["data-testid"],edge:s.edge,tip:s.tip,trailing:n.jsxs(n.Fragment,{children:[n.jsx(Mi,{"aria-hidden":"true",children:s.word}),n.jsx(oe,{visuallyHidden:!0,children:s.announce})]}),children:e.children})}const Mi=g.span`
  position: absolute;
  inset-inline-end: var(--gap-related);
  top: 50%;
  transform: translateY(-50%);
  padding-inline: var(--gap-related-dense);
  background: var(--color-surface-sunken);
  pointer-events: none;
  &:empty {
    display: none;
  }
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`;function Gt(e,t,r){return r===void 0?{disabled:e}:{"aria-disabled":e||void 0,"aria-describedby":e?t:void 0}}function Fn({steps:e,value:t,onChange:r,label:o,format:a,disabled:s,marks:i,children:l,"data-testid":d,edge:m,tip:p,trailing:x}){const b=u.useId(),h=u.useId(),c=e.options,v=c===void 0,$=typeof t=="number"?t:null,k=v?e.min??Number.NEGATIVE_INFINITY:0,y=v?e.max??Number.POSITIVE_INFINITY:Math.max((c?.length??0)-1,0),j=c&&t!==null?c.indexOf(t):-1,E=v?$!==null&&$<=k:j>=0&&j<=0,f=v?$!==null&&$>=y:j>=0&&j>=(c?.length??0)-1,M=L=>{s||L===void 0||L===t||r(L)},T=()=>i.startAt!==void 0?i.startAt:c?c[0]:Math.min(y,Math.max(k,0)),w=L=>{if(t===null)return T();if(c){if(c.length===0)return;const A=j<0?L===1?c.length-1:0:j+L;return c[Math.min(Math.max(A,0),c.length-1)]}if($===null)return;const _=(e.step??0)*L;return Math.min(y,Math.max(k,$+_))},R=L=>{if(t===null)return T();if(c)return c[L==="start"?0:c.length-1];const _=L==="start"?k:y;return Number.isFinite(_)?_:void 0},I=i.expected===null||i.expected===void 0||i.expected===t?null:i.expected,z=i.lastSeen??null,U=i.lastSeen!==void 0&&i.lastSeen!==null&&i.lastSeen===t;return n.jsx(K,{text:p,children:n.jsxs(_i,{"data-testid":d,children:[n.jsx(qe,{type:"button","aria-label":`Decrease ${o}`,onClick:()=>M(w(-1)),...Gt(s||E,h,p),children:"−"}),n.jsxs(Ei,{...m,role:"spinbutton",tabIndex:s?-1:0,"aria-label":o,"aria-valuenow":t===null?void 0:v?$??void 0:j<0?void 0:j,"aria-valuemin":Number.isFinite(k)?k:void 0,"aria-valuemax":Number.isFinite(y)?y:void 0,"aria-valuetext":t===null?void 0:a(t),"aria-disabled":s||m?.["aria-disabled"]||void 0,"aria-describedby":l==null?void 0:b,onKeyDown:L=>{switch(L.key){case"ArrowUp":case"ArrowRight":L.preventDefault(),M(w(1));break;case"ArrowDown":case"ArrowLeft":L.preventDefault(),M(w(-1));break;case"Home":L.preventDefault(),M(R("start"));break;case"End":L.preventDefault(),M(R("end"));break}},children:[t===null?i.unknown??de:U?n.jsx(Be,{kind:"held",caption:i.lastSeenCaption??"last reported",main:!0,children:a(t)}):a(t),I!==null&&n.jsx(Be,{kind:"modelled",caption:st,children:a(I)}),z!==null&&z!==t&&n.jsx(Be,{kind:"held",caption:i.lastSeenCaption??"last reported",children:a(z)}),x]}),n.jsx(qe,{type:"button","aria-label":`Increase ${o}`,onClick:()=>M(w(1)),...Gt(s||f,h,p),children:"+"}),p!==void 0&&n.jsx(se,{id:h,children:p}),l!=null&&n.jsx(Ri,{id:b,children:l})]})})}const _i=g.div`
  display: inline-grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--gap-stepper);
`,Ei=g.div`
  position: relative;
  text-align: center;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-value);
  font-variant-numeric: tabular-nums;
  color: var(--color-text-primary);
  padding: var(--inset-stepper);
  border-radius: var(--radius-regular);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  background: var(--color-surface-sunken);
  white-space: nowrap;
  ${Ne}

  ${le}

  &[aria-disabled="true"] {
    opacity: 0.4;
  }
`,Ri=g.div`
  grid-column: 1 / -1;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function _c({label:e,value:t,onChange:r,suggestions:o,invalid:a,placeholder:s}){const i=u.useId(),l=`${i}-invalid`,d=u.useId(),m=u.useId(),p=w=>`${m}-${w}`,[x,b]=u.useState(!1),[h,c]=u.useState(-1),v=u.useRef(null),$=o.some(w=>w.key===t)?"":t,k=u.useMemo(()=>tn(qn(o,$),"Other"),[o,$]),y=u.useMemo(()=>Jn(k),[k]),j=x&&y.length>0,E=()=>{b(!1),c(-1)},f=w=>{r(w),E()};u.useEffect(()=>{if(!x)return;const w=R=>{v.current?.contains(R.target)||(b(!1),c(-1))};return document.addEventListener("pointerdown",w),()=>document.removeEventListener("pointerdown",w)},[x]);const M=w=>{if(!x){w.key==="ArrowDown"&&b(!0);return}switch(w.key){case"Escape":w.stopPropagation(),E();break;case"ArrowDown":w.preventDefault(),c(R=>ft(R,1,y.length));break;case"ArrowUp":w.preventDefault(),c(R=>ft(R,-1,y.length));break;case"Enter":h>=0&&y[h]&&(w.preventDefault(),f(y[h].key));break}},T=j&&h>=0?y[h]:void 0;return n.jsxs(ye,{children:[n.jsx(je,{htmlFor:i,children:e}),n.jsxs(Si,{ref:v,children:[n.jsx(ke,{id:i,type:"text",role:"combobox","aria-expanded":j,"aria-controls":d,"aria-autocomplete":"list","aria-activedescendant":T?p(T.key):void 0,"aria-describedby":a==null?void 0:l,"aria-invalid":a==null?void 0:!0,autoComplete:"off",value:t,placeholder:s,onFocus:()=>b(!0),onBlur:E,onChange:w=>{r(w.target.value),b(!0),c(-1)},onKeyDown:M}),j&&n.jsx(Zn,{id:d,groups:k,flatOptions:y,activeIndex:h,selectedKey:t,getOptionId:p,onHoverIndex:c,onSelectKey:f,"aria-label":e})]}),a!=null&&n.jsx(Pe,{id:l,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}const Si=g.div`
  position: relative;
  width: 100%;

  & > [role="listbox"] {
    position: static;
    margin-top: var(--gap-caption);
  }
`,Ii=12,he=12,Ti=12,Yt=52,X=10,We=4;function Ci(e,t,r){const o=i=>e.map(l=>Number.parseFloat(i.mark(l).replace(/[^\d.-]/g,""))),a=o(r(We)),s=i=>o(i).every((l,d)=>l===a[d]);if(s(t))return t;for(let i=0;i<We;i++){const l=r(i);if(s(l))return l}return r(We)}function Ec({labelSide:e="left",value:t,min:r,max:o,width:a=92,height:s=220,fillHeight:i=!1,tickStep:l,zones:d,markers:m,groundLine:p,seaLevel:x,format:b,"aria-label":h}){const c=u.useRef(null),[v,$]=u.useState(s);u.useEffect(()=>{if(!i)return;const S=c.current;if(!S)return;const P=()=>{const ee=S.clientHeight;ee>0&&$(ee)};P();const N=new ResizeObserver(P);return N.observe(S),()=>N.disconnect()},[i]);const k=i?v:s,y=cn(t),{shown:j,held:E,caption:f,band:M}=y,{anchor:T,tip:w}=Mr(f),R=j?.magnitude??Number.NaN,I=Number.isFinite(R)?j:null,z=r.magnitude,U=o.magnitude,L=U-z,_=Number.isFinite(R)?R:z,A=L>0?Math.max(z,Math.min(U,_)):z,D=I!=null,F=jt(o,{format:b}),Y=I==null?de:Je({magnitude:_,unit:I.unit},{format:F.rung}),H=S=>Je(S),V=[...(m??[]).flatMap(S=>S.label===void 0?[]:[S.bounds===void 0?`${S.label} ${H(S.value)}`:`${S.label} ${H(S.value)}, between ${H(S.bounds.lo)} and ${H(S.bounds.hi)}`]),...(d??[]).flatMap(S=>S.label===void 0?[]:[`${S.label} zone ${H(S.from.min(S.to))} to ${H(S.from.max(S.to))}`]),...p===void 0?[]:[`ground ${H(p)}`],...x===void 0?[]:[`sea level ${H(x)}`]],W=I==null||M===null?null:Ar(M,I.unit)??null,G=Math.max(0,k-he-Ti),q=S=>{if(!(L>0))return he+G;const P=Math.max(0,Math.min(1,(S-z)/L));return he+(1-P)*G},C=S=>q(S.magnitude),B=he,Re=he+G,ne=e==="right",O=ne?a-Yt-X:Yt,pe=ne?O+X+6:O-6,lt=ne?"start":"end",ct=(S,P)=>{const N=C(S),ee=S.greaterThan(o)?-1:S.lessThan(r)?1:0,ve=O-4,Ie=O+X+4,Oe=O+X/2;return n.jsxs("g",{"data-level":P?"sea":"ground",children:[n.jsx("line",{x1:ve,y1:N,x2:Ie,y2:N,stroke:P?"var(--color-info-mark)":"var(--color-text-primary)",strokeWidth:P?1.5:2,strokeDasharray:P?"3 2":void 0}),ee!==0&&n.jsx("polygon",{"data-off-scale":"true",points:`${Oe-4},${N-ee*2} ${Oe+4},${N-ee*2} ${Oe},${N+ee*4}`,fill:P?"var(--color-info-mark)":"var(--color-text-primary)"})]})},ze=[],Se=l?.magnitude??0;if(Se>0&&L>0){const S=Math.ceil(z/Se),P=Math.floor(U/Se+1e-9);for(let N=S;N<=P;N++)ze.push(N===0?0:N*Se)}const Wn=Ci(ze,F,S=>jt(o,{format:b,decimals:S})),me=q(A),Fe=S=>G>0?(he+G-S)/G:0,dt=W!==null&&Ve(Fe(me),[Fe(C(W.lo)),Fe(C(W.hi))],_r())?W:null;return n.jsxs(Ai,{ref:c,...Sr(y),...T,...D?{role:"meter","aria-label":bt(h,f),...xt(f),"aria-valuenow":A,"aria-valuemin":z,"aria-valuemax":U,"aria-valuetext":V.length===0?Y:`${Y}; ${V.join("; ")}`}:{role:"img","aria-label":bt(`${h}: ${Y}`,f),...xt(f)},style:i?{height:"100%"}:void 0,children:[n.jsxs("svg",{width:a,height:k,viewBox:`0 0 ${a} ${k}`,"aria-hidden":"true",style:i?{display:"block",fontFamily:"var(--font-family-mono)"}:{display:"block",fontFamily:"var(--font-family-mono)",maxWidth:"100%",height:"auto"},children:[n.jsx("rect",{x:O,y:B,width:X,height:G,rx:2,fill:"var(--color-surface-raised)"}),d?.map(S=>{const P=C(S.from.max(S.to)),N=C(S.from.min(S.to)),ee=Math.max(0,N-P);return n.jsx("g",{children:n.jsx("rect",{x:O,y:P,width:X,height:ee,fill:S.color??"var(--color-warn-mark)",opacity:.55})},`zone-${N}-${P}-${S.label??""}`)}),x!==void 0&&L>0&&ct(x,!0),p!==void 0&&L>0&&ct(p,!1),ze.map(S=>{const P=q(S),N=D&&Math.abs(P-Math.max(B+4,Math.min(Re-4,me)))<Ii;return n.jsxs("g",{children:[n.jsx("line",{x1:ne?O+X+4:O-4,y1:P,x2:ne?O+X:O,y2:P,stroke:"var(--color-border-subtle)",strokeWidth:1}),!N&&n.jsx("text",{x:pe,y:P,textAnchor:lt,dominantBaseline:"middle",fontSize:8,fill:"var(--color-text-faint)",children:Wn.mark(S)})]},`tick-${S}`)}),m?.map(S=>{const{bounds:P}=S,N=C(S.value),ee=S.color??"var(--color-accent-fg)";return n.jsxs("g",{"data-marker":S.label,children:[n.jsx("line",{x1:O,y1:N,x2:O+X,y2:N,stroke:ee,strokeWidth:2,strokeDasharray:"2 2"}),n.jsx("polygon",{points:ne?`${O},${N} ${O-5},${N-3} ${O-5},${N+3}`:`${O+X},${N} ${O+X+5},${N-3} ${O+X+5},${N+3}`,fill:"none",stroke:ee,strokeWidth:1.5}),P!==void 0&&["lo","hi"].map(ve=>{const Ie=C(P[ve]);return n.jsx(gt,{end:ve,x1:O,y1:Ie,x2:O+X,y2:Ie},ve)})]},`marker-${N}-${S.label??""}`)}),dt!==null&&["lo","hi"].map(S=>{const P=C(dt[S]);return n.jsx(gt,{end:S,x1:O,y1:P,x2:O+X,y2:P},S)}),D&&n.jsxs(n.Fragment,{children:[n.jsx("line",{x1:O-6,y1:me,x2:O+X+6,y2:me,stroke:"var(--color-accent-fg)",strokeWidth:2}),n.jsxs("text",{x:ne?pe+2:pe-2,y:Math.max(B+4,Math.min(Re-4,me)),textAnchor:lt,dominantBaseline:"middle",fontSize:11,fontWeight:"bold",fill:"var(--color-accent-fg)",children:[F.mark(_),E&&n.jsx(Er,{size:5})]})]}),!D&&n.jsx(Rr,{x:ne?pe+8:pe-8,y:B+G/2,size:11,children:de}),F.symbol!==""&&n.jsx("text",{x:O+X/2,y:B-3,textAnchor:"middle",fontSize:8,fill:"var(--color-text-faint)",children:F.symbol})]}),w]})}const Ai=g.div`
  display: block;
  max-width: 100%;
`;function Rc(e){return e.command?n.jsx(Ni,{...e,command:e.command}):n.jsx(Pi,{...e})}const Li=g.div`
  position: relative;
  width: 100%;

`,Di=g.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--gap-related);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`;function Ni({label:e,value:t,command:r,unavailable:o,invalid:a,placeholder:s,maxLength:i,"data-testid":l}){const d=u.useId(),m=`${d}-invalid`,p=Me({command:r,unavailable:o}),[x,b]=u.useState(null),h=!p.control.isSent,c=p.control.isRefused||p.control.isLost;u.useEffect(()=>{c&&b(null)},[c]),u.useEffect(()=>{h&&!c&&b($=>$===t?null:$)},[h,c,t]);const v=()=>{x===null||x===t||p.inert||p.send(x)};return n.jsxs(ye,{children:[n.jsx(je,{htmlFor:d,children:e}),n.jsx(K,{text:p.tip,children:n.jsxs(Li,{children:[n.jsx(ke,{...p.edge,"aria-describedby":a==null?void 0:m,"aria-invalid":a==null?void 0:!0,"data-testid":l,id:d,maxLength:i,onBlur:v,onChange:$=>b($.target.value),onKeyDown:$=>{$.key==="Enter"&&v()},placeholder:s,type:"text",value:x??t}),n.jsx(Di,{"aria-hidden":"true",children:p.word}),n.jsx(oe,{visuallyHidden:!0,children:p.announce})]})}),a!=null&&n.jsx(Pe,{id:m,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}function Pi({label:e,value:t,onChange:r,invalid:o,placeholder:a,maxLength:s,disabled:i,"data-testid":l}){const d=u.useId(),m=`${d}-invalid`;return n.jsxs(ye,{children:[n.jsx(je,{htmlFor:d,children:e}),n.jsx(ke,{"aria-describedby":o==null?void 0:m,"aria-invalid":o==null?void 0:!0,"data-testid":l,disabled:i,id:d,maxLength:s,onChange:p=>r(p.target.value),placeholder:a,type:"text",value:t}),o!=null&&n.jsx(Pe,{id:m,children:n.jsx(re,{size:"xs",tone:"warn",children:o})})]})}const zi=112;function Fi(e,t){try{return _e(e,1).in(t).magnitude}catch{return Number.NaN}}function Oi(e,t){let r=e;return t.map((o,a)=>{if(!Number.isFinite(o)||o===0)return 0;const s=a===t.length-1?r/o:Math.trunc(r/o);return r-=s*o,s})}function Sc({value:e,unit:t,onChange:r,label:o,rungs:a,range:s,rate:i,disabled:l}){const d=u.useId(),{shown:m,held:p,caption:x}=cn(e),b=p?n.jsx($e,{caption:x,children:o}):o,h=s,c=m?m.magnitude:Number.NaN,[v,$]=u.useState({}),k=f=>v[f]??null,y=(f,M)=>$(T=>({...T,[f]:M})),j=i?n.jsxs(ae,{gap:"related-packed",children:[n.jsx(wo,{mode:"rate","aria-label":`${o} rate`,value:c,step:i.step,stepsPerSecond:i.stepsPerSecond,disabled:l||!Number.isFinite(c),format:Ge(t)?Ui:void 0,width:Ge(t)?zi:void 0,onChange:f=>r(ue(t,f))}),n.jsx(re,{level:"faint",size:"sm",children:`${i.step} ${Hi(t)} / notch`})]}):null;if(Ge(t))return n.jsxs(Le,{children:[n.jsx(Xe,{"aria-hidden":"true",children:b}),n.jsxs(ae,{gap:"related-dense",children:[n.jsx(ss,{label:p&&x!==null?`${o}, ${x}`:o,value:Number.isFinite(c)?c:null,disabled:l,steps:i?[]:void 0,onChange:f=>r(ue(t,f))}),j]})]});if(a&&a.length>0){const f=a.map(w=>Fi(String(w),t));if(Bi(t,a))return n.jsxs(Le,{children:[n.jsx(Xe,{id:`${d}-label`,children:b}),n.jsx(En,{label:o,labelledBy:`${d}-label`,parts:Xo(a.map(String),f),value:Number.isFinite(c)?c:null,disabled:l,onChange:w=>r(ue(t,w))}),j]});const M=Oi(c,f),T=(w,R)=>{const I=Ye(R);if(I===void 0){y(w,{text:R,against:M[w]});return}const z=M.map(L=>Number.isFinite(L)?L:0);z[w]=I;const U=z.reduce((L,_,A)=>Number.isFinite(f[A])?L+_*f[A]:L,0);y(w,{text:R,against:I}),r(ue(t,U))};return n.jsxs(Le,{children:[n.jsx(Xe,{id:`${d}-label`,children:b}),n.jsx(Xi,{role:"group","aria-labelledby":`${d}-label`,children:a.map((w,R)=>n.jsxs(Ki,{children:[n.jsx(Vi,{type:"number",disabled:l,"aria-label":`${o} ${String(w)}`,value:Xt(k(R),M[R]),onChange:I=>T(R,I.target.value)}),n.jsx(Kt,{"aria-hidden":"true",children:String(w)})]},String(w)))}),j]})}const E=f=>{const M=Ye(f);y(0,{text:f,against:M??c}),M!==void 0&&r(ue(t,M))};return n.jsxs(Le,{children:[n.jsx(Gi,{htmlFor:d,children:b}),n.jsxs(Yi,{children:[n.jsx(Hn,{id:d,type:"number",disabled:l,min:h?.min,max:h?.max,step:h?.step,value:Xt(k(0),c),onChange:f=>E(f.target.value)}),n.jsx(Kt,{"aria-hidden":"true",children:t})]}),h?n.jsx(mi,{disabled:l,"aria-label":`${o} slider`,min:h.min,max:h.max,step:h.step??(h.max-h.min)/100,value:Number.isFinite(c)?c:h.min,onChange:f=>r(ue(t,Ye(f.target.value)??h.min))}):null,j]})}function Xt(e,t){return e!==null&&Object.is(e.against,t)?e.text:Number.isFinite(t)?String(Wi(t)):""}function Hi(e){return dn(e)??e}function Bi(e,t){return e==="s"&&t.every(r=>["y","d","h","min","s"].includes(String(r)))}function Ge(e){return dn(e)==="s"}function Ui(e){if(!Number.isFinite(e))return"";const{day:t,hour:r,minute:o,second:a}=os(e),s=i=>String(i).padStart(2,"0");return`D${t} ${s(r)}:${s(o)}:${s(a)}`}function Ye(e){const t=Number.parseFloat(e);return Number.isFinite(t)&&/\d/.test(e)?t:void 0}function Wi(e){return Number.isFinite(e)?Math.round(e*1e6)/1e6:0}const Le=g.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,On=`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-dim);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
`,Gi=g.label`
  ${On}
`,Xe=g.span`
  ${On}
`,Yi=g.div`
  display: grid;
  grid-template-columns: 1fr 4ch;
  align-items: center;
  gap: var(--gap-value-tag);
`,Hn=g.input`
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-primary);
  font-size: var(--font-size-compact);
  padding: var(--inset-field);
  min-height: var(--control-height);
  border-radius: var(--radius-regular);
  text-align: right;
  font-variant-numeric: tabular-nums;
  min-width: 0;

  ${le}
`,Kt=g.span`
  white-space: nowrap;
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,Xi=g.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-unit-parts);
`,Ki=g.div`
  display: grid;
  grid-template-columns: minmax(4em, 1fr) auto;
  align-items: center;
  gap: var(--gap-unit-suffix);
  flex: 1 1 4.5em;
`,Vi=g(Hn)`
  width: 100%;
`,qi=200;function Vt(e={}){const t=e.quietMs??qi;let r=null,o=Number.NEGATIVE_INFINITY,a=!0;return{wheel(s,i){return(r===null||s-o>t)&&(r=i&&a?"diagram":"page"),o=s,r},pageScrolled(){a=!1},pointerMovedInside(){a=!0},yieldToPage(){r="page"},get owner(){return r}}}const Ji=16,Zi=400,qt=120,Qi=Math.log(1.15)/100,el=.01;function tl(e,t,r){const o=t===1?e*Ji:t===2?e*Zi:e,a=Math.max(-qt,Math.min(qt,o)),s=r&&Math.abs(o)<40?el:Qi;return Math.exp(-a*s)}function nl(e,t,r={}){const{quietMs:o}=r,a=u.useRef(Vt({quietMs:o}));u.useEffect(()=>{a.current=Vt({quietMs:o})},[o]);const[s,i]=u.useState(null);u.useEffect(()=>{e.current!==s&&i(e.current)}),u.useEffect(()=>{if(!s||!t)return;const l=c=>c instanceof Node&&s.contains(c);let d=null;const m=(c,v)=>d!==null&&(Math.abs(c-d.x)>=1||Math.abs(v-d.y)>=1),p=c=>{d={x:c.clientX,y:c.clientY},!(c.ctrlKey||c.metaKey)&&a.current.wheel(performance.now(),l(c.target))},x=c=>{const v=m(c.clientX,c.clientY);d={x:c.clientX,y:c.clientY},v&&l(c.target)&&a.current.pointerMovedInside()},b=c=>{const v=c.target;(v===document||v instanceof Node&&v.contains(s))&&a.current.pageScrolled()},h=c=>{const v=c.ctrlKey||c.metaKey;if(!v&&a.current.owner!=="diagram")return;const $=s.getBoundingClientRect(),k=tl(c.deltaY,c.deltaMode,v);if(t(k,c.clientX-$.left,c.clientY-$.top)===!1&&!v){a.current.yieldToPage();return}c.preventDefault()};return window.addEventListener("wheel",p,{capture:!0,passive:!0}),window.addEventListener("pointermove",x,{capture:!0,passive:!0}),window.addEventListener("scroll",b,{capture:!0,passive:!0}),s.addEventListener("wheel",h,{passive:!1}),()=>{window.removeEventListener("wheel",p,{capture:!0}),window.removeEventListener("pointermove",x,{capture:!0}),window.removeEventListener("scroll",b,{capture:!0}),s.removeEventListener("wheel",h)}},[s,t])}const rl="Arrow keys pan, + and - zoom, 0 resets",al=.15,Jt=1.25,ol={zoom:1,panX:0,panY:0};function Ic(e={}){const{home:t=ol,zoomAbout:r="pointer",panThreshold:o=3,enabled:a=!0}=e,[s,i]=u.useState(t),l=u.useRef({camera:s,options:e,home:t});l.current={camera:s,options:e,home:t};const d=u.useRef(null),m=e.elementRef??d,p=u.useCallback(()=>{const _=m.current?.getBoundingClientRect();return{w:_?.width??0,h:_?.height??0}},[]),x=u.useCallback(_=>{const{constrain:A}=l.current.options,D=p(),F=A&&D.w>0&&D.h>0?A(_,D):_;return l.current.camera=F,i(F),F},[p]),b=u.useCallback(_=>{x(typeof _=="function"?_(l.current.camera):_)},[x]),h=u.useCallback((_,A,D)=>{const F=l.current.camera,{minZoom:Y=.1,maxZoom:H=50}=l.current.options,V=typeof Y=="function"?Y(F):Y,W=Math.max(Math.min(V,F.zoom),Math.min(Math.max(H,F.zoom),F.zoom*_));if(W===F.zoom)return!1;const{w:G,h:q}=p();if(r==="centre")x({...F,zoom:W});else{const C=(A-G/2)/F.zoom+F.panX,B=(D-q/2)/F.zoom+F.panY;x({zoom:W,panX:C-(A-G/2)/W,panY:B-(D-q/2)/W})}return l.current.options.onManualMove?.("zoom"),!0},[x,p,r]);nl(m,u.useMemo(()=>a?h:null,[a,h]));const c=u.useCallback(()=>{l.current.options.onManualMove?.("reset"),x(l.current.home)},[x]),v=u.useCallback(_=>{const{w:A,h:D}=p();h(_,A/2,D/2)},[p,h]),[$,k]=u.useState(null),y=u.useRef(new Map),j=u.useRef(null),E=u.useRef(null),f=u.useRef(null),M=u.useRef(!1),[T,w]=u.useState(!1),R=u.useCallback(_=>{if(l.current.options.enabled!==!1&&!(_.pointerType==="mouse"&&_.button!==0)){if(y.current.set(_.pointerId,{x:_.clientX,y:_.clientY}),y.current.size===2){const[A,D]=[...y.current.values()];j.current=null,E.current=Math.hypot(A.x-D.x,A.y-D.y);return}M.current=!1,f.current={x:_.clientX,y:_.clientY},j.current={x:_.clientX,y:_.clientY},E.current=null}},[]),I=u.useCallback(_=>{if(!y.current.has(_.pointerId))return;if(_.pointerType==="mouse"&&_.buttons===0){y.current.delete(_.pointerId),y.current.size===0&&(j.current=null,f.current=null,E.current=null,w(!1));return}if(y.current.set(_.pointerId,{x:_.clientX,y:_.clientY}),y.current.size>=2){const[V,W]=[...y.current.values()],G=Math.hypot(V.x-W.x,V.y-W.y),q=E.current;if(E.current=G,q===null||q===0)return;const C=m.current?.getBoundingClientRect();M.current=!0,h(G/q,(V.x+W.x)/2-(C?.left??0),(V.y+W.y)/2-(C?.top??0));return}const A=f.current,D=j.current;if(!A||!D||!M.current&&Math.hypot(_.clientX-A.x,_.clientY-A.y)<o)return;M.current||(M.current=!0,w(!0),_.currentTarget.setPointerCapture?.(_.pointerId));const F=_.clientX-D.x,Y=_.clientY-D.y;j.current={x:_.clientX,y:_.clientY};const H=l.current.camera;l.current.options.onManualMove?.("pan"),x({...H,panX:H.panX-F/H.zoom,panY:H.panY-Y/H.zoom})},[x,o,h]),z=u.useCallback(_=>{if(y.current.delete(_.pointerId),_.currentTarget.releasePointerCapture?.(_.pointerId),y.current.size===1){const[A]=[...y.current.values()];j.current={...A},f.current={...A},E.current=null;return}y.current.size===0&&(j.current=null,f.current=null,E.current=null,w(!1))},[]),U=u.useCallback(_=>{if(l.current.options.enabled===!1||_.target!==_.currentTarget||_.ctrlKey||_.metaKey||_.altKey)return;const A=l.current.camera,{w:D,h:F}=p(),Y=(H,V)=>{const W=(H==="panX"?D:F)/A.zoom;l.current.options.onManualMove?.("pan"),x({...A,[H]:A[H]+V*W*al})};switch(_.key){case"ArrowLeft":Y("panX",-1);break;case"ArrowRight":Y("panX",1);break;case"ArrowUp":Y("panY",-1);break;case"ArrowDown":Y("panY",1);break;case"+":case"=":v(Jt);break;case"-":case"_":v(1/Jt);break;case"0":c();break;default:return}_.preventDefault()},[x,c,p,v]);return{camera:s,setCamera:b,reset:c,zoomBy:v,viewportProps:{ref:m,tabIndex:0,role:"group",onPointerDown:R,onPointerMove:I,onPointerUp:z,onPointerCancel:z,onFocus:_=>{_.target===_.currentTarget&&_.currentTarget.matches(":focus-visible")&&k(rl)},onBlur:()=>k(null),onKeyDown:U,style:{touchAction:"none",cursor:T?"grabbing":"grab"}},didPan:()=>M.current,isDragging:T,hint:$}}const Zt="(prefers-reduced-motion: reduce)";function Tc(){const[e,t]=u.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia(Zt).matches);return u.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const r=window.matchMedia(Zt),o=()=>t(r.matches);return o(),r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[]),e}const Bn=u.createContext(null);function Cc({widget:e,scope:t,children:r}){const o=u.useMemo(()=>({widget:e,scope:t}),[e,t]);return n.jsx(Bn.Provider,{value:o,children:r})}function Ac(e){const t=u.useContext(Bn);if(!(!t||t.widget!==e))return t.scope}function Lc(e){if(e.length===0)return[];const t=[[e[0]]];for(let r=1;r<e.length;r++)il(e[r-1],e[r])?t.push([e[r]]):t[t.length-1].push(e[r]);return t}function Dc(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];let s=a[0],i=a[0];for(let l=1;l<e.length;l++){const d=a[l-1],m=d+Un(e[l].x-d,t);a.push(m),m<s&&(s=m),m>i&&(i=m)}return sl(s,i,r,o,t).map(l=>e.map((d,m)=>({...d,x:a[m]+l})))}function Nc(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];for(let i=1;i<e.length;i++){const l=a[i-1];a.push(l+Un(e[i].x-l,t))}const s=new Map;for(let i=0;i<e.length;i++){const l=[a[Math.max(0,i-1)],a[i],a[Math.min(e.length-1,i+1)]],d=Math.min(...l),m=Math.max(...l);if(!Number.isFinite(d)||!Number.isFinite(m))continue;const p=Math.ceil((r-m)/t),x=Math.floor((o-d)/t);for(let b=p;b<=x;b++){let h=s.get(b);h||(h={runs:[],last:-2},s.set(b,h));const c={...e[i],x:a[i]+b*t+0};h.last===i-1&&h.runs.length>0?h.runs[h.runs.length-1].push(c):h.runs.push([c]),h.last=i}}return[...s.keys()].sort((i,l)=>i-l).flatMap(i=>s.get(i)?.runs??[])}function sl(e,t,r,o,a){if(!(a>0)||!Number.isFinite(e)||!Number.isFinite(t))return[];const s=Math.ceil((r-t)/a),i=Math.floor((o-e)/a),l=[];for(let d=s;d<=i;d++)l.push(d*a+0);return l}function Un(e,t){const r=t/2;return((e+r)%t+t)%t-r}function il(e,t){const r=Qt(e),o=Qt(t),a=cl(r,o);if(a===0)return!1;const s=en(ll(r,o));if(s===null||Math.asin(Math.min(1,Math.abs(s[2])))>=a)return!1;const l=[0,0,e.lat+t.lat>=0?1:-1],d=en(dl(l,s));if(d===null)return!1;const m=be(r,o);return be(r,d)>m&&be(o,d)>m}function Qt({lat:e,lon:t}){const r=e*Math.PI/180,o=t*Math.PI/180,a=Math.cos(r);return[a*Math.cos(o),a*Math.sin(o),Math.sin(r)]}function be(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function ll(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function cl(e,t){return Math.acos(Math.max(-1,Math.min(1,be(e,t))))}function dl(e,t){const r=be(e,t);return[e[0]-r*t[0],e[1]-r*t[1],e[2]-r*t[2]]}function en(e){const t=Math.hypot(e[0],e[1],e[2]);return t<1e-12?null:[e[0]/t,e[1]/t,e[2]/t]}export{Wo as $,Rl as A,Tl as B,Al as C,Hl as D,Xl as E,to as F,ql as G,Jl as H,ra as I,wo as J,uc as K,ec as L,lc as M,Zl as N,vs as O,tc as P,Dl as Q,fc as R,Yo as S,Go as T,hc as U,kn as V,wc as W,Mn as X,Fo as Y,pc as Z,dc as _,zo as a,Uo as a0,mc as a1,vc as a2,gc as a3,xc as a4,Po as a5,bc as a6,Tn as a7,kc as a8,Pl as a9,Ac as aA,cc as aB,tl as aC,Dc as aD,Nc as aE,mi as aa,xi as ab,$c as ac,Mc as ad,_c as ae,oc as af,Ec as ag,Ho as ah,Rc as ai,Ds as aj,Sc as ak,Cc as al,Ll as am,na as an,xa as ao,Vt as ap,Ba as aq,Kl as ar,yc as as,sl as at,jc as au,Lc as av,Ic as aw,Tc as ax,zl as ay,nl as az,Bo as b,Sl as c,Il as d,ic as e,Cl as f,pn as g,Nl as h,Fl as i,Ol as j,Bl as k,Ul as l,Wl as m,Gl as n,Yl as o,Vl as p,sc as q,Ql as r,te as s,ac as t,Oo as u,rc as v,nc as w,ss as x,us as y,$n as z};
