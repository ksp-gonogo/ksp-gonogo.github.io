import{j as n}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{r as d}from"./ext-react-C0MU9AHG.js";import g,{css as q,keyframes as On,createGlobalStyle as Hn}from"./ext-styled-components-DAuodqsN.js";import{r as tn,e as Bn,b as Ke,g as Ve,N as Un,m as Wn,n as Gn,C as Yn,t as ft}from"./TinyEssentials-CsMQoG86.js";import{E as ot,co as it,bd as Z,ab as se,cn as we,c9 as Ne,n as Xn,F as ye,m as je,y as $e,bf as Kn,cf as ht,cp as Vn,a2 as oe,be as J,bR as pt,cq as qn,bU as Jn,aT as mt,aB as ke,bb as nn,cl as Zn,cr as rn,cm as vt,g as Qn,c5 as le,e as ie,a0 as er,cs as tr,bW as nr,aw as rr,W as ar,bc as re,ct as or,$ as an,c8 as Me,aL as ir,al as sr,bP as qe,c1 as lr,c0 as cr,cu as st,bA as dr,b8 as ur,X as fr,l as Pe,B as on,I as Je,i as hr,cv as lt,c7 as sn,bz as pr,ac as ln,bZ as mr,bH as vr,cd as gt,aH as gr,cw as xr,ce as xt,bO as bt,ad as br}from"./Modal-DkfozcDj.js";import{e7 as He,ei as wt,dZ as _e,cf as wr,fL as yr,gp as jr,eg as Ee,dY as yt,ad as $r,g1 as ue,fK as cn}from"./context-CigOsMue.js";import"./ksp-enum-names-BnUKQiar.js";import"./logger-2_QM1wvD.js";import"./use-command-Dqf0OzDf.js";import{J as ce,N as de,p as Ze,K as dn,M as kr,v as Mr,e as ae,O as _r,H as Er,l as Rr,w as Sr,q as jt}from"./contributionsRead-BO2KCX6d.js";import{a as Ir,r as Tr,b as Cr}from"./Notice-kEfVHI2j.js";import{r as Lr}from"./ext-react-dom-DVisZhm3.js";import{l as Ar}from"./plan-DMNmOd45.js";import"./use-transmissions-CD8uRAN5.js";import"./provider-patches-DD9nEao7.js";import{r as Dr}from"./control-frame-to-read-frame-C7CcjMcQ.js";import{d as ge,a as Nr,e as Pr}from"./resource-transfer-B93Zc6r-.js";function bl({items:e,onSelect:t,onDismiss:r,"aria-label":o,style:a,header:i,footer:s,emptyLabel:l="No actions",otherLabel:f="Other"}){const m=d.useRef(null),p=d.useId(),[x,w]=d.useState(0),h=tn(e,f),c=h.flatMap(([,$])=>$),v=c.length;d.useEffect(()=>{const $=m.current;if(!$)return;if(v===0){$.focus();return}$.querySelectorAll('[role="menuitem"]')[x]?.focus()},[x,v]),d.useEffect(()=>{const $=j=>{const y=m.current;y&&j.target instanceof Node&&!y.contains(j.target)&&r()};return document.addEventListener("pointerdown",$),()=>document.removeEventListener("pointerdown",$)},[r]);const k=d.useCallback($=>{if($.key==="Escape"){$.stopPropagation(),r();return}if($.key==="Tab"){r();return}if(c.length!==0)switch($.key){case"ArrowDown":$.preventDefault(),w(j=>Math.min(j+1,c.length-1));break;case"ArrowUp":$.preventDefault(),w(j=>Math.max(j-1,0));break;case"Home":$.preventDefault(),w(0);break;case"End":$.preventDefault(),w(c.length-1);break}},[c.length,r]);return n.jsxs(Ur,{ref:m,role:v>0?"menu":void 0,"aria-label":o,onKeyDown:k,tabIndex:-1,style:a,children:[i,c.length===0?n.jsx(ot,{layout:"fill",children:l}):h.map(([$,j],y)=>n.jsxs("div",{...h.length>1?{role:"group","aria-labelledby":`${p}-group-${y}`}:{role:"none"},children:[h.length>1?n.jsx(Wr,{id:`${p}-group-${y}`,"aria-hidden":"true",children:$}):null,j.map(E=>{const u=c.indexOf(E);if(E.command)return n.jsx(Or,{item:E,command:E.command,tabIndex:u===x?0:-1,onFocus:()=>w(u),onSelect:t},E.key);const M=E.disabled||E.unavailable!==void 0;return n.jsx(Fr,{tip:zr(E),children:n.jsx(un,{type:"button",role:"menuitem","aria-label":E["aria-label"],"data-predicted":E.advise?"at-risk":void 0,"aria-disabled":M||void 0,$disabled:M,tabIndex:u===x?0:-1,onFocus:()=>w(u),onClick:()=>{M||t(E.key)},children:E.label})},E.key)})]},$)),s]})}function zr(e){return e.advise?`Likely to be refused: ${e.advise}.`:e.unavailable??e.tip}function Fr({tip:e,children:t}){return e?n.jsx(Z,{text:e,children:t}):t}function Or({item:e,command:t,tabIndex:r,onFocus:o,onSelect:a}){const i=it({command:t,unavailable:e.unavailable,advise:e.advise}),{control:s}=i,l=d.useRef(!1),f=s.command.handle.railed===!0,m=e.confirmLabel!==void 0;d.useEffect(()=>{l.current&&!f&&!s.isSent&&(l.current=!1,a(e.key))},[s.isSent,f,a,e.key]);const p=i.word??(s.isArmed?e.confirmLabel:null);return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip??e.tip,children:n.jsxs(un,{type:"button",role:"menuitem","aria-label":e["aria-label"],"aria-disabled":e.disabled||i.inert||void 0,$disabled:e.disabled||i.inert,tabIndex:r,onFocus:o,"data-command-edge":i.edge["data-command-edge"],"data-command-phase":i.edge["data-command-phase"],"data-stream":i.edge["data-stream"],"data-predicted":i.edge["data-predicted"],onClick:()=>{if(e.disabled||i.inert)return;const x=s.isArmed;s.press(m),!(m&&!x)&&(f?a(e.key):l.current=!0)},children:[n.jsx(Hr,{children:e.label}),n.jsx(Br,{"aria-hidden":"true",children:p})]})}),n.jsx(se,{visuallyHidden:!0,children:i.announce})]})}const Hr=g.span`
  flex: 1;
`,Br=g.span`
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
`,Ur=g.div`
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
`,Wr=g.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  padding: var(--inset-menu-group-label);
`,un=g.button`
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
`;function wl({settings:e,values:t,onChange:r}){return e.length===0?null:n.jsx(n.Fragment,{children:e.flatMap(o=>o.fields.map(a=>{const s=t?.[o.namespace]?.[a.key]??a.default,l=a.label??a.key,f=`augment-setting-${o.namespace}-${a.key}`;return a.type===He.Bool?n.jsx(Xn,{children:n.jsx(Bn,{checked:!!s,onChange:m=>r(o.namespace,a.key,m),label:l})},`${o.namespace}.${a.key}`):n.jsxs(ye,{children:[n.jsx(je,{htmlFor:f,children:l}),n.jsx($e,{id:f,type:a.type===He.Number?"number":"text",value:s===void 0?"":String(s),onChange:m=>{const p=m.target.value;if(a.type!==He.Number){r(o.namespace,a.key,p);return}if(p===""){r(o.namespace,a.key,void 0);return}const x=Number(p);Number.isFinite(x)&&r(o.namespace,a.key,x)}})]},`${o.namespace}.${a.key}`)}))})}function yl({fallback:e,gap:t="related-dense",children:r,...o}){return n.jsxs(n.Fragment,{children:[n.jsx(fn,{$gap:t,...o,children:r}),n.jsx(Gr,{children:e})]})}const fn=g.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>ce[e]};
`,Gr=g.div`
  ${fn}:not(:empty) + & {
    display: none;
  }
`,$t=12,Te=8;function Yr(e,t,r){return{left:kt(e.x,t.w,r.w),top:kt(e.y,t.h,r.h)}}function kt(e,t,r){const o=e+$t;if(o+t<=r-Te)return o;const a=e-$t-t;return a>=Te?a:Math.max(Te,r-Te-t)}const Xr="–";function jl({min:e,max:t,wrapsAt:r,className:o,...a}){const i=wt(e),s=wt(t);return e==null||t==null||i===null||s===null?n.jsx(De,{className:o,children:de}):r!==void 0&&Math.abs(s-i)>=r/2?n.jsx(De,{className:o,children:"(precesses)"}):n.jsx(Kn,{of:e.unit,separate:!0,...a,children:n.jsx(Kr,{min:e,max:t,className:o})})}function Kr({min:e,max:t,className:r}){const o=ht(e);return ht(t),Vn(e)?n.jsx(De,{className:r,children:n.jsxs(qr,{children:[n.jsx("span",{"aria-hidden":"true",children:"~"}),n.jsx(oe,{children:"approximately "}),n.jsx(J,{value:e})]})}):n.jsxs(De,{className:r,children:[n.jsx("span",{"aria-hidden":"true",children:n.jsx(J,{value:e,hideUnitInGroup:!0})}),n.jsx(oe,{children:Ze(e,o)}),n.jsx(Vr,{"aria-hidden":"true",children:Xr}),n.jsx(oe,{children:" to "}),n.jsx(J,{value:t})]})}const De=g.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-figure-parts);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,Vr=g.span`
  color: var(--color-text-faint);
`,qr=g.span`
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
`,Jr={app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"};function $l({surface:e,pad:t,bordered:r=!1,radius:o,children:a,...i}){return n.jsx(Zr,{$surface:e,$pad:t,$bordered:r,$radius:o,...i,children:a})}const Zr=g.div`
  ${({$surface:e})=>e&&`background: ${Jr[e]};`}
  ${({$bordered:e})=>e&&"border: var(--border-width-hairline) solid var(--color-border-subtle);"}
  ${({$radius:e})=>e&&`border-radius: ${dn[e]};`}
  ${({$pad:e})=>e&&`padding: var(${kr[e]});`}
`,hn=d.forwardRef(function({equalWidth:t=!0,gap:r,children:o,...a},i){return n.jsx(Qr,{ref:i,$equalWidth:t,$gap:r,...a,children:o})}),Qr=g.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${({$equalWidth:e})=>e?"1fr":"auto"};
  align-items: stretch;
  width: max-content;
  max-width: 100%;
  gap: ${({$gap:e})=>e?ce[e]:"var(--gap-related)"};
`,ea="3px",ta=g(Cr)`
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
      height: ${ea};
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
`;function na({tone:e,dimmed:t,identityColor:r,standalone:o,...a}){return Tr(ta,{...a,$tone:e,$dimmed:t,$identityColor:r,$standalone:o})}const kl=Object.assign(na,Ir);function Ml(e,t){if(!t)return{disabled:!1,disabledReason:void 0,predictedOutcome:void 0,tip:void 0};const r=`${t.charAt(0).toUpperCase()}${t.slice(1)}`;return e.gateStopsPress===!0?{disabled:!0,disabledReason:r,predictedOutcome:void 0,tip:void 0}:{disabled:!1,disabledReason:void 0,predictedOutcome:"at-risk",tip:`Likely to be refused: ${t}.`}}function _l({oneWaySeconds:e,delayReading:t,className:r}){const o=_e("s",e);return n.jsxs(ra,{className:r,role:"group","aria-label":"Signal delay",children:["one-way ~",n.jsx(J,{value:qn(o,t),...o.lessThan(60)?{scale:"never",decimals:1}:{}})]})}const ra=g.div`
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
`;function El(e){const t=Jn(),r=d.useId(),o=e!==null;d.useEffect(()=>{if(!(!t||!e))return t.register({id:r,...e})},[t,r,o]),d.useEffect(()=>{!t||!e||t.update(r,e)},[t,r,e])}function aa(e,t,r){return Math.abs(e-t)<r/10}function oa({commanded:e,expected:t,lastSeen:r,step:o}){const a=(l,f)=>l!=null&&f!=null&&aa(l,f,o),i=r??null;return{expected:t!=null&&!a(t,e)&&!a(t,i)?t:null,lastSeen:i,onCommanded:a(i,e)}}function pn({kind:e}){return n.jsx("svg",{"aria-hidden":"true",width:_t,height:_t,viewBox:"0 0 16 16",style:{display:"block",overflow:"visible"},children:e==="held"?n.jsx("rect",{x:"2",y:"2",width:"12",height:"12",style:Et.held}):n.jsx("polygon",{points:"8,1.5 14.8,14 1.2,14",style:Et.modelled})})}function Mt({kind:e,caption:t,left:r}){return n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,style:{...ca,left:r},children:[n.jsx(pn,{kind:e}),n.jsx(oe,{children:t})]})}function Be({kind:e,caption:t,main:r=!1,children:o}){return r?n.jsx(ke,{kind:e,caption:t,"data-role":e==="modelled"?"expected":"last-seen","data-held":e==="held"?"":void 0,children:o}):n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,"data-held":e==="held"?"":void 0,style:ua,children:[n.jsx(pn,{kind:e}),o,n.jsxs(oe,{"data-unit-currency":"",children:[", ",t]})]})}const ia={display:"flex",alignItems:"center",gap:"var(--gap-related)"},sa={flex:1,position:"relative",display:"flex",alignItems:"center"},la={width:"100%"},ca={position:"absolute",top:"50%",transform:"translate(-50%, -50%)",display:"flex",pointerEvents:"none"},_t=16,Et={held:{fill:mt.held.color,stroke:"var(--color-surface-app)",strokeWidth:3,paintOrder:"stroke"},modelled:{fill:mt.modelled.color,stroke:"var(--color-surface-app)",strokeWidth:3,strokeLinejoin:"round",paintOrder:"stroke"}},da={fontSize:"var(--font-size-compact)",color:"var(--color-text-primary)",fontVariantNumeric:"tabular-nums",minWidth:"36px",textAlign:"right"},ua={display:"inline-flex",alignItems:"center",gap:"var(--gap-figure-parts)",fontSize:"var(--font-size-caption)",color:"var(--color-text-faint)"};function Rl({at:e,atAspect:t,narrow:r,wide:o,children:a,...i}){return n.jsx(ha,{$query:fa(e,t),$narrow:r,$wide:o,...i,children:a})}function fa(e,t){const r=[e===void 0?void 0:`(min-width: ${e}px)`,t===void 0?void 0:`(aspect-ratio >= ${t})`].filter(o=>o!==void 0);return r.length===0?void 0:r.join(" and ")}const ha=g.div`
  ${({$narrow:e})=>e}
  ${({$query:e,$wide:t})=>e===void 0?"":q`
          @container ${e} {
            ${t}
          }
        `}
`;function Sl({slot:e,component:t,filter:r}){const o=Mr(e),a=r?o.filter(r):o;return a.length===0?null:n.jsx(t,{entries:a})}function Il({label:e,children:t,...r}){return n.jsxs(va,{"data-control-line":"",...r,children:[n.jsx(Ke,{children:e}),n.jsx(ga,{children:t})]})}function Tl({children:e,...t}){return n.jsx(pa,{...t,children:n.jsx(ma,{children:e})})}const pa=g.div`
  container-type: inline-size;
  min-width: 0;
`,ma=g.div`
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
`,va=g.div`
  display: grid;
  grid-column: span 2;
  grid-template-columns: subgrid;
  align-items: center;
  min-width: 0;

  @container (max-width: 11rem) {
    grid-column: 1 / -1;
    row-gap: var(--gap-related-dense);
  }
`,ga=g.div`
  display: flex;
  align-items: center;
  min-width: 0;
`;function Cl({label:e,lead:t,children:r,tone:o="neutral",aligned:a=!1,...i}){const s=d.useContext(mn);return n.jsxs(ba,{$aligned:a,$grouped:a&&s,...i,children:[n.jsx(wa,{children:e}),n.jsxs(ya,{$tone:o,children:[t,r]})]})}const mn=d.createContext(!1);function Ll({children:e,...t}){return n.jsx(xa,{...t,children:n.jsx(mn.Provider,{value:!0,children:e})})}const Qe="1.5ch",xa=g.div`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  column-gap: ${Qe};
  container-type: inline-size;
  min-width: 0;

  @container (max-width: 15rem) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 0.5em;
  }
`,ba=g.div`
  align-items: baseline;
  gap: var(--gap-data-line);
  min-width: 0;
  ${({$aligned:e,$grouped:t})=>e?t?q`
        display: grid;
        column-gap: ${Qe};
        grid-column: 1 / -1;
        grid-template-columns: subgrid;
      `:q`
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
    `:q`
        display: flex;
        flex-wrap: wrap;
      `}
`,wa=g.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,ya=g.span`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--gap-data-line);
  font-size: var(--font-size-value);
  font-variant-numeric: tabular-nums;
  min-width: 0;
  color: ${({$tone:e})=>nn[e]};
`;function ja(e,t){return e.value!==void 0?n.jsx(J,{value:e.value(t)??null}):e.render(t)}function Al({columns:e,rows:t,sections:r,rowKey:o,caption:a,empty:i,rowDetail:s,className:l}){const f=r??(t?[{id:"",title:null,rows:[...t]}]:[]),m=f.reduce((c,v)=>c+v.rows.length,0),[p,x]=d.useState(null),w=Zn(p),h=rn(p);return n.jsxs($a,{className:l,children:[n.jsx(ka,{ref:x,tabIndex:h,children:n.jsxs(Ma,{children:[n.jsx(_a,{children:a}),n.jsx("thead",{children:n.jsx("tr",{children:e.map(c=>n.jsx(Ea,{scope:"col",$align:c.align??"start",style:{width:c.width,minWidth:c.minWidth},children:c.header},c.key))})}),m===0&&i!==void 0&&n.jsx("tbody",{children:n.jsx("tr",{children:n.jsx(Ca,{colSpan:e.length,children:i})})}),f.map(c=>n.jsxs("tbody",{children:[c.title!==null&&c.title!==void 0&&n.jsx("tr",{children:n.jsx(Ra,{scope:"rowgroup",colSpan:e.length,children:c.title})}),c.rows.map(v=>{const k=o(v),$=s?.(v),j=$!=null&&$!==!1&&$!=="";return n.jsxs(d.Fragment,{children:[n.jsx(Sa,{$hasDetail:j,children:e.map(y=>n.jsx(Ia,{as:y.rowHeader?"th":void 0,scope:y.rowHeader?"row":void 0,$align:y.align??"start",children:ja(y,v)},y.key))}),j?n.jsx("tr",{children:n.jsx(Ta,{colSpan:e.length,children:$})}):null]},k)})]},c.id))]})}),n.jsx(vt,{$position:"left",$visible:w.left}),n.jsx(vt,{$position:"right",$visible:w.right})]})}const $a=g.div`
  position: relative;
  min-width: 0;
  margin-inline: calc(-1 * var(--bleed-inline));
`,ka=g.div`
  display: flex;
  padding-inline: var(--bleed-inline);
  overflow-x: auto;
  min-width: 0;
  ${we}
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`,Ma=g.table`
  width: 100%;
  border-collapse: collapse;
  font-size: var(--font-size-compact);
`,_a=g.caption`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,Ea=g.th`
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
`,Ra=g.th`
  text-align: start;
  background: var(--color-surface-raised);
  color: var(--color-text-muted);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  padding: var(--inset-table-section);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Sa=g.tr`
  &:not(:last-child) > td,
  &:not(:last-child) > th {
    border-bottom: ${({$hasDetail:e})=>e?"none":"1px solid var(--color-border-subtle)"};
  }
`,Ia=g.td`
  text-align: ${({$align:e})=>e};
  font-weight: inherit;
  color: var(--color-text-primary);
  padding: var(--inset-table-cell);
  font-variant-numeric: tabular-nums;
  vertical-align: baseline;
`,Ta=g.td`
  padding: var(--inset-table-detail);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ca=g.td`
  color: var(--color-text-faint);
  font-style: italic;
  padding: var(--inset-table-empty);
