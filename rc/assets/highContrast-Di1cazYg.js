import{w as q,T as Q}from"./contributionsRead-2u5ILcgG.js";import{j as t}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{aj as Z,e as N,ab as J,C as ee,bb as D,M as te,I as re,ag as ae,bc as oe,a4 as v}from"./Modal-isEOH7ka.js";import{r as n}from"./ext-react-C0MU9AHG.js";import r,{css as S}from"./ext-styled-components-DeiMR9EC.js";import{e5 as ne,h1 as $}from"./provider-arc-N_zEKoeU.js";import"./ksp-enum-names-L2frfAZo.js";import"./logger-2_QM1wvD.js";import"./use-command-u_qDgQ3n.js";import"./use-transmissions-DPahGn6z.js";import"./provider-patches-CH5lL6CJ.js";import"./websocket-transport-Cu6ObPNM.js";import"./processorPerfBudget-BJvvb4Gm.js";import"./index-BlktaoCv.js";import{r as _}from"./ext-react-dom-DVisZhm3.js";function ie(e){if(e===void 0||e===""||e==="raw")return"";try{return q({magnitude:0,unit:e},{format:e}).symbol}catch{return""}}function Pt(e,a){if(!e)return;const o=ie(a);return o?`${e} (${o})`:e}function H({children:e,actions:a}){return t.jsxs(le,{children:[t.jsx(Z,{justify:"start",align:"baseline",wrap:!0,style:se,children:e}),a?t.jsx(ce,{children:a}):null]})}const se={flex:"1 1 auto",minWidth:0,whiteSpace:"normal"},le=r.div`
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  gap: var(--gap-related);
  min-width: 0;
`,ce=r.div`
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: var(--gap-related);
  margin-left: auto;
`,W=n.createContext(null);function X(){return n.useContext(W)}function At({children:e}){const[a,o]=n.useState(null);return t.jsxs(W.Provider,{value:a,children:[e,t.jsx(G,{ref:o})]})}function Nt({children:e}){const a=X();return a?_.createPortal(e,a):t.jsx(G,{children:e})}const G=r.div`
  position: fixed;
  /* Off the spacing ladder: these are arithmetic on the FAB geometry (88 = 24 + 48 + 16, 112 = 88 + 24) and move only with it. */
  right: calc(88px + env(safe-area-inset-right, 0px));
  bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  /* Below the modal layer: an interactive pill above a dialog would sit outside its focus trap. */
  z-index: 90;
  display: flex;
  flex-direction: row-reverse;
  /* Banners that do not fit on one line start another line above it, so none is pushed off the left edge. */
  flex-wrap: wrap-reverse;
  align-content: flex-end;
  align-items: flex-end;
  gap: var(--gap-related);
  min-height: 48px;
  max-width: calc(100% - 112px - env(safe-area-inset-right, 0px));
  pointer-events: none;

  /* The strip passes clicks through; each banner is at least the strip's height, grows with its own wrapped text, and does not shrink. */
  > * {
    pointer-events: auto;
    flex-shrink: 0;
    max-width: 100%;
    min-height: 48px;
    display: inline-flex;
    align-items: center;
  }

  /* On a phone the strip beside the FAB is too short for even one pill, so the banners stack in a column above it, newest nearest the FAB, and long text wraps. */
  @media (max-width: 640px) {
    right: calc(16px + env(safe-area-inset-right, 0px));
    bottom: calc(88px + env(safe-area-inset-bottom, 0px));
    flex-direction: column-reverse;
    flex-wrap: nowrap;
    align-items: flex-end;
    height: auto;
    max-width: calc(100% - 32px - env(safe-area-inset-right, 0px));
    max-height: 40vh;
    overflow: visible;

    && > * {
      height: auto;
      max-width: 100%;
      white-space: normal;
    }

    /* The open cluster fills this corner on a phone, so the banners wait until it closes. */
    :root[data-fab-cluster="open"] & {
      visibility: hidden;
    }
  }

  scrollbar-width: thin;
  scrollbar-color: transparent transparent;
  &:hover {
    scrollbar-color: var(--color-border-strong) transparent;
  }
`;function T({accent:e,anchor:a="inline",top:o=12,zIndex:i=999,glow:c,pulse:f=!1,role:h="status",ariaLive:m,onClick:u,interactive:x=!1,actions:l,children:d}){const p=l===void 0?d:t.jsx(H,{actions:l,children:d}),s=m??(h==="alert"?"assertive":"polite"),y=X();if(a==="top"||a==="stack"&&!y)return t.jsxs(de,{$accent:e,$top:o,$zIndex:i,$glow:c,$interactive:x,role:h,"aria-live":s,children:[t.jsx(P,{$accent:e,$pulse:f}),p]});const k=t.jsxs(pe,{as:u?"button":"div",type:u?"button":void 0,$accent:e,$glow:c,$clickable:!!u,$interactive:x,role:h,"aria-live":s,onClick:u,children:[t.jsx(P,{$accent:e,$pulse:f}),p]});return a==="stack"&&y?_.createPortal(k,y):k}const de=r.div`
  position: fixed;
  top: ${e=>e.$top}px;
  left: 50%;
  transform: translateX(-50%);
  /* Without these a pill at left: 50% can grow to half the viewport only, so on a phone its text wraps into a tall narrow capsule. */
  width: max-content;
  max-width: calc(100vw - 24px);
  z-index: ${e=>e.$zIndex};
  display: inline-flex;
  align-items: center;
  /* --inset-pill, not --inset-control: this pill is never pressable, so it must not follow the touch-target token. */
  gap: var(--gap-pill);
  padding: var(--inset-pill);
  background: color-mix(in srgb, var(--color-scrim) 82%, transparent);
  border: var(--border-width-hairline) solid ${e=>e.$accent};
  border-radius: var(--radius-banner);
  color: ${e=>e.$accent};
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.12em * var(--tracking-scale));
  pointer-events: ${e=>e.$interactive?"auto":"none"};
  ${e=>e.$glow?S`box-shadow: ${e.$glow};`:""}
`,pe=r.div`
  display: inline-flex;
  align-items: center;
  /* Pressable when given onClick, and a tier above --inset-control so a dismissable banner is a bigger target. */
  gap: var(--gap-pill);
  padding: var(--inset-control-prominent);
  background: color-mix(in srgb, var(--color-scrim) 88%, transparent);
  border: var(--border-width-hairline) solid ${e=>e.$accent};
  border-radius: var(--radius-banner);
  color: ${e=>e.$accent};
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  font-family: inherit;
  max-width: 100%;
  cursor: ${e=>e.$clickable?"pointer":"default"};
  pointer-events: ${e=>e.$clickable||e.$interactive?"auto":"none"};
  animation: bannerSlideIn var(--duration-entrance) var(--ease-entrance) forwards;
  transform-origin: right center;
  will-change: transform, opacity;
  ${e=>e.$glow?S`box-shadow: ${e.$glow};`:""}

  &:focus-visible {
    outline: 2px solid ${e=>e.$accent};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  @keyframes bannerSlideIn {
    from {
      opacity: 0;
      transform: translateX(40px) scaleX(0.6);
    }
    60% {
      opacity: 1;
    }
    to {
      opacity: 1;
      transform: translateX(0) scaleX(1);
    }
  }
`,P=r.span`
  width: 8px;
  height: 8px;
  border-radius: var(--radius-circle);
  background: ${e=>e.$accent};
  flex-shrink: 0;

  ${e=>e.$pulse&&S`
      @media (prefers-reduced-motion: no-preference) {
        animation: status-pill-pulse 1.2s var(--ease-emphasis) infinite;
      }
      @keyframes status-pill-pulse {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.35;
        }
      }
    `}
`,fe=2e3,ue={copied:e=>`Copied ${e}`,failed:()=>"Could not copy, select the text instead"};function Dt({command:e,label:a}){const[o,i]=n.useState("idle"),c=n.useRef(void 0);n.useEffect(()=>()=>clearTimeout(c.current),[]);async function f(){let h="copied";try{await navigator.clipboard.writeText(e)}catch{h="failed"}i(h),clearTimeout(c.current),c.current=setTimeout(()=>i("idle"),fe)}return t.jsxs(he,{children:[t.jsx(xe,{role:"group","aria-label":a,tabIndex:0,children:t.jsx(ge,{children:e})}),t.jsx(N,{variant:"ghost",type:"button",onClick:()=>void f(),"aria-label":`Copy ${a}`,children:o==="copied"?"Copied":"Copy"}),t.jsx(J,{visuallyHidden:!0,children:ue[o]?.(a)})]})}const he=r.div`
  display: flex;
  align-items: flex-start;
  gap: var(--gap-related);
  padding: var(--inset-surface);
  background: var(--color-surface-sunken);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`,xe=r.div`
  flex: 1;
  min-width: 0;
  overflow-x: auto;

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,ge=r.code`
  display: block;
  width: max-content;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  line-height: var(--line-height-prose);
  color: var(--color-text-primary);
  white-space: pre;
  user-select: all;
