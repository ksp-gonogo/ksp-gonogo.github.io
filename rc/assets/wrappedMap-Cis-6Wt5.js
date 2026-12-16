import{j as n}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{r as d}from"./ext-react-C0MU9AHG.js";import p,{css as J,keyframes as On,createGlobalStyle as Hn}from"./ext-styled-components-DeiMR9EC.js";import{r as nn,e as Bn,b as Ke,g as Ve,N as Gn,m as Wn,n as Un,C as Yn,t as ht}from"./TinyEssentials-B4qwvT4v.js";import{E as ot,ci as it,bb as Z,ab as le,ch as ye,c2 as Ne,n as Xn,F as je,m as $e,y as ke,bd as Kn,c9 as pt,cj as Vn,a2 as oe,bc as K,bK as mt,ck as qn,bN as Jn,aR as vt,az as pe,b9 as st,cf as Zn,cl as rn,cg as gt,g as Qn,b_ as ce,e as ie,a0 as er,cm as tr,cn as nr,bP as rr,au as ar,W as or,ba as re,co as ir,$ as an,c1 as Me,aJ as sr,aj as lr,bI as qe,bW as cr,bV as dr,b6 as ur,X as fr,l as Pe,B as on,I as Je,i as hr,cp as lt,c0 as sn,bS as pr,bA as mr,c7 as xt,aF as vr,cq as gr,c8 as bt,bH as wt}from"./Modal-7vgAdRem.js";import{ef as He,eq as yt,e5 as _e,cg as xr,fT as br,gx as wr,eo as Ee,e4 as jt,af as yr,g9 as ue,fS as ln}from"./context-CQeOeWQO.js";import"./ksp-enum-names-WX5K2mzl.js";import"./logger-2_QM1wvD.js";import"./use-command-mqA7mnf6.js";import{V as se,N as de,B as Ze,X as cn,Y as jr,G as $r,i as ae,Z as kr,T as Mr,_ as ct,t as _r,q as Er,H as Rr,h as Sr,r as dn,w as $t,d as Ir}from"./contributionsRead-Cwvh2FHY.js";import{a as Tr,r as Cr,b as Lr}from"./Notice-vE_IF6rQ.js";import{r as Ar}from"./ext-react-dom-DVisZhm3.js";import{l as Dr}from"./plan-Dhv-E9F2.js";import"./use-transmissions-B_zCvJ3U.js";import"./provider-patches-k3i4QB1z.js";import{r as Nr}from"./control-frame-to-read-frame-CrYkl6XG.js";import{d as xe,a as Pr,e as zr}from"./resource-transfer-Bu3_WE8v.js";function El({items:e,onSelect:t,onDismiss:r,"aria-label":o,style:a,header:i,footer:s,emptyLabel:l="No actions",otherLabel:u="Other"}){const v=d.useRef(null),m=d.useId(),[x,b]=d.useState(0),f=nn(e,u),c=f.flatMap(([,$])=>$),h=c.length;d.useEffect(()=>{const $=v.current;if(!$)return;if(h===0){$.focus();return}$.querySelectorAll('[role="menuitem"]')[x]?.focus()},[x,h]),d.useEffect(()=>{const $=w=>{const j=v.current;j&&w.target instanceof Node&&!j.contains(w.target)&&r()};return document.addEventListener("pointerdown",$),()=>document.removeEventListener("pointerdown",$)},[r]);const M=d.useCallback($=>{if($.key==="Escape"){$.stopPropagation(),r();return}if($.key==="Tab"){r();return}if(c.length!==0)switch($.key){case"ArrowDown":$.preventDefault(),b(w=>Math.min(w+1,c.length-1));break;case"ArrowUp":$.preventDefault(),b(w=>Math.max(w-1,0));break;case"Home":$.preventDefault(),b(0);break;case"End":$.preventDefault(),b(c.length-1);break}},[c.length,r]);return n.jsxs(Wr,{ref:v,role:h>0?"menu":void 0,"aria-label":o,onKeyDown:M,tabIndex:-1,style:a,children:[i,c.length===0?n.jsx(ot,{layout:"fill",children:l}):f.map(([$,w],j)=>n.jsxs("div",{...f.length>1?{role:"group","aria-labelledby":`${m}-group-${j}`}:{role:"none"},children:[f.length>1?n.jsx(Ur,{id:`${m}-group-${j}`,"aria-hidden":"true",children:$}):null,w.map(E=>{const k=c.indexOf(E);if(E.command)return n.jsx(Hr,{item:E,command:E.command,tabIndex:k===x?0:-1,onFocus:()=>b(k),onSelect:t},E.key);const g=E.disabled||E.unavailable!==void 0;return n.jsx(Or,{tip:Fr(E),children:n.jsx(un,{type:"button",role:"menuitem","aria-label":E["aria-label"],"data-predicted":E.advise?"at-risk":void 0,"aria-disabled":g||void 0,$disabled:g,tabIndex:k===x?0:-1,onFocus:()=>b(k),onClick:()=>{g||t(E.key)},children:E.label})},E.key)})]},$)),s]})}function Fr(e){return e.advise?`Likely to be refused: ${e.advise}.`:e.unavailable??e.tip}function Or({tip:e,children:t}){return e?n.jsx(Z,{text:e,children:t}):t}function Hr({item:e,command:t,tabIndex:r,onFocus:o,onSelect:a}){const i=it({command:t,unavailable:e.unavailable,advise:e.advise}),{control:s}=i,l=d.useRef(!1),u=s.command.handle.railed===!0,v=e.confirmLabel!==void 0;d.useEffect(()=>{l.current&&!u&&!s.isSent&&(l.current=!1,a(e.key))},[s.isSent,u,a,e.key]);const m=i.word??(s.isArmed?e.confirmLabel:null);return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip??e.tip,children:n.jsxs(un,{type:"button",role:"menuitem","aria-label":e["aria-label"],"aria-disabled":e.disabled||i.inert||void 0,$disabled:e.disabled||i.inert,tabIndex:r,onFocus:o,"data-command-edge":i.edge["data-command-edge"],"data-command-phase":i.edge["data-command-phase"],"data-stream":i.edge["data-stream"],"data-predicted":i.edge["data-predicted"],onClick:()=>{if(e.disabled||i.inert)return;const x=s.isArmed;s.press(v),!(v&&!x)&&(u?a(e.key):l.current=!0)},children:[n.jsx(Br,{children:e.label}),n.jsx(Gr,{"aria-hidden":"true",children:m})]})}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}const Br=p.span`
  flex: 1;
`,Gr=p.span`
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
`,Wr=p.div`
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
`,Ur=p.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  padding: var(--inset-menu-group-label);
`,un=p.button`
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
`;function Rl({settings:e,values:t,onChange:r}){return e.length===0?null:n.jsx(n.Fragment,{children:e.flatMap(o=>o.fields.map(a=>{const s=t?.[o.namespace]?.[a.key]??a.default,l=a.label??a.key,u=`augment-setting-${o.namespace}-${a.key}`;return a.type===He.Bool?n.jsx(Xn,{children:n.jsx(Bn,{checked:!!s,onChange:v=>r(o.namespace,a.key,v),label:l})},`${o.namespace}.${a.key}`):n.jsxs(je,{children:[n.jsx($e,{htmlFor:u,children:l}),n.jsx(ke,{id:u,type:a.type===He.Number?"number":"text",value:s===void 0?"":String(s),onChange:v=>{const m=v.target.value;if(a.type!==He.Number){r(o.namespace,a.key,m);return}if(m===""){r(o.namespace,a.key,void 0);return}const x=Number(m);Number.isFinite(x)&&r(o.namespace,a.key,x)}})]},`${o.namespace}.${a.key}`)}))})}function Sl({fallback:e,gap:t="related-dense",children:r,...o}){return n.jsxs(n.Fragment,{children:[n.jsx(fn,{$gap:t,...o,children:r}),n.jsx(Yr,{children:e})]})}const fn=p.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>se[e]};
`,Yr=p.div`
  ${fn}:not(:empty) + & {
    display: none;
  }
`,kt=12,Te=8;function Xr(e,t,r){return{left:Mt(e.x,t.w,r.w),top:Mt(e.y,t.h,r.h)}}function Mt(e,t,r){const o=e+kt;if(o+t<=r-Te)return o;const a=e-kt-t;return a>=Te?a:Math.max(Te,r-Te-t)}const Kr="–";function Il({min:e,max:t,wrapsAt:r,className:o,...a}){const i=yt(e),s=yt(t);return e==null||t==null||i===null||s===null?n.jsx(De,{className:o,children:de}):r!==void 0&&Math.abs(s-i)>=r/2?n.jsx(De,{className:o,children:"(precesses)"}):n.jsx(Kn,{of:e.unit,separate:!0,...a,children:n.jsx(Vr,{min:e,max:t,className:o})})}function Vr({min:e,max:t,className:r}){const o=pt(e);return pt(t),Vn(e)?n.jsx(De,{className:r,children:n.jsxs(Jr,{children:[n.jsx("span",{"aria-hidden":"true",children:"~"}),n.jsx(oe,{children:"approximately "}),n.jsx(K,{value:e})]})}):n.jsxs(De,{className:r,children:[n.jsx("span",{"aria-hidden":"true",children:n.jsx(K,{value:e,hideUnitInGroup:!0})}),n.jsx(oe,{children:Ze(e,o)}),n.jsx(qr,{"aria-hidden":"true",children:Kr}),n.jsx(oe,{children:" to "}),n.jsx(K,{value:t})]})}const De=p.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-figure-parts);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,qr=p.span`
  color: var(--color-text-faint);
`,Jr=p.span`
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
`,Zr={app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"};function Tl({surface:e,pad:t,bordered:r=!1,radius:o,children:a,...i}){return n.jsx(Qr,{$surface:e,$pad:t,$bordered:r,$radius:o,...i,children:a})}const Qr=p.div`
  ${({$surface:e})=>e&&`background: ${Zr[e]};`}
  ${({$bordered:e})=>e&&"border: var(--border-width-hairline) solid var(--color-border-subtle);"}
  ${({$radius:e})=>e&&`border-radius: ${cn[e]};`}
  ${({$pad:e})=>e&&`padding: var(${jr[e]});`}
`,hn=d.forwardRef(function({equalWidth:t=!0,gap:r,children:o,...a},i){return n.jsx(ea,{ref:i,$equalWidth:t,$gap:r,...a,children:o})}),ea=p.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${({$equalWidth:e})=>e?"1fr":"auto"};
  align-items: stretch;
  width: max-content;
  max-width: 100%;
  gap: ${({$gap:e})=>e?se[e]:"var(--gap-related)"};
`,ta="3px",na=p(Lr)`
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
      height: ${ta};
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
`;function ra({tone:e,dimmed:t,identityColor:r,standalone:o,...a}){return Cr(na,{...a,$tone:e,$dimmed:t,$identityColor:r,$standalone:o})}const Cl=Object.assign(ra,Tr);function Ll(e,t){if(!t)return{disabled:!1,disabledReason:void 0,predictedOutcome:void 0,tip:void 0};const r=`${t.charAt(0).toUpperCase()}${t.slice(1)}`;return e.gateStopsPress===!0?{disabled:!0,disabledReason:r,predictedOutcome:void 0,tip:void 0}:{disabled:!1,disabledReason:void 0,predictedOutcome:"at-risk",tip:`Likely to be refused: ${t}.`}}function Al({oneWaySeconds:e,delayReading:t,className:r}){const o=_e("s",e);return n.jsxs(aa,{className:r,role:"group","aria-label":"Signal delay",children:["one-way ~",n.jsx(K,{value:qn(o,t),...o.lessThan(60)?{scale:"never",decimals:1}:{}})]})}const aa=p.div`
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
`;function Dl(e){const t=Jn(),r=d.useId(),o=e!==null;d.useEffect(()=>{if(!(!t||!e))return t.register({id:r,...e})},[t,r,o]),d.useEffect(()=>{!t||!e||t.update(r,e)},[t,r,e])}function oa(e,t,r){return Math.abs(e-t)<r/10}function ia({commanded:e,expected:t,lastSeen:r,step:o}){const a=(l,u)=>l!=null&&u!=null&&oa(l,u,o),i=r??null;return{expected:t!=null&&!a(t,e)&&!a(t,i)?t:null,lastSeen:i,onCommanded:a(i,e)}}function pn({kind:e}){return n.jsx("svg",{"aria-hidden":"true",width:Et,height:Et,viewBox:"0 0 16 16",style:{display:"block",overflow:"visible"},children:e==="held"?n.jsx("rect",{x:"2",y:"2",width:"12",height:"12",style:Rt.held}):n.jsx("polygon",{points:"8,1.5 14.8,14 1.2,14",style:Rt.modelled})})}function _t({kind:e,caption:t,left:r}){return n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,style:{...da,left:r},children:[n.jsx(pn,{kind:e}),n.jsx(oe,{children:t})]})}function Be({kind:e,caption:t,main:r=!1,children:o}){return r?n.jsx(pe,{kind:e,caption:t,"data-role":e==="modelled"?"expected":"last-seen","data-held":e==="held"?"":void 0,children:o}):n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,"data-held":e==="held"?"":void 0,style:fa,children:[n.jsx(pn,{kind:e}),o,n.jsxs(oe,{"data-unit-currency":"",children:[", ",t]})]})}const sa={display:"flex",alignItems:"center",gap:"var(--gap-related)"},la={flex:1,position:"relative",display:"flex",alignItems:"center"},ca={width:"100%"},da={position:"absolute",top:"50%",transform:"translate(-50%, -50%)",display:"flex",pointerEvents:"none"},Et=16,Rt={held:{fill:vt.held.color,stroke:"var(--color-surface-app)",strokeWidth:3,paintOrder:"stroke"},modelled:{fill:vt.modelled.color,stroke:"var(--color-surface-app)",strokeWidth:3,strokeLinejoin:"round",paintOrder:"stroke"}},ua={fontSize:"var(--font-size-compact)",color:"var(--color-text-primary)",fontVariantNumeric:"tabular-nums",minWidth:"36px",textAlign:"right"},fa={display:"inline-flex",alignItems:"center",gap:"var(--gap-figure-parts)",fontSize:"var(--font-size-caption)",color:"var(--color-text-faint)"};function Nl({at:e,atAspect:t,narrow:r,wide:o,children:a,...i}){return n.jsx(pa,{$query:ha(e,t),$narrow:r,$wide:o,...i,children:a})}function ha(e,t){const r=[e===void 0?void 0:`(min-width: ${e}px)`,t===void 0?void 0:`(aspect-ratio >= ${t})`].filter(o=>o!==void 0);return r.length===0?void 0:r.join(" and ")}const pa=p.div`
  ${({$narrow:e})=>e}
  ${({$query:e,$wide:t})=>e===void 0?"":J`
          @container ${e} {
            ${t}
          }
        `}
`;function Pl({slot:e,component:t,filter:r}){const o=$r(e),a=r?o.filter(r):o;return a.length===0?null:n.jsx(t,{entries:a})}function zl({label:e,children:t,...r}){return n.jsxs(ga,{"data-control-line":"",...r,children:[n.jsx(Ke,{children:e}),n.jsx(xa,{children:t})]})}function Fl({children:e,...t}){return n.jsx(ma,{...t,children:n.jsx(va,{children:e})})}const ma=p.div`
  container-type: inline-size;
  min-width: 0;
`,va=p.div`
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
`,ga=p.div`
  display: grid;
  grid-column: span 2;
  grid-template-columns: subgrid;
  align-items: center;
  min-width: 0;

  @container (max-width: 11rem) {
    grid-column: 1 / -1;
    row-gap: var(--gap-related-dense);
  }
`,xa=p.div`
  display: flex;
  align-items: center;
  min-width: 0;
`;function Ol({label:e,lead:t,children:r,tone:o="neutral",aligned:a=!1,...i}){const s=d.useContext(mn);return n.jsxs(wa,{$aligned:a,$grouped:a&&s,...i,children:[n.jsx(ya,{children:e}),n.jsxs(ja,{$tone:o,children:[t,r]})]})}const mn=d.createContext(!1);function Hl({children:e,...t}){return n.jsx(ba,{...t,children:n.jsx(mn.Provider,{value:!0,children:e})})}const Qe="1.5ch",ba=p.div`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  column-gap: ${Qe};
  container-type: inline-size;
  min-width: 0;

  @container (max-width: 15rem) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 0.5em;
  }
`,wa=p.div`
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
`,ya=p.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,ja=p.span`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--gap-data-line);
  font-size: var(--font-size-value);
  font-variant-numeric: tabular-nums;
  min-width: 0;
  color: ${({$tone:e})=>st[e]};
`;function $a(e,t){return e.value!==void 0?n.jsx(K,{value:e.value(t)??null}):e.render(t)}function Bl({columns:e,rows:t,sections:r,rowKey:o,caption:a,empty:i,rowDetail:s,className:l}){const u=r??(t?[{id:"",title:null,rows:[...t]}]:[]),v=u.reduce((c,h)=>c+h.rows.length,0),[m,x]=d.useState(null),b=Zn(m),f=rn(m);return n.jsxs(ka,{className:l,children:[n.jsx(Ma,{ref:x,tabIndex:f,children:n.jsxs(_a,{children:[n.jsx(Ea,{children:a}),n.jsx("thead",{children:n.jsx("tr",{children:e.map(c=>n.jsx(Ra,{scope:"col",$align:c.align??"start",style:{width:c.width,minWidth:c.minWidth},children:c.header},c.key))})}),v===0&&i!==void 0&&n.jsx("tbody",{children:n.jsx("tr",{children:n.jsx(La,{colSpan:e.length,children:i})})}),u.map(c=>n.jsxs("tbody",{children:[c.title!==null&&c.title!==void 0&&n.jsx("tr",{children:n.jsx(Sa,{scope:"rowgroup",colSpan:e.length,children:c.title})}),c.rows.map(h=>{const M=o(h),$=s?.(h),w=$!=null&&$!==!1&&$!=="";return n.jsxs(d.Fragment,{children:[n.jsx(Ia,{$hasDetail:w,children:e.map(j=>n.jsx(Ta,{as:j.rowHeader?"th":void 0,scope:j.rowHeader?"row":void 0,$align:j.align??"start",children:$a(j,h)},j.key))}),w?n.jsx("tr",{children:n.jsx(Ca,{colSpan:e.length,children:$})}):null]},M)})]},c.id))]})}),n.jsx(gt,{$position:"left",$visible:b.left}),n.jsx(gt,{$position:"right",$visible:b.right})]})}const ka=p.div`
  position: relative;
  min-width: 0;
  margin-inline: calc(-1 * var(--bleed-inline));
`,Ma=p.div`
  display: flex;
  padding-inline: var(--bleed-inline);
  overflow-x: auto;
  min-width: 0;
  ${ye}
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`,_a=p.table`
  width: 100%;
  border-collapse: collapse;
  font-size: var(--font-size-compact);
`,Ea=p.caption`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,Ra=p.th`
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
`,Sa=p.th`
  text-align: start;
  background: var(--color-surface-raised);
  color: var(--color-text-muted);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  padding: var(--inset-table-section);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ia=p.tr`
  &:not(:last-child) > td,
  &:not(:last-child) > th {
    border-bottom: ${({$hasDetail:e})=>e?"none":"1px solid var(--color-border-subtle)"};
  }
`,Ta=p.td`
  text-align: ${({$align:e})=>e};
  font-weight: inherit;
  color: var(--color-text-primary);
  padding: var(--inset-table-cell);
  font-variant-numeric: tabular-nums;
  vertical-align: baseline;
`,Ca=p.td`
  padding: var(--inset-table-detail);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,La=p.td`
  color: var(--color-text-faint);
  font-style: italic;
  padding: var(--inset-table-empty);
