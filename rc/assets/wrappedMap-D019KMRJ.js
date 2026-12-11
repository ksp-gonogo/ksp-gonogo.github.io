import{j as n}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{r as d}from"./ext-react-C0MU9AHG.js";import m,{css as J,keyframes as On,createGlobalStyle as Hn}from"./ext-styled-components-DAuodqsN.js";import{r as nn,e as Bn,b as Ke,g as Ve,N as Wn,m as Un,n as Gn,C as Yn,t as ht}from"./TinyEssentials-CKL7xw4V.js";import{E as ot,co as it,bd as Z,ab as se,cn as ye,c9 as Ne,n as Xn,F as je,m as $e,y as ke,bf as Kn,cf as pt,cp as Vn,a2 as oe,be as K,bR as mt,cq as qn,bU as Jn,aT as vt,aB as pe,bb as st,cl as Zn,cr as rn,cm as gt,g as Qn,c5 as le,e as ie,a0 as er,cs as tr,bW as nr,aw as rr,W as ar,bc as re,ct as or,$ as an,c8 as Me,aL as ir,al as sr,bP as qe,c1 as lr,c0 as cr,cu as lt,bA as dr,b8 as ur,X as fr,l as Pe,B as on,I as Je,i as hr,cv as ct,c7 as sn,bz as pr,ac as ln,bZ as mr,bH as vr,cd as xt,aH as gr,cw as xr,ce as bt,bO as wt,ad as br}from"./Modal-D0FMj1P5.js";import{ed as He,eo as yt,e3 as _e,cg as wr,fR as yr,gv as jr,em as Ee,e2 as jt,af as $r,g7 as ue,fQ as cn}from"./context-B7D28d51.js";import"./ksp-enum-names-FBCllTbp.js";import"./logger-2_QM1wvD.js";import"./use-command-BE_WjGQu.js";import{J as ce,N as de,p as Ze,K as dn,M as kr,v as Mr,e as ae,O as _r,H as Er,l as Rr,w as Sr,q as $t}from"./contributionsRead-DJRxnFMc.js";import{a as Ir,r as Tr,b as Cr}from"./Notice-Ci35ctgN.js";import{r as Lr}from"./ext-react-dom-DVisZhm3.js";import{l as Ar}from"./plan-CTbjFJjd.js";import"./use-transmissions--SF3FNi3.js";import"./provider-patches-CSrGSECl.js";import{r as Dr}from"./control-frame-to-read-frame-ORMh04X3.js";import{d as xe,a as Nr,e as Pr}from"./resource-transfer-BIOprLc5.js";function Ml({items:e,onSelect:t,onDismiss:r,"aria-label":o,style:a,header:i,footer:s,emptyLabel:l="No actions",otherLabel:f="Other"}){const v=d.useRef(null),p=d.useId(),[x,w]=d.useState(0),h=nn(e,f),c=h.flatMap(([,$])=>$),g=c.length;d.useEffect(()=>{const $=v.current;if(!$)return;if(g===0){$.focus();return}$.querySelectorAll('[role="menuitem"]')[x]?.focus()},[x,g]),d.useEffect(()=>{const $=j=>{const y=v.current;y&&j.target instanceof Node&&!y.contains(j.target)&&r()};return document.addEventListener("pointerdown",$),()=>document.removeEventListener("pointerdown",$)},[r]);const k=d.useCallback($=>{if($.key==="Escape"){$.stopPropagation(),r();return}if($.key==="Tab"){r();return}if(c.length!==0)switch($.key){case"ArrowDown":$.preventDefault(),w(j=>Math.min(j+1,c.length-1));break;case"ArrowUp":$.preventDefault(),w(j=>Math.max(j-1,0));break;case"Home":$.preventDefault(),w(0);break;case"End":$.preventDefault(),w(c.length-1);break}},[c.length,r]);return n.jsxs(Wr,{ref:v,role:g>0?"menu":void 0,"aria-label":o,onKeyDown:k,tabIndex:-1,style:a,children:[i,c.length===0?n.jsx(ot,{layout:"fill",children:l}):h.map(([$,j],y)=>n.jsxs("div",{...h.length>1?{role:"group","aria-labelledby":`${p}-group-${y}`}:{role:"none"},children:[h.length>1?n.jsx(Ur,{id:`${p}-group-${y}`,"aria-hidden":"true",children:$}):null,j.map(E=>{const u=c.indexOf(E);if(E.command)return n.jsx(Or,{item:E,command:E.command,tabIndex:u===x?0:-1,onFocus:()=>w(u),onSelect:t},E.key);const M=E.disabled||E.unavailable!==void 0;return n.jsx(Fr,{tip:zr(E),children:n.jsx(un,{type:"button",role:"menuitem","aria-label":E["aria-label"],"data-predicted":E.advise?"at-risk":void 0,"aria-disabled":M||void 0,$disabled:M,tabIndex:u===x?0:-1,onFocus:()=>w(u),onClick:()=>{M||t(E.key)},children:E.label})},E.key)})]},$)),s]})}function zr(e){return e.advise?`Likely to be refused: ${e.advise}.`:e.unavailable??e.tip}function Fr({tip:e,children:t}){return e?n.jsx(Z,{text:e,children:t}):t}function Or({item:e,command:t,tabIndex:r,onFocus:o,onSelect:a}){const i=it({command:t,unavailable:e.unavailable,advise:e.advise}),{control:s}=i,l=d.useRef(!1),f=s.command.handle.railed===!0,v=e.confirmLabel!==void 0;d.useEffect(()=>{l.current&&!f&&!s.isSent&&(l.current=!1,a(e.key))},[s.isSent,f,a,e.key]);const p=i.word??(s.isArmed?e.confirmLabel:null);return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip??e.tip,children:n.jsxs(un,{type:"button",role:"menuitem","aria-label":e["aria-label"],"aria-disabled":e.disabled||i.inert||void 0,$disabled:e.disabled||i.inert,tabIndex:r,onFocus:o,"data-command-edge":i.edge["data-command-edge"],"data-command-phase":i.edge["data-command-phase"],"data-stream":i.edge["data-stream"],"data-predicted":i.edge["data-predicted"],onClick:()=>{if(e.disabled||i.inert)return;const x=s.isArmed;s.press(v),!(v&&!x)&&(f?a(e.key):l.current=!0)},children:[n.jsx(Hr,{children:e.label}),n.jsx(Br,{"aria-hidden":"true",children:p})]})}),n.jsx(se,{visuallyHidden:!0,children:i.announce})]})}const Hr=m.span`
  flex: 1;
`,Br=m.span`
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
`,Wr=m.div`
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
`,Ur=m.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  padding: var(--inset-menu-group-label);
`,un=m.button`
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

  ${ye}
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
`;function _l({settings:e,values:t,onChange:r}){return e.length===0?null:n.jsx(n.Fragment,{children:e.flatMap(o=>o.fields.map(a=>{const s=t?.[o.namespace]?.[a.key]??a.default,l=a.label??a.key,f=`augment-setting-${o.namespace}-${a.key}`;return a.type===He.Bool?n.jsx(Xn,{children:n.jsx(Bn,{checked:!!s,onChange:v=>r(o.namespace,a.key,v),label:l})},`${o.namespace}.${a.key}`):n.jsxs(je,{children:[n.jsx($e,{htmlFor:f,children:l}),n.jsx(ke,{id:f,type:a.type===He.Number?"number":"text",value:s===void 0?"":String(s),onChange:v=>{const p=v.target.value;if(a.type!==He.Number){r(o.namespace,a.key,p);return}if(p===""){r(o.namespace,a.key,void 0);return}const x=Number(p);Number.isFinite(x)&&r(o.namespace,a.key,x)}})]},`${o.namespace}.${a.key}`)}))})}function El({fallback:e,gap:t="related-dense",children:r,...o}){return n.jsxs(n.Fragment,{children:[n.jsx(fn,{$gap:t,...o,children:r}),n.jsx(Gr,{children:e})]})}const fn=m.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>ce[e]};
`,Gr=m.div`
  ${fn}:not(:empty) + & {
    display: none;
  }
`,kt=12,Te=8;function Yr(e,t,r){return{left:Mt(e.x,t.w,r.w),top:Mt(e.y,t.h,r.h)}}function Mt(e,t,r){const o=e+kt;if(o+t<=r-Te)return o;const a=e-kt-t;return a>=Te?a:Math.max(Te,r-Te-t)}const Xr="–";function Rl({min:e,max:t,wrapsAt:r,className:o,...a}){const i=yt(e),s=yt(t);return e==null||t==null||i===null||s===null?n.jsx(De,{className:o,children:de}):r!==void 0&&Math.abs(s-i)>=r/2?n.jsx(De,{className:o,children:"(precesses)"}):n.jsx(Kn,{of:e.unit,separate:!0,...a,children:n.jsx(Kr,{min:e,max:t,className:o})})}function Kr({min:e,max:t,className:r}){const o=pt(e);return pt(t),Vn(e)?n.jsx(De,{className:r,children:n.jsxs(qr,{children:[n.jsx("span",{"aria-hidden":"true",children:"~"}),n.jsx(oe,{children:"approximately "}),n.jsx(K,{value:e})]})}):n.jsxs(De,{className:r,children:[n.jsx("span",{"aria-hidden":"true",children:n.jsx(K,{value:e,hideUnitInGroup:!0})}),n.jsx(oe,{children:Ze(e,o)}),n.jsx(Vr,{"aria-hidden":"true",children:Xr}),n.jsx(oe,{children:" to "}),n.jsx(K,{value:t})]})}const De=m.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-figure-parts);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,Vr=m.span`
  color: var(--color-text-faint);
`,qr=m.span`
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
`,Jr={app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"};function Sl({surface:e,pad:t,bordered:r=!1,radius:o,children:a,...i}){return n.jsx(Zr,{$surface:e,$pad:t,$bordered:r,$radius:o,...i,children:a})}const Zr=m.div`
  ${({$surface:e})=>e&&`background: ${Jr[e]};`}
  ${({$bordered:e})=>e&&"border: var(--border-width-hairline) solid var(--color-border-subtle);"}
  ${({$radius:e})=>e&&`border-radius: ${dn[e]};`}
  ${({$pad:e})=>e&&`padding: var(${kr[e]});`}
`,hn=d.forwardRef(function({equalWidth:t=!0,gap:r,children:o,...a},i){return n.jsx(Qr,{ref:i,$equalWidth:t,$gap:r,...a,children:o})}),Qr=m.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${({$equalWidth:e})=>e?"1fr":"auto"};
  align-items: stretch;
  width: max-content;
  max-width: 100%;
  gap: ${({$gap:e})=>e?ce[e]:"var(--gap-related)"};
`,ea="3px",ta=m(Cr)`
  --gap-related: var(--gap-related-compact);
  --gap-section: var(--gap-section-compact);
  --bleed-inline: 0px;

  position: relative;
  background: var(--color-surface-sunken);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  ${({$standalone:e})=>e?"padding: var(--inset-surface-standalone);":"padding: var(--inset-surface);"}
  ${({$tone:e})=>e?`border-left: var(--border-width-strong) solid ${mt(e)};`:""}
  ${({$identityColor:e})=>e?`
    &::before {
      content: "";
      position: absolute;
      top: -1px;
      left: 50%;
      transform: translateX(-50%);
      width: var(--size-mark);
      height: ${ea};
      background: ${e};
      border-radius: var(--radius-regular) var(--radius-regular) 0 0;
    }
  `:""}
  ${({$dimmed:e,$tone:t})=>e?`
    --color-text-primary: var(--color-text-muted);
    color: var(--color-text-muted);
    ${t?`border-left-color: color-mix(in srgb, ${mt(t)} 50%, transparent);`:""}
    &::before {
      opacity: 0.5;
    }
  `:""}
`;function na({tone:e,dimmed:t,identityColor:r,standalone:o,...a}){return Tr(ta,{...a,$tone:e,$dimmed:t,$identityColor:r,$standalone:o})}const Il=Object.assign(na,Ir);function Tl(e,t){if(!t)return{disabled:!1,disabledReason:void 0,predictedOutcome:void 0,tip:void 0};const r=`${t.charAt(0).toUpperCase()}${t.slice(1)}`;return e.gateStopsPress===!0?{disabled:!0,disabledReason:r,predictedOutcome:void 0,tip:void 0}:{disabled:!1,disabledReason:void 0,predictedOutcome:"at-risk",tip:`Likely to be refused: ${t}.`}}function Cl({oneWaySeconds:e,delayReading:t,className:r}){const o=_e("s",e);return n.jsxs(ra,{className:r,role:"group","aria-label":"Signal delay",children:["one-way ~",n.jsx(K,{value:qn(o,t),...o.lessThan(60)?{scale:"never",decimals:1}:{}})]})}const ra=m.div`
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
`;function Ll(e){const t=Jn(),r=d.useId(),o=e!==null;d.useEffect(()=>{if(!(!t||!e))return t.register({id:r,...e})},[t,r,o]),d.useEffect(()=>{!t||!e||t.update(r,e)},[t,r,e])}function aa(e,t,r){return Math.abs(e-t)<r/10}function oa({commanded:e,expected:t,lastSeen:r,step:o}){const a=(l,f)=>l!=null&&f!=null&&aa(l,f,o),i=r??null;return{expected:t!=null&&!a(t,e)&&!a(t,i)?t:null,lastSeen:i,onCommanded:a(i,e)}}function pn({kind:e}){return n.jsx("svg",{"aria-hidden":"true",width:Et,height:Et,viewBox:"0 0 16 16",style:{display:"block",overflow:"visible"},children:e==="held"?n.jsx("rect",{x:"2",y:"2",width:"12",height:"12",style:Rt.held}):n.jsx("polygon",{points:"8,1.5 14.8,14 1.2,14",style:Rt.modelled})})}function _t({kind:e,caption:t,left:r}){return n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,style:{...ca,left:r},children:[n.jsx(pn,{kind:e}),n.jsx(oe,{children:t})]})}function Be({kind:e,caption:t,main:r=!1,children:o}){return r?n.jsx(pe,{kind:e,caption:t,"data-role":e==="modelled"?"expected":"last-seen","data-held":e==="held"?"":void 0,children:o}):n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,"data-held":e==="held"?"":void 0,style:ua,children:[n.jsx(pn,{kind:e}),o,n.jsxs(oe,{"data-unit-currency":"",children:[", ",t]})]})}const ia={display:"flex",alignItems:"center",gap:"var(--gap-related)"},sa={flex:1,position:"relative",display:"flex",alignItems:"center"},la={width:"100%"},ca={position:"absolute",top:"50%",transform:"translate(-50%, -50%)",display:"flex",pointerEvents:"none"},Et=16,Rt={held:{fill:vt.held.color,stroke:"var(--color-surface-app)",strokeWidth:3,paintOrder:"stroke"},modelled:{fill:vt.modelled.color,stroke:"var(--color-surface-app)",strokeWidth:3,strokeLinejoin:"round",paintOrder:"stroke"}},da={fontSize:"var(--font-size-compact)",color:"var(--color-text-primary)",fontVariantNumeric:"tabular-nums",minWidth:"36px",textAlign:"right"},ua={display:"inline-flex",alignItems:"center",gap:"var(--gap-figure-parts)",fontSize:"var(--font-size-caption)",color:"var(--color-text-faint)"};function Al({at:e,atAspect:t,narrow:r,wide:o,children:a,...i}){return n.jsx(ha,{$query:fa(e,t),$narrow:r,$wide:o,...i,children:a})}function fa(e,t){const r=[e===void 0?void 0:`(min-width: ${e}px)`,t===void 0?void 0:`(aspect-ratio >= ${t})`].filter(o=>o!==void 0);return r.length===0?void 0:r.join(" and ")}const ha=m.div`
  ${({$narrow:e})=>e}
  ${({$query:e,$wide:t})=>e===void 0?"":J`
          @container ${e} {
            ${t}
          }
        `}
`;function Dl({slot:e,component:t,filter:r}){const o=Mr(e),a=r?o.filter(r):o;return a.length===0?null:n.jsx(t,{entries:a})}function Nl({label:e,children:t,...r}){return n.jsxs(va,{"data-control-line":"",...r,children:[n.jsx(Ke,{children:e}),n.jsx(ga,{children:t})]})}function Pl({children:e,...t}){return n.jsx(pa,{...t,children:n.jsx(ma,{children:e})})}const pa=m.div`
  container-type: inline-size;
  min-width: 0;
`,ma=m.div`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  column-gap: var(--gap-related);
  row-gap: var(--gap-related-dense);
  align-items: center;
  min-width: 0;

  & > :not([data-control-line]) {
    grid-column: 1 / -1;
    justify-self: start;
  }

  @container (min-width: 30rem) {
    grid-template-columns: repeat(2, max-content minmax(0, 1fr));
  }

  @container (max-width: 11rem) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: var(--gap-related);
  }
`,va=m.div`
  display: grid;
  grid-column: span 2;
  grid-template-columns: subgrid;
  align-items: center;
  min-width: 0;

  @container (max-width: 11rem) {
    grid-column: 1 / -1;
    row-gap: var(--gap-related-dense);
  }
`,ga=m.div`
  display: flex;
  align-items: center;
  min-width: 0;
`;function zl({label:e,lead:t,children:r,tone:o="neutral",aligned:a=!1,...i}){const s=d.useContext(mn);return n.jsxs(ba,{$aligned:a,$grouped:a&&s,...i,children:[n.jsx(wa,{children:e}),n.jsxs(ya,{$tone:o,children:[t,r]})]})}const mn=d.createContext(!1);function Fl({children:e,...t}){return n.jsx(xa,{...t,children:n.jsx(mn.Provider,{value:!0,children:e})})}const Qe="1.5ch",xa=m.div`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  column-gap: ${Qe};
  container-type: inline-size;
  min-width: 0;

  @container (max-width: 15rem) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 0.5em;
  }
`,ba=m.div`
  align-items: baseline;
  gap: var(--gap-data-line);
  min-width: 0;
  ${({$aligned:e,$grouped:t})=>e?t?J`
        display: grid;
        column-gap: ${Qe};
        grid-column: 1 / -1;
        grid-template-columns: subgrid;
      `:J`
      display: flex;
      flex-wrap: wrap;
      column-gap: ${Qe};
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
`,wa=m.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,ya=m.span`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--gap-data-line);
  font-size: var(--font-size-value);
  font-variant-numeric: tabular-nums;
  min-width: 0;
  color: ${({$tone:e})=>st[e]};