`;function La(e){const t=e.reason;switch(t){case"beyond-horizon":return e.resolvesByWaiting?"NOT YET COMPUTED":"CANNOT MODEL";case"under-physics":case"model-inapplicable":case"contested":case"insufficient-history":return"CANNOT MODEL";case"frame-unavailable":return"FRAME UNAVAILABLE";case"input-absent":return null;default:return t}}function Dl({declined:e,layout:t="inline"}){return n.jsx(Z,{text:e.note,focusable:!0,children:n.jsx(ot,{role:"status",layout:t,children:La(e)??"NO DATA"})})}function Nl({label:e,children:t,"aria-label":r,className:o,variant:a="popover",panelHeight:i="cap",chevron:s=!0,asButton:l=!1,buttonSize:f="md",defaultOpen:m=!1,open:p,onOpenChange:x}){const[w,h]=d.useState(m),c=p??w,v=S=>{h(S),x?.(S)},k=d.useId(),$=d.useRef(null),[j,y]=d.useState(null),E=rn(j),u=a==="inline"&&s,M=typeof e=="function"?e(c):e,I={ref:$,type:"button","aria-expanded":c,"aria-controls":k,"aria-label":r,onClick:()=>v(!c)},b=n.jsxs(n.Fragment,{children:[M,u&&n.jsx(Pa,{$open:c,children:n.jsx(Qn,{size:"var(--icon-size-control)"})})]});return n.jsxs(Aa,{className:o,$variant:a,onKeyDown:S=>{S.key==="Escape"&&c&&(v(!1),$.current?.focus())},children:[l?n.jsx(Na,{...I,variant:"ghost",size:f,$inline:a==="inline",children:b}):n.jsx(Da,{...I,$variant:a,$align:a==="inline"&&!s?"end":"between",children:b}),c&&n.jsx(za,{ref:y,id:k,role:"group",tabIndex:E,$variant:a,$panelHeight:i,children:t})]})}const Aa=g.div`
  position: relative;
  display: ${({$variant:e})=>e==="inline"?"flex":"inline-flex"};
  flex-direction: column;
  width: ${({$variant:e})=>e==="inline"?"100%":"auto"};
`,Da=g.button`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-glyph);
  padding: var(--inset-glyph-button);
  background: none;
  border: none;
  color: inherit;
  cursor: pointer;
  ${({$variant:e,$align:t})=>e==="inline"&&q`
      justify-content: ${t==="end"?"flex-end":"space-between"};
      width: 100%;
      text-align: start;
      border-radius: var(--radius-regular);
      &:hover {
        background: var(--color-surface-sunken);
      }
    `}
  ${le}
`,Na=g(ie)`
  ${({$inline:e})=>e&&q`
      align-self: flex-end;
    `}
`,Pa=g.span`
  display: inline-flex;
  flex-shrink: 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: transform var(--duration-base) var(--ease-standard);
  }
  transform: rotate(${({$open:e})=>e?90:0}deg);
`,za=g.div`
  ${({$variant:e})=>e==="popover"?q`
          position: absolute;
          top: 100%;
          right: 0;
          /* Local sibling ordering: lifts the popped panel above following rows, off the app z ladder. */
          z-index: 1;
          margin-top: var(--gap-disclosure);
        `:q`
          position: static;
          width: 100%;
          margin-top: var(--gap-disclosure);
        `}
  /* An accordion body grows in flow up to a cap, then scrolls, never spilling past the row below. */
  ${({$variant:e,$panelHeight:t})=>e==="inline"&&t==="cap"?q`
          max-height: 16rem;
          overflow-y: auto;
          ${we}
        `:""}
  padding: var(--inset-surface);
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`;function Pl({space:e,...t}){return n.jsx(Fa,{$space:e,...t})}const Fa=g.hr`
  border: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  width: 100%;
  margin: ${({$space:e})=>e?`${ce[e]} 0`:"0"};
`,Oa=160,Ha=24,Ba="...";function zl({children:e,limit:t=Oa,subject:r,className:o}){const[a,i]=d.useState(!1),s=d.useId(),l=Ua(e,t);if(l===void 0)return n.jsx(n.Fragment,{children:e});const f=a?"Show less":"Show more";return n.jsxs(Wa,{className:o,children:[n.jsx("span",{id:s,children:a?e:`${l}${Ba}`})," ",n.jsx(Ga,{type:"button","data-expandable-toggle":"","aria-controls":s,"aria-expanded":a,"aria-label":r===void 0?void 0:`${f} of ${r}`,onClick:()=>i(m=>!m),children:f})]})}function Ua(e,t){if(e.length<=t+Ha)return;const r=e.lastIndexOf(" ",t);return r<=0?e.slice(0,t):e.slice(0,r)}const Wa=g.span`
  /* Long prose may carry a word wider than its column, and a broken word beats a sideways scroll. */
  overflow-wrap: break-word;
`,Ga=g(er)`
  /* Sits on the text's baseline as the paragraph's last word, so the cut and its undo read as one. */
  white-space: nowrap;
`;function Fl(e,t){const r=t.map(i=>i==null?null:wr(e,i.index)),o=r.length>0&&r.every(i=>i?.currency==="exact"),a=r.reduce((i,s)=>s?.currency!=="held"||s.asOfUt===null?i:i===null?s.asOfUt:Math.min(i,s.asOfUt),null);return i=>{const s=o?yr(i):i;return a===null?s:{state:"held",value:s,asOfUt:_e("ut",a),grade:"held",reckoning:{status:"none"}}}}function Ya({anchor:e,style:t,children:r,...o}){const a=d.useContext(tr),[i,s]=d.useState(null),[l,f]=d.useState(null),m=d.useRef(e);m.current=e;const p=d.useCallback(()=>{if(!i)return;const x=m.current,w=typeof x=="function"?x():x;if(!w)return;const h=i.getBoundingClientRect(),c=Yr(w,{w:h.width,h:h.height},{w:window.innerWidth,h:window.innerHeight});f(v=>v&&v.left===c.left&&v.top===c.top?v:c)},[i]);return d.useLayoutEffect(()=>{p()}),d.useLayoutEffect(()=>{if(!i)return;const x=typeof ResizeObserver>"u"?null:new ResizeObserver(p);return x?.observe(i),window.addEventListener("resize",p),window.addEventListener("scroll",p,!0),()=>{x?.disconnect(),window.removeEventListener("resize",p),window.removeEventListener("scroll",p,!0)}},[i,p]),typeof document>"u"?null:Lr.createPortal(n.jsx(Xa,{ref:s,style:{...t,left:l?.left??0,top:l?.top??0,visibility:l===null?"hidden":t?.visibility},...o,children:r}),a??document.body)}const Xa=g.div`
  position: fixed;
  z-index: var(--z-dropdown);
`,Ka=On`
  from { transform: translateX(0); }
  to { transform: translateX(var(--flow-stride)); }
`,Va=g.g`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${Ka} 0.6s linear infinite;
  }
`;function Ol({stride:e,children:t}){return n.jsx(Va,{style:{"--flow-stride":`${e}px`},children:t})}function te({gap:e,inset:t=!1,wrap:r=!1,children:o,...a}){return n.jsx(qa,{$gap:e,$inset:t,$wrap:r,...a,children:o})}const qa=g.span`
  display: inline-flex;
  gap: ${({$gap:e})=>e?ce[e]:"var(--gap-related)"};
  flex-shrink: ${({$wrap:e})=>e?1:0};
  ${({$wrap:e})=>e&&"flex-wrap: wrap; min-width: 0;"}
  ${({$inset:e})=>e&&"margin-left: var(--gap-inline-cluster);"}
