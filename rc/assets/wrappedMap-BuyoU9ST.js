import{j as n}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{r as d}from"./ext-react-C0MU9AHG.js";import h,{css as J,keyframes as On,createGlobalStyle as Hn}from"./ext-styled-components-DeiMR9EC.js";import{r as nn,e as Gn,b as Xe,g as Ve,N as Bn,m as Wn,n as Un,C as Yn,t as ht}from"./TinyEssentials-HJGfkbEo.js";import{E as ot,ci as it,bb as Z,ab as le,ch as ye,c2 as Ne,n as Kn,F as je,m as ke,y as $e,bd as Xn,c9 as pt,cj as Vn,a2 as oe,bc as X,bK as mt,ck as qn,bN as Jn,aR as vt,az as pe,b9 as st,cf as Zn,cl as rn,cg as gt,g as Qn,b_ as ce,e as ie,a0 as er,cm as tr,cn as nr,bP as rr,au as ar,W as or,ba as re,co as ir,$ as an,c1 as _e,aJ as sr,aj as lr,bI as qe,bW as cr,bV as dr,b6 as ur,X as fr,l as Pe,B as on,I as Je,i as hr,cp as lt,c0 as sn,bS as pr,bA as mr,c7 as xt,aF as vr,cq as gr,c8 as bt,bH as wt}from"./Modal-C6cIDqnd.js";import{ef as He,eq as yt,e5 as Me,cg as xr,fT as br,gx as wr,eo as Ee,e4 as jt,af as yr,g9 as ue,fS as ln}from"./provider-arc-BnRiNI6g.js";import"./ksp-enum-names-iCV8VUFn.js";import"./logger-2_QM1wvD.js";import"./use-command-C4Oe_oDa.js";import{V as se,N as de,B as Ze,X as cn,Y as jr,G as kr,i as ae,Z as $r,T as _r,_ as ct,t as Mr,q as Er,H as Rr,h as Sr,r as dn,w as kt,d as Ir}from"./contributionsRead--YfXqupE.js";import{a as Tr,r as Lr,b as Cr}from"./Notice-BvsGXs2E.js";import{r as Ar}from"./ext-react-dom-DVisZhm3.js";import{l as Dr}from"./plan-Bv8eSH2X.js";import"./use-transmissions-m0Gpc-xX.js";import"./provider-patches-DTOMPZaz.js";import{r as Nr}from"./control-frame-to-read-frame-BhTf4Wbq.js";import{d as xe,a as Pr,e as zr}from"./resource-transfer-Bh8Pb6F8.js";function Rl({items:e,onSelect:t,onDismiss:r,"aria-label":o,style:a,header:i,footer:s,emptyLabel:l="No actions",otherLabel:u="Other"}){const m=d.useRef(null),p=d.useId(),[b,j]=d.useState(0),f=nn(e,u),c=f.flatMap(([,$])=>$),g=c.length;d.useEffect(()=>{const $=m.current;if(!$)return;if(g===0){$.focus();return}$.querySelectorAll('[role="menuitem"]')[b]?.focus()},[b,g]),d.useEffect(()=>{const $=w=>{const y=m.current;y&&w.target instanceof Node&&!y.contains(w.target)&&r()};return document.addEventListener("pointerdown",$),()=>document.removeEventListener("pointerdown",$)},[r]);const M=d.useCallback($=>{if($.key==="Escape"){$.stopPropagation(),r();return}if($.key==="Tab"){r();return}if(c.length!==0)switch($.key){case"ArrowDown":$.preventDefault(),j(w=>Math.min(w+1,c.length-1));break;case"ArrowUp":$.preventDefault(),j(w=>Math.max(w-1,0));break;case"Home":$.preventDefault(),j(0);break;case"End":$.preventDefault(),j(c.length-1);break}},[c.length,r]);return n.jsxs(Wr,{ref:m,role:g>0?"menu":void 0,"aria-label":o,onKeyDown:M,tabIndex:-1,style:a,children:[i,c.length===0?n.jsx(ot,{layout:"fill",children:l}):f.map(([$,w],y)=>n.jsxs("div",{...f.length>1?{role:"group","aria-labelledby":`${p}-group-${y}`}:{role:"none"},children:[f.length>1?n.jsx(Ur,{id:`${p}-group-${y}`,"aria-hidden":"true",children:$}):null,w.map(x=>{const _=c.indexOf(x);if(x.command)return n.jsx(Hr,{item:x,command:x.command,tabIndex:_===b?0:-1,onFocus:()=>j(_),onSelect:t},x.key);const v=x.disabled||x.unavailable!==void 0;return n.jsx(Or,{tip:Fr(x),children:n.jsx(un,{type:"button",role:"menuitem","aria-label":x["aria-label"],"data-predicted":x.advise?"at-risk":void 0,"aria-disabled":v||void 0,$disabled:v,tabIndex:_===b?0:-1,onFocus:()=>j(_),onClick:()=>{v||t(x.key)},children:x.label})},x.key)})]},$)),s]})}function Fr(e){return e.advise?`Likely to be refused: ${e.advise}.`:e.unavailable??e.tip}function Or({tip:e,children:t}){return e?n.jsx(Z,{text:e,children:t}):t}function Hr({item:e,command:t,tabIndex:r,onFocus:o,onSelect:a}){const i=it({command:t,unavailable:e.unavailable,advise:e.advise}),{control:s}=i,l=d.useRef(!1),u=s.command.handle.railed===!0,m=e.confirmLabel!==void 0;d.useEffect(()=>{l.current&&!u&&!s.isSent&&(l.current=!1,a(e.key))},[s.isSent,u,a,e.key]);const p=i.word??(s.isArmed?e.confirmLabel:null);return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip??e.tip,children:n.jsxs(un,{type:"button",role:"menuitem","aria-label":e["aria-label"],"aria-disabled":e.disabled||i.inert||void 0,$disabled:e.disabled||i.inert,tabIndex:r,onFocus:o,"data-command-edge":i.edge["data-command-edge"],"data-command-phase":i.edge["data-command-phase"],"data-stream":i.edge["data-stream"],"data-predicted":i.edge["data-predicted"],onClick:()=>{if(e.disabled||i.inert)return;const b=s.isArmed;s.press(m),!(m&&!b)&&(u?a(e.key):l.current=!0)},children:[n.jsx(Gr,{children:e.label}),n.jsx(Br,{"aria-hidden":"true",children:p})]})}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}const Gr=h.span`
  flex: 1;
`,Br=h.span`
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
`,Wr=h.div`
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
`,Ur=h.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  padding: var(--inset-menu-group-label);
`,un=h.button`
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
`;function Sl({settings:e,values:t,onChange:r}){return e.length===0?null:n.jsx(n.Fragment,{children:e.flatMap(o=>o.fields.map(a=>{const s=t?.[o.namespace]?.[a.key]??a.default,l=a.label??a.key,u=`augment-setting-${o.namespace}-${a.key}`;return a.type===He.Bool?n.jsx(Kn,{children:n.jsx(Gn,{checked:!!s,onChange:m=>r(o.namespace,a.key,m),label:l})},`${o.namespace}.${a.key}`):n.jsxs(je,{children:[n.jsx(ke,{htmlFor:u,children:l}),n.jsx($e,{id:u,type:a.type===He.Number?"number":"text",value:s===void 0?"":String(s),onChange:m=>{const p=m.target.value;if(a.type!==He.Number){r(o.namespace,a.key,p);return}if(p===""){r(o.namespace,a.key,void 0);return}const b=Number(p);Number.isFinite(b)&&r(o.namespace,a.key,b)}})]},`${o.namespace}.${a.key}`)}))})}function Il({fallback:e,gap:t="related-dense",children:r,...o}){return n.jsxs(n.Fragment,{children:[n.jsx(fn,{$gap:t,...o,children:r}),n.jsx(Yr,{children:e})]})}const fn=h.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>se[e]};
`,Yr=h.div`
  ${fn}:not(:empty) + & {
    display: none;
  }
`,$t=12,Te=8;function Kr(e,t,r){return{left:_t(e.x,t.w,r.w),top:_t(e.y,t.h,r.h)}}function _t(e,t,r){const o=e+$t;if(o+t<=r-Te)return o;const a=e-$t-t;return a>=Te?a:Math.max(Te,r-Te-t)}const Xr="–";function Tl({min:e,max:t,wrapsAt:r,className:o,...a}){const i=yt(e),s=yt(t);return e==null||t==null||i===null||s===null?n.jsx(De,{className:o,children:de}):r!==void 0&&Math.abs(s-i)>=r/2?n.jsx(De,{className:o,children:"(precesses)"}):n.jsx(Xn,{of:e.unit,separate:!0,...a,children:n.jsx(Vr,{min:e,max:t,className:o})})}function Vr({min:e,max:t,className:r}){const o=pt(e);return pt(t),Vn(e)?n.jsx(De,{className:r,children:n.jsxs(Jr,{children:[n.jsx("span",{"aria-hidden":"true",children:"~"}),n.jsx(oe,{children:"approximately "}),n.jsx(X,{value:e})]})}):n.jsxs(De,{className:r,children:[n.jsx("span",{"aria-hidden":"true",children:n.jsx(X,{value:e,hideUnitInGroup:!0})}),n.jsx(oe,{children:Ze(e,o)}),n.jsx(qr,{"aria-hidden":"true",children:Xr}),n.jsx(oe,{children:" to "}),n.jsx(X,{value:t})]})}const De=h.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-figure-parts);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,qr=h.span`
  color: var(--color-text-faint);
`,Jr=h.span`
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
`,Zr={app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"};function Ll({surface:e,pad:t,bordered:r=!1,radius:o,children:a,...i}){return n.jsx(Qr,{$surface:e,$pad:t,$bordered:r,$radius:o,...i,children:a})}const Qr=h.div`
  ${({$surface:e})=>e&&`background: ${Zr[e]};`}
  ${({$bordered:e})=>e&&"border: var(--border-width-hairline) solid var(--color-border-subtle);"}
  ${({$radius:e})=>e&&`border-radius: ${cn[e]};`}
  ${({$pad:e})=>e&&`padding: var(${jr[e]});`}
`,hn=d.forwardRef(function({equalWidth:t=!0,gap:r,children:o,...a},i){return n.jsx(ea,{ref:i,$equalWidth:t,$gap:r,...a,children:o})}),ea=h.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${({$equalWidth:e})=>e?"1fr":"auto"};
  align-items: stretch;
  width: max-content;
  max-width: 100%;
  gap: ${({$gap:e})=>e?se[e]:"var(--gap-related)"};
`,ta="3px",na=h(Cr)`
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
`;function ra({tone:e,dimmed:t,identityColor:r,standalone:o,...a}){return Lr(na,{...a,$tone:e,$dimmed:t,$identityColor:r,$standalone:o})}const Cl=Object.assign(ra,Tr);function Al(e,t){if(!t)return{disabled:!1,disabledReason:void 0,predictedOutcome:void 0,tip:void 0};const r=`${t.charAt(0).toUpperCase()}${t.slice(1)}`;return e.gateStopsPress===!0?{disabled:!0,disabledReason:r,predictedOutcome:void 0,tip:void 0}:{disabled:!1,disabledReason:void 0,predictedOutcome:"at-risk",tip:`Likely to be refused: ${t}.`}}function Dl({oneWaySeconds:e,delayReading:t,className:r}){const o=Me("s",e);return n.jsxs(aa,{className:r,role:"group","aria-label":"Signal delay",children:["one-way ~",n.jsx(X,{value:qn(o,t),...o.lessThan(60)?{scale:"never",decimals:1}:{}})]})}const aa=h.div`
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
`;function Nl(e){const t=Jn(),r=d.useId(),o=e!==null;d.useEffect(()=>{if(!(!t||!e))return t.register({id:r,...e})},[t,r,o]),d.useEffect(()=>{!t||!e||t.update(r,e)},[t,r,e])}function oa(e,t,r){return Math.abs(e-t)<r/10}function ia({commanded:e,expected:t,lastSeen:r,step:o}){const a=(l,u)=>l!=null&&u!=null&&oa(l,u,o),i=r??null;return{expected:t!=null&&!a(t,e)&&!a(t,i)?t:null,lastSeen:i,onCommanded:a(i,e)}}function pn({kind:e}){return n.jsx("svg",{"aria-hidden":"true",width:Et,height:Et,viewBox:"0 0 16 16",style:{display:"block",overflow:"visible"},children:e==="held"?n.jsx("rect",{x:"2",y:"2",width:"12",height:"12",style:Rt.held}):n.jsx("polygon",{points:"8,1.5 14.8,14 1.2,14",style:Rt.modelled})})}function Mt({kind:e,caption:t,left:r}){return n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,style:{...da,left:r},children:[n.jsx(pn,{kind:e}),n.jsx(oe,{children:t})]})}function Ge({kind:e,caption:t,main:r=!1,children:o}){return r?n.jsx(pe,{kind:e,caption:t,"data-role":e==="modelled"?"expected":"last-seen","data-held":e==="held"?"":void 0,children:o}):n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,"data-held":e==="held"?"":void 0,style:fa,children:[n.jsx(pn,{kind:e}),o,n.jsxs(oe,{"data-unit-currency":"",children:[", ",t]})]})}const sa={display:"flex",alignItems:"center",gap:"var(--gap-related)"},la={flex:1,position:"relative",display:"flex",alignItems:"center"},ca={width:"100%"},da={position:"absolute",top:"50%",transform:"translate(-50%, -50%)",display:"flex",pointerEvents:"none"},Et=16,Rt={held:{fill:vt.held.color,stroke:"var(--color-surface-app)",strokeWidth:3,paintOrder:"stroke"},modelled:{fill:vt.modelled.color,stroke:"var(--color-surface-app)",strokeWidth:3,strokeLinejoin:"round",paintOrder:"stroke"}},ua={fontSize:"var(--font-size-compact)",color:"var(--color-text-primary)",fontVariantNumeric:"tabular-nums",minWidth:"36px",textAlign:"right"},fa={display:"inline-flex",alignItems:"center",gap:"var(--gap-figure-parts)",fontSize:"var(--font-size-caption)",color:"var(--color-text-faint)"};function Pl({at:e,atAspect:t,narrow:r,wide:o,children:a,...i}){return n.jsx(pa,{$query:ha(e,t),$narrow:r,$wide:o,...i,children:a})}function ha(e,t){const r=[e===void 0?void 0:`(min-width: ${e}px)`,t===void 0?void 0:`(aspect-ratio >= ${t})`].filter(o=>o!==void 0);return r.length===0?void 0:r.join(" and ")}const pa=h.div`
  ${({$narrow:e})=>e}
  ${({$query:e,$wide:t})=>e===void 0?"":J`
          @container ${e} {
            ${t}
          }
        `}
`;function zl({slot:e,component:t,filter:r}){const o=kr(e),a=r?o.filter(r):o;return a.length===0?null:n.jsx(t,{entries:a})}function Fl({label:e,children:t,...r}){return n.jsxs(ga,{"data-control-line":"",...r,children:[n.jsx(Xe,{children:e}),n.jsx(xa,{children:t})]})}function Ol({children:e,...t}){return n.jsx(ma,{...t,children:n.jsx(va,{children:e})})}const ma=h.div`
  container-type: inline-size;
  min-width: 0;
`,va=h.div`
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
`,ga=h.div`
  display: grid;
  grid-column: span 2;
  grid-template-columns: subgrid;
  align-items: center;
  min-width: 0;

  @container (max-width: 11rem) {
    grid-column: 1 / -1;
    row-gap: var(--gap-related-dense);
  }
`,xa=h.div`
  display: flex;
  align-items: center;
  min-width: 0;
`;function Hl({label:e,lead:t,children:r,tone:o="neutral",aligned:a=!1,...i}){const s=d.useContext(mn);return n.jsxs(wa,{$aligned:a,$grouped:a&&s,...i,children:[n.jsx(ya,{children:e}),n.jsxs(ja,{$tone:o,children:[t,r]})]})}const mn=d.createContext(!1);function Gl({children:e,...t}){return n.jsx(ba,{...t,children:n.jsx(mn.Provider,{value:!0,children:e})})}const Qe="1.5ch",ba=h.div`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  column-gap: ${Qe};
  container-type: inline-size;
  min-width: 0;

  @container (max-width: 15rem) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 0.5em;
  }
`,wa=h.div`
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
`,ya=h.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,ja=h.span`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--gap-data-line);
  font-size: var(--font-size-value);
  font-variant-numeric: tabular-nums;
  min-width: 0;
  color: ${({$tone:e})=>st[e]};
`;function ka(e,t){return e.value!==void 0?n.jsx(X,{value:e.value(t)??null}):e.render(t)}function Bl({columns:e,rows:t,sections:r,rowKey:o,caption:a,empty:i,rowDetail:s,className:l}){const u=r??(t?[{id:"",title:null,rows:[...t]}]:[]),m=u.reduce((c,g)=>c+g.rows.length,0),[p,b]=d.useState(null),j=Zn(p),f=rn(p);return n.jsxs($a,{className:l,children:[n.jsx(_a,{ref:b,tabIndex:f,children:n.jsxs(Ma,{children:[n.jsx(Ea,{children:a}),n.jsx("thead",{children:n.jsx("tr",{children:e.map(c=>n.jsx(Ra,{scope:"col",$align:c.align??"start",style:{width:c.width,minWidth:c.minWidth},children:c.header},c.key))})}),m===0&&i!==void 0&&n.jsx("tbody",{children:n.jsx("tr",{children:n.jsx(Ca,{colSpan:e.length,children:i})})}),u.map(c=>n.jsxs("tbody",{children:[c.title!==null&&c.title!==void 0&&n.jsx("tr",{children:n.jsx(Sa,{scope:"rowgroup",colSpan:e.length,children:c.title})}),c.rows.map(g=>{const M=o(g),$=s?.(g),w=$!=null&&$!==!1&&$!=="";return n.jsxs(d.Fragment,{children:[n.jsx(Ia,{$hasDetail:w,children:e.map(y=>n.jsx(Ta,{as:y.rowHeader?"th":void 0,scope:y.rowHeader?"row":void 0,$align:y.align??"start",children:ka(y,g)},y.key))}),w?n.jsx("tr",{children:n.jsx(La,{colSpan:e.length,children:$})}):null]},M)})]},c.id))]})}),n.jsx(gt,{$position:"left",$visible:j.left}),n.jsx(gt,{$position:"right",$visible:j.right})]})}const $a=h.div`
  position: relative;
  min-width: 0;
  margin-inline: calc(-1 * var(--bleed-inline));
`,_a=h.div`
  display: flex;
  padding-inline: var(--bleed-inline);
  overflow-x: auto;
  min-width: 0;
  ${ye}
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`,Ma=h.table`
  width: 100%;
  border-collapse: collapse;
  font-size: var(--font-size-compact);
`,Ea=h.caption`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,Ra=h.th`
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
`,Sa=h.th`
  text-align: start;
  background: var(--color-surface-raised);
  color: var(--color-text-muted);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  padding: var(--inset-table-section);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ia=h.tr`
  &:not(:last-child) > td,
  &:not(:last-child) > th {
    border-bottom: ${({$hasDetail:e})=>e?"none":"1px solid var(--color-border-subtle)"};
  }
`,Ta=h.td`
  text-align: ${({$align:e})=>e};
  font-weight: inherit;
  color: var(--color-text-primary);
  padding: var(--inset-table-cell);
  font-variant-numeric: tabular-nums;
  vertical-align: baseline;
`,La=h.td`
  padding: var(--inset-table-detail);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ca=h.td`
  color: var(--color-text-faint);
  font-style: italic;
  padding: var(--inset-table-empty);
