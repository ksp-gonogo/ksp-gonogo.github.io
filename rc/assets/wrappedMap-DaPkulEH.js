import{j as n}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{r as d}from"./ext-react-C0MU9AHG.js";import h,{css as J,keyframes as Hn,createGlobalStyle as Gn}from"./ext-styled-components-DeiMR9EC.js";import{r as nn,e as Bn,b as Xe,g as Ve,N as Wn,m as Un,n as Yn,C as Kn,t as pt}from"./TinyEssentials-DaafUCrL.js";import{E as at,cj as ot,bb as Z,ab as le,ci as ye,c2 as Ne,n as Xn,F as je,m as ke,y as $e,bd as Vn,ca as mt,ck as qn,a2 as oe,bc as X,bK as vt,cl as Jn,bN as Zn,aR as gt,az as pe,b9 as it,cg as Qn,cm as rn,ch as xt,g as er,b_ as ce,e as ie,a0 as tr,cn as nr,co as rr,bP as ar,au as or,W as ir,ba as re,cp as sr,$ as an,c1 as _e,aJ as lr,aj as cr,c7 as st,bI as lt,bW as dr,bV as ur,b6 as fr,X as hr,l as Pe,B as on,I as qe,i as pr,cq as ct,c0 as sn,bS as mr,bA as vr,c8 as bt,aF as gr,cr as xr,c9 as wt,bH as yt}from"./Modal-DLbIN2NI.js";import{ej as He,et as jt,v as Me,cN as br,fU as wr,gy as yr,er as Ee,K as kt,aW as jr,ga as ue,fT as ln}from"./provider-arc-CjX16rbd.js";import"./ksp-enum-names-Cy1ohw2h.js";import"./logger-2_QM1wvD.js";import"./use-command-Cpl08gWU.js";import{V as se,N as de,B as Je,X as cn,Y as kr,G as $r,i as ae,Z as _r,T as Mr,_ as dt,t as Er,q as Rr,H as Sr,h as Ir,r as dn,w as $t,d as Tr}from"./contributionsRead-CMtd9zgD.js";import{a as Lr,r as Cr,b as Ar}from"./Notice-C0ge7nLY.js";import{r as Dr}from"./ext-react-dom-DVisZhm3.js";import{l as Nr}from"./plan-DELXwdjN.js";import"./use-transmissions-BAuxy_wU.js";import"./provider-patches-DX-na62I.js";import{r as Pr}from"./control-frame-to-read-frame-B7-rabhe.js";import{d as xe,a as zr,e as Fr}from"./resource-transfer-DSaGKI3s.js";function Ll({items:e,onSelect:t,onDismiss:r,"aria-label":o,style:a,header:i,footer:s,emptyLabel:l="No actions",otherLabel:u="Other"}){const m=d.useRef(null),p=d.useId(),[b,j]=d.useState(0),f=nn(e,u),c=f.flatMap(([,$])=>$),g=c.length;d.useEffect(()=>{const $=m.current;if(!$)return;if(g===0){$.focus();return}$.querySelectorAll('[role="menuitem"]')[b]?.focus()},[b,g]),d.useEffect(()=>{const $=w=>{const y=m.current;y&&w.target instanceof Node&&!y.contains(w.target)&&r()};return document.addEventListener("pointerdown",$),()=>document.removeEventListener("pointerdown",$)},[r]);const M=d.useCallback($=>{if($.key==="Escape"){$.stopPropagation(),r();return}if($.key==="Tab"){r();return}if(c.length!==0)switch($.key){case"ArrowDown":$.preventDefault(),j(w=>Math.min(w+1,c.length-1));break;case"ArrowUp":$.preventDefault(),j(w=>Math.max(w-1,0));break;case"Home":$.preventDefault(),j(0);break;case"End":$.preventDefault(),j(c.length-1);break}},[c.length,r]);return n.jsxs(Ur,{ref:m,role:g>0?"menu":void 0,"aria-label":o,onKeyDown:M,tabIndex:-1,style:a,children:[i,c.length===0?n.jsx(at,{layout:"fill",children:l}):f.map(([$,w],y)=>n.jsxs("div",{...f.length>1?{role:"group","aria-labelledby":`${p}-group-${y}`}:{role:"none"},children:[f.length>1?n.jsx(Yr,{id:`${p}-group-${y}`,"aria-hidden":"true",children:$}):null,w.map(x=>{const _=c.indexOf(x);if(x.command)return n.jsx(Gr,{item:x,command:x.command,tabIndex:_===b?0:-1,onFocus:()=>j(_),onSelect:t},x.key);const v=x.disabled||x.unavailable!==void 0;return n.jsx(Hr,{tip:Or(x),children:n.jsx(un,{type:"button",role:"menuitem","aria-label":x["aria-label"],"data-predicted":x.advise?"at-risk":void 0,"aria-disabled":v||void 0,$disabled:v,tabIndex:_===b?0:-1,onFocus:()=>j(_),onClick:()=>{v||t(x.key)},children:x.label})},x.key)})]},$)),s]})}function Or(e){return e.advise?`Likely to be refused: ${e.advise}.`:e.unavailable??e.tip}function Hr({tip:e,children:t}){return e?n.jsx(Z,{text:e,children:t}):t}function Gr({item:e,command:t,tabIndex:r,onFocus:o,onSelect:a}){const i=ot({command:t,unavailable:e.unavailable,advise:e.advise}),{control:s}=i,l=d.useRef(!1),u=s.command.handle.railed===!0,m=e.confirmLabel!==void 0;d.useEffect(()=>{l.current&&!u&&!s.isSent&&(l.current=!1,a(e.key))},[s.isSent,u,a,e.key]);const p=i.word??(s.isArmed?e.confirmLabel:null);return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip??e.tip,children:n.jsxs(un,{type:"button",role:"menuitem","aria-label":e["aria-label"],"aria-disabled":e.disabled||i.inert||void 0,$disabled:e.disabled||i.inert,tabIndex:r,onFocus:o,"data-command-edge":i.edge["data-command-edge"],"data-command-phase":i.edge["data-command-phase"],"data-stream":i.edge["data-stream"],"data-predicted":i.edge["data-predicted"],onClick:()=>{if(e.disabled||i.inert)return;const b=s.isArmed;s.press(m),!(m&&!b)&&(u?a(e.key):l.current=!0)},children:[n.jsx(Br,{children:e.label}),n.jsx(Wr,{"aria-hidden":"true",children:p})]})}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}const Br=h.span`
  flex: 1;
`,Wr=h.span`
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
`,Ur=h.div`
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
`,Yr=h.div`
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
`;function Cl({settings:e,values:t,onChange:r}){return e.length===0?null:n.jsx(n.Fragment,{children:e.flatMap(o=>o.fields.map(a=>{const s=t?.[o.namespace]?.[a.key]??a.default,l=a.label??a.key,u=`augment-setting-${o.namespace}-${a.key}`;return a.type===He.Bool?n.jsx(Xn,{children:n.jsx(Bn,{checked:!!s,onChange:m=>r(o.namespace,a.key,m),label:l})},`${o.namespace}.${a.key}`):n.jsxs(je,{children:[n.jsx(ke,{htmlFor:u,children:l}),n.jsx($e,{id:u,type:a.type===He.Number?"number":"text",value:s===void 0?"":String(s),onChange:m=>{const p=m.target.value;if(a.type!==He.Number){r(o.namespace,a.key,p);return}if(p===""){r(o.namespace,a.key,void 0);return}const b=Number(p);Number.isFinite(b)&&r(o.namespace,a.key,b)}})]},`${o.namespace}.${a.key}`)}))})}function Al({fallback:e,gap:t="related-dense",children:r,...o}){return n.jsxs(n.Fragment,{children:[n.jsx(fn,{$gap:t,...o,children:r}),n.jsx(Kr,{children:e})]})}const fn=h.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>se[e]};
`,Kr=h.div`
  ${fn}:not(:empty) + & {
    display: none;
  }
`,_t=12,Te=8;function Xr(e,t,r){return{left:Mt(e.x,t.w,r.w),top:Mt(e.y,t.h,r.h)}}function Mt(e,t,r){const o=e+_t;if(o+t<=r-Te)return o;const a=e-_t-t;return a>=Te?a:Math.max(Te,r-Te-t)}const Vr="–";function Dl({min:e,max:t,wrapsAt:r,className:o,...a}){const i=jt(e),s=jt(t);return e==null||t==null||i===null||s===null?n.jsx(De,{className:o,children:de}):r!==void 0&&Math.abs(s-i)>=r/2?n.jsx(De,{className:o,children:"(precesses)"}):n.jsx(Vn,{of:e.unit,separate:!0,...a,children:n.jsx(qr,{min:e,max:t,className:o})})}function qr({min:e,max:t,className:r}){const o=mt(e);return mt(t),qn(e)?n.jsx(De,{className:r,children:n.jsxs(Zr,{children:[n.jsx("span",{"aria-hidden":"true",children:"~"}),n.jsx(oe,{children:"approximately "}),n.jsx(X,{value:e})]})}):n.jsxs(De,{className:r,children:[n.jsx("span",{"aria-hidden":"true",children:n.jsx(X,{value:e,hideUnitInGroup:!0})}),n.jsx(oe,{children:Je(e,o)}),n.jsx(Jr,{"aria-hidden":"true",children:Vr}),n.jsx(oe,{children:" to "}),n.jsx(X,{value:t})]})}const De=h.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-figure-parts);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`,Jr=h.span`
  color: var(--color-text-faint);
`,Zr=h.span`
  display: inline-flex;
  align-items: baseline;
  white-space: nowrap;
`,Qr={app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"};function Nl({surface:e,pad:t,bordered:r=!1,radius:o,children:a,...i}){return n.jsx(ea,{$surface:e,$pad:t,$bordered:r,$radius:o,...i,children:a})}const ea=h.div`
  ${({$surface:e})=>e&&`background: ${Qr[e]};`}
  ${({$bordered:e})=>e&&"border: var(--border-width-hairline) solid var(--color-border-subtle);"}
  ${({$radius:e})=>e&&`border-radius: ${cn[e]};`}
  ${({$pad:e})=>e&&`padding: var(${kr[e]});`}
`,hn=d.forwardRef(function({equalWidth:t=!0,gap:r,children:o,...a},i){return n.jsx(ta,{ref:i,$equalWidth:t,$gap:r,...a,children:o})}),ta=h.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${({$equalWidth:e})=>e?"1fr":"auto"};
  align-items: stretch;
  width: max-content;
  max-width: 100%;
  gap: ${({$gap:e})=>e?se[e]:"var(--gap-related)"};
`,na="3px",ra=h(Ar)`
  --gap-related: var(--gap-related-compact);
  --gap-section: var(--gap-section-compact);
  --bleed-inline: 0px;

  position: relative;
  background: var(--color-surface-sunken);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  ${({$standalone:e})=>e?"padding: var(--inset-surface-standalone);":"padding: var(--inset-surface);"}
  ${({$tone:e})=>e?`border-left: var(--border-width-strong) solid ${vt(e)};`:""}
  ${({$identityColor:e})=>e?`
    &::before {
      content: "";
      position: absolute;
      top: -1px;
      left: 50%;
      transform: translateX(-50%);
      width: var(--size-mark);
      height: ${na};
      background: ${e};
      border-radius: var(--radius-regular) var(--radius-regular) 0 0;
    }
  `:""}
  ${({$dimmed:e,$tone:t})=>e?`
    --color-text-primary: var(--color-text-muted);
    color: var(--color-text-muted);
    ${t?`border-left-color: color-mix(in srgb, ${vt(t)} 50%, transparent);`:""}
    &::before {
      opacity: 0.5;
    }
  `:""}
`;function aa({tone:e,dimmed:t,identityColor:r,standalone:o,...a}){return Cr(ra,{...a,$tone:e,$dimmed:t,$identityColor:r,$standalone:o})}const Pl=Object.assign(aa,Lr);function zl(e,t){if(!t)return{disabled:!1,disabledReason:void 0,predictedOutcome:void 0,tip:void 0};const r=`${t.charAt(0).toUpperCase()}${t.slice(1)}`;return e.gateStopsPress===!0?{disabled:!0,disabledReason:r,predictedOutcome:void 0,tip:void 0}:{disabled:!1,disabledReason:void 0,predictedOutcome:"at-risk",tip:`Likely to be refused: ${t}.`}}function Fl({oneWaySeconds:e,delayReading:t,className:r}){const o=Me("s",e);return n.jsxs(oa,{className:r,role:"group","aria-label":"Signal delay",children:["one-way ~",n.jsx(X,{value:Jn(o,t),...o.lessThan(60)?{scale:"never",decimals:1}:{}})]})}const oa=h.div`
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
`;function Ol(e){const t=Zn(),r=d.useId(),o=e!==null;d.useEffect(()=>{if(!(!t||!e))return t.register({id:r,...e})},[t,r,o]),d.useEffect(()=>{!t||!e||t.update(r,e)},[t,r,e])}function ia(e,t,r){return Math.abs(e-t)<r/10}function sa({commanded:e,expected:t,lastSeen:r,step:o}){const a=(l,u)=>l!=null&&u!=null&&ia(l,u,o),i=r??null;return{expected:t!=null&&!a(t,e)&&!a(t,i)?t:null,lastSeen:i,onCommanded:a(i,e)}}function pn({kind:e}){return n.jsx("svg",{"aria-hidden":"true",width:Rt,height:Rt,viewBox:"0 0 16 16",style:{display:"block",overflow:"visible"},children:e==="held"?n.jsx("rect",{x:"2",y:"2",width:"12",height:"12",style:St.held}):n.jsx("polygon",{points:"8,1.5 14.8,14 1.2,14",style:St.modelled})})}function Et({kind:e,caption:t,left:r}){return n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,style:{...ua,left:r},children:[n.jsx(pn,{kind:e}),n.jsx(oe,{children:t})]})}function Ge({kind:e,caption:t,main:r=!1,children:o}){return r?n.jsx(pe,{kind:e,caption:t,"data-role":e==="modelled"?"expected":"last-seen","data-held":e==="held"?"":void 0,children:o}):n.jsxs("span",{"data-role":e==="modelled"?"expected":"last-seen","data-reckoning-mark":e,"data-held":e==="held"?"":void 0,style:ha,children:[n.jsx(pn,{kind:e}),o,n.jsxs(oe,{"data-unit-currency":"",children:[", ",t]})]})}const la={display:"flex",alignItems:"center",gap:"var(--gap-related)"},ca={flex:1,position:"relative",display:"flex",alignItems:"center"},da={width:"100%"},ua={position:"absolute",top:"50%",transform:"translate(-50%, -50%)",display:"flex",pointerEvents:"none"},Rt=16,St={held:{fill:gt.held.color,stroke:"var(--color-surface-app)",strokeWidth:3,paintOrder:"stroke"},modelled:{fill:gt.modelled.color,stroke:"var(--color-surface-app)",strokeWidth:3,strokeLinejoin:"round",paintOrder:"stroke"}},fa={fontSize:"var(--font-size-compact)",color:"var(--color-text-primary)",fontVariantNumeric:"tabular-nums",minWidth:"36px",textAlign:"right"},ha={display:"inline-flex",alignItems:"center",gap:"var(--gap-figure-parts)",fontSize:"var(--font-size-caption)",color:"var(--color-text-faint)"};function Hl({at:e,atAspect:t,narrow:r,wide:o,children:a,...i}){return n.jsx(ma,{$query:pa(e,t),$narrow:r,$wide:o,...i,children:a})}function pa(e,t){const r=[e===void 0?void 0:`(min-width: ${e}px)`,t===void 0?void 0:`(aspect-ratio >= ${t})`].filter(o=>o!==void 0);return r.length===0?void 0:r.join(" and ")}const ma=h.div`
  ${({$narrow:e})=>e}
  ${({$query:e,$wide:t})=>e===void 0?"":J`
          @container ${e} {
            ${t}
          }
        `}
`;function Gl({slot:e,component:t,filter:r}){const o=$r(e),a=r?o.filter(r):o;return a.length===0?null:n.jsx(t,{entries:a})}function Bl({label:e,children:t,...r}){return n.jsxs(xa,{"data-control-line":"",...r,children:[n.jsx(Xe,{children:e}),n.jsx(ba,{children:t})]})}function Wl({children:e,...t}){return n.jsx(va,{...t,children:n.jsx(ga,{children:e})})}const va=h.div`
  container-type: inline-size;
  min-width: 0;
`,ga=h.div`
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
`,xa=h.div`
  display: grid;
  grid-column: span 2;
  grid-template-columns: subgrid;
  align-items: center;
  min-width: 0;

  @container (max-width: 11rem) {
    grid-column: 1 / -1;
    row-gap: var(--gap-related-dense);
  }
`,ba=h.div`
  display: flex;
  align-items: center;
  min-width: 0;
`;function Ul({label:e,lead:t,children:r,tone:o="neutral",aligned:a=!1,...i}){const s=d.useContext(mn);return n.jsxs(ya,{$aligned:a,$grouped:a&&s,...i,children:[n.jsx(ja,{children:e}),n.jsxs(ka,{$tone:o,children:[t,r]})]})}const mn=d.createContext(!1);function Yl({children:e,...t}){return n.jsx(wa,{...t,children:n.jsx(mn.Provider,{value:!0,children:e})})}const Ze="1.5ch",wa=h.div`
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  column-gap: ${Ze};
  container-type: inline-size;
  min-width: 0;

  @container (max-width: 15rem) {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 0.5em;
  }
`,ya=h.div`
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
`,ja=h.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,ka=h.span`
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--gap-data-line);
  font-size: var(--font-size-value);
  font-variant-numeric: tabular-nums;
  min-width: 0;
  color: ${({$tone:e})=>it[e]};
`;function $a(e,t){return e.value!==void 0?n.jsx(X,{value:e.value(t)??null}):e.render(t)}function Kl({columns:e,rows:t,sections:r,rowKey:o,caption:a,empty:i,rowDetail:s,className:l}){const u=r??(t?[{id:"",title:null,rows:[...t]}]:[]),m=u.reduce((c,g)=>c+g.rows.length,0),[p,b]=d.useState(null),j=Qn(p),f=rn(p);return n.jsxs(_a,{className:l,children:[n.jsx(Ma,{ref:b,tabIndex:f,children:n.jsxs(Ea,{children:[n.jsx(Ra,{children:a}),n.jsx("thead",{children:n.jsx("tr",{children:e.map(c=>n.jsx(Sa,{scope:"col",$align:c.align??"start",style:{width:c.width,minWidth:c.minWidth},children:c.header},c.key))})}),m===0&&i!==void 0&&n.jsx("tbody",{children:n.jsx("tr",{children:n.jsx(Aa,{colSpan:e.length,children:i})})}),u.map(c=>n.jsxs("tbody",{children:[c.title!==null&&c.title!==void 0&&n.jsx("tr",{children:n.jsx(Ia,{scope:"rowgroup",colSpan:e.length,children:c.title})}),c.rows.map(g=>{const M=o(g),$=s?.(g),w=$!=null&&$!==!1&&$!=="";return n.jsxs(d.Fragment,{children:[n.jsx(Ta,{$hasDetail:w,children:e.map(y=>n.jsx(La,{as:y.rowHeader?"th":void 0,scope:y.rowHeader?"row":void 0,$align:y.align??"start",children:$a(y,g)},y.key))}),w?n.jsx("tr",{children:n.jsx(Ca,{colSpan:e.length,children:$})}):null]},M)})]},c.id))]})}),n.jsx(xt,{$position:"left",$visible:j.left}),n.jsx(xt,{$position:"right",$visible:j.right})]})}const _a=h.div`
  position: relative;
  min-width: 0;
  margin-inline: calc(-1 * var(--bleed-inline));
`,Ma=h.div`
  display: flex;
  padding-inline: var(--bleed-inline);
  overflow-x: auto;
  min-width: 0;
  ${ye}
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }
`,Ea=h.table`
  width: 100%;
  border-collapse: collapse;
  font-size: var(--font-size-compact);
`,Ra=h.caption`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,Sa=h.th`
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
`,Ia=h.th`
  text-align: start;
  background: var(--color-surface-raised);
  color: var(--color-text-muted);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  padding: var(--inset-table-section);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ta=h.tr`
  &:not(:last-child) > td,
  &:not(:last-child) > th {
    border-bottom: ${({$hasDetail:e})=>e?"none":"1px solid var(--color-border-subtle)"};
  }
`,La=h.td`
  text-align: ${({$align:e})=>e};
  font-weight: inherit;
  color: var(--color-text-primary);
  padding: var(--inset-table-cell);
  font-variant-numeric: tabular-nums;
  vertical-align: baseline;
`,Ca=h.td`
  padding: var(--inset-table-detail);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Aa=h.td`
  color: var(--color-text-faint);
  font-style: italic;
  padding: var(--inset-table-empty);