`;function Aa(e){const t=e.reason;switch(t){case"beyond-horizon":return e.resolvesByWaiting?"NOT YET COMPUTED":"CANNOT MODEL";case"under-physics":case"model-inapplicable":case"contested":case"insufficient-history":return"CANNOT MODEL";case"frame-unavailable":return"FRAME UNAVAILABLE";case"input-absent":return null;default:return t}}function Gl({declined:e,layout:t="inline"}){return n.jsx(Z,{text:e.note,focusable:!0,children:n.jsx(ot,{role:"status",layout:t,children:Aa(e)??"NO DATA"})})}function Wl({label:e,children:t,"aria-label":r,className:o,variant:a="popover",panelHeight:i="cap",chevron:s=!0,asButton:l=!1,buttonSize:u="md",defaultOpen:v=!1,open:m,onOpenChange:x}){const[b,f]=d.useState(v),c=m??b,h=R=>{f(R),x?.(R)},M=d.useId(),$=d.useRef(null),[w,j]=d.useState(null),E=rn(w),k=a==="inline"&&s,g=typeof e=="function"?e(c):e,I={ref:$,type:"button","aria-expanded":c,"aria-controls":M,"aria-label":r,onClick:()=>h(!c)},y=n.jsxs(n.Fragment,{children:[g,k&&n.jsx(za,{$open:c,children:n.jsx(Qn,{size:"var(--icon-size-control)"})})]});return n.jsxs(Da,{className:o,$variant:a,onKeyDown:R=>{R.key==="Escape"&&c&&(h(!1),$.current?.focus())},children:[l?n.jsx(Pa,{...I,variant:"ghost",size:u,$inline:a==="inline",children:y}):n.jsx(Na,{...I,$variant:a,$align:a==="inline"&&!s?"end":"between",children:y}),c&&n.jsx(Fa,{ref:j,id:M,role:"group",tabIndex:E,$variant:a,$panelHeight:i,children:t})]})}const Da=p.div`
  position: relative;
  display: ${({$variant:e})=>e==="inline"?"flex":"inline-flex"};
  flex-direction: column;
  width: ${({$variant:e})=>e==="inline"?"100%":"auto"};
`,Na=p.button`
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
  ${ce}
`,Pa=p(ie)`
  ${({$inline:e})=>e&&J`
      align-self: flex-end;
    `}
`,za=p.span`
  display: inline-flex;
  flex-shrink: 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: transform var(--duration-base) var(--ease-standard);
  }
  transform: rotate(${({$open:e})=>e?90:0}deg);
`,Fa=p.div`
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
`;function Ul({space:e,...t}){return n.jsx(Oa,{$space:e,...t})}const Oa=p.hr`
  border: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  width: 100%;
  margin: ${({$space:e})=>e?`${se[e]} 0`:"0"};
`,Ha=160,Ba=24,Ga="...";function Yl({children:e,limit:t=Ha,subject:r,className:o}){const[a,i]=d.useState(!1),s=d.useId(),l=Wa(e,t);if(l===void 0)return n.jsx(n.Fragment,{children:e});const u=a?"Show less":"Show more";return n.jsxs(Ua,{className:o,children:[n.jsx("span",{id:s,children:a?e:`${l}${Ga}`})," ",n.jsx(Ya,{type:"button","data-expandable-toggle":"","aria-controls":s,"aria-expanded":a,"aria-label":r===void 0?void 0:`${u} of ${r}`,onClick:()=>i(v=>!v),children:u})]})}function Wa(e,t){if(e.length<=t+Ba)return;const r=e.lastIndexOf(" ",t);return r<=0?e.slice(0,t):e.slice(0,r)}const Ua=p.span`
  /* Long prose may carry a word wider than its column, and a broken word beats a sideways scroll. */
  overflow-wrap: break-word;
`,Ya=p(er)`
  /* Sits on the text's baseline as the paragraph's last word, so the cut and its undo read as one. */
  white-space: nowrap;
`;function Xl(e,t){const r=t.map(i=>i==null?null:xr(e,i.index)),o=r.length>0&&r.every(i=>i?.currency==="exact"),a=r.reduce((i,s)=>s?.currency!=="held"||s.asOfUt===null?i:i===null?s.asOfUt:Math.min(i,s.asOfUt),null);return i=>{const s=o?br(i):i;return a===null?s:{state:"held",value:s,asOfUt:_e("ut",a),grade:"held",reckoning:{status:"none"}}}}function Xa({anchor:e,style:t,children:r,...o}){const a=d.useContext(tr),[i,s]=d.useState(null),l=a??i,[u,v]=d.useState(null),[m,x]=d.useState(null),b=d.useRef(e);b.current=e;const f=d.useCallback(()=>{if(!u)return;const c=b.current,h=typeof c=="function"?c():c;if(!h)return;const M=u.getBoundingClientRect(),$=Xr(h,{w:M.width,h:M.height},{w:window.innerWidth,h:window.innerHeight});x(w=>w&&w.left===$.left&&w.top===$.top?w:$)},[u]);return d.useLayoutEffect(()=>{f();const c=b.current,h=typeof c=="function"?c():c,$=(h?document.elementFromPoint?.(h.x,h.y):null)?.closest(`[${nr}]`)??null;s(w=>w===$?w:$)}),d.useLayoutEffect(()=>{if(!u)return;const c=typeof ResizeObserver>"u"?null:new ResizeObserver(f);return c?.observe(u),window.addEventListener("resize",f),window.addEventListener("scroll",f,!0),()=>{c?.disconnect(),window.removeEventListener("resize",f),window.removeEventListener("scroll",f,!0)}},[u,f]),typeof document>"u"?null:Ar.createPortal(n.jsx(Ka,{ref:v,style:{...t,left:m?.left??0,top:m?.top??0,visibility:m===null?"hidden":t?.visibility},...o,children:r}),l??document.body)}const Ka=p.div`
  position: fixed;
  z-index: var(--z-dropdown);
`,Va=On`
  from { transform: translateX(0); }
  to { transform: translateX(var(--flow-stride)); }
`,qa=p.g`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${Va} 0.6s linear infinite;
  }
`;function Kl({stride:e,children:t}){return n.jsx(qa,{style:{"--flow-stride":`${e}px`},children:t})}function te({gap:e,inset:t=!1,wrap:r=!1,children:o,...a}){return n.jsx(Ja,{$gap:e,$inset:t,$wrap:r,...a,children:o})}const Ja=p.span`
  display: inline-flex;
  gap: ${({$gap:e})=>e?se[e]:"var(--gap-related)"};
  flex-shrink: ${({$wrap:e})=>e?1:0};
  ${({$wrap:e})=>e&&"flex-wrap: wrap; min-width: 0;"}
  ${({$inset:e})=>e&&"margin-left: var(--gap-inline-cluster);"}
`;function Vl({groups:e,label:t,labelHidden:r=!1,placeholder:o="Filter...",maxHeight:a="14rem",maxLines:i=4,emptyLabel:s="Nothing matches the filter",segment:l="filters"}){const u=rr({segment:l,label:t,placeholder:o}),v=e.flatMap(m=>{const x=m.items.filter(b=>u.matches(`${m.label} ${b.label} ${b.tags?.join(" ")??""} ${b.searchText??""}`));return x.length>0?[{...m,items:x}]:[]});return n.jsx(Za,{"data-label-hidden":r?"":void 0,children:n.jsx(ar,{filter:u,children:n.jsx(or,{framed:!0,maxHeight:a,"aria-label":t,children:n.jsx(ae,{gap:"related-compact",children:v.length===0?n.jsx(ot,{children:s}):v.map(m=>n.jsxs(ae,{gap:"related-dense",children:[n.jsx(re,{size:"xs",level:"muted",children:m.label}),n.jsx(Qa,{items:m.items,maxLines:i,unbounded:u.active})]},m.id))})})})})}const Za=p.div`
  &[data-label-hidden] label {
    ${ir}
  }