`;function ja(e,t){return e.value!==void 0?n.jsx(K,{value:e.value(t)??null}):e.render(t)}function Ol({columns:e,rows:t,sections:r,rowKey:o,caption:a,empty:i,rowDetail:s,className:l}){const f=r??(t?[{id:"",title:null,rows:[...t]}]:[]),v=f.reduce((c,g)=>c+g.rows.length,0),[p,x]=d.useState(null),w=Zn(p),h=rn(p);return n.jsxs($a,{className:l,children:[n.jsx(ka,{ref:x,tabIndex:h,children:n.jsxs(Ma,{children:[n.jsx(_a,{children:a}),n.jsx("thead",{children:n.jsx("tr",{children:e.map(c=>n.jsx(Ea,{scope:"col",$align:c.align??"start",style:{width:c.width,minWidth:c.minWidth},children:c.header},c.key))})}),v===0&&i!==void 0&&n.jsx("tbody",{children:n.jsx("tr",{children:n.jsx(Ca,{colSpan:e.length,children:i})})}),f.map(c=>n.jsxs("tbody",{children:[c.title!==null&&c.title!==void 0&&n.jsx("tr",{children:n.jsx(Ra,{scope:"rowgroup",colSpan:e.length,children:c.title})}),c.rows.map(g=>{const k=o(g),$=s?.(g),j=$!=null&&$!==!1&&$!=="";return n.jsxs(d.Fragment,{children:[n.jsx(Sa,{$hasDetail:j,children:e.map(y=>n.jsx(Ia,{as:y.rowHeader?"th":void 0,scope:y.rowHeader?"row":void 0,$align:y.align??"start",children:ja(y,g)},y.key))}),j?n.jsx("tr",{children:n.jsx(Ta,{colSpan:e.length,children:$})}):null]},k)})]},c.id))]})}),n.jsx(gt,{$position:"left",$visible:w.left}),n.jsx(gt,{$position:"right",$visible:w.right})]})}const $a=m.div`
  position: relative;
  min-width: 0;
  margin-inline: calc(-1 * var(--bleed-inline));
`,ka=m.div`
  display: flex;
  padding-inline: var(--bleed-inline);
  overflow-x: auto;
  min-width: 0;
  ${ye}
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`,Ma=m.table`
  width: 100%;
  border-collapse: collapse;
  font-size: var(--font-size-compact);
`,_a=m.caption`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,Ea=m.th`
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
`,Ra=m.th`
  text-align: start;
  background: var(--color-surface-raised);
  color: var(--color-text-muted);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  padding: var(--inset-table-section);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Sa=m.tr`
  &:not(:last-child) > td,
  &:not(:last-child) > th {
    border-bottom: ${({$hasDetail:e})=>e?"none":"1px solid var(--color-border-subtle)"};
  }
`,Ia=m.td`
  text-align: ${({$align:e})=>e};
  font-weight: inherit;
  color: var(--color-text-primary);
  padding: var(--inset-table-cell);
  font-variant-numeric: tabular-nums;
  vertical-align: baseline;
`,Ta=m.td`
  padding: var(--inset-table-detail);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ca=m.td`
  color: var(--color-text-faint);
  font-style: italic;
  padding: var(--inset-table-empty);
`;function La(e){const t=e.reason;switch(t){case"beyond-horizon":return e.resolvesByWaiting?"NOT YET COMPUTED":"CANNOT MODEL";case"under-physics":case"model-inapplicable":case"contested":case"insufficient-history":return"CANNOT MODEL";case"frame-unavailable":return"FRAME UNAVAILABLE";case"input-absent":return null;default:return t}}function Hl({declined:e,layout:t="inline"}){return n.jsx(Z,{text:e.note,focusable:!0,children:n.jsx(ot,{role:"status",layout:t,children:La(e)??"NO DATA"})})}function Bl({label:e,children:t,"aria-label":r,className:o,variant:a="popover",panelHeight:i="cap",chevron:s=!0,asButton:l=!1,buttonSize:f="md",defaultOpen:v=!1,open:p,onOpenChange:x}){const[w,h]=d.useState(v),c=p??w,g=S=>{h(S),x?.(S)},k=d.useId(),$=d.useRef(null),[j,y]=d.useState(null),E=rn(j),u=a==="inline"&&s,M=typeof e=="function"?e(c):e,I={ref:$,type:"button","aria-expanded":c,"aria-controls":k,"aria-label":r,onClick:()=>g(!c)},b=n.jsxs(n.Fragment,{children:[M,u&&n.jsx(Pa,{$open:c,children:n.jsx(Qn,{size:"var(--icon-size-control)"})})]});return n.jsxs(Aa,{className:o,$variant:a,onKeyDown:S=>{S.key==="Escape"&&c&&(g(!1),$.current?.focus())},children:[l?n.jsx(Na,{...I,variant:"ghost",size:f,$inline:a==="inline",children:b}):n.jsx(Da,{...I,$variant:a,$align:a==="inline"&&!s?"end":"between",children:b}),c&&n.jsx(za,{ref:y,id:k,role:"group",tabIndex:E,$variant:a,$panelHeight:i,children:t})]})}const Aa=m.div`
  position: relative;
  display: ${({$variant:e})=>e==="inline"?"flex":"inline-flex"};
  flex-direction: column;
  width: ${({$variant:e})=>e==="inline"?"100%":"auto"};
`,Da=m.button`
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
`,Na=m(ie)`
  ${({$inline:e})=>e&&J`
      align-self: flex-end;
    `}
`,Pa=m.span`
  display: inline-flex;
  flex-shrink: 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: transform var(--duration-base) var(--ease-standard);
  }
  transform: rotate(${({$open:e})=>e?90:0}deg);
`,za=m.div`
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
          ${ye}
        `:""}
  padding: var(--inset-surface);
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`;function Wl({space:e,...t}){return n.jsx(Fa,{$space:e,...t})}const Fa=m.hr`
  border: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  width: 100%;
  margin: ${({$space:e})=>e?`${ce[e]} 0`:"0"};
`,Oa=160,Ha=24,Ba="...";function Ul({children:e,limit:t=Oa,subject:r,className:o}){const[a,i]=d.useState(!1),s=d.useId(),l=Wa(e,t);if(l===void 0)return n.jsx(n.Fragment,{children:e});const f=a?"Show less":"Show more";return n.jsxs(Ua,{className:o,children:[n.jsx("span",{id:s,children:a?e:`${l}${Ba}`})," ",n.jsx(Ga,{type:"button","data-expandable-toggle":"","aria-controls":s,"aria-expanded":a,"aria-label":r===void 0?void 0:`${f} of ${r}`,onClick:()=>i(v=>!v),children:f})]})}function Wa(e,t){if(e.length<=t+Ha)return;const r=e.lastIndexOf(" ",t);return r<=0?e.slice(0,t):e.slice(0,r)}const Ua=m.span`
  /* Long prose may carry a word wider than its column, and a broken word beats a sideways scroll. */
  overflow-wrap: break-word;
`,Ga=m(er)`
  /* Sits on the text's baseline as the paragraph's last word, so the cut and its undo read as one. */
  white-space: nowrap;
`;function Gl(e,t){const r=t.map(i=>i==null?null:wr(e,i.index)),o=r.length>0&&r.every(i=>i?.currency==="exact"),a=r.reduce((i,s)=>s?.currency!=="held"||s.asOfUt===null?i:i===null?s.asOfUt:Math.min(i,s.asOfUt),null);return i=>{const s=o?yr(i):i;return a===null?s:{state:"held",value:s,asOfUt:_e("ut",a),grade:"held",reckoning:{status:"none"}}}}function Ya({anchor:e,style:t,children:r,...o}){const a=d.useContext(tr),[i,s]=d.useState(null),[l,f]=d.useState(null),v=d.useRef(e);v.current=e;const p=d.useCallback(()=>{if(!i)return;const x=v.current,w=typeof x=="function"?x():x;if(!w)return;const h=i.getBoundingClientRect(),c=Yr(w,{w:h.width,h:h.height},{w:window.innerWidth,h:window.innerHeight});f(g=>g&&g.left===c.left&&g.top===c.top?g:c)},[i]);return d.useLayoutEffect(()=>{p()}),d.useLayoutEffect(()=>{if(!i)return;const x=typeof ResizeObserver>"u"?null:new ResizeObserver(p);return x?.observe(i),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{x?.disconnect(),window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0)}},[i,p]),typeof document>"u"?null:Lr.createPortal(n.jsx(Xa,{ref:s,style:{...t,left:l?.left??0,top:l?.top??0,visibility:l===null?"hidden":t?.visibility},...o,children:r}),a??document.body)}const Xa=m.div`
  position: fixed;
  z-index: var(--z-dropdown);
`,Ka=On`
  from { transform: translateX(0); }
  to { transform: translateX(var(--flow-stride)); }
`,Va=m.g`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${Ka} 0.6s linear infinite;
  }
`;function Yl({stride:e,children:t}){return n.jsx(Va,{style:{"--flow-stride":`${e}px`},children:t})}function te({gap:e,inset:t=!1,wrap:r=!1,children:o,...a}){return n.jsx(qa,{$gap:e,$inset:t,$wrap:r,...a,children:o})}const qa=m.span`
  display: inline-flex;
  gap: ${({$gap:e})=>e?ce[e]:"var(--gap-related)"};
  flex-shrink: ${({$wrap:e})=>e?1:0};
  ${({$wrap:e})=>e&&"flex-wrap: wrap; min-width: 0;"}
  ${({$inset:e})=>e&&"margin-left: var(--gap-inline-cluster);"}