`;function me(e,a){if(!a)return!0;const o=a.toLowerCase();return(e.label??e.key).toLowerCase().includes(o)||e.key.toLowerCase().includes(o)}function _t({keys:e,value:a,onChange:o,placeholder:i="Search...",emptyHint:c="No matches"}){const[f,h]=n.useState(""),m=n.useMemo(()=>e.filter(l=>me(l,f)),[e,f]),u=n.useMemo(()=>{const l=new Map;for(const d of m){const p=d.group??"Other";let s=l.get(p);s||(s=[],l.set(p,s)),s.push(d)}return[...l.entries()].sort(([d],[p])=>d.localeCompare(p))},[m]),x=l=>{const d=new Set(a);d.has(l)?d.delete(l):d.add(l),o(d)};return t.jsxs(ve,{children:[t.jsx(be,{type:"text",value:f,placeholder:i,onChange:l=>h(l.target.value)}),t.jsx(we,{children:u.length===0?t.jsx(Se,{children:c}):u.map(([l,d])=>t.jsxs(ye,{children:[t.jsx(ke,{children:l}),d.map(p=>{const s=a.has(p.key),y=`dkmp-${p.key}`;return t.jsxs(je,{$checked:s,children:[t.jsx($e,{id:y,type:"checkbox",checked:s,onChange:()=>x(p.key)}),t.jsxs(ze,{htmlFor:y,children:[t.jsx(Ce,{$checked:s,children:s&&t.jsx(ee,{size:11,strokeWidth:3})}),t.jsx(Ee,{children:p.label??p.key}),p.unit&&t.jsx(Fe,{children:p.unit})]})]},p.key)})]},l))})]})}const ve=r.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
`,be=r.input`
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  color: var(--color-text-primary);
  font-size: var(--font-size-value);
  padding: var(--inset-control);
  width: 100%;

  &:focus {
    border-color: var(--color-text-faint);
    outline: none;
  }

  &:focus-visible {
    outline: 2px solid var(--color-accent-fg);
    outline-offset: 2px;
  }

  &::placeholder {
    color: var(--color-text-faint);
  }
`,we=r.div`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  max-height: 260px;
  overflow-y: auto;
`,ye=r.div``,ke=r.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  padding: var(--inset-menu-group-label);
  position: sticky;
  top: 0;
  background: var(--color-surface-panel);