`;function Da(e){const t=e.reason;switch(t){case"beyond-horizon":return e.resolvesByWaiting?"NOT YET COMPUTED":"CANNOT MODEL";case"under-physics":case"model-inapplicable":case"contested":case"insufficient-history":return"CANNOT MODEL";case"frame-unavailable":return"FRAME UNAVAILABLE";case"input-absent":return null;default:return t}}function Xl({declined:e,layout:t="inline"}){return n.jsx(Z,{text:e.note,focusable:!0,children:n.jsx(at,{role:"status",layout:t,children:Da(e)??"NO DATA"})})}function Vl({label:e,children:t,"aria-label":r,className:o,variant:a="popover",panelHeight:i="cap",chevron:s=!0,asButton:l=!1,buttonSize:u="md",defaultOpen:m=!1,open:p,onOpenChange:b}){const[j,f]=d.useState(m),c=p??j,g=R=>{f(R),b?.(R)},M=d.useId(),$=d.useRef(null),[w,y]=d.useState(null),x=rn(w),_=a==="inline"&&s,v=typeof e=="function"?e(c):e,I={ref:$,type:"button","aria-expanded":c,"aria-controls":M,"aria-label":r,onClick:()=>g(!c)},k=n.jsxs(n.Fragment,{children:[v,_&&n.jsx(Fa,{$open:c,children:n.jsx(er,{size:"var(--icon-size-control)"})})]});return n.jsxs(Na,{className:o,$variant:a,onKeyDown:R=>{R.key==="Escape"&&c&&(g(!1),$.current?.focus())},children:[l?n.jsx(za,{...I,variant:"ghost",size:u,$inline:a==="inline",children:k}):n.jsx(Pa,{...I,$variant:a,$align:a==="inline"&&!s?"end":"between",children:k}),c&&n.jsx(Oa,{ref:y,id:M,role:"group",tabIndex:x,$variant:a,$panelHeight:i,children:t})]})}const Na=h.div`
  position: relative;
  display: ${({$variant:e})=>e==="inline"?"flex":"inline-flex"};
  flex-direction: column;
  width: ${({$variant:e})=>e==="inline"?"100%":"auto"};
`,Pa=h.button`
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
`,za=h(ie)`
  ${({$inline:e})=>e&&J`
      align-self: flex-end;
    `}
`,Fa=h.span`
  display: inline-flex;
  flex-shrink: 0;
  @media (prefers-reduced-motion: no-preference) {
    transition: transform var(--duration-base) var(--ease-standard);
  }
  transform: rotate(${({$open:e})=>e?90:0}deg);
`,Oa=h.div`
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
`;function ql({space:e,...t}){return n.jsx(Ha,{$space:e,...t})}const Ha=h.hr`
  border: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  width: 100%;
  margin: ${({$space:e})=>e?`${se[e]} 0`:"0"};
`,Ga=160,Ba=24,Wa="...";function Jl({children:e,limit:t=Ga,subject:r,className:o}){const[a,i]=d.useState(!1),s=d.useId(),l=Ua(e,t);if(l===void 0)return n.jsx(n.Fragment,{children:e});const u=a?"Show less":"Show more";return n.jsxs(Ya,{className:o,children:[n.jsx("span",{id:s,children:a?e:`${l}${Wa}`})," ",n.jsx(Ka,{type:"button","data-expandable-toggle":"","aria-controls":s,"aria-expanded":a,"aria-label":r===void 0?void 0:`${u} of ${r}`,onClick:()=>i(m=>!m),children:u})]})}function Ua(e,t){if(e.length<=t+Ba)return;const r=e.lastIndexOf(" ",t);return r<=0?e.slice(0,t):e.slice(0,r)}const Ya=h.span`
  /* Long prose may carry a word wider than its column, and a broken word beats a sideways scroll. */
  overflow-wrap: break-word;
`,Ka=h(tr)`
  /* Sits on the text's baseline as the paragraph's last word, so the cut and its undo read as one. */
  white-space: nowrap;
`;function Zl(e,t){const r=t.map(i=>i==null?null:br(e,i.index)),o=r.length>0&&r.every(i=>i?.currency==="exact"),a=r.reduce((i,s)=>s?.currency!=="held"||s.asOfUt===null?i:i===null?s.asOfUt:Math.min(i,s.asOfUt),null);return i=>{const s=o?wr(i):i;return a===null?s:{state:"held",value:s,asOfUt:Me("ut",a),grade:"held",reckoning:{status:"none"}}}}function Xa({anchor:e,style:t,children:r,...o}){const a=d.useContext(nr),[i,s]=d.useState(null),l=a??i,[u,m]=d.useState(null),[p,b]=d.useState(null),j=d.useRef(e);j.current=e;const f=d.useCallback(()=>{if(!u)return;const c=j.current,g=typeof c=="function"?c():c;if(!g)return;const M=u.getBoundingClientRect(),$=Xr(g,{w:M.width,h:M.height},{w:window.innerWidth,h:window.innerHeight});b(w=>w&&w.left===$.left&&w.top===$.top?w:$)},[u]);return d.useLayoutEffect(()=>{f();const c=j.current,g=typeof c=="function"?c():c,$=(g?document.elementFromPoint?.(g.x,g.y):null)?.closest(`[${rr}]`)??null;s(w=>w===$?w:$)}),d.useLayoutEffect(()=>{if(!u)return;const c=typeof ResizeObserver>"u"?null:new ResizeObserver(f);return c?.observe(u),window.addEventListener("resize",f),window.addEventListener("scroll",f,!0),()=>{c?.disconnect(),window.removeEventListener("resize",f),window.removeEventListener("scroll",f,!0)}},[u,f]),typeof document>"u"?null:Dr.createPortal(n.jsx(Va,{ref:m,style:{...t,left:p?.left??0,top:p?.top??0,visibility:p===null?"hidden":t?.visibility},...o,children:r}),l??document.body)}const Va=h.div`
  position: fixed;
  z-index: var(--z-dropdown);
`,qa=Hn`
  from { transform: translateX(0); }
  to { transform: translateX(var(--flow-stride)); }
`,Ja=h.g`
  @media (prefers-reduced-motion: no-preference) {
    animation: ${qa} 0.6s linear infinite;
  }
`;function Ql({stride:e,children:t}){return n.jsx(Ja,{style:{"--flow-stride":`${e}px`},children:t})}function te({gap:e,inset:t=!1,wrap:r=!1,children:o,...a}){return n.jsx(Za,{$gap:e,$inset:t,$wrap:r,...a,children:o})}const Za=h.span`
  display: inline-flex;
  gap: ${({$gap:e})=>e?se[e]:"var(--gap-related)"};
  flex-shrink: ${({$wrap:e})=>e?1:0};
  ${({$wrap:e})=>e&&"flex-wrap: wrap; min-width: 0;"}
  ${({$inset:e})=>e&&"margin-left: var(--gap-inline-cluster);"}
`;function ec({groups:e,label:t,labelHidden:r=!1,placeholder:o="Filter...",maxHeight:a="14rem",maxLines:i=4,emptyLabel:s="Nothing matches the filter",segment:l="filters"}){const u=ar({segment:l,label:t,placeholder:o}),m=e.flatMap(p=>{const b=p.items.filter(j=>u.matches(`${p.label} ${j.label} ${j.tags?.join(" ")??""} ${j.searchText??""}`));return b.length>0?[{...p,items:b}]:[]});return n.jsx(Qa,{"data-label-hidden":r?"":void 0,children:n.jsx(or,{filter:u,children:n.jsx(ir,{framed:!0,maxHeight:a,"aria-label":t,children:n.jsx(eo,{gap:"related-compact",children:m.length===0?n.jsx(at,{children:s}):m.map(p=>n.jsxs(ae,{gap:"related-dense",children:[n.jsx(re,{size:"xs",level:"muted",children:p.label}),n.jsx(to,{items:p.items,maxLines:i,unbounded:u.active})]},p.id))})})})})}const Qa=h.div`
  &[data-label-hidden] label {
    ${sr}
  }