`;function Hl({groups:e,label:t,labelHidden:r=!1,placeholder:o="Filter...",maxHeight:a="14rem",maxLines:i=4,emptyLabel:s="Nothing matches the filter",segment:l="filters"}){const f=nr({segment:l,label:t,placeholder:o}),m=e.flatMap(p=>{const x=p.items.filter(w=>f.matches(`${p.label} ${w.label} ${w.tags?.join(" ")??""} ${w.searchText??""}`));return x.length>0?[{...p,items:x}]:[]});return n.jsx(Ja,{"data-label-hidden":r?"":void 0,children:n.jsx(rr,{filter:f,children:n.jsx(ar,{framed:!0,maxHeight:a,"aria-label":t,children:n.jsx(ae,{gap:"related-compact",children:m.length===0?n.jsx(ot,{children:s}):m.map(p=>n.jsxs(ae,{gap:"related-dense",children:[n.jsx(re,{size:"xs",level:"muted",children:p.label}),n.jsx(Za,{items:p.items,maxLines:i,unbounded:f.active})]},p.id))})})})})}const Ja=g.div`
  &[data-label-hidden] label {
    ${or}
  }
`;function Za({items:e,maxLines:t,unbounded:r}){const[o,a]=d.useState(void 0),[i,s]=d.useState(!1),l=d.useRef(null),f=d.useRef(null),m=d.useRef(void 0),p=i||r,x=p||o===void 0?e:e.slice(0,o),w=e.length-x.length,h=e.map(v=>v.id).join("\0"),c=d.useRef(h);return d.useLayoutEffect(()=>{if(c.current!==h&&(c.current=h,o!==void 0)){a(void 0);return}const v=f.current;if(p||!v||!l.current?.clientWidth)return;const k=Array.from(v.children),$=[...new Set(k.map(j=>j.offsetTop))].sort((j,y)=>j-y);if(!($.length<=t))if(o===void 0){const j=$[t-1]??0,y=k.filter(E=>E.offsetTop<=j).length;a(Math.max(1,y-1))}else a(Math.max(0,o-1))}),d.useLayoutEffect(()=>{const v=l.current;if(p||!v||typeof ResizeObserver>"u")return;let k=v.clientWidth;const $=new ResizeObserver(()=>{v.clientWidth===0||v.clientWidth===k||(k=v.clientWidth,a(void 0))});return $.observe(v),()=>$.disconnect()},[p]),d.useLayoutEffect(()=>{if(!i||m.current===void 0)return;const v=f.current?.children[m.current];m.current=void 0,v instanceof HTMLElement&&v.focus()},[i]),n.jsx("div",{ref:l,children:n.jsx(te,{gap:"related-dense",wrap:!0,children:n.jsxs("span",{ref:f,style:{display:"contents"},children:[x.map(v=>n.jsx(ie,{variant:"ghost",onClick:v.onSelect,children:v.tags&&v.tags.length>0?n.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"var(--gap-glyph)"},children:[v.label,v.tags.map(k=>n.jsx(an,{label:k},k))]}):v.label},v.id)),w>0?n.jsx(ie,{variant:"ghost",onClick:()=>{m.current=x.length,s(!0)},children:`Show ${w} more`}):null]})})})}function Bl({action:e,below:t,resting:r,children:o,...a}){const i=e!=null&&e!==!1;return n.jsxs(eo,{...a,children:[n.jsxs(Qa,{children:[r===void 0?null:n.jsx(et,{"data-gives-way":i||void 0,children:r}),i?n.jsx(tt,{children:e}):null,t==null||t===!1?null:n.jsx(nt,{children:t})]}),o]})}const Qa=g.div`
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
`,et=g.div`
  grid-area: 1 / 1;
  pointer-events: none;
  font-size: var(--font-size-compact);
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    display: none;
  }
`,tt=g.div`
  grid-area: 1 / 1;
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,nt=g.div`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,eo=g.div`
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
`;function Ul(e){return n.jsx(to,{...e})}const to=g.span`
  display: none;
  @media (hover: none) {
    display: inline;
  }
`,Rt=12,no=8,ro=120;function Wl({trigger:e,"aria-label":t,children:r}){const[o,a]=d.useState(!1),i=d.useRef(null),s=d.useRef(null),l=d.useRef(null),f=d.useId(),m=d.useCallback(()=>{s.current!==null&&(clearTimeout(s.current),s.current=null)},[]),p=()=>{m(),a(!0)},x=()=>{m(),s.current=setTimeout(()=>a(!1),ro)},w=d.useCallback(()=>{m(),a(!1)},[m]);d.useEffect(()=>m,[m]),d.useEffect(()=>{if(!o)return;const c=v=>{v.key==="Escape"&&(v.stopPropagation(),w())};return document.addEventListener("keydown",c,!0),()=>document.removeEventListener("keydown",c,!0)},[o,w]);const h=()=>{const c=i.current?.getBoundingClientRect();if(!c)return null;const v=l.current?.offsetHeight??0,k=c.top-v-2*Rt;return{x:c.left,y:k+Rt>=no?k:c.bottom}};return n.jsxs(n.Fragment,{children:[n.jsx(ao,{ref:i,type:"button","aria-label":t,"aria-describedby":o?f:void 0,onPointerEnter:p,onPointerLeave:x,onFocus:p,onBlur:w,children:e}),o&&n.jsx(Ya,{anchor:h,onPointerEnter:m,onPointerLeave:x,children:n.jsx(oo,{ref:l,id:f,role:"tooltip",children:r})})]})}const ao=g.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: default;

  ${le}
`,oo=g.div`
  padding: var(--inset-popover);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  max-width: min(22rem, calc(100vw - 2 * var(--inset-popover)));
  overflow-wrap: anywhere;
`,io=4,so=80,St=60,lo=30,rt=24,co=32,It=56,Tt=rt;function Ue(e,t,r){const{min:o,max:a,step:i}=t,s=e+r*i,l=Math.min(a,Math.max(o,s));if(!Number.isFinite(o))return l;const f=o+Math.round((l-o)/i)*i;return Math.min(a,Math.max(o,f))}function uo(e){if(e.command)return n.jsx(fo,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(vn,{...o,onChange:o.onChange})}function fo(e){const{command:t,unavailable:r,...o}=e,a=Me({command:t,unavailable:r}),[i,s]=d.useState(null);return n.jsx(vn,{...o,value:i??o.value,disabled:a.inert,onChange:s,onCommit:l=>{s(null),a.send(l)},input:a,status:n.jsx(se,{visuallyHidden:!0,children:a.announce})})}function vn(e){const{value:t,min:r,max:o,step:a,orientation:i="horizontal",onChange:s,onCommit:l,input:f,status:m,format:p,"aria-label":x,label:w=x,disabled:h=!1,width:c,height:v}=e,k=i==="vertical",$=Math.max(rt,c??(k?Tt:It)),j=Math.max(rt,v??(k?It:Tt)),y=e.mode==="rate",E=r??Number.NEGATIVE_INFINITY,u=o??Number.POSITIVE_INFINITY,M={min:E,max:u,step:a},I=d.useRef(null),b=d.useRef(t);b.current=t;const S=d.useRef(s);S.current=s;const C=(e.mode==="rate"?e.stepsPerSecond:void 0)??lo,[O,G]=d.useState(0),A=p?p(t):String(Math.round(t)),_=u>E&&Number.isFinite(u-E)?(t-E)/(u-E):.5,L=d.useRef(null),F=T=>{h||T!==t&&(L.current=T,s(T))},P=T=>{if(!l){F(T);return}h||T===t||l(T)};d.useEffect(()=>{if(!y||O===0||h)return;const T=setInterval(()=>{const B=Math.max(E,Math.min(u,b.current+O*C*a*(St/1e3)));B!==b.current&&(L.current=B,S.current(B))},St);return()=>clearInterval(T)},[y,O,h,a,C,E,u]);const Y=T=>{if(h)return;let B=null;switch(T.key){case"ArrowRight":case"ArrowUp":B=Ue(t,M,1);break;case"ArrowLeft":case"ArrowDown":B=Ue(t,M,-1);break;case"Home":if(!Number.isFinite(E))return;B=E;break;case"End":if(!Number.isFinite(u))return;B=u;break;default:return}T.preventDefault(),P(B)},H=T=>i==="vertical"?T.clientY:T.clientX,K=T=>{h||(I.current={start:H(T),startValue:t},T.currentTarget.setPointerCapture(T.pointerId))},U=T=>{if(h||!I.current)return;const B=i==="vertical"?I.current.start-H(T):H(T)-I.current.start;if(y){const ne=B/so;G(Math.max(-1,Math.min(1,ne)));return}const Re=B/io;F(Ue(I.current.startValue,M,Re))},W=T=>{if(!I.current)return;I.current=null,G(0);const B=L.current;L.current=null,l&&B!==null&&l(B),T.currentTarget.hasPointerCapture(T.pointerId)&&T.currentTarget.releasePointerCapture(T.pointerId)},V=n.jsxs(mo,{...f?.edge,role:"slider","aria-label":x,"aria-orientation":i,"aria-valuenow":Number.isFinite(t)?t:void 0,"aria-valuemin":r,"aria-valuemax":o,"aria-valuetext":A,"aria-disabled":h||void 0,tabIndex:h?-1:0,$orientation:i,$disabled:h,$width:$,$height:j,$compact:(k?$:j)<co,onKeyDown:Y,onPointerDown:K,onPointerMove:U,onPointerUp:W,onPointerCancel:W,children:[n.jsx(vo,{$orientation:i,style:i==="vertical"?{transform:`translateY(${(.5-_)*100}%)`}:{transform:`translateX(${(.5-_)*100}%)`},"aria-hidden":"true"}),n.jsx(go,{$orientation:i,"aria-hidden":"true"}),n.jsx(xo,{"aria-hidden":"true",children:f?.word??A})]});return n.jsxs(ho,{children:[w!==!1&&n.jsx(po,{"aria-hidden":"true",children:w}),f?n.jsx(Z,{text:f.tip,children:V}):V,m]})}const ho=g.div`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--gap-related-packed);
`,po=g.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  white-space: nowrap;
`,mo=g.div`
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
`,vo=g.div`
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    ${e=>e.$orientation==="vertical"?"0deg":"90deg"},
    var(--color-border-subtle) 0 1px,
    transparent 1px ${e=>e.$orientation==="vertical"?"8px":"10px"}
  );
  opacity: 0.6;
  pointer-events: none;
`,go=g.div`
  position: absolute;
  background: var(--color-accent-fg);
  pointer-events: none;
  ${e=>e.$orientation==="vertical"?"left: 0; right: 0; height: 2px; top: 50%;":"top: 0; bottom: 0; width: 2px; left: 50%;"}
`,xo=g.span`
  /* Last DOM sibling, so it paints over the absolute tape and caret without a z-index. */
  position: relative;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
  background: var(--color-surface-raised);
  padding: var(--inset-jog-wheel-label);
  pointer-events: none;
`;function Gl({lock:e}){const t=jr(e)?bo(e):e,r=t.hint===void 0?t.reason:`${t.reason}. ${t.hint}`;return n.jsx(Z,{text:r,focusable:!0,children:n.jsxs(yo,{role:"status","aria-label":r,children:[n.jsx(ir,{size:"1.2em"}),n.jsx(jo,{children:wo(t)})]})})}function bo(e){const t=[{capability:{kind:"topic",id:""},missing:e.locked}];return{...Ar(t,_r),locks:t}}function wo(e){const t=[...new Set(e.locks.flatMap(r=>r.missing.map(o=>o.name)))];return t.length>0?t.join(", "):e.reason}const yo=g.span`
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
`,jo=g.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,$o=g.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--gap-related-comfortable) var(--gap-section);
  font-size: var(--font-size-2xs);
  color: var(--color-text-primary);
`,ko=g.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related-comfortable);
`,Mo=g.span`
  display: inline-block;
  flex: none;
  ${({$shape:e,$background:t})=>e==="line"?`width: 24px; height: 0; border-top: 2px solid ${t}; opacity: 0.6;`:e==="ramp"?`width: 72px; height: 8px; border-radius: var(--radius-regular); background: ${t};`:`width: 14px; height: 9px; background: ${t};`}