`,je=r.div`
  background: ${({$checked:e})=>e?"var(--color-go-muted)":"transparent"};

  &:hover {
    background: var(--color-surface-raised);
  }
`,$e=r.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
  pointer-events: none;
`,ze=r.label`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  padding: var(--inset-surface);
  cursor: pointer;
  user-select: none;
`,Ce=r.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border: var(--border-width-hairline) solid ${({$checked:e})=>e?"var(--color-go-status)":"var(--color-text-faint)"};
  background: ${({$checked:e})=>e?"var(--color-go-status)":"var(--color-surface-raised)"};
  color: var(--color-go-on-status);
  font-size: var(--font-size-compact);
  line-height: var(--line-height-flush);
  border-radius: var(--radius-regular);
  flex: 0 0 auto;
`,Ee=r.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
  flex: 1;
`,Fe=r.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  /* Margin rather than gap: the parent is not a flex box. */
  margin-left: var(--gap-trailing-mark);
`,Se=r.div`
  padding: var(--inset-empty-menu);
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  text-align: center;
`;function Ht({show:e,message:a,hint:o,children:i}){return e?t.jsxs(Ie,{children:[t.jsx(Le,{...Be,children:i}),t.jsxs(Te,{role:"status","aria-live":"polite",children:[t.jsx(Re,{children:a}),o&&t.jsx(Me,{children:o})]})]}):t.jsx(t.Fragment,{children:i})}const Be={inert:""},Ie=r.div`
  position: relative;
  width: 100%;
  /* Grows in a flex-column parent without height: 100%, which would push siblings out. */
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
  flex-direction: column;
`,Le=r.div`
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  opacity: 0.35;
  pointer-events: none;
  filter: saturate(0.5);
  transition: opacity var(--duration-slow) var(--ease-standard);
`,Te=r.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  /* Shares --inset-pill with BannerPill: a message you read, not a control you press. */
  padding: var(--inset-pill);
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  align-items: center;
  text-align: center;
  max-width: 80%;
  pointer-events: auto;
  /* Above the dimmed children, below modals. */
  z-index: 1;
`,Re=r.span`
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-primary);
`,Me=r.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-faint);
  letter-spacing: calc(0.04em * var(--tracking-scale));