`,eo=h(ae)`
  padding-block: var(--gap-related-compact);
`;function to({items:e,maxLines:t,unbounded:r}){const[o,a]=d.useState(void 0),[i,s]=d.useState(!1),l=d.useRef(null),u=d.useRef(null),m=d.useRef(void 0),p=i||r,b=p||o===void 0?e:e.slice(0,o),j=e.length-b.length,f=e.map(g=>g.id).join("\0"),c=d.useRef(f);return d.useLayoutEffect(()=>{if(c.current!==f&&(c.current=f,o!==void 0)){a(void 0);return}const g=u.current;if(p||!g||!l.current?.clientWidth)return;const M=Array.from(g.children),$=[...new Set(M.map(w=>w.offsetTop))].sort((w,y)=>w-y);if(!($.length<=t))if(o===void 0){const w=$[t-1]??0,y=M.filter(x=>x.offsetTop<=w).length;a(Math.max(1,y-1))}else a(Math.max(0,o-1))}),d.useLayoutEffect(()=>{const g=l.current;if(p||!g||typeof ResizeObserver>"u")return;let M=g.clientWidth;const $=new ResizeObserver(()=>{g.clientWidth===0||g.clientWidth===M||(M=g.clientWidth,a(void 0))});return $.observe(g),()=>$.disconnect()},[p]),d.useLayoutEffect(()=>{if(!i||m.current===void 0)return;const g=u.current?.children[m.current];m.current=void 0,g instanceof HTMLElement&&g.focus()},[i]),n.jsx("div",{ref:l,children:n.jsx(te,{gap:"related-dense",wrap:!0,children:n.jsxs("span",{ref:u,style:{display:"contents"},children:[b.map(g=>n.jsx(ie,{variant:"ghost",onClick:g.onSelect,children:g.tags&&g.tags.length>0?n.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"var(--gap-glyph)"},children:[g.label,g.tags.map(M=>n.jsx(an,{label:M},M))]}):g.label},g.id)),j>0?n.jsx(ie,{variant:"ghost",onClick:()=>{m.current=b.length,s(!0)},children:`Show ${j} more`}):null]})})})}const no=h.div`
  display: flex;
  flex-direction: column;
  gap: ${({$gap:e})=>se[e]};

  &:has(> [data-headed-group-heading]:only-child) {
    display: none;
  }
`;function tc({heading:e,children:t,gap:r="related-compact"}){return n.jsxs(no,{$gap:r,children:[e?n.jsx("div",{"data-headed-group-heading":"",children:e}):null,t]})}function nc({action:e,below:t,resting:r,children:o,...a}){const i=e!=null&&e!==!1;return n.jsxs(ao,{...a,children:[n.jsxs(ro,{children:[r===void 0?null:n.jsx(Qe,{"data-gives-way":i||void 0,children:r}),i?n.jsx(et,{children:e}):null,t==null||t===!1?null:n.jsx(tt,{children:t})]}),o]})}const ro=h.div`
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
`,Qe=h.div`
  grid-area: 1 / 1;
  pointer-events: none;
  font-size: var(--font-size-compact);
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    display: none;
  }
`,et=h.div`
  grid-area: 1 / 1;
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,tt=h.div`
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  opacity: 0;
  transition: opacity var(--duration-instant);
  @media (hover: none) {
    opacity: 1;
  }
`,ao=h.div`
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
`;function rc(e){return n.jsx(oo,{...e})}const oo=h.span`
  display: none;
  @media (hover: none) {
    display: inline;
  }
`,It=12,io=8,so=120;function ac({trigger:e,"aria-label":t,children:r}){const[o,a]=d.useState(!1),i=d.useRef(null),s=d.useRef(null),l=d.useRef(null),u=d.useId(),m=d.useCallback(()=>{s.current!==null&&(clearTimeout(s.current),s.current=null)},[]),p=()=>{m(),a(!0)},b=()=>{m(),s.current=setTimeout(()=>a(!1),so)},j=d.useCallback(()=>{m(),a(!1)},[m]);d.useEffect(()=>m,[m]),d.useEffect(()=>{if(!o)return;const c=g=>{g.key==="Escape"&&(g.stopPropagation(),j())};return document.addEventListener("keydown",c,!0),()=>document.removeEventListener("keydown",c,!0)},[o,j]);const f=()=>{const c=i.current?.getBoundingClientRect();if(!c)return null;const g=l.current?.offsetHeight??0,M=c.top-g-2*It;return{x:c.left,y:M+It>=io?M:c.bottom}};return n.jsxs(n.Fragment,{children:[n.jsx(lo,{ref:i,type:"button","aria-label":t,"aria-describedby":o?u:void 0,onPointerEnter:p,onPointerLeave:b,onFocus:p,onBlur:j,children:e}),o&&n.jsx(Xa,{anchor:f,onPointerEnter:m,onPointerLeave:b,children:n.jsx(co,{ref:l,id:u,role:"tooltip",children:r})})]})}const lo=h.button`
  display: inline-flex;
  align-items: center;
  padding: 0;
  border: none;
  background: none;
  color: inherit;
  font: inherit;
  cursor: default;

  ${ce}
`,co=h.div`
  padding: var(--inset-popover);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  max-width: min(22rem, calc(100vw - 2 * var(--inset-popover)));
  overflow-wrap: anywhere;
`,uo=4,fo=80,Tt=60,ho=30,nt=24,po=32,Lt=56,Ct=nt;function Be(e,t,r){const{min:o,max:a,step:i}=t,s=e+r*i,l=Math.min(a,Math.max(o,s));if(!Number.isFinite(o))return l;const u=o+Math.round((l-o)/i)*i;return Math.min(a,Math.max(o,u))}function mo(e){if(e.command)return n.jsx(vo,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(vn,{...o,onChange:o.onChange})}function vo(e){const{command:t,unavailable:r,...o}=e,a=_e({command:t,unavailable:r}),[i,s]=d.useState(null);return n.jsx(vn,{...o,value:i??o.value,disabled:a.inert,onChange:s,onCommit:l=>{s(null),a.send(l)},input:a,status:n.jsx(le,{visuallyHidden:!0,children:a.announce})})}function vn(e){const{value:t,min:r,max:o,step:a,orientation:i="horizontal",onChange:s,onCommit:l,input:u,status:m,format:p,"aria-label":b,label:j=b,disabled:f=!1,width:c,height:g}=e,M=i==="vertical",$=Math.max(nt,c??(M?Ct:Lt)),w=Math.max(nt,g??(M?Lt:Ct)),y=e.mode==="rate",x=r??Number.NEGATIVE_INFINITY,_=o??Number.POSITIVE_INFINITY,v={min:x,max:_,step:a},I=d.useRef(null),k=d.useRef(t);k.current=t;const R=d.useRef(s);R.current=s;const A=(e.mode==="rate"?e.stepsPerSecond:void 0)??ho,[T,B]=d.useState(0),C=p?p(t):String(Math.round(t)),E=_>x&&Number.isFinite(_-x)?(t-x)/(_-x):.5,D=d.useRef(null),O=L=>{f||L!==t&&(D.current=L,s(L))},z=L=>{if(!l){O(L);return}f||L===t||l(L)};d.useEffect(()=>{if(!y||T===0||f)return;const L=setInterval(()=>{const G=Math.max(x,Math.min(_,k.current+T*A*a*(Tt/1e3)));G!==k.current&&(D.current=G,R.current(G))},Tt);return()=>clearInterval(L)},[y,T,f,a,A,x,_]);const Y=L=>{if(f)return;let G=null;switch(L.key){case"ArrowRight":case"ArrowUp":G=Be(t,v,1);break;case"ArrowLeft":case"ArrowDown":G=Be(t,v,-1);break;case"Home":if(!Number.isFinite(x))return;G=x;break;case"End":if(!Number.isFinite(_))return;G=_;break;default:return}L.preventDefault(),z(G)},H=L=>i==="vertical"?L.clientY:L.clientX,V=L=>{f||(I.current={start:H(L),startValue:t},L.currentTarget.setPointerCapture(L.pointerId))},W=L=>{if(f||!I.current)return;const G=i==="vertical"?I.current.start-H(L):H(L)-I.current.start;if(y){const ne=G/fo;B(Math.max(-1,Math.min(1,ne)));return}const Re=G/uo;O(Be(I.current.startValue,v,Re))},U=L=>{if(!I.current)return;I.current=null,B(0);const G=D.current;D.current=null,l&&G!==null&&l(G),L.currentTarget.hasPointerCapture(L.pointerId)&&L.currentTarget.releasePointerCapture(L.pointerId)},q=n.jsxs(bo,{...u?.edge,role:"slider","aria-label":b,"aria-orientation":i,"aria-valuenow":Number.isFinite(t)?t:void 0,"aria-valuemin":r,"aria-valuemax":o,"aria-valuetext":C,"aria-disabled":f||void 0,tabIndex:f?-1:0,$orientation:i,$disabled:f,$width:$,$height:w,$compact:(M?$:w)<po,onKeyDown:Y,onPointerDown:V,onPointerMove:W,onPointerUp:U,onPointerCancel:U,children:[n.jsx(wo,{$orientation:i,style:i==="vertical"?{transform:`translateY(${(.5-E)*100}%)`}:{transform:`translateX(${(.5-E)*100}%)`},"aria-hidden":"true"}),n.jsx(yo,{$orientation:i,"aria-hidden":"true"}),n.jsx(jo,{"aria-hidden":"true",children:u?.word??C})]});return n.jsxs(go,{children:[j!==!1&&n.jsx(xo,{"aria-hidden":"true",children:j}),u?n.jsx(Z,{text:u.tip,children:q}):q,m]})}const go=h.div`
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--gap-related-packed);
`,xo=h.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  white-space: nowrap;
`,bo=h.div`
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
`,wo=h.div`
  position: absolute;
  inset: 0;
  background-image: repeating-linear-gradient(
    ${e=>e.$orientation==="vertical"?"0deg":"90deg"},
    var(--color-border-subtle) 0 1px,
    transparent 1px ${e=>e.$orientation==="vertical"?"8px":"10px"}
  );
  opacity: 0.6;
  pointer-events: none;
`,yo=h.div`
  position: absolute;
  background: var(--color-accent-fg);
  pointer-events: none;
  ${e=>e.$orientation==="vertical"?"left: 0; right: 0; height: 2px; top: 50%;":"top: 0; bottom: 0; width: 2px; left: 50%;"}
`,jo=h.span`
  /* Last DOM sibling, so it paints over the absolute tape and caret without a z-index. */
  position: relative;
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
  background: var(--color-surface-raised);
  padding: var(--inset-jog-wheel-label);
  pointer-events: none;
`;function oc({lock:e}){const t=yr(e)?ko(e):e,r=t.hint===void 0?t.reason:`${t.reason}. ${t.hint}`;return n.jsx(Z,{text:r,focusable:!0,children:n.jsxs(_o,{role:"status","aria-label":r,children:[n.jsx(lr,{size:"1.2em"}),n.jsx(Mo,{children:$o(t)})]})})}function ko(e){const t=[{capability:{kind:"topic",id:""},missing:e.locked}];return{...Nr(t,_r),locks:t}}function $o(e){const t=[...new Set(e.locks.flatMap(r=>r.missing.map(o=>o.name)))];return t.length>0?t.join(", "):e.reason}const _o=h.span`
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
`,Mo=h.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Eo=h.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--gap-related-comfortable) var(--gap-section);
  font-size: var(--font-size-2xs);
  color: var(--color-text-primary);
`,Ro=h.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related-comfortable);
`,So=h.span`
  display: inline-block;
  flex: none;
  ${({$shape:e,$background:t})=>e==="line"?`width: 24px; height: 0; border-top: 2px solid ${t}; opacity: 0.6;`:e==="ramp"?`width: 72px; height: 8px; border-radius: var(--radius-regular); background: ${t};`:`width: 14px; height: 9px; background: ${t};`}