`;function Xl({groups:e,label:t,labelHidden:r=!1,placeholder:o="Filter...",maxHeight:a="14rem",maxLines:i=4,emptyLabel:s="Nothing matches the filter",segment:l="filters"}){const f=nr({segment:l,label:t,placeholder:o}),v=e.flatMap(p=>{const x=p.items.filter(w=>f.matches(`${p.label} ${w.label} ${w.tags?.join(" ")??""} ${w.searchText??""}`));return x.length>0?[{...p,items:x}]:[]});return n.jsx(Ja,{"data-label-hidden":r?"":void 0,children:n.jsx(rr,{filter:f,children:n.jsx(ar,{framed:!0,maxHeight:a,"aria-label":t,children:n.jsx(ae,{gap:"related-compact",children:v.length===0?n.jsx(ot,{children:s}):v.map(p=>n.jsxs(ae,{gap:"related-dense",children:[n.jsx(re,{size:"xs",level:"muted",children:p.label}),n.jsx(Za,{items:p.items,maxLines:i,unbounded:f.active})]},p.id))})})})})}const Ja=m.div`
  &[data-label-hidden] label {
    ${or}
  }
`;function Za({items:e,maxLines:t,unbounded:r}){const[o,a]=d.useState(void 0),[i,s]=d.useState(!1),l=d.useRef(null),f=d.useRef(null),v=d.useRef(void 0),p=i||r,x=p||o===void 0?e:e.slice(0,o),w=e.length-x.length,h=e.map(g=>g.id).join("\0"),c=d.useRef(h);return d.useLayoutEffect(()=>{if(c.current!==h&&(c.current=h,o!==void 0)){a(void 0);return}const g=f.current;if(p||!g||!l.current?.clientWidth)return;const k=Array.from(g.children),$=[...new Set(k.map(j=>j.offsetTop))].sort((j,y)=>j-y);if(!($.length<=t))if(o===void 0){const j=$[t-1]??0,y=k.filter(E=>E.offsetTop<=j).length;a(Math.max(1,y-1))}else a(Math.max(0,o-1))}),d.useLayoutEffect(()=>{const g=l.current;if(p||!g||typeof ResizeObserver>"u")return;let k=g.clientWidth;const $=new ResizeObserver(()=>{g.clientWidth===0||g.clientWidth===k||(k=g.clientWidth,a(void 0))});return $.observe(g),()=>$.disconnect()},[p]),d.useLayoutEffect(()=>{if(!i||v.current===void 0)return;const g=f.current?.children[v.current];v.current=void 0,g instanceof HTMLElement&&g.focus()},[i]),n.jsx("div",{ref:l,children:n.jsx(te,{gap:"related-dense",wrap:!0,children:n.jsxs("span",{ref:f,style:{display:"contents"},children:[x.map(g=>n.jsx(ie,{variant:"ghost",onClick:g.onSelect,children:g.tags&&g.tags.length>0?n.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"var(--gap-glyph)"},children:[g.label,g.tags.map(k=>n.jsx(an,{label:k},k))]}):g.label},g.id)),w>0?n.jsx(ie,{variant:"ghost",onClick:()=>{v.current=x.length,s(!0)},children:`Show ${w} more`}):null]})})})}function Kl({action:e,below:t,resting:r,children:o,...a}){const i=e!=null&&e!==!1;return n.jsxs(eo,{...a,children:[n.jsxs(Qa,{children:[r===void 0?null:n.jsx(et,{"data-gives-way":i||void 0,children:r}),i?n.jsx(tt,{children:e}):null,t==null||t===!1?null:n.jsx(nt,{children:t})]}),o]})}const Qa=m.div`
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
`,et=m.div`
  grid-area: 1 / 1;
  pointer-events: none;
  font-size: var(--font-size-compact);
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    display: none;
  }
`,tt=m.div`
  grid-area: 1 / 1;
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,nt=m.div`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,eo=m.div`
  position: relative;
  isolation: isolate;
  &:hover ${tt}, &:focus-within ${tt},
  &:hover ${nt}, &:focus-within ${nt} {
    opacity: 1;
  }
  &:hover ${et}[data-gives-way],
  &:focus-within ${et}[data-gives-way] {
    opacity: 0;
  }
`;function Vl(e){return n.jsx(to,{...e})}const to=m.span`
  display: none;
  @media (hover: none) {
    display: inline;
  }
`,St=12,no=8,ro=120;function ql({trigger:e,"aria-label":t,children:r}){const[o,a]=d.useState(!1),i=d.useRef(null),s=d.useRef(null),l=d.useRef(null),f=d.useId(),v=d.useCallback(()=>{s.current!==null&&(clearTimeout(s.current),s.current=null)},[]),p=()=>{v(),a(!0)},x=()=>{v(),s.current=setTimeout(()=>a(!1),ro)},w=d.useCallback(()=>{v(),a(!1)},[v]);d.useEffect(()=>v,[v]),d.useEffect(()=>{if(!o)return;const c=g=>{g.key==="Escape"&&(g.stopPropagation(),w())};return document.addEventListener("keydown",c,!0),()=>document.removeEventListener("keydown",c,!0)},[o,w]);const h=()=>{const c=i.current?.getBoundingClientRect();if(!c)return null;const g=l.current?.offsetHeight??0,k=c.top-g-2*St;return{x:c.left,y:k+St>=no?k:c.bottom}};return n.jsxs(n.Fragment,{children:[n.jsx(ao,{ref:i,type:"button","aria-label":t,"aria-describedby":o?f:void 0,onPointerEnter:p,onPointerLeave:x,onFocus:p,onBlur:w,children:e}),o&&n.jsx(Ya,{anchor:h,onPointerEnter:v,onPointerLeave:x,children:n.jsx(oo,{ref:l,id:f,role:"tooltip",children:r})})]})}const ao=m.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: default;

  ${le}
`,oo=m.div`
  padding: var(--inset-popover);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  max-width: min(22rem, calc(100vw - 2 * var(--inset-popover)));
  overflow-wrap: anywhere;
`,io=4,so=80,It=60,lo=30,rt=24,co=32,Tt=56,Ct=rt;function We(e,t,r){const{min:o,max:a,step:i}=t,s=e+r*i,l=Math.min(a,Math.max(o,s));if(!Number.isFinite(o))return l;const f=o+Math.round((l-o)/i)*i;return Math.min(a,Math.max(o,f))}function uo(e){if(e.command)return n.jsx(fo,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(vn,{...o,onChange:o.onChange})}function fo(e){const{command:t,unavailable:r,...o}=e,a=Me({command:t,unavailable:r}),[i,s]=d.useState(null);return n.jsx(vn,{...o,value:i??o.value,disabled:a.inert,onChange:s,onCommit:l=>{s(null),a.send(l)},input:a,status:n.jsx(se,{visuallyHidden:!0,children:a.announce})})}function vn(e){const{value:t,min:r,max:o,step:a,orientation:i="horizontal",onChange:s,onCommit:l,input:f,status:v,format:p,"aria-label":x,label:w=x,disabled:h=!1,width:c,height:g}=e,k=i==="vertical",$=Math.max(rt,c??(k?Ct:Tt)),j=Math.max(rt,g??(k?Tt:Ct)),y=e.mode==="rate",E=r??Number.NEGATIVE_INFINITY,u=o??Number.POSITIVE_INFINITY,M={min:E,max:u,step:a},I=d.useRef(null),b=d.useRef(t);b.current=t;const S=d.useRef(s);S.current=s;const C=(e.mode==="rate"?e.stepsPerSecond:void 0)??lo,[O,G]=d.useState(0),A=p?p(t):String(Math.round(t)),_=u>E&&Number.isFinite(u-E)?(t-E)/(u-E):.5,L=d.useRef(null),F=T=>{h||T!==t&&(L.current=T,s(T))},P=T=>{if(!l){F(T);return}h||T===t||l(T)};d.useEffect(()=>{if(!y||O===0||h)return;const T=setInterval(()=>{const B=Math.max(E,Math.min(u,b.current+O*C*a*(It/1e3)));B!==b.current&&(L.current=B,S.current(B))},It);return()=>clearInterval(T)},[y,O,h,a,C,E,u]);const Y=T=>{if(h)return;let B=null;switch(T.key){case"ArrowRight":case"ArrowUp":B=We(t,M,1);break;case"ArrowLeft":case"ArrowDown":B=We(t,M,-1);break;case"Home":if(!Number.isFinite(E))return;B=E;break;case"End":if(!Number.isFinite(u))return;B=u;break;default:return}T.preventDefault(),P(B)},H=T=>i==="vertical"?T.clientY:T.clientX,V=T=>{h||(I.current={start:H(T),startValue:t},T.currentTarget.setPointerCapture(T.pointerId))},W=T=>{if(h||!I.current)return;const B=i==="vertical"?I.current.start-H(T):H(T)-I.current.start;if(y){const ne=B/so;G(Math.max(-1,Math.min(1,ne)));return}const Re=B/io;F(We(I.current.startValue,M,Re))},U=T=>{if(!I.current)return;I.current=null,G(0);const B=L.current;L.current=null,l&&B!==null&&l(B),T.currentTarget.hasPointerCapture(T.pointerId)&&T.currentTarget.releasePointerCapture(T.pointerId)},q=n.jsxs(mo,{...f?.edge,role:"slider","aria-label":x,"aria-orientation":i,"aria-valuenow":Number.isFinite(t)?t:void 0,"aria-valuemin":r,"aria-valuemax":o,"aria-valuetext":A,"aria-disabled":h||void 0,tabIndex:h?-1:0,$orientation:i,$disabled:h,$width:$,$height:j,$compact:(k?$:j)<co,onKeyDown:Y,onPointerDown:V,onPointerMove:W,onPointerUp:U,onPointerCancel:U,children:[n.jsx(vo,{$orientation:i,style:i==="vertical"?{transform:`translateY(${(.5-_)*100}%)`}:{transform:`translateX(${(.5-_)*100}%)`},"aria-hidden":"true"}),n.jsx(go,{$orientation:i,"aria-hidden":"true"}),n.jsx(xo,{"aria-hidden":"true",children:f?.word??A})]});return n.jsxs(ho,{children:[w!==!1&&n.jsx(po,{"aria-hidden":"true",children:w}),f?n.jsx(Z,{text:f.tip,children:q}):q,v]})}const ho=m.div`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--gap-related-packed);
`,po=m.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  white-space: nowrap;
`,mo=m.div`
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
`,vo=m.div`
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    ${e=>e.$orientation==="vertical"?"0deg":"90deg"},
    var(--color-border-subtle) 0 1px,
    transparent 1px ${e=>e.$orientation==="vertical"?"8px":"10px"}
  );
  opacity: 0.6;
  pointer-events: none;
`,go=m.div`
  position: absolute;
  background: var(--color-accent-fg);
  pointer-events: none;
  ${e=>e.$orientation==="vertical"?"left: 0; right: 0; height: 2px; top: 50%;":"top: 0; bottom: 0; width: 2px; left: 50%;"}
`,xo=m.span`
  /* Last DOM sibling, so it paints over the absolute tape and caret without a z-index. */
  position: relative;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
  background: var(--color-surface-raised);
  padding: var(--inset-jog-wheel-label);
  pointer-events: none;
`;function Jl({lock:e}){const t=jr(e)?bo(e):e,r=t.hint===void 0?t.reason:`${t.reason}. ${t.hint}`;return n.jsx(Z,{text:r,focusable:!0,children:n.jsxs(yo,{role:"status","aria-label":r,children:[n.jsx(ir,{size:"1.2em"}),n.jsx(jo,{children:wo(t)})]})})}function bo(e){const t=[{capability:{kind:"topic",id:""},missing:e.locked}];return{...Ar(t,_r),locks:t}}function wo(e){const t=[...new Set(e.locks.flatMap(r=>r.missing.map(o=>o.name)))];return t.length>0?t.join(", "):e.reason}const yo=m.span`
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
`,jo=m.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,$o=m.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--gap-related-comfortable) var(--gap-section);
  font-size: var(--font-size-2xs);
  color: var(--color-text-primary);
`,ko=m.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related-comfortable);
`,Mo=m.span`
  display: inline-block;
  flex: none;
  ${({$shape:e,$background:t})=>e==="line"?`width: 24px; height: 0; border-top: 2px solid ${t}; opacity: 0.6;`:e==="ramp"?`width: 72px; height: 8px; border-radius: var(--radius-regular); background: ${t};`:`width: 14px; height: 9px; background: ${t};`}