`,E=84,F=60,Oe=48,Pe=72,Ae=232;function Ne(e){return Math.max(1,Math.floor((e-E-Oe-Pe)/F)+1)}function De(e,a){const i=[...new Set(a)].sort((c,f)=>c-f).indexOf(e);return i<0?e:E+i*F}function _e(e,a){const o=Math.max(0,Math.round((e-E)/F)),i=Ne(a),c=Math.floor(o/i);return c===0?{bottom:e,offset:0}:{bottom:E+(o-c*i)*F,offset:c*Ae}}function He(e){return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)}const We=()=>window.innerHeight,Xe=()=>Number.POSITIVE_INFINITY,V=n.createContext(null),Ge=400,K="(pointer: coarse)";function Ve(e){if(typeof window.matchMedia!="function")return()=>{};const a=window.matchMedia(K);return a.addEventListener("change",e),()=>a.removeEventListener("change",e)}function Ke(){return typeof window.matchMedia=="function"&&window.matchMedia(K).matches}function Wt({children:e}){const[a,o]=n.useState(!1),i=n.useSyncExternalStore(Ve,Ke,()=>!1),c=n.useSyncExternalStore(He,We,Xe),[f,h]=n.useState([]),m=n.useCallback(g=>(h(w=>[...w,g]),()=>h(w=>{const j=w.indexOf(g);return j<0?w:[...w.slice(0,j),...w.slice(j+1)]})),[]),u=n.useCallback(g=>_e(De(g,f),c),[c,f]),[x,l]=n.useState(!1),d=x||a&&!i;n.useEffect(()=>{const g=document.documentElement;return d&&g.setAttribute("data-fab-cluster","open"),()=>g.removeAttribute("data-fab-cluster")},[d]);const p=n.useId(),s=n.useRef(null),y=n.useRef(null),k=n.useRef(null),b=n.useCallback(()=>{k.current!==null&&(window.clearTimeout(k.current),k.current=null)},[]),z=n.useCallback(()=>{b(),i||o(!0)},[b,i]),B=n.useRef(!1);n.useEffect(()=>{const g=()=>{B.current=!0},w=()=>{B.current=!1};return document.addEventListener("pointerdown",g,!0),document.addEventListener("keydown",w,!0),()=>{document.removeEventListener("pointerdown",g,!0),document.removeEventListener("keydown",w,!0)}},[]);const R=n.useCallback(()=>{B.current||z()},[z]),I=n.useCallback(()=>{b(),k.current=window.setTimeout(()=>{k.current=null,o(!1)},Ge)},[b]),M=n.useCallback(()=>{b(),l(g=>!g)},[b]);n.useEffect(()=>()=>b(),[b]);const O=n.useCallback(()=>{b(),l(!1),o(!1)},[b]);n.useEffect(()=>{if(!x&&!a)return;const g=()=>{b(),l(!1),o(!1)},w=L=>{L.key==="Escape"&&(g(),y.current?.focus())},j=L=>{s.current?.contains(L.target)||g()};return document.addEventListener("keydown",w,!0),document.addEventListener("pointerdown",j,!0),()=>{document.removeEventListener("keydown",w,!0),document.removeEventListener("pointerdown",j,!0)}},[x,a,b]);const Y=n.useMemo(()=>({active:d,expanded:x,toggle:M,close:O,regionId:p,toggleRef:y,place:u,register:m,onMouseEnter:z,onMouseLeave:I,onFocus:R,onBlur:I}),[d,x,M,O,p,u,m,z,R,I]);return t.jsx(V.Provider,{value:Y,children:t.jsx("div",{id:p,ref:s,children:e})})}function U(){return n.useContext(V)}function Xt({bottom:e,children:a,onClick:o,onMouseEnter:i,onMouseLeave:c,onFocus:f,onBlur:h,...m}){const u=U(),x=u?.register;n.useEffect(()=>x?.(e),[x,e]);const l=u?.active??!0,d=u?.place(e)??{bottom:e,offset:0},p=m["aria-label"]??m.title;return t.jsxs(C,{type:"button",$visible:l,$bottom:d.bottom,$offset:d.offset,tabIndex:l?0:-1,onMouseEnter:s=>{i?.(s),u?.onMouseEnter()},onMouseLeave:s=>{c?.(s),u?.onMouseLeave()},onFocus:s=>{f?.(s),u?.onFocus()},onBlur:s=>{h?.(s),u?.onBlur()},onClick:s=>{o?.(s),u?.close()},...m,children:[p?t.jsx(Ue,{$visible:l,"aria-hidden":"true",children:p}):null,t.jsx(Ye,{$visible:l,children:a})]})}const C=r.button`
  position: fixed;
  bottom: calc(${({$bottom:e})=>e}px + env(safe-area-inset-bottom, 0px));
  /* Off the spacing ladder: the FAB geometry chain in FabPrompt and BannerStack is arithmetic on this 24px. */
  right: calc(24px + ${({$offset:e})=>e}px + env(safe-area-inset-right, 0px));
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-pill);
  z-index: var(--z-fab);
  pointer-events: ${({$visible:e})=>e?"auto":"none"};
  background: none;
  border: none;
  /* The glyph draws the focus ring; the row's own box would show it around a hidden FAB, away from any control. */
  outline: none;
  padding: 0;
  margin: 0;
  font: inherit;
  cursor: pointer;
`,Ue=r.span`
  white-space: nowrap;
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-floating);
  padding: var(--inset-surface);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  line-height: var(--line-height-tight);
  box-shadow: var(--shadow-fab);
  opacity: ${({$visible:e})=>e?1:0};
  transform: translateY(${({$visible:e})=>e?"0":"16px"});
  /* Off the duration scale: tuned against the 16px travel and FabCluster's 400ms leave delay. */
  transition:
    transform 0.18s var(--ease-standard),
    opacity 0.18s var(--ease-standard);
`,Ye=r.span`
  width: 40px;
  height: 40px;
  border-radius: var(--radius-circle);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-info-text);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: var(--shadow-fab);
  flex: none;
  opacity: ${({$visible:e})=>e?1:0};
  transform: translateY(${({$visible:e})=>e?"0":"16px"});

  /* The glyph is the whole control, so it takes the standalone size; the CSS width and height beat the icon's own attributes. */
  & > svg {
    width: var(--icon-size-standalone);
    height: var(--icon-size-standalone);
  }

  /* The same 0.18s as FabLabel. */
  transition:
    background var(--duration-base) var(--ease-standard),
    transform 0.18s var(--ease-standard),
    opacity 0.18s var(--ease-standard),
    border-color var(--duration-base) var(--ease-standard);

  @media (hover: hover) {
    ${C}:hover & {
      background: var(--color-border-subtle);
      border-color: var(--color-info-mark);
      transform: scale(1.05);
    }
  }

  ${C}:active & {
    transform: scale(0.97);
  }

  ${C}:focus-visible & {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }

  @media (pointer: coarse) {
    width: 48px;
    height: 48px;
  }