`;function Qa({items:e,maxLines:t,unbounded:r}){const[o,a]=d.useState(void 0),[i,s]=d.useState(!1),l=d.useRef(null),u=d.useRef(null),v=d.useRef(void 0),m=i||r,x=m||o===void 0?e:e.slice(0,o),b=e.length-x.length,f=e.map(h=>h.id).join("\0"),c=d.useRef(f);return d.useLayoutEffect(()=>{if(c.current!==f&&(c.current=f,o!==void 0)){a(void 0);return}const h=u.current;if(m||!h||!l.current?.clientWidth)return;const M=Array.from(h.children),$=[...new Set(M.map(w=>w.offsetTop))].sort((w,j)=>w-j);if(!($.length<=t))if(o===void 0){const w=$[t-1]??0,j=M.filter(E=>E.offsetTop<=w).length;a(Math.max(1,j-1))}else a(Math.max(0,o-1))}),d.useLayoutEffect(()=>{const h=l.current;if(m||!h||typeof ResizeObserver>"u")return;let M=h.clientWidth;const $=new ResizeObserver(()=>{h.clientWidth===0||h.clientWidth===M||(M=h.clientWidth,a(void 0))});return $.observe(h),()=>$.disconnect()},[m]),d.useLayoutEffect(()=>{if(!i||v.current===void 0)return;const h=u.current?.children[v.current];v.current=void 0,h instanceof HTMLElement&&h.focus()},[i]),n.jsx("div",{ref:l,children:n.jsx(te,{gap:"related-dense",wrap:!0,children:n.jsxs("span",{ref:u,style:{display:"contents"},children:[x.map(h=>n.jsx(ie,{variant:"ghost",onClick:h.onSelect,children:h.tags&&h.tags.length>0?n.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"var(--gap-glyph)"},children:[h.label,h.tags.map(M=>n.jsx(an,{label:M},M))]}):h.label},h.id)),b>0?n.jsx(ie,{variant:"ghost",onClick:()=>{v.current=x.length,s(!0)},children:`Show ${b} more`}):null]})})})}const eo=p.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>se[e]};

  &:has(> [data-headed-group-heading]:only-child) {
    display: none;
  }
`;function ql({heading:e,children:t,gap:r="related-compact"}){return n.jsxs(eo,{$gap:r,children:[e?n.jsx("div",{"data-headed-group-heading":"",children:e}):null,t]})}function Jl({action:e,below:t,resting:r,children:o,...a}){const i=e!=null&&e!==!1;return n.jsxs(no,{...a,children:[n.jsxs(to,{children:[r===void 0?null:n.jsx(et,{"data-gives-way":i||void 0,children:r}),i?n.jsx(tt,{children:e}):null,t==null||t===!1?null:n.jsx(nt,{children:t})]}),o]})}const to=p.div`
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
`,et=p.div`
  grid-area: 1 / 1;
  pointer-events: none;
  font-size: var(--font-size-compact);
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    display: none;
  }
`,tt=p.div`
  grid-area: 1 / 1;
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,nt=p.div`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,no=p.div`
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
`;function Zl(e){return n.jsx(ro,{...e})}const ro=p.span`
  display: none;
  @media (hover: none) {
    display: inline;
  }
`,St=12,ao=8,oo=120;function Ql({trigger:e,"aria-label":t,children:r}){const[o,a]=d.useState(!1),i=d.useRef(null),s=d.useRef(null),l=d.useRef(null),u=d.useId(),v=d.useCallback(()=>{s.current!==null&&(clearTimeout(s.current),s.current=null)},[]),m=()=>{v(),a(!0)},x=()=>{v(),s.current=setTimeout(()=>a(!1),oo)},b=d.useCallback(()=>{v(),a(!1)},[v]);d.useEffect(()=>v,[v]),d.useEffect(()=>{if(!o)return;const c=h=>{h.key==="Escape"&&(h.stopPropagation(),b())};return document.addEventListener("keydown",c,!0),()=>document.removeEventListener("keydown",c,!0)},[o,b]);const f=()=>{const c=i.current?.getBoundingClientRect();if(!c)return null;const h=l.current?.offsetHeight??0,M=c.top-h-2*St;return{x:c.left,y:M+St>=ao?M:c.bottom}};return n.jsxs(n.Fragment,{children:[n.jsx(io,{ref:i,type:"button","aria-label":t,"aria-describedby":o?u:void 0,onPointerEnter:m,onPointerLeave:x,onFocus:m,onBlur:b,children:e}),o&&n.jsx(Xa,{anchor:f,onPointerEnter:v,onPointerLeave:x,children:n.jsx(so,{ref:l,id:u,role:"tooltip",children:r})})]})}const io=p.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: default;

  ${ce}
`,so=p.div`
  padding: var(--inset-popover);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  max-width: min(22rem, calc(100vw - 2 * var(--inset-popover)));
  overflow-wrap: anywhere;
`,lo=4,co=80,It=60,uo=30,rt=24,fo=32,Tt=56,Ct=rt;function Ge(e,t,r){const{min:o,max:a,step:i}=t,s=e+r*i,l=Math.min(a,Math.max(o,s));if(!Number.isFinite(o))return l;const u=o+Math.round((l-o)/i)*i;return Math.min(a,Math.max(o,u))}function ho(e){if(e.command)return n.jsx(po,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(vn,{...o,onChange:o.onChange})}function po(e){const{command:t,unavailable:r,...o}=e,a=Me({command:t,unavailable:r}),[i,s]=d.useState(null);return n.jsx(vn,{...o,value:i??o.value,disabled:a.inert,onChange:s,onCommit:l=>{s(null),a.send(l)},input:a,status:n.jsx(le,{visuallyHidden:!0,children:a.announce})})}function vn(e){const{value:t,min:r,max:o,step:a,orientation:i="horizontal",onChange:s,onCommit:l,input:u,status:v,format:m,"aria-label":x,label:b=x,disabled:f=!1,width:c,height:h}=e,M=i==="vertical",$=Math.max(rt,c??(M?Ct:Tt)),w=Math.max(rt,h??(M?Tt:Ct)),j=e.mode==="rate",E=r??Number.NEGATIVE_INFINITY,k=o??Number.POSITIVE_INFINITY,g={min:E,max:k,step:a},I=d.useRef(null),y=d.useRef(t);y.current=t;const R=d.useRef(s);R.current=s;const A=(e.mode==="rate"?e.stepsPerSecond:void 0)??uo,[T,G]=d.useState(0),L=m?m(t):String(Math.round(t)),_=k>E&&Number.isFinite(k-E)?(t-E)/(k-E):.5,D=d.useRef(null),O=C=>{f||C!==t&&(D.current=C,s(C))},z=C=>{if(!l){O(C);return}f||C===t||l(C)};d.useEffect(()=>{if(!j||T===0||f)return;const C=setInterval(()=>{const B=Math.max(E,Math.min(k,y.current+T*A*a*(It/1e3)));B!==y.current&&(D.current=B,R.current(B))},It);return()=>clearInterval(C)},[j,T,f,a,A,E,k]);const Y=C=>{if(f)return;let B=null;switch(C.key){case"ArrowRight":case"ArrowUp":B=Ge(t,g,1);break;case"ArrowLeft":case"ArrowDown":B=Ge(t,g,-1);break;case"Home":if(!Number.isFinite(E))return;B=E;break;case"End":if(!Number.isFinite(k))return;B=k;break;default:return}C.preventDefault(),z(B)},H=C=>i==="vertical"?C.clientY:C.clientX,V=C=>{f||(I.current={start:H(C),startValue:t},C.currentTarget.setPointerCapture(C.pointerId))},W=C=>{if(f||!I.current)return;const B=i==="vertical"?I.current.start-H(C):H(C)-I.current.start;if(j){const ne=B/co;G(Math.max(-1,Math.min(1,ne)));return}const Re=B/lo;O(Ge(I.current.startValue,g,Re))},U=C=>{if(!I.current)return;I.current=null,G(0);const B=D.current;D.current=null,l&&B!==null&&l(B),C.currentTarget.hasPointerCapture(C.pointerId)&&C.currentTarget.releasePointerCapture(C.pointerId)},q=n.jsxs(go,{...u?.edge,role:"slider","aria-label":x,"aria-orientation":i,"aria-valuenow":Number.isFinite(t)?t:void 0,"aria-valuemin":r,"aria-valuemax":o,"aria-valuetext":L,"aria-disabled":f||void 0,tabIndex:f?-1:0,$orientation:i,$disabled:f,$width:$,$height:w,$compact:(M?$:w)<fo,onKeyDown:Y,onPointerDown:V,onPointerMove:W,onPointerUp:U,onPointerCancel:U,children:[n.jsx(xo,{$orientation:i,style:i==="vertical"?{transform:`translateY(${(.5-_)*100}%)`}:{transform:`translateX(${(.5-_)*100}%)`},"aria-hidden":"true"}),n.jsx(bo,{$orientation:i,"aria-hidden":"true"}),n.jsx(wo,{"aria-hidden":"true",children:u?.word??L})]});return n.jsxs(mo,{children:[b!==!1&&n.jsx(vo,{"aria-hidden":"true",children:b}),u?n.jsx(Z,{text:u.tip,children:q}):q,v]})}const mo=p.div`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--gap-related-packed);
`,vo=p.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  white-space: nowrap;
`,go=p.div`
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

  ${ce}

  ${Ne}
`,xo=p.div`
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    ${e=>e.$orientation==="vertical"?"0deg":"90deg"},
    var(--color-border-subtle) 0 1px,
    transparent 1px ${e=>e.$orientation==="vertical"?"8px":"10px"}
  );
  opacity: 0.6;
  pointer-events: none;
`,bo=p.div`
  position: absolute;
  background: var(--color-accent-fg);
  pointer-events: none;
  ${e=>e.$orientation==="vertical"?"left: 0; right: 0; height: 2px; top: 50%;":"top: 0; bottom: 0; width: 2px; left: 50%;"}
`,wo=p.span`
  /* Last DOM sibling, so it paints over the absolute tape and caret without a z-index. */
  position: relative;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
  background: var(--color-surface-raised);
  padding: var(--inset-jog-wheel-label);
  pointer-events: none;
`;function ec({lock:e}){const t=wr(e)?yo(e):e,r=t.hint===void 0?t.reason:`${t.reason}. ${t.hint}`;return n.jsx(Z,{text:r,focusable:!0,children:n.jsxs($o,{role:"status","aria-label":r,children:[n.jsx(sr,{size:"1.2em"}),n.jsx(ko,{children:jo(t)})]})})}function yo(e){const t=[{capability:{kind:"topic",id:""},missing:e.locked}];return{...Dr(t,kr),locks:t}}function jo(e){const t=[...new Set(e.locks.flatMap(r=>r.missing.map(o=>o.name)))];return t.length>0?t.join(", "):e.reason}const $o=p.span`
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
`,ko=p.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Mo=p.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--gap-related-comfortable) var(--gap-section);
  font-size: var(--font-size-2xs);
  color: var(--color-text-primary);