`,Yl=.35;function Xl({label:e,shape:t,background:r,swatchLabel:o}){return n.jsxs(ko,{children:[n.jsx(Mo,{$shape:t,$background:r,...o===void 0?{"aria-hidden":!0}:{role:"img","aria-label":o}}),n.jsx("span",{"aria-hidden":o===void 0?void 0:!0,children:e})]})}function Kl({children:e}){return n.jsx($o,{"data-map-legend":!0,children:e})}const Ct=1.4,Lt=1.7,_o="var(--icon-size-standalone)",Eo=1.8,Ce="M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12",At="M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10",Dt="M7.76 7.76L4.2 4.2M16.24 7.76L19.8 4.2M16.24 16.24L19.8 19.8M7.76 16.24L4.2 19.8",Nt="M7 4.5V19.5M17 4.5V19.5",fe=(e,t)=>`M${e-2.5} ${t-2.5}l5 5M${e+2.5} ${t-2.5}l-5 5`,gn={prograde:{colour:"prograde",paths:[Ce,"M12 6V2.5M6 12H2.5M18 12H21.5"],dot:[12,12]},retrograde:{colour:"prograde",paths:[Ce,fe(12,12),"M7.76 7.76L5.3 5.3M16.24 7.76L18.7 5.3M12 18V21.5"]},normal:{colour:"normal",paths:["M12 4.5L19 17H5Z"],dot:[12,13]},antiNormal:{colour:"normal",paths:["M12 19.5L5 7H19Z",fe(12,11)]},radialOut:{colour:"radial",paths:[At,"M10 4.5L12 2.5L14 4.5M19.5 10L21.5 12L19.5 14M10 19.5L12 21.5L14 19.5M4.5 10L2.5 12L4.5 14"],dot:[12,12]},radialIn:{colour:"radial",paths:[At,"M10 2.5L12 4.5L14 2.5M21.5 10L19.5 12L21.5 14M10 21.5L12 19.5L14 21.5M2.5 10L4.5 12L2.5 14",fe(12,12)]},maneuver:{colour:"maneuver",paths:["M12 5L19 12L12 19L5 12Z","M12 5V2"],dot:[12,12]},target:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5"],dot:[12,12]},antiTarget:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5",fe(12,12)]},relativePlus:{colour:"target",paths:[Ce,Dt],dot:[12,12]},relativeMinus:{colour:"target",paths:[Ce,Dt,fe(12,12)]},parallelPlus:{colour:"target",paths:[Nt],dot:[12,12]},parallelMinus:{colour:"target",paths:[Nt,fe(12,12)]}},Vl=Object.keys(gn);function Pt({shape:e,colour:t,strokeWidth:r,dotRadius:o}){return n.jsxs("g",{fill:"none",stroke:t,strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",children:[e.paths.map(a=>n.jsx("path",{d:a},a)),e.dot&&n.jsx("circle",{cx:e.dot[0],cy:e.dot[1],r:o,fill:t,stroke:"none"})]})}function Q(e,t){const r=gn[e],o=`var(--color-marker-${r.colour})`,a=d.forwardRef(({size:i=_o,strokeWidth:s=Eo,label:l,style:f,...m},p)=>{const x={ref:p,xmlns:"http://www.w3.org/2000/svg",...typeof i=="number"?{width:i,height:i,style:f}:{style:{width:i,height:i,...f}},viewBox:"0 0 24 24","data-marker":e},w=n.jsxs(n.Fragment,{children:[n.jsx(Pt,{shape:r,colour:"currentColor",strokeWidth:s+Ct,dotRadius:Lt+Ct/2}),n.jsx(Pt,{shape:r,colour:o,strokeWidth:s,dotRadius:Lt})]});return l?n.jsx("svg",{...x,role:"img","aria-label":l,...m,children:w}):n.jsx("svg",{...x,"aria-hidden":"true",...m,children:w})});return a.displayName=t,a}const xn=Q("prograde","ProgradeIcon"),Ro=Q("retrograde","RetrogradeIcon"),bn=Q("normal","NormalIcon"),So=Q("antiNormal","AntiNormalIcon"),Io=Q("radialOut","RadialOutIcon"),wn=Q("radialIn","RadialInIcon"),To=Q("maneuver","ManeuverIcon"),Co=Q("target","TargetIcon"),Lo=Q("antiTarget","AntiTargetIcon"),Ao=Q("relativePlus","RelativePlusIcon"),Do=Q("relativeMinus","RelativeMinusIcon"),No=Q("parallelPlus","ParallelPlusIcon"),Po=Q("parallelMinus","ParallelMinusIcon"),ql=xn,Jl=wn,Zl=bn,Ql={prograde:xn,retrograde:Ro,normal:bn,antiNormal:So,radialOut:Io,radialIn:wn,maneuver:To,target:Co,antiTarget:Lo,relativePlus:Ao,relativeMinus:Do,parallelPlus:No,parallelMinus:Po};function zo(e,t){const r=o=>{let a=o;return t.map((i,s)=>{const l=s===t.length-1?a/i:Math.trunc(a/i);return a-=l*i,l})};return e.map((o,a)=>{const i=s=>r(s)[a];return{key:o,name:o,suffix:()=>o,width:a===0?4:2,pad:a===0?1:2,min:0,fraction:a===e.length-1,read:i,write:(s,l)=>(s??0)+(l-i(s??0))*t[a]}})}const Fo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Oo(){const{epochMs:e}=Ee();return e===void 0?Ho():Bo(e)}function Ho(){const e=Ee(),t=a=>Math.max(0,a)%e.year,r=a=>t(a)%e.day,o=(a,i,s,l,f,m,p,x)=>({key:a,name:i,suffix:()=>s,width:l,pad:f,min:m,fraction:!1,read:x,write:(w,h)=>{const c=Math.floor(Math.max(0,w??0));return c+(h-x(c))*p}});return[o("year","YEAR","Y",4,1,1,e.year,a=>Math.floor(Math.max(0,a)/e.year)+1),o("day","DAY","D",String(Math.ceil(e.year/e.day)).length,1,1,e.day,a=>Math.floor(t(a)/e.day)+1),o("hour","HR","h",2,2,0,e.hour,a=>Math.floor(r(a)/e.hour)),o("minute","MIN","min",2,2,0,e.minute,a=>Math.floor(r(a)%e.hour/e.minute)),o("second","SEC","s",2,2,0,1,a=>Math.floor(r(a)%e.minute))]}function Bo(e){const t=a=>new Date(e+Math.max(0,a)*1e3),r=a=>[a.getUTCDate(),a.getUTCMonth(),a.getUTCFullYear(),a.getUTCHours(),a.getUTCMinutes(),a.getUTCSeconds()],o=(a,i,s,l,f,m,p,x,w)=>({key:a,name:i,suffix:s,word:w,width:l,pad:f,min:m,fraction:!1,read:h=>r(t(h))[p]+x,write:(h,c)=>{const v=r(t(h??0));v[p]=c-x;const k=new Date(0);return k.setUTCFullYear(v[2],v[1],v[0]),k.setUTCHours(v[3],v[4],v[5],0),Math.round((k.getTime()-e)/1e3)}});return[o("day","DAY",()=>"d",2,2,1,0,0),o("month","MONTH",a=>a===null?"mon":"",2,2,1,1,1,a=>Fo[t(a).getUTCMonth()]),o("year","YEAR",()=>"y",4,1,1,2,0),o("hour","HR",()=>"h",2,2,0,3,0),o("minute","MIN",()=>"min",2,2,0,4,0),o("second","SEC",()=>"s",2,2,0,5,0)]}function Uo(e){return e.replace(/\D/g,"").length}function yn(e,t){const r=Math.round(t*1e6)/1e6,[o,a]=String(r).split("."),i=o.padStart(e.pad,"0");return a===void 0?i:`${i}.${a}`}function Wo(e){return e.trim()!==""&&Number.isFinite(Number(e))}function zt(e,t){return e.word?.(t)??yn(e,e.read(t))}const Go=new Set([" ",":","."]);function jn({label:e,parts:t,value:r,onChange:o,disabled:a,describedBy:i,labelParts:s=!1,labelledBy:l,edge:f,onBlur:m}){const p=d.useId(),x=d.useRef({}),w=d.useRef(null),[h,c]=d.useState(null);d.useLayoutEffect(()=>{if(w.current===null)return;const u=x.current[w.current];w.current=null,u&&document.activeElement===u&&u.select()});const v=(u,M,I)=>{const b=Number(M),S=u.fraction?b:Math.round(b);return Math.max(0,u.write(I,Math.max(u.min,S)))},k=u=>h===null||h.key!==u.key?null:Object.is(h.against,r)?h:null,$=u=>{u!==void 0&&(w.current=u,x.current[u]?.focus())},j=(u,M,I)=>{const b=t[u],S=k(b)?.from??r;if(!Wo(M)){const G=M.trim()===""&&S!==null&&S!==r;c({key:b.key,text:M,from:S,against:G?S:r}),G&&o(S);return}const C=v(b,M,S),O=!M.includes(".")&&Uo(M)>=b.width;c(O?null:{key:b.key,text:M,from:S,against:C}),o(C),O&&document.activeElement===I&&$(t[u+1]?.key??b.key)},y=(u,M)=>{const I=t[M],{key:b}=u;if(b==="ArrowUp"||b==="ArrowDown"){if(u.preventDefault(),r===null)return;c(null),w.current=I.key;const C=b==="ArrowUp"?1:-1;o(Math.max(0,I.write(r,I.read(r)+C)));return}if(b==="ArrowLeft"||b==="ArrowRight"){u.preventDefault(),$(t[M+(b==="ArrowLeft"?-1:1)]?.key);return}const S=k(I);if(b==="Backspace"){if(u.preventDefault(),S===null&&r!==null){c({key:I.key,text:"",from:r,against:r});return}if(S!==null&&S.text!==""){j(M,S.text.slice(0,-1),u.currentTarget);return}$(t[M-1]?.key);return}if(!(b.length!==1||u.ctrlKey||u.metaKey||u.altKey)){if(u.preventDefault(),/\d/.test(b)){j(M,`${S?.text??""}${b}`,u.currentTarget);return}if(b==="."&&I.fraction){const C=S?.text??(r===null?"":yn(I,I.read(r)));C.includes(".")||j(M,`${C}.`,u.currentTarget);return}Go.has(b)&&$(t[M+1]?.key)}},E=r===null?"no value":t.map(u=>`${zt(u,r)} ${u.suffix(r)}`.trim()).join(" ");return n.jsx(Yo,{...f,role:l?"group":void 0,"aria-labelledby":l,"data-disabled":a?"":void 0,onBlur:m,children:t.map((u,M)=>{const I=k(u),b=I!==null?I.text:r===null?"":zt(u,r),S=`${p}-${u.key}`;return n.jsxs(Xo,{children:[s?n.jsx(oe,{as:"label",htmlFor:S,children:u.name}):null,n.jsx(Ko,{...f,ref:C=>{x.current[u.key]=C},id:S,type:u.word?"text":"number",role:u.word?"spinbutton":void 0,inputMode:u.fraction?"decimal":"numeric","aria-label":`${e} ${u.name}`,"aria-describedby":r===null?i:void 0,"aria-valuenow":r===null?void 0:u.read(r),"aria-valuetext":E,min:u.word?void 0:u.min,step:u.word?void 0:u.fraction?"any":1,disabled:a,placeholder:r===null?de:void 0,style:{width:`${Math.max(u.pad,b.length,1)}ch`},value:b.endsWith(".")?b.slice(0,-1):b,onFocus:C=>C.currentTarget.select(),onMouseUp:C=>C.preventDefault(),onBlur:()=>c(null),onKeyDown:C=>y(C,M),onChange:C=>j(M,u.word?C.target.value.replace(/\D/g,""):C.target.value,C.currentTarget)}),u.suffix(r)===""?null:n.jsx(Vo,{"aria-hidden":"true",children:u.suffix(r)})]},u.key)})})}const Yo=g.div`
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
`,Xo=g.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-unit-suffix);
`,Ko=g.input`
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
`,Vo=g.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-faint);
`;function qo(e){const{year:t,day:r,hour:o,minute:a}=Ee(),i=Number.isFinite(e)?Math.max(0,e):0,s=Math.floor(i/t)+1,l=i%t,f=Math.floor(l/r)+1,m=l%r;return{year:s,day:f,hour:Math.floor(m/o),minute:Math.floor(m%o/a),second:Math.floor(m%a)}}function ec(e){const{year:t,day:r,hour:o,minute:a}=Ee();return(e.year-1)*t+(e.day-1)*r+e.hour*o+e.minute*a+e.second}function Le(e){return Er(_e("s",e))}function Jo(e){return e.command?n.jsx(Zo,{...e,command:e.command}):n.jsx($n,{value:e.value,label:e.label,steps:e.steps,onChange:e.onChange,disabled:e.disabled})}function Zo({command:e,unavailable:t,...r}){const o=Me({command:e,unavailable:t});return n.jsx($n,{value:r.value,label:r.label,steps:r.steps,onChange:o.send,disabled:o.inert,input:o})}const Qo=g.span`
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
`,ei=g.div`
  position: relative;
`;function $n({value:e,onChange:t,label:r,disabled:o,steps:a,input:i}){const l=`${d.useId()}-absent`,f=e!==null&&Number.isFinite(e)?e:null,m=Ee(),{"data-command-phase":p,...x}=i?.edge??{"data-command-phase":""},w=a??[m.minute,10*m.minute,m.hour,m.day],[h,c]=d.useState(null),v=i&&h!==null?h:f,k=()=>{h!==null&&(c(null),h!==f&&t(h))},$=y=>{v!==null&&(c(null),t(v+y))},j=n.jsxs(ae,{gap:"related-dense",role:"group","aria-label":r,onBlur:y=>{i&&!y.currentTarget.contains(y.relatedTarget)&&k()},onKeyDown:y=>{i&&(y.key==="Enter"&&k(),y.key==="Escape"&&c(null))},children:[n.jsx(jn,{label:r,parts:Oo(),value:v,disabled:o,describedBy:l,labelParts:!0,edge:x,onChange:y=>i?c(y):t(y)}),v===null&&n.jsx(re,{id:l,level:"muted",size:"sm",children:`${de} no ${r.toLowerCase()} to show. Type one to state it.`}),w.length===0?null:n.jsxs(sr,{gap:"related-packed",wrap:!0,justify:"start",children:[n.jsx(re,{level:"faint",size:"sm",children:"NUDGE"}),w.map(y=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||v===null,"aria-label":`${r} earlier by ${Le(y)}`,onMouseDown:E=>E.preventDefault(),onClick:()=>$(-y),children:`-${Le(y)}`},`minus-${y}`)),w.map(y=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||v===null,"aria-label":`${r} later by ${Le(y)}`,onMouseDown:E=>E.preventDefault(),onClick:()=>$(y),children:`+${Le(y)}`},`plus-${y}`))]})]});return i?n.jsx(Z,{text:i.tip,children:n.jsxs(ei,{children:[j,n.jsx(Qo,{"aria-hidden":"true",children:i.word}),n.jsx(se,{visuallyHidden:!0,children:i.announce})]})}):j}const ti=g.span`
  margin-left: 0.6em;
  color: var(--color-text-muted);