`;function Gt(){const e=U();return e?t.jsxs(t.Fragment,{children:[t.jsx("style",{"data-fab-tokens":!0,children:qe}),t.jsx(D,{text:"Menu",children:t.jsx(Qe,{type:"button",ref:e.toggleRef,"aria-label":"Menu","aria-expanded":e.expanded,"aria-controls":e.regionId,onClick:e.toggle,onMouseEnter:e.onMouseEnter,onMouseLeave:e.onMouseLeave,onFocus:e.onFocus,onBlur:e.onBlur,children:t.jsx(te,{size:22})})})]}):null}const qe=`
  @property --fab-size {
    syntax: "<length>";
    inherits: true;
    initial-value: 48px;
  }

  @property --fab-edge {
    syntax: "<length>";
    inherits: true;
    initial-value: 24px;
  }
`,Qe=r.button`
  position: fixed;
  pointer-events: auto;
  /* BannerStack's 88px, FabPrompt's 72px and Fab's own right: 24px are still
     literal arithmetic on this size and edge, and the dashboard screens reserve
     room beneath their tiles from the same two tokens. */
  bottom: calc(var(--fab-edge) + env(safe-area-inset-bottom, 0px));
  right: calc(var(--fab-edge) + env(safe-area-inset-right, 0px));
  width: var(--fab-size);
  height: var(--fab-size);
  border-radius: var(--radius-circle);
  background: var(--color-accent-fg);
  border: none;
  color: var(--color-text-inverse);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px color-mix(in srgb, var(--color-diagram-power) 30%, transparent);
  z-index: var(--z-fab);
  transition:
    background var(--duration-base) var(--ease-standard),
    transform var(--duration-fast) var(--ease-standard);

  &:hover {
    background: var(--color-accent-bg);
    transform: scale(1.05);
  }
  &:active {
    transform: scale(0.97);
  }
  &:focus-visible {
    outline: 2px solid var(--color-accent-fg);
    outline-offset: 2px;
  }
`;function Vt({bottom:e,label:a,onAccept:o,onDismiss:i,autoDismissMs:c=15e3,acceptLabel:f}){return n.useEffect(()=>{if(c<=0)return;const h=window.setTimeout(i,c);return()=>window.clearTimeout(h)},[c,i]),t.jsxs(Ze,{$bottom:e,role:"status","aria-live":"polite",children:[t.jsx(Je,{type:"button",onClick:o,"aria-label":f??a,children:a}),t.jsx(D,{text:"Dismiss",children:t.jsx(re,{type:"button",onClick:i,"aria-label":"Dismiss",children:"×"})})]})}const Ze=r.div`
  ${({$bottom:e})=>e!==void 0?S`
          position: fixed;
          pointer-events: auto;
          bottom: calc(${e}px + env(safe-area-inset-bottom, 0px));
          /* 72 = 24 (the Fab inset) + 40 (its width) + 8, part of the FAB geometry chain. */
          right: calc(72px + env(safe-area-inset-right, 0px));
          z-index: var(--z-fab);
        `:""}
  /* In a BannerStack it stands as tall as the banners beside it; this rule is injected after the stack's own, so it must say 48px itself. */
  min-height: ${({$bottom:e})=>e===void 0?"48px":"40px"};
  display: inline-flex;
  align-items: stretch;
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-info-mark);
  /* --radius-pill holds at both the 40px height and the coarse-pointer 48px. */
  border-radius: var(--radius-pill);
  box-shadow: var(--shadow-fab);
  overflow: hidden;
  font-family: inherit;
  /* Not the entrance recipe: that pairing is tuned to the 40px banner slide. */
  animation: fabPromptIn var(--duration-slow) var(--ease-standard) both;

  @keyframes fabPromptIn {
    from {
      opacity: 0;
      transform: translateX(8px);
    }
    to {
      opacity: 1;
      transform: translateX(0);
    }
  }

  @media (pointer: coarse) {
    min-height: 48px;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`,Je=r.button`
  appearance: none;
  border: 0;
  background: transparent;
  color: var(--color-info-text);
  font-family: inherit;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.04em * var(--tracking-scale));
  padding: var(--inset-prompt-button);
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  text-align: start;

  &:hover {
    background: var(--color-border-subtle);
  }

  &:focus-visible {
    outline: 2px solid var(--color-info-mark);
    outline-offset: -2px;
  }
`,Kt=n.forwardRef(function({id:a,label:o="Choose file",accept:i,multiple:c,fileName:f,emptyText:h="No file chosen",disabled:m,onChange:u},x){const l=n.useId(),d=a??l,p=n.useRef(null);return t.jsxs(et,{children:[t.jsx(rt,{id:d,ref:s=>{if(p.current=s,typeof x=="function"){x(s);return}x&&(x.current=s)},type:"file",accept:i,multiple:c,disabled:m,onChange:u}),t.jsx(tt,{htmlFor:d,$disabled:!!m,children:o}),t.jsx(at,{"aria-live":"polite",$hasFile:!!f,children:f??h})]})}),et=r.div`
  display: flex;
  align-items: center;
  gap: var(--gap-attachment);
  flex-wrap: wrap;