`,Zl=.35;function Ql({label:e,shape:t,background:r,swatchLabel:o}){return n.jsxs(ko,{children:[n.jsx(Mo,{$shape:t,$background:r,...o===void 0?{"aria-hidden":!0}:{role:"img","aria-label":o}}),n.jsx("span",{"aria-hidden":o===void 0?void 0:!0,children:e})]})}function ec({children:e}){return n.jsx($o,{"data-map-legend":!0,children:e})}const Lt=1.4,At=1.7,_o="var(--icon-size-standalone)",Eo=1.8,Ce="M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12",Dt="M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10",Nt="M7.76 7.76L4.2 4.2M16.24 7.76L19.8 4.2M16.24 16.24L19.8 19.8M7.76 16.24L4.2 19.8",Pt="M7 4.5V19.5M17 4.5V19.5",fe=(e,t)=>`M${e-2.5} ${t-2.5}l5 5M${e+2.5} ${t-2.5}l-5 5`,gn={prograde:{colour:"prograde",paths:[Ce,"M12 6V2.5M6 12H2.5M18 12H21.5"],dot:[12,12]},retrograde:{colour:"prograde",paths:[Ce,fe(12,12),"M7.76 7.76L5.3 5.3M16.24 7.76L18.7 5.3M12 18V21.5"]},normal:{colour:"normal",paths:["M12 4.5L19 17H5Z"],dot:[12,13]},antiNormal:{colour:"normal",paths:["M12 19.5L5 7H19Z",fe(12,11)]},radialOut:{colour:"radial",paths:[Dt,"M10 4.5L12 2.5L14 4.5M19.5 10L21.5 12L19.5 14M10 19.5L12 21.5L14 19.5M4.5 10L2.5 12L4.5 14"],dot:[12,12]},radialIn:{colour:"radial",paths:[Dt,"M10 2.5L12 4.5L14 2.5M21.5 10L19.5 12L21.5 14M10 21.5L12 19.5L14 21.5M2.5 10L4.5 12L2.5 14",fe(12,12)]},maneuver:{colour:"maneuver",paths:["M12 5L19 12L12 19L5 12Z","M12 5V2"],dot:[12,12]},target:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5"],dot:[12,12]},antiTarget:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5",fe(12,12)]},relativePlus:{colour:"target",paths:[Ce,Nt],dot:[12,12]},relativeMinus:{colour:"target",paths:[Ce,Nt,fe(12,12)]},parallelPlus:{colour:"target",paths:[Pt],dot:[12,12]},parallelMinus:{colour:"target",paths:[Pt,fe(12,12)]}},tc=Object.keys(gn);function zt({shape:e,colour:t,strokeWidth:r,dotRadius:o}){return n.jsxs("g",{fill:"none",stroke:t,strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",children:[e.paths.map(a=>n.jsx("path",{d:a},a)),e.dot&&n.jsx("circle",{cx:e.dot[0],cy:e.dot[1],r:o,fill:t,stroke:"none"})]})}function Q(e,t){const r=gn[e],o=`var(--color-marker-${r.colour})`,a=d.forwardRef(({size:i=_o,strokeWidth:s=Eo,label:l,style:f,...v},p)=>{const x={ref:p,xmlns:"http://www.w3.org/2000/svg",...typeof i=="number"?{width:i,height:i,style:f}:{style:{width:i,height:i,...f}},viewBox:"0 0 24 24","data-marker":e},w=n.jsxs(n.Fragment,{children:[n.jsx(zt,{shape:r,colour:"currentColor",strokeWidth:s+Lt,dotRadius:At+Lt/2}),n.jsx(zt,{shape:r,colour:o,strokeWidth:s,dotRadius:At})]});return l?n.jsx("svg",{...x,role:"img","aria-label":l,...v,children:w}):n.jsx("svg",{...x,"aria-hidden":"true",...v,children:w})});return a.displayName=t,a}const xn=Q("prograde","ProgradeIcon"),Ro=Q("retrograde","RetrogradeIcon"),bn=Q("normal","NormalIcon"),So=Q("antiNormal","AntiNormalIcon"),Io=Q("radialOut","RadialOutIcon"),wn=Q("radialIn","RadialInIcon"),To=Q("maneuver","ManeuverIcon"),Co=Q("target","TargetIcon"),Lo=Q("antiTarget","AntiTargetIcon"),Ao=Q("relativePlus","RelativePlusIcon"),Do=Q("relativeMinus","RelativeMinusIcon"),No=Q("parallelPlus","ParallelPlusIcon"),Po=Q("parallelMinus","ParallelMinusIcon"),nc=xn,rc=wn,ac=bn,oc={prograde:xn,retrograde:Ro,normal:bn,antiNormal:So,radialOut:Io,radialIn:wn,maneuver:To,target:Co,antiTarget:Lo,relativePlus:Ao,relativeMinus:Do,parallelPlus:No,parallelMinus:Po};function zo(e,t){const r=o=>{let a=o;return t.map((i,s)=>{const l=s===t.length-1?a/i:Math.trunc(a/i);return a-=l*i,l})};return e.map((o,a)=>{const i=s=>r(s)[a];return{key:o,name:o,suffix:()=>o,width:a===0?4:2,pad:a===0?1:2,min:0,fraction:a===e.length-1,read:i,write:(s,l)=>(s??0)+(l-i(s??0))*t[a]}})}const Fo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Oo(){const{epochMs:e}=Ee();return e===void 0?Ho():Bo(e)}function Ho(){const e=Ee(),t=a=>Math.max(0,a)%e.year,r=a=>t(a)%e.day,o=(a,i,s,l,f,v,p,x)=>({key:a,name:i,suffix:()=>s,width:l,pad:f,min:v,fraction:!1,read:x,write:(w,h)=>{const c=Math.floor(Math.max(0,w??0));return c+(h-x(c))*p}});return[o("year","YEAR","Y",4,1,1,e.year,a=>Math.floor(Math.max(0,a)/e.year)+1),o("day","DAY","D",String(Math.ceil(e.year/e.day)).length,1,1,e.day,a=>Math.floor(t(a)/e.day)+1),o("hour","HR","h",2,2,0,e.hour,a=>Math.floor(r(a)/e.hour)),o("minute","MIN","min",2,2,0,e.minute,a=>Math.floor(r(a)%e.hour/e.minute)),o("second","SEC","s",2,2,0,1,a=>Math.floor(r(a)%e.minute))]}function Bo(e){const t=a=>new Date(e+Math.max(0,a)*1e3),r=a=>[a.getUTCDate(),a.getUTCMonth(),a.getUTCFullYear(),a.getUTCHours(),a.getUTCMinutes(),a.getUTCSeconds()],o=(a,i,s,l,f,v,p,x,w)=>({key:a,name:i,suffix:s,word:w,width:l,pad:f,min:v,fraction:!1,read:h=>r(t(h))[p]+x,write:(h,c)=>{const g=r(t(h??0));g[p]=c-x;const k=new Date(0);return k.setUTCFullYear(g[2],g[1],g[0]),k.setUTCHours(g[3],g[4],g[5],0),Math.round((k.getTime()-e)/1e3)}});return[o("day","DAY",()=>"d",2,2,1,0,0),o("month","MONTH",a=>a===null?"mon":"",2,2,1,1,1,a=>Fo[t(a).getUTCMonth()]),o("year","YEAR",()=>"y",4,1,1,2,0),o("hour","HR",()=>"h",2,2,0,3,0),o("minute","MIN",()=>"min",2,2,0,4,0),o("second","SEC",()=>"s",2,2,0,5,0)]}function Wo(e){return e.replace(/\D/g,"").length}function yn(e,t){const r=Math.round(t*1e6)/1e6,[o,a]=String(r).split("."),i=o.padStart(e.pad,"0");return a===void 0?i:`${i}.${a}`}function Uo(e){return e.trim()!==""&&Number.isFinite(Number(e))}function Ft(e,t){return e.word?.(t)??yn(e,e.read(t))}const Go=new Set([" ",":","."]);function jn({label:e,parts:t,value:r,onChange:o,disabled:a,describedBy:i,labelParts:s=!1,labelledBy:l,edge:f,onBlur:v}){const p=d.useId(),x=d.useRef({}),w=d.useRef(null),[h,c]=d.useState(null);d.useLayoutEffect(()=>{if(w.current===null)return;const u=x.current[w.current];w.current=null,u&&document.activeElement===u&&u.select()});const g=(u,M,I)=>{const b=Number(M),S=u.fraction?b:Math.round(b);return Math.max(0,u.write(I,Math.max(u.min,S)))},k=u=>h===null||h.key!==u.key?null:Object.is(h.against,r)?h:null,$=u=>{u!==void 0&&(w.current=u,x.current[u]?.focus())},j=(u,M,I)=>{const b=t[u],S=k(b)?.from??r;if(!Uo(M)){const G=M.trim()===""&&S!==null&&S!==r;c({key:b.key,text:M,from:S,against:G?S:r}),G&&o(S);return}const C=g(b,M,S),O=!M.includes(".")&&Wo(M)>=b.width;c(O?null:{key:b.key,text:M,from:S,against:C}),o(C),O&&document.activeElement===I&&$(t[u+1]?.key??b.key)},y=(u,M)=>{const I=t[M],{key:b}=u;if(b==="ArrowUp"||b==="ArrowDown"){if(u.preventDefault(),r===null)return;c(null),w.current=I.key;const C=b==="ArrowUp"?1:-1;o(Math.max(0,I.write(r,I.read(r)+C)));return}if(b==="ArrowLeft"||b==="ArrowRight"){u.preventDefault(),$(t[M+(b==="ArrowLeft"?-1:1)]?.key);return}const S=k(I);if(b==="Backspace"){if(u.preventDefault(),S===null&&r!==null){c({key:I.key,text:"",from:r,against:r});return}if(S!==null&&S.text!==""){j(M,S.text.slice(0,-1),u.currentTarget);return}$(t[M-1]?.key);return}if(!(b.length!==1||u.ctrlKey||u.metaKey||u.altKey)){if(u.preventDefault(),/\d/.test(b)){j(M,`${S?.text??""}${b}`,u.currentTarget);return}if(b==="."&&I.fraction){const C=S?.text??(r===null?"":yn(I,I.read(r)));C.includes(".")||j(M,`${C}.`,u.currentTarget);return}Go.has(b)&&$(t[M+1]?.key)}},E=r===null?"no value":t.map(u=>`${Ft(u,r)} ${u.suffix(r)}`.trim()).join(" ");return n.jsx(Yo,{...f,role:l?"group":void 0,"aria-labelledby":l,"data-disabled":a?"":void 0,onBlur:v,children:t.map((u,M)=>{const I=k(u),b=I!==null?I.text:r===null?"":Ft(u,r),S=`${p}-${u.key}`;return n.jsxs(Xo,{children:[s?n.jsx(oe,{as:"label",htmlFor:S,children:u.name}):null,n.jsx(Ko,{...f,ref:C=>{x.current[u.key]=C},id:S,type:u.word?"text":"number",role:u.word?"spinbutton":void 0,inputMode:u.fraction?"decimal":"numeric","aria-label":`${e} ${u.name}`,"aria-describedby":r===null?i:void 0,"aria-valuenow":r===null?void 0:u.read(r),"aria-valuetext":E,min:u.word?void 0:u.min,step:u.word?void 0:u.fraction?"any":1,disabled:a,placeholder:r===null?de:void 0,style:{width:`${Math.max(u.pad,b.length,1)}ch`},value:b.endsWith(".")?b.slice(0,-1):b,onFocus:C=>C.currentTarget.select(),onMouseUp:C=>C.preventDefault(),onBlur:()=>c(null),onKeyDown:C=>y(C,M),onChange:C=>j(M,u.word?C.target.value.replace(/\D/g,""):C.target.value,C.currentTarget)}),u.suffix(r)===""?null:n.jsx(Vo,{"aria-hidden":"true",children:u.suffix(r)})]},u.key)})})}const Yo=m.div`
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
`,Xo=m.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-unit-suffix);
`,Ko=m.input`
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
`,Vo=m.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-faint);
`;function qo(e){const{year:t,day:r,hour:o,minute:a}=Ee(),i=Number.isFinite(e)?Math.max(0,e):0,s=Math.floor(i/t)+1,l=i%t,f=Math.floor(l/r)+1,v=l%r;return{year:s,day:f,hour:Math.floor(v/o),minute:Math.floor(v%o/a),second:Math.floor(v%a)}}function ic(e){const{year:t,day:r,hour:o,minute:a}=Ee();return(e.year-1)*t+(e.day-1)*r+e.hour*o+e.minute*a+e.second}function Le(e){return Er(_e("s",e))}function Jo(e){return e.command?n.jsx(Zo,{...e,command:e.command}):n.jsx($n,{value:e.value,label:e.label,steps:e.steps,onChange:e.onChange,disabled:e.disabled})}function Zo({command:e,unavailable:t,...r}){const o=Me({command:e,unavailable:t});return n.jsx($n,{value:r.value,label:r.label,steps:r.steps,onChange:o.send,disabled:o.inert,input:o})}const Qo=m.span`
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
`,ei=m.div`
  position: relative;
`;function $n({value:e,onChange:t,label:r,disabled:o,steps:a,input:i}){const l=`${d.useId()}-absent`,f=e!==null&&Number.isFinite(e)?e:null,v=Ee(),{"data-command-phase":p,...x}=i?.edge??{"data-command-phase":""},w=a??[v.minute,10*v.minute,v.hour,v.day],[h,c]=d.useState(null),g=i&&h!==null?h:f,k=()=>{h!==null&&(c(null),h!==f&&t(h))},$=y=>{g!==null&&(c(null),t(g+y))},j=n.jsxs(ae,{gap:"related-dense",role:"group","aria-label":r,onBlur:y=>{i&&!y.currentTarget.contains(y.relatedTarget)&&k()},onKeyDown:y=>{i&&(y.key==="Enter"&&k(),y.key==="Escape"&&c(null))},children:[n.jsx(jn,{label:r,parts:Oo(),value:g,disabled:o,describedBy:l,labelParts:!0,edge:x,onChange:y=>i?c(y):t(y)}),g===null&&n.jsx(re,{id:l,level:"muted",size:"sm",children:`${de} no ${r.toLowerCase()} to show. Type one to state it.`}),w.length===0?null:n.jsxs(sr,{gap:"related-packed",wrap:!0,justify:"start",children:[n.jsx(re,{level:"faint",size:"sm",children:"NUDGE"}),w.map(y=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||g===null,"aria-label":`${r} earlier by ${Le(y)}`,onMouseDown:E=>E.preventDefault(),onClick:()=>$(-y),children:`-${Le(y)}`},`minus-${y}`)),w.map(y=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||g===null,"aria-label":`${r} later by ${Le(y)}`,onMouseDown:E=>E.preventDefault(),onClick:()=>$(y),children:`+${Le(y)}`},`plus-${y}`))]})]});return i?n.jsx(Z,{text:i.tip,children:n.jsxs(ei,{children:[j,n.jsx(Qo,{"aria-hidden":"true",children:i.word}),n.jsx(se,{visuallyHidden:!0,children:i.announce})]})}):j}const ti=m.span`
  margin-left: 0.6em;
  color: var(--color-text-muted);