`;function Aa(e){const t=e.reason;switch(t){case"beyond-horizon":return e.resolvesByWaiting?"NOT YET COMPUTED":"CANNOT MODEL";case"under-physics":case"model-inapplicable":case"contested":case"insufficient-history":return"CANNOT MODEL";case"frame-unavailable":return"FRAME UNAVAILABLE";case"input-absent":return null;default:return t}}function Wl({declined:e,layout:t="inline"}){return n.jsx(Z,{text:e.note,focusable:!0,children:n.jsx(ot,{role:"status",layout:t,children:Aa(e)??"NO DATA"})})}function Ul({label:e,children:t,"aria-label":r,className:o,variant:a="popover",panelHeight:i="cap",chevron:s=!0,asButton:l=!1,buttonSize:u="md",defaultOpen:m=!1,open:p,onOpenChange:b}){const[j,f]=d.useState(m),c=p??j,g=R=>{f(R),b?.(R)},M=d.useId(),$=d.useRef(null),[w,y]=d.useState(null),x=rn(w),_=a==="inline"&&s,v=typeof e=="function"?e(c):e,I={ref:$,type:"button","aria-expanded":c,"aria-controls":M,"aria-label":r,onClick:()=>g(!c)},k=n.jsxs(n.Fragment,{children:[v,_&&n.jsx(za,{$open:c,children:n.jsx(Qn,{size:"var(--icon-size-control)"})})]});return n.jsxs(Da,{className:o,$variant:a,onKeyDown:R=>{R.key==="Escape"&&c&&(g(!1),$.current?.focus())},children:[l?n.jsx(Pa,{...I,variant:"ghost",size:u,$inline:a==="inline",children:k}):n.jsx(Na,{...I,$variant:a,$align:a==="inline"&&!s?"end":"between",children:k}),c&&n.jsx(Fa,{ref:y,id:M,role:"group",tabIndex:x,$variant:a,$panelHeight:i,children:t})]})}const Da=h.div`
  position: relative;
  display: ${({$variant:e})=>e==="inline"?"flex":"inline-flex"};
  flex-direction: column;
  width: ${({$variant:e})=>e==="inline"?"100%":"auto"};
`,Na=h.button`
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
`,Pa=h(ie)`
  ${({$inline:e})=>e&&J`
      align-self: flex-end;
    `}
`,za=h.span`
  display: inline-flex;
  flex-shrink: 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: transform var(--duration-base) var(--ease-standard);
  }
  transform: rotate(${({$open:e})=>e?90:0}deg);
`,Fa=h.div`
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
`;function Yl({space:e,...t}){return n.jsx(Oa,{$space:e,...t})}const Oa=h.hr`
  border: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  width: 100%;
  margin: ${({$space:e})=>e?`${se[e]} 0`:"0"};
`,Ha=160,Ga=24,Ba="...";function Kl({children:e,limit:t=Ha,subject:r,className:o}){const[a,i]=d.useState(!1),s=d.useId(),l=Wa(e,t);if(l===void 0)return n.jsx(n.Fragment,{children:e});const u=a?"Show less":"Show more";return n.jsxs(Ua,{className:o,children:[n.jsx("span",{id:s,children:a?e:`${l}${Ba}`})," ",n.jsx(Ya,{type:"button","data-expandable-toggle":"","aria-controls":s,"aria-expanded":a,"aria-label":r===void 0?void 0:`${u} of ${r}`,onClick:()=>i(m=>!m),children:u})]})}function Wa(e,t){if(e.length<=t+Ga)return;const r=e.lastIndexOf(" ",t);return r<=0?e.slice(0,t):e.slice(0,r)}const Ua=h.span`
  /* Long prose may carry a word wider than its column, and a broken word beats a sideways scroll. */
  overflow-wrap: break-word;
`,Ya=h(er)`
  /* Sits on the text's baseline as the paragraph's last word, so the cut and its undo read as one. */
  white-space: nowrap;
`;function Xl(e,t){const r=t.map(i=>i==null?null:xr(e,i.index)),o=r.length>0&&r.every(i=>i?.currency==="exact"),a=r.reduce((i,s)=>s?.currency!=="held"||s.asOfUt===null?i:i===null?s.asOfUt:Math.min(i,s.asOfUt),null);return i=>{const s=o?br(i):i;return a===null?s:{state:"held",value:s,asOfUt:Me("ut",a),grade:"held",reckoning:{status:"none"}}}}function Ka({anchor:e,style:t,children:r,...o}){const a=d.useContext(tr),[i,s]=d.useState(null),l=a??i,[u,m]=d.useState(null),[p,b]=d.useState(null),j=d.useRef(e);j.current=e;const f=d.useCallback(()=>{if(!u)return;const c=j.current,g=typeof c=="function"?c():c;if(!g)return;const M=u.getBoundingClientRect(),$=Kr(g,{w:M.width,h:M.height},{w:window.innerWidth,h:window.innerHeight});b(w=>w&&w.left===$.left&&w.top===$.top?w:$)},[u]);return d.useLayoutEffect(()=>{f();const c=j.current,g=typeof c=="function"?c():c,$=(g?document.elementFromPoint?.(g.x,g.y):null)?.closest(`[${nr}]`)??null;s(w=>w===$?w:$)}),d.useLayoutEffect(()=>{if(!u)return;const c=typeof ResizeObserver>"u"?null:new ResizeObserver(f);return c?.observe(u),window.addEventListener("resize",f),window.addEventListener("scroll",f,!0),()=>{c?.disconnect(),window.removeEventListener("resize",f),window.removeEventListener("scroll",f,!0)}},[u,f]),typeof document>"u"?null:Ar.createPortal(n.jsx(Xa,{ref:m,style:{...t,left:p?.left??0,top:p?.top??0,visibility:p===null?"hidden":t?.visibility},...o,children:r}),l??document.body)}const Xa=h.div`
  position: fixed;
  z-index: var(--z-dropdown);
`,Va=On`
  from { transform: translateX(0); }
  to { transform: translateX(var(--flow-stride)); }
`,qa=h.g`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${Va} 0.6s linear infinite;
  }
`;function Vl({stride:e,children:t}){return n.jsx(qa,{style:{"--flow-stride":`${e}px`},children:t})}function te({gap:e,inset:t=!1,wrap:r=!1,children:o,...a}){return n.jsx(Ja,{$gap:e,$inset:t,$wrap:r,...a,children:o})}const Ja=h.span`
  display: inline-flex;
  gap: ${({$gap:e})=>e?se[e]:"var(--gap-related)"};
  flex-shrink: ${({$wrap:e})=>e?1:0};
  ${({$wrap:e})=>e&&"flex-wrap: wrap; min-width: 0;"}
  ${({$inset:e})=>e&&"margin-left: var(--gap-inline-cluster);"}
`;function ql({groups:e,label:t,labelHidden:r=!1,placeholder:o="Filter...",maxHeight:a="14rem",maxLines:i=4,emptyLabel:s="Nothing matches the filter",segment:l="filters"}){const u=rr({segment:l,label:t,placeholder:o}),m=e.flatMap(p=>{const b=p.items.filter(j=>u.matches(`${p.label} ${j.label} ${j.tags?.join(" ")??""} ${j.searchText??""}`));return b.length>0?[{...p,items:b}]:[]});return n.jsx(Za,{"data-label-hidden":r?"":void 0,children:n.jsx(ar,{filter:u,children:n.jsx(or,{framed:!0,maxHeight:a,"aria-label":t,children:n.jsx(Qa,{gap:"related-compact",children:m.length===0?n.jsx(ot,{children:s}):m.map(p=>n.jsxs(ae,{gap:"related-dense",children:[n.jsx(re,{size:"xs",level:"muted",children:p.label}),n.jsx(eo,{items:p.items,maxLines:i,unbounded:u.active})]},p.id))})})})})}const Za=h.div`
  &[data-label-hidden] label {
    ${ir}
  }
`,Qa=h(ae)`
  padding-block: var(--gap-related-compact);