`,ic=.35;function sc({label:e,shape:t,background:r,swatchLabel:o}){return n.jsxs(Ro,{children:[n.jsx(So,{$shape:t,$background:r,...o===void 0?{"aria-hidden":!0}:{role:"img","aria-label":o}}),n.jsx("span",{"aria-hidden":o===void 0?void 0:!0,children:e})]})}function lc({children:e}){return n.jsx(Eo,{"data-map-legend":!0,children:e})}const At=1.4,Dt=1.7,Io="var(--icon-size-standalone)",To=1.8,Le="M12 6a6 6 0 1 0 0 12a6 6 0 1 0 0-12",Nt="M12 7a5 5 0 1 0 0 10a5 5 0 1 0 0-10",Pt="M7.76 7.76L4.2 4.2M16.24 7.76L19.8 4.2M16.24 16.24L19.8 19.8M7.76 16.24L4.2 19.8",zt="M7 4.5V19.5M17 4.5V19.5",fe=(e,t)=>`M${e-2.5} ${t-2.5}l5 5M${e+2.5} ${t-2.5}l-5 5`,gn={prograde:{colour:"prograde",paths:[Le,"M12 6V2.5M6 12H2.5M18 12H21.5"],dot:[12,12]},retrograde:{colour:"prograde",paths:[Le,fe(12,12),"M7.76 7.76L5.3 5.3M16.24 7.76L18.7 5.3M12 18V21.5"]},normal:{colour:"normal",paths:["M12 4.5L19 17H5Z"],dot:[12,13]},antiNormal:{colour:"normal",paths:["M12 19.5L5 7H19Z",fe(12,11)]},radialOut:{colour:"radial",paths:[Nt,"M10 4.5L12 2.5L14 4.5M19.5 10L21.5 12L19.5 14M10 19.5L12 21.5L14 19.5M4.5 10L2.5 12L4.5 14"],dot:[12,12]},radialIn:{colour:"radial",paths:[Nt,"M10 2.5L12 4.5L14 2.5M21.5 10L19.5 12L21.5 14M10 21.5L12 19.5L14 21.5M2.5 10L4.5 12L2.5 14",fe(12,12)]},maneuver:{colour:"maneuver",paths:["M12 5L19 12L12 19L5 12Z","M12 5V2"],dot:[12,12]},target:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5"],dot:[12,12]},antiTarget:{colour:"target",paths:["M6 6H18V18H6Z","M6 6L3.5 3.5M18 6L20.5 3.5M18 18L20.5 20.5M6 18L3.5 20.5",fe(12,12)]},relativePlus:{colour:"target",paths:[Le,Pt],dot:[12,12]},relativeMinus:{colour:"target",paths:[Le,Pt,fe(12,12)]},parallelPlus:{colour:"target",paths:[zt],dot:[12,12]},parallelMinus:{colour:"target",paths:[zt,fe(12,12)]}},cc=Object.keys(gn);function Ft({shape:e,colour:t,strokeWidth:r,dotRadius:o}){return n.jsxs("g",{fill:"none",stroke:t,strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",children:[e.paths.map(a=>n.jsx("path",{d:a},a)),e.dot&&n.jsx("circle",{cx:e.dot[0],cy:e.dot[1],r:o,fill:t,stroke:"none"})]})}function Q(e,t){const r=gn[e],o=`var(--color-marker-${r.colour})`,a=d.forwardRef(({size:i=Io,strokeWidth:s=To,label:l,style:u,...m},p)=>{const b={ref:p,xmlns:"http://www.w3.org/2000/svg",...typeof i=="number"?{width:i,height:i,style:u}:{style:{width:i,height:i,...u}},viewBox:"0 0 24 24","data-marker":e},j=n.jsxs(n.Fragment,{children:[n.jsx(Ft,{shape:r,colour:"currentColor",strokeWidth:s+At,dotRadius:Dt+At/2}),n.jsx(Ft,{shape:r,colour:o,strokeWidth:s,dotRadius:Dt})]});return l?n.jsx("svg",{...b,role:"img","aria-label":l,...m,children:j}):n.jsx("svg",{...b,"aria-hidden":"true",...m,children:j})});return a.displayName=t,a}const xn=Q("prograde","ProgradeIcon"),Lo=Q("retrograde","RetrogradeIcon"),bn=Q("normal","NormalIcon"),Co=Q("antiNormal","AntiNormalIcon"),Ao=Q("radialOut","RadialOutIcon"),wn=Q("radialIn","RadialInIcon"),Do=Q("maneuver","ManeuverIcon"),No=Q("target","TargetIcon"),Po=Q("antiTarget","AntiTargetIcon"),zo=Q("relativePlus","RelativePlusIcon"),Fo=Q("relativeMinus","RelativeMinusIcon"),Oo=Q("parallelPlus","ParallelPlusIcon"),Ho=Q("parallelMinus","ParallelMinusIcon"),dc=xn,uc=wn,fc=bn,hc={prograde:xn,retrograde:Lo,normal:bn,antiNormal:Co,radialOut:Ao,radialIn:wn,maneuver:Do,target:No,antiTarget:Po,relativePlus:zo,relativeMinus:Fo,parallelPlus:Oo,parallelMinus:Ho};function Go(e,t){const r=o=>{let a=o;return t.map((i,s)=>{const l=s===t.length-1?a/i:Math.trunc(a/i);return a-=l*i,l})};return e.map((o,a)=>{const i=s=>r(s)[a];return{key:o,name:o,suffix:()=>o,width:a===0?4:2,pad:a===0?1:2,min:0,fraction:a===e.length-1,read:i,write:(s,l)=>(s??0)+(l-i(s??0))*t[a]}})}const Bo=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function Wo(){const{epochMs:e}=Ee();return e===void 0?Uo():Yo(e)}function Uo(){const e=Ee(),t=a=>Math.max(0,a)%e.year,r=a=>t(a)%e.day,o=(a,i,s,l,u,m,p,b)=>({key:a,name:i,suffix:()=>s,width:l,pad:u,min:m,fraction:!1,read:b,write:(j,f)=>{const c=Math.floor(Math.max(0,j??0));return c+(f-b(c))*p}});return[o("year","YEAR","Y",4,1,1,e.year,a=>Math.floor(Math.max(0,a)/e.year)+1),o("day","DAY","D",String(Math.ceil(e.year/e.day)).length,1,1,e.day,a=>Math.floor(t(a)/e.day)+1),o("hour","HR","h",2,2,0,e.hour,a=>Math.floor(r(a)/e.hour)),o("minute","MIN","min",2,2,0,e.minute,a=>Math.floor(r(a)%e.hour/e.minute)),o("second","SEC","s",2,2,0,1,a=>Math.floor(r(a)%e.minute))]}function Yo(e){const t=a=>new Date(e+Math.max(0,a)*1e3),r=a=>[a.getUTCDate(),a.getUTCMonth(),a.getUTCFullYear(),a.getUTCHours(),a.getUTCMinutes(),a.getUTCSeconds()],o=(a,i,s,l,u,m,p,b,j)=>({key:a,name:i,suffix:s,word:j,width:l,pad:u,min:m,fraction:!1,read:f=>r(t(f))[p]+b,write:(f,c)=>{const g=r(t(f??0));g[p]=c-b;const M=new Date(0);return M.setUTCFullYear(g[2],g[1],g[0]),M.setUTCHours(g[3],g[4],g[5],0),Math.round((M.getTime()-e)/1e3)}});return[o("day","DAY",()=>"d",2,2,1,0,0),o("month","MONTH",a=>a===null?"mon":"",2,2,1,1,1,a=>Bo[t(a).getUTCMonth()]),o("year","YEAR",()=>"y",4,1,1,2,0),o("hour","HR",()=>"h",2,2,0,3,0),o("minute","MIN",()=>"min",2,2,0,4,0),o("second","SEC",()=>"s",2,2,0,5,0)]}function Ko(e){return e.replace(/\D/g,"").length}function yn(e,t){const r=Math.round(t*1e6)/1e6,[o,a]=String(r).split("."),i=o.padStart(e.pad,"0");return a===void 0?i:`${i}.${a}`}function Xo(e){return e.trim()!==""&&Number.isFinite(Number(e))}function Ot(e,t){return e.word?.(t)??yn(e,e.read(t))}const Vo=new Set([" ",":","."]);function jn({label:e,parts:t,value:r,onChange:o,disabled:a,describedBy:i,labelParts:s=!1,labelledBy:l,edge:u,onBlur:m}){const p=d.useId(),b=d.useRef({}),j=d.useRef(null),f=d.useRef(null),[c,g]=d.useState(null);d.useLayoutEffect(()=>{if(j.current===null)return;const v=b.current[j.current];j.current=null,v&&document.activeElement===v&&v.select()});const M=(v,I,k)=>{const R=Number(I),A=v.fraction?R:Math.round(R);return Math.max(0,v.write(k,Math.max(v.min,A)))},$=v=>c===null||c.key!==v.key?null:Object.is(c.against,r)?c:null,w=v=>{v!==void 0&&(j.current=v,b.current[v]?.focus())},y=(v,I,k)=>{const R=t[v],A=$(R)?.from??r;if(!Xo(I)){const C=I.trim()===""&&A!==null&&A!==r;g({key:R.key,text:I,from:A,against:C?A:r}),C&&o(A);return}const T=M(R,I,A),B=!I.includes(".")&&Ko(I)>=R.width;g(B?null:{key:R.key,text:I,from:A,against:T}),o(T),B&&document.activeElement===k&&w(t[v+1]?.key??R.key)},x=(v,I)=>{const k=t[I],{key:R}=v,A=f.current===k.key;if(f.current=null,(v.ctrlKey||v.metaKey)&&!v.altKey&&R.toLowerCase()==="a"){f.current=k.key;return}if(R==="ArrowUp"||R==="ArrowDown"){if(v.preventDefault(),r===null)return;g(null),j.current=k.key;const B=R==="ArrowUp"?1:-1;o(Math.max(0,k.write(r,k.read(r)+B)));return}if(R==="ArrowLeft"||R==="ArrowRight"){v.preventDefault(),w(t[I+(R==="ArrowLeft"?-1:1)]?.key);return}const T=A?null:$(k);if(R==="Backspace"){if(v.preventDefault(),T===null&&r!==null){g({key:k.key,text:"",from:r,against:r});return}if(T!==null&&T.text!==""){y(I,T.text.slice(0,-1),v.currentTarget);return}w(t[I-1]?.key);return}if(!(R.length!==1||v.ctrlKey||v.metaKey||v.altKey)){if(v.preventDefault(),/\d/.test(R)){y(I,`${T?.text??""}${R}`,v.currentTarget);return}if(R==="."&&k.fraction){const B=T?.text??(r===null?"":yn(k,k.read(r)));B.includes(".")||y(I,`${B}.`,v.currentTarget);return}Vo.has(R)&&w(t[I+1]?.key)}},_=r===null?"no value":t.map(v=>`${Ot(v,r)} ${v.suffix(r)}`.trim()).join(" ");return n.jsx(qo,{...u,role:l?"group":void 0,"aria-labelledby":l,"data-disabled":a?"":void 0,onBlur:m,children:t.map((v,I)=>{const k=$(v),R=k!==null?k.text:r===null?"":Ot(v,r),A=`${p}-${v.key}`;return n.jsxs(Jo,{children:[s?n.jsx(oe,{as:"label",htmlFor:A,children:v.name}):null,n.jsx(Zo,{...u,ref:T=>{b.current[v.key]=T},id:A,type:v.word?"text":"number",role:v.word?"spinbutton":void 0,inputMode:v.fraction?"decimal":"numeric","aria-label":`${e} ${v.name}`,"aria-describedby":r===null?i:void 0,"aria-valuenow":r===null?void 0:v.read(r),"aria-valuetext":_,min:v.word?void 0:v.min,step:v.word?void 0:v.fraction?"any":1,disabled:a,placeholder:r===null?de:void 0,style:{width:`${Math.max(v.pad,R.length,1)}ch`},value:R.endsWith(".")?R.slice(0,-1):R,onFocus:T=>T.currentTarget.select(),onMouseUp:T=>T.preventDefault(),onBlur:()=>{f.current=null,g(null)},onKeyDown:T=>x(T,I),onChange:T=>y(I,v.word?T.target.value.replace(/\D/g,""):T.target.value,T.currentTarget)}),v.suffix(r)===""?null:n.jsx(Qo,{"aria-hidden":"true",children:v.suffix(r)})]},v.key)})})}const qo=h.div`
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
`,Jo=h.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-unit-suffix);
`,Zo=h.input`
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
`,Qo=h.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-faint);
`;function ei(e){const{year:t,day:r,hour:o,minute:a}=Ee(),i=Number.isFinite(e)?Math.max(0,e):0,s=Math.floor(i/t)+1,l=i%t,u=Math.floor(l/r)+1,m=l%r;return{year:s,day:u,hour:Math.floor(m/o),minute:Math.floor(m%o/a),second:Math.floor(m%a)}}function pc(e){const{year:t,day:r,hour:o,minute:a}=Ee();return(e.year-1)*t+(e.day-1)*r+e.hour*o+e.minute*a+e.second}function Ce(e){return Mr(Me("s",e))}function ti(e){return e.command?n.jsx(ni,{...e,command:e.command}):n.jsx(kn,{value:e.value,label:e.label,steps:e.steps,onChange:e.onChange,disabled:e.disabled})}function ni({command:e,unavailable:t,...r}){const o=_e({command:e,unavailable:t});return n.jsx(kn,{value:r.value,label:r.label,steps:r.steps,onChange:o.send,disabled:o.inert,input:o})}const ri=h.span`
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
`,ai=h.div`
  position: relative;
`;function kn({value:e,onChange:t,label:r,disabled:o,steps:a,input:i}){const l=`${d.useId()}-absent`,u=e!==null&&Number.isFinite(e)?e:null,m=Ee(),{"data-command-phase":p,...b}=i?.edge??{"data-command-phase":""},j=a??[m.minute,10*m.minute,m.hour,m.day],[f,c]=d.useState(null),g=i&&f!==null?f:u,M=()=>{f!==null&&(c(null),f!==u&&t(f))},$=y=>{g!==null&&(c(null),t(g+y))},w=n.jsxs(ae,{gap:"related-dense",role:"group","aria-label":r,onBlur:y=>{i&&!y.currentTarget.contains(y.relatedTarget)&&M()},onKeyDown:y=>{i&&(y.key==="Enter"&&M(),y.key==="Escape"&&c(null))},children:[n.jsx(jn,{label:r,parts:Wo(),value:g,disabled:o,describedBy:l,labelParts:!0,edge:b,onChange:y=>i?c(y):t(y)}),g===null&&n.jsx(re,{id:l,level:"muted",size:"sm",children:`${de} no ${r.toLowerCase()} to show. Type one to state it.`}),j.length===0?null:n.jsxs(cr,{gap:"related-packed",wrap:!0,justify:"start",children:[n.jsx(re,{level:"faint",size:"sm",children:"NUDGE"}),j.map(y=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||g===null,"aria-label":`${r} earlier by ${Ce(y)}`,onMouseDown:x=>x.preventDefault(),onClick:()=>$(-y),children:`-${Ce(y)}`},`minus-${y}`)),j.map(y=>n.jsx(ie,{variant:"ghost",size:"sm",disabled:o||g===null,"aria-label":`${r} later by ${Ce(y)}`,onMouseDown:x=>x.preventDefault(),onClick:()=>$(y),children:`+${Ce(y)}`},`plus-${y}`))]})]});return i?n.jsx(Z,{text:i.tip,children:n.jsxs(ai,{children:[w,n.jsx(ri,{"aria-hidden":"true",children:i.word}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}):w}const oi=h.span`
  margin-left: 0.6em;
  color: var(--color-text-muted);