`;function ni({observed:e,modelled:t,write:r}){if(t==null)return null;if(r===void 0){const o=t;return qe(e,o,lr())?n.jsx(Ot,{children:n.jsx(K,{value:o})}):null}return qe(e,t,cr(r))?n.jsx(Ot,{children:r(t)}):null}function Ot({children:e}){return n.jsx(ti,{"data-modelled-alongside":"",children:n.jsx(pe,{"data-held":"",kind:"modelled",caption:lt,children:e})})}function sc({value:e}){return n.jsxs(n.Fragment,{children:[n.jsx(K,{value:e}),n.jsx(ni,{observed:e.value,modelled:dr(e)})]})}const ri={pending:"○",active:"◐",reached:"●",failed:"✕"},ai={pending:"var(--color-text-muted)",active:"var(--color-go-text)",reached:"var(--color-go-text)",failed:"var(--color-nogo-text)"},oi={fontSize:"var(--font-size-xs)"};function ii(e,t){return t&&(e==="pending"||e==="active")?"expected to fail":e}function si({state:e,expectedToFail:t}){const r=t&&(e==="pending"||e==="active");return n.jsx("span",{style:{...oi,color:r?"var(--color-nogo-mark)":ai[e]},"aria-hidden":"true",children:r?"●":ri[e]})}function lc({state:e,expectedToFail:t,title:r,optional:o,depth:a,source:i,description:s,held:l,lead:f,trailing:v,as:p="li"}){const x=n.jsx(si,{state:e,expectedToFail:t});return n.jsxs(p,{style:a?{...Ht,marginLeft:`${a*1.5}ch`}:Ht,children:[f,l===void 0?x:n.jsx(pe,{caption:Rr(l),children:x}),n.jsxs("div",{style:li,children:[n.jsxs("span",{style:e==="pending"?{...Bt,color:"var(--color-text-muted)"}:Bt,children:[r,o&&n.jsx("span",{style:ci,children:" (optional)"})]}),i!==void 0&&n.jsx("span",{style:di,children:i}),s&&n.jsx("span",{style:ui,children:s})]}),n.jsx(oe,{children:ii(e,t)}),v]})}const Ht={display:"flex",gap:"var(--gap-related)",alignItems:"baseline"},li={display:"flex",flexDirection:"column",gap:"var(--gap-line)",minWidth:0,flex:"1 1 auto"},Bt={fontSize:"var(--font-size-value)"},ci={color:"var(--color-text-muted)",fontStyle:"italic"},di={fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)",letterSpacing:"calc(0.03em * var(--tracking-scale))"},ui={fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"};function cc({panZoom:e,label:t,style:r,onMouseMove:o,children:a}){const{style:i,ref:s,...l}=e.viewportProps;return n.jsxs(fi,{...l,ref:s,onMouseMove:o,"aria-label":t,style:{...i,...r},children:[a,n.jsx(hi,{role:"status",children:e.hint!==null&&n.jsx(pi,{children:e.hint})})]})}const fi=m.div`
  position: relative;
  width: 100%;
  height: 100%;
  user-select: none;
  ${ye}
`,hi=m.div`
  position: absolute;
  bottom: var(--gap-related);
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--z-base);
  max-width: calc(100% - 16px);
  pointer-events: none;
`,pi=m.div`
  padding: var(--inset-control);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  font-size: var(--font-size-compact);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;function dc({filled:e,of:t,tone:r="info",label:o}){const a=`${e} of ${t}`;return n.jsx(mi,{role:"img","aria-label":o===void 0?a:`${o}: ${a}`,"data-pips":"",children:Array.from({length:t},(i,s)=>n.jsx(vi,{$colour:ur[r],$filled:s<e},s))})}const mi=m.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  flex: none;
`,vi=m.span`
  width: 1em;
  height: 1em;
  border-radius: var(--radius-circle);
  border: var(--border-width-strong) solid ${({$colour:e})=>e};
  background: ${({$colour:e,$filled:t})=>t?e:"transparent"};
`,gi="predicted",xi=m.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-tiny-content);
  min-width: 0;
`,bi=m.div`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,wi=m.div`
  color: ${({$tone:e})=>st[e]};
  & > [data-held-host] {
    display: inline-flex;
    align-items: baseline;
    max-width: 100%;
  }
`,yi=m.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,ji=m.span`
  flex: none;
  white-space: pre;
`;function uc({label:e,subject:t,in:r,tone:o="neutral"}){return n.jsxs(xi,{children:[n.jsx(bi,{children:e}),n.jsx(wi,{$tone:o,children:n.jsxs(pe,{kind:"modelled",caption:gi,"data-held-host":"",children:[n.jsx(yi,{children:t}),n.jsxs(ji,{children:[" · ",n.jsx(K,{value:r})]})]})})]})}function fc({id:e,label:t,value:r,options:o,onChange:a,hint:i}){const s=o.findIndex(l=>Dr(l.choice,r));return n.jsxs(je,{children:[n.jsx($e,{htmlFor:e,children:t}),n.jsxs(fr,{id:e,value:s===-1?"":String(s),onChange:l=>{const f=o[Number(l.target.value)];f!==void 0&&a(f.choice)},children:[s===-1&&n.jsx("option",{value:"",disabled:!0}),o.map((l,f)=>n.jsx("option",{value:f,children:l.label},`${l.choice.kind}-${l.choice.bodyIndex??"none"}`))]}),i!==void 0&&n.jsx(Pe,{children:i})]})}const $i=400,ki=8,Mi=["a[href]","button","input","select","textarea","label","summary","audio","video","[contenteditable]:not([contenteditable='false'])","[role='button']","[role='link']","[role='slider']","[role='switch']","[role='checkbox']","[role='radio']","[role='tab']"].join(",");function _i(e,t){const r=t.closest(Mi);return r!==null&&e.contains(r)}function Wt(e,t,r){const o=document.createRange();for(const a of e.childNodes)if(!(a.nodeType!==Node.TEXT_NODE||!a.textContent?.trim())){o.selectNodeContents(a);for(const i of o.getClientRects?.()??[])if(t>=i.left&&t<=i.right&&r>=i.top&&r<=i.bottom)return!0}return!1}function Ei(e,t){let r,o,a=!1,i=!1;const s=()=>{i&&document.activeElement===e&&e.blur()},l=()=>{s(),i=!1},f=h=>{a=!0,window.getSelection()?.removeAllRanges(),t(h)},v=h=>{r?.();const c=h.target;if(h.button!==0||h.isPrimary===!1||!(c instanceof Element)||!e.contains(c)||_i(e,c))return;o=h.pointerType||"mouse";const g=h.clientX,k=h.clientY,$=o==="mouse"&&!Wt(c,g,k);$&&h.preventDefault(),i=document.activeElement!==e;let j=k,y=!1;const E=window.setTimeout(()=>f(j),$i),u=b=>{if(j=b.clientY,a){window.getSelection()?.removeAllRanges();return}y||Math.hypot(b.clientX-g,j-k)<=ki||(window.clearTimeout(E),$?f(j):y=!0)},M=()=>{s(),r?.()},I=b=>{a&&b.preventDefault()};window.addEventListener("pointermove",u),window.addEventListener("pointerup",M),window.addEventListener("pointercancel",M),document.addEventListener("selectstart",I),r=()=>{r=void 0,a=!1,o=void 0,window.clearTimeout(E),window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",M),window.removeEventListener("pointercancel",M),document.removeEventListener("selectstart",I)}},p=h=>{const c=h.target;c instanceof Element&&e.toggleAttribute("data-over-text",Wt(c,h.clientX,h.clientY))},x=h=>{a&&h.cancelable&&h.preventDefault()},w=h=>{o&&o!=="mouse"&&h.preventDefault()};return e.addEventListener("pointerdown",v),e.addEventListener("pointermove",p),e.addEventListener("touchmove",x,{passive:!1}),e.addEventListener("contextmenu",w),e.addEventListener("click",l),()=>{r?.(),e.removeAttribute("data-over-text"),e.removeEventListener("pointerdown",v),e.removeEventListener("pointermove",p),e.removeEventListener("touchmove",x),e.removeEventListener("contextmenu",w),e.removeEventListener("click",l)}}const hc=d.forwardRef(function({drop:t,lifted:r=!1,offset:o=0,onPickUp:a,gap:i,children:s,...l},f){const v=d.useRef(null);d.useImperativeHandle(f,()=>v.current,[]);const p=d.useRef(a);p.current=a;const x=a!==void 0;return d.useEffect(()=>{if(!(!x||!v.current))return Ei(v.current,w=>p.current?.(w))},[x]),n.jsxs(Ii,{ref:v,"data-drop":t,"data-grabbable":x||void 0,$gap:i,...l,children:[r?n.jsx(Ri,{}):null,n.jsx(Si,{"data-lifted":r||void 0,style:r?{transform:`translateY(${o}px)`}:void 0,children:s})]})}),Ri=Hn`
  * {
    cursor: grabbing !important;
    user-select: none !important;
  }
`,Si=m.div`
  &[data-lifted] {
    position: relative;
    z-index: var(--z-sticky);
    background: var(--color-surface-panel);
    border-radius: var(--radius-regular);
    outline: var(--border-width-hairline) solid var(--color-focus);
    pointer-events: none;
  }
`,Ii=m.div`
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
`,Ut=1.3,Ti=m.div`
  flex: none;
  font-size: var(--font-size-value);
  line-height: ${Ut};
  height: ${({$lines:e})=>e*Ut}em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${({$lines:e})=>e};
`;function pc({lines:e,children:t,title:r}){return n.jsx(Z,{text:r,children:n.jsx(Ti,{$lines:e,children:t})})}const Ci=m.span`
  /* Its own theme colour rather than whatever the nearest element gives it, so no ancestor's default can reach the words. */
  color: var(--color-neutral-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
`;function mc({job:e,transfer:t}){const r=xe(e.fromPartIds,t.titleOf),o=xe(e.toPartIds,t.titleOf),a=`${r} → ${o}`;return n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsx(Ci,{style:Li,children:a}),t.held&&n.jsx(on,{tone:"info",children:"held"})]}),n.jsxs(te,{wrap:!0,children:[n.jsxs(te,{wrap:!0,children:[n.jsx(Ke,{children:"Moved"}),n.jsxs(re,{size:"sm",children:[n.jsx(K,{value:e.moved,decimals:1}),e.requested!=null?n.jsxs(n.Fragment,{children:[" / ",n.jsx(K,{value:e.requested,decimals:1})]}):" / until full"]})]}),n.jsxs(te,{children:[n.jsx(Ke,{children:"Rate"}),n.jsx(re,{size:"sm",children:n.jsx(K,{value:e.rate??_e("units/s",0),decimals:1})})]})]}),n.jsx(te,{children:n.jsx(ie,{size:"sm",variant:"ghost",command:t.stop.with({all:!1,transferId:e.id},{label:`Stop ${e.resource} transfer, ${a}`}),children:"Stop"})})]})}const Li={fontSize:"var(--font-size-value)",color:"var(--color-text-primary)",flex:1,minWidth:0},Ai=[{role:null,label:"Off"},{role:"from",label:"From"},{role:"to",label:"To"}];function Di({tank:e,transfer:t,state:r}){const{pick:o,setRole:a}=r,i=o.from.includes(e.partId)?"from":o.to.includes(e.partId)?"to":null,s=e.flowMode===jt.Out?"out only":e.flowMode===jt.In?"in only":null;return n.jsxs("fieldset",{style:kn,children:[n.jsx("legend",{style:zi,children:e.title}),n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsxs(re,{size:"sm",children:[n.jsx(K,{value:e.amount,decimals:1})," /"," ",n.jsx(K,{value:e.capacity,decimals:0})]}),s&&n.jsx(an,{label:s}),e.locked&&n.jsx(on,{tone:"warn",children:"Locked"})]}),n.jsx(hn,{equalWidth:!1,children:Ai.map(({role:l,label:f})=>{const v=l===null?void 0:t.blockReason(e,l,o);return n.jsx(Ve,{size:"sm",pressed:i===l,disabled:v!==void 0,disabledReason:v,onClick:()=>a(e.partId,l),children:f},f)})})]})]})}function vc({transfer:e,state:t,form:r,onStarted:o,onCancel:a}){const[i,s]=d.useState(!0),[l,f]=d.useState(""),v=d.useId(),{pick:p}=t,x=e.tanks(p.resource),w=i?null:Number(l),h=Nr(p,w),c=n.jsx(ae,{children:x.map(u=>n.jsx(Di,{tank:u,transfer:e,state:t},u.partId))}),g=e.running.some(u=>u.resource===p.resource&&u.fromPartIds.some(M=>p.from.includes(M))&&u.toPartIds.some(M=>p.to.includes(M)));d.useEffect(()=>{g&&o?.()},[g,o]);const k=u=>u.length>0?xe(u,e.titleOf):"none",$=`${k(p.from)} → ${k(p.to)}`,j=`Transfer ${p.resource}, ${xe(p.from,e.titleOf)} to ${xe(p.to,e.titleOf)}`,y=n.jsxs(te,{children:[n.jsxs(hn,{equalWidth:!1,"aria-label":"Amount",children:[n.jsx(Ve,{size:"sm",pressed:i,onClick:()=>s(!0),children:"Until full"}),n.jsx(Ve,{size:"sm",pressed:!i,onClick:()=>s(!1),children:"Units"})]}),!i&&n.jsx(ke,{"aria-label":"Amount in units",inputMode:"decimal",value:l,onChange:u=>f(u.target.value),style:Hi})]}),E=n.jsx(ie,{id:v,"aria-label":j,size:"sm",variant:"primary",unavailable:h,command:e.start.with(Pr(p,w),{label:j}),children:"Transfer"});return r==="tray"?n.jsxs(te,{wrap:!0,style:Ni,children:[n.jsx(Z,{text:$,announce:!1,children:n.jsx("label",{htmlFor:v,style:Pi,children:$})}),y,n.jsxs(te,{children:[a&&n.jsx(Je,{type:"button","aria-label":"Cancel",onClick:a,children:n.jsx(hr,{size:14})}),E]})]}):n.jsxs(ae,{children:[c,n.jsxs(te,{wrap:!0,style:Oi,children:[n.jsxs("fieldset",{style:kn,children:[n.jsx("legend",{style:Fi,children:"Amount"}),y]}),n.jsxs(te,{children:[a&&n.jsx(ie,{size:"sm",variant:"ghost",onClick:a,children:"Cancel"}),E]})]})]})}const Ni={flexWrap:"wrap",width:"100%",columnGap:"var(--gap-related-compact)"},Pi={flex:"1 1 0",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},kn={border:0,margin:0,padding:0,minWidth:0},zi={padding:0,fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},Fi={padding:0,fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)"},Oi={justifyContent:"space-between",flexWrap:"wrap"},Hi={width:"6em"};function Bi(e){if(e.command)return n.jsx(Wi,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(Mn,{...o})}function Wi({command:e,unavailable:t,children:r,onClick:o,...a}){const i=it({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip,children:n.jsxs(Mn,{...a,...i.edge,as:"button",interactive:!0,onClick:s=>{i.inert||(i.control.press(!1),o?.(s))},children:[r,n.jsx(Ui,{"aria-hidden":"true",children:i.word})]})}),n.jsx(se,{visuallyHidden:!0,children:i.announce})]})}const Ui=m.span`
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
`;function Mn({as:e,interactive:t=!1,selected:r=!1,wrap:o=!1,nested:a=!1,type:i,children:s,...l}){return n.jsx(Yi,{as:e??"li",type:i??(e==="button"?"button":void 0),$interactive:t,$selected:r,$wrap:o,$nested:a,...l,children:s})}const _n=m.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
  color: var(--color-text-primary);
`,Gi="min(12ch, 100%)",Yi=m.li`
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

  & > ${_n} {
    min-width: ${Gi};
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

  ${ye}
`:""}
  ${({$interactive:e,$selected:t})=>e&&t?`
  ${sn("go")}

  &:hover {
    background: var(--color-go-status);
  }
`:""}
  /* After the interactive block, whose padding shorthand would reset it. */
  ${({$nested:e})=>e?"padding-left: var(--indent-row);":""}

  ${ct}