`;function ni({observed:e,modelled:t,write:r}){if(t==null)return null;if(r===void 0){const o=t;return qe(e,o,lr())?n.jsx(Ft,{children:n.jsx(J,{value:o})}):null}return qe(e,t,cr(r))?n.jsx(Ft,{children:r(t)}):null}function Ft({children:e}){return n.jsx(ti,{"data-modelled-alongside":"",children:n.jsx(ke,{"data-held":"",kind:"modelled",caption:st,children:e})})}function tc({value:e}){return n.jsxs(n.Fragment,{children:[n.jsx(J,{value:e}),n.jsx(ni,{observed:e.value,modelled:dr(e)})]})}const ri={pending:"○",active:"◐",reached:"●",failed:"✕"},ai={pending:"var(--color-text-muted)",active:"var(--color-go-text)",reached:"var(--color-go-text)",failed:"var(--color-nogo-text)"},oi={fontSize:"var(--font-size-xs)"};function ii(e,t){return t&&(e==="pending"||e==="active")?"expected to fail":e}function si({state:e,expectedToFail:t}){const r=t&&(e==="pending"||e==="active");return n.jsx("span",{style:{...oi,color:r?"var(--color-nogo-mark)":ai[e]},"aria-hidden":"true",children:r?"●":ri[e]})}function nc({state:e,expectedToFail:t,title:r,optional:o,depth:a,source:i,description:s,held:l,lead:f,trailing:m,as:p="li"}){const x=n.jsx(si,{state:e,expectedToFail:t});return n.jsxs(p,{style:a?{...Ot,marginLeft:`${a*1.5}ch`}:Ot,children:[f,l===void 0?x:n.jsx(ke,{caption:Rr(l),children:x}),n.jsxs("div",{style:li,children:[n.jsxs("span",{style:e==="pending"?{...Ht,color:"var(--color-text-muted)"}:Ht,children:[r,o&&n.jsx("span",{style:ci,children:" (optional)"})]}),i!==void 0&&n.jsx("span",{style:di,children:i}),s&&n.jsx("span",{style:ui,children:s})]}),n.jsx(oe,{children:ii(e,t)}),m]})}const Ot={display:"flex",gap:"var(--gap-related)",alignItems:"baseline"},li={display:"flex",flexDirection:"column",gap:"var(--gap-line)",minWidth:0,flex:"1 1 auto"},Ht={fontSize:"var(--font-size-value)"},ci={color:"var(--color-text-muted)",fontStyle:"italic"},di={fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)",letterSpacing:"calc(0.03em * var(--tracking-scale))"},ui={fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"};function rc({panZoom:e,label:t,style:r,onMouseMove:o,children:a}){const{style:i,ref:s,...l}=e.viewportProps;return n.jsxs(fi,{...l,ref:s,onMouseMove:o,"aria-label":t,style:{...i,...r},children:[a,n.jsx(hi,{role:"status",children:e.hint!==null&&n.jsx(pi,{children:e.hint})})]})}const fi=g.div`
  position: relative;
  width: 100%;
  height: 100%;
  user-select: none;
  ${we}
`,hi=g.div`
  position: absolute;
  bottom: var(--gap-related);
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--z-base);
  max-width: calc(100% - 16px);
  pointer-events: none;
`,pi=g.div`
  padding: var(--inset-control);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  font-size: var(--font-size-compact);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;function ac({filled:e,of:t,tone:r="info",label:o}){const a=`${e} of ${t}`;return n.jsx(mi,{role:"img","aria-label":o===void 0?a:`${o}: ${a}`,"data-pips":"",children:Array.from({length:t},(i,s)=>n.jsx(vi,{$colour:ur[r],$filled:s<e},s))})}const mi=g.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  flex: none;
`,vi=g.span`
  width: 1em;
  height: 1em;
  border-radius: var(--radius-circle);
  border: var(--border-width-strong) solid ${({$colour:e})=>e};
  background: ${({$colour:e,$filled:t})=>t?e:"transparent"};
`;function oc({id:e,label:t,value:r,options:o,onChange:a,hint:i}){const s=o.findIndex(l=>Dr(l.choice,r));return n.jsxs(ye,{children:[n.jsx(je,{htmlFor:e,children:t}),n.jsxs(fr,{id:e,value:s===-1?"":String(s),onChange:l=>{const f=o[Number(l.target.value)];f!==void 0&&a(f.choice)},children:[s===-1&&n.jsx("option",{value:"",disabled:!0}),o.map((l,f)=>n.jsx("option",{value:f,children:l.label},`${l.choice.kind}-${l.choice.bodyIndex??"none"}`))]}),i!==void 0&&n.jsx(Pe,{children:i})]})}const gi=400,xi=8,bi=["a[href]","button","input","select","textarea","label","summary","audio","video","[contenteditable]:not([contenteditable='false'])","[role='button']","[role='link']","[role='slider']","[role='switch']","[role='checkbox']","[role='radio']","[role='tab']"].join(",");function wi(e,t){const r=t.closest(bi);return r!==null&&e.contains(r)}function Bt(e,t,r){const o=document.createRange();for(const a of e.childNodes)if(!(a.nodeType!==Node.TEXT_NODE||!a.textContent?.trim())){o.selectNodeContents(a);for(const i of o.getClientRects?.()??[])if(t>=i.left&&t<=i.right&&r>=i.top&&r<=i.bottom)return!0}return!1}function yi(e,t){let r,o,a=!1,i=!1;const s=()=>{i&&document.activeElement===e&&e.blur()},l=()=>{s(),i=!1},f=h=>{a=!0,window.getSelection()?.removeAllRanges(),t(h)},m=h=>{r?.();const c=h.target;if(h.button!==0||h.isPrimary===!1||!(c instanceof Element)||!e.contains(c)||wi(e,c))return;o=h.pointerType||"mouse";const v=h.clientX,k=h.clientY,$=o==="mouse"&&!Bt(c,v,k);$&&h.preventDefault(),i=document.activeElement!==e;let j=k,y=!1;const E=window.setTimeout(()=>f(j),gi),u=b=>{if(j=b.clientY,a){window.getSelection()?.removeAllRanges();return}y||Math.hypot(b.clientX-v,j-k)<=xi||(window.clearTimeout(E),$?f(j):y=!0)},M=()=>{s(),r?.()},I=b=>{a&&b.preventDefault()};window.addEventListener("pointermove",u),window.addEventListener("pointerup",M),window.addEventListener("pointercancel",M),document.addEventListener("selectstart",I),r=()=>{r=void 0,a=!1,o=void 0,window.clearTimeout(E),window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",M),window.removeEventListener("pointercancel",M),document.removeEventListener("selectstart",I)}},p=h=>{const c=h.target;c instanceof Element&&e.toggleAttribute("data-over-text",Bt(c,h.clientX,h.clientY))},x=h=>{a&&h.cancelable&&h.preventDefault()},w=h=>{o&&o!=="mouse"&&h.preventDefault()};return e.addEventListener("pointerdown",m),e.addEventListener("pointermove",p),e.addEventListener("touchmove",x,{passive:!1}),e.addEventListener("contextmenu",w),e.addEventListener("click",l),()=>{r?.(),e.removeAttribute("data-over-text"),e.removeEventListener("pointerdown",m),e.removeEventListener("pointermove",p),e.removeEventListener("touchmove",x),e.removeEventListener("contextmenu",w),e.removeEventListener("click",l)}}const ic=d.forwardRef(function({drop:t,lifted:r=!1,offset:o=0,onPickUp:a,gap:i,children:s,...l},f){const m=d.useRef(null);d.useImperativeHandle(f,()=>m.current,[]);const p=d.useRef(a);p.current=a;const x=a!==void 0;return d.useEffect(()=>{if(!(!x||!m.current))return yi(m.current,w=>p.current?.(w))},[x]),n.jsxs(ki,{ref:m,"data-drop":t,"data-grabbable":x||void 0,$gap:i,...l,children:[r?n.jsx(ji,{}):null,n.jsx($i,{"data-lifted":r||void 0,style:r?{transform:`translateY(${o}px)`}:void 0,children:s})]})}),ji=Hn`
  * {
    cursor: grabbing !important;
    user-select: none !important;
  }
`,$i=g.div`
  &[data-lifted] {
    position: relative;
    z-index: var(--z-sticky);
    background: var(--color-surface-panel);
    border-radius: var(--radius-regular);
    outline: var(--border-width-hairline) solid var(--color-focus);
    pointer-events: none;
  }
`,ki=g.div`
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
`,Ut=1.3,Mi=g.div`
  flex: none;
  font-size: var(--font-size-value);
  line-height: ${Ut};
  height: ${({$lines:e})=>e*Ut}em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${({$lines:e})=>e};
`;function sc({lines:e,children:t,title:r}){return n.jsx(Z,{text:r,children:n.jsx(Mi,{$lines:e,children:t})})}const _i=g.span`
  /* Its own theme colour rather than whatever the nearest element gives it, so no ancestor's default can reach the words. */
  color: var(--color-neutral-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
`;function lc({job:e,transfer:t}){const r=ge(e.fromPartIds,t.titleOf),o=ge(e.toPartIds,t.titleOf),a=`${r} → ${o}`;return n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsx(_i,{style:Ei,children:a}),t.held&&n.jsx(on,{tone:"info",children:"held"})]}),n.jsxs(te,{wrap:!0,children:[n.jsxs(te,{wrap:!0,children:[n.jsx(Ke,{children:"Moved"}),n.jsxs(re,{size:"sm",children:[n.jsx(J,{value:e.moved,decimals:1}),e.requested!=null?n.jsxs(n.Fragment,{children:[" / ",n.jsx(J,{value:e.requested,decimals:1})]}):" / until full"]})]}),n.jsxs(te,{children:[n.jsx(Ke,{children:"Rate"}),n.jsx(re,{size:"sm",children:n.jsx(J,{value:e.rate??_e("units/s",0),decimals:1})})]})]}),n.jsx(te,{children:n.jsx(ie,{size:"sm",variant:"ghost",command:t.stop.with({all:!1,transferId:e.id},{label:`Stop ${e.resource} transfer, ${a}`}),children:"Stop"})})]})}const Ei={fontSize:"var(--font-size-value)",color:"var(--color-text-primary)",flex:1,minWidth:0},Ri=[{role:null,label:"Off"},{role:"from",label:"From"},{role:"to",label:"To"}];function Si({tank:e,transfer:t,state:r}){const{pick:o,setRole:a}=r,i=o.from.includes(e.partId)?"from":o.to.includes(e.partId)?"to":null,s=e.flowMode===yt.Out?"out only":e.flowMode===yt.In?"in only":null;return n.jsxs("fieldset",{style:kn,children:[n.jsx("legend",{style:Ci,children:e.title}),n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsxs(re,{size:"sm",children:[n.jsx(J,{value:e.amount,decimals:1})," /"," ",n.jsx(J,{value:e.capacity,decimals:0})]}),s&&n.jsx(an,{label:s}),e.locked&&n.jsx(on,{tone:"warn",children:"Locked"})]}),n.jsx(hn,{equalWidth:!1,children:Ri.map(({role:l,label:f})=>{const m=l===null?void 0:t.blockReason(e,l,o);return n.jsx(Ve,{size:"sm",pressed:i===l,disabled:m!==void 0,disabledReason:m,onClick:()=>a(e.partId,l),children:f},f)})})]})]})}function cc({transfer:e,state:t,form:r,onStarted:o,onCancel:a}){const[i,s]=d.useState(!0),[l,f]=d.useState(""),m=d.useId(),{pick:p}=t,x=e.tanks(p.resource),w=i?null:Number(l),h=Nr(p,w),c=n.jsx(ae,{children:x.map(u=>n.jsx(Si,{tank:u,transfer:e,state:t},u.partId))}),v=e.running.some(u=>u.resource===p.resource&&u.fromPartIds.some(M=>p.from.includes(M))&&u.toPartIds.some(M=>p.to.includes(M)));d.useEffect(()=>{v&&o?.()},[v,o]);const k=u=>u.length>0?ge(u,e.titleOf):"none",$=`${k(p.from)} → ${k(p.to)}`,j=`Transfer ${p.resource}, ${ge(p.from,e.titleOf)} to ${ge(p.to,e.titleOf)}`,y=n.jsxs(te,{children:[n.jsxs(hn,{equalWidth:!1,"aria-label":"Amount",children:[n.jsx(Ve,{size:"sm",pressed:i,onClick:()=>s(!0),children:"Until full"}),n.jsx(Ve,{size:"sm",pressed:!i,onClick:()=>s(!1),children:"Units"})]}),!i&&n.jsx($e,{"aria-label":"Amount in units",inputMode:"decimal",value:l,onChange:u=>f(u.target.value),style:Di})]}),E=n.jsx(ie,{id:m,"aria-label":j,size:"sm",variant:"primary",unavailable:h,command:e.start.with(Pr(p,w),{label:j}),children:"Transfer"});return r==="tray"?n.jsxs(te,{wrap:!0,style:Ii,children:[n.jsx(Z,{text:$,announce:!1,children:n.jsx("label",{htmlFor:m,style:Ti,children:$})}),y,n.jsxs(te,{children:[a&&n.jsx(Je,{type:"button","aria-label":"Cancel",onClick:a,children:n.jsx(hr,{size:14})}),E]})]}):n.jsxs(ae,{children:[c,n.jsxs(te,{wrap:!0,style:Ai,children:[n.jsxs("fieldset",{style:kn,children:[n.jsx("legend",{style:Li,children:"Amount"}),y]}),n.jsxs(te,{children:[a&&n.jsx(ie,{size:"sm",variant:"ghost",onClick:a,children:"Cancel"}),E]})]})]})}const Ii={flexWrap:"wrap",width:"100%",columnGap:"var(--gap-related-compact)"},Ti={flex:"1 1 0",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},kn={border:0,margin:0,padding:0,minWidth:0},Ci={padding:0,fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},Li={padding:0,fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)"},Ai={justifyContent:"space-between",flexWrap:"wrap"},Di={width:"6em"};function Ni(e){if(e.command)return n.jsx(Pi,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(Mn,{...o})}function Pi({command:e,unavailable:t,children:r,onClick:o,...a}){const i=it({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip,children:n.jsxs(Mn,{...a,...i.edge,as:"button",interactive:!0,onClick:s=>{i.inert||(i.control.press(!1),o?.(s))},children:[r,n.jsx(zi,{"aria-hidden":"true",children:i.word})]})}),n.jsx(se,{visuallyHidden:!0,children:i.announce})]})}const zi=g.span`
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
`;function Mn({as:e,interactive:t=!1,selected:r=!1,wrap:o=!1,nested:a=!1,type:i,children:s,...l}){return n.jsx(Oi,{as:e??"li",type:i??(e==="button"?"button":void 0),$interactive:t,$selected:r,$wrap:o,$nested:a,...l,children:s})}const _n=g.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
  color: var(--color-text-primary);
`,Fi="min(12ch, 100%)",Oi=g.li`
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
    min-width: ${Fi};
  }
`:""}
  ${({$interactive:e})=>e?q`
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
  ${sn("go")}

  &:hover {
    background: var(--color-go-status);
  }
`:""}
  /* After the interactive block, whose padding shorthand would reset it. */
  ${({$nested:e})=>e?"padding-left: var(--indent-row);":""}

  ${lt}