`;function ii(e){return e.write===void 0?n.jsx(si,{observed:e.observed,modelled:e.modelled}):n.jsx(li,{...e})}function si({observed:e,modelled:t}){return st(t==null?void 0:lt(e,t,dr()))?n.jsx($n,{children:n.jsx(X,{value:t})}):null}function li({observed:e,modelled:t,write:r}){return st(t==null?void 0:lt(e,t,ur(r)))?n.jsx($n,{children:r(t)}):null}function $n({children:e}){return n.jsx(oi,{"data-modelled-alongside":"",children:n.jsx(pe,{"data-held":"",kind:"modelled",caption:dt,children:e})})}function mc({value:e}){return n.jsxs(n.Fragment,{children:[n.jsx(X,{value:e}),n.jsx(ii,{observed:e.value,modelled:Er(e)})]})}const ci={pending:"○",active:"◐",reached:"●",failed:"✕"},di={pending:"var(--color-text-muted)",active:"var(--color-go-text)",reached:"var(--color-go-text)",failed:"var(--color-nogo-text)"},ui={fontSize:"var(--font-size-xs)"};function fi(e,t){return t&&(e==="pending"||e==="active")?"expected to fail":e}function hi({state:e,expectedToFail:t}){const r=t&&(e==="pending"||e==="active");return n.jsx("span",{style:{...ui,color:r?"var(--color-nogo-mark)":di[e]},"aria-hidden":"true",children:r?"●":ci[e]})}function vc({state:e,expectedToFail:t,title:r,optional:o,depth:a,source:i,description:s,held:l,lead:u,trailing:m,as:p="li"}){const b=n.jsx(hi,{state:e,expectedToFail:t});return n.jsxs(p,{style:a?{...Ht,marginLeft:`${a*1.5}ch`}:Ht,children:[u,l===void 0?b:n.jsx(pe,{caption:Rr(l),children:b}),n.jsxs("div",{style:pi,children:[n.jsxs("span",{style:e==="pending"?{...Gt,color:"var(--color-text-muted)"}:Gt,children:[r,o&&n.jsx("span",{style:mi,children:" (optional)"})]}),i!==void 0&&n.jsx("span",{style:vi,children:i}),s&&n.jsx("span",{style:gi,children:s})]}),n.jsx(oe,{children:fi(e,t)}),m]})}const Ht={display:"flex",gap:"var(--gap-related)",alignItems:"baseline"},pi={display:"flex",flexDirection:"column",gap:"var(--gap-line)",minWidth:0,flex:"1 1 auto"},Gt={fontSize:"var(--font-size-value)"},mi={color:"var(--color-text-muted)",fontStyle:"italic"},vi={fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)",letterSpacing:"calc(0.03em * var(--tracking-scale))"},gi={fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"};function gc({panZoom:e,label:t,style:r,onMouseMove:o,children:a}){const{style:i,ref:s,...l}=e.viewportProps;return n.jsxs(xi,{...l,ref:s,onMouseMove:o,"aria-label":t,style:{...i,...r},children:[a,n.jsx(bi,{role:"status",children:e.hint!==null&&n.jsx(wi,{children:e.hint})})]})}const xi=h.div`
  position: relative;
  width: 100%;
  height: 100%;
  user-select: none;
  ${ye}
`,bi=h.div`
  position: absolute;
  bottom: var(--gap-related);
  left: 50%;
  transform: translateX(-50%);
  z-index: var(--z-base);
  max-width: calc(100% - 16px);
  pointer-events: none;
`,wi=h.div`
  padding: var(--inset-control);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  background: var(--color-surface-raised);
  color: var(--color-text-primary);
  font-size: var(--font-size-compact);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;function xc({filled:e,of:t,tone:r="info",label:o}){const a=`${e} of ${t}`;return n.jsx(yi,{role:"img","aria-label":o===void 0?a:`${o}: ${a}`,"data-pips":"",children:Array.from({length:t},(i,s)=>n.jsx(ji,{$colour:fr[r],$filled:s<e},s))})}const yi=h.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  flex: none;
`,ji=h.span`
  width: 1em;
  height: 1em;
  border-radius: var(--radius-circle);
  border: var(--border-width-strong) solid ${({$colour:e})=>e};
  background: ${({$colour:e,$filled:t})=>t?e:"transparent"};
`,ki="predicted",$i=h.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-tiny-content);
  min-width: 0;
`,_i=h.div`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Mi=h.div`
  color: ${({$tone:e})=>it[e]};
  & > [data-held-host] {
    display: inline-flex;
    align-items: baseline;
    max-width: 100%;
  }