`;function eo({items:e,maxLines:t,unbounded:r}){const[o,a]=d.useState(void 0),[i,s]=d.useState(!1),l=d.useRef(null),u=d.useRef(null),m=d.useRef(void 0),p=i||r,b=p||o===void 0?e:e.slice(0,o),j=e.length-b.length,f=e.map(g=>g.id).join("\0"),c=d.useRef(f);return d.useLayoutEffect(()=>{if(c.current!==f&&(c.current=f,o!==void 0)){a(void 0);return}const g=u.current;if(p||!g||!l.current?.clientWidth)return;const M=Array.from(g.children),$=[...new Set(M.map(w=>w.offsetTop))].sort((w,y)=>w-y);if(!($.length<=t))if(o===void 0){const w=$[t-1]??0,y=M.filter(x=>x.offsetTop<=w).length;a(Math.max(1,y-1))}else a(Math.max(0,o-1))}),d.useLayoutEffect(()=>{const g=l.current;if(p||!g||typeof ResizeObserver>"u")return;let M=g.clientWidth;const $=new ResizeObserver(()=>{g.clientWidth===0||g.clientWidth===M||(M=g.clientWidth,a(void 0))});return $.observe(g),()=>$.disconnect()},[p]),d.useLayoutEffect(()=>{if(!i||m.current===void 0)return;const g=u.current?.children[m.current];m.current=void 0,g instanceof HTMLElement&&g.focus()},[i]),n.jsx("div",{ref:l,children:n.jsx(te,{gap:"related-dense",wrap:!0,children:n.jsxs("span",{ref:u,style:{display:"contents"},children:[b.map(g=>n.jsx(ie,{variant:"ghost",onClick:g.onSelect,children:g.tags&&g.tags.length>0?n.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"var(--gap-glyph)"},children:[g.label,g.tags.map(M=>n.jsx(an,{label:M},M))]}):g.label},g.id)),j>0?n.jsx(ie,{variant:"ghost",onClick:()=>{m.current=b.length,s(!0)},children:`Show ${j} more`}):null]})})})}const to=h.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>se[e]};

  &:has(> [data-headed-group-heading]:only-child) {
    display: none;
  }
`;function Jl({heading:e,children:t,gap:r="related-compact"}){return n.jsxs(to,{$gap:r,children:[e?n.jsx("div",{"data-headed-group-heading":"",children:e}):null,t]})}function Zl({action:e,below:t,resting:r,children:o,...a}){const i=e!=null&&e!==!1;return n.jsxs(ro,{...a,children:[n.jsxs(no,{children:[r===void 0?null:n.jsx(et,{"data-gives-way":i||void 0,children:r}),i?n.jsx(tt,{children:e}):null,t==null||t===!1?null:n.jsx(nt,{children:t})]}),o]})}const no=h.div`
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
`,et=h.div`
  grid-area: 1 / 1;
  pointer-events: none;
  font-size: var(--font-size-compact);
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    display: none;
  }
`,tt=h.div`
  grid-area: 1 / 1;
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,nt=h.div`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,ro=h.div`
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
`;function Ql(e){return n.jsx(ao,{...e})}const ao=h.span`
  display: none;
  @media (hover: none) {
    display: inline;
  }
`,St=12,oo=8,io=120;function ec({trigger:e,"aria-label":t,children:r}){const[o,a]=d.useState(!1),i=d.useRef(null),s=d.useRef(null),l=d.useRef(null),u=d.useId(),m=d.useCallback(()=>{s.current!==null&&(clearTimeout(s.current),s.current=null)},[]),p=()=>{m(),a(!0)},b=()=>{m(),s.current=setTimeout(()=>a(!1),io)},j=d.useCallback(()=>{m(),a(!1)},[m]);d.useEffect(()=>m,[m]),d.useEffect(()=>{if(!o)return;const c=g=>{g.key==="Escape"&&(g.stopPropagation(),j())};return document.addEventListener("keydown",c,!0),()=>document.removeEventListener("keydown",c,!0)},[o,j]);const f=()=>{const c=i.current?.getBoundingClientRect();if(!c)return null;const g=l.current?.offsetHeight??0,M=c.top-g-2*St;return{x:c.left,y:M+St>=oo?M:c.bottom}};return n.jsxs(n.Fragment,{children:[n.jsx(so,{ref:i,type:"button","aria-label":t,"aria-describedby":o?u:void 0,onPointerEnter:p,onPointerLeave:b,onFocus:p,onBlur:j,children:e}),o&&n.jsx(Ka,{anchor:f,onPointerEnter:m,onPointerLeave:b,children:n.jsx(lo,{ref:l,id:u,role:"tooltip",children:r})})]})}const so=h.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: default;

  ${ce}
`,lo=h.div`
  padding: var(--inset-popover);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  max-width: min(22rem, calc(100vw - 2 * var(--inset-popover)));
  overflow-wrap: anywhere;
`,co=4,uo=80,It=60,fo=30,rt=24,ho=32,Tt=56,Lt=rt;function Be(e,t,r){const{min:o,max:a,step:i}=t,s=e+r*i,l=Math.min(a,Math.max(o,s));if(!Number.isFinite(o))return l;const u=o+Math.round((l-o)/i)*i;return Math.min(a,Math.max(o,u))}function po(e){if(e.command)return n.jsx(mo,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(vn,{...o,onChange:o.onChange})}function mo(e){const{command:t,unavailable:r,...o}=e,a=_e({command:t,unavailable:r}),[i,s]=d.useState(null);return n.jsx(vn,{...o,value:i??o.value,disabled:a.inert,onChange:s,onCommit:l=>{s(null),a.send(l)},input:a,status:n.jsx(le,{visuallyHidden:!0,children:a.announce})})}function vn(e){const{value:t,min:r,max:o,step:a,orientation:i="horizontal",onChange:s,onCommit:l,input:u,status:m,format:p,"aria-label":b,label:j=b,disabled:f=!1,width:c,height:g}=e,M=i==="vertical",$=Math.max(rt,c??(M?Lt:Tt)),w=Math.max(rt,g??(M?Tt:Lt)),y=e.mode==="rate",x=r??Number.NEGATIVE_INFINITY,_=o??Number.POSITIVE_INFINITY,v={min:x,max:_,step:a},I=d.useRef(null),k=d.useRef(t);k.current=t;const R=d.useRef(s);R.current=s;const A=(e.mode==="rate"?e.stepsPerSecond:void 0)??fo,[T,B]=d.useState(0),C=p?p(t):String(Math.round(t)),E=_>x&&Number.isFinite(_-x)?(t-x)/(_-x):.5,D=d.useRef(null),O=L=>{f||L!==t&&(D.current=L,s(L))},z=L=>{if(!l){O(L);return}f||L===t||l(L)};d.useEffect(()=>{if(!y||T===0||f)return;const L=setInterval(()=>{const G=Math.max(x,Math.min(_,k.current+T*A*a*(It/1e3)));G!==k.current&&(D.current=G,R.current(G))},It);return()=>clearInterval(L)},[y,T,f,a,A,x,_]);const Y=L=>{if(f)return;let G=null;switch(L.key){case"ArrowRight":case"ArrowUp":G=Be(t,v,1);break;case"ArrowLeft":case"ArrowDown":G=Be(t,v,-1);break;case"Home":if(!Number.isFinite(x))return;G=x;break;case"End":if(!Number.isFinite(_))return;G=_;break;default:return}L.preventDefault(),z(G)},H=L=>i==="vertical"?L.clientY:L.clientX,V=L=>{f||(I.current={start:H(L),startValue:t},L.currentTarget.setPointerCapture(L.pointerId))},W=L=>{if(f||!I.current)return;const G=i==="vertical"?I.current.start-H(L):H(L)-I.current.start;if(y){const ne=G/uo;B(Math.max(-1,Math.min(1,ne)));return}const Re=G/co;O(Be(I.current.startValue,v,Re))},U=L=>{if(!I.current)return;I.current=null,B(0);const G=D.current;D.current=null,l&&G!==null&&l(G),L.currentTarget.hasPointerCapture(L.pointerId)&&L.currentTarget.releasePointerCapture(L.pointerId)},q=n.jsxs(xo,{...u?.edge,role:"slider","aria-label":b,"aria-orientation":i,"aria-valuenow":Number.isFinite(t)?t:void 0,"aria-valuemin":r,"aria-valuemax":o,"aria-valuetext":C,"aria-disabled":f||void 0,tabIndex:f?-1:0,$orientation:i,$disabled:f,$width:$,$height:w,$compact:(M?$:w)<ho,onKeyDown:Y,onPointerDown:V,onPointerMove:W,onPointerUp:U,onPointerCancel:U,children:[n.jsx(bo,{$orientation:i,style:i==="vertical"?{transform:`translateY(${(.5-E)*100}%)`}:{transform:`translateX(${(.5-E)*100}%)`},"aria-hidden":"true"}),n.jsx(wo,{$orientation:i,"aria-hidden":"true"}),n.jsx(yo,{"aria-hidden":"true",children:u?.word??C})]});return n.jsxs(vo,{children:[j!==!1&&n.jsx(go,{"aria-hidden":"true",children:j}),u?n.jsx(Z,{text:u.tip,children:q}):q,m]})}const vo=h.div`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--gap-related-packed);
`,go=h.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  white-space: nowrap;
`,xo=h.div`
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
`,bo=h.div`
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    ${e=>e.$orientation==="vertical"?"0deg":"90deg"},
    var(--color-border-subtle) 0 1px,
    transparent 1px ${e=>e.$orientation==="vertical"?"8px":"10px"}
  );
  opacity: 0.6;
  pointer-events: none;
`,wo=h.div`
  position: absolute;
  background: var(--color-accent-fg);
  pointer-events: none;
  ${e=>e.$orientation==="vertical"?"left: 0; right: 0; height: 2px; top: 50%;":"top: 0; bottom: 0; width: 2px; left: 50%;"}
`,yo=h.span`
  /* Last DOM sibling, so it paints over the absolute tape and caret without a z-index. */
  position: relative;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
  background: var(--color-surface-raised);
  padding: var(--inset-jog-wheel-label);
  pointer-events: none;
`;function tc({lock:e}){const t=wr(e)?jo(e):e,r=t.hint===void 0?t.reason:`${t.reason}. ${t.hint}`;return n.jsx(Z,{text:r,focusable:!0,children:n.jsxs($o,{role:"status","aria-label":r,children:[n.jsx(sr,{size:"1.2em"}),n.jsx(_o,{children:ko(t)})]})})}function jo(e){const t=[{capability:{kind:"topic",id:""},missing:e.locked}];return{...Dr(t,$r),locks:t}}function ko(e){const t=[...new Set(e.locks.flatMap(r=>r.missing.map(o=>o.name)))];return t.length>0?t.join(", "):e.reason}const $o=h.span`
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
`,_o=h.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Mo=h.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--gap-related-comfortable) var(--gap-section);
  font-size: var(--font-size-2xs);
  color: var(--color-text-primary);