`,tt=r.label`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  color: var(--color-text-primary);
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.04em * var(--tracking-scale));
  padding: var(--inset-control);
  cursor: ${({$disabled:e})=>e?"not-allowed":"pointer"};
  opacity: ${({$disabled:e})=>e?.5:1};
  user-select: none;

  &:hover {
    border-color: ${({$disabled:e})=>e?"var(--color-border-strong)":"var(--color-accent-fg)"};
  }

  /* The hidden input owns focus; mirror its focus ring onto the button label. */
  input:focus-visible + & {
    outline: 2px solid var(--color-accent-fg);
    outline-offset: 2px;
  }

  @media (pointer: coarse) {
    min-height: 44px;
    /* Wider than --inset-control on both axes, the same as the ui-kit Button. */
    padding: var(--inset-file-button-touch);
  }
`,rt=r.input`
  /* Visually hidden but still keyboard-focusable. */
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,at=r.span`
  font-size: var(--font-size-compact);
  color: ${({$hasFile:e})=>e?"var(--color-text-primary)":"var(--color-text-faint)"};
  word-break: break-all;
`,Ut=r.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`;function Yt({state:e,elapsed:a,expectedIn:o}){if(e==="connected")return null;if(e==="awaiting")return t.jsx(T,{accent:"var(--color-text-muted)",children:t.jsx(A,{children:t.jsx(ae,{expectedIn:o})})});const i=e==="lost"?"SIGNAL LOSS":"PARTIAL CONTROL";return t.jsxs(T,{accent:ot[e],glow:"0 0 12px color-mix(in srgb, var(--color-diagram-danger) 35%, transparent)",pulse:!0,children:[t.jsx(A,{children:i}),t.jsxs(nt,{children:["T+",t.jsx(oe,{value:a})]})]})}const ot={lost:"var(--color-nogo-mark)",partial:"var(--color-warn-mark)"},A=r.span`
  font-weight: var(--font-weight-semibold);
`,nt=r.span`
  color: var(--color-text-primary);
  letter-spacing: calc(0.06em * var(--tracking-scale));
`;function qt({entries:e}){if(e.length===0)return null;const a=e.filter(o=>o.onRetry);return t.jsxs(st,{role:"status","aria-live":"polite",children:[t.jsx(lt,{}),t.jsxs(H,{actions:a.length>0?a.map(o=>t.jsx(N,{size:"sm",onClick:o.onRetry,"aria-label":`Retry ${o.name} now`,children:"Retry now"},o.id)):void 0,children:[t.jsx(ct,{children:"SOURCE OFFLINE"}),t.jsx(dt,{children:e.map(o=>t.jsxs(pt,{children:[t.jsx(ft,{children:o.name}),t.jsx(ut,{children:o.status}),t.jsx(ht,{children:it(o.elapsedMs)})]},o.id))})]})]})}function it(e){return Q(ne("irl:s",e/1e3))}const st=r.div`
  display: flex;
  align-items: center;
  gap: var(--gap-section);
  padding: var(--inset-alert-band);
  background: color-mix(in srgb, var(--color-alarm-offline) 92%, transparent);
  border: var(--border-width-hairline) solid var(--color-nogo-mark);
  border-radius: var(--radius-banner);
  color: var(--color-nogo-text);
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  max-width: 100%;
  animation: bannerSlideIn var(--duration-entrance) var(--ease-entrance) forwards;
  transform-origin: right center;

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }

  @keyframes bannerSlideIn {
    from {
      opacity: 0;
      transform: translateX(40px) scaleX(0.6);
    }
    60% {
      opacity: 1;
    }
    to {
      opacity: 1;
      transform: translateX(0) scaleX(1);
    }
  }
`,lt=r.span`
  width: 8px;
  height: 8px;
  border-radius: var(--radius-circle);
  background: var(--color-nogo-mark);
  flex-shrink: 0;
  /* Known fault: this animation sits outside the reduced-motion guard that holds its keyframes. */
  animation: pulse 1.4s ease-in-out infinite;

  @media (prefers-reduced-motion: no-preference) {
    @keyframes pulse {
      0%,
      100% {
        opacity: 1;
      }
      50% {
        opacity: 0.4;
      }
    }
  }
`,ct=r.span`
  text-transform: uppercase;
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.14em * var(--tracking-scale));
`,dt=r.div`
  display: flex;
  gap: var(--gap-related);
  flex-wrap: wrap;
`,pt=r.div`
  display: flex;
  gap: var(--gap-related);
  align-items: baseline;
`,ft=r.span`
  color: var(--color-text-primary);
  font-weight: var(--font-weight-semibold);
`,ut=r.span`
  color: var(--color-nogo-text);
  text-transform: uppercase;
  font-size: var(--font-size-caption);
`,ht=r.span`
  color: var(--color-text-faint);
  font-variant-numeric: tabular-nums;