`,gc=Object.assign(Bi,{Name:_n}),xc={reached:{alpha:1,width:1},ahead:{alpha:.6,width:.5}};function bc(e,t){return e>t?"ahead":"reached"}const Xi=65,En=38,Ki=72,Vi=Ki-En,Rn=55,at=137.508,qi=10,Ji=1.5,Zi=64,Qi=60,es=241,ts=at-Math.floor(at),be=[{aliases:["liquidfuel"],hue:40},{aliases:["lqdhydrogen","hydrogen"],hue:205},{aliases:["electriccharge","ec"],hue:50},{aliases:["carbondioxide","co2","waste"],hue:65},{aliases:["monopropellant","monoprop"],hue:95},{aliases:["oxidizer"],hue:15},{aliases:["oxygen","air"],hue:190},{aliases:["water"],hue:215},{aliases:["ore"],hue:28},{aliases:["food"],hue:130},{aliases:["xenon"],hue:275},{aliases:["ablator"],hue:5},{aliases:["nitrogen","ammonia"],hue:175}];function Sn(e,t){const r=Math.abs(e-t)%360;return r>180?360-r:r}const ns=be.map((e,t)=>{let r=1/0;for(let a=0;a<be.length;a++)a!==t&&(r=Math.min(r,Sn(e.hue,be[a].hue)));const o=r/2;return Math.max(0,Math.min(qi,o-Ji))}),rs=be.map((e,t)=>({aliases:e.aliases,centre:e.hue,radius:ns[t]}));function as(e,t=be){return t.find(r=>r.aliases.some(o=>e.includes(o)))}function In(e){let t=2166136261;for(let r=0;r<e.length;r++)t^=e.charCodeAt(r),t=Math.imul(t,16777619);return t>>>0}function Gt(e,t){return(e%t+t)%t}function os(e){const r=In(`light:${e}`)/4294967295;return En+r*Vi}function is(e){const t=as(e);if(!t)return;const r=t.aliases.length===1?Rn:os(e);return{hue:t.hue,lightness:r}}function ss(e){return rs.some(({centre:t,radius:r})=>Sn(e,t)<r)}function ls(e){const t=In(e);let r=Gt(t*at,360);const o=Qi+(t>>>8)%es+ts;let a=0;for(;ss(r)&&a<Zi;)r=Gt(r+o,360),a++;return r}function wc(e){const t=e.trim().toLowerCase(),r=is(t),o=r?.hue??ls(t),a=r?.lightness??Rn;return`hsl(${Math.round(o)}deg ${Xi}% ${Math.round(a)}%)`}function yc(e){if(e.command)return n.jsx(cs,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(Tn,{...o})}function cs({command:e,unavailable:t,children:r,onClick:o,...a}){const i=it({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip,children:n.jsxs(Tn,{...a,...i.edge,onClick:s=>{i.inert||(i.send(),o?.(s))},children:[r,n.jsx(ds,{"aria-hidden":"true",children:i.word})]})}),n.jsx(se,{visuallyHidden:!0,children:i.announce})]})}function Tn({selected:e,gap:t="caption",layout:r="stack",selectedLook:o="fill",children:a,...i}){return n.jsx(us,{type:"button","aria-pressed":i["aria-expanded"]===void 0?e:void 0,$selected:e,$gap:t,$layout:r,$look:o,...i,children:a})}const ds=m.span`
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
`,us=m.button`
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
  border-radius: ${dn.regular};
  border: var(--border-width-hairline) solid
    ${({$selected:e,$look:t})=>e?t==="outline"?"var(--color-accent-fg)":"transparent":"var(--color-border-subtle)"};
  ${({$selected:e,$look:t})=>e?t==="outline"?"background: var(--color-surface-raised); color: inherit;":sn("go"):"background: transparent; color: inherit;"}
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

  ${ct}
`,fs=d.forwardRef(function(t,r){return t.command?n.jsx(hs,{...t,command:t.command,forwardedRef:r}):t.figure!==void 0?n.jsx(Cn,{...t,forwardedRef:r}):n.jsx(Ln,{ref:r,type:"range",...t})});function hs({command:e,unavailable:t,forwardedRef:r,...o}){const a=Me({command:e,unavailable:t});return n.jsx(Cn,{...o,forwardedRef:r,input:a,disabled:o.disabled})}function Cn({forwardedRef:e,input:t,value:r,min:o,max:a,step:i,figure:s,expected:l,expectedCaption:f=lt,lastSeen:v,lastSeenCaption:p="last reported",disabled:x,onChange:w,"aria-label":h,...c}){const[g,k]=d.useState(null);d.useEffect(()=>{if(g===null)return;const b=()=>k(null);return window.addEventListener("pointerup",b),window.addEventListener("pointercancel",b),()=>{window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b)}},[g]);const[$,j]=d.useState(null),y=t?.control.isSent===!0;d.useEffect(()=>{y||j(null)},[y]);const E=g??$??r,u=oa({commanded:E,expected:l,lastSeen:v,step:i}),M=b=>`calc(8px + ${(b-o)/(a-o||1)} * (100% - 16px))`,I=b=>{t&&!t.inert&&j(b),t?.send(b)};return n.jsxs("div",{style:ia,children:[n.jsx(Z,{text:t?.tip,children:n.jsxs("div",{style:sa,children:[n.jsx(Ln,{...c,...t?.edge,ref:e,type:"range",min:o,max:a,step:i,value:E??o,onPointerDown:()=>k(E??o),onChange:b=>{const S=Number(b.target.value);g!==null?k(S):I(S),w?.(b)},onPointerUp:b=>I(Number(b.currentTarget.value)),disabled:x,"aria-label":h,style:la}),u.expected!==null&&n.jsx(_t,{kind:"modelled",caption:f,left:M(u.expected)}),u.lastSeen!==null&&n.jsx(_t,{kind:"held",caption:p,left:M(u.lastSeen)})]})}),n.jsxs("span",{style:{...da,position:"relative"},children:[E===null?de:s(E),t&&n.jsx(ps,{"aria-hidden":"true",children:t.word})]}),n.jsx(se,{visuallyHidden:!0,children:t?.announce??null})]})}const ps=m.span`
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
`,Ln=m.input`
  width: 100%;
  min-width: 0;
  margin: 0;
  background: none;
  accent-color: var(--color-accent-fg);
  cursor: pointer;

  ${le}
  ${ct}
  border-radius: var(--radius-pill);

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;function ms({label:e,children:t,detail:r,tone:o="neutral",...a}){return n.jsxs(vs,{...a,children:[n.jsx(gs,{children:e}),n.jsx(xs,{$tone:o,children:t}),r!=null&&n.jsx(bs,{children:r})]})}const vs=m.dl`
  display: flex;
  flex-direction: column;
  gap: var(--gap-caption);
  margin: 0;
  min-width: 0;
  padding: var(--inset-surface);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`,gs=m.dt`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,xs=m.dd`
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
  color: ${({$tone:e})=>st[e]};
`,bs=m.dd`
  margin: 0;
  min-width: 0;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function jc({slot:e}){const t=Sr(e);return t.length===0?null:n.jsx(n.Fragment,{children:t.map(r=>n.jsx(ms,{label:r.label,detail:r.detail,tone:r.tone??"neutral",children:n.jsx(ws,{entry:r})},r.id))})}function ws({entry:e}){if(e.value!==void 0)return n.jsx(K,{value:e.value});if(e.text===void 0)return n.jsx(Wn,{});const t=pr(e.held);return t===null?n.jsx(n.Fragment,{children:e.text}):n.jsx(pe,{kind:t.kind,caption:t.caption,children:e.text})}function $c(e){return e.command?n.jsx(ys,{...e,command:e.command}):n.jsx(An,{steps:e,value:e.value,onChange:e.onChange,label:e.label,format:e.format??String,disabled:e.disabled??!1,marks:e,"data-testid":e["data-testid"],tip:e.disabled||e.value===null?e.disabledReason:void 0,children:e.children})}function ys(e){const{command:t,unavailable:r,value:o}=e,a=e.format??String,i=Me({command:t,unavailable:r});return n.jsx(An,{steps:e,value:o,onChange:i.send,label:e.label,format:a,disabled:i.inert,marks:e,"data-testid":e["data-testid"],edge:i.edge,tip:i.tip,trailing:n.jsxs(n.Fragment,{children:[n.jsx(js,{"aria-hidden":"true",children:i.word}),n.jsx(se,{visuallyHidden:!0,children:i.announce})]}),children:e.children})}const js=m.span`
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
`;function Yt(e,t,r){return r===void 0?{disabled:e}:{"aria-disabled":e||void 0,"aria-describedby":e?t:void 0}}function An({steps:e,value:t,onChange:r,label:o,format:a,disabled:i,marks:s,children:l,"data-testid":f,edge:v,tip:p,trailing:x}){const w=d.useId(),h=d.useId(),c=e.options,g=c===void 0,k=typeof t=="number"?t:null,$=g?e.min??Number.NEGATIVE_INFINITY:0,j=g?e.max??Number.POSITIVE_INFINITY:Math.max((c?.length??0)-1,0),y=c&&t!==null?c.indexOf(t):-1,E=g?k!==null&&k<=$:y>=0&&y<=0,u=g?k!==null&&k>=j:y>=0&&y>=(c?.length??0)-1,M=A=>{i||A===void 0||A===t||r(A)},I=()=>s.startAt!==void 0?s.startAt:c?c[0]:Math.min(j,Math.max($,0)),b=A=>{if(t===null)return I();if(c){if(c.length===0)return;const L=y<0?A===1?c.length-1:0:y+A;return c[Math.min(Math.max(L,0),c.length-1)]}if(k===null)return;const _=(e.step??0)*A;return Math.min(j,Math.max($,k+_))},S=A=>{if(t===null)return I();if(c)return c[A==="start"?0:c.length-1];const _=A==="start"?$:j;return Number.isFinite(_)?_:void 0},C=s.expected===null||s.expected===void 0||s.expected===t?null:s.expected,O=s.lastSeen??null,G=s.lastSeen!==void 0&&s.lastSeen!==null&&s.lastSeen===t;return n.jsx(Z,{text:p,children:n.jsxs($s,{"data-testid":f,children:[n.jsx(Je,{type:"button","aria-label":`Decrease ${o}`,onClick:()=>M(b(-1)),...Yt(i||E,h,p),children:"−"}),n.jsxs(ks,{...v,role:"spinbutton",tabIndex:i?-1:0,"aria-label":o,"aria-valuenow":t===null?void 0:g?k??void 0:y<0?void 0:y,"aria-valuemin":Number.isFinite($)?$:void 0,"aria-valuemax":Number.isFinite(j)?j:void 0,"aria-valuetext":t===null?void 0:a(t),"aria-disabled":i||v?.["aria-disabled"]||void 0,"aria-describedby":l==null?void 0:w,onKeyDown:A=>{switch(A.key){case"ArrowUp":case"ArrowRight":A.preventDefault(),M(b(1));break;case"ArrowDown":case"ArrowLeft":A.preventDefault(),M(b(-1));break;case"Home":A.preventDefault(),M(S("start"));break;case"End":A.preventDefault(),M(S("end"));break}},children:[t===null?s.unknown??de:G?n.jsx(Be,{kind:"held",caption:s.lastSeenCaption??"last reported",main:!0,children:a(t)}):a(t),C!==null&&n.jsx(Be,{kind:"modelled",caption:lt,children:a(C)}),O!==null&&O!==t&&n.jsx(Be,{kind:"held",caption:s.lastSeenCaption??"last reported",children:a(O)}),x]}),n.jsx(Je,{type:"button","aria-label":`Increase ${o}`,onClick:()=>M(b(1)),...Yt(i||u,h,p),children:"+"}),p!==void 0&&n.jsx(oe,{id:h,children:p}),l!=null&&n.jsx(Ms,{id:w,children:l})]})})}const $s=m.div`
  display: inline-grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--gap-stepper);
`,ks=m.div`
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
`,Ms=m.div`
  grid-column: 1 / -1;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function kc({label:e,value:t,onChange:r,suggestions:o,invalid:a,placeholder:i}){const s=d.useId(),l=`${s}-invalid`,f=d.useId(),v=d.useId(),p=b=>`${v}-${b}`,[x,w]=d.useState(!1),[h,c]=d.useState(-1),g=d.useRef(null),k=o.some(b=>b.key===t)?"":t,$=d.useMemo(()=>nn(Un(o,k),"Other"),[o,k]),j=d.useMemo(()=>Gn($),[$]),y=x&&j.length>0,E=()=>{w(!1),c(-1)},u=b=>{r(b),E()};d.useEffect(()=>{if(!x)return;const b=S=>{g.current?.contains(S.target)||(w(!1),c(-1))};return document.addEventListener("pointerdown",b),()=>document.removeEventListener("pointerdown",b)},[x]);const M=b=>{if(!x){b.key==="ArrowDown"&&w(!0);return}switch(b.key){case"Escape":b.stopPropagation(),E();break;case"ArrowDown":b.preventDefault(),c(S=>ht(S,1,j.length));break;case"ArrowUp":b.preventDefault(),c(S=>ht(S,-1,j.length));break;case"Enter":h>=0&&j[h]&&(b.preventDefault(),u(j[h].key));break}},I=y&&h>=0?j[h]:void 0;return n.jsxs(je,{children:[n.jsx($e,{htmlFor:s,children:e}),n.jsxs(_s,{ref:g,children:[n.jsx(ke,{id:s,type:"text",role:"combobox","aria-expanded":y,"aria-controls":f,"aria-autocomplete":"list","aria-activedescendant":I?p(I.key):void 0,"aria-describedby":a==null?void 0:l,"aria-invalid":a==null?void 0:!0,autoComplete:"off",value:t,placeholder:i,onFocus:()=>w(!0),onBlur:E,onChange:b=>{r(b.target.value),w(!0),c(-1)},onKeyDown:M}),y&&n.jsx(Yn,{id:f,groups:$,flatOptions:j,activeIndex:h,selectedKey:t,getOptionId:p,onHoverIndex:c,onSelectKey:u,"aria-label":e})]}),a!=null&&n.jsx(Pe,{id:l,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}const _s=m.div`
  position: relative;
  width: 100%;

  & > [role="listbox"] {
    position: static;
    margin-top: var(--gap-caption);
  }