`,dc=Object.assign(Ni,{Name:_n}),uc={reached:{alpha:1,width:1},ahead:{alpha:.6,width:.5}};function fc(e,t){return e>t?"ahead":"reached"}const Hi=65,En=38,Bi=72,Ui=Bi-En,Rn=55,at=137.508,Wi=10,Gi=1.5,Yi=64,Xi=60,Ki=241,Vi=at-Math.floor(at),xe=[{aliases:["liquidfuel"],hue:40},{aliases:["lqdhydrogen","hydrogen"],hue:205},{aliases:["electriccharge","ec"],hue:50},{aliases:["carbondioxide","co2","waste"],hue:65},{aliases:["monopropellant","monoprop"],hue:95},{aliases:["oxidizer"],hue:15},{aliases:["oxygen","air"],hue:190},{aliases:["water"],hue:215},{aliases:["ore"],hue:28},{aliases:["food"],hue:130},{aliases:["xenon"],hue:275},{aliases:["ablator"],hue:5},{aliases:["nitrogen","ammonia"],hue:175}];function Sn(e,t){const r=Math.abs(e-t)%360;return r>180?360-r:r}const qi=xe.map((e,t)=>{let r=1/0;for(let a=0;a<xe.length;a++)a!==t&&(r=Math.min(r,Sn(e.hue,xe[a].hue)));const o=r/2;return Math.max(0,Math.min(Wi,o-Gi))}),Ji=xe.map((e,t)=>({aliases:e.aliases,centre:e.hue,radius:qi[t]}));function Zi(e,t=xe){return t.find(r=>r.aliases.some(o=>e.includes(o)))}function In(e){let t=2166136261;for(let r=0;r<e.length;r++)t^=e.charCodeAt(r),t=Math.imul(t,16777619);return t>>>0}function Wt(e,t){return(e%t+t)%t}function Qi(e){const r=In(`light:${e}`)/4294967295;return En+r*Ui}function es(e){const t=Zi(e);if(!t)return;const r=t.aliases.length===1?Rn:Qi(e);return{hue:t.hue,lightness:r}}function ts(e){return Ji.some(({centre:t,radius:r})=>Sn(e,t)<r)}function ns(e){const t=In(e);let r=Wt(t*at,360);const o=Xi+(t>>>8)%Ki+Vi;let a=0;for(;ts(r)&&a<Yi;)r=Wt(r+o,360),a++;return r}function hc(e){const t=e.trim().toLowerCase(),r=es(t),o=r?.hue??ns(t),a=r?.lightness??Rn;return`hsl(${Math.round(o)}deg ${Hi}% ${Math.round(a)}%)`}function pc(e){if(e.command)return n.jsx(rs,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(Tn,{...o})}function rs({command:e,unavailable:t,children:r,onClick:o,...a}){const i=it({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip,children:n.jsxs(Tn,{...a,...i.edge,onClick:s=>{i.inert||(i.send(),o?.(s))},children:[r,n.jsx(as,{"aria-hidden":"true",children:i.word})]})}),n.jsx(se,{visuallyHidden:!0,children:i.announce})]})}function Tn({selected:e,gap:t="caption",layout:r="stack",selectedLook:o="fill",children:a,...i}){return n.jsx(os,{type:"button","aria-pressed":i["aria-expanded"]===void 0?e:void 0,$selected:e,$gap:t,$layout:r,$look:o,...i,children:a})}const as=g.span`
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
`,os=g.button`
  display: flex;
  ${({$layout:e})=>e==="split"?q`
          justify-content: space-between;
          align-items: baseline;
          > :first-child {
            flex: 1;
            min-width: 0;
          }
        `:q`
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

  ${({$selected:e})=>e?"":q`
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

  ${lt}
`,is=d.forwardRef(function(t,r){return t.command?n.jsx(ss,{...t,command:t.command,forwardedRef:r}):t.figure!==void 0?n.jsx(Cn,{...t,forwardedRef:r}):n.jsx(Ln,{ref:r,type:"range",...t})});function ss({command:e,unavailable:t,forwardedRef:r,...o}){const a=Me({command:e,unavailable:t});return n.jsx(Cn,{...o,forwardedRef:r,input:a,disabled:o.disabled})}function Cn({forwardedRef:e,input:t,value:r,min:o,max:a,step:i,figure:s,expected:l,expectedCaption:f=st,lastSeen:m,lastSeenCaption:p="last reported",disabled:x,onChange:w,"aria-label":h,...c}){const[v,k]=d.useState(null);d.useEffect(()=>{if(v===null)return;const b=()=>k(null);return window.addEventListener("pointerup",b),window.addEventListener("pointercancel",b),()=>{window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",b)}},[v]);const[$,j]=d.useState(null),y=t?.control.isSent===!0;d.useEffect(()=>{y||j(null)},[y]);const E=v??$??r,u=oa({commanded:E,expected:l,lastSeen:m,step:i}),M=b=>`calc(8px + ${(b-o)/(a-o||1)} * (100% - 16px))`,I=b=>{t&&!t.inert&&j(b),t?.send(b)};return n.jsxs("div",{style:ia,children:[n.jsx(Z,{text:t?.tip,children:n.jsxs("div",{style:sa,children:[n.jsx(Ln,{...c,...t?.edge,ref:e,type:"range",min:o,max:a,step:i,value:E??o,onPointerDown:()=>k(E??o),onChange:b=>{const S=Number(b.target.value);v!==null?k(S):I(S),w?.(b)},onPointerUp:b=>I(Number(b.currentTarget.value)),disabled:x,"aria-label":h,style:la}),u.expected!==null&&n.jsx(Mt,{kind:"modelled",caption:f,left:M(u.expected)}),u.lastSeen!==null&&n.jsx(Mt,{kind:"held",caption:p,left:M(u.lastSeen)})]})}),n.jsxs("span",{style:{...da,position:"relative"},children:[E===null?de:s(E),t&&n.jsx(ls,{"aria-hidden":"true",children:t.word})]}),n.jsx(se,{visuallyHidden:!0,children:t?.announce??null})]})}const ls=g.span`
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
`,Ln=g.input`
  width: 100%;
  min-width: 0;
  margin: 0;
  background: none;
  accent-color: var(--color-accent-fg);
  cursor: pointer;

  ${le}
  ${lt}
  border-radius: var(--radius-pill);

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;function cs({label:e,children:t,detail:r,tone:o="neutral",...a}){return n.jsxs(ds,{...a,children:[n.jsx(us,{children:e}),n.jsx(fs,{$tone:o,children:t}),r!=null&&n.jsx(hs,{children:r})]})}const ds=g.dl`
  display: flex;
  flex-direction: column;
  gap: var(--gap-caption);
  margin: 0;
  min-width: 0;
  padding: var(--inset-surface);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`,us=g.dt`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,fs=g.dd`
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
  color: ${({$tone:e})=>nn[e]};
`,hs=g.dd`
  margin: 0;
  min-width: 0;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function mc({slot:e}){const t=Sr(e);return t.length===0?null:n.jsx(n.Fragment,{children:t.map(r=>n.jsx(cs,{label:r.label,detail:r.detail,tone:r.tone??"neutral",children:n.jsx(ps,{entry:r})},r.id))})}function ps({entry:e}){if(e.value!==void 0)return n.jsx(J,{value:e.value});if(e.text===void 0)return n.jsx(Un,{});const t=pr(e.held);return t===null?n.jsx(n.Fragment,{children:e.text}):n.jsx(ke,{kind:t.kind,caption:t.caption,children:e.text})}function vc(e){return e.command?n.jsx(ms,{...e,command:e.command}):n.jsx(An,{steps:e,value:e.value,onChange:e.onChange,label:e.label,format:e.format??String,disabled:e.disabled??!1,marks:e,"data-testid":e["data-testid"],tip:e.disabled||e.value===null?e.disabledReason:void 0,children:e.children})}function ms(e){const{command:t,unavailable:r,value:o}=e,a=e.format??String,i=Me({command:t,unavailable:r});return n.jsx(An,{steps:e,value:o,onChange:i.send,label:e.label,format:a,disabled:i.inert,marks:e,"data-testid":e["data-testid"],edge:i.edge,tip:i.tip,trailing:n.jsxs(n.Fragment,{children:[n.jsx(vs,{"aria-hidden":"true",children:i.word}),n.jsx(se,{visuallyHidden:!0,children:i.announce})]}),children:e.children})}const vs=g.span`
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
`;function Gt(e,t,r){return r===void 0?{disabled:e}:{"aria-disabled":e||void 0,"aria-describedby":e?t:void 0}}function An({steps:e,value:t,onChange:r,label:o,format:a,disabled:i,marks:s,children:l,"data-testid":f,edge:m,tip:p,trailing:x}){const w=d.useId(),h=d.useId(),c=e.options,v=c===void 0,k=typeof t=="number"?t:null,$=v?e.min??Number.NEGATIVE_INFINITY:0,j=v?e.max??Number.POSITIVE_INFINITY:Math.max((c?.length??0)-1,0),y=c&&t!==null?c.indexOf(t):-1,E=v?k!==null&&k<=$:y>=0&&y<=0,u=v?k!==null&&k>=j:y>=0&&y>=(c?.length??0)-1,M=A=>{i||A===void 0||A===t||r(A)},I=()=>s.startAt!==void 0?s.startAt:c?c[0]:Math.min(j,Math.max($,0)),b=A=>{if(t===null)return I();if(c){if(c.length===0)return;const L=y<0?A===1?c.length-1:0:y+A;return c[Math.min(Math.max(L,0),c.length-1)]}if(k===null)return;const _=(e.step??0)*A;return Math.min(j,Math.max($,k+_))},S=A=>{if(t===null)return I();if(c)return c[A==="start"?0:c.length-1];const _=A==="start"?$:j;return Number.isFinite(_)?_:void 0},C=s.expected===null||s.expected===void 0||s.expected===t?null:s.expected,O=s.lastSeen??null,G=s.lastSeen!==void 0&&s.lastSeen!==null&&s.lastSeen===t;return n.jsx(Z,{text:p,children:n.jsxs(gs,{"data-testid":f,children:[n.jsx(Je,{type:"button","aria-label":`Decrease ${o}`,onClick:()=>M(b(-1)),...Gt(i||E,h,p),children:"−"}),n.jsxs(xs,{...m,role:"spinbutton",tabIndex:i?-1:0,"aria-label":o,"aria-valuenow":t===null?void 0:v?k??void 0:y<0?void 0:y,"aria-valuemin":Number.isFinite($)?$:void 0,"aria-valuemax":Number.isFinite(j)?j:void 0,"aria-valuetext":t===null?void 0:a(t),"aria-disabled":i||m?.["aria-disabled"]||void 0,"aria-describedby":l==null?void 0:w,onKeyDown:A=>{switch(A.key){case"ArrowUp":case"ArrowRight":A.preventDefault(),M(b(1));break;case"ArrowDown":case"ArrowLeft":A.preventDefault(),M(b(-1));break;case"Home":A.preventDefault(),M(S("start"));break;case"End":A.preventDefault(),M(S("end"));break}},children:[t===null?s.unknown??de:G?n.jsx(Be,{kind:"held",caption:s.lastSeenCaption??"last reported",main:!0,children:a(t)}):a(t),C!==null&&n.jsx(Be,{kind:"modelled",caption:st,children:a(C)}),O!==null&&O!==t&&n.jsx(Be,{kind:"held",caption:s.lastSeenCaption??"last reported",children:a(O)}),x]}),n.jsx(Je,{type:"button","aria-label":`Increase ${o}`,onClick:()=>M(b(1)),...Gt(i||u,h,p),children:"+"}),p!==void 0&&n.jsx(oe,{id:h,children:p}),l!=null&&n.jsx(bs,{id:w,children:l})]})})}const gs=g.div`
  display: inline-grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--gap-stepper);
`,xs=g.div`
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
`,bs=g.div`
  grid-column: 1 / -1;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function gc({label:e,value:t,onChange:r,suggestions:o,invalid:a,placeholder:i}){const s=d.useId(),l=`${s}-invalid`,f=d.useId(),m=d.useId(),p=b=>`${m}-${b}`,[x,w]=d.useState(!1),[h,c]=d.useState(-1),v=d.useRef(null),k=o.some(b=>b.key===t)?"":t,$=d.useMemo(()=>tn(Wn(o,k),"Other"),[o,k]),j=d.useMemo(()=>Gn($),[$]),y=x&&j.length>0,E=()=>{w(!1),c(-1)},u=b=>{r(b),E()};d.useEffect(()=>{if(!x)return;const b=S=>{v.current?.contains(S.target)||(w(!1),c(-1))};return document.addEventListener("pointerdown",b),()=>document.removeEventListener("pointerdown",b)},[x]);const M=b=>{if(!x){b.key==="ArrowDown"&&w(!0);return}switch(b.key){case"Escape":b.stopPropagation(),E();break;case"ArrowDown":b.preventDefault(),c(S=>ft(S,1,j.length));break;case"ArrowUp":b.preventDefault(),c(S=>ft(S,-1,j.length));break;case"Enter":h>=0&&j[h]&&(b.preventDefault(),u(j[h].key));break}},I=y&&h>=0?j[h]:void 0;return n.jsxs(ye,{children:[n.jsx(je,{htmlFor:s,children:e}),n.jsxs(ws,{ref:v,children:[n.jsx($e,{id:s,type:"text",role:"combobox","aria-expanded":y,"aria-controls":f,"aria-autocomplete":"list","aria-activedescendant":I?p(I.key):void 0,"aria-describedby":a==null?void 0:l,"aria-invalid":a==null?void 0:!0,autoComplete:"off",value:t,placeholder:i,onFocus:()=>w(!0),onBlur:E,onChange:b=>{r(b.target.value),w(!0),c(-1)},onKeyDown:M}),y&&n.jsx(Yn,{id:f,groups:$,flatOptions:j,activeIndex:h,selectedKey:t,getOptionId:p,onHoverIndex:c,onSelectKey:u,"aria-label":e})]}),a!=null&&n.jsx(Pe,{id:l,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}const ws=g.div`
  position: relative;
  width: 100%;

  & > [role="listbox"] {
    position: static;
    margin-top: var(--gap-caption);
  }
`,ys=12,he=12,js=12,Yt=52,X=10,We=4;function $s(e,t,r){const o=s=>e.map(l=>Number.parseFloat(s.mark(l).replace(/[^\d.-]/g,""))),a=o(r(We)),i=s=>o(s).every((l,f)=>l===a[f]);if(i(t))return t;for(let s=0;s<We;s++){const l=r(s);if(i(l))return l}return r(We)}function xc({labelSide:e="left",value:t,min:r,max:o,width:a=92,height:i=220,fillHeight:s=!1,tickStep:l,zones:f,markers:m,groundLine:p,seaLevel:x,format:w,"aria-label":h}){const c=d.useRef(null),[v,k]=d.useState(i);d.useEffect(()=>{if(!s)return;const R=c.current;if(!R)return;const N=()=>{const ee=R.clientHeight;ee>0&&k(ee)};N();const D=new ResizeObserver(N);return D.observe(R),()=>D.disconnect()},[s]);const $=s?v:i,j=ln(t),{shown:y,held:E,caption:u,band:M}=j,{anchor:I,tip:b}=mr(u),S=y?.magnitude??Number.NaN,C=Number.isFinite(S)?y:null,O=r.magnitude,G=o.magnitude,A=G-O,_=Number.isFinite(S)?S:O,L=A>0?Math.max(O,Math.min(G,_)):O,F=C!=null,P=jt(o,{format:w}),Y=C==null?de:Ze({magnitude:_,unit:C.unit},{format:P.rung}),H=R=>Ze(R),K=[...(m??[]).flatMap(R=>R.label===void 0?[]:[R.bounds===void 0?`${R.label} ${H(R.value)}`:`${R.label} ${H(R.value)}, between ${H(R.bounds.lo)} and ${H(R.bounds.hi)}`]),...(f??[]).flatMap(R=>R.label===void 0?[]:[`${R.label} zone ${H(R.from.min(R.to))} to ${H(R.from.max(R.to))}`]),...p===void 0?[]:[`ground ${H(p)}`],...x===void 0?[]:[`sea level ${H(x)}`]],U=C==null||M===null?null:$r(M,C.unit)??null,W=Math.max(0,$-he-js),V=R=>{if(!(A>0))return he+W;const N=Math.max(0,Math.min(1,(R-O)/A));return he+(1-N)*W},T=R=>V(R.magnitude),B=he,Re=he+W,ne=e==="right",z=ne?a-Yt-X:Yt,pe=ne?z+X+6:z-6,ct=ne?"start":"end",dt=(R,N)=>{const D=T(R),ee=R.greaterThan(o)?-1:R.lessThan(r)?1:0,ve=z-4,Ie=z+X+4,Oe=z+X/2;return n.jsxs("g",{"data-level":N?"sea":"ground",children:[n.jsx("line",{x1:ve,y1:D,x2:Ie,y2:D,stroke:N?"var(--color-info-mark)":"var(--color-text-primary)",strokeWidth:N?1.5:2,strokeDasharray:N?"3 2":void 0}),ee!==0&&n.jsx("polygon",{"data-off-scale":"true",points:`${Oe-4},${D-ee*2} ${Oe+4},${D-ee*2} ${Oe},${D+ee*4}`,fill:N?"var(--color-info-mark)":"var(--color-text-primary)"})]})},ze=[],Se=l?.magnitude??0;if(Se>0&&A>0){const R=Math.ceil(O/Se),N=Math.floor(G/Se+1e-9);for(let D=R;D<=N;D++)ze.push(D===0?0:D*Se)}const Fn=$s(ze,P,R=>jt(o,{format:w,decimals:R})),me=V(L),Fe=R=>W>0?(he+W-R)/W:0,ut=U!==null&&qe(Fe(me),[Fe(T(U.lo)),Fe(T(U.hi))],vr())?U:null;return n.jsxs(ks,{ref:c,...br(j),...I,...F?{role:"meter","aria-label":bt(h,u),...xt(u),"aria-valuenow":L,"aria-valuemin":O,"aria-valuemax":G,"aria-valuetext":K.length===0?Y:`${Y}; ${K.join("; ")}`}:{role:"img","aria-label":bt(`${h}: ${Y}`,u),...xt(u)},style:s?{height:"100%"}:void 0,children:[n.jsxs("svg",{width:a,height:$,viewBox:`0 0 ${a} ${$}`,"aria-hidden":"true",style:s?{display:"block",fontFamily:"var(--font-family-mono)"}:{display:"block",fontFamily:"var(--font-family-mono)",maxWidth:"100%",height:"auto"},children:[n.jsx("rect",{x:z,y:B,width:X,height:W,rx:2,fill:"var(--color-surface-raised)"}),f?.map(R=>{const N=T(R.from.max(R.to)),D=T(R.from.min(R.to)),ee=Math.max(0,D-N);return n.jsx("g",{children:n.jsx("rect",{x:z,y:N,width:X,height:ee,fill:R.color??"var(--color-warn-mark)",opacity:.55})},`zone-${D}-${N}-${R.label??""}`)}),x!==void 0&&A>0&&dt(x,!0),p!==void 0&&A>0&&dt(p,!1),ze.map(R=>{const N=V(R),D=F&&Math.abs(N-Math.max(B+4,Math.min(Re-4,me)))<ys;return n.jsxs("g",{children:[n.jsx("line",{x1:ne?z+X+4:z-4,y1:N,x2:ne?z+X:z,y2:N,stroke:"var(--color-border-subtle)",strokeWidth:1}),!D&&n.jsx("text",{x:pe,y:N,textAnchor:ct,dominantBaseline:"middle",fontSize:8,fill:"var(--color-text-faint)",children:Fn.mark(R)})]},`tick-${R}`)}),m?.map(R=>{const{bounds:N}=R,D=T(R.value),ee=R.color??"var(--color-accent-fg)";return n.jsxs("g",{"data-marker":R.label,children:[n.jsx("line",{x1:z,y1:D,x2:z+X,y2:D,stroke:ee,strokeWidth:2,strokeDasharray:"2 2"}),n.jsx("polygon",{points:ne?`${z},${D} ${z-5},${D-3} ${z-5},${D+3}`:`${z+X},${D} ${z+X+5},${D-3} ${z+X+5},${D+3}`,fill:"none",stroke:ee,strokeWidth:1.5}),N!==void 0&&["lo","hi"].map(ve=>{const Ie=T(N[ve]);return n.jsx(gt,{end:ve,x1:z,y1:Ie,x2:z+X,y2:Ie},ve)})]},`marker-${D}-${R.label??""}`)}),ut!==null&&["lo","hi"].map(R=>{const N=T(ut[R]);return n.jsx(gt,{end:R,x1:z,y1:N,x2:z+X,y2:N},R)}),F&&n.jsxs(n.Fragment,{children:[n.jsx("line",{x1:z-6,y1:me,x2:z+X+6,y2:me,stroke:"var(--color-accent-fg)",strokeWidth:2}),n.jsxs("text",{x:ne?pe+2:pe-2,y:Math.max(B+4,Math.min(Re-4,me)),textAnchor:ct,dominantBaseline:"middle",fontSize:11,fontWeight:"bold",fill:"var(--color-accent-fg)",children:[P.mark(_),E&&n.jsx(gr,{size:5})]})]}),!F&&n.jsx(xr,{x:ne?pe+8:pe-8,y:B+W/2,size:11,children:de}),P.symbol!==""&&n.jsx("text",{x:z+X/2,y:B-3,textAnchor:"middle",fontSize:8,fill:"var(--color-text-faint)",children:P.symbol})]}),b]})}const ks=g.div`
  display: block;
  max-width: 100%;
`;function bc(e){return e.command?n.jsx(Es,{...e,command:e.command}):n.jsx(Rs,{...e})}const Ms=g.div`
  position: relative;
  width: 100%;

`,_s=g.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--gap-related);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`;function Es({label:e,value:t,command:r,unavailable:o,invalid:a,placeholder:i,maxLength:s,"data-testid":l}){const f=d.useId(),m=`${f}-invalid`,p=Me({command:r,unavailable:o}),[x,w]=d.useState(null),h=!p.control.isSent,c=p.control.isRefused||p.control.isLost;d.useEffect(()=>{c&&w(null)},[c]),d.useEffect(()=>{h&&!c&&w(k=>k===t?null:k)},[h,c,t]);const v=()=>{x===null||x===t||p.inert||p.send(x)};return n.jsxs(ye,{children:[n.jsx(je,{htmlFor:f,children:e}),n.jsx(Z,{text:p.tip,children:n.jsxs(Ms,{children:[n.jsx($e,{...p.edge,"aria-describedby":a==null?void 0:m,"aria-invalid":a==null?void 0:!0,"data-testid":l,id:f,maxLength:s,onBlur:v,onChange:k=>w(k.target.value),onKeyDown:k=>{k.key==="Enter"&&v()},placeholder:i,type:"text",value:x??t}),n.jsx(_s,{"aria-hidden":"true",children:p.word}),n.jsx(se,{visuallyHidden:!0,children:p.announce})]})}),a!=null&&n.jsx(Pe,{id:m,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}function Rs({label:e,value:t,onChange:r,invalid:o,placeholder:a,maxLength:i,disabled:s,"data-testid":l}){const f=d.useId(),m=`${f}-invalid`;return n.jsxs(ye,{children:[n.jsx(je,{htmlFor:f,children:e}),n.jsx($e,{"aria-describedby":o==null?void 0:m,"aria-invalid":o==null?void 0:!0,"data-testid":l,disabled:s,id:f,maxLength:i,onChange:p=>r(p.target.value),placeholder:a,type:"text",value:t}),o!=null&&n.jsx(Pe,{id:m,children:n.jsx(re,{size:"xs",tone:"warn",children:o})})]})}const Ss=112;function Is(e,t){try{return _e(e,1).in(t).magnitude}catch{return Number.NaN}}function Ts(e,t){let r=e;return t.map((o,a)=>{if(!Number.isFinite(o)||o===0)return 0;const i=a===t.length-1?r/o:Math.trunc(r/o);return r-=i*o,i})}function wc({value:e,unit:t,onChange:r,label:o,rungs:a,range:i,rate:s,disabled:l}){const f=d.useId(),{shown:m,held:p,caption:x}=ln(e),w=p?n.jsx(ke,{caption:x,children:o}):o,h=i,c=m?m.magnitude:Number.NaN,[v,k]=d.useState({}),$=u=>v[u]??null,j=(u,M)=>k(I=>({...I,[u]:M})),y=s?n.jsxs(ae,{gap:"related-packed",children:[n.jsx(uo,{mode:"rate","aria-label":`${o} rate`,value:c,step:s.step,stepsPerSecond:s.stepsPerSecond,disabled:l||!Number.isFinite(c),format:Ge(t)?As:void 0,width:Ge(t)?Ss:void 0,onChange:u=>r(ue(t,u))}),n.jsx(re,{level:"faint",size:"sm",children:`${s.step} ${Cs(t)} / notch`})]}):null;if(Ge(t))return n.jsxs(Ae,{children:[n.jsx(Xe,{"aria-hidden":"true",children:w}),n.jsxs(ae,{gap:"related-dense",children:[n.jsx(Jo,{label:p&&x!==null?`${o}, ${x}`:o,value:Number.isFinite(c)?c:null,disabled:l,steps:s?[]:void 0,onChange:u=>r(ue(t,u))}),y]})]});if(a&&a.length>0){const u=a.map(b=>Is(String(b),t));if(Ls(t,a))return n.jsxs(Ae,{children:[n.jsx(Xe,{id:`${f}-label`,children:w}),n.jsx(jn,{label:o,labelledBy:`${f}-label`,parts:zo(a.map(String),u),value:Number.isFinite(c)?c:null,disabled:l,onChange:b=>r(ue(t,b))}),y]});const M=Ts(c,u),I=(b,S)=>{const C=Ye(S);if(C===void 0){j(b,{text:S,against:M[b]});return}const O=M.map(A=>Number.isFinite(A)?A:0);O[b]=C;const G=O.reduce((A,_,L)=>Number.isFinite(u[L])?A+_*u[L]:A,0);j(b,{text:S,against:C}),r(ue(t,G))};return n.jsxs(Ae,{children:[n.jsx(Xe,{id:`${f}-label`,children:w}),n.jsx(zs,{role:"group","aria-labelledby":`${f}-label`,children:a.map((b,S)=>n.jsxs(Fs,{children:[n.jsx(Os,{type:"number",disabled:l,"aria-label":`${o} ${String(b)}`,value:Xt($(S),M[S]),onChange:C=>I(S,C.target.value)}),n.jsx(Kt,{"aria-hidden":"true",children:String(b)})]},String(b)))}),y]})}const E=u=>{const M=Ye(u);j(0,{text:u,against:M??c}),M!==void 0&&r(ue(t,M))};return n.jsxs(Ae,{children:[n.jsx(Ns,{htmlFor:f,children:w}),n.jsxs(Ps,{children:[n.jsx(Nn,{id:f,type:"number",disabled:l,min:h?.min,max:h?.max,step:h?.step,value:Xt($(0),c),onChange:u=>E(u.target.value)}),n.jsx(Kt,{"aria-hidden":"true",children:t})]}),h?n.jsx(is,{disabled:l,"aria-label":`${o} slider`,min:h.min,max:h.max,step:h.step??(h.max-h.min)/100,value:Number.isFinite(c)?c:h.min,onChange:u=>r(ue(t,Ye(u.target.value)??h.min))}):null,y]})}function Xt(e,t){return e!==null&&Object.is(e.against,t)?e.text:Number.isFinite(t)?String(Ds(t)):""}function Cs(e){return cn(e)??e}function Ls(e,t){return e==="s"&&t.every(r=>["y","d","h","min","s"].includes(String(r)))}function Ge(e){return cn(e)==="s"}function As(e){if(!Number.isFinite(e))return"";const{day:t,hour:r,minute:o,second:a}=qo(e),i=s=>String(s).padStart(2,"0");return`D${t} ${i(r)}:${i(o)}:${i(a)}`}function Ye(e){const t=Number.parseFloat(e);return Number.isFinite(t)&&/\d/.test(e)?t:void 0}function Ds(e){return Number.isFinite(e)?Math.round(e*1e6)/1e6:0}const Ae=g.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,Dn=`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-dim);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
`,Ns=g.label`
  ${Dn}
`,Xe=g.span`
  ${Dn}
`,Ps=g.div`
  display: grid;
  grid-template-columns: 1fr 4ch;
  align-items: center;
  gap: var(--gap-value-tag);
`,Nn=g.input`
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
`,zs=g.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-unit-parts);
`,Fs=g.div`
  display: grid;
  grid-template-columns: minmax(4em, 1fr) auto;
  align-items: center;
  gap: var(--gap-unit-suffix);
  flex: 1 1 4.5em;
`,Os=g(Nn)`
  width: 100%;
`,Hs=200;function Vt(e={}){const t=e.quietMs??Hs;let r=null,o=Number.NEGATIVE_INFINITY,a=!0;return{wheel(i,s){return(r===null||i-o>t)&&(r=s&&a?"diagram":"page"),o=i,r},pageScrolled(){a=!1},pointerMovedInside(){a=!0},yieldToPage(){r="page"},get owner(){return r}}}const Bs=16,Us=400,qt=120,Ws=Math.log(1.15)/100,Gs=.01;function Ys(e,t,r){const o=t===1?e*Bs:t===2?e*Us:e,a=Math.max(-qt,Math.min(qt,o)),i=r&&Math.abs(o)<40?Gs:Ws;return Math.exp(-a*i)}function Xs(e,t,r={}){const{quietMs:o}=r,a=d.useRef(Vt({quietMs:o}));d.useEffect(()=>{a.current=Vt({quietMs:o})},[o]);const[i,s]=d.useState(null);d.useEffect(()=>{e.current!==i&&s(e.current)}),d.useEffect(()=>{if(!i||!t)return;const l=c=>c instanceof Node&&i.contains(c);let f=null;const m=(c,v)=>f!==null&&(Math.abs(c-f.x)>=1||Math.abs(v-f.y)>=1),p=c=>{f={x:c.clientX,y:c.clientY},!(c.ctrlKey||c.metaKey)&&a.current.wheel(performance.now(),l(c.target))},x=c=>{const v=m(c.clientX,c.clientY);f={x:c.clientX,y:c.clientY},v&&l(c.target)&&a.current.pointerMovedInside()},w=c=>{const v=c.target;(v===document||v instanceof Node&&v.contains(i))&&a.current.pageScrolled()},h=c=>{const v=c.ctrlKey||c.metaKey;if(!v&&a.current.owner!=="diagram")return;const k=i.getBoundingClientRect(),$=Ys(c.deltaY,c.deltaMode,v);if(t($,c.clientX-k.left,c.clientY-k.top)===!1&&!v){a.current.yieldToPage();return}c.preventDefault()};return window.addEventListener("wheel",p,{capture:!0,passive:!0}),window.addEventListener("pointermove",x,{capture:!0,passive:!0}),window.addEventListener("scroll",w,{capture:!0,passive:!0}),i.addEventListener("wheel",h,{passive:!1}),()=>{window.removeEventListener("wheel",p,{capture:!0}),window.removeEventListener("pointermove",x,{capture:!0}),window.removeEventListener("scroll",w,{capture:!0}),i.removeEventListener("wheel",h)}},[i,t])}const Ks="Arrow keys pan, + and - zoom, 0 resets",Vs=.15,Jt=1.25,qs={zoom:1,panX:0,panY:0};function yc(e={}){const{home:t=qs,zoomAbout:r="pointer",panThreshold:o=3,enabled:a=!0}=e,[i,s]=d.useState(t),l=d.useRef({camera:i,options:e,home:t});l.current={camera:i,options:e,home:t};const f=d.useRef(null),m=e.elementRef??f,p=d.useCallback(()=>{const _=m.current?.getBoundingClientRect();return{w:_?.width??0,h:_?.height??0}},[]),x=d.useCallback(_=>{const{constrain:L}=l.current.options,F=p(),P=L&&F.w>0&&F.h>0?L(_,F):_;return l.current.camera=P,s(P),P},[p]),w=d.useCallback(_=>{x(typeof _=="function"?_(l.current.camera):_)},[x]),h=d.useCallback((_,L,F)=>{const P=l.current.camera,{minZoom:Y=.1,maxZoom:H=50}=l.current.options,K=typeof Y=="function"?Y(P):Y,U=Math.max(Math.min(K,P.zoom),Math.min(Math.max(H,P.zoom),P.zoom*_));if(U===P.zoom)return!1;const{w:W,h:V}=p();if(r==="centre")x({...P,zoom:U});else{const T=(L-W/2)/P.zoom+P.panX,B=(F-V/2)/P.zoom+P.panY;x({zoom:U,panX:T-(L-W/2)/U,panY:B-(F-V/2)/U})}return l.current.options.onManualMove?.("zoom"),!0},[x,p,r]);Xs(m,d.useMemo(()=>a?h:null,[a,h]));const c=d.useCallback(()=>{l.current.options.onManualMove?.("reset"),x(l.current.home)},[x]),v=d.useCallback(_=>{const{w:L,h:F}=p();h(_,L/2,F/2)},[p,h]),[k,$]=d.useState(null),j=d.useRef(new Map),y=d.useRef(null),E=d.useRef(null),u=d.useRef(null),M=d.useRef(!1),[I,b]=d.useState(!1),S=d.useCallback(_=>{if(l.current.options.enabled!==!1&&!(_.pointerType==="mouse"&&_.button!==0)){if(j.current.set(_.pointerId,{x:_.clientX,y:_.clientY}),j.current.size===2){const[L,F]=[...j.current.values()];y.current=null,E.current=Math.hypot(L.x-F.x,L.y-F.y);return}M.current=!1,u.current={x:_.clientX,y:_.clientY},y.current={x:_.clientX,y:_.clientY},E.current=null}},[]),C=d.useCallback(_=>{if(!j.current.has(_.pointerId))return;if(_.pointerType==="mouse"&&_.buttons===0){j.current.delete(_.pointerId),j.current.size===0&&(y.current=null,u.current=null,E.current=null,b(!1));return}if(j.current.set(_.pointerId,{x:_.clientX,y:_.clientY}),j.current.size>=2){const[K,U]=[...j.current.values()],W=Math.hypot(K.x-U.x,K.y-U.y),V=E.current;if(E.current=W,V===null||V===0)return;const T=m.current?.getBoundingClientRect();M.current=!0,h(W/V,(K.x+U.x)/2-(T?.left??0),(K.y+U.y)/2-(T?.top??0));return}const L=u.current,F=y.current;if(!L||!F||!M.current&&Math.hypot(_.clientX-L.x,_.clientY-L.y)<o)return;M.current||(M.current=!0,b(!0),_.currentTarget.setPointerCapture?.(_.pointerId));const P=_.clientX-F.x,Y=_.clientY-F.y;y.current={x:_.clientX,y:_.clientY};const H=l.current.camera;l.current.options.onManualMove?.("pan"),x({...H,panX:H.panX-P/H.zoom,panY:H.panY-Y/H.zoom})},[x,o,h]),O=d.useCallback(_=>{if(j.current.delete(_.pointerId),_.currentTarget.releasePointerCapture?.(_.pointerId),j.current.size===1){const[L]=[...j.current.values()];y.current={...L},u.current={...L},E.current=null;return}j.current.size===0&&(y.current=null,u.current=null,E.current=null,b(!1))},[]),G=d.useCallback(_=>{if(l.current.options.enabled===!1||_.target!==_.currentTarget||_.ctrlKey||_.metaKey||_.altKey)return;const L=l.current.camera,{w:F,h:P}=p(),Y=(H,K)=>{const U=(H==="panX"?F:P)/L.zoom;l.current.options.onManualMove?.("pan"),x({...L,[H]:L[H]+K*U*Vs})};switch(_.key){case"ArrowLeft":Y("panX",-1);break;case"ArrowRight":Y("panX",1);break;case"ArrowUp":Y("panY",-1);break;case"ArrowDown":Y("panY",1);break;case"+":case"=":v(Jt);break;case"-":case"_":v(1/Jt);break;case"0":c();break;default:return}_.preventDefault()},[x,c,p,v]);return{camera:i,setCamera:w,reset:c,zoomBy:v,viewportProps:{ref:m,tabIndex:0,role:"group",onPointerDown:S,onPointerMove:C,onPointerUp:O,onPointerCancel:O,onFocus:_=>{_.target===_.currentTarget&&_.currentTarget.matches(":focus-visible")&&$(Ks)},onBlur:()=>$(null),onKeyDown:G,style:{touchAction:"none",cursor:I?"grabbing":"grab"}},didPan:()=>M.current,isDragging:I,hint:k}}const Zt="(prefers-reduced-motion: reduce)";function jc(){const[e,t]=d.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia(Zt).matches);return d.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const r=window.matchMedia(Zt),o=()=>t(r.matches);return o(),r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[]),e}const Pn=d.createContext(null);function $c({widget:e,scope:t,children:r}){const o=d.useMemo(()=>({widget:e,scope:t}),[e,t]);return n.jsx(Pn.Provider,{value:o,children:r})}function kc(e){const t=d.useContext(Pn);if(!(!t||t.widget!==e))return t.scope}function Mc(e){if(e.length===0)return[];const t=[[e[0]]];for(let r=1;r<e.length;r++)Zs(e[r-1],e[r])?t.push([e[r]]):t[t.length-1].push(e[r]);return t}function _c(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];let i=a[0],s=a[0];for(let l=1;l<e.length;l++){const f=a[l-1],m=f+zn(e[l].x-f,t);a.push(m),m<i&&(i=m),m>s&&(s=m)}return Js(i,s,r,o,t).map(l=>e.map((f,m)=>({...f,x:a[m]+l})))}function Ec(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];for(let s=1;s<e.length;s++){const l=a[s-1];a.push(l+zn(e[s].x-l,t))}const i=new Map;for(let s=0;s<e.length;s++){const l=[a[Math.max(0,s-1)],a[s],a[Math.min(e.length-1,s+1)]],f=Math.min(...l),m=Math.max(...l);if(!Number.isFinite(f)||!Number.isFinite(m))continue;const p=Math.ceil((r-m)/t),x=Math.floor((o-f)/t);for(let w=p;w<=x;w++){let h=i.get(w);h||(h={runs:[],last:-2},i.set(w,h));const c={...e[s],x:a[s]+w*t+0};h.last===s-1&&h.runs.length>0?h.runs[h.runs.length-1].push(c):h.runs.push([c]),h.last=s}}return[...i.keys()].sort((s,l)=>s-l).flatMap(s=>i.get(s)?.runs??[])}function Js(e,t,r,o,a){if(!(a>0)||!Number.isFinite(e)||!Number.isFinite(t))return[];const i=Math.ceil((r-t)/a),s=Math.floor((o-e)/a),l=[];for(let f=i;f<=s;f++)l.push(f*a+0);return l}function zn(e,t){const r=t/2;return((e+r)%t+t)%t-r}function Zs(e,t){const r=Qt(e),o=Qt(t),a=el(r,o);if(a===0)return!1;const i=en(Qs(r,o));if(i===null||Math.asin(Math.min(1,Math.abs(i[2])))>=a)return!1;const l=[0,0,e.lat+t.lat>=0?1:-1],f=en(tl(l,i));if(f===null)return!1;const m=be(r,o);return be(r,f)>m&&be(o,f)>m}function Qt({lat:e,lon:t}){const r=e*Math.PI/180,o=t*Math.PI/180,a=Math.cos(r);return[a*Math.cos(o),a*Math.sin(o),Math.sin(r)]}function be(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function Qs(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function el(e,t){return Math.acos(Math.max(-1,Math.min(1,be(e,t))))}function tl(e,t){const r=be(e,t);return[e[0]-r*t[0],e[1]-r*t[1],e[2]-r*t[2]]}function en(e){const t=Math.hypot(e[0],e[1],e[2]);return t<1e-12?null:[e[0]/t,e[1]/t,e[2]/t]}export{Do as $,bl as A,jl as B,kl as C,Cl as D,zl as E,Ya as F,Hl as G,Bl as H,Xr as I,uo as J,bn as K,Gl as L,Ql as M,Ul as N,si as O,nc as P,Yl as Q,rc as R,Po as S,No as T,ac as U,xn as V,uc as W,wn as X,Io as Y,oc as Z,tc as _,So as a,Ao as a0,ic as a1,sc as a2,lc as a3,cc as a4,Ro as a5,dc as a6,_n as a7,pc as a8,_l as a9,kc as aA,ec as aB,Ys as aC,_c as aD,Ec as aE,is as aa,cs as ab,mc as ac,vc as ad,gc as ae,ql as af,xc as ag,Co as ah,bc as ai,_i as aj,wc as ak,$c as al,Ml as am,Yr as an,oa as ao,Vt as ap,La as aq,Fl as ar,fc as as,Js as at,hc as au,Mc as av,yc as aw,jc as ax,El as ay,Xs as az,Lo as b,wl as c,yl as d,Zl as e,$l as f,hn as g,Rl as h,Sl as i,Il as j,Tl as k,Ll as l,Al as m,Dl as n,Nl as o,Pl as p,Ol as q,Jl as r,Wl as s,te as t,Vl as u,To as v,Kl as w,Xl as x,Jo as y,ni as z};