`,Qt=r.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: env(safe-area-inset-top, 0px) env(safe-area-inset-right, 0px)
    env(safe-area-inset-bottom, 0px) env(safe-area-inset-left, 0px);
  background: var(--color-surface-app);

  /* On a small phone the box hugs the viewport edges instead of floating as a centred card. */
  @media (max-width: 480px) {
    align-items: stretch;
    padding: calc(16px + env(safe-area-inset-top, 0px))
      calc(12px + env(safe-area-inset-right, 0px))
      calc(16px + env(safe-area-inset-bottom, 0px))
      calc(12px + env(safe-area-inset-left, 0px));
  }
`,Zt=r.div`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: 8px;
  padding: 40px 48px;
  max-width: 420px;
  width: 100%;
  color: var(--color-text-primary);

  h1 {
    margin: 0 0 8px;
    font-size: 20px;
    color: var(--color-text-primary);
  }

  p {
    margin: 0 0 20px;
    font-size: 13px;
    color: var(--color-text-muted);
  }

  @media (max-width: 480px) {
    padding: 20px 24px;
  }
`,Jt=r.div`
  display: flex;
  align-items: stretch;
  gap: 8px;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`,er=r.input`
  flex: 1 1 0;
  min-width: 0;
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-text-faint);
  border-radius: 4px;
  padding: 8px 12px;
  font-size: 20px;
  letter-spacing: calc(0.15em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-info-text);

  &::placeholder {
    color: var(--color-text-faint);
    text-transform: none;
  }

  &:focus {
    outline: none;
    border-color: var(--color-info-mark);
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }

  @media (pointer: coarse) {
    min-height: 44px;
  }
`,tr=r.button`
  flex: none;
  min-width: 8.5em;
  white-space: nowrap;
  text-align: center;
  background: var(--color-info-muted);
  border: var(--border-width-hairline) solid var(--color-info-mark);
  border-radius: 4px;
  padding: 8px 20px;
  color: var(--color-info-text);
  font-size: 14px;
  font-weight: var(--font-weight-semibold);
  cursor: pointer;

  &:hover:not(:disabled) {
    background: var(--color-info-muted);
    border-color: var(--color-info-mark);
    filter: brightness(1.15);
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: default;
  }

  /* Height only: on a wide coarse-pointer device the row stays horizontal, and a full-width button would crush the input. */
  @media (pointer: coarse) {
    min-height: 44px;
  }
`,rr=r.p`
  margin-top: 12px !important;
  color: var(--color-nogo-text) !important;
  font-size: 12px !important;
`,ar=r.p`
  margin-top: 12px !important;
  color: var(--color-info-text) !important;
  font-size: 12px !important;
`,or=r.div`
  min-height: 3.6em;
`,nr=r.div`
  min-height: 7em;
`,ir=r.div`
  margin-top: 12px;
  display: flex;
  justify-content: flex-end;
`,sr=r.button`
  background: transparent;
  border: var(--border-width-hairline) solid var(--color-text-faint);
  border-radius: 4px;
  padding: 4px 10px;
  color: var(--color-text-muted);
  font-size: 11px;
  cursor: pointer;

  &:hover {
    color: var(--color-text-primary);
    border-color: var(--color-text-muted);
  }

  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }

  @media (pointer: coarse) {
    min-height: 44px;
  }
`,lr=r.div`
  margin-top: 12px;
  padding-top: 12px;
  border-top: var(--border-width-hairline) dashed var(--color-border-subtle);
`,cr=r.ul`
  list-style: none;
  margin: var(--gap-section-compact) 0 0;
  padding: 0;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-sm);
  color: var(--color-text-muted);

  li {
    display: flex;
    justify-content: space-between;
    gap: var(--gap-section-compact);
    padding: var(--gap-rows) 0;
  }

  li[data-state="done"] span:last-child {
    color: var(--color-go-text);
  }

  li[data-state="active"] span:last-child {
    color: var(--color-info-text);
  }
`;$({id:"default-dark",name:"Default Dark",theme:v});function dr({kind:e,local:a,remote:o,remoteLabel:i="Peer"}){const c=e==="major"?"alert":"status",f=e==="major"?"RELOAD REQUIRED":e==="minor"?"VERSION MISMATCH":"VERSION UNKNOWN",h=e==="unknown"?`${i} didn't report a version`:`${i} v${o??"?"} ↔ this v${a}`;return t.jsxs(T,{accent:xt[e],glow:"0 0 12px color-mix(in srgb, var(--color-shadow) 50%, transparent)",role:c,children:[t.jsx(gt,{children:f}),t.jsx(mt,{children:h})]})}const xt={major:"var(--color-nogo-mark)",minor:"var(--color-warn-mark)",unknown:"var(--color-text-muted)"},gt=r.span`
  font-weight: var(--font-weight-semibold);
`,mt=r.span`
  color: var(--color-text-primary);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: none;
`,vt={...v,colors:{...v.colors,text:{primary:"#f1e7c6",muted:"#cbbf9d",dim:"#bdb18f",faint:"#b3a784",inverse:"#1a1c16"},surface:{app:"#0f110c",panel:"#13160f",raised:"#22261d",sunken:"#0d0f0a"},border:{subtle:"#4d5342",strong:"#7a8066"},accent:{fg:"#ffb000",bg:"#ffb000"},focus:"#ffb000",status:{go:"#6cc04a",nogo:"#ff6a3d",warn:"#ffb000",info:"#9fd8e8"},palette:{go3:"#33601f",onFill:"#1a1c16"},shadow:"#0a0b08"},typography:{...v.typography,family:{mono:'"Courier New", Courier, "Liberation Mono", monospace'},tracking:1.4},radius:{regular:"0px",floating:"0px",banner:"0px",displayFrame:"0px",displayFrameAside:"0px"},elevation:{floating:{offset:"0px",blur:"0px"}},borderWidth:{hairline:"2px",strong:"3px"},motion:{speed:.7,standard:"steps(3, end)",emphasis:"steps(3, end)"}};$({id:"apollo",name:"Apollo",theme:vt});const bt={...v,colors:{...v.colors,text:{primary:"#1b1f24",muted:"#4a5560",dim:"#56616c",faint:"#586470",inverse:"#ffffff"},surface:{app:"#f3f1ec",panel:"#ffffff",raised:"#e8e5de",sunken:"#ebe8e1"},border:{subtle:"#d2cec4",strong:"#b4afa2"},accent:{fg:"#006b3c",bg:"#0a7d46"},focus:"#005a9e",scrim:"#ffffff",shadow:"#4a5058",status:{go:"#2a8a4a",nogo:"#c62828",warn:"#b35c00",info:"#0b63b0"},palette:{onFill:"#ffffff"},tag:{blueFg:"#0b4f9e",blueBg:"#dce9fb",blueBorder:"#9db9e0",purpleFg:"#7a1f7a",purpleBg:"#f1dcf1",purpleBorder:"#b98ab9",yellowFg:"#6b5200",yellowBg:"#fbefb8",yellowBorder:"#d1b85a",darkBrownBg:"#efe2cc",darkBrownBorder:"#c9b08a",cyanFg:"#00606b",orangeFg:"#a33a00",redFg:"#a3122e"},data:["#a11717","#7d3912","#935415","#706310","#67670f","#496b0f","#407010","#1e7411","#117411","#117435","#117442","#107063","#107070","#12567d","#175ca1","#12207d","#1717a1","#39127d","#5c17a1","#6f127d","#a117a1","#7d1256","#a1175c","#7d1220"]},radius:{...v.radius,floating:"10px"},elevation:{raised:{offset:"1px",blur:"3px"},floating:{offset:"8px",blur:"28px"}}};$({id:"daylight",name:"Daylight",theme:bt});const wt={...v,typography:{...v.typography,size:{xs:"10px",sm:"11px",base:"12px",lg:"14px"},microSize:"9px",lineHeight:{flush:"1",tight:"1.1",body:"1.25",prose:"1.35"},iconSize:{control:"12px",standalone:"16px"},weight:{semibold:"500",bold:"600"},tracking:.5},radius:{regular:"0px",floating:"2px",displayFrame:"2px",displayFrameAside:"0px"},space:{hair:"1px",2:"1px",4:"2px",6:"3px",8:"4px",10:"5px",12:"6px",16:"8px",24:"12px"},sizes:{controlHeight:"20px",fab:"36px"},density:{related:{comfortable:"4px",compact:"3px",dense:"2px",packed:"1px"},section:{comfortable:"8px",compact:"6px"},panelGutter:"6px",screenGutter:"8px",control:"2px 6px",surface:"3px 4px"},floating:{padding:"6px"},elevation:{floating:{offset:"3px",blur:"8px"}},borderWidth:{hairline:"0.5px",strong:"1px"},motion:{speed:.6}};$({id:"dense",name:"Dense",theme:wt});const yt={...v,colors:{...v.colors,text:{primary:"#ffffff",muted:"#e6e6e6",dim:"#d6d6d6",faint:"#c8c8c8",inverse:"#000000"},surface:{app:"#000000",panel:"#000000",raised:"#1c1c1c",sunken:"#000000"},border:{subtle:"#9a9a9a",strong:"#ffffff"},accent:{fg:"#ffff00",bg:"#ffff00"},focus:"#00ffff",status:{go:"#00e060",nogo:"#ff5c5c",warn:"#ffb000",info:"#6adfff"},palette:{onFill:"#000000"}},typography:{...v.typography,weight:{semibold:"700",bold:"800"},tracking:1.25},radius:{...v.radius,regular:"0px",floating:"0px"},borderWidth:{hairline:"2px",strong:"3px"}};$({id:"high-contrast",name:"High Contrast",theme:yt});export{T as B,Dt as C,_t as D,rr as E,Xt as F,er as H,lr as N,Ut as P,ar as R,Yt as S,dr as V,H as a,Nt as b,At as c,Ht as d,Wt as e,Gt as f,Vt as g,Kt as h,qt as i,Pt as j,Ne as k,_e as l,U as m,Qt as n,Zt as o,De as p,Jt as q,tr as r,or as s,nr as t,X as u,ir as v,sr as w,cr as x};