`,Ei=h.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
`,Ri=h.span`
  flex: none;
  white-space: pre;
`;function bc({label:e,subject:t,in:r,tone:o="neutral"}){return n.jsxs($i,{children:[n.jsx(_i,{children:e}),n.jsx(Mi,{$tone:o,children:n.jsxs(pe,{kind:"modelled",caption:ki,"data-held-host":"",children:[n.jsx(Ei,{children:t}),n.jsxs(Ri,{children:[" · ",n.jsx(X,{value:r})]})]})})]})}function wc({id:e,label:t,value:r,options:o,onChange:a,hint:i}){const s=o.findIndex(l=>Pr(l.choice,r));return n.jsxs(je,{children:[n.jsx(ke,{htmlFor:e,children:t}),n.jsxs(hr,{id:e,value:s===-1?"":String(s),onChange:l=>{const u=o[Number(l.target.value)];u!==void 0&&a(u.choice)},children:[s===-1&&n.jsx("option",{value:"",disabled:!0}),o.map((l,u)=>n.jsx("option",{value:u,children:l.label},`${l.choice.kind}-${l.choice.bodyIndex??"none"}`))]}),i!==void 0&&n.jsx(Pe,{children:i})]})}const Si=400,Ii=8,Ti=["a[href]","button","input","select","textarea","label","summary","audio","video","[contenteditable]:not([contenteditable='false'])","[role='button']","[role='link']","[role='slider']","[role='switch']","[role='checkbox']","[role='radio']","[role='tab']"].join(",");function Li(e,t){const r=t.closest(Ti);return r!==null&&e.contains(r)}function Bt(e,t,r){const o=document.createRange();for(const a of e.childNodes)if(!(a.nodeType!==Node.TEXT_NODE||!a.textContent?.trim())){o.selectNodeContents(a);for(const i of o.getClientRects?.()??[])if(t>=i.left&&t<=i.right&&r>=i.top&&r<=i.bottom)return!0}return!1}function Ci(e,t){let r,o,a=!1,i=!1;const s=()=>{i&&document.activeElement===e&&e.blur()},l=()=>{s(),i=!1},u=f=>{a=!0,window.getSelection()?.removeAllRanges(),t(f)},m=f=>{r?.();const c=f.target;if(f.button!==0||f.isPrimary===!1||!(c instanceof Element)||!e.contains(c)||Li(e,c))return;o=f.pointerType||"mouse";const g=f.clientX,M=f.clientY,$=o==="mouse"&&!Bt(c,g,M);$&&f.preventDefault(),i=document.activeElement!==e;let w=M,y=!1;const x=window.setTimeout(()=>u(w),Si),_=k=>{if(w=k.clientY,a){window.getSelection()?.removeAllRanges();return}y||Math.hypot(k.clientX-g,w-M)<=Ii||(window.clearTimeout(x),$?u(w):y=!0)},v=()=>{s(),r?.()},I=k=>{a&&k.preventDefault()};window.addEventListener("pointermove",_),window.addEventListener("pointerup",v),window.addEventListener("pointercancel",v),document.addEventListener("selectstart",I),r=()=>{r=void 0,a=!1,o=void 0,window.clearTimeout(x),window.removeEventListener("pointermove",_),window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",v),document.removeEventListener("selectstart",I)}},p=f=>{const c=f.target;c instanceof Element&&e.toggleAttribute("data-over-text",Bt(c,f.clientX,f.clientY))},b=f=>{a&&f.cancelable&&f.preventDefault()},j=f=>{o&&o!=="mouse"&&f.preventDefault()};return e.addEventListener("pointerdown",m),e.addEventListener("pointermove",p),e.addEventListener("touchmove",b,{passive:!1}),e.addEventListener("contextmenu",j),e.addEventListener("click",l),()=>{r?.(),e.removeAttribute("data-over-text"),e.removeEventListener("pointerdown",m),e.removeEventListener("pointermove",p),e.removeEventListener("touchmove",b),e.removeEventListener("contextmenu",j),e.removeEventListener("click",l)}}const yc=d.forwardRef(function({drop:t,lifted:r=!1,offset:o=0,onPickUp:a,gap:i,children:s,...l},u){const m=d.useRef(null);d.useImperativeHandle(u,()=>m.current,[]);const p=d.useRef(a);p.current=a;const b=a!==void 0;return d.useEffect(()=>{if(!(!b||!m.current))return Ci(m.current,j=>p.current?.(j))},[b]),n.jsxs(Ni,{ref:m,"data-drop":t,"data-grabbable":b||void 0,$gap:i,...l,children:[r?n.jsx(Ai,{}):null,n.jsx(Di,{"data-lifted":r||void 0,style:r?{transform:`translateY(${o}px)`}:void 0,children:s})]})}),Ai=Gn`
  * {
    cursor: grabbing !important;
    user-select: none !important;
  }
`,Di=h.div`
  &[data-lifted] {
    position: relative;
    z-index: var(--z-sticky);
    background: var(--color-surface-panel);
    border-radius: var(--radius-regular);
    outline: var(--border-width-hairline) solid var(--color-focus);
    pointer-events: none;
  }
`,Ni=h.div`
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
`,Wt=1.3,Pi=h.div`
  flex: none;
  font-size: var(--font-size-value);
  line-height: ${Wt};
  height: ${({$lines:e})=>e*Wt}em;
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: ${({$lines:e})=>e};
`;function jc({lines:e,children:t,title:r}){return n.jsx(Z,{text:r,children:n.jsx(Pi,{$lines:e,children:t})})}const zi=h.span`
  /* Its own theme colour rather than whatever the nearest element gives it, so no ancestor's default can reach the words. */
  color: var(--color-neutral-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
`;function kc({job:e,transfer:t}){const r=xe(e.fromPartIds,t.titleOf),o=xe(e.toPartIds,t.titleOf),a=`${r} → ${o}`;return n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsx(zi,{style:Fi,children:a}),t.held&&n.jsx(on,{tone:"info",children:"held"})]}),n.jsxs(te,{wrap:!0,children:[n.jsxs(te,{wrap:!0,children:[n.jsx(Xe,{children:"Moved"}),n.jsxs(re,{size:"sm",children:[n.jsx(X,{value:e.moved,decimals:1}),e.requested!=null?n.jsxs(n.Fragment,{children:[" / ",n.jsx(X,{value:e.requested,decimals:1})]}):" / until full"]})]}),n.jsxs(te,{children:[n.jsx(Xe,{children:"Rate"}),n.jsx(re,{size:"sm",children:n.jsx(X,{value:e.rate??Me("units/s",0),decimals:1})})]})]}),n.jsx(te,{children:n.jsx(ie,{size:"sm",variant:"ghost",command:t.stop.with({all:!1,transferId:e.id},{label:`Stop ${e.resource} transfer, ${a}`}),children:"Stop"})})]})}const Fi={fontSize:"var(--font-size-value)",color:"var(--color-text-primary)",flex:1,minWidth:0},Oi=[{role:null,label:"Off"},{role:"from",label:"From"},{role:"to",label:"To"}];function Hi({tank:e,transfer:t,state:r}){const{pick:o,setRole:a}=r,i=o.from.includes(e.partId)?"from":o.to.includes(e.partId)?"to":null,s=e.flowMode===kt.Out?"out only":e.flowMode===kt.In?"in only":null;return n.jsxs("fieldset",{style:_n,children:[n.jsx("legend",{style:Wi,children:e.title}),n.jsxs(ae,{children:[n.jsxs(te,{children:[n.jsxs(re,{size:"sm",children:[n.jsx(X,{value:e.amount,decimals:1})," /"," ",n.jsx(X,{value:e.capacity,decimals:0})]}),s&&n.jsx(an,{label:s}),e.locked&&n.jsx(on,{tone:"warn",children:"Locked"})]}),n.jsx(hn,{equalWidth:!1,children:Oi.map(({role:l,label:u})=>{const m=l===null?void 0:t.blockReason(e,l,o);return n.jsx(Ve,{size:"sm",pressed:i===l,disabled:m!==void 0,disabledReason:m,onClick:()=>a(e.partId,l),children:u},u)})})]})]})}function $c({transfer:e,state:t,form:r,onStarted:o,onCancel:a}){const[i,s]=d.useState(!0),[l,u]=d.useState(""),m=d.useId(),{pick:p}=t,b=e.tanks(p.resource),j=i?null:Number(l),f=zr(p,j),c=n.jsx(ae,{children:b.map(_=>n.jsx(Hi,{tank:_,transfer:e,state:t},_.partId))}),g=e.running.some(_=>_.resource===p.resource&&_.fromPartIds.some(v=>p.from.includes(v))&&_.toPartIds.some(v=>p.to.includes(v)));d.useEffect(()=>{g&&o?.()},[g,o]);const M=_=>_.length>0?xe(_,e.titleOf):"none",$=`${M(p.from)} → ${M(p.to)}`,w=`Transfer ${p.resource}, ${xe(p.from,e.titleOf)} to ${xe(p.to,e.titleOf)}`,y=n.jsxs(te,{children:[n.jsxs(hn,{equalWidth:!1,"aria-label":"Amount",children:[n.jsx(Ve,{size:"sm",pressed:i,onClick:()=>s(!0),children:"Until full"}),n.jsx(Ve,{size:"sm",pressed:!i,onClick:()=>s(!1),children:"Units"})]}),!i&&n.jsx($e,{"aria-label":"Amount in units",inputMode:"decimal",value:l,onChange:_=>u(_.target.value),style:Ki})]}),x=n.jsx(ie,{id:m,"aria-label":w,size:"sm",variant:"primary",unavailable:f,command:e.start.with(Fr(p,j),{label:w}),children:"Transfer"});return r==="tray"?n.jsxs(te,{wrap:!0,style:Gi,children:[n.jsx(Z,{text:$,announce:!1,children:n.jsx("label",{htmlFor:m,style:Bi,children:$})}),y,n.jsxs(te,{children:[a&&n.jsx(qe,{type:"button","aria-label":"Cancel",onClick:a,children:n.jsx(pr,{size:14})}),x]})]}):n.jsxs(ae,{children:[c,n.jsxs(te,{wrap:!0,style:Yi,children:[n.jsxs("fieldset",{style:_n,children:[n.jsx("legend",{style:Ui,children:"Amount"}),y]}),n.jsxs(te,{children:[a&&n.jsx(ie,{size:"sm",variant:"ghost",onClick:a,children:"Cancel"}),x]})]})]})}const Gi={flexWrap:"wrap",width:"100%",columnGap:"var(--gap-related-compact)"},Bi={flex:"1 1 0",minWidth:0,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},_n={border:0,margin:0,padding:0,minWidth:0},Wi={padding:0,fontSize:"var(--font-size-value)",color:"var(--color-text-primary)"},Ui={padding:0,fontSize:"var(--font-size-caption)",color:"var(--color-text-muted)"},Yi={justifyContent:"space-between",flexWrap:"wrap"},Ki={width:"6em"};function Xi(e){if(e.command)return n.jsx(Vi,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(Mn,{...o})}function Vi({command:e,unavailable:t,children:r,onClick:o,...a}){const i=ot({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip,children:n.jsxs(Mn,{...a,...i.edge,as:"button",interactive:!0,onClick:s=>{i.inert||(i.control.press(!1),o?.(s))},children:[r,n.jsx(qi,{"aria-hidden":"true",children:i.word})]})}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}const qi=h.span`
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
`;function Mn({as:e,interactive:t=!1,selected:r=!1,wrap:o=!1,nested:a=!1,type:i,children:s,...l}){return n.jsx(Zi,{as:e??"li",type:i??(e==="button"?"button":void 0),$interactive:t,$selected:r,$wrap:o,$nested:a,...l,children:s})}const En=h.span`
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
  color: var(--color-text-primary);
`,Ji="min(12ch, 100%)",Zi=h.li`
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

  & > ${En} {
    min-width: ${Ji};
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
`,_c=Object.assign(Xi,{Name:En}),Mc={reached:{alpha:1,width:1},ahead:{alpha:.6,width:.5}};function Ec(e,t){return e>t?"ahead":"reached"}const Qi=65,Rn=38,es=72,ts=es-Rn,Sn=55,rt=137.508,ns=10,rs=1.5,as=64,os=60,is=241,ss=rt-Math.floor(rt),be=[{aliases:["liquidfuel"],hue:40},{aliases:["lqdhydrogen","hydrogen"],hue:205},{aliases:["electriccharge","ec"],hue:50},{aliases:["carbondioxide","co2","waste"],hue:65},{aliases:["monopropellant","monoprop"],hue:95},{aliases:["oxidizer"],hue:15},{aliases:["oxygen","air"],hue:190},{aliases:["water"],hue:215},{aliases:["ore"],hue:28},{aliases:["food"],hue:130},{aliases:["xenon"],hue:275},{aliases:["ablator"],hue:5},{aliases:["nitrogen","ammonia"],hue:175}];function In(e,t){const r=Math.abs(e-t)%360;return r>180?360-r:r}const ls=be.map((e,t)=>{let r=1/0;for(let a=0;a<be.length;a++)a!==t&&(r=Math.min(r,In(e.hue,be[a].hue)));const o=r/2;return Math.max(0,Math.min(ns,o-rs))}),cs=be.map((e,t)=>({aliases:e.aliases,centre:e.hue,radius:ls[t]}));function ds(e,t=be){return t.find(r=>r.aliases.some(o=>e.includes(o)))}function Tn(e){let t=2166136261;for(let r=0;r<e.length;r++)t^=e.charCodeAt(r),t=Math.imul(t,16777619);return t>>>0}function Ut(e,t){return(e%t+t)%t}function us(e){const r=Tn(`light:${e}`)/4294967295;return Rn+r*ts}function fs(e){const t=ds(e);if(!t)return;const r=t.aliases.length===1?Sn:us(e);return{hue:t.hue,lightness:r}}function hs(e){return cs.some(({centre:t,radius:r})=>In(e,t)<r)}function ps(e){const t=Tn(e);let r=Ut(t*rt,360);const o=os+(t>>>8)%is+ss;let a=0;for(;hs(r)&&a<as;)r=Ut(r+o,360),a++;return r}function Rc(e){const t=e.trim().toLowerCase(),r=fs(t),o=r?.hue??ps(t),a=r?.lightness??Sn;return`hsl(${Math.round(o)}deg ${Qi}% ${Math.round(a)}%)`}function Sc(e){if(e.command)return n.jsx(ms,{...e,command:e.command});const{command:t,unavailable:r,...o}=e;return n.jsx(Ln,{...o})}function ms({command:e,unavailable:t,children:r,onClick:o,...a}){const i=ot({command:e,unavailable:t});return n.jsxs(n.Fragment,{children:[n.jsx(Z,{text:i.tip,children:n.jsxs(Ln,{...a,...i.edge,onClick:s=>{i.inert||(i.send(),o?.(s))},children:[r,n.jsx(vs,{"aria-hidden":"true",children:i.word})]})}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]})}function Ln({selected:e,gap:t="caption",layout:r="stack",selectedLook:o="fill",children:a,...i}){return n.jsx(gs,{type:"button","aria-pressed":i["aria-expanded"]===void 0?e:void 0,$selected:e,$gap:t,$layout:r,$look:o,...i,children:a})}const vs=h.span`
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
`,gs=h.button`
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

  ${ct}
`,xs=d.forwardRef(function(t,r){return t.command?n.jsx(bs,{...t,command:t.command,forwardedRef:r}):t.figure!==void 0?n.jsx(Cn,{...t,forwardedRef:r}):n.jsx(An,{ref:r,type:"range",...t})});function bs({command:e,unavailable:t,forwardedRef:r,...o}){const a=_e({command:e,unavailable:t});return n.jsx(Cn,{...o,forwardedRef:r,input:a,disabled:o.disabled})}function Cn({forwardedRef:e,input:t,value:r,min:o,max:a,step:i,figure:s,expected:l,expectedCaption:u=dt,lastSeen:m,lastSeenCaption:p="last reported",disabled:b,onChange:j,"aria-label":f,...c}){const[g,M]=d.useState(null);d.useEffect(()=>{if(g===null)return;const k=()=>M(null);return window.addEventListener("pointerup",k),window.addEventListener("pointercancel",k),()=>{window.removeEventListener("pointerup",k),window.removeEventListener("pointercancel",k)}},[g]);const[$,w]=d.useState(null),y=t?.control.isSent===!0;d.useEffect(()=>{y||w(null)},[y]);const x=g??$??r,_=sa({commanded:x,expected:l,lastSeen:m,step:i}),v=k=>`calc(8px + ${(k-o)/(a-o||1)} * (100% - 16px))`,I=k=>{t&&!t.inert&&w(k),t?.send(k)};return n.jsxs("div",{style:la,children:[n.jsx(Z,{text:t?.tip,children:n.jsxs("div",{style:ca,children:[n.jsx(An,{...c,...t?.edge,ref:e,type:"range",min:o,max:a,step:i,value:x??o,onPointerDown:()=>M(x??o),onChange:k=>{const R=Number(k.target.value);g!==null?M(R):I(R),j?.(k)},onPointerUp:k=>I(Number(k.currentTarget.value)),disabled:b,"aria-label":f,style:da}),_.expected!==null&&n.jsx(Et,{kind:"modelled",caption:u,left:v(_.expected)}),_.lastSeen!==null&&n.jsx(Et,{kind:"held",caption:p,left:v(_.lastSeen)})]})}),n.jsxs("span",{style:{...fa,position:"relative"},children:[x===null?de:s(x),t&&n.jsx(ws,{"aria-hidden":"true",children:t.word})]}),n.jsx(le,{visuallyHidden:!0,children:t?.announce??null})]})}const ws=h.span`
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
`,An=h.input`
  width: 100%;
  min-width: 0;
  margin: 0;
  background: none;
  accent-color: var(--color-accent-fg);
  cursor: pointer;

  ${ce}
  ${ct}
  border-radius: var(--radius-pill);

  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`;function ys({label:e,children:t,detail:r,tone:o="neutral",...a}){return n.jsxs(js,{...a,children:[n.jsx(ks,{children:e}),n.jsx($s,{$tone:o,children:t}),r!=null&&n.jsx(_s,{children:r})]})}const js=h.dl`
  display: flex;
  flex-direction: column;
  gap: var(--gap-caption);
  margin: 0;
  min-width: 0;
  padding: var(--inset-surface);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`,ks=h.dt`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
`,$s=h.dd`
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
  color: ${({$tone:e})=>it[e]};
`,_s=h.dd`
  margin: 0;
  min-width: 0;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function Ic({slot:e}){const t=Sr(e);return t.length===0?null:n.jsx(n.Fragment,{children:t.map(r=>n.jsx(ys,{label:r.label,detail:r.detail,tone:r.tone??"neutral",children:n.jsx(Ms,{entry:r})},r.id))})}function Ms({entry:e}){if(e.value!==void 0)return n.jsx(X,{value:e.value});if(e.text===void 0)return n.jsx(Wn,{});const t=Ir(e.held);return t===null?n.jsx(n.Fragment,{children:e.text}):n.jsx(pe,{kind:t.kind,caption:t.caption,children:e.text})}function Tc(e){return e.command?n.jsx(Es,{...e,command:e.command}):n.jsx(Dn,{steps:e,value:e.value,onChange:e.onChange,label:e.label,format:e.format??String,disabled:e.disabled??!1,marks:e,"data-testid":e["data-testid"],tip:e.disabled||e.value===null?e.disabledReason:void 0,children:e.children})}function Es(e){const{command:t,unavailable:r,value:o}=e,a=e.format??String,i=_e({command:t,unavailable:r});return n.jsx(Dn,{steps:e,value:o,onChange:i.send,label:e.label,format:a,disabled:i.inert,marks:e,"data-testid":e["data-testid"],edge:i.edge,tip:i.tip,trailing:n.jsxs(n.Fragment,{children:[n.jsx(Rs,{"aria-hidden":"true",children:i.word}),n.jsx(le,{visuallyHidden:!0,children:i.announce})]}),children:e.children})}const Rs=h.span`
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
`;function Yt(e,t,r){return r===void 0?{disabled:e}:{"aria-disabled":e||void 0,"aria-describedby":e?t:void 0}}function Dn({steps:e,value:t,onChange:r,label:o,format:a,disabled:i,marks:s,children:l,"data-testid":u,edge:m,tip:p,trailing:b}){const j=d.useId(),f=d.useId(),c=e.options,g=c===void 0,M=typeof t=="number"?t:null,$=g?e.min??Number.NEGATIVE_INFINITY:0,w=g?e.max??Number.POSITIVE_INFINITY:Math.max((c?.length??0)-1,0),y=c&&t!==null?c.indexOf(t):-1,x=g?M!==null&&M<=$:y>=0&&y<=0,_=g?M!==null&&M>=w:y>=0&&y>=(c?.length??0)-1,v=C=>{i||C===void 0||C===t||r(C)},I=()=>s.startAt!==void 0?s.startAt:c?c[0]:Math.min(w,Math.max($,0)),k=C=>{if(t===null)return I();if(c){if(c.length===0)return;const D=y<0?C===1?c.length-1:0:y+C;return c[Math.min(Math.max(D,0),c.length-1)]}if(M===null)return;const E=(e.step??0)*C;return Math.min(w,Math.max($,M+E))},R=C=>{if(t===null)return I();if(c)return c[C==="start"?0:c.length-1];const E=C==="start"?$:w;return Number.isFinite(E)?E:void 0},A=s.expected===null||s.expected===void 0||s.expected===t?null:s.expected,T=s.lastSeen??null,B=s.lastSeen!==void 0&&s.lastSeen!==null&&s.lastSeen===t;return n.jsx(Z,{text:p,children:n.jsxs(Ss,{"data-testid":u,children:[n.jsx(qe,{type:"button","aria-label":`Decrease ${o}`,onClick:()=>v(k(-1)),...Yt(i||x,f,p),children:"−"}),n.jsxs(Is,{...m,role:"spinbutton",tabIndex:i?-1:0,"aria-label":o,"aria-valuenow":t===null?void 0:g?M??void 0:y<0?void 0:y,"aria-valuemin":Number.isFinite($)?$:void 0,"aria-valuemax":Number.isFinite(w)?w:void 0,"aria-valuetext":t===null?void 0:a(t),"aria-disabled":i||m?.["aria-disabled"]||void 0,"aria-describedby":l==null?void 0:j,onKeyDown:C=>{switch(C.key){case"ArrowUp":case"ArrowRight":C.preventDefault(),v(k(1));break;case"ArrowDown":case"ArrowLeft":C.preventDefault(),v(k(-1));break;case"Home":C.preventDefault(),v(R("start"));break;case"End":C.preventDefault(),v(R("end"));break}},children:[t===null?s.unknown??de:B?n.jsx(Ge,{kind:"held",caption:s.lastSeenCaption??"last reported",main:!0,children:a(t)}):a(t),A!==null&&n.jsx(Ge,{kind:"modelled",caption:dt,children:a(A)}),T!==null&&T!==t&&n.jsx(Ge,{kind:"held",caption:s.lastSeenCaption??"last reported",children:a(T)}),b]}),n.jsx(qe,{type:"button","aria-label":`Increase ${o}`,onClick:()=>v(k(1)),...Yt(i||_,f,p),children:"+"}),p!==void 0&&n.jsx(oe,{id:f,children:p}),l!=null&&n.jsx(Ts,{id:j,children:l})]})})}const Ss=h.div`
  display: inline-grid;
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: var(--gap-stepper);
`,Is=h.div`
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
`,Ts=h.div`
  grid-column: 1 / -1;
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
`;function Lc({label:e,value:t,onChange:r,suggestions:o,invalid:a,placeholder:i}){const s=d.useId(),l=`${s}-invalid`,u=d.useId(),m=d.useId(),p=k=>`${m}-${k}`,[b,j]=d.useState(!1),[f,c]=d.useState(-1),g=d.useRef(null),M=o.some(k=>k.key===t)?"":t,$=d.useMemo(()=>nn(Un(o,M),"Other"),[o,M]),w=d.useMemo(()=>Yn($),[$]),y=b&&w.length>0,x=()=>{j(!1),c(-1)},_=k=>{r(k),x()};d.useEffect(()=>{if(!b)return;const k=R=>{g.current?.contains(R.target)||(j(!1),c(-1))};return document.addEventListener("pointerdown",k),()=>document.removeEventListener("pointerdown",k)},[b]);const v=k=>{if(!b){k.key==="ArrowDown"&&j(!0);return}switch(k.key){case"Escape":k.stopPropagation(),x();break;case"ArrowDown":k.preventDefault(),c(R=>pt(R,1,w.length));break;case"ArrowUp":k.preventDefault(),c(R=>pt(R,-1,w.length));break;case"Enter":f>=0&&w[f]&&(k.preventDefault(),_(w[f].key));break}},I=y&&f>=0?w[f]:void 0;return n.jsxs(je,{children:[n.jsx(ke,{htmlFor:s,children:e}),n.jsxs(Ls,{ref:g,children:[n.jsx($e,{id:s,type:"text",role:"combobox","aria-expanded":y,"aria-controls":u,"aria-autocomplete":"list","aria-activedescendant":I?p(I.key):void 0,"aria-describedby":a==null?void 0:l,"aria-invalid":a==null?void 0:!0,autoComplete:"off",value:t,placeholder:i,onFocus:()=>j(!0),onBlur:x,onChange:k=>{r(k.target.value),j(!0),c(-1)},onKeyDown:v}),y&&n.jsx(Kn,{id:u,groups:$,flatOptions:w,activeIndex:f,selectedKey:t,getOptionId:p,onHoverIndex:c,onSelectKey:_,"aria-label":e})]}),a!=null&&n.jsx(Pe,{id:l,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}const Ls=h.div`
  position: relative;
  width: 100%;

  & > [role="listbox"] {
    position: static;
    margin-top: var(--gap-caption);
  }
`,Cs=12,he=12,As=12,Kt=52,K=10,We=4;function Ds(e,t,r){const o=s=>e.map(l=>Number.parseFloat(s.mark(l).replace(/[^\d.-]/g,""))),a=o(r(We)),i=s=>o(s).every((l,u)=>l===a[u]);if(i(t))return t;for(let s=0;s<We;s++){const l=r(s);if(i(l))return l}return r(We)}function Cc({labelSide:e="left",value:t,min:r,max:o,width:a=92,height:i=220,fillHeight:s=!1,tickStep:l,zones:u,markers:m,groundLine:p,seaLevel:b,format:j,"aria-label":f}){const c=d.useRef(null),[g,M]=d.useState(i);d.useEffect(()=>{if(!s)return;const S=c.current;if(!S)return;const P=()=>{const ee=S.clientHeight;ee>0&&M(ee)};P();const N=new ResizeObserver(P);return N.observe(S),()=>N.disconnect()},[s]);const $=s?g:i,w=dn(t),{shown:y,held:x,caption:_,band:v}=w,{anchor:I,tip:k}=mr(_),R=y?.magnitude??Number.NaN,A=Number.isFinite(R)?y:null,T=r.magnitude,B=o.magnitude,C=B-T,E=Number.isFinite(R)?R:T,D=C>0?Math.max(T,Math.min(B,E)):T,O=A!=null,z=$t(o,{format:j}),Y=A==null?de:Je({magnitude:E,unit:A.unit},{format:z.rung}),H=S=>Je(S),V=[...(m??[]).flatMap(S=>S.label===void 0?[]:[S.bounds===void 0?`${S.label} ${H(S.value)}`:`${S.label} ${H(S.value)}, between ${H(S.bounds.lo)} and ${H(S.bounds.hi)}`]),...(u??[]).flatMap(S=>S.label===void 0?[]:[`${S.label} zone ${H(S.from.min(S.to))} to ${H(S.from.max(S.to))}`]),...p===void 0?[]:[`ground ${H(p)}`],...b===void 0?[]:[`sea level ${H(b)}`]],W=A==null||v===null?null:jr(v,A.unit)??null,U=Math.max(0,$-he-As),q=S=>{if(!(C>0))return he+U;const P=Math.max(0,Math.min(1,(S-T)/C));return he+(1-P)*U},L=S=>q(S.magnitude),G=he,Re=he+U,ne=e==="right",F=ne?a-Kt-K:Kt,me=ne?F+K+6:F-6,ut=ne?"start":"end",ft=(S,P)=>{const N=L(S),ee=S.greaterThan(o)?-1:S.lessThan(r)?1:0,ge=F-4,Ie=F+K+4,Oe=F+K/2;return n.jsxs("g",{"data-level":P?"sea":"ground",children:[n.jsx("line",{x1:ge,y1:N,x2:Ie,y2:N,stroke:P?"var(--color-info-mark)":"var(--color-text-primary)",strokeWidth:P?1.5:2,strokeDasharray:P?"3 2":void 0}),ee!==0&&n.jsx("polygon",{"data-off-scale":"true",points:`${Oe-4},${N-ee*2} ${Oe+4},${N-ee*2} ${Oe},${N+ee*4}`,fill:P?"var(--color-info-mark)":"var(--color-text-primary)"})]})},ze=[],Se=l?.magnitude??0;if(Se>0&&C>0){const S=Math.ceil(T/Se),P=Math.floor(B/Se+1e-9);for(let N=S;N<=P;N++)ze.push(N===0?0:N*Se)}const On=Ds(ze,z,S=>$t(o,{format:j,decimals:S})),ve=q(D),Fe=S=>U>0?(he+U-S)/U:0,ht=st(W===null?void 0:lt(Fe(ve),[Fe(L(W.lo)),Fe(L(W.hi))],vr()))?W:null;return n.jsxs(Ns,{ref:c,...Tr(w),...I,...O?{role:"meter","aria-label":yt(f,_),...wt(_),"aria-valuenow":D,"aria-valuemin":T,"aria-valuemax":B,"aria-valuetext":V.length===0?Y:`${Y}; ${V.join("; ")}`}:{role:"img","aria-label":yt(`${f}: ${Y}`,_),...wt(_)},style:s?{height:"100%"}:void 0,children:[n.jsxs("svg",{width:a,height:$,viewBox:`0 0 ${a} ${$}`,"aria-hidden":"true",style:s?{display:"block",fontFamily:"var(--font-family-mono)"}:{display:"block",fontFamily:"var(--font-family-mono)",maxWidth:"100%",height:"auto"},children:[n.jsx("rect",{x:F,y:G,width:K,height:U,rx:2,fill:"var(--color-surface-raised)"}),u?.map(S=>{const P=L(S.from.max(S.to)),N=L(S.from.min(S.to)),ee=Math.max(0,N-P);return n.jsx("g",{children:n.jsx("rect",{x:F,y:P,width:K,height:ee,fill:S.color??"var(--color-warn-mark)",opacity:.55})},`zone-${N}-${P}-${S.label??""}`)}),b!==void 0&&C>0&&ft(b,!0),p!==void 0&&C>0&&ft(p,!1),ze.map(S=>{const P=q(S),N=O&&Math.abs(P-Math.max(G+4,Math.min(Re-4,ve)))<Cs;return n.jsxs("g",{children:[n.jsx("line",{x1:ne?F+K+4:F-4,y1:P,x2:ne?F+K:F,y2:P,stroke:"var(--color-border-subtle)",strokeWidth:1}),!N&&n.jsx("text",{x:me,y:P,textAnchor:ut,dominantBaseline:"middle",fontSize:8,fill:"var(--color-text-faint)",children:On.mark(S)})]},`tick-${S}`)}),m?.map(S=>{const{bounds:P}=S,N=L(S.value),ee=S.color??"var(--color-accent-fg)";return n.jsxs("g",{"data-marker":S.label,children:[n.jsx("line",{x1:F,y1:N,x2:F+K,y2:N,stroke:ee,strokeWidth:2,strokeDasharray:"2 2"}),n.jsx("polygon",{points:ne?`${F},${N} ${F-5},${N-3} ${F-5},${N+3}`:`${F+K},${N} ${F+K+5},${N-3} ${F+K+5},${N+3}`,fill:"none",stroke:ee,strokeWidth:1.5}),P!==void 0&&["lo","hi"].map(ge=>{const Ie=L(P[ge]);return n.jsx(bt,{end:ge,x1:F,y1:Ie,x2:F+K,y2:Ie},ge)})]},`marker-${N}-${S.label??""}`)}),ht!==null&&["lo","hi"].map(S=>{const P=L(ht[S]);return n.jsx(bt,{end:S,x1:F,y1:P,x2:F+K,y2:P},S)}),O&&n.jsxs(n.Fragment,{children:[n.jsx("line",{x1:F-6,y1:ve,x2:F+K+6,y2:ve,stroke:"var(--color-accent-fg)",strokeWidth:2}),n.jsxs("text",{x:ne?me+2:me-2,y:Math.max(G+4,Math.min(Re-4,ve)),textAnchor:ut,dominantBaseline:"middle",fontSize:11,fontWeight:"bold",fill:"var(--color-accent-fg)",children:[z.mark(E),x&&n.jsx(gr,{size:5})]})]}),!O&&n.jsx(xr,{x:ne?me+8:me-8,y:G+U/2,size:11,children:de}),z.symbol!==""&&n.jsx("text",{x:F+K/2,y:G-3,textAnchor:"middle",fontSize:8,fill:"var(--color-text-faint)",children:z.symbol})]}),k]})}const Ns=h.div`
  display: block;
  max-width: 100%;
`;function Ac(e){return e.command?n.jsx(Fs,{...e,command:e.command}):n.jsx(Os,{...e})}const Ps=h.div`
  position: relative;
  width: 100%;

`,zs=h.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--gap-related);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`;function Fs({label:e,value:t,command:r,unavailable:o,invalid:a,placeholder:i,maxLength:s,"data-testid":l}){const u=d.useId(),m=`${u}-invalid`,p=_e({command:r,unavailable:o}),[b,j]=d.useState(null),f=!p.control.isSent,c=p.control.isRefused||p.control.isLost;d.useEffect(()=>{c&&j(null)},[c]),d.useEffect(()=>{f&&!c&&j(M=>M===t?null:M)},[f,c,t]);const g=()=>{b===null||b===t||p.inert||p.send(b)};return n.jsxs(je,{children:[n.jsx(ke,{htmlFor:u,children:e}),n.jsx(Z,{text:p.tip,children:n.jsxs(Ps,{children:[n.jsx($e,{...p.edge,"aria-describedby":a==null?void 0:m,"aria-invalid":a==null?void 0:!0,"data-testid":l,id:u,maxLength:s,onBlur:g,onChange:M=>j(M.target.value),onKeyDown:M=>{M.key==="Enter"&&g()},placeholder:i,type:"text",value:b??t}),n.jsx(zs,{"aria-hidden":"true",children:p.word}),n.jsx(le,{visuallyHidden:!0,children:p.announce})]})}),a!=null&&n.jsx(Pe,{id:m,children:n.jsx(re,{size:"xs",tone:"warn",children:a})})]})}function Os({label:e,value:t,onChange:r,invalid:o,placeholder:a,maxLength:i,disabled:s,"data-testid":l}){const u=d.useId(),m=`${u}-invalid`;return n.jsxs(je,{children:[n.jsx(ke,{htmlFor:u,children:e}),n.jsx($e,{"aria-describedby":o==null?void 0:m,"aria-invalid":o==null?void 0:!0,"data-testid":l,disabled:s,id:u,maxLength:i,onChange:p=>r(p.target.value),placeholder:a,type:"text",value:t}),o!=null&&n.jsx(Pe,{id:m,children:n.jsx(re,{size:"xs",tone:"warn",children:o})})]})}const Hs=112;function Gs(e,t){try{return Me(e,1).in(t).magnitude}catch{return Number.NaN}}function Bs(e,t){let r=e;return t.map((o,a)=>{if(!Number.isFinite(o)||o===0)return 0;const i=a===t.length-1?r/o:Math.trunc(r/o);return r-=i*o,i})}function Dc({value:e,unit:t,onChange:r,label:o,rungs:a,range:i,rate:s,disabled:l}){const u=d.useId(),{shown:m,held:p,caption:b}=dn(e),j=p?n.jsx(pe,{caption:b,children:o}):o,f=i,c=m?m.magnitude:Number.NaN,[g,M]=d.useState({}),$=_=>g[_]??null,w=(_,v)=>M(I=>({...I,[_]:v})),y=s?n.jsxs(ae,{gap:"related-packed",children:[n.jsx(mo,{mode:"rate","aria-label":`${o} rate`,value:c,step:s.step,stepsPerSecond:s.stepsPerSecond,disabled:l||!Number.isFinite(c),format:Ue(t)?Ys:void 0,width:Ue(t)?Hs:void 0,onChange:_=>r(ue(t,_))}),n.jsx(re,{level:"faint",size:"sm",children:`${s.step} ${Ws(t)} / notch`})]}):null;if(Ue(t))return n.jsxs(Ae,{children:[n.jsx(Ke,{"aria-hidden":"true",children:j}),n.jsxs(ae,{gap:"related-dense",children:[n.jsx(ti,{label:p&&b!==null?`${o}, ${b}`:o,value:Number.isFinite(c)?c:null,disabled:l,steps:s?[]:void 0,onChange:_=>r(ue(t,_))}),y]})]});if(a&&a.length>0){const _=a.map(k=>Gs(String(k),t));if(Us(t,a))return n.jsxs(Ae,{children:[n.jsx(Ke,{id:`${u}-label`,children:j}),n.jsx(jn,{label:o,labelledBy:`${u}-label`,parts:Go(a.map(String),_),value:Number.isFinite(c)?c:null,disabled:l,onChange:k=>r(ue(t,k))}),y]});const v=Bs(c,_),I=(k,R)=>{const A=Ye(R);if(A===void 0){w(k,{text:R,against:v[k]});return}const T=v.map(C=>Number.isFinite(C)?C:0);T[k]=A;const B=T.reduce((C,E,D)=>Number.isFinite(_[D])?C+E*_[D]:C,0);w(k,{text:R,against:A}),r(ue(t,B))};return n.jsxs(Ae,{children:[n.jsx(Ke,{id:`${u}-label`,children:j}),n.jsx(qs,{role:"group","aria-labelledby":`${u}-label`,children:a.map((k,R)=>n.jsxs(Js,{children:[n.jsx(Zs,{type:"number",disabled:l,"aria-label":`${o} ${String(k)}`,value:Xt($(R),v[R]),onChange:A=>I(R,A.target.value)}),n.jsx(Vt,{"aria-hidden":"true",children:String(k)})]},String(k)))}),y]})}const x=_=>{const v=Ye(_);w(0,{text:_,against:v??c}),v!==void 0&&r(ue(t,v))};return n.jsxs(Ae,{children:[n.jsx(Xs,{htmlFor:u,children:j}),n.jsxs(Vs,{children:[n.jsx(Pn,{id:u,type:"number",disabled:l,min:f?.min,max:f?.max,step:f?.step,value:Xt($(0),c),onChange:_=>x(_.target.value)}),n.jsx(Vt,{"aria-hidden":"true",children:t})]}),f?n.jsx(xs,{disabled:l,"aria-label":`${o} slider`,min:f.min,max:f.max,step:f.step??(f.max-f.min)/100,value:Number.isFinite(c)?c:f.min,onChange:_=>r(ue(t,Ye(_.target.value)??f.min))}):null,y]})}function Xt(e,t){return e!==null&&Object.is(e.against,t)?e.text:Number.isFinite(t)?String(Ks(t)):""}function Ws(e){return ln(e)??e}function Us(e,t){return e==="s"&&t.every(r=>["y","d","h","min","s"].includes(String(r)))}function Ue(e){return ln(e)==="s"}function Ys(e){if(!Number.isFinite(e))return"";const{day:t,hour:r,minute:o,second:a}=ei(e),i=s=>String(s).padStart(2,"0");return`D${t} ${i(r)}:${i(o)}:${i(a)}`}function Ye(e){const t=Number.parseFloat(e);return Number.isFinite(t)&&/\d/.test(e)?t:void 0}function Ks(e){return Number.isFinite(e)?Math.round(e*1e6)/1e6:0}const Ae=h.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,Nn=`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  color: var(--color-text-dim);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
`,Xs=h.label`
  ${Nn}
`,Ke=h.span`
  ${Nn}
`,Vs=h.div`
  display: grid;
  grid-template-columns: 1fr 4ch;
  align-items: center;
  gap: var(--gap-value-tag);
`,Pn=h.input`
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
`,qs=h.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-unit-parts);
`,Js=h.div`
  display: grid;
  grid-template-columns: minmax(4em, 1fr) auto;
  align-items: center;
  gap: var(--gap-unit-suffix);
  flex: 1 1 4.5em;
`,Zs=h(Pn)`
  width: 100%;
`,Qs=200;function qt(e={}){const t=e.quietMs??Qs;let r=null,o=Number.NEGATIVE_INFINITY,a=!0;return{wheel(i,s){return(r===null||i-o>t)&&(r=s&&a?"diagram":"page"),o=i,r},pageScrolled(){a=!1},pointerMovedInside(){a=!0},yieldToPage(){r="page"},get owner(){return r}}}const el=16,tl=400,Jt=120,nl=Math.log(1.15)/100,rl=.01;function al(e,t,r){const o=t===1?e*el:t===2?e*tl:e,a=Math.max(-Jt,Math.min(Jt,o)),i=r&&Math.abs(o)<40?rl:nl;return Math.exp(-a*i)}function ol(e,t,r={}){const{quietMs:o}=r,a=d.useRef(qt({quietMs:o}));d.useEffect(()=>{a.current=qt({quietMs:o})},[o]);const[i,s]=d.useState(null);d.useEffect(()=>{e.current!==i&&s(e.current)}),d.useEffect(()=>{if(!i||!t)return;const l=x=>x instanceof Node&&i.contains(x);let u=null;const m=(x,_)=>u!==null&&(Math.abs(x-u.x)>=1||Math.abs(_-u.y)>=1);let p=!0,b=!1,j=!1;const f=()=>{const x=p||b;x!==j&&(j=x,x?i.addEventListener("wheel",y,{passive:!1}):i.removeEventListener("wheel",y))},c=x=>{u={x:x.clientX,y:x.clientY},!(x.ctrlKey||x.metaKey)&&a.current.wheel(performance.now(),l(x.target))},g=x=>{const _=m(x.clientX,x.clientY);u={x:x.clientX,y:x.clientY},!(!_||!l(x.target))&&(a.current.pointerMovedInside(),p=!0,f())},M=x=>{const _=x.target;(_===document||_ instanceof Node&&_.contains(i))&&(a.current.pageScrolled(),p=!1,f())},$=x=>{b=x.ctrlKey||x.metaKey,f()},w=()=>{b=!1,f()},y=x=>{const _=x.ctrlKey||x.metaKey;if(!_&&a.current.owner!=="diagram")return;const v=i.getBoundingClientRect(),I=al(x.deltaY,x.deltaMode,_);if(t(I,x.clientX-v.left,x.clientY-v.top)===!1&&!_){a.current.yieldToPage();return}x.preventDefault()};return window.addEventListener("wheel",c,{capture:!0,passive:!0}),window.addEventListener("pointermove",g,{capture:!0,passive:!0}),window.addEventListener("scroll",M,{capture:!0,passive:!0}),window.addEventListener("keydown",$,{capture:!0}),window.addEventListener("keyup",$,{capture:!0}),window.addEventListener("blur",w),f(),()=>{window.removeEventListener("wheel",c,{capture:!0}),window.removeEventListener("pointermove",g,{capture:!0}),window.removeEventListener("scroll",M,{capture:!0}),window.removeEventListener("keydown",$,{capture:!0}),window.removeEventListener("keyup",$,{capture:!0}),window.removeEventListener("blur",w),i.removeEventListener("wheel",y)}},[i,t])}const il="Arrow keys pan, + and - zoom, 0 resets",sl=.15,Zt=1.25,ll={zoom:1,panX:0,panY:0};function Nc(e={}){const{home:t=ll,zoomAbout:r="pointer",panThreshold:o=3,enabled:a=!0}=e,[i,s]=d.useState(t),l=d.useRef({camera:i,options:e,home:t});l.current={camera:i,options:e,home:t};const u=d.useRef(null),m=e.elementRef??u,p=d.useCallback(()=>{const E=m.current?.getBoundingClientRect();return{w:E?.width??0,h:E?.height??0}},[]),b=d.useCallback(E=>{const{constrain:D}=l.current.options,O=p(),z=D&&O.w>0&&O.h>0?D(E,O):E;return l.current.camera=z,s(z),z},[p]),j=d.useCallback(E=>{b(typeof E=="function"?E(l.current.camera):E)},[b]),f=d.useCallback((E,D,O)=>{const z=l.current.camera,{minZoom:Y=.1,maxZoom:H=50}=l.current.options,V=typeof Y=="function"?Y(z):Y,W=Math.max(Math.min(V,z.zoom),Math.min(Math.max(H,z.zoom),z.zoom*E));if(W===z.zoom)return!1;const{w:U,h:q}=p();if(r==="centre")b({...z,zoom:W});else{const L=(D-U/2)/z.zoom+z.panX,G=(O-q/2)/z.zoom+z.panY;b({zoom:W,panX:L-(D-U/2)/W,panY:G-(O-q/2)/W})}return l.current.options.onManualMove?.("zoom"),!0},[b,p,r]);ol(m,d.useMemo(()=>a?f:null,[a,f]));const c=d.useCallback(()=>{l.current.options.onManualMove?.("reset"),b(l.current.home)},[b]),g=d.useCallback(E=>{const{w:D,h:O}=p();f(E,D/2,O/2)},[p,f]),[M,$]=d.useState(null),w=d.useRef(new Map),y=d.useRef(null),x=d.useRef(null),_=d.useRef(null),v=d.useRef(!1),[I,k]=d.useState(!1),R=d.useCallback(E=>{if(l.current.options.enabled!==!1&&!(E.pointerType==="mouse"&&E.button!==0)){if(w.current.set(E.pointerId,{x:E.clientX,y:E.clientY}),w.current.size===2){const[D,O]=[...w.current.values()];y.current=null,x.current=Math.hypot(D.x-O.x,D.y-O.y);return}v.current=!1,_.current={x:E.clientX,y:E.clientY},y.current={x:E.clientX,y:E.clientY},x.current=null}},[]),A=d.useCallback(E=>{if(!w.current.has(E.pointerId))return;if(E.pointerType==="mouse"&&E.buttons===0){w.current.delete(E.pointerId),w.current.size===0&&(y.current=null,_.current=null,x.current=null,k(!1));return}if(w.current.set(E.pointerId,{x:E.clientX,y:E.clientY}),w.current.size>=2){const[V,W]=[...w.current.values()],U=Math.hypot(V.x-W.x,V.y-W.y),q=x.current;if(x.current=U,q===null||q===0)return;const L=m.current?.getBoundingClientRect();v.current=!0,f(U/q,(V.x+W.x)/2-(L?.left??0),(V.y+W.y)/2-(L?.top??0));return}const D=_.current,O=y.current;if(!D||!O||!v.current&&Math.hypot(E.clientX-D.x,E.clientY-D.y)<o)return;v.current||(v.current=!0,k(!0),E.currentTarget.setPointerCapture?.(E.pointerId));const z=E.clientX-O.x,Y=E.clientY-O.y;y.current={x:E.clientX,y:E.clientY};const H=l.current.camera;l.current.options.onManualMove?.("pan"),b({...H,panX:H.panX-z/H.zoom,panY:H.panY-Y/H.zoom})},[b,o,f]),T=d.useCallback(E=>{if(w.current.delete(E.pointerId),E.currentTarget.releasePointerCapture?.(E.pointerId),w.current.size===1){const[D]=[...w.current.values()];y.current={...D},_.current={...D},x.current=null;return}w.current.size===0&&(y.current=null,_.current=null,x.current=null,k(!1))},[]),B=d.useCallback(E=>{if(l.current.options.enabled===!1||E.target!==E.currentTarget||E.ctrlKey||E.metaKey||E.altKey)return;const D=l.current.camera,{w:O,h:z}=p(),Y=(H,V)=>{const W=(H==="panX"?O:z)/D.zoom;l.current.options.onManualMove?.("pan"),b({...D,[H]:D[H]+V*W*sl})};switch(E.key){case"ArrowLeft":Y("panX",-1);break;case"ArrowRight":Y("panX",1);break;case"ArrowUp":Y("panY",-1);break;case"ArrowDown":Y("panY",1);break;case"+":case"=":g(Zt);break;case"-":case"_":g(1/Zt);break;case"0":c();break;default:return}E.preventDefault()},[b,c,p,g]);return{camera:i,setCamera:j,reset:c,zoomBy:g,viewportProps:{ref:m,tabIndex:0,role:"group",onPointerDown:R,onPointerMove:A,onPointerUp:T,onPointerCancel:T,onFocus:E=>{E.target===E.currentTarget&&E.currentTarget.matches(":focus-visible")&&$(il)},onBlur:()=>$(null),onKeyDown:B,style:{touchAction:"none",cursor:I?"grabbing":"grab"}},didPan:()=>v.current,isDragging:I,hint:M}}const Qt="(prefers-reduced-motion: reduce)";function Pc(){const[e,t]=d.useState(()=>typeof window>"u"||!window.matchMedia?!1:window.matchMedia(Qt).matches);return d.useEffect(()=>{if(typeof window>"u"||!window.matchMedia)return;const r=window.matchMedia(Qt),o=()=>t(r.matches);return o(),r.addEventListener("change",o),()=>r.removeEventListener("change",o)},[]),e}const zn=d.createContext(null);function zc({widget:e,scope:t,children:r}){const o=d.useMemo(()=>({widget:e,scope:t}),[e,t]);return n.jsx(zn.Provider,{value:o,children:r})}function Fc(e){const t=d.useContext(zn);if(!(!t||t.widget!==e))return t.scope}function Oc(e){if(e.length===0)return[];const t=[[e[0]]];for(let r=1;r<e.length;r++)dl(e[r-1],e[r])?t.push([e[r]]):t[t.length-1].push(e[r]);return t}function Hc(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];let i=a[0],s=a[0];for(let l=1;l<e.length;l++){const u=a[l-1],m=u+Fn(e[l].x-u,t);a.push(m),m<i&&(i=m),m>s&&(s=m)}return cl(i,s,r,o,t).map(l=>e.map((u,m)=>({...u,x:a[m]+l})))}function Gc(e,t,r,o){if(e.length===0||!(t>0))return[];const a=[e[0].x];for(let s=1;s<e.length;s++){const l=a[s-1];a.push(l+Fn(e[s].x-l,t))}const i=new Map;for(let s=0;s<e.length;s++){const l=[a[Math.max(0,s-1)],a[s],a[Math.min(e.length-1,s+1)]],u=Math.min(...l),m=Math.max(...l);if(!Number.isFinite(u)||!Number.isFinite(m))continue;const p=Math.ceil((r-m)/t),b=Math.floor((o-u)/t);for(let j=p;j<=b;j++){let f=i.get(j);f||(f={runs:[],last:-2},i.set(j,f));const c={...e[s],x:a[s]+j*t+0};f.last===s-1&&f.runs.length>0?f.runs[f.runs.length-1].push(c):f.runs.push([c]),f.last=s}}return[...i.keys()].sort((s,l)=>s-l).flatMap(s=>i.get(s)?.runs??[])}function cl(e,t,r,o,a){if(!(a>0)||!Number.isFinite(e)||!Number.isFinite(t))return[];const i=Math.ceil((r-t)/a),s=Math.floor((o-e)/a),l=[];for(let u=i;u<=s;u++)l.push(u*a+0);return l}function Fn(e,t){const r=t/2;return((e+r)%t+t)%t-r}function dl(e,t){const r=en(e),o=en(t),a=fl(r,o);if(a===0)return!1;const i=tn(ul(r,o));if(i===null||Math.asin(Math.min(1,Math.abs(i[2])))>=a)return!1;const l=[0,0,e.lat+t.lat>=0?1:-1],u=tn(hl(l,i));if(u===null)return!1;const m=we(r,o);return we(r,u)>m&&we(o,u)>m}function en({lat:e,lon:t}){const r=e*Math.PI/180,o=t*Math.PI/180,a=Math.cos(r);return[a*Math.cos(o),a*Math.sin(o),Math.sin(r)]}function we(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function ul(e,t){return[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]]}function fl(e,t){return Math.acos(Math.max(-1,Math.min(1,we(e,t))))}function hl(e,t){const r=we(e,t);return[e[0]-r*t[0],e[1]-r*t[1],e[2]-r*t[2]]}function tn(e){const t=Math.hypot(e[0],e[1],e[2]);return t<1e-12?null:[e[0]/t,e[1]/t,e[2]/t]}export{wc as $,Ll as A,Dl as B,Pl as C,Ul as D,Jl as E,Xa as F,ec as G,tc as H,Vr as I,mo as J,ii as K,oc as L,hc as M,rc as N,bn as O,hi as P,vc as Q,ic as R,gc as S,Ho as T,Oo as U,xc as V,bc as W,xn as X,Mc as Y,wn as Z,Ao as _,Co as a,mc as a0,Fo as a1,zo as a2,yc as a3,jc as a4,kc as a5,$c as a6,Lo as a7,_c as a8,En as a9,Ol as aA,ol as aB,Fc as aC,pc as aD,al as aE,Hc as aF,Gc as aG,Sc as aa,Fl as ab,xs as ac,ys as ad,Ic as ae,Tc as af,Lc as ag,dc as ah,Cc as ai,No as aj,Ac as ak,zi as al,Dc as am,zc as an,zl as ao,Xr as ap,sa as aq,qt as ar,Da as as,Zl as at,Ec as au,cl as av,Rc as aw,Oc as ax,Nc as ay,Pc as az,Po as b,Cl as c,Al as d,fc as e,Nl as f,hn as g,Hl as h,Gl as i,Bl as j,Wl as k,Yl as l,Kl as m,Xl as n,Vl as o,ql as p,Ql as q,uc as r,nc as s,ac as t,te as u,cc as v,Do as w,lc as x,sc as y,ti as z};