`,Es=12,he=12,Rs=12,Xt=52,X=10,Ue=4;function Ss(e,t,r){const o=s=>e.map(l=>Number.parseFloat(s.mark(l).replace(/[^\d.-]/g,""))),a=o(r(Ue)),i=s=>o(s).every((l,f)=>l===a[f]);if(i(t))return t;for(let s=0;s<Ue;s++){const l=r(s);if(i(l))return l}return r(Ue)}function Mc({labelSide:e="left",value:t,min:r,max:o,width:a=92,height:i=220,fillHeight:s=!1,tickStep:l,zones:f,markers:v,groundLine:p,seaLevel:x,format:w,"aria-label":h}){const c=d.useRef(null),[g,k]=d.useState(i);d.useEffect(()=>{if(!s)return;const R=c.current;if(!R)return;const N=()=>{const ee=R.clientHeight;ee>0&&k(ee)};N();const D=new ResizeObserver(N);return D.observe(R),()=>D.disconnect()},[s]);const $=s?g:i,j=ln(t),{shown:y,held:E,caption:u,band:M}=j,{anchor:I,tip:b}=mr(u),S=y?.magnitude??Number.NaN,C=Number.isFinite(S)?y:null,O=r.magnitude,G=o.magnitude,A=G-O,_=Number.isFinite(S)?S:O,L=A>0?Math.max(O,Math.min(G,_)):O,F=C!=null,P=$t(o,{format:w}),Y=C==null?de:Ze({magnitude:_,unit:C.unit},{format:P.rung}),H=R=>Ze(R),V=[...(v??[]).flatMap(R=>R.label===void 0?[]:[R.bounds===void 0?`${R.label} ${H(R.value)}`:`${R.label} ${H(R.value)}, between ${H(R.bounds.lo)} and ${H(R.bounds.hi)}`]),...(f??[]).flatMap(R=>R.label===void 0?[]:[`${R.label} zone ${H(R.from.min(R.to))} to ${H(R.from.max(R.to))}`]),...p===void 0?[]:[`ground ${H(p)}`],...x===void 0?[]:[`sea level ${H(x)}`]],W=C==null||M===null?null:$r(M,C.unit)??null,U=Math.max(0,$-he-Rs),q=R=>{if(!(A>0))return he+U;const N=Math.max(0,Math.min(1,(R-O)/A));return he+(1-N)*U},T=R=>q(R.magnitude),B=he,Re=he+U,ne=e==="right",z=ne?a-Xt-X:Xt,me=ne?z+X+6:z-6,dt=ne?"start":"end",ut=(R,N)=>{const D=T(R),ee=R.greaterThan(o)?-1:R.lessThan(r)?1:0,ge=z-4,Ie=z+X+4,Oe=z+X/2;return n.jsxs("g",{"data-level":N?"sea":"ground",children:[n.jsx("line",{x1:ge,y1:D,x2:Ie,y2:D,stroke:N?"var(--color-info-mark)":"var(--color-text-primary)",strokeWidth:N?1.5:2,strokeDasharray:N?"3 2":void 0}),ee!==0&&n.jsx("polygon",{"data-off-scale":"true",points:`${Oe-4},${D-ee*2} ${Oe+4},${D-ee*2} ${Oe},${D+ee*4}`,fill:N?"var(--color-info-mark)":"var(--color-text-primary)"})]})},ze=[],Se=l?.magnitude??0;if(Se>0&&A>0){const R=Math.ceil(O/Se),N=Math.floor(G/Se+1e-9);for(let D=R;D<=N;D++)ze.push(D===0?0:D*Se)}const Fn=Ss(ze,P,R=>$t(o,{format:w,decimals:R})),ve=q(L),Fe=R=>U>0?(he+U-R)/U:0,ft=W!==null&&qe(Fe(ve),[Fe(T(W.lo)),Fe(T(W.hi))],vr())?W:null;return n.jsxs(Is,{ref:c,...br(j),...I,...F?{role:"meter","aria-label":wt(h,u),...bt(u),"aria-valuenow":L,"aria-valuemin":O,"aria-valuemax":G,"aria-valuetext":V.length===0?Y:`${Y}; ${V.join("; ")}`}:{role:"img","aria-label":wt(`${h}: ${Y}`,u),...bt(u)},style:s?{height:"100%"}:void 0,children:[n.jsxs("svg",{width:a,height:$,viewBox:`0 0 ${a} ${$}`,"aria-hidden":"true",style:s?{display:"block",fontFamily:"var(--font-family-mono)"}:{display:"block",fontFamily:"var(--font-family-mono)",maxWidth:"100%",height:"auto"},children:[n.jsx("rect",{x:z,y:B,width:X,height:U,rx:2,fill:"var(--color-surface-raised)"}),f?.map(R=>{const N=T(R.from.max(R.to)),D=T(R.from.min(R.to)),ee=Math.max(0,D-N);return n.jsx("g",{children:n.jsx("rect",{x:z,y:N,width:X,height:ee,fill:R.color??"var(--color-warn-mark)",opacity:.55})},`zone-${D}-${N}-${R.label??""}`)}),x!==void 0&&A>0&&ut(x,!0),p!==void 0&&A>0&&ut(p,!1),ze.map(R=>{const N=q(R),D=F&&Math.abs(N-Math.max(B+4,Math.min(Re-4,ve)))<Es;return n.jsxs("g",{children:[n.jsx("line",{x1:ne?z+X+4:z-4,y1:N,x2:ne?z+X:z,y2:N,stroke:"var(--color-border-subtle)",strokeWidth:1}),!D&&n.jsx("text",{x:me,y:N,textAnchor:dt,dominantBaseline:"middle",fontSize:8,fill:"var(--color-text-faint)",children:Fn.mark(R)})]},`tick-${R}`)}),v?.map(R=>{const{bounds:N}=R,D=T(R.value),ee=R.color??"var(--color-accent-fg)";return n.jsxs("g",{"data-marker":R.label,children:[n.jsx("line",{x1:z,y1:D,x2:z+X,y2:D,stroke:ee,strokeWidth:2,strokeDasharray:"2 2"}),n.jsx("polygon",{points:ne?`${z},${D} ${z-5},${D-3} ${z-5},${D+3}`:`${z+X},${D} ${z+X+5},${D-3} ${z+X+5},${D+3}`,fill:"none",stroke:ee,strokeWidth:1.5}),N!==void 0&&["lo","hi"].map(ge=>{const Ie=T(N[ge]);return n.jsx(xt,{end:ge,x1:z,y1:Ie,x2:z+X,y2:Ie},ge)})]},`marker-${D}-${R.label??""}`)}),ft!==null&&["lo","hi"].map(R=>{const N=T(ft[R]);return n.jsx(xt,{end:R,x1:z,y1:N,x2:z+X,y2:N},R)}),F&&n.jsxs(n.Fragment,{children:[n.jsx("line",{x1:z-6,y1:ve,x2:z+X+6,y2:ve,stroke:"var(--color-accent-fg)",strokeWidth:2}),n.jsxs("text",{x:ne?me+2:me-2,y:Math.max(B+4,Math.min(Re-4,ve)),textAnchor:dt,dominantBaseline:"middle",fontSize:11,fontWeight:"bold",fill:"var(--color-accent-fg)",children:[P.mark(_),E&&n.jsx(gr,{size:5})]})]}),!F&&n.jsx(xr,{x:ne?me+8:me-8,y:B+U/2,size:11,children:de}),P.symbol!==""&&n.jsx("text",{x:z+X/2,y:B-3,textAnchor:"middle",fontSize:8,fill:"var(--color-text-faint)",children:P.symbol})]}),b]})}const Is=m.div`
  display: block;
  max-width: 100%;
`;function _c(e){return e.command?n.jsx(Ls,{...e,command:e.command}):n.jsx(As,{...e})}const Ts=m.div`
  position: relative;
  width: 100%;