`,_o=p.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related-comfortable);
`,Eo=p.span`
  display: inline-block;
  flex: none;
  ${({$shape:e,$background:t})=>e==="line"?`width: 24px; height: 0; border-top: 2px solid ${t}; opacity: 0.6;`:e==="ramp"?`width: 72px; height: 8px; border-radius: var(--radius-regular); background: ${t};`:`width: 14px; height: 9px; background: ${t};`}
`,tc=.35;function nc({label:e,shape:t,background:r,swatchLabel:o}){return n.jsxs(_o,{children:[n.jsx(Eo,{$shape:t,$background:r,...o===void 0?{"aria-hidden":!0}:{role:"img","aria-label":o}}),n.jsx("span",{"aria-hidden":o===void 0?void 0:!0,children:e})]})}function rc({children:e}){return n.jsx(Mo,{"data-map-legend":!0,children:e})}const Lt=1.4,At=1.7,Ro="var(--icon-size-standalone)",So=1.8,Ce="M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12",Dt="M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10",Nt="M7.76 7.76L4.2 4.2M16.24 7.76L19.8 4.2M16.24 16.24L19.8 19.8M7.76 16.24L4.2 19.8",Pt="M7 4.5V19.5M17 4.5V19.5",fe=(e,t)=>`M${e-2.5} ${t-2.5}l5 5M${e+2.5} ${t-2.5}l-5 5`,gn={prograde:{colour:"prograde",paths:[Ce,"M12 6V2.5M6 12H2.5M18 12H21.5"],dot:[12,12]},retrograde:{colour:"prograde",paths:[Ce,fe(12,12),"M7.76 7.76L5.3 5.3M16.24 7.76L18.7 5.3M12 18V21.5"]},normal:{colour:"normal",paths:["M12 4.5L19 17H5Z"],dot:[12,13]},antiNormal:{colour:"normal",paths:["M12 19.5L5 7H19Z",fe(12,11)]},radialOut:{colour:"radial",paths:[Dt,"M10 4.5L12 2.5L14 4.5M19.5 10L21.5 12L19.5 14M10 19.5L12 21.5L14 19.5M4.5 10L2.5 12L4.5 14"],dot:[12,12]},radialIn:{colour:"radial",paths:[Dt,"M10 2.5L12 4.5L14 2.5M21.5 10L19.5 12L21.5 14M10 21.5L12 19.5L14 21.5M2.5 10L4.5 12L2.5 14",fe(12,12)]},maneuver:{colour:"maneuver",paths:["M12 5L19 12L12 19L5 12Z","M12 5V2"],dot:[12,12]},target:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5"],dot:[12,12]},antiTarget:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5",fe(12,12)]},relativePlus:{colour:"target",paths:[Ce,Nt],dot:[12,12]},relativeMinus:{colour:"target",paths:[Ce,Nt,fe(12,12)]},parallelPlus:{colour:"target",paths:[Pt],dot:[12,12]},parallelMinus:{colour:"target",paths:[Pt,fe(12,12)]}},ac=Object.keys(gn);function zt({shape:e,colour:t,strokeWidth:r,dotRadius:o}){return n.jsxs("g",{fill:"none",stroke:t,strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",children:[e.paths.map(a=>n.jsx("path",{d:a},a)),e.dot&&n.jsx("circle",{cx:e.dot[0],cy:e.dot[1],r:o,fill:t,stroke:"none"})]})}function Q(e,t){const r=gn[e],o=`var(--color-marker-${r.colour})`,a=d.forwardRef(({size:i=Ro,strokeWidth:s=So,label:l,style:u,...v},m)=>{const x={ref:m,xmlns:"http://www.w3.org/2000/svg",...typeof i=="number"?{width:i,height:i,style:u}:{style:{width:i,height:i,...u}},viewBox:"0 0 24 24","data-marker":e},b=n.jsxs(n.Fragment,{children:[n.jsx(zt,{shape:r,colour:"currentColor",strokeWidth:s+Lt,dotRadius:At+Lt/2}),n.jsx(zt,{shape:r,colour:o,strokeWidth:s,dotRadius:At})]});return l?n.jsx("svg",{...x,role:"img","aria-label":l,...v,children:b}):n.jsx("svg",{...x,"aria-hidden":"true",...v,children:b})});return a.displayName=t,a}const xn=Q("prograde","ProgradeIcon"),Io=Q("retrograde","RetrogradeIcon"),bn=Q("normal","NormalIcon"),To=Q("antiNormal","AntiNormalIcon"),Co=Q("radialOut","RadialOutIcon"),wn=Q("radialIn","RadialInIcon"),Lo=Q("maneuver","ManeuverIcon"),Ao=Q("target","TargetIcon"),Do=Q("antiTarget","AntiTargetIcon"),No=Q("relativePlus","RelativePlusIcon"),Po=Q("relativeMinus","RelativeMinusIcon"),zo=Q("parallelPlus","ParallelPlusIcon"),Fo=Q("parallelMinus","ParallelMinusIcon"),oc=xn,ic=wn,sc=bn,lc={prograde:xn,retrograde:Io,normal:bn,antiNormal:To,radialOut:Co,radialIn:wn,maneuver:Lo,target:Ao,antiTarget:Do,relativePlus:No,relativeMinus:Po,parallelPlus:zo,parallelMinus:Fo};function Oo(e,t){const r=o=>{let a=o;return t.map((i,s)=>{const l=s===t.length-1?a/i:Math.trunc(a/i);return a-=l*i,l})};return e.map((o,a)=>{const i=s=>r(s)[a];return{key:o,name:o,suffix:()=>o,width:a===0?4:2,pad:a===0?1:2,min:0,fraction:a===e.length-1,read:i,write:(s,l)=>(s??0)+(l-i(s??0))*t[a]}})}const Ho=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Bo(){const{epochMs:e}=Ee();return e===void 0?Go():Wo(e)}function Go(){const e=Ee(),t=a=>Math.max(0,a)%e.year,r=a=>t(a)%e.day,o=(a,i,s,l,u,v,m,x)=>({key:a,name:i,suffix:()=>s,width:l,pad:u,min:v,fraction:!1,read:x,write:(b,f)=>{const c=Math.floor(Math.max(0,b??0));return c+(f-x(c))*m}});return[o("year","YEAR","Y",4,1,1,e.year,a=>Math.floor(Math.max(0,a)/e.year)+1),o("day","DAY","D",String(Math.ceil(e.year/e.day)).length,1,1,e.day,a=>Math.floor(t(a)/e.day)+1),o("hour","HR","h",2,2,0,e.hour,a=>Math.floor(r(a)/e.hour)),o("minute","MIN","min",2,2,0,e.minute,a=>Math.floor(r(a)%e.hour/e.minute)),o("second","SEC","s",2,2,0,1,a=>Math.floor(r(a)%e.minute))]}function Wo(e){const t=a=>new Date(e+Math.max(0,a)*1e3),r=a=>[a.getUTCDate(),a.getUTCMonth(),a.getUTCFullYear(),a.getUTCHours(),a.getUTCMinutes(),a.getUTCSeconds()],o=(a,i,s,l,u,v,m,x,b)=>({key:a,name:i,suffix:s,word:b,width:l,pad:u,min:v,fraction:!1,read:f=>r(t(f))[m]+x,write:(f,c)=>{const h=r(t(f??0));h[m]=c-x;const M=new Date(0);return M.setUTCFullYear(h[2],h[1],h[0]),M.setUTCHours(h[3],h[4],h[5],0),Math.round((M.getTime()-e)/1e3)}});return[o("day","DAY",()=>"d",2,2,1,0,0),o("month","MONTH",a=>a===null?"mon":"",2,2,1,1,1,a=>Ho[t(a).getUTCMonth()]),o("year","YEAR",()=>"y",4,1,1,2,0),o("hour","HR",()=>"h",2,2,0,3,0),o("minute","MIN",()=>"min",2,2,0,4,0),o("second","SEC",()=>"s",2,2,0,5,0)]}function Uo(e){return e.replace(/\D/g,"").length}function yn(e,t){const r=Math.round(t*1e6)/1e6,[o,a]=String(r).split("."),i=o.padStart(e.pad,"0");return a===void 0?i:`${i}.${a}`}function Yo(e){return e.trim()!==""&&Number.isFinite(Number(e))}function Ft(e,t){return e.word?.(t)??yn(e,e.read(t))}const Xo=new Set([" ",":","."]);function jn({label:e,parts:t,value:r,onChange:o,disabled:a,describedBy:i,labelParts:s=!1,labelledBy:l,edge:u,onBlur:v}){const m=d.useId(),x=d.useRef({}),b=d.useRef(null),f=d.useRef(null),[c,h]=d.useState(null);d.useLayoutEffect(()=>{if(b.current===null)return;const g=x.current[b.current];b.current=null,g&&document.activeElement===g&&g.select()});const M=(g,I,y)=>{const R=Number(I),A=g.fraction?R:Math.round(R);return Math.max(0,g.write(y,Math.max(g.min,A)))},$=g=>c===null||c.key!==g.key?null:Object.is(c.against,r)?c:null,w=g=>{g!==void 0&&(b.current=g,x.current[g]?.focus())},j=(g,I,y)=>{const R=t[g],A=$(R)?.from??r;if(!Yo(I)){const L=I.trim()===""&&A!==null&&A!==r;h({key:R.key,text:I,from:A,against:L?A:r}),L&&o(A);return}const T=M(R,I,A),G=!I.includes(".")&&Uo(I)>=R.width;h(G?null:{key:R.key,text:I,from:A,against:T}),o(T),G&&document.activeElement===y&&w(t[g+1]?.key??R.key)},E=(g,I)=>{const y=t[I],{key:R}=g,A=f.current===y.key;if(f.current=null,(g.ctrlKey||g.metaKey)&&!g.altKey&&R.toLowerCase()==="a"){f.current=y.key;return}if(R==="ArrowUp"||R==="ArrowDown"){if(g.preventDefault(),r===null)return;h(null),b.current=y.key;const G=R==="ArrowUp"?1:-1;o(Math.max(0,y.write(r,y.read(r)+G)));return}if(R==="ArrowLeft"||R==="ArrowRight"){g.preventDefault(),w(t[I+(R==="ArrowLeft"?-1:1)]?.key);return}const T=A?null:$(y);if(R==="Backspace"){if(g.preventDefault(),T===null&&r!==null){h({key:y.key,text:"",from:r,against:r});return}if(T!==null&&T.text!==""){j(I,T.text.slice(0,-1),g.currentTarget);return}w(t[I-1]?.key);return}if(!(R.length!==1||g.ctrlKey||g.metaKey||g.altKey)){if(g.preventDefault(),/\d/.test(R)){j(I,`${T?.text??""}${R}`,g.currentTarget);return}if(R==="."&&y.fraction){const G=T?.text??(r===null?"":yn(y,y.read(r)));G.includes(".")||j(I,`${G}.`,g.currentTarget);return}Xo.has(R)&&w(t[I+1]?.key)}},k=r===null?"no value":t.map(g=>`${Ft(g,r)} ${g.suffix(r)}`.trim()).join(" ");return n.jsx(Ko,{...u,role:l?"group":void 0,"aria-labelledby":l,"data-disabled":a?"":void 0,onBlur:v,children:t.map((g,I)=>{const y=$(g),R=y!==null?y.text:r===null?"":Ft(g,r),A=`${m}-${g.key}`;return n.jsxs(Vo,{children:[s?n.jsx(oe,{as:"label",htmlFor:A,children:g.name}):null,n.jsx(qo,{...u,ref:T=>{x.current[g.key]=T},id:A,type:g.word?"text":"number",role:g.word?"spinbutton":void 0,inputMode:g.fraction?"decimal":"numeric","aria-label":`${e} ${g.name}`,"aria-describedby":r===null?i:void 0,"aria-valuenow":r===null?void 0:g.read(r),"aria-valuetext":k,min:g.word?void 0:g.min,step:g.word?void 0:g.fraction?"any":1,disabled:a,placeholder:r===null?de:void 0,style:{width:`${Math.max(g.pad,R.length,1)}ch`},value:R.endsWith(".")?R.slice(0,-1):R,onFocus:T=>T.currentTarget.select(),onMouseUp:T=>T.preventDefault(),onBlur:()=>{f.current=null,h(null)},onKeyDown:T=>E(T,I),onChange:T=>j(I,g.word?T.target.value.replace(/\D/g,""):T.target.value,T.currentTarget)}),g.suffix(r)===""?null:n.jsx(Jo,{"aria-hidden":"true",children:g.suffix(r)})]},g.key)})})}const Ko=p.div`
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
`,Vo=p.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-unit-suffix);
`,qo=p.input`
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

  ${ce}

  @media (pointer: coarse) {
    /* 16px stops iOS Safari zooming on focus, and the ladder's largest step is 16px. */
    font-size: var(--font-size-lg);
  }
`,Jo=p.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-faint);
`;function Zo(e){const{year:t,day:r,hour:o,minute:a}=Ee(),i=Number.isFinite(e)?Math.max(0,e):0,s=Math.floor(i/t)+1,l=i%t,u=Math.floor(l/r)+1,v=l%r;return{year:s,day:u,hour:Math.floor(v/o),minute:Math.floor(v%o/a),second:Math.floor(v%a)}}function cc(e){const{year:t,day:r,hour:o,minute:a}=Ee();return(e.year-1)*t+(e.day-1)*r+e.hour*o+e.minute*a+e.second}function Le(e){return Mr(_e("s",e))}function Qo(e){return e.command?n.jsx(ei,{...e,command:e.command}):n.jsx($n,{value:e.value,label:e.label,steps:e.steps,onChange:e.onChange,disabled:e.disabled})}function ei({command:e,unavailable:t,...r}){const o=Me({command:e,unavailable:t});return n.jsx($n,{value:r.value,label:r.label,steps:r.steps,onChange:o.send,disabled:o.inert,input:o})}const ti=p.span`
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
`,ni=p.div`
  position: relative;
`;function $n({value:e,onChange:t,label:r,disabled:o,steps:a,input:i}){const l=`${d.useId()}-absent`,u=e!==null&&Number.isFinite(e)?e:null,v=Ee(),{"data-command-phase":m,...x}=i?.edge??{"data-command-phase":""},b=a??[v.minute,10*v.minute,v.hour,v.day],[f,c]=d.useState(null),h=i&&f!==null?f:u,M=()=>{f!==null&&(c(null),f!==u&&t(f))},$=j=>{h!==null&&(c(null),t(h+j))},w=n.jsxs(ae,{gap:"related-dense",role:"group","aria-label":r,onBlur:j=>{i&&!j.currentTarget.contains(j.relatedTarget)&&M()},onKeyDown:j=>{i&&(j.key==="Enter"&&M(),j.key==="Escape"&&c(null))},children:[n.jsx(jn,{label:r,parts:Bo(),value:h,disabled:o,describedBy:l,labelParts:!0,edge:x,onChange:j=>i?c(j):t(j)}),h===null&&n.jsx(re,{id:l,level:"muted",size:"sm",children:`${de} no ${r.toLowerCase()} to show. Type one to state it.`}),b.length===0?null:n.jsxs(lr,{gap:"related-packed",wrap:!0,justify:"start",children:[n.jsx(re,{level:"faint",size:"sm",children:"NUDGE"}),b.map(j=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||h===null,"aria-label":`${r} earlier by ${Le(j)}`,onMouseDown:E=>E.preventDefault(),onClick:()=>$(-j),children:`-${Le(j)}`},`minus-${j}`)),b.map(j=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||h===null,"aria-label":`${r} later by ${Le(j)}`,onMouseDown:E=>E.preventDefault(),onClick:()=>$(j),children:`+${Le(j)}`},`plus-${j}`))]})]});return i?n.jsx(Z,{text:i.tip,children:n.jsxs(ni,{children:[w,n.jsx(ti,{"aria-hidden":"true",children:i.word}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}):w}const ri=p.span`
  margin-left: 0.6em;
  color: var(--color-text-muted);
`;function ai({observed:e,modelled:t,write:r}){if(t==null)return null;if(r===void 0){const o=t;return qe(e,o,cr())?n.jsx(Ot,{children:n.jsx(K,{value:o})}):null}return qe(e,t,dr(r))?n.jsx(Ot,{children:r(t)}):null}function Ot({children:e}){return n.jsx(ri,{"data-modelled-alongside":"",children:n.jsx(pe,{"data-held":"",kind:"modelled",caption:ct,children:e})})}function dc({value:e}){return n.jsxs(n.Fragment,{children:[n.jsx(K,{value:e}),n.jsx(ai,{observed:e.value,modelled:_r(e)})]})}const oi={pending:"○",active:"◐",reached:"●",failed:"✕"},ii={pending:"var(--color-text-muted)",active:"var(--color-go-text)",reached:"var(--color-go-text)",failed:"var(--color-nogo-text)"},si={fontSize:"var(--font-size-xs)"};function li(e,t){return t&&(e==="pending"||e==="active")?"expected to fail":e}function ci({state:e,expectedToFail:t}){const r=t&&(e==="pending"||e==="active");return n.jsx("span",{style:{...si,color:r?"var(--color-nogo-mark)":ii[e]},"aria-hidden":"true",children:r?"●":oi[e]})}function uc({state:e,expectedToFail:t,title:r,optional:o,depth:a,source:i,description:s,held:l,lead:u,trailing:v,as:m="li"}){const x=n.jsx(ci,{state:e,expectedToFail:t});return n.jsxs(m,{style:a?{...Ht,marginLeft:`${a*1.5}ch`}:Ht,children:[u,l===void 0?x:n.jsx(pe,{caption:Er(l),children:x}),n.jsxs("div",{style:di,children:[n.jsxs("span",{style:e==="pending"?{...Bt,color:"var(--color-text-muted)"}:Bt,children:[r,o&&n.jsx("span",{style:ui,children:" (optional)"})]}),i!==void 0&&n.jsx("span",{style:fi,children:i}),s&&n.jsx("span",{style:hi,children:s})]}),n.jsx(oe,{children:li(e,t)}),v]})}const Ht={display:"flex",gap:"var(--gap-related)",alignItems:"baseline"},di={display:"flex",flexDirection:"column",gap:"var(--gap-line)",minWidth:0,flex:"1 1 auto"},Bt={fontSize:"var(--font-size-value)"},ui={color:"var(--color-text-muted)",fontStyle:"italic"},fi={fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)",letterSpacing:"calc(0.03em * var(--tracking-scale))"},hi={fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"};function fc({panZoom:e,label:t,style:r,onMouseMove:o,children:a}){const{style:i,ref:s,...l}=e.viewportProps;return n.jsxs(pi,{...l,ref:s,onMouseMove:o,"aria-label":t,style:{...i,...r},children:[a,n.jsx(mi,{role:"status",children:e.hint!==null&&n.jsx(vi,{children:e.hint})})]})}const pi=p.div`
  position: relative;
  width: 100%;
  height: 100%;
  user-select: none;
  ${ye}
`,mi=p.div`
  position: absolute;
  bottom: var(--gap-related);
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--z-base);
  max-width: calc(100% - 16px);
  pointer-events: none;
`,vi=p.div`
  padding: var(--inset-control);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  font-size: var(--font-size-compact);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;function hc({filled:e,of:t,tone:r="info",label:o}){const a=`${e} of ${t}`;return n.jsx(gi,{role:"img","aria-label":o===void 0?a:`${o}: ${a}`,"data-pips":"",children:Array.from({length:t},(i,s)=>n.jsx(xi,{$colour:ur[r],$filled:s<e},s))})}const gi=p.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  flex: none;
`,xi=p.span`
  width: 1em;
  height: 1em;
  border-radius: var(--radius-circle);
  border: var(--border-width-strong) solid ${({$colour:e})=>e};
  background: ${({$colour:e,$filled:t})=>t?e:"transparent"};
`,bi="predicted",wi=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-tiny-content);
  min-width: 0;
`,yi=p.div`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ji=p.div`
  color: ${({$tone:e})=>st[e]};
  & > [data-held-host] {
    display: inline-flex;
    align-items: baseline;
    max-width: 100%;
  }
`,$i=p.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,ki=p.span`
  flex: none;
  white-space: pre;
`;function pc({label:e,subject:t,in:r,tone:o="neutral"}){return n.jsxs(wi,{children:[n.jsx(yi,{children:e}),n.jsx(ji,{$tone:o,children:n.jsxs(pe,{kind:"modelled",caption:bi,"data-held-host":"",children:[n.jsx($i,{children:t}),n.jsxs(ki,{children:[" · ",n.jsx(K,{value:r})]})]})})]})}function mc({id:e,label:t,value:r,options:o,onChange:a,hint:i}){const s=o.findIndex(l=>Nr(l.choice,r));return n.jsxs(je,{children:[n.jsx($e,{htmlFor:e,children:t}),n.jsxs(fr,{id:e,value:s===-1?"":String(s),onChange:l=>{const u=o[Number(l.target.value)];u!==void 0&&a(u.choice)},children:[s===-1&&n.jsx("option",{value:"",disabled:!0}),o.map((l,u)=>n.jsx("option",{value:u,children:l.label},`${l.choice.kind}-${l.choice.bodyIndex??"none"}`))]}),i!==void 0&&n.jsx(Pe,{children:i})]})}const Mi=400,_i=8,Ei=["a[href]","button","input","select","textarea","label","summary","audio","video","[contenteditable]:not([contenteditable='false'])","[role='button']","[role='link']","[role='slider']","[role='switch']","[role='checkbox']","[role='radio']","[role='tab']"].join(",");function Ri(e,t){const r=t.closest(Ei);return r!==null&&e.contains(r)}function Gt(e,t,r){const o=document.createRange();for(const a of e.childNodes)if(!(a.nodeType!==Node.TEXT_NODE||!a.textContent?.trim())){o.selectNodeContents(a);for(const i of o.getClientRects?.()??[])if(t>=i.left&&t<=i.right&&r>=i.top&&r<=i.bottom)return!0}return!1}function Si(e,t){let r,o,a=!1,i=!1;const s=()=>{i&&document.activeElement===e&&e.blur()},l=()=>{s(),i=!1},u=f=>{a=!0,window.getSelection()?.removeAllRanges(),t(f)},v=f=>{r?.();const c=f.target;if(f.button!==0||f.isPrimary===!1||!(c instanceof Element)||!e.contains(c)||Ri(e,c))return;o=f.pointerType||"mouse";const h=f.clientX,M=f.clientY,$=o==="mouse"&&!Gt(c,h,M);$&&f.preventDefault(),i=document.activeElement!==e;let w=M,j=!1;const E=window.setTimeout(()=>u(w),Mi),k=y=>{if(w=y.clientY,a){window.getSelection()?.removeAllRanges();return}j||Math.hypot(y.clientX-h,w-M)<=_i||(window.clearTimeout(E),$?u(w):j=!0)},g=()=>{s(),r?.()},I=y=>{a&&y.preventDefault()};window.addEventListener("pointermove",k),window.addEventListener("pointerup",g),window.addEventListener("pointercancel",g),document.addEventListener("selectstart",I),r=()=>{r=void 0,a=!1,o=void 0,window.clearTimeout(E),window.removeEventListener("pointermove",k),window.removeEventListener("pointerup",g),window.removeEventListener("pointercancel",g),document.removeEventListener("selectstart",I)}},m=f=>{const c=f.target;c instanceof Element&&e.toggleAttribute("data-over-text",Gt(c,f.clientX,f.clientY))},x=f=>{a&&f.cancelable&&f.preventDefault()},b=f=>{o&&o!=="mouse"&&f.preventDefault()};return e.addEventListener("pointerdown",v),e.addEventListener("pointermove",m),e.addEventListener("touchmove",x,{passive:!1}),e.addEventListener("contextmenu",b),e.addEventListener("click",l),()=>{r?.(),e.removeAttribute("data-over-text"),e.removeEventListener("pointerdown",v),e.removeEventListener("pointermove",m),e.removeEventListener("touchmove",x),e.removeEventListener("contextmenu",b),e.removeEventListener("click",l)}}const vc=d.forwardRef(function({drop:t,lifted:r=!1,offset:o=0,onPickUp:a,gap:i,children:s,...l},u){const v=d.useRef(null);d.useImperativeHandle(u,()=>v.current,[]);const m=d.useRef(a);m.current=a;const x=a!==void 0;return d.useEffect(()=>{if(!(!x||!v.current))return Si(v.current,b=>m.current?.(b))},[x]),n.jsxs(Ci,{ref:v,"data-drop":t,"data-grabbable":x||void 0,$gap:i,...l,children:[r?n.jsx(Ii,{}):null,n.jsx(Ti,{"data-lifted":r||void 0,style:r?{transform:`translateY(${o}px)`}:void 0,children:s})]})}),Ii=Hn`
  * {
    cursor: grabbing !important;
    user-select: none !important;
  }
`,Ti=p.div`
  &[data-lifted] {
    position: relative;
    z-index: var(--z-sticky);
    background: var(--color-surface-panel);
    border-radius: var(--radius-regular);
    outline: var(--border-width-hairline) solid var(--color-focus);
    pointer-events: none;
  }
`,Ci=p.div`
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
    top: calc(${({$gap:e})=>se[e]} / -2 - var(--border-width-hairline));
  }
  &[data-drop="after"]::after {
    bottom: calc(
      ${({$gap:e})=>se[e]} / -2 - var(--border-width-hairline)
    );
  }