`,Eo=h.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related-comfortable);
`,Ro=h.span`
  display: inline-block;
  flex: none;
  ${({$shape:e,$background:t})=>e==="line"?`width: 24px; height: 0; border-top: 2px solid ${t}; opacity: 0.6;`:e==="ramp"?`width: 72px; height: 8px; border-radius: var(--radius-regular); background: ${t};`:`width: 14px; height: 9px; background: ${t};`}
`,nc=.35;function rc({label:e,shape:t,background:r,swatchLabel:o}){return n.jsxs(Eo,{children:[n.jsx(Ro,{$shape:t,$background:r,...o===void 0?{"aria-hidden":!0}:{role:"img","aria-label":o}}),n.jsx("span",{"aria-hidden":o===void 0?void 0:!0,children:e})]})}function ac({children:e}){return n.jsx(Mo,{"data-map-legend":!0,children:e})}const Ct=1.4,At=1.7,So="var(--icon-size-standalone)",Io=1.8,Le="M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12",Dt="M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10",Nt="M7.76 7.76L4.2 4.2M16.24 7.76L19.8 4.2M16.24 16.24L19.8 19.8M7.76 16.24L4.2 19.8",Pt="M7 4.5V19.5M17 4.5V19.5",fe=(e,t)=>`M${e-2.5} ${t-2.5}l5 5M${e+2.5} ${t-2.5}l-5 5`,gn={prograde:{colour:"prograde",paths:[Le,"M12 6V2.5M6 12H2.5M18 12H21.5"],dot:[12,12]},retrograde:{colour:"prograde",paths:[Le,fe(12,12),"M7.76 7.76L5.3 5.3M16.24 7.76L18.7 5.3M12 18V21.5"]},normal:{colour:"normal",paths:["M12 4.5L19 17H5Z"],dot:[12,13]},antiNormal:{colour:"normal",paths:["M12 19.5L5 7H19Z",fe(12,11)]},radialOut:{colour:"radial",paths:[Dt,"M10 4.5L12 2.5L14 4.5M19.5 10L21.5 12L19.5 14M10 19.5L12 21.5L14 19.5M4.5 10L2.5 12L4.5 14"],dot:[12,12]},radialIn:{colour:"radial",paths:[Dt,"M10 2.5L12 4.5L14 2.5M21.5 10L19.5 12L21.5 14M10 21.5L12 19.5L14 21.5M2.5 10L4.5 12L2.5 14",fe(12,12)]},maneuver:{colour:"maneuver",paths:["M12 5L19 12L12 19L5 12Z","M12 5V2"],dot:[12,12]},target:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5"],dot:[12,12]},antiTarget:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5",fe(12,12)]},relativePlus:{colour:"target",paths:[Le,Nt],dot:[12,12]},relativeMinus:{colour:"target",paths:[Le,Nt,fe(12,12)]},parallelPlus:{colour:"target",paths:[Pt],dot:[12,12]},parallelMinus:{colour:"target",paths:[Pt,fe(12,12)]}},oc=Object.keys(gn);function zt({shape:e,colour:t,strokeWidth:r,dotRadius:o}){return n.jsxs("g",{fill:"none",stroke:t,strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",children:[e.paths.map(a=>n.jsx("path",{d:a},a)),e.dot&&n.jsx("circle",{cx:e.dot[0],cy:e.dot[1],r:o,fill:t,stroke:"none"})]})}function Q(e,t){const r=gn[e],o=`var(--color-marker-${r.colour})`,a=d.forwardRef(({size:i=So,strokeWidth:s=Io,label:l,style:u,...m},p)=>{const b={ref:p,xmlns:"http://www.w3.org/2000/svg",...typeof i=="number"?{width:i,height:i,style:u}:{style:{width:i,height:i,...u}},viewBox:"0 0 24 24","data-marker":e},j=n.jsxs(n.Fragment,{children:[n.jsx(zt,{shape:r,colour:"currentColor",strokeWidth:s+Ct,dotRadius:At+Ct/2}),n.jsx(zt,{shape:r,colour:o,strokeWidth:s,dotRadius:At})]});return l?n.jsx("svg",{...b,role:"img","aria-label":l,...m,children:j}):n.jsx("svg",{...b,"aria-hidden":"true",...m,children:j})});return a.displayName=t,a}const xn=Q("prograde","ProgradeIcon"),To=Q("retrograde","RetrogradeIcon"),bn=Q("normal","NormalIcon"),Lo=Q("antiNormal","AntiNormalIcon"),Co=Q("radialOut","RadialOutIcon"),wn=Q("radialIn","RadialInIcon"),Ao=Q("maneuver","ManeuverIcon"),Do=Q("target","TargetIcon"),No=Q("antiTarget","AntiTargetIcon"),Po=Q("relativePlus","RelativePlusIcon"),zo=Q("relativeMinus","RelativeMinusIcon"),Fo=Q("parallelPlus","ParallelPlusIcon"),Oo=Q("parallelMinus","ParallelMinusIcon"),ic=xn,sc=wn,lc=bn,cc={prograde:xn,retrograde:To,normal:bn,antiNormal:Lo,radialOut:Co,radialIn:wn,maneuver:Ao,target:Do,antiTarget:No,relativePlus:Po,relativeMinus:zo,parallelPlus:Fo,parallelMinus:Oo};function Ho(e,t){const r=o=>{let a=o;return t.map((i,s)=>{const l=s===t.length-1?a/i:Math.trunc(a/i);return a-=l*i,l})};return e.map((o,a)=>{const i=s=>r(s)[a];return{key:o,name:o,suffix:()=>o,width:a===0?4:2,pad:a===0?1:2,min:0,fraction:a===e.length-1,read:i,write:(s,l)=>(s??0)+(l-i(s??0))*t[a]}})}const Go=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Bo(){const{epochMs:e}=Ee();return e===void 0?Wo():Uo(e)}function Wo(){const e=Ee(),t=a=>Math.max(0,a)%e.year,r=a=>t(a)%e.day,o=(a,i,s,l,u,m,p,b)=>({key:a,name:i,suffix:()=>s,width:l,pad:u,min:m,fraction:!1,read:b,write:(j,f)=>{const c=Math.floor(Math.max(0,j??0));return c+(f-b(c))*p}});return[o("year","YEAR","Y",4,1,1,e.year,a=>Math.floor(Math.max(0,a)/e.year)+1),o("day","DAY","D",String(Math.ceil(e.year/e.day)).length,1,1,e.day,a=>Math.floor(t(a)/e.day)+1),o("hour","HR","h",2,2,0,e.hour,a=>Math.floor(r(a)/e.hour)),o("minute","MIN","min",2,2,0,e.minute,a=>Math.floor(r(a)%e.hour/e.minute)),o("second","SEC","s",2,2,0,1,a=>Math.floor(r(a)%e.minute))]}function Uo(e){const t=a=>new Date(e+Math.max(0,a)*1e3),r=a=>[a.getUTCDate(),a.getUTCMonth(),a.getUTCFullYear(),a.getUTCHours(),a.getUTCMinutes(),a.getUTCSeconds()],o=(a,i,s,l,u,m,p,b,j)=>({key:a,name:i,suffix:s,word:j,width:l,pad:u,min:m,fraction:!1,read:f=>r(t(f))[p]+b,write:(f,c)=>{const g=r(t(f??0));g[p]=c-b;const M=new Date(0);return M.setUTCFullYear(g[2],g[1],g[0]),M.setUTCHours(g[3],g[4],g[5],0),Math.round((M.getTime()-e)/1e3)}});return[o("day","DAY",()=>"d",2,2,1,0,0),o("month","MONTH",a=>a===null?"mon":"",2,2,1,1,1,a=>Go[t(a).getUTCMonth()]),o("year","YEAR",()=>"y",4,1,1,2,0),o("hour","HR",()=>"h",2,2,0,3,0),o("minute","MIN",()=>"min",2,2,0,4,0),o("second","SEC",()=>"s",2,2,0,5,0)]}function Yo(e){return e.replace(/\D/g,"").length}function yn(e,t){const r=Math.round(t*1e6)/1e6,[o,a]=String(r).split("."),i=o.padStart(e.pad,"0");return a===void 0?i:`${i}.${a}`}function Ko(e){return e.trim()!==""&&Number.isFinite(Number(e))}function Ft(e,t){return e.word?.(t)??yn(e,e.read(t))}const Xo=new Set([" ",":","."]);function jn({label:e,parts:t,value:r,onChange:o,disabled:a,describedBy:i,labelParts:s=!1,labelledBy:l,edge:u,onBlur:m}){const p=d.useId(),b=d.useRef({}),j=d.useRef(null),f=d.useRef(null),[c,g]=d.useState(null);d.useLayoutEffect(()=>{if(j.current===null)return;const v=b.current[j.current];j.current=null,v&&document.activeElement===v&&v.select()});const M=(v,I,k)=>{const R=Number(I),A=v.fraction?R:Math.round(R);return Math.max(0,v.write(k,Math.max(v.min,A)))},$=v=>c===null||c.key!==v.key?null:Object.is(c.against,r)?c:null,w=v=>{v!==void 0&&(j.current=v,b.current[v]?.focus())},y=(v,I,k)=>{const R=t[v],A=$(R)?.from??r;if(!Ko(I)){const C=I.trim()===""&&A!==null&&A!==r;g({key:R.key,text:I,from:A,against:C?A:r}),C&&o(A);return}const T=M(R,I,A),B=!I.includes(".")&&Yo(I)>=R.width;g(B?null:{key:R.key,text:I,from:A,against:T}),o(T),B&&document.activeElement===k&&w(t[v+1]?.key??R.key)},x=(v,I)=>{const k=t[I],{key:R}=v,A=f.current===k.key;if(f.current=null,(v.ctrlKey||v.metaKey)&&!v.altKey&&R.toLowerCase()==="a"){f.current=k.key;return}if(R==="ArrowUp"||R==="ArrowDown"){if(v.preventDefault(),r===null)return;g(null),j.current=k.key;const B=R==="ArrowUp"?1:-1;o(Math.max(0,k.write(r,k.read(r)+B)));return}if(R==="ArrowLeft"||R==="ArrowRight"){v.preventDefault(),w(t[I+(R==="ArrowLeft"?-1:1)]?.key);return}const T=A?null:$(k);if(R==="Backspace"){if(v.preventDefault(),T===null&&r!==null){g({key:k.key,text:"",from:r,against:r});return}if(T!==null&&T.text!==""){y(I,T.text.slice(0,-1),v.currentTarget);return}w(t[I-1]?.key);return}if(!(R.length!==1||v.ctrlKey||v.metaKey||v.altKey)){if(v.preventDefault(),/\d/.test(R)){y(I,`${T?.text??""}${R}`,v.currentTarget);return}if(R==="."&&k.fraction){const B=T?.text??(r===null?"":yn(k,k.read(r)));B.includes(".")||y(I,`${B}.`,v.currentTarget);return}Xo.has(R)&&w(t[I+1]?.key)}},_=r===null?"no value":t.map(v=>`${Ft(v,r)} ${v.suffix(r)}`.trim()).join(" ");return n.jsx(Vo,{...u,role:l?"group":void 0,"aria-labelledby":l,"data-disabled":a?"":void 0,onBlur:m,children:t.map((v,I)=>{const k=$(v),R=k!==null?k.text:r===null?"":Ft(v,r),A=`${p}-${v.key}`;return n.jsxs(qo,{children:[s?n.jsx(oe,{as:"label",htmlFor:A,children:v.name}):null,n.jsx(Jo,{...u,ref:T=>{b.current[v.key]=T},id:A,type:v.word?"text":"number",role:v.word?"spinbutton":void 0,inputMode:v.fraction?"decimal":"numeric","aria-label":`${e} ${v.name}`,"aria-describedby":r===null?i:void 0,"aria-valuenow":r===null?void 0:v.read(r),"aria-valuetext":_,min:v.word?void 0:v.min,step:v.word?void 0:v.fraction?"any":1,disabled:a,placeholder:r===null?de:void 0,style:{width:`${Math.max(v.pad,R.length,1)}ch`},value:R.endsWith(".")?R.slice(0,-1):R,onFocus:T=>T.currentTarget.select(),onMouseUp:T=>T.preventDefault(),onBlur:()=>{f.current=null,g(null)},onKeyDown:T=>x(T,I),onChange:T=>y(I,v.word?T.target.value.replace(/\D/g,""):T.target.value,T.currentTarget)}),v.suffix(r)===""?null:n.jsx(Zo,{"aria-hidden":"true",children:v.suffix(r)})]},v.key)})})}const Vo=h.div`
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
`,qo=h.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-unit-suffix);
`,Jo=h.input`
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
`,Zo=h.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-faint);
`;function Qo(e){const{year:t,day:r,hour:o,minute:a}=Ee(),i=Number.isFinite(e)?Math.max(0,e):0,s=Math.floor(i/t)+1,l=i%t,u=Math.floor(l/r)+1,m=l%r;return{year:s,day:u,hour:Math.floor(m/o),minute:Math.floor(m%o/a),second:Math.floor(m%a)}}function dc(e){const{year:t,day:r,hour:o,minute:a}=Ee();return(e.year-1)*t+(e.day-1)*r+e.hour*o+e.minute*a+e.second}function Ce(e){return _r(Me("s",e))}function ei(e){return e.command?n.jsx(ti,{...e,command:e.command}):n.jsx(kn,{value:e.value,label:e.label,steps:e.steps,onChange:e.onChange,disabled:e.disabled})}function ti({command:e,unavailable:t,...r}){const o=_e({command:e,unavailable:t});return n.jsx(kn,{value:r.value,label:r.label,steps:r.steps,onChange:o.send,disabled:o.inert,input:o})}const ni=h.span`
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
`,ri=h.div`
  position: relative;
`;function kn({value:e,onChange:t,label:r,disabled:o,steps:a,input:i}){const l=`${d.useId()}-absent`,u=e!==null&&Number.isFinite(e)?e:null,m=Ee(),{"data-command-phase":p,...b}=i?.edge??{"data-command-phase":""},j=a??[m.minute,10*m.minute,m.hour,m.day],[f,c]=d.useState(null),g=i&&f!==null?f:u,M=()=>{f!==null&&(c(null),f!==u&&t(f))},$=y=>{g!==null&&(c(null),t(g+y))},w=n.jsxs(ae,{gap:"related-dense",role:"group","aria-label":r,onBlur:y=>{i&&!y.currentTarget.contains(y.relatedTarget)&&M()},onKeyDown:y=>{i&&(y.key==="Enter"&&M(),y.key==="Escape"&&c(null))},children:[n.jsx(jn,{label:r,parts:Bo(),value:g,disabled:o,describedBy:l,labelParts:!0,edge:b,onChange:y=>i?c(y):t(y)}),g===null&&n.jsx(re,{id:l,level:"muted",size:"sm",children:`${de} no ${r.toLowerCase()} to show. Type one to state it.`}),j.length===0?null:n.jsxs(lr,{gap:"related-packed",wrap:!0,justify:"start",children:[n.jsx(re,{level:"faint",size:"sm",children:"NUDGE"}),j.map(y=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||g===null,"aria-label":`${r} earlier by ${Ce(y)}`,onMouseDown:x=>x.preventDefault(),onClick:()=>$(-y),children:`-${Ce(y)}`},`minus-${y}`)),j.map(y=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||g===null,"aria-label":`${r} later by ${Ce(y)}`,onMouseDown:x=>x.preventDefault(),onClick:()=>$(y),children:`+${Ce(y)}`},`plus-${y}`))]})]});return i?n.jsx(Z,{text:i.tip,children:n.jsxs(ri,{children:[w,n.jsx(ni,{"aria-hidden":"true",children:i.word}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}):w}const ai=h.span`
  margin-left: 0.6em;
  color: var(--color-text-muted);
`;function oi({observed:e,modelled:t,write:r}){if(t==null)return null;if(r===void 0){const o=t;return qe(e,o,cr())?n.jsx(Ot,{children:n.jsx(X,{value:o})}):null}return qe(e,t,dr(r))?n.jsx(Ot,{children:r(t)}):null}function Ot({children:e}){return n.jsx(ai,{"data-modelled-alongside":"",children:n.jsx(pe,{"data-held":"",kind:"modelled",caption:ct,children:e})})}function uc({value:e}){return n.jsxs(n.Fragment,{children:[n.jsx(X,{value:e}),n.jsx(oi,{observed:e.value,modelled:Mr(e)})]})}const ii={pending:"○",active:"◐",reached:"●",failed:"✕"},si={pending:"var(--color-text-muted)",active:"var(--color-go-text)",reached:"var(--color-go-text)",failed:"var(--color-nogo-text)"},li={fontSize:"var(--font-size-xs)"};function ci(e,t){return t&&(e==="pending"||e==="active")?"expected to fail":e}function di({state:e,expectedToFail:t}){const r=t&&(e==="pending"||e==="active");return n.jsx("span",{style:{...li,color:r?"var(--color-nogo-mark)":si[e]},"aria-hidden":"true",children:r?"●":ii[e]})}function fc({state:e,expectedToFail:t,title:r,optional:o,depth:a,source:i,description:s,held:l,lead:u,trailing:m,as:p="li"}){const b=n.jsx(di,{state:e,expectedToFail:t});return n.jsxs(p,{style:a?{...Ht,marginLeft:`${a*1.5}ch`}:Ht,children:[u,l===void 0?b:n.jsx(pe,{caption:Er(l),children:b}),n.jsxs("div",{style:ui,children:[n.jsxs("span",{style:e==="pending"?{...Gt,color:"var(--color-text-muted)"}:Gt,children:[r,o&&n.jsx("span",{style:fi,children:" (optional)"})]}),i!==void 0&&n.jsx("span",{style:hi,children:i}),s&&n.jsx("span",{style:pi,children:s})]}),n.jsx(oe,{children:ci(e,t)}),m]})}const Ht={display:"flex",gap:"var(--gap-related)",alignItems:"baseline"},ui={display:"flex",flexDirection:"column",gap:"var(--gap-line)",minWidth:0,flex:"1 1 auto"},Gt={fontSize:"var(--font-size-value)"},fi={color:"var(--color-text-muted)",fontStyle:"italic"},hi={fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)",letterSpacing:"calc(0.03em * var(--tracking-scale))"},pi={fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"};function hc({panZoom:e,label:t,style:r,onMouseMove:o,children:a}){const{style:i,ref:s,...l}=e.viewportProps;return n.jsxs(mi,{...l,ref:s,onMouseMove:o,"aria-label":t,style:{...i,...r},children:[a,n.jsx(vi,{role:"status",children:e.hint!==null&&n.jsx(gi,{children:e.hint})})]})}const mi=h.div`
  position: relative;
  width: 100%;
  height: 100%;
  user-select: none;
  ${ye}
`,vi=h.div`
  position: absolute;
  bottom: var(--gap-related);
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--z-base);
  max-width: calc(100% - 16px);
  pointer-events: none;
`,gi=h.div`
  padding: var(--inset-control);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  font-size: var(--font-size-compact);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;function pc({filled:e,of:t,tone:r="info",label:o}){const a=`${e} of ${t}`;return n.jsx(xi,{role:"img","aria-label":o===void 0?a:`${o}: ${a}`,"data-pips":"",children:Array.from({length:t},(i,s)=>n.jsx(bi,{$colour:ur[r],$filled:s<e},s))})}const xi=h.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  flex: none;
`,bi=h.span`
  width: 1em;
  height: 1em;
  border-radius: var(--radius-circle);
  border: var(--border-width-strong) solid ${({$colour:e})=>e};
  background: ${({$colour:e,$filled:t})=>t?e:"transparent"};
`,wi="predicted",yi=h.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-tiny-content);
  min-width: 0;
`,ji=h.div`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,ki=h.div`
  color: ${({$tone:e})=>st[e]};
  & > [data-held-host] {
    display: inline-flex;
    align-items: baseline;
    max-width: 100%;
  }
`,$i=h.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,_i=h.span`
  flex: none;
  white-space: pre;
`;function mc({label:e,subject:t,in:r,tone:o="neutral"}){return n.jsxs(yi,{children:[n.jsx(ji,{children:e}),n.jsx(ki,{$tone:o,children:n.jsxs(pe,{kind:"modelled",caption:wi,"data-held-host":"",children:[n.jsx($i,{children:t}),n.jsxs(_i,{children:[" · ",n.jsx(X,{value:r})]})]})})]})}function vc({id:e,label:t,value:r,options:o,onChange:a,hint:i}){const s=o.findIndex(l=>Nr(l.choice,r));return n.jsxs(je,{children:[n.jsx(ke,{htmlFor:e,children:t}),n.jsxs(fr,{id:e,value:s===-1?"":String(s),onChange:l=>{const u=o[Number(l.target.value)];u!==void 0&&a(u.choice)},children:[s===-1&&n.jsx("option",{value:"",disabled:!0}),o.map((l,u)=>n.jsx("option",{value:u,children:l.label},`${l.choice.kind}-${l.choice.bodyIndex??"none"}`))]}),i!==void 0&&n.jsx(Pe,{children:i})]})}const Mi=400,Ei=8,Ri=["a[href]","button","input","select","textarea","label","summary","audio","video","[contenteditable]:not([contenteditable='false'])","[role='button']","[role='link']","[role='slider']","[role='switch']","[role='checkbox']","[role='radio']","[role='tab']"].join(",");function Si(e,t){const r=t.closest(Ri);return r!==null&&e.contains(r)}function Bt(e,t,r){const o=document.createRange();for(const a of e.childNodes)if(!(a.nodeType!==Node.TEXT_NODE||!a.textContent?.trim())){o.selectNodeContents(a);for(const i of o.getClientRects?.()??[])if(t>=i.left&&t<=i.right&&r>=i.top&&r<=i.bottom)return!0}return!1}function Ii(e,t){let r,o,a=!1,i=!1;const s=()=>{i&&document.activeElement===e&&e.blur()},l=()=>{s(),i=!1},u=f=>{a=!0,window.getSelection()?.removeAllRanges(),t(f)},m=f=>{r?.();const c=f.target;if(f.button!==0||f.isPrimary===!1||!(c instanceof Element)||!e.contains(c)||Si(e,c))return;o=f.pointerType||"mouse";const g=f.clientX,M=f.clientY,$=o==="mouse"&&!Bt(c,g,M);$&&f.preventDefault(),i=document.activeElement!==e;let w=M,y=!1;const x=window.setTimeout(()=>u(w),Mi),_=k=>{if(w=k.clientY,a){window.getSelection()?.removeAllRanges();return}y||Math.hypot(k.clientX-g,w-M)<=Ei||(window.clearTimeout(x),$?u(w):y=!0)},v=()=>{s(),r?.()},I=k=>{a&&k.preventDefault()};window.addEventListener("pointermove",_),window.addEventListener("pointerup",v),window.addEventListener("pointercancel",v),document.addEventListener("selectstart",I),r=()=>{r=void 0,a=!1,o=void 0,window.clearTimeout(x),window.removeEventListener("pointermove",_),window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),document.removeEventListener("selectstart",I)}},p=f=>{const c=f.target;c instanceof Element&&e.toggleAttribute("data-over-text",Bt(c,f.clientX,f.clientY))},b=f=>{a&&f.cancelable&&f.preventDefault()},j=f=>{o&&o!=="mouse"&&f.preventDefault()};return e.addEventListener("pointerdown",m),e.addEventListener("pointermove",p),e.addEventListener("touchmove",b,{passive:!1}),e.addEventListener("contextmenu",j),e.addEventListener("click",l),()=>{r?.(),e.removeAttribute("data-over-text"),e.removeEventListener("pointerdown",m),e.removeEventListener("pointermove",p),e.removeEventListener("touchmove",b),e.removeEventListener("contextmenu",j),e.removeEventListener("click",l)}}const gc=d.forwardRef(function({drop:t,lifted:r=!1,offset:o=0,onPickUp:a,gap:i,children:s,...l},u){const m=d.useRef(null);d.useImperativeHandle(u,()=>m.current,[]);const p=d.useRef(a);p.current=a;const b=a!==void 0;return d.useEffect(()=>{if(!(!b||!m.current))return Ii(m.current,j=>p.current?.(j))},[b]),n.jsxs(Ci,{ref:m,"data-drop":t,"data-grabbable":b||void 0,$gap:i,...l,children:[r?n.jsx(Ti,{}):null,n.jsx(Li,{"data-lifted":r||void 0,style:r?{transform:`translateY(${o}px)`}:void 0,children:s})]})}),Ti=Hn`
  * {
    cursor: grabbing !important;
    user-select: none !important;
  }
`,Li=h.div`
  &[data-lifted] {
    position: relative;
    z-index: var(--z-sticky);
    background: var(--color-surface-panel);
    border-radius: var(--radius-regular);
    outline: var(--border-width-hairline) solid var(--color-focus);
    pointer-events: none;
  }
`,Ci=h.div`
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
`,Wt=1.3,Ai=h.div`
  flex: none;
  font-size: var(--font-size-value);
  line-height: ${Wt};
  height: ${({$lines:e})=>e*Wt}em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${({$lines:e})=>e};
`;function xc({lines:e,children:t,title:r}){return n.jsx(Z,{text:r,children:n.jsx(Ai,{$lines:e,children:t})})}const Di=h.span`
  /* Its own theme colour rather than whatever the nearest element gives it, so no ancestor's default can reach the words. */
  color: var(--color-neutral-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
`;function bc({job:e,transfer:t}){const r=xe(e.fromPartIds,t.titleOf),o=xe(e.toPartIds,t.titleOf),a=`${r} → ${o}`;return n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsx(Di,{style:Ni,children:a}),t.held&&n.jsx(on,{tone:"info",children:"held"})]}),n.jsxs(te,{wrap:!0,children:[n.jsxs(te,{wrap:!0,children:[n.jsx(Xe,{children:"Moved"}),n.jsxs(re,{size:"sm",children:[n.jsx(X,{value:e.moved,decimals:1}),e.requested!=null?n.jsxs(n.Fragment,{children:[" / ",n.jsx(X,{value:e.requested,decimals:1})]}):" / until full"]})]}),n.jsxs(te,{children:[n.jsx(Xe,{children:"Rate"}),n.jsx(re,{size:"sm",children:n.jsx(X,{value:e.rate??Me("units/s",0),decimals:1})})]})]}),n.jsx(te,{children:n.jsx(ie,{size:"sm",variant:"ghost",command:t.stop.with({all:!1,transferId:e.id},{label:`Stop ${e.resource} transfer, ${a}`}),children:"Stop"})})]})}const Ni={fontSize:"var(--font-size-value)",color:"var(--color-text-primary)",flex:1,minWidth:0},Pi=[{role:null,label:"Off"},{role:"from",label:"From"},{role:"to",label:"To"}];function zi({tank:e,transfer:t,state:r}){const{pick:o,setRole:a}=r,i=o.from.includes(e.partId)?"from":o.to.includes(e.partId)?"to":null,s=e.flowMode===jt.Out?"out only":e.flowMode===jt.In?"in only":null;return n.jsxs("fieldset",{style:$n,children:[n.jsx("legend",{style:Hi,children:e.title}),n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsxs(re,{size:"sm",children:[n.jsx(X,{value:e.amount,decimals:1})," /"," ",n.jsx(X,{value:e.capacity,decimals:0})]}),s&&n.jsx(an,{label:s}),e.locked&&n.jsx(on,{tone:"warn",children:"Locked"})]}),n.jsx(hn,{equalWidth:!1,children:Pi.map(({role:l,label:u})=>{const m=l===null?void 0:t.blockReason(e,l,o);return n.jsx(Ve,{size:"sm",pressed:i===l,disabled:m!==void 0,disabledReason:m,onClick:()=>a(e.partId,l),children:u},u)})})]})]})}function wc({transfer:e,state:t,form:r,onStarted:o,onCancel:a}){const[i,s]=d.useState(!0),[l,u]=d.useState(""),m=d.useId(),{pick:p}=t,b=e.tanks(p.resource),j=i?null:Number(l),f=Pr(p,j),c=n.jsx(ae,{children:b.map(_=>n.jsx(zi,{tank:_,transfer:e,state:t},_.partId))}),g=e.running.some(_=>_.resource===p.resource&&_.fromPartIds.some(v=>p.from.includes(v))&&_.toPartIds.some(v=>p.to.includes(v)));d.useEffect(()=>{g&&o?.()},[g,o]);const M=_=>_.length>0?xe(_,e.titleOf):"none",$=`${M(p.from)} → ${M(p.to)}`,w=`Transfer ${p.resource}, ${xe(p.from,e.titleOf)} to ${xe(p.to,e.titleOf)}`,y=n.jsxs(te,{children:[n.jsxs(hn,{equalWidth:!1,"aria-label":"Amount",children:[n.jsx(Ve,{size:"sm",pressed:i,onClick:()=>s(!0),children:"Until full"}),n.jsx(Ve,{size:"sm",pressed:!i,onClick:()=>s(!1),children:"Units"})]}),!i&&n.jsx($e,{"aria-label":"Amount in units",inputMode:"decimal",value:l,onChange:_=>u(_.target.value),style:Wi})]}),x=n.jsx(ie,{id:m,"aria-label":w,size:"sm",variant:"primary",unavailable:f,command:e.start.with(zr(p,j),{label:w}),children:"Transfer"});return r==="tray"?n.jsxs(te,{wrap:!0,style:Fi,children:[n.jsx(Z,{text:$,announce:!1,children:n.jsx("label",{htmlFor:m,style:Oi,children:$})}),y,n.jsxs(te,{children:[a&&n.jsx(Je,{type:"button","aria-label":"Cancel",onClick:a,children:n.jsx(hr,{size:14})}),x]})]}):n.jsxs(ae,{children:[c,n.jsxs(te,{wrap:!0,style:Bi,children:[n.jsxs("fieldset",{style:$n,children:[n.jsx("legend",{style:Gi,children:"Amount"}),y]}),n.jsxs(te,{children:[a&&n.jsx(ie,{size:"sm",variant:"ghost",onClick:a,children:"Cancel"}),x]})]})]})}const Fi={flexWrap:"wrap",width:"100%",columnGap:"var(--gap-related-compact)"},Oi={flex:"1 1 0",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},$n={border:0,margin:0,padding:0,minWidth:0},Hi={padding:0,fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},Gi={padding:0,fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)"},Bi={justifyContent:"space-between",flexWrap:"wrap"},Wi={width:"6em"};function Ui(e){if(e.command)return n.jsx(Yi,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(_n,{...o})}function Yi({command:e,unavailable:t,children:r,onClick:o,...a}){const i=it({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip,children:n.jsxs(_n,{...a,...i.edge,as:"button",interactive:!0,onClick:s=>{i.inert||(i.control.press(!1),o?.(s))},children:[r,n.jsx(Ki,{"aria-hidden":"true",children:i.word})]})}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}const Ki=h.span`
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
`;function _n({as:e,interactive:t=!1,selected:r=!1,wrap:o=!1,nested:a=!1,type:i,children:s,...l}){return n.jsx(Vi,{as:e??"li",type:i??(e==="button"?"button":void 0),$interactive:t,$selected:r,$wrap:o,$nested:a,...l,children:s})}const Mn=h.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
  color: var(--color-text-primary);
`,Xi="min(12ch, 100%)",Vi=h.li`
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

  & > ${Mn} {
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
`,yc=Object.assign(Ui,{Name:Mn}),jc={reached:{alpha:1,width:1},ahead:{alpha:.6,width:.5}};function kc(e,t){return e>t?"ahead":"reached"}const qi=65,En=38,Ji=72,Zi=Ji-En,Rn=55,at=137.508,Qi=10,es=1.5,ts=64,ns=60,rs=241,as=at-Math.floor(at),be=[{aliases:["liquidfuel"],hue:40},{aliases:["lqdhydrogen","hydrogen"],hue:205},{aliases:["electriccharge","ec"],hue:50},{aliases:["carbondioxide","co2","waste"],hue:65},{aliases:["monopropellant","monoprop"],hue:95},{aliases:["oxidizer"],hue:15},{aliases:["oxygen","air"],hue:190},{aliases:["water"],hue:215},{aliases:["ore"],hue:28},{aliases:["food"],hue:130},{aliases:["xenon"],hue:275},{aliases:["ablator"],hue:5},{aliases:["nitrogen","ammonia"],hue:175}];function Sn(e,t){const r=Math.abs(e-t)%360;return r>180?360-r:r}const os=be.map((e,t)=>{let r=1/0;for(let a=0;a<be.length;a++)a!==t&&(r=Math.min(r,Sn(e.hue,be[a].hue)));const o=r/2;return Math.max(0,Math.min(Qi,o-es))}),is=be.map((e,t)=>({aliases:e.aliases,centre:e.hue,radius:os[t]}));function ss(e,t=be){return t.find(r=>r.aliases.some(o=>e.includes(o)))}function In(e){let t=2166136261;for(let r=0;r<e.length;r++)t^=e.charCodeAt(r),t=Math.imul(t,16777619);return t>>>0}function Ut(e,t){return(e%t+t)%t}function ls(e){const r=In(`light:${e}`)/4294967295;return En+r*Zi}function cs(e){const t=ss(e);if(!t)return;const r=t.aliases.length===1?Rn:ls(e);return{hue:t.hue,lightness:r}}function ds(e){return is.some(({centre:t,radius:r})=>Sn(e,t)<r)}function us(e){const t=In(e);let r=Ut(t*at,360);const o=ns+(t>>>8)%rs+as;let a=0;for(;ds(r)&&a<ts;)r=Ut(r+o,360),a++;return r}function $c(e){const t=e.trim().toLowerCase(),r=cs(t),o=r?.hue??us(t),a=r?.lightness??Rn;return`hsl(${Math.round(o)}deg ${qi}% ${Math.round(a)}%)`}function _c(e){if(e.command)return n.jsx(fs,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(Tn,{...o})}function fs({command:e,unavailable:t,children:r,onClick:o,...a}){const i=it({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip,children:n.jsxs(Tn,{...a,...i.edge,onClick:s=>{i.inert||(i.send(),o?.(s))},children:[r,n.jsx(hs,{"aria-hidden":"true",children:i.word})]})}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}function Tn({selected:e,gap:t="caption",layout:r="stack",selectedLook:o="fill",children:a,...i}){return n.jsx(ps,{type:"button","aria-pressed":i["aria-expanded"]===void 0?e:void 0,$selected:e,$gap:t,$layout:r,$look:o,...i,children:a})}const hs=h.span`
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
`,ps=h.button`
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
`,ms=d.forwardRef(function(t,r){return t.command?n.jsx(vs,{...t,command:t.command,forwardedRef:r}):t.figure!==void 0?n.jsx(Ln,{...t,forwardedRef:r}):n.jsx(Cn,{ref:r,type:"range",...t})});function vs({command:e,unavailable:t,forwardedRef:r,...o}){const a=_e({command:e,unavailable:t});return n.jsx(Ln,{...o,forwardedRef:r,input:a,disabled:o.disabled})}function Ln({forwardedRef:e,input:t,value:r,min:o,max:a,step:i,figure:s,expected:l,expectedCaption:u=ct,lastSeen:m,lastSeenCaption:p="last reported",disabled:b,onChange:j,"aria-label":f,...c}){const[g,M]=d.useState(null);d.useEffect(()=>{if(g===null)return;const k=()=>M(null);return window.addEventListener("pointerup",k),window.addEventListener("pointercancel",k),()=>{window.removeEventListener("pointerup",k),window.removeEventListener("pointercancel",k)}},[g]);const[$,w]=d.useState(null),y=t?.control.isSent===!0;d.useEffect(()=>{y||w(null)},[y]);const x=g??$??r,_=ia({commanded:x,expected:l,lastSeen:m,step:i}),v=k=>`calc(8px + ${(k-o)/(a-o||1)} * (100% - 16px))`,I=k=>{t&&!t.inert&&w(k),t?.send(k)};return n.jsxs("div",{style:sa,children:[n.jsx(Z,{text:t?.tip,children:n.jsxs("div",{style:la,children:[n.jsx(Cn,{...c,...t?.edge,ref:e,type:"range",min:o,max:a,step:i,value:x??o,onPointerDown:()=>M(x??o),onChange:k=>{const R=Number(k.target.value);g!==null?M(R):I(R),j?.(k)},onPointerUp:k=>I(Number(k.currentTarget.value)),disabled:b,"aria-label":f,style:ca}),_.expected!==null&&n.jsx(Mt,{kind:"modelled",caption:u,left:v(_.expected)}),_.lastSeen!==null&&n.jsx(Mt,{kind:"held",caption:p,left:v(_.lastSeen)})]})}),n.jsxs("span",{style:{...ua,position:"relative"},children:[x===null?de:s(x),t&&n.jsx(gs,{"aria-hidden":"true",children:t.word})]}),n.jsx(le,{visuallyHidden:!0,children:t?.announce??null})]})}const gs=h.span`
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
`,Cn=h.input`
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
`;function xs({label:e,children:t,detail:r,tone:o="neutral",...a}){return n.jsxs(bs,{...a,children:[n.jsx(ws,{children:e}),n.jsx(ys,{$tone:o,children:t}),r!=null&&n.jsx(js,{children:r})]})}const bs=h.dl`
  display: flex;
  flex-direction: column;
  gap: var(--gap-caption);
  margin: 0;
  min-width: 0;
  padding: var(--inset-surface);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`,ws=h.dt`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,ys=h.dd`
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
`,js=h.dd`
  margin: 0;
  min-width: 0;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function Mc({slot:e}){const t=Rr(e);return t.length===0?null:n.jsx(n.Fragment,{children:t.map(r=>n.jsx(xs,{label:r.label,detail:r.detail,tone:r.tone??"neutral",children:n.jsx(ks,{entry:r})},r.id))})}function ks({entry:e}){if(e.value!==void 0)return n.jsx(X,{value:e.value});if(e.text===void 0)return n.jsx(Bn,{});const t=Sr(e.held);return t===null?n.jsx(n.Fragment,{children:e.text}):n.jsx(pe,{kind:t.kind,caption:t.caption,children:e.text})}function Ec(e){return e.command?n.jsx($s,{...e,command:e.command}):n.jsx(An,{steps:e,value:e.value,onChange:e.onChange,label:e.label,format:e.format??String,disabled:e.disabled??!1,marks:e,"data-testid":e["data-testid"],tip:e.disabled||e.value===null?e.disabledReason:void 0,children:e.children})}function $s(e){const{command:t,unavailable:r,value:o}=e,a=e.format??String,i=_e({command:t,unavailable:r});return n.jsx(An,{steps:e,value:o,onChange:i.send,label:e.label,format:a,disabled:i.inert,marks:e,"data-testid":e["data-testid"],edge:i.edge,tip:i.tip,trailing:n.jsxs(n.Fragment,{children:[n.jsx(_s,{"aria-hidden":"true",children:i.word}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]}),children:e.children})}const _s=h.span`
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
`;function Yt(e,t,r){return r===void 0?{disabled:e}:{"aria-disabled":e||void 0,"aria-describedby":e?t:void 0}}function An({steps:e,value:t,onChange:r,label:o,format:a,disabled:i,marks:s,children:l,"data-testid":u,edge:m,tip:p,trailing:b}){const j=d.useId(),f=d.useId(),c=e.options,g=c===void 0,M=typeof t=="number"?t:null,$=g?e.min??Number.NEGATIVE_INFINITY:0,w=g?e.max??Number.POSITIVE_INFINITY:Math.max((c?.length??0)-1,0),y=c&&t!==null?c.indexOf(t):-1,x=g?M!==null&&M<=$:y>=0&&y<=0,_=g?M!==null&&M>=w:y>=0&&y>=(c?.length??0)-1,v=C=>{i||C===void 0||C===t||r(C)},I=()=>s.startAt!==void 0?s.startAt:c?c[0]:Math.min(w,Math.max($,0)),k=C=>{if(t===null)return I();if(c){if(c.length===0)return;const D=y<0?C===1?c.length-1:0:y+C;return c[Math.min(Math.max(D,0),c.length-1)]}if(M===null)return;const E=(e.step??0)*C;return Math.min(w,Math.max($,M+E))},R=C=>{if(t===null)return I();if(c)return c[C==="start"?0:c.length-1];const E=C==="start"?$:w;return Number.isFinite(E)?E:void 0},A=s.expected===null||s.expected===void 0||s.expected===t?null:s.expected,T=s.lastSeen??null,B=s.lastSeen!==void 0&&s.lastSeen!==null&&s.lastSeen===t;return n.jsx(Z,{text:p,children:n.jsxs(Ms,{"data-testid":u,children:[n.jsx(Je,{type:"button","aria-label":`Decrease ${o}`,onClick:()=>v(k(-1)),...Yt(i||x,f,p),children:"−"}),n.jsxs(Es,{...m,role:"spinbutton",tabIndex:i?-1:0,"aria-label":o,"aria-valuenow":t===null?void 0:g?M??void 0:y<0?void 0:y,"aria-valuemin":Number.isFinite($)?$:void 0,"aria-valuemax":Number.isFinite(w)?w:void 0,"aria-valuetext":t===null?void 0:a(t),"aria-disabled":i||m?.["aria-disabled"]||void 0,"aria-describedby":l==null?void 0:j,onKeyDown:C=>{switch(C.key){case"ArrowUp":case"ArrowRight":C.preventDefault(),v(k(1));break;case"ArrowDown":case"ArrowLeft":C.preventDefault(),v(k(-1));break;case"Home":C.preventDefault(),v(R("start"));break;case"End":C.preventDefault(),v(R("end"));break}},children:[t===null?s.unknown??de:B?n.jsx(Ge,{kind:"held",caption:s.lastSeenCaption??"last reported",main:!0,children:a(t)}):a(t),A!==null&&n.jsx(Ge,{kind:"modelled",caption:ct,children:a(A)}),T!==null&&T!==t&&n.jsx(Ge,{kind:"held",caption:s.lastSeenCaption??"last reported",children:a(T)}),b]}),n.jsx(Je,{type:"button","aria-label":`Increase ${o}`,onClick:()=>v(k(1)),...Yt(i||_,f,p),children:"+"}),p!==void 0&&n.jsx(oe,{id:f,children:p}),l!=null&&n.jsx(Rs,{id:j,children:l})]})})}const Ms=h.div`
  display: inline-grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--gap-stepper);
`,Es=h.div`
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
`,Rs=h.div`
  grid-column: 1 / -1;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function Rc({label:e,value:t,onChange:r,suggestions:o,invalid:a,placeholder:i}){const s=d.useId(),l=`${s}-invalid`,u=d.useId(),m=d.useId(),p=k=>`${m}-${k}`,[b,j]=d.useState(!1),[f,c]=d.useState(-1),g=d.useRef(null),M=o.some(k=>k.key===t)?"":t,$=d.useMemo(()=>nn(Wn(o,M),"Other"),[o,M]),w=d.useMemo(()=>Un($),[$]),y=b&&w.length>0,x=()=>{j(!1),c(-1)},_=k=>{r(k),x()};d.useEffect(()=>{if(!b)return;const k=R=>{g.current?.contains(R.target)||(j(!1),c(-1))};return document.addEventListener("pointerdown",k),()=>document.removeEventListener("pointerdown",k)},[b]);const v=k=>{if(!b){k.key==="ArrowDown"&&j(!0);return}switch(k.key){case"Escape":k.stopPropagation(),x();break;case"ArrowDown":k.preventDefault(),c(R=>ht(R,1,w.length));break;case"ArrowUp":k.preventDefault(),c(R=>ht(R,-1,w.length));break;case"Enter":f>=0&&w[f]&&(k.preventDefault(),_(w[f].key));break}},I=y&&f>=0?w[f]:void 0;return n.jsxs(je,{children:[n.jsx(ke,{htmlFor:s,children:e}),n.jsxs(Ss,{ref:g,children:[n.jsx($e,{id:s,type:"text",role:"combobox","aria-expanded":y,"aria-controls":u,"aria-autocomplete":"list","aria-activedescendant":I?p(I.key):void 0,"aria-describedby":a==null?void 0:l,"aria-invalid":a==null?void 0:!0,autoComplete:"off",value:t,placeholder:i,onFocus:()=>j(!0),onBlur:x,onChange:k=>{r(k.target.value),j(!0),c(-1)},onKeyDown:v}),y&&n.jsx(Yn,{id:u,groups:$,flatOptions:w,activeIndex:f,selectedKey:t,getOptionId:p,onHoverIndex:c,onSelectKey:_,"aria-label":e})]}),a!=null&&n.jsx(Pe,{id:l,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}const Ss=h.div`
  position: relative;
  width: 100%;

  & > [role="listbox"] {
    position: static;
    margin-top: var(--gap-caption);
  }
`,Is=12,he=12,Ts=12,Kt=52,K=10,We=4;function Ls(e,t,r){const o=s=>e.map(l=>Number.parseFloat(s.mark(l).replace(/[^\d.-]/g,""))),a=o(r(We)),i=s=>o(s).every((l,u)=>l===a[u]);if(i(t))return t;for(let s=0;s<We;s++){const l=r(s);if(i(l))return l}return r(We)}function Sc({labelSide:e="left",value:t,min:r,max:o,width:a=92,height:i=220,fillHeight:s=!1,tickStep:l,zones:u,markers:m,groundLine:p,seaLevel:b,format:j,"aria-label":f}){const c=d.useRef(null),[g,M]=d.useState(i);d.useEffect(()=>{if(!s)return;const S=c.current;if(!S)return;const P=()=>{const ee=S.clientHeight;ee>0&&M(ee)};P();const N=new ResizeObserver(P);return N.observe(S),()=>N.disconnect()},[s]);const $=s?g:i,w=dn(t),{shown:y,held:x,caption:_,band:v}=w,{anchor:I,tip:k}=pr(_),R=y?.magnitude??Number.NaN,A=Number.isFinite(R)?y:null,T=r.magnitude,B=o.magnitude,C=B-T,E=Number.isFinite(R)?R:T,D=C>0?Math.max(T,Math.min(B,E)):T,O=A!=null,z=kt(o,{format:j}),Y=A==null?de:Ze({magnitude:E,unit:A.unit},{format:z.rung}),H=S=>Ze(S),V=[...(m??[]).flatMap(S=>S.label===void 0?[]:[S.bounds===void 0?`${S.label} ${H(S.value)}`:`${S.label} ${H(S.value)}, between ${H(S.bounds.lo)} and ${H(S.bounds.hi)}`]),...(u??[]).flatMap(S=>S.label===void 0?[]:[`${S.label} zone ${H(S.from.min(S.to))} to ${H(S.from.max(S.to))}`]),...p===void 0?[]:[`ground ${H(p)}`],...b===void 0?[]:[`sea level ${H(b)}`]],W=A==null||v===null?null:yr(v,A.unit)??null,U=Math.max(0,$-he-Ts),q=S=>{if(!(C>0))return he+U;const P=Math.max(0,Math.min(1,(S-T)/C));return he+(1-P)*U},L=S=>q(S.magnitude),G=he,Re=he+U,ne=e==="right",F=ne?a-Kt-K:Kt,me=ne?F+K+6:F-6,dt=ne?"start":"end",ut=(S,P)=>{const N=L(S),ee=S.greaterThan(o)?-1:S.lessThan(r)?1:0,ge=F-4,Ie=F+K+4,Oe=F+K/2;return n.jsxs("g",{"data-level":P?"sea":"ground",children:[n.jsx("line",{x1:ge,y1:N,x2:Ie,y2:N,stroke:P?"var(--color-info-mark)":"var(--color-text-primary)",strokeWidth:P?1.5:2,strokeDasharray:P?"3 2":void 0}),ee!==0&&n.jsx("polygon",{"data-off-scale":"true",points:`${Oe-4},${N-ee*2} ${Oe+4},${N-ee*2} ${Oe},${N+ee*4}`,fill:P?"var(--color-info-mark)":"var(--color-text-primary)"})]})},ze=[],Se=l?.magnitude??0;if(Se>0&&C>0){const S=Math.ceil(T/Se),P=Math.floor(B/Se+1e-9);for(let N=S;N<=P;N++)ze.push(N===0?0:N*Se)}const Fn=Ls(ze,z,S=>kt(o,{format:j,decimals:S})),ve=q(D),Fe=S=>U>0?(he+U-S)/U:0,ft=W!==null&&qe(Fe(ve),[Fe(L(W.lo)),Fe(L(W.hi))],mr())?W:null;return n.jsxs(Cs,{ref:c,...Ir(w),...I,...O?{role:"meter","aria-label":wt(f,_),...bt(_),"aria-valuenow":D,"aria-valuemin":T,"aria-valuemax":B,"aria-valuetext":V.length===0?Y:`${Y}; ${V.join("; ")}`}:{role:"img","aria-label":wt(`${f}: ${Y}`,_),...bt(_)},style:s?{height:"100%"}:void 0,children:[n.jsxs("svg",{width:a,height:$,viewBox:`0 0 ${a} ${$}`,"aria-hidden":"true",style:s?{display:"block",fontFamily:"var(--font-family-mono)"}:{display:"block",fontFamily:"var(--font-family-mono)",maxWidth:"100%",height:"auto"},children:[n.jsx("rect",{x:F,y:G,width:K,height:U,rx:2,fill:"var(--color-surface-raised)"}),u?.map(S=>{const P=L(S.from.max(S.to)),N=L(S.from.min(S.to)),ee=Math.max(0,N-P);return n.jsx("g",{children:n.jsx("rect",{x:F,y:P,width:K,height:ee,fill:S.color??"var(--color-warn-mark)",opacity:.55})},`zone-${N}-${P}-${S.label??""}`)}),b!==void 0&&C>0&&ut(b,!0),p!==void 0&&C>0&&ut(p,!1),ze.map(S=>{const P=q(S),N=O&&Math.abs(P-Math.max(G+4,Math.min(Re-4,ve)))<Is;return n.jsxs("g",{children:[n.jsx("line",{x1:ne?F+K+4:F-4,y1:P,x2:ne?F+K:F,y2:P,stroke:"var(--color-border-subtle)",strokeWidth:1}),!N&&n.jsx("text",{x:me,y:P,textAnchor:dt,dominantBaseline:"middle",fontSize:8,fill:"var(--color-text-faint)",children:Fn.mark(S)})]},`tick-${S}`)}),m?.map(S=>{const{bounds:P}=S,N=L(S.value),ee=S.color??"var(--color-accent-fg)";return n.jsxs("g",{"data-marker":S.label,children:[n.jsx("line",{x1:F,y1:N,x2:F+K,y2:N,stroke:ee,strokeWidth:2,strokeDasharray:"2 2"}),n.jsx("polygon",{points:ne?`${F},${N} ${F-5},${N-3} ${F-5},${N+3}`:`${F+K},${N} ${F+K+5},${N-3} ${F+K+5},${N+3}`,fill:"none",stroke:ee,strokeWidth:1.5}),P!==void 0&&["lo","hi"].map(ge=>{const Ie=L(P[ge]);return n.jsx(xt,{end:ge,x1:F,y1:Ie,x2:F+K,y2:Ie},ge)})]},`marker-${N}-${S.label??""}`)}),ft!==null&&["lo","hi"].map(S=>{const P=L(ft[S]);return n.jsx(xt,{end:S,x1:F,y1:P,x2:F+K,y2:P},S)}),O&&n.jsxs(n.Fragment,{children:[n.jsx("line",{x1:F-6,y1:ve,x2:F+K+6,y2:ve,stroke:"var(--color-accent-fg)",strokeWidth:2}),n.jsxs("text",{x:ne?me+2:me-2,y:Math.max(G+4,Math.min(Re-4,ve)),textAnchor:dt,dominantBaseline:"middle",fontSize:11,fontWeight:"bold",fill:"var(--color-accent-fg)",children:[z.mark(E),x&&n.jsx(vr,{size:5})]})]}),!O&&n.jsx(gr,{x:ne?me+8:me-8,y:G+U/2,size:11,children:de}),z.symbol!==""&&n.jsx("text",{x:F+K/2,y:G-3,textAnchor:"middle",fontSize:8,fill:"var(--color-text-faint)",children:z.symbol})]}),k]})}const Cs=h.div`
  display: block;
  max-width: 100%;
`;function Ic(e){return e.command?n.jsx(Ns,{...e,command:e.command}):n.jsx(Ps,{...e})}const As=h.div`
  position: relative;
  width: 100%;

`,Ds=h.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--gap-related);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`;function Ns({label:e,value:t,command:r,unavailable:o,invalid:a,placeholder:i,maxLength:s,"data-testid":l}){const u=d.useId(),m=`${u}-invalid`,p=_e({command:r,unavailable:o}),[b,j]=d.useState(null),f=!p.control.isSent,c=p.control.isRefused||p.control.isLost;d.useEffect(()=>{c&&j(null)},[c]),d.useEffect(()=>{f&&!c&&j(M=>M===t?null:M)},[f,c,t]);const g=()=>{b===null||b===t||p.inert||p.send(b)};return n.jsxs(je,{children:[n.jsx(ke,{htmlFor:u,children:e}),n.jsx(Z,{text:p.tip,children:n.jsxs(As,{children:[n.jsx($e,{...p.edge,"aria-describedby":a==null?void 0:m,"aria-invalid":a==null?void 0:!0,"data-testid":l,id:u,maxLength:s,onBlur:g,onChange:M=>j(M.target.value),onKeyDown:M=>{M.key==="Enter"&&g()},placeholder:i,type:"text",value:b??t}),n.jsx(Ds,{"aria-hidden":"true",children:p.word}),n.jsx(le,{visuallyHidden:!0,children:p.announce})]})}),a!=null&&n.jsx(Pe,{id:m,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}function Ps({label:e,value:t,onChange:r,invalid:o,placeholder:a,maxLength:i,disabled:s,"data-testid":l}){const u=d.useId(),m=`${u}-invalid`;return n.jsxs(je,{children:[n.jsx(ke,{htmlFor:u,children:e}),n.jsx($e,{"aria-describedby":o==null?void 0:m,"aria-invalid":o==null?void 0:!0,"data-testid":l,disabled:s,id:u,maxLength:i,onChange:p=>r(p.target.value),placeholder:a,type:"text",value:t}),o!=null&&n.jsx(Pe,{id:m,children:n.jsx(re,{size:"xs",tone:"warn",children:o})})]})}const zs=112;function Fs(e,t){try{return Me(e,1).in(t).magnitude}catch{return Number.NaN}}function Os(e,t){let r=e;return t.map((o,a)=>{if(!Number.isFinite(o)||o===0)return 0;const i=a===t.length-1?r/o:Math.trunc(r/o);return r-=i*o,i})}function Tc({value:e,unit:t,onChange:r,label:o,rungs:a,range:i,rate:s,disabled:l}){const u=d.useId(),{shown:m,held:p,caption:b}=dn(e),j=p?n.jsx(pe,{caption:b,children:o}):o,f=i,c=m?m.magnitude:Number.NaN,[g,M]=d.useState({}),$=_=>g[_]??null,w=(_,v)=>M(I=>({...I,[_]:v})),y=s?n.jsxs(ae,{gap:"related-packed",children:[n.jsx(po,{mode:"rate","aria-label":`${o} rate`,value:c,step:s.step,stepsPerSecond:s.stepsPerSecond,disabled:l||!Number.isFinite(c),format:Ue(t)?Bs:void 0,width:Ue(t)?zs:void 0,onChange:_=>r(ue(t,_))}),n.jsx(re,{level:"faint",size:"sm",children:`${s.step} ${Hs(t)} / notch`})]}):null;if(Ue(t))return n.jsxs(Ae,{children:[n.jsx(Ke,{"aria-hidden":"true",children:j}),n.jsxs(ae,{gap:"related-dense",children:[n.jsx(ei,{label:p&&b!==null?`${o}, ${b}`:o,value:Number.isFinite(c)?c:null,disabled:l,steps:s?[]:void 0,onChange:_=>r(ue(t,_))}),y]})]});if(a&&a.length>0){const _=a.map(k=>Fs(String(k),t));if(Gs(t,a))return n.jsxs(Ae,{children:[n.jsx(Ke,{id:`${u}-label`,children:j}),n.jsx(jn,{label:o,labelledBy:`${u}-label`,parts:Ho(a.map(String),_),value:Number.isFinite(c)?c:null,disabled:l,onChange:k=>r(ue(t,k))}),y]});const v=Os(c,_),I=(k,R)=>{const A=Ye(R);if(A===void 0){w(k,{text:R,against:v[k]});return}const T=v.map(C=>Number.isFinite(C)?C:0);T[k]=A;const B=T.reduce((C,E,D)=>Number.isFinite(_[D])?C+E*_[D]:C,0);w(k,{text:R,against:A}),r(ue(t,B))};return n.jsxs(Ae,{children:[n.jsx(Ke,{id:`${u}-label`,children:j}),n.jsx(Ks,{role:"group","aria-labelledby":`${u}-label`,children:a.map((k,R)=>n.jsxs(Xs,{children:[n.jsx(Vs,{type:"number",disabled:l,"aria-label":`${o} ${String(k)}`,value:Xt($(R),v[R]),onChange:A=>I(R,A.target.value)}),n.jsx(Vt,{"aria-hidden":"true",children:String(k)})]},String(k)))}),y]})}const x=_=>{const v=Ye(_);w(0,{text:_,against:v??c}),v!==void 0&&r(ue(t,v))};return n.jsxs(Ae,{children:[n.jsx(Us,{htmlFor:u,children:j}),n.jsxs(Ys,{children:[n.jsx(Nn,{id:u,type:"number",disabled:l,min:f?.min,max:f?.max,step:f?.step,value:Xt($(0),c),onChange:_=>x(_.target.value)}),n.jsx(Vt,{"aria-hidden":"true",children:t})]}),f?n.jsx(ms,{disabled:l,"aria-label":`${o} slider`,min:f.min,max:f.max,step:f.step??(f.max-f.min)/100,value:Number.isFinite(c)?c:f.min,onChange:_=>r(ue(t,Ye(_.target.value)??f.min))}):null,y]})}function Xt(e,t){return e!==null&&Object.is(e.against,t)?e.text:Number.isFinite(t)?String(Ws(t)):""}function Hs(e){return ln(e)??e}function Gs(e,t){return e==="s"&&t.every(r=>["y","d","h","min","s"].includes(String(r)))}function Ue(e){return ln(e)==="s"}function Bs(e){if(!Number.isFinite(e))return"";const{day:t,hour:r,minute:o,second:a}=Qo(e),i=s=>String(s).padStart(2,"0");return`D${t} ${i(r)}:${i(o)}:${i(a)}`}function Ye(e){const t=Number.parseFloat(e);return Number.isFinite(t)&&/\d/.test(e)?t:void 0}function Ws(e){return Number.isFinite(e)?Math.round(e*1e6)/1e6:0}const Ae=h.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,Dn=`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-dim);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
`,Us=h.label`
  ${Dn}
`,Ke=h.span`
  ${Dn}
`,Ys=h.div`
  display: grid;
  grid-template-columns: 1fr 4ch;
  align-items: center;
  gap: var(--gap-value-tag);
`,Nn=h.input`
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
`,Vt=h.span`
  white-space: nowrap;
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,Ks=h.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-unit-parts);
`,Xs=h.div`
  display: grid;
  grid-template-columns: minmax(4em, 1fr) auto;
  align-items: center;
  gap: var(--gap-unit-suffix);
  flex: 1 1 4.5em;
`,Vs=h(Nn)`
  width: 100%;
`,qs=200;function qt(e={}){const t=e.quietMs??qs;let r=null,o=Number.NEGATIVE_INFINITY,a=!0;return{wheel(i,s){return(r===null||i-o>t)&&(r=s&&a?"diagram":"page"),o=i,r},pageScrolled(){a=!1},pointerMovedInside(){a=!0},yieldToPage(){r="page"},get owner(){return r}}}const Js=16,Zs=400,Jt=120,Qs=Math.log(1.15)/100,el=.01;function tl(e,t,r){const o=t===1?e*Js:t===2?e*Zs:e,a=Math.max(-Jt,Math.min(Jt,o)),i=r&&Math.abs(o)<40?el:Qs;return Math.exp(-a*i)}function nl(e,t,r={}){const{quietMs:o}=r,a=d.useRef(qt({quietMs:o}));d.useEffect(()=>{a.current=qt({quietMs:o})},[o]);const[i,s]=d.useState(null);d.useEffect(()=>{e.current!==i&&s(e.current)}),d.useEffect(()=>{if(!i||!t)return;const l=x=>x instanceof Node&&i.contains(x);let u=null;const m=(x,_)=>u!==null&&(Math.abs(x-u.x)>=1||Math.abs(_-u.y)>=1);let p=!0,b=!1,j=!1;const f=()=>{const x=p||b;x!==j&&(j=x,x?i.addEventListener("wheel",y,{passive:!1}):i.removeEventListener("wheel",y))},c=x=>{u={x:x.clientX,y:x.clientY},!(x.ctrlKey||x.metaKey)&&a.current.wheel(performance.now(),l(x.target))},g=x=>{const _=m(x.clientX,x.clientY);u={x:x.clientX,y:x.clientY},!(!_||!l(x.target))&&(a.current.pointerMovedInside(),p=!0,f())},M=x=>{const _=x.target;(_===document||_ instanceof Node&&_.contains(i))&&(a.current.pageScrolled(),p=!1,f())},$=x=>{b=x.ctrlKey||x.metaKey,f()},w=()=>{b=!1,f()},y=x=>{const _=x.ctrlKey||x.metaKey;if(!_&&a.current.owner!=="diagram")return;const v=i.getBoundingClientRect(),I=tl(x.deltaY,x.deltaMode,_);if(t(I,x.clientX-v.left,x.clientY-v.top)===!1&&!_){a.current.yieldToPage();return}x.preventDefault()};return window.addEventListener("wheel",c,{capture:!0,passive:!0}),window.addEventListener("pointermove",g,{capture:!0,passive:!0}),window.addEventListener("scroll",M,{capture:!0,passive:!0}),window.addEventListener("keydown",$,{capture:!0}),window.addEventListener("keyup",$,{capture:!0}),window.addEventListener("blur",w),f(),()=>{window.removeEventListener("wheel",c,{capture:!0}),window.removeEventListener("pointermove",g,{capture:!0}),window.removeEventListener("scroll",M,{capture:!0}),window.removeEventListener("keydown",$,{capture:!0}),window.removeEventListener("keyup",$,{capture:!0}),window.removeEventListener("blur",w),i.removeEventListener("wheel",y)}},[i,t])}const rl="Arrow keys pan, + and - zoom, 0 resets",al=.15,Zt=1.25,ol={zoom:1,panX:0,panY:0};function Lc(e={}){const{home:t=ol,zoomAbout:r="pointer",panThreshold:o=3,enabled:a=!0}=e,[i,s]=d.useState(t),l=d.useRef({camera:i,options:e,home:t});l.current={camera:i,options:e,home:t};const u=d.useRef(null),m=e.elementRef??u,p=d.useCallback(()=>{const E=m.current?.getBoundingClientRect();return{w:E?.width??0,h:E?.height??0}},[]),b=d.useCallback(E=>{const{constrain:D}=l.current.options,O=p(),z=D&&O.w>0&&O.h>0?D(E,O):E;return l.current.camera=z,s(z),z},[p]),j=d.useCallback(E=>{b(typeof E=="function"?E(l.current.camera):E)},[b]),f=d.useCallback((E,D,O)=>{const z=l.current.camera,{minZoom:Y=.1,maxZoom:H=50}=l.current.options,V=typeof Y=="function"?Y(z):Y,W=Math.max(Math.min(V,z.zoom),Math.min(Math.max(H,z.zoom),z.zoom*E));if(W===z.zoom)return!1;const{w:U,h:q}=p();if(r==="centre")b({...z,zoom:W});else{const L=(D-U/2)/z.zoom+z.panX,G=(O-q/2)/z.zoom+z.panY;b({zoom:W,panX:L-(D-U/2)/W,panY:G-(O-q/2)/W})}return l.current.options.onManualMove?.("zoom"),!0},[b,p,r]);nl(m,d.useMemo(()=>a?f:null,[a,f]));const c=d.useCallback(()=>{l.current.options.onManualMove?.("reset"),b(l.current.home)},[b]),g=d.useCallback(E=>{const{w:D,h:O}=p();f(E,D/2,O/2)},[p,f]),[M,$]=d.useState(null),w=d.useRef(new Map),y=d.useRef(null),x=d.useRef(null),_=d.useRef(null),v=d.useRef(!1),[I,k]=d.useState(!1),R=d.useCallback(E=>{if(l.current.options.enabled!==!1&&!(E.pointerType==="mouse"&&E.button!==0)){if(w.current.set(E.pointerId,{x:E.clientX,y:E.clientY}),w.current.size===2){const[D,O]=[...w.current.values()];y.current=null,x.current=Math.hypot(D.x-O.x,D.y-O.y);return}v.current=!1,_.current={x:E.clientX,y:E.clientY},y.current={x:E.clientX,y:E.clientY},x.current=null}},[]),A=d.useCallback(E=>{if(!w.current.has(E.pointerId))return;if(E.pointerType==="mouse"&&E.buttons===0){w.current.delete(E.pointerId),w.current.size===0&&(y.current=null,_.current=null,x.current=null,k(!1));return}if(w.current.set(E.pointerId,{x:E.clientX,y:E.clientY}),w.current.size>=2){const[V,W]=[...w.current.values()],U=Math.hypot(V.x-W.x,V.y-W.y),q=x.current;if(x.current=U,q===null||q===0)return;const L=m.current?.getBoundingClientRect();v.current=!0,f(U/q,(V.x+W.x)/2-(L?.left??0),(V.y+W.y)/2-(L?.top??0));return}const D=_.current,O=y.current;if(!D||!O||!v.current&&Math.hypot(E.clientX-D.x,E.clientY-D.y)<o)return;v.current||(v.current=!0,k(!0),E.currentTarget.setPointerCapture?.(E.pointerId));const z=E.clientX-O.x,Y=E.clientY-O.y;y.current={x:E.clientX,y:E.clientY};const H=l.current.camera;l.current.options.onManualMove?.("pan"),b({...H,panX:H.panX-z/H.zoom,panY:H.panY-Y/H.zoom})},[b,o,f]),T=d.useCallback(E=>{if(w.current.delete(E.pointerId),E.currentTarget.releasePointerCapture?.(E.pointerId),w.current.size===1){const[D]=[...w.current.values()];y.current={...D},_.current={...D},x.current=null;return}w.current.size===0&&(y.current=null,_.current=null,x.current=null,k(!1))},[]),B=d.useCallback(E=>{if(l.current.options.enabled===!1||E.target!==E.currentTarget||E.ctrlKey||E.metaKey||E.altKey)return;const D=l.current.camera,{w:O,h:z}=p(),Y=(H,V)=>{const W=(H==="panX"?O:z)/D.zoom;l.current.options.onManualMove?.("pan"),b({...D,[H]:D[H]+V*W*al})};switch(E.key){case"ArrowLeft":Y("panX",-1);break;case"ArrowRight":Y("panX",1);break;case"ArrowUp":Y("panY",-1);break;case"ArrowDown":Y("panY",1);break;case"+":case"=":g(Zt);break;case"-":case"_":g(1/Zt);break;case"0":c();break;default:return}E.preventDefault()},[b,c,p,g]);return{camera:i,setCamera:j,reset:c,zoomBy:g,viewportProps:{ref:m,tabIndex:0,role:"group",onPointerDown:R,onPointerMove:A,onPointerUp:T,onPointerCancel:T,onFocus:E=>{E.target===E.currentTarget&&E.currentTarget.matches(":focus-visible")&&$(rl)},onBlur:()=>$(null),onKeyDown:B,style:{touchAction:"none",cursor:I?"grabbing":"grab"}},didPan:()=>v.current,isDragging:I,hint:M}}const Qt="(prefers-reduced-motion: reduce)";function Cc(){const[e,t]=d.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia(Qt).matches);return d.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const r=window.matchMedia(Qt),o=()=>t(r.matches);return o(),r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[]),e}const Pn=d.createContext(null);function Ac({widget:e,scope:t,children:r}){const o=d.useMemo(()=>({widget:e,scope:t}),[e,t]);return n.jsx(Pn.Provider,{value:o,children:r})}function Dc(e){const t=d.useContext(Pn);if(!(!t||t.widget!==e))return t.scope}function Nc(e){if(e.length===0)return[];const t=[[e[0]]];for(let r=1;r<e.length;r++)sl(e[r-1],e[r])?t.push([e[r]]):t[t.length-1].push(e[r]);return t}function Pc(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];let i=a[0],s=a[0];for(let l=1;l<e.length;l++){const u=a[l-1],m=u+zn(e[l].x-u,t);a.push(m),m<i&&(i=m),m>s&&(s=m)}return il(i,s,r,o,t).map(l=>e.map((u,m)=>({...u,x:a[m]+l})))}function zc(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];for(let s=1;s<e.length;s++){const l=a[s-1];a.push(l+zn(e[s].x-l,t))}const i=new Map;for(let s=0;s<e.length;s++){const l=[a[Math.max(0,s-1)],a[s],a[Math.min(e.length-1,s+1)]],u=Math.min(...l),m=Math.max(...l);if(!Number.isFinite(u)||!Number.isFinite(m))continue;const p=Math.ceil((r-m)/t),b=Math.floor((o-u)/t);for(let j=p;j<=b;j++){let f=i.get(j);f||(f={runs:[],last:-2},i.set(j,f));const c={...e[s],x:a[s]+j*t+0};f.last===s-1&&f.runs.length>0?f.runs[f.runs.length-1].push(c):f.runs.push([c]),f.last=s}}return[...i.keys()].sort((s,l)=>s-l).flatMap(s=>i.get(s)?.runs??[])}function il(e,t,r,o,a){if(!(a>0)||!Number.isFinite(e)||!Number.isFinite(t))return[];const i=Math.ceil((r-t)/a),s=Math.floor((o-e)/a),l=[];for(let u=i;u<=s;u++)l.push(u*a+0);return l}function zn(e,t){const r=t/2;return((e+r)%t+t)%t-r}function sl(e,t){const r=en(e),o=en(t),a=cl(r,o);if(a===0)return!1;const i=tn(ll(r,o));if(i===null||Math.asin(Math.min(1,Math.abs(i[2])))>=a)return!1;const l=[0,0,e.lat+t.lat>=0?1:-1],u=tn(dl(l,i));if(u===null)return!1;const m=we(r,o);return we(r,u)>m&&we(o,u)>m}function en({lat:e,lon:t}){const r=e*Math.PI/180,o=t*Math.PI/180,a=Math.cos(r);return[a*Math.cos(o),a*Math.sin(o),Math.sin(r)]}function we(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function ll(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function cl(e,t){return Math.acos(Math.max(-1,Math.min(1,we(e,t))))}function dl(e,t){const r=we(e,t);return[e[0]-r*t[0],e[1]-r*t[1],e[2]-r*t[2]]}function tn(e){const t=Math.hypot(e[0],e[1],e[2]);return t<1e-12?null:[e[0]/t,e[1]/t,e[2]/t]}export{vc as $,Rl as A,Tl as B,Cl as C,Hl as D,Kl as E,Ka as F,ql as G,Jl as H,Xr as I,po as J,oi as K,tc as L,cc as M,Ql as N,bn as O,di as P,fc as Q,nc as R,hc as S,Oo as T,Fo as U,pc as V,mc as W,xn as X,jc as Y,wn as Z,Co as _,Lo as a,uc as a0,zo as a1,Po as a2,gc as a3,xc as a4,bc as a5,wc as a6,To as a7,yc as a8,Mn as a9,Nl as aA,nl as aB,Dc as aC,dc as aD,tl as aE,Pc as aF,zc as aG,_c as aa,Dl as ab,ms as ac,xs as ad,Mc as ae,Ec as af,Rc as ag,ic as ah,Sc as ai,Do as aj,Ic as ak,Di as al,Tc as am,Ac as an,Al as ao,Kr as ap,ia as aq,qt as ar,Aa as as,Xl as at,kc as au,il as av,$c as aw,Nc as ax,Lc as ay,Cc as az,No as b,Sl as c,Il as d,lc as e,Ll as f,hn as g,Pl as h,zl as i,Fl as j,Ol as k,Gl as l,Bl as m,Wl as n,Ul as o,Yl as p,Vl as q,sc as r,Zl as s,ec as t,te as u,oc as v,Ao as w,ac as x,rc as y,ei as z};