`,Cs=m.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--gap-related);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`;function Ls({label:e,value:t,command:r,unavailable:o,invalid:a,placeholder:i,maxLength:s,"data-testid":l}){const f=d.useId(),v=`${f}-invalid`,p=Me({command:r,unavailable:o}),[x,w]=d.useState(null),h=!p.control.isSent,c=p.control.isRefused||p.control.isLost;d.useEffect(()=>{c&&w(null)},[c]),d.useEffect(()=>{h&&!c&&w(k=>k===t?null:k)},[h,c,t]);const g=()=>{x===null||x===t||p.inert||p.send(x)};return n.jsxs(je,{children:[n.jsx($e,{htmlFor:f,children:e}),n.jsx(Z,{text:p.tip,children:n.jsxs(Ts,{children:[n.jsx(ke,{...p.edge,"aria-describedby":a==null?void 0:v,"aria-invalid":a==null?void 0:!0,"data-testid":l,id:f,maxLength:s,onBlur:g,onChange:k=>w(k.target.value),onKeyDown:k=>{k.key==="Enter"&&g()},placeholder:i,type:"text",value:x??t}),n.jsx(Cs,{"aria-hidden":"true",children:p.word}),n.jsx(se,{visuallyHidden:!0,children:p.announce})]})}),a!=null&&n.jsx(Pe,{id:v,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}function As({label:e,value:t,onChange:r,invalid:o,placeholder:a,maxLength:i,disabled:s,"data-testid":l}){const f=d.useId(),v=`${f}-invalid`;return n.jsxs(je,{children:[n.jsx($e,{htmlFor:f,children:e}),n.jsx(ke,{"aria-describedby":o==null?void 0:v,"aria-invalid":o==null?void 0:!0,"data-testid":l,disabled:s,id:f,maxLength:i,onChange:p=>r(p.target.value),placeholder:a,type:"text",value:t}),o!=null&&n.jsx(Pe,{id:v,children:n.jsx(re,{size:"xs",tone:"warn",children:o})})]})}const Ds=112;function Ns(e,t){try{return _e(e,1).in(t).magnitude}catch{return Number.NaN}}function Ps(e,t){let r=e;return t.map((o,a)=>{if(!Number.isFinite(o)||o===0)return 0;const i=a===t.length-1?r/o:Math.trunc(r/o);return r-=i*o,i})}function Ec({value:e,unit:t,onChange:r,label:o,rungs:a,range:i,rate:s,disabled:l}){const f=d.useId(),{shown:v,held:p,caption:x}=ln(e),w=p?n.jsx(pe,{caption:x,children:o}):o,h=i,c=v?v.magnitude:Number.NaN,[g,k]=d.useState({}),$=u=>g[u]??null,j=(u,M)=>k(I=>({...I,[u]:M})),y=s?n.jsxs(ae,{gap:"related-packed",children:[n.jsx(uo,{mode:"rate","aria-label":`${o} rate`,value:c,step:s.step,stepsPerSecond:s.stepsPerSecond,disabled:l||!Number.isFinite(c),format:Ge(t)?Os:void 0,width:Ge(t)?Ds:void 0,onChange:u=>r(ue(t,u))}),n.jsx(re,{level:"faint",size:"sm",children:`${s.step} ${zs(t)} / notch`})]}):null;if(Ge(t))return n.jsxs(Ae,{children:[n.jsx(Xe,{"aria-hidden":"true",children:w}),n.jsxs(ae,{gap:"related-dense",children:[n.jsx(Jo,{label:p&&x!==null?`${o}, ${x}`:o,value:Number.isFinite(c)?c:null,disabled:l,steps:s?[]:void 0,onChange:u=>r(ue(t,u))}),y]})]});if(a&&a.length>0){const u=a.map(b=>Ns(String(b),t));if(Fs(t,a))return n.jsxs(Ae,{children:[n.jsx(Xe,{id:`${f}-label`,children:w}),n.jsx(jn,{label:o,labelledBy:`${f}-label`,parts:zo(a.map(String),u),value:Number.isFinite(c)?c:null,disabled:l,onChange:b=>r(ue(t,b))}),y]});const M=Ps(c,u),I=(b,S)=>{const C=Ye(S);if(C===void 0){j(b,{text:S,against:M[b]});return}const O=M.map(A=>Number.isFinite(A)?A:0);O[b]=C;const G=O.reduce((A,_,L)=>Number.isFinite(u[L])?A+_*u[L]:A,0);j(b,{text:S,against:C}),r(ue(t,G))};return n.jsxs(Ae,{children:[n.jsx(Xe,{id:`${f}-label`,children:w}),n.jsx(Us,{role:"group","aria-labelledby":`${f}-label`,children:a.map((b,S)=>n.jsxs(Gs,{children:[n.jsx(Ys,{type:"number",disabled:l,"aria-label":`${o} ${String(b)}`,value:Kt($(S),M[S]),onChange:C=>I(S,C.target.value)}),n.jsx(Vt,{"aria-hidden":"true",children:String(b)})]},String(b)))}),y]})}const E=u=>{const M=Ye(u);j(0,{text:u,against:M??c}),M!==void 0&&r(ue(t,M))};return n.jsxs(Ae,{children:[n.jsx(Bs,{htmlFor:f,children:w}),n.jsxs(Ws,{children:[n.jsx(Nn,{id:f,type:"number",disabled:l,min:h?.min,max:h?.max,step:h?.step,value:Kt($(0),c),onChange:u=>E(u.target.value)}),n.jsx(Vt,{"aria-hidden":"true",children:t})]}),h?n.jsx(fs,{disabled:l,"aria-label":`${o} slider`,min:h.min,max:h.max,step:h.step??(h.max-h.min)/100,value:Number.isFinite(c)?c:h.min,onChange:u=>r(ue(t,Ye(u.target.value)??h.min))}):null,y]})}function Kt(e,t){return e!==null&&Object.is(e.against,t)?e.text:Number.isFinite(t)?String(Hs(t)):""}function zs(e){return cn(e)??e}function Fs(e,t){return e==="s"&&t.every(r=>["y","d","h","min","s"].includes(String(r)))}function Ge(e){return cn(e)==="s"}function Os(e){if(!Number.isFinite(e))return"";const{day:t,hour:r,minute:o,second:a}=qo(e),i=s=>String(s).padStart(2,"0");return`D${t} ${i(r)}:${i(o)}:${i(a)}`}function Ye(e){const t=Number.parseFloat(e);return Number.isFinite(t)&&/\d/.test(e)?t:void 0}function Hs(e){return Number.isFinite(e)?Math.round(e*1e6)/1e6:0}const Ae=m.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,Dn=`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-dim);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
`,Bs=m.label`
  ${Dn}
`,Xe=m.span`
  ${Dn}
`,Ws=m.div`
  display: grid;
  grid-template-columns: 1fr 4ch;
  align-items: center;
  gap: var(--gap-value-tag);
`,Nn=m.input`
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
`,Vt=m.span`
  white-space: nowrap;
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,Us=m.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-unit-parts);
`,Gs=m.div`
  display: grid;
  grid-template-columns: minmax(4em, 1fr) auto;
  align-items: center;
  gap: var(--gap-unit-suffix);
  flex: 1 1 4.5em;
`,Ys=m(Nn)`
  width: 100%;
`,Xs=200;function qt(e={}){const t=e.quietMs??Xs;let r=null,o=Number.NEGATIVE_INFINITY,a=!0;return{wheel(i,s){return(r===null||i-o>t)&&(r=s&&a?"diagram":"page"),o=i,r},pageScrolled(){a=!1},pointerMovedInside(){a=!0},yieldToPage(){r="page"},get owner(){return r}}}const Ks=16,Vs=400,Jt=120,qs=Math.log(1.15)/100,Js=.01;function Zs(e,t,r){const o=t===1?e*Ks:t===2?e*Vs:e,a=Math.max(-Jt,Math.min(Jt,o)),i=r&&Math.abs(o)<40?Js:qs;return Math.exp(-a*i)}function Qs(e,t,r={}){const{quietMs:o}=r,a=d.useRef(qt({quietMs:o}));d.useEffect(()=>{a.current=qt({quietMs:o})},[o]);const[i,s]=d.useState(null);d.useEffect(()=>{e.current!==i&&s(e.current)}),d.useEffect(()=>{if(!i||!t)return;const l=c=>c instanceof Node&&i.contains(c);let f=null;const v=(c,g)=>f!==null&&(Math.abs(c-f.x)>=1||Math.abs(g-f.y)>=1),p=c=>{f={x:c.clientX,y:c.clientY},!(c.ctrlKey||c.metaKey)&&a.current.wheel(performance.now(),l(c.target))},x=c=>{const g=v(c.clientX,c.clientY);f={x:c.clientX,y:c.clientY},g&&l(c.target)&&a.current.pointerMovedInside()},w=c=>{const g=c.target;(g===document||g instanceof Node&&g.contains(i))&&a.current.pageScrolled()},h=c=>{const g=c.ctrlKey||c.metaKey;if(!g&&a.current.owner!=="diagram")return;const k=i.getBoundingClientRect(),$=Zs(c.deltaY,c.deltaMode,g);if(t($,c.clientX-k.left,c.clientY-k.top)===!1&&!g){a.current.yieldToPage();return}c.preventDefault()};return window.addEventListener("wheel",p,{capture:!0,passive:!0}),window.addEventListener("pointermove",x,{capture:!0,passive:!0}),window.addEventListener("scroll",w,{capture:!0,passive:!0}),i.addEventListener("wheel",h,{passive:!1}),()=>{window.removeEventListener("wheel",p,{capture:!0}),window.removeEventListener("pointermove",x,{capture:!0}),window.removeEventListener("scroll",w,{capture:!0}),i.removeEventListener("wheel",h)}},[i,t])}const el="Arrow keys pan, + and - zoom, 0 resets",tl=.15,Zt=1.25,nl={zoom:1,panX:0,panY:0};function Rc(e={}){const{home:t=nl,zoomAbout:r="pointer",panThreshold:o=3,enabled:a=!0}=e,[i,s]=d.useState(t),l=d.useRef({camera:i,options:e,home:t});l.current={camera:i,options:e,home:t};const f=d.useRef(null),v=e.elementRef??f,p=d.useCallback(()=>{const _=v.current?.getBoundingClientRect();return{w:_?.width??0,h:_?.height??0}},[]),x=d.useCallback(_=>{const{constrain:L}=l.current.options,F=p(),P=L&&F.w>0&&F.h>0?L(_,F):_;return l.current.camera=P,s(P),P},[p]),w=d.useCallback(_=>{x(typeof _=="function"?_(l.current.camera):_)},[x]),h=d.useCallback((_,L,F)=>{const P=l.current.camera,{minZoom:Y=.1,maxZoom:H=50}=l.current.options,V=typeof Y=="function"?Y(P):Y,W=Math.max(Math.min(V,P.zoom),Math.min(Math.max(H,P.zoom),P.zoom*_));if(W===P.zoom)return!1;const{w:U,h:q}=p();if(r==="centre")x({...P,zoom:W});else{const T=(L-U/2)/P.zoom+P.panX,B=(F-q/2)/P.zoom+P.panY;x({zoom:W,panX:T-(L-U/2)/W,panY:B-(F-q/2)/W})}return l.current.options.onManualMove?.("zoom"),!0},[x,p,r]);Qs(v,d.useMemo(()=>a?h:null,[a,h]));const c=d.useCallback(()=>{l.current.options.onManualMove?.("reset"),x(l.current.home)},[x]),g=d.useCallback(_=>{const{w:L,h:F}=p();h(_,L/2,F/2)},[p,h]),[k,$]=d.useState(null),j=d.useRef(new Map),y=d.useRef(null),E=d.useRef(null),u=d.useRef(null),M=d.useRef(!1),[I,b]=d.useState(!1),S=d.useCallback(_=>{if(l.current.options.enabled!==!1&&!(_.pointerType==="mouse"&&_.button!==0)){if(j.current.set(_.pointerId,{x:_.clientX,y:_.clientY}),j.current.size===2){const[L,F]=[...j.current.values()];y.current=null,E.current=Math.hypot(L.x-F.x,L.y-F.y);return}M.current=!1,u.current={x:_.clientX,y:_.clientY},y.current={x:_.clientX,y:_.clientY},E.current=null}},[]),C=d.useCallback(_=>{if(!j.current.has(_.pointerId))return;if(_.pointerType==="mouse"&&_.buttons===0){j.current.delete(_.pointerId),j.current.size===0&&(y.current=null,u.current=null,E.current=null,b(!1));return}if(j.current.set(_.pointerId,{x:_.clientX,y:_.clientY}),j.current.size>=2){const[V,W]=[...j.current.values()],U=Math.hypot(V.x-W.x,V.y-W.y),q=E.current;if(E.current=U,q===null||q===0)return;const T=v.current?.getBoundingClientRect();M.current=!0,h(U/q,(V.x+W.x)/2-(T?.left??0),(V.y+W.y)/2-(T?.top??0));return}const L=u.current,F=y.current;if(!L||!F||!M.current&&Math.hypot(_.clientX-L.x,_.clientY-L.y)<o)return;M.current||(M.current=!0,b(!0),_.currentTarget.setPointerCapture?.(_.pointerId));const P=_.clientX-F.x,Y=_.clientY-F.y;y.current={x:_.clientX,y:_.clientY};const H=l.current.camera;l.current.options.onManualMove?.("pan"),x({...H,panX:H.panX-P/H.zoom,panY:H.panY-Y/H.zoom})},[x,o,h]),O=d.useCallback(_=>{if(j.current.delete(_.pointerId),_.currentTarget.releasePointerCapture?.(_.pointerId),j.current.size===1){const[L]=[...j.current.values()];y.current={...L},u.current={...L},E.current=null;return}j.current.size===0&&(y.current=null,u.current=null,E.current=null,b(!1))},[]),G=d.useCallback(_=>{if(l.current.options.enabled===!1||_.target!==_.currentTarget||_.ctrlKey||_.metaKey||_.altKey)return;const L=l.current.camera,{w:F,h:P}=p(),Y=(H,V)=>{const W=(H==="panX"?F:P)/L.zoom;l.current.options.onManualMove?.("pan"),x({...L,[H]:L[H]+V*W*tl})};switch(_.key){case"ArrowLeft":Y("panX",-1);break;case"ArrowRight":Y("panX",1);break;case"ArrowUp":Y("panY",-1);break;case"ArrowDown":Y("panY",1);break;case"+":case"=":g(Zt);break;case"-":case"_":g(1/Zt);break;case"0":c();break;default:return}_.preventDefault()},[x,c,p,g]);return{camera:i,setCamera:w,reset:c,zoomBy:g,viewportProps:{ref:v,tabIndex:0,role:"group",onPointerDown:S,onPointerMove:C,onPointerUp:O,onPointerCancel:O,onFocus:_=>{_.target===_.currentTarget&&_.currentTarget.matches(":focus-visible")&&$(el)},onBlur:()=>$(null),onKeyDown:G,style:{touchAction:"none",cursor:I?"grabbing":"grab"}},didPan:()=>M.current,isDragging:I,hint:k}}const Qt="(prefers-reduced-motion: reduce)";function Sc(){const[e,t]=d.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia(Qt).matches);return d.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const r=window.matchMedia(Qt),o=()=>t(r.matches);return o(),r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[]),e}const Pn=d.createContext(null);function Ic({widget:e,scope:t,children:r}){const o=d.useMemo(()=>({widget:e,scope:t}),[e,t]);return n.jsx(Pn.Provider,{value:o,children:r})}function Tc(e){const t=d.useContext(Pn);if(!(!t||t.widget!==e))return t.scope}function Cc(e){if(e.length===0)return[];const t=[[e[0]]];for(let r=1;r<e.length;r++)al(e[r-1],e[r])?t.push([e[r]]):t[t.length-1].push(e[r]);return t}function Lc(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];let i=a[0],s=a[0];for(let l=1;l<e.length;l++){const f=a[l-1],v=f+zn(e[l].x-f,t);a.push(v),v<i&&(i=v),v>s&&(s=v)}return rl(i,s,r,o,t).map(l=>e.map((f,v)=>({...f,x:a[v]+l})))}function Ac(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];for(let s=1;s<e.length;s++){const l=a[s-1];a.push(l+zn(e[s].x-l,t))}const i=new Map;for(let s=0;s<e.length;s++){const l=[a[Math.max(0,s-1)],a[s],a[Math.min(e.length-1,s+1)]],f=Math.min(...l),v=Math.max(...l);if(!Number.isFinite(f)||!Number.isFinite(v))continue;const p=Math.ceil((r-v)/t),x=Math.floor((o-f)/t);for(let w=p;w<=x;w++){let h=i.get(w);h||(h={runs:[],last:-2},i.set(w,h));const c={...e[s],x:a[s]+w*t+0};h.last===s-1&&h.runs.length>0?h.runs[h.runs.length-1].push(c):h.runs.push([c]),h.last=s}}return[...i.keys()].sort((s,l)=>s-l).flatMap(s=>i.get(s)?.runs??[])}function rl(e,t,r,o,a){if(!(a>0)||!Number.isFinite(e)||!Number.isFinite(t))return[];const i=Math.ceil((r-t)/a),s=Math.floor((o-e)/a),l=[];for(let f=i;f<=s;f++)l.push(f*a+0);return l}function zn(e,t){const r=t/2;return((e+r)%t+t)%t-r}function al(e,t){const r=en(e),o=en(t),a=il(r,o);if(a===0)return!1;const i=tn(ol(r,o));if(i===null||Math.asin(Math.min(1,Math.abs(i[2])))>=a)return!1;const l=[0,0,e.lat+t.lat>=0?1:-1],f=tn(sl(l,i));if(f===null)return!1;const v=we(r,o);return we(r,f)>v&&we(o,f)>v}function en({lat:e,lon:t}){const r=e*Math.PI/180,o=t*Math.PI/180,a=Math.cos(r);return[a*Math.cos(o),a*Math.sin(o),Math.sin(r)]}function we(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function ol(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function il(e,t){return Math.acos(Math.max(-1,Math.min(1,we(e,t))))}function sl(e,t){const r=we(e,t);return[e[0]-r*t[0],e[1]-r*t[1],e[2]-r*t[2]]}function tn(e){const t=Math.hypot(e[0],e[1],e[2]);return t<1e-12?null:[e[0]/t,e[1]/t,e[2]/t]}export{sc as $,Ml as A,Rl as B,Il as C,zl as D,Ul as E,Ya as F,Xl as G,Kl as H,Xr as I,uo as J,bn as K,Jl as L,oc as M,Vl as N,si as O,lc as P,Zl as Q,cc as R,Po as S,No as T,dc as U,uc as V,xn as W,xc as X,wn as Y,Io as Z,fc as _,So as a,Do as a0,Ao as a1,hc as a2,pc as a3,mc as a4,vc as a5,Ro as a6,gc as a7,_n as a8,yc as a9,Qs as aA,Tc as aB,ic as aC,Zs as aD,Lc as aE,Ac as aF,Cl as aa,fs as ab,ms as ac,jc as ad,$c as ae,kc as af,nc as ag,Mc as ah,Co as ai,_c as aj,Ci as ak,Ec as al,Ic as am,Tl as an,Yr as ao,oa as ap,qt as aq,La as ar,Gl as as,bc as at,rl as au,wc as av,Cc as aw,Rc as ax,Sc as ay,Ll as az,Lo as b,_l as c,El as d,ac as e,Sl as f,hn as g,Al as h,Dl as i,Nl as j,Pl as k,Fl as l,Ol as m,Hl as n,Bl as o,Wl as p,Yl as q,rc as r,ql as s,te as t,tc as u,To as v,ec as w,Ql as x,Jo as y,ni as z};