`,Wt=1.3,Li=p.div`
  flex: none;
  font-size: var(--font-size-value);
  line-height: ${Wt};
  height: ${({$lines:e})=>e*Wt}em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${({$lines:e})=>e};
`;function gc({lines:e,children:t,title:r}){return n.jsx(Z,{text:r,children:n.jsx(Li,{$lines:e,children:t})})}const Ai=p.span`
  /* Its own theme colour rather than whatever the nearest element gives it, so no ancestor's default can reach the words. */
  color: var(--color-neutral-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
`;function xc({job:e,transfer:t}){const r=xe(e.fromPartIds,t.titleOf),o=xe(e.toPartIds,t.titleOf),a=`${r} → ${o}`;return n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsx(Ai,{style:Di,children:a}),t.held&&n.jsx(on,{tone:"info",children:"held"})]}),n.jsxs(te,{wrap:!0,children:[n.jsxs(te,{wrap:!0,children:[n.jsx(Ke,{children:"Moved"}),n.jsxs(re,{size:"sm",children:[n.jsx(K,{value:e.moved,decimals:1}),e.requested!=null?n.jsxs(n.Fragment,{children:[" / ",n.jsx(K,{value:e.requested,decimals:1})]}):" / until full"]})]}),n.jsxs(te,{children:[n.jsx(Ke,{children:"Rate"}),n.jsx(re,{size:"sm",children:n.jsx(K,{value:e.rate??_e("units/s",0),decimals:1})})]})]}),n.jsx(te,{children:n.jsx(ie,{size:"sm",variant:"ghost",command:t.stop.with({all:!1,transferId:e.id},{label:`Stop ${e.resource} transfer, ${a}`}),children:"Stop"})})]})}const Di={fontSize:"var(--font-size-value)",color:"var(--color-text-primary)",flex:1,minWidth:0},Ni=[{role:null,label:"Off"},{role:"from",label:"From"},{role:"to",label:"To"}];function Pi({tank:e,transfer:t,state:r}){const{pick:o,setRole:a}=r,i=o.from.includes(e.partId)?"from":o.to.includes(e.partId)?"to":null,s=e.flowMode===jt.Out?"out only":e.flowMode===jt.In?"in only":null;return n.jsxs("fieldset",{style:kn,children:[n.jsx("legend",{style:Oi,children:e.title}),n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsxs(re,{size:"sm",children:[n.jsx(K,{value:e.amount,decimals:1})," /"," ",n.jsx(K,{value:e.capacity,decimals:0})]}),s&&n.jsx(an,{label:s}),e.locked&&n.jsx(on,{tone:"warn",children:"Locked"})]}),n.jsx(hn,{equalWidth:!1,children:Ni.map(({role:l,label:u})=>{const v=l===null?void 0:t.blockReason(e,l,o);return n.jsx(Ve,{size:"sm",pressed:i===l,disabled:v!==void 0,disabledReason:v,onClick:()=>a(e.partId,l),children:u},u)})})]})]})}function bc({transfer:e,state:t,form:r,onStarted:o,onCancel:a}){const[i,s]=d.useState(!0),[l,u]=d.useState(""),v=d.useId(),{pick:m}=t,x=e.tanks(m.resource),b=i?null:Number(l),f=Pr(m,b),c=n.jsx(ae,{children:x.map(k=>n.jsx(Pi,{tank:k,transfer:e,state:t},k.partId))}),h=e.running.some(k=>k.resource===m.resource&&k.fromPartIds.some(g=>m.from.includes(g))&&k.toPartIds.some(g=>m.to.includes(g)));d.useEffect(()=>{h&&o?.()},[h,o]);const M=k=>k.length>0?xe(k,e.titleOf):"none",$=`${M(m.from)} → ${M(m.to)}`,w=`Transfer ${m.resource}, ${xe(m.from,e.titleOf)} to ${xe(m.to,e.titleOf)}`,j=n.jsxs(te,{children:[n.jsxs(hn,{equalWidth:!1,"aria-label":"Amount",children:[n.jsx(Ve,{size:"sm",pressed:i,onClick:()=>s(!0),children:"Until full"}),n.jsx(Ve,{size:"sm",pressed:!i,onClick:()=>s(!1),children:"Units"})]}),!i&&n.jsx(ke,{"aria-label":"Amount in units",inputMode:"decimal",value:l,onChange:k=>u(k.target.value),style:Gi})]}),E=n.jsx(ie,{id:v,"aria-label":w,size:"sm",variant:"primary",unavailable:f,command:e.start.with(zr(m,b),{label:w}),children:"Transfer"});return r==="tray"?n.jsxs(te,{wrap:!0,style:zi,children:[n.jsx(Z,{text:$,announce:!1,children:n.jsx("label",{htmlFor:v,style:Fi,children:$})}),j,n.jsxs(te,{children:[a&&n.jsx(Je,{type:"button","aria-label":"Cancel",onClick:a,children:n.jsx(hr,{size:14})}),E]})]}):n.jsxs(ae,{children:[c,n.jsxs(te,{wrap:!0,style:Bi,children:[n.jsxs("fieldset",{style:kn,children:[n.jsx("legend",{style:Hi,children:"Amount"}),j]}),n.jsxs(te,{children:[a&&n.jsx(ie,{size:"sm",variant:"ghost",onClick:a,children:"Cancel"}),E]})]})]})}const zi={flexWrap:"wrap",width:"100%",columnGap:"var(--gap-related-compact)"},Fi={flex:"1 1 0",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},kn={border:0,margin:0,padding:0,minWidth:0},Oi={padding:0,fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},Hi={padding:0,fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)"},Bi={justifyContent:"space-between",flexWrap:"wrap"},Gi={width:"6em"};function Wi(e){if(e.command)return n.jsx(Ui,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(Mn,{...o})}function Ui({command:e,unavailable:t,children:r,onClick:o,...a}){const i=it({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip,children:n.jsxs(Mn,{...a,...i.edge,as:"button",interactive:!0,onClick:s=>{i.inert||(i.control.press(!1),o?.(s))},children:[r,n.jsx(Yi,{"aria-hidden":"true",children:i.word})]})}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}const Yi=p.span`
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
`;function Mn({as:e,interactive:t=!1,selected:r=!1,wrap:o=!1,nested:a=!1,type:i,children:s,...l}){return n.jsx(Ki,{as:e??"li",type:i??(e==="button"?"button":void 0),$interactive:t,$selected:r,$wrap:o,$nested:a,...l,children:s})}const _n=p.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
  color: var(--color-text-primary);
`,Xi="min(12ch, 100%)",Ki=p.li`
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
    min-width: ${Xi};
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

  ${lt}
`,wc=Object.assign(Wi,{Name:_n}),yc={reached:{alpha:1,width:1},ahead:{alpha:.6,width:.5}};function jc(e,t){return e>t?"ahead":"reached"}const Vi=65,En=38,qi=72,Ji=qi-En,Rn=55,at=137.508,Zi=10,Qi=1.5,es=64,ts=60,ns=241,rs=at-Math.floor(at),be=[{aliases:["liquidfuel"],hue:40},{aliases:["lqdhydrogen","hydrogen"],hue:205},{aliases:["electriccharge","ec"],hue:50},{aliases:["carbondioxide","co2","waste"],hue:65},{aliases:["monopropellant","monoprop"],hue:95},{aliases:["oxidizer"],hue:15},{aliases:["oxygen","air"],hue:190},{aliases:["water"],hue:215},{aliases:["ore"],hue:28},{aliases:["food"],hue:130},{aliases:["xenon"],hue:275},{aliases:["ablator"],hue:5},{aliases:["nitrogen","ammonia"],hue:175}];function Sn(e,t){const r=Math.abs(e-t)%360;return r>180?360-r:r}const as=be.map((e,t)=>{let r=1/0;for(let a=0;a<be.length;a++)a!==t&&(r=Math.min(r,Sn(e.hue,be[a].hue)));const o=r/2;return Math.max(0,Math.min(Zi,o-Qi))}),os=be.map((e,t)=>({aliases:e.aliases,centre:e.hue,radius:as[t]}));function is(e,t=be){return t.find(r=>r.aliases.some(o=>e.includes(o)))}function In(e){let t=2166136261;for(let r=0;r<e.length;r++)t^=e.charCodeAt(r),t=Math.imul(t,16777619);return t>>>0}function Ut(e,t){return(e%t+t)%t}function ss(e){const r=In(`light:${e}`)/4294967295;return En+r*Ji}function ls(e){const t=is(e);if(!t)return;const r=t.aliases.length===1?Rn:ss(e);return{hue:t.hue,lightness:r}}function cs(e){return os.some(({centre:t,radius:r})=>Sn(e,t)<r)}function ds(e){const t=In(e);let r=Ut(t*at,360);const o=ts+(t>>>8)%ns+rs;let a=0;for(;cs(r)&&a<es;)r=Ut(r+o,360),a++;return r}function $c(e){const t=e.trim().toLowerCase(),r=ls(t),o=r?.hue??ds(t),a=r?.lightness??Rn;return`hsl(${Math.round(o)}deg ${Vi}% ${Math.round(a)}%)`}function kc(e){if(e.command)return n.jsx(us,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(Tn,{...o})}function us({command:e,unavailable:t,children:r,onClick:o,...a}){const i=it({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip,children:n.jsxs(Tn,{...a,...i.edge,onClick:s=>{i.inert||(i.send(),o?.(s))},children:[r,n.jsx(fs,{"aria-hidden":"true",children:i.word})]})}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}function Tn({selected:e,gap:t="caption",layout:r="stack",selectedLook:o="fill",children:a,...i}){return n.jsx(hs,{type:"button","aria-pressed":i["aria-expanded"]===void 0?e:void 0,$selected:e,$gap:t,$layout:r,$look:o,...i,children:a})}const fs=p.span`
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
`,hs=p.button`
  display: flex;
  ${({$layout:e})=>e==="split"?J`
          justify-content: space-between;
          align-items: baseline;
          /* A trailing figure that would squeeze the name below its longest word drops to the next line instead of printing over it. */
          flex-wrap: wrap;
          > :first-child {
            flex: 1 1 0;
            min-width: min-content;
          }
        `:J`
          flex-direction: column;
        `}
  gap: ${({$gap:e})=>se[e]};
  width: 100%;
  text-align: left;
  padding: var(--inset-selectable-row);
  border-radius: ${cn.regular};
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

  ${ce}

  &[data-command-phase] {
    position: relative;
  }

  ${lt}
`,ps=d.forwardRef(function(t,r){return t.command?n.jsx(ms,{...t,command:t.command,forwardedRef:r}):t.figure!==void 0?n.jsx(Cn,{...t,forwardedRef:r}):n.jsx(Ln,{ref:r,type:"range",...t})});function ms({command:e,unavailable:t,forwardedRef:r,...o}){const a=Me({command:e,unavailable:t});return n.jsx(Cn,{...o,forwardedRef:r,input:a,disabled:o.disabled})}function Cn({forwardedRef:e,input:t,value:r,min:o,max:a,step:i,figure:s,expected:l,expectedCaption:u=ct,lastSeen:v,lastSeenCaption:m="last reported",disabled:x,onChange:b,"aria-label":f,...c}){const[h,M]=d.useState(null);d.useEffect(()=>{if(h===null)return;const y=()=>M(null);return window.addEventListener("pointerup",y),window.addEventListener("pointercancel",y),()=>{window.removeEventListener("pointerup",y),window.removeEventListener("pointercancel",y)}},[h]);const[$,w]=d.useState(null),j=t?.control.isSent===!0;d.useEffect(()=>{j||w(null)},[j]);const E=h??$??r,k=ia({commanded:E,expected:l,lastSeen:v,step:i}),g=y=>`calc(8px + ${(y-o)/(a-o||1)} * (100% - 16px))`,I=y=>{t&&!t.inert&&w(y),t?.send(y)};return n.jsxs("div",{style:sa,children:[n.jsx(Z,{text:t?.tip,children:n.jsxs("div",{style:la,children:[n.jsx(Ln,{...c,...t?.edge,ref:e,type:"range",min:o,max:a,step:i,value:E??o,onPointerDown:()=>M(E??o),onChange:y=>{const R=Number(y.target.value);h!==null?M(R):I(R),b?.(y)},onPointerUp:y=>I(Number(y.currentTarget.value)),disabled:x,"aria-label":f,style:ca}),k.expected!==null&&n.jsx(_t,{kind:"modelled",caption:u,left:g(k.expected)}),k.lastSeen!==null&&n.jsx(_t,{kind:"held",caption:m,left:g(k.lastSeen)})]})}),n.jsxs("span",{style:{...ua,position:"relative"},children:[E===null?de:s(E),t&&n.jsx(vs,{"aria-hidden":"true",children:t.word})]}),n.jsx(le,{visuallyHidden:!0,children:t?.announce??null})]})}const vs=p.span`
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
`,Ln=p.input`
  width: 100%;
  min-width: 0;
  margin: 0;
  background: none;
  accent-color: var(--color-accent-fg);
  cursor: pointer;

  ${ce}
  ${lt}
  border-radius: var(--radius-pill);

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;function gs({label:e,children:t,detail:r,tone:o="neutral",...a}){return n.jsxs(xs,{...a,children:[n.jsx(bs,{children:e}),n.jsx(ws,{$tone:o,children:t}),r!=null&&n.jsx(ys,{children:r})]})}const xs=p.dl`
  display: flex;
  flex-direction: column;
  gap: var(--gap-caption);
  margin: 0;
  min-width: 0;
  padding: var(--inset-surface);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`,bs=p.dt`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,ws=p.dd`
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
`,ys=p.dd`
  margin: 0;
  min-width: 0;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function Mc({slot:e}){const t=Rr(e);return t.length===0?null:n.jsx(n.Fragment,{children:t.map(r=>n.jsx(gs,{label:r.label,detail:r.detail,tone:r.tone??"neutral",children:n.jsx(js,{entry:r})},r.id))})}function js({entry:e}){if(e.value!==void 0)return n.jsx(K,{value:e.value});if(e.text===void 0)return n.jsx(Gn,{});const t=Sr(e.held);return t===null?n.jsx(n.Fragment,{children:e.text}):n.jsx(pe,{kind:t.kind,caption:t.caption,children:e.text})}function _c(e){return e.command?n.jsx($s,{...e,command:e.command}):n.jsx(An,{steps:e,value:e.value,onChange:e.onChange,label:e.label,format:e.format??String,disabled:e.disabled??!1,marks:e,"data-testid":e["data-testid"],tip:e.disabled||e.value===null?e.disabledReason:void 0,children:e.children})}function $s(e){const{command:t,unavailable:r,value:o}=e,a=e.format??String,i=Me({command:t,unavailable:r});return n.jsx(An,{steps:e,value:o,onChange:i.send,label:e.label,format:a,disabled:i.inert,marks:e,"data-testid":e["data-testid"],edge:i.edge,tip:i.tip,trailing:n.jsxs(n.Fragment,{children:[n.jsx(ks,{"aria-hidden":"true",children:i.word}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]}),children:e.children})}const ks=p.span`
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
`;function Yt(e,t,r){return r===void 0?{disabled:e}:{"aria-disabled":e||void 0,"aria-describedby":e?t:void 0}}function An({steps:e,value:t,onChange:r,label:o,format:a,disabled:i,marks:s,children:l,"data-testid":u,edge:v,tip:m,trailing:x}){const b=d.useId(),f=d.useId(),c=e.options,h=c===void 0,M=typeof t=="number"?t:null,$=h?e.min??Number.NEGATIVE_INFINITY:0,w=h?e.max??Number.POSITIVE_INFINITY:Math.max((c?.length??0)-1,0),j=c&&t!==null?c.indexOf(t):-1,E=h?M!==null&&M<=$:j>=0&&j<=0,k=h?M!==null&&M>=w:j>=0&&j>=(c?.length??0)-1,g=L=>{i||L===void 0||L===t||r(L)},I=()=>s.startAt!==void 0?s.startAt:c?c[0]:Math.min(w,Math.max($,0)),y=L=>{if(t===null)return I();if(c){if(c.length===0)return;const D=j<0?L===1?c.length-1:0:j+L;return c[Math.min(Math.max(D,0),c.length-1)]}if(M===null)return;const _=(e.step??0)*L;return Math.min(w,Math.max($,M+_))},R=L=>{if(t===null)return I();if(c)return c[L==="start"?0:c.length-1];const _=L==="start"?$:w;return Number.isFinite(_)?_:void 0},A=s.expected===null||s.expected===void 0||s.expected===t?null:s.expected,T=s.lastSeen??null,G=s.lastSeen!==void 0&&s.lastSeen!==null&&s.lastSeen===t;return n.jsx(Z,{text:m,children:n.jsxs(Ms,{"data-testid":u,children:[n.jsx(Je,{type:"button","aria-label":`Decrease ${o}`,onClick:()=>g(y(-1)),...Yt(i||E,f,m),children:"−"}),n.jsxs(_s,{...v,role:"spinbutton",tabIndex:i?-1:0,"aria-label":o,"aria-valuenow":t===null?void 0:h?M??void 0:j<0?void 0:j,"aria-valuemin":Number.isFinite($)?$:void 0,"aria-valuemax":Number.isFinite(w)?w:void 0,"aria-valuetext":t===null?void 0:a(t),"aria-disabled":i||v?.["aria-disabled"]||void 0,"aria-describedby":l==null?void 0:b,onKeyDown:L=>{switch(L.key){case"ArrowUp":case"ArrowRight":L.preventDefault(),g(y(1));break;case"ArrowDown":case"ArrowLeft":L.preventDefault(),g(y(-1));break;case"Home":L.preventDefault(),g(R("start"));break;case"End":L.preventDefault(),g(R("end"));break}},children:[t===null?s.unknown??de:G?n.jsx(Be,{kind:"held",caption:s.lastSeenCaption??"last reported",main:!0,children:a(t)}):a(t),A!==null&&n.jsx(Be,{kind:"modelled",caption:ct,children:a(A)}),T!==null&&T!==t&&n.jsx(Be,{kind:"held",caption:s.lastSeenCaption??"last reported",children:a(T)}),x]}),n.jsx(Je,{type:"button","aria-label":`Increase ${o}`,onClick:()=>g(y(1)),...Yt(i||k,f,m),children:"+"}),m!==void 0&&n.jsx(oe,{id:f,children:m}),l!=null&&n.jsx(Es,{id:b,children:l})]})})}const Ms=p.div`
  display: inline-grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--gap-stepper);
`,_s=p.div`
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

  ${ce}

  &[aria-disabled="true"] {
    opacity: 0.4;
  }
`,Es=p.div`
  grid-column: 1 / -1;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function Ec({label:e,value:t,onChange:r,suggestions:o,invalid:a,placeholder:i}){const s=d.useId(),l=`${s}-invalid`,u=d.useId(),v=d.useId(),m=y=>`${v}-${y}`,[x,b]=d.useState(!1),[f,c]=d.useState(-1),h=d.useRef(null),M=o.some(y=>y.key===t)?"":t,$=d.useMemo(()=>nn(Wn(o,M),"Other"),[o,M]),w=d.useMemo(()=>Un($),[$]),j=x&&w.length>0,E=()=>{b(!1),c(-1)},k=y=>{r(y),E()};d.useEffect(()=>{if(!x)return;const y=R=>{h.current?.contains(R.target)||(b(!1),c(-1))};return document.addEventListener("pointerdown",y),()=>document.removeEventListener("pointerdown",y)},[x]);const g=y=>{if(!x){y.key==="ArrowDown"&&b(!0);return}switch(y.key){case"Escape":y.stopPropagation(),E();break;case"ArrowDown":y.preventDefault(),c(R=>ht(R,1,w.length));break;case"ArrowUp":y.preventDefault(),c(R=>ht(R,-1,w.length));break;case"Enter":f>=0&&w[f]&&(y.preventDefault(),k(w[f].key));break}},I=j&&f>=0?w[f]:void 0;return n.jsxs(je,{children:[n.jsx($e,{htmlFor:s,children:e}),n.jsxs(Rs,{ref:h,children:[n.jsx(ke,{id:s,type:"text",role:"combobox","aria-expanded":j,"aria-controls":u,"aria-autocomplete":"list","aria-activedescendant":I?m(I.key):void 0,"aria-describedby":a==null?void 0:l,"aria-invalid":a==null?void 0:!0,autoComplete:"off",value:t,placeholder:i,onFocus:()=>b(!0),onBlur:E,onChange:y=>{r(y.target.value),b(!0),c(-1)},onKeyDown:g}),j&&n.jsx(Yn,{id:u,groups:$,flatOptions:w,activeIndex:f,selectedKey:t,getOptionId:m,onHoverIndex:c,onSelectKey:k,"aria-label":e})]}),a!=null&&n.jsx(Pe,{id:l,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}const Rs=p.div`
  position: relative;
  width: 100%;

  & > [role="listbox"] {
    position: static;
    margin-top: var(--gap-caption);
  }
`,Ss=12,he=12,Is=12,Xt=52,X=10,We=4;function Ts(e,t,r){const o=s=>e.map(l=>Number.parseFloat(s.mark(l).replace(/[^\d.-]/g,""))),a=o(r(We)),i=s=>o(s).every((l,u)=>l===a[u]);if(i(t))return t;for(let s=0;s<We;s++){const l=r(s);if(i(l))return l}return r(We)}function Rc({labelSide:e="left",value:t,min:r,max:o,width:a=92,height:i=220,fillHeight:s=!1,tickStep:l,zones:u,markers:v,groundLine:m,seaLevel:x,format:b,"aria-label":f}){const c=d.useRef(null),[h,M]=d.useState(i);d.useEffect(()=>{if(!s)return;const S=c.current;if(!S)return;const P=()=>{const ee=S.clientHeight;ee>0&&M(ee)};P();const N=new ResizeObserver(P);return N.observe(S),()=>N.disconnect()},[s]);const $=s?h:i,w=dn(t),{shown:j,held:E,caption:k,band:g}=w,{anchor:I,tip:y}=pr(k),R=j?.magnitude??Number.NaN,A=Number.isFinite(R)?j:null,T=r.magnitude,G=o.magnitude,L=G-T,_=Number.isFinite(R)?R:T,D=L>0?Math.max(T,Math.min(G,_)):T,O=A!=null,z=$t(o,{format:b}),Y=A==null?de:Ze({magnitude:_,unit:A.unit},{format:z.rung}),H=S=>Ze(S),V=[...(v??[]).flatMap(S=>S.label===void 0?[]:[S.bounds===void 0?`${S.label} ${H(S.value)}`:`${S.label} ${H(S.value)}, between ${H(S.bounds.lo)} and ${H(S.bounds.hi)}`]),...(u??[]).flatMap(S=>S.label===void 0?[]:[`${S.label} zone ${H(S.from.min(S.to))} to ${H(S.from.max(S.to))}`]),...m===void 0?[]:[`ground ${H(m)}`],...x===void 0?[]:[`sea level ${H(x)}`]],W=A==null||g===null?null:yr(g,A.unit)??null,U=Math.max(0,$-he-Is),q=S=>{if(!(L>0))return he+U;const P=Math.max(0,Math.min(1,(S-T)/L));return he+(1-P)*U},C=S=>q(S.magnitude),B=he,Re=he+U,ne=e==="right",F=ne?a-Xt-X:Xt,me=ne?F+X+6:F-6,dt=ne?"start":"end",ut=(S,P)=>{const N=C(S),ee=S.greaterThan(o)?-1:S.lessThan(r)?1:0,ge=F-4,Ie=F+X+4,Oe=F+X/2;return n.jsxs("g",{"data-level":P?"sea":"ground",children:[n.jsx("line",{x1:ge,y1:N,x2:Ie,y2:N,stroke:P?"var(--color-info-mark)":"var(--color-text-primary)",strokeWidth:P?1.5:2,strokeDasharray:P?"3 2":void 0}),ee!==0&&n.jsx("polygon",{"data-off-scale":"true",points:`${Oe-4},${N-ee*2} ${Oe+4},${N-ee*2} ${Oe},${N+ee*4}`,fill:P?"var(--color-info-mark)":"var(--color-text-primary)"})]})},ze=[],Se=l?.magnitude??0;if(Se>0&&L>0){const S=Math.ceil(T/Se),P=Math.floor(G/Se+1e-9);for(let N=S;N<=P;N++)ze.push(N===0?0:N*Se)}const Fn=Ts(ze,z,S=>$t(o,{format:b,decimals:S})),ve=q(D),Fe=S=>U>0?(he+U-S)/U:0,ft=W!==null&&qe(Fe(ve),[Fe(C(W.lo)),Fe(C(W.hi))],mr())?W:null;return n.jsxs(Cs,{ref:c,...Ir(w),...I,...O?{role:"meter","aria-label":wt(f,k),...bt(k),"aria-valuenow":D,"aria-valuemin":T,"aria-valuemax":G,"aria-valuetext":V.length===0?Y:`${Y}; ${V.join("; ")}`}:{role:"img","aria-label":wt(`${f}: ${Y}`,k),...bt(k)},style:s?{height:"100%"}:void 0,children:[n.jsxs("svg",{width:a,height:$,viewBox:`0 0 ${a} ${$}`,"aria-hidden":"true",style:s?{display:"block",fontFamily:"var(--font-family-mono)"}:{display:"block",fontFamily:"var(--font-family-mono)",maxWidth:"100%",height:"auto"},children:[n.jsx("rect",{x:F,y:B,width:X,height:U,rx:2,fill:"var(--color-surface-raised)"}),u?.map(S=>{const P=C(S.from.max(S.to)),N=C(S.from.min(S.to)),ee=Math.max(0,N-P);return n.jsx("g",{children:n.jsx("rect",{x:F,y:P,width:X,height:ee,fill:S.color??"var(--color-warn-mark)",opacity:.55})},`zone-${N}-${P}-${S.label??""}`)}),x!==void 0&&L>0&&ut(x,!0),m!==void 0&&L>0&&ut(m,!1),ze.map(S=>{const P=q(S),N=O&&Math.abs(P-Math.max(B+4,Math.min(Re-4,ve)))<Ss;return n.jsxs("g",{children:[n.jsx("line",{x1:ne?F+X+4:F-4,y1:P,x2:ne?F+X:F,y2:P,stroke:"var(--color-border-subtle)",strokeWidth:1}),!N&&n.jsx("text",{x:me,y:P,textAnchor:dt,dominantBaseline:"middle",fontSize:8,fill:"var(--color-text-faint)",children:Fn.mark(S)})]},`tick-${S}`)}),v?.map(S=>{const{bounds:P}=S,N=C(S.value),ee=S.color??"var(--color-accent-fg)";return n.jsxs("g",{"data-marker":S.label,children:[n.jsx("line",{x1:F,y1:N,x2:F+X,y2:N,stroke:ee,strokeWidth:2,strokeDasharray:"2 2"}),n.jsx("polygon",{points:ne?`${F},${N} ${F-5},${N-3} ${F-5},${N+3}`:`${F+X},${N} ${F+X+5},${N-3} ${F+X+5},${N+3}`,fill:"none",stroke:ee,strokeWidth:1.5}),P!==void 0&&["lo","hi"].map(ge=>{const Ie=C(P[ge]);return n.jsx(xt,{end:ge,x1:F,y1:Ie,x2:F+X,y2:Ie},ge)})]},`marker-${N}-${S.label??""}`)}),ft!==null&&["lo","hi"].map(S=>{const P=C(ft[S]);return n.jsx(xt,{end:S,x1:F,y1:P,x2:F+X,y2:P},S)}),O&&n.jsxs(n.Fragment,{children:[n.jsx("line",{x1:F-6,y1:ve,x2:F+X+6,y2:ve,stroke:"var(--color-accent-fg)",strokeWidth:2}),n.jsxs("text",{x:ne?me+2:me-2,y:Math.max(B+4,Math.min(Re-4,ve)),textAnchor:dt,dominantBaseline:"middle",fontSize:11,fontWeight:"bold",fill:"var(--color-accent-fg)",children:[z.mark(_),E&&n.jsx(vr,{size:5})]})]}),!O&&n.jsx(gr,{x:ne?me+8:me-8,y:B+U/2,size:11,children:de}),z.symbol!==""&&n.jsx("text",{x:F+X/2,y:B-3,textAnchor:"middle",fontSize:8,fill:"var(--color-text-faint)",children:z.symbol})]}),y]})}const Cs=p.div`
  display: block;
  max-width: 100%;
`;function Sc(e){return e.command?n.jsx(Ds,{...e,command:e.command}):n.jsx(Ns,{...e})}const Ls=p.div`
  position: relative;
  width: 100%;

`,As=p.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--gap-related);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`;function Ds({label:e,value:t,command:r,unavailable:o,invalid:a,placeholder:i,maxLength:s,"data-testid":l}){const u=d.useId(),v=`${u}-invalid`,m=Me({command:r,unavailable:o}),[x,b]=d.useState(null),f=!m.control.isSent,c=m.control.isRefused||m.control.isLost;d.useEffect(()=>{c&&b(null)},[c]),d.useEffect(()=>{f&&!c&&b(M=>M===t?null:M)},[f,c,t]);const h=()=>{x===null||x===t||m.inert||m.send(x)};return n.jsxs(je,{children:[n.jsx($e,{htmlFor:u,children:e}),n.jsx(Z,{text:m.tip,children:n.jsxs(Ls,{children:[n.jsx(ke,{...m.edge,"aria-describedby":a==null?void 0:v,"aria-invalid":a==null?void 0:!0,"data-testid":l,id:u,maxLength:s,onBlur:h,onChange:M=>b(M.target.value),onKeyDown:M=>{M.key==="Enter"&&h()},placeholder:i,type:"text",value:x??t}),n.jsx(As,{"aria-hidden":"true",children:m.word}),n.jsx(le,{visuallyHidden:!0,children:m.announce})]})}),a!=null&&n.jsx(Pe,{id:v,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}function Ns({label:e,value:t,onChange:r,invalid:o,placeholder:a,maxLength:i,disabled:s,"data-testid":l}){const u=d.useId(),v=`${u}-invalid`;return n.jsxs(je,{children:[n.jsx($e,{htmlFor:u,children:e}),n.jsx(ke,{"aria-describedby":o==null?void 0:v,"aria-invalid":o==null?void 0:!0,"data-testid":l,disabled:s,id:u,maxLength:i,onChange:m=>r(m.target.value),placeholder:a,type:"text",value:t}),o!=null&&n.jsx(Pe,{id:v,children:n.jsx(re,{size:"xs",tone:"warn",children:o})})]})}const Ps=112;function zs(e,t){try{return _e(e,1).in(t).magnitude}catch{return Number.NaN}}function Fs(e,t){let r=e;return t.map((o,a)=>{if(!Number.isFinite(o)||o===0)return 0;const i=a===t.length-1?r/o:Math.trunc(r/o);return r-=i*o,i})}function Ic({value:e,unit:t,onChange:r,label:o,rungs:a,range:i,rate:s,disabled:l}){const u=d.useId(),{shown:v,held:m,caption:x}=dn(e),b=m?n.jsx(pe,{caption:x,children:o}):o,f=i,c=v?v.magnitude:Number.NaN,[h,M]=d.useState({}),$=k=>h[k]??null,w=(k,g)=>M(I=>({...I,[k]:g})),j=s?n.jsxs(ae,{gap:"related-packed",children:[n.jsx(ho,{mode:"rate","aria-label":`${o} rate`,value:c,step:s.step,stepsPerSecond:s.stepsPerSecond,disabled:l||!Number.isFinite(c),format:Ue(t)?Bs:void 0,width:Ue(t)?Ps:void 0,onChange:k=>r(ue(t,k))}),n.jsx(re,{level:"faint",size:"sm",children:`${s.step} ${Os(t)} / notch`})]}):null;if(Ue(t))return n.jsxs(Ae,{children:[n.jsx(Xe,{"aria-hidden":"true",children:b}),n.jsxs(ae,{gap:"related-dense",children:[n.jsx(Qo,{label:m&&x!==null?`${o}, ${x}`:o,value:Number.isFinite(c)?c:null,disabled:l,steps:s?[]:void 0,onChange:k=>r(ue(t,k))}),j]})]});if(a&&a.length>0){const k=a.map(y=>zs(String(y),t));if(Hs(t,a))return n.jsxs(Ae,{children:[n.jsx(Xe,{id:`${u}-label`,children:b}),n.jsx(jn,{label:o,labelledBy:`${u}-label`,parts:Oo(a.map(String),k),value:Number.isFinite(c)?c:null,disabled:l,onChange:y=>r(ue(t,y))}),j]});const g=Fs(c,k),I=(y,R)=>{const A=Ye(R);if(A===void 0){w(y,{text:R,against:g[y]});return}const T=g.map(L=>Number.isFinite(L)?L:0);T[y]=A;const G=T.reduce((L,_,D)=>Number.isFinite(k[D])?L+_*k[D]:L,0);w(y,{text:R,against:A}),r(ue(t,G))};return n.jsxs(Ae,{children:[n.jsx(Xe,{id:`${u}-label`,children:b}),n.jsx(Ys,{role:"group","aria-labelledby":`${u}-label`,children:a.map((y,R)=>n.jsxs(Xs,{children:[n.jsx(Ks,{type:"number",disabled:l,"aria-label":`${o} ${String(y)}`,value:Kt($(R),g[R]),onChange:A=>I(R,A.target.value)}),n.jsx(Vt,{"aria-hidden":"true",children:String(y)})]},String(y)))}),j]})}const E=k=>{const g=Ye(k);w(0,{text:k,against:g??c}),g!==void 0&&r(ue(t,g))};return n.jsxs(Ae,{children:[n.jsx(Ws,{htmlFor:u,children:b}),n.jsxs(Us,{children:[n.jsx(Nn,{id:u,type:"number",disabled:l,min:f?.min,max:f?.max,step:f?.step,value:Kt($(0),c),onChange:k=>E(k.target.value)}),n.jsx(Vt,{"aria-hidden":"true",children:t})]}),f?n.jsx(ps,{disabled:l,"aria-label":`${o} slider`,min:f.min,max:f.max,step:f.step??(f.max-f.min)/100,value:Number.isFinite(c)?c:f.min,onChange:k=>r(ue(t,Ye(k.target.value)??f.min))}):null,j]})}function Kt(e,t){return e!==null&&Object.is(e.against,t)?e.text:Number.isFinite(t)?String(Gs(t)):""}function Os(e){return ln(e)??e}function Hs(e,t){return e==="s"&&t.every(r=>["y","d","h","min","s"].includes(String(r)))}function Ue(e){return ln(e)==="s"}function Bs(e){if(!Number.isFinite(e))return"";const{day:t,hour:r,minute:o,second:a}=Zo(e),i=s=>String(s).padStart(2,"0");return`D${t} ${i(r)}:${i(o)}:${i(a)}`}function Ye(e){const t=Number.parseFloat(e);return Number.isFinite(t)&&/\d/.test(e)?t:void 0}function Gs(e){return Number.isFinite(e)?Math.round(e*1e6)/1e6:0}const Ae=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,Dn=`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-dim);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
`,Ws=p.label`
  ${Dn}
`,Xe=p.span`
  ${Dn}
`,Us=p.div`
  display: grid;
  grid-template-columns: 1fr 4ch;
  align-items: center;
  gap: var(--gap-value-tag);
`,Nn=p.input`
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

  ${ce}
`,Vt=p.span`
  white-space: nowrap;
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,Ys=p.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-unit-parts);
`,Xs=p.div`
  display: grid;
  grid-template-columns: minmax(4em, 1fr) auto;
  align-items: center;
  gap: var(--gap-unit-suffix);
  flex: 1 1 4.5em;
`,Ks=p(Nn)`
  width: 100%;
`,Vs=200;function qt(e={}){const t=e.quietMs??Vs;let r=null,o=Number.NEGATIVE_INFINITY,a=!0;return{wheel(i,s){return(r===null||i-o>t)&&(r=s&&a?"diagram":"page"),o=i,r},pageScrolled(){a=!1},pointerMovedInside(){a=!0},yieldToPage(){r="page"},get owner(){return r}}}const qs=16,Js=400,Jt=120,Zs=Math.log(1.15)/100,Qs=.01;function el(e,t,r){const o=t===1?e*qs:t===2?e*Js:e,a=Math.max(-Jt,Math.min(Jt,o)),i=r&&Math.abs(o)<40?Qs:Zs;return Math.exp(-a*i)}function tl(e,t,r={}){const{quietMs:o}=r,a=d.useRef(qt({quietMs:o}));d.useEffect(()=>{a.current=qt({quietMs:o})},[o]);const[i,s]=d.useState(null);d.useEffect(()=>{e.current!==i&&s(e.current)}),d.useEffect(()=>{if(!i||!t)return;const l=c=>c instanceof Node&&i.contains(c);let u=null;const v=(c,h)=>u!==null&&(Math.abs(c-u.x)>=1||Math.abs(h-u.y)>=1),m=c=>{u={x:c.clientX,y:c.clientY},!(c.ctrlKey||c.metaKey)&&a.current.wheel(performance.now(),l(c.target))},x=c=>{const h=v(c.clientX,c.clientY);u={x:c.clientX,y:c.clientY},h&&l(c.target)&&a.current.pointerMovedInside()},b=c=>{const h=c.target;(h===document||h instanceof Node&&h.contains(i))&&a.current.pageScrolled()},f=c=>{const h=c.ctrlKey||c.metaKey;if(!h&&a.current.owner!=="diagram")return;const M=i.getBoundingClientRect(),$=el(c.deltaY,c.deltaMode,h);if(t($,c.clientX-M.left,c.clientY-M.top)===!1&&!h){a.current.yieldToPage();return}c.preventDefault()};return window.addEventListener("wheel",m,{capture:!0,passive:!0}),window.addEventListener("pointermove",x,{capture:!0,passive:!0}),window.addEventListener("scroll",b,{capture:!0,passive:!0}),i.addEventListener("wheel",f,{passive:!1}),()=>{window.removeEventListener("wheel",m,{capture:!0}),window.removeEventListener("pointermove",x,{capture:!0}),window.removeEventListener("scroll",b,{capture:!0}),i.removeEventListener("wheel",f)}},[i,t])}const nl="Arrow keys pan, + and - zoom, 0 resets",rl=.15,Zt=1.25,al={zoom:1,panX:0,panY:0};function Tc(e={}){const{home:t=al,zoomAbout:r="pointer",panThreshold:o=3,enabled:a=!0}=e,[i,s]=d.useState(t),l=d.useRef({camera:i,options:e,home:t});l.current={camera:i,options:e,home:t};const u=d.useRef(null),v=e.elementRef??u,m=d.useCallback(()=>{const _=v.current?.getBoundingClientRect();return{w:_?.width??0,h:_?.height??0}},[]),x=d.useCallback(_=>{const{constrain:D}=l.current.options,O=m(),z=D&&O.w>0&&O.h>0?D(_,O):_;return l.current.camera=z,s(z),z},[m]),b=d.useCallback(_=>{x(typeof _=="function"?_(l.current.camera):_)},[x]),f=d.useCallback((_,D,O)=>{const z=l.current.camera,{minZoom:Y=.1,maxZoom:H=50}=l.current.options,V=typeof Y=="function"?Y(z):Y,W=Math.max(Math.min(V,z.zoom),Math.min(Math.max(H,z.zoom),z.zoom*_));if(W===z.zoom)return!1;const{w:U,h:q}=m();if(r==="centre")x({...z,zoom:W});else{const C=(D-U/2)/z.zoom+z.panX,B=(O-q/2)/z.zoom+z.panY;x({zoom:W,panX:C-(D-U/2)/W,panY:B-(O-q/2)/W})}return l.current.options.onManualMove?.("zoom"),!0},[x,m,r]);tl(v,d.useMemo(()=>a?f:null,[a,f]));const c=d.useCallback(()=>{l.current.options.onManualMove?.("reset"),x(l.current.home)},[x]),h=d.useCallback(_=>{const{w:D,h:O}=m();f(_,D/2,O/2)},[m,f]),[M,$]=d.useState(null),w=d.useRef(new Map),j=d.useRef(null),E=d.useRef(null),k=d.useRef(null),g=d.useRef(!1),[I,y]=d.useState(!1),R=d.useCallback(_=>{if(l.current.options.enabled!==!1&&!(_.pointerType==="mouse"&&_.button!==0)){if(w.current.set(_.pointerId,{x:_.clientX,y:_.clientY}),w.current.size===2){const[D,O]=[...w.current.values()];j.current=null,E.current=Math.hypot(D.x-O.x,D.y-O.y);return}g.current=!1,k.current={x:_.clientX,y:_.clientY},j.current={x:_.clientX,y:_.clientY},E.current=null}},[]),A=d.useCallback(_=>{if(!w.current.has(_.pointerId))return;if(_.pointerType==="mouse"&&_.buttons===0){w.current.delete(_.pointerId),w.current.size===0&&(j.current=null,k.current=null,E.current=null,y(!1));return}if(w.current.set(_.pointerId,{x:_.clientX,y:_.clientY}),w.current.size>=2){const[V,W]=[...w.current.values()],U=Math.hypot(V.x-W.x,V.y-W.y),q=E.current;if(E.current=U,q===null||q===0)return;const C=v.current?.getBoundingClientRect();g.current=!0,f(U/q,(V.x+W.x)/2-(C?.left??0),(V.y+W.y)/2-(C?.top??0));return}const D=k.current,O=j.current;if(!D||!O||!g.current&&Math.hypot(_.clientX-D.x,_.clientY-D.y)<o)return;g.current||(g.current=!0,y(!0),_.currentTarget.setPointerCapture?.(_.pointerId));const z=_.clientX-O.x,Y=_.clientY-O.y;j.current={x:_.clientX,y:_.clientY};const H=l.current.camera;l.current.options.onManualMove?.("pan"),x({...H,panX:H.panX-z/H.zoom,panY:H.panY-Y/H.zoom})},[x,o,f]),T=d.useCallback(_=>{if(w.current.delete(_.pointerId),_.currentTarget.releasePointerCapture?.(_.pointerId),w.current.size===1){const[D]=[...w.current.values()];j.current={...D},k.current={...D},E.current=null;return}w.current.size===0&&(j.current=null,k.current=null,E.current=null,y(!1))},[]),G=d.useCallback(_=>{if(l.current.options.enabled===!1||_.target!==_.currentTarget||_.ctrlKey||_.metaKey||_.altKey)return;const D=l.current.camera,{w:O,h:z}=m(),Y=(H,V)=>{const W=(H==="panX"?O:z)/D.zoom;l.current.options.onManualMove?.("pan"),x({...D,[H]:D[H]+V*W*rl})};switch(_.key){case"ArrowLeft":Y("panX",-1);break;case"ArrowRight":Y("panX",1);break;case"ArrowUp":Y("panY",-1);break;case"ArrowDown":Y("panY",1);break;case"+":case"=":h(Zt);break;case"-":case"_":h(1/Zt);break;case"0":c();break;default:return}_.preventDefault()},[x,c,m,h]);return{camera:i,setCamera:b,reset:c,zoomBy:h,viewportProps:{ref:v,tabIndex:0,role:"group",onPointerDown:R,onPointerMove:A,onPointerUp:T,onPointerCancel:T,onFocus:_=>{_.target===_.currentTarget&&_.currentTarget.matches(":focus-visible")&&$(nl)},onBlur:()=>$(null),onKeyDown:G,style:{touchAction:"none",cursor:I?"grabbing":"grab"}},didPan:()=>g.current,isDragging:I,hint:M}}const Qt="(prefers-reduced-motion: reduce)";function Cc(){const[e,t]=d.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia(Qt).matches);return d.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const r=window.matchMedia(Qt),o=()=>t(r.matches);return o(),r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[]),e}const Pn=d.createContext(null);function Lc({widget:e,scope:t,children:r}){const o=d.useMemo(()=>({widget:e,scope:t}),[e,t]);return n.jsx(Pn.Provider,{value:o,children:r})}function Ac(e){const t=d.useContext(Pn);if(!(!t||t.widget!==e))return t.scope}function Dc(e){if(e.length===0)return[];const t=[[e[0]]];for(let r=1;r<e.length;r++)il(e[r-1],e[r])?t.push([e[r]]):t[t.length-1].push(e[r]);return t}function Nc(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];let i=a[0],s=a[0];for(let l=1;l<e.length;l++){const u=a[l-1],v=u+zn(e[l].x-u,t);a.push(v),v<i&&(i=v),v>s&&(s=v)}return ol(i,s,r,o,t).map(l=>e.map((u,v)=>({...u,x:a[v]+l})))}function Pc(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];for(let s=1;s<e.length;s++){const l=a[s-1];a.push(l+zn(e[s].x-l,t))}const i=new Map;for(let s=0;s<e.length;s++){const l=[a[Math.max(0,s-1)],a[s],a[Math.min(e.length-1,s+1)]],u=Math.min(...l),v=Math.max(...l);if(!Number.isFinite(u)||!Number.isFinite(v))continue;const m=Math.ceil((r-v)/t),x=Math.floor((o-u)/t);for(let b=m;b<=x;b++){let f=i.get(b);f||(f={runs:[],last:-2},i.set(b,f));const c={...e[s],x:a[s]+b*t+0};f.last===s-1&&f.runs.length>0?f.runs[f.runs.length-1].push(c):f.runs.push([c]),f.last=s}}return[...i.keys()].sort((s,l)=>s-l).flatMap(s=>i.get(s)?.runs??[])}function ol(e,t,r,o,a){if(!(a>0)||!Number.isFinite(e)||!Number.isFinite(t))return[];const i=Math.ceil((r-t)/a),s=Math.floor((o-e)/a),l=[];for(let u=i;u<=s;u++)l.push(u*a+0);return l}function zn(e,t){const r=t/2;return((e+r)%t+t)%t-r}function il(e,t){const r=en(e),o=en(t),a=ll(r,o);if(a===0)return!1;const i=tn(sl(r,o));if(i===null||Math.asin(Math.min(1,Math.abs(i[2])))>=a)return!1;const l=[0,0,e.lat+t.lat>=0?1:-1],u=tn(cl(l,i));if(u===null)return!1;const v=we(r,o);return we(r,u)>v&&we(o,u)>v}function en({lat:e,lon:t}){const r=e*Math.PI/180,o=t*Math.PI/180,a=Math.cos(r);return[a*Math.cos(o),a*Math.sin(o),Math.sin(r)]}function we(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function sl(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function ll(e,t){return Math.acos(Math.max(-1,Math.min(1,we(e,t))))}function cl(e,t){const r=we(e,t);return[e[0]-r*t[0],e[1]-r*t[1],e[2]-r*t[2]]}function tn(e){const t=Math.hypot(e[0],e[1],e[2]);return t<1e-12?null:[e[0]/t,e[1]/t,e[2]/t]}export{mc as $,El as A,Il as B,Cl as C,Ol as D,Yl as E,Xa as F,Vl as G,ql as H,Kr as I,ho as J,ai as K,ec as L,lc as M,Zl as N,bn as O,ci as P,uc as Q,tc as R,fc as S,Fo as T,zo as U,hc as V,pc as W,xn as X,yc as Y,wn as Z,Co as _,To as a,dc as a0,Po as a1,No as a2,vc as a3,gc as a4,xc as a5,bc as a6,Io as a7,wc as a8,_n as a9,Dl as aA,tl as aB,Ac as aC,cc as aD,el as aE,Nc as aF,Pc as aG,kc as aa,Al as ab,ps as ac,gs as ad,Mc as ae,_c as af,Ec as ag,oc as ah,Rc as ai,Ao as aj,Sc as ak,Ai as al,Ic as am,Lc as an,Ll as ao,Xr as ap,ia as aq,qt as ar,Aa as as,Xl as at,jc as au,ol as av,$c as aw,Dc as ax,Tc as ay,Cc as az,Do as b,Rl as c,Sl as d,sc as e,Tl as f,hn as g,Nl as h,Pl as i,zl as j,Fl as k,Hl as l,Bl as m,Gl as n,Wl as o,Ul as p,Kl as q,ic as r,Jl as s,Ql as t,te as u,ac as v,Lo as w,rc as x,nc as y,Qo as z};
