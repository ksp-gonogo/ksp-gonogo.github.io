import{j as n}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import u,{css as D,keyframes as De}from"./ext-styled-components-DAuodqsN.js";import{E as We,c7 as pt,bc as mt,bR as gt,b8 as Q,c8 as xt,bd as Ge,ab as he,c9 as vt,I as bt,c5 as wt,ac as te,bZ as yt,bP as Ue,bH as Ke,ca as $t,aH as jt,cb as Se,bO as Te,ad as kt,bW as _t,aw as St,bf as Tt,be as J,cc as Me,cd as Mt,aB as qe,ce as Rt,bb as we,cf as zt,e as Ye,a6 as Ft,cg as At,az as Et,a2 as pe,ch as Re,ci as It,P as Ct}from"./Modal-B8eh-uij.js";import{r as p}from"./ext-react-C0MU9AHG.js";import{N as me,H as Ve,p as ee,e as Bt,S as Xe,d as Ot}from"./contributionsRead-DRcaCEjC.js";import{ad as Ze,gq as ze,e9 as ae,ed as Lt}from"./context-BAOyFclh.js";import"./ksp-enum-names-49uEhKhe.js";import"./logger-2_QM1wvD.js";import"./use-command-BJv-vMcv.js";function Qe(e,t){if(!t)return!0;const r=t.toLowerCase();return(e.label??e.key).toLowerCase().includes(r)||e.key.toLowerCase().includes(r)}function Pt(e,t,r=Qe){return e.filter(a=>r(a,t))}function Ht(e,t="Other"){const r=new Map;for(const a of e){const o=a.group??t;let i=r.get(o);i||(i=[],r.set(o,i)),i.push(a)}return[...r.entries()].sort(([a],[o])=>a.localeCompare(o))}function Nt(e){return e.flatMap(([,t])=>t)}function Fe(e,t,r){return r===0?-1:Math.max(0,Math.min(e+t,r-1))}function Dt({id:e,groups:t,flatOptions:r,activeIndex:a,selectedKey:o,getOptionId:i,onHoverIndex:s,onSelectKey:c,renderItem:l,emptyLabel:f="No matches","aria-label":h,placement:m="below"}){return n.jsx(Wt,{role:"listbox",id:e,"aria-label":h,$placement:m,onMouseDown:g=>g.preventDefault(),children:r.length===0?n.jsx(We,{layout:"fill",children:f}):t.map(([g,w],x)=>n.jsxs(Gt,{role:"group","aria-labelledby":`${e}-group-${x}`,children:[n.jsx(Ut,{id:`${e}-group-${x}`,"aria-hidden":"true",children:g}),w.map(v=>{const j=r.indexOf(v),F=j===a;return n.jsx(qt,{id:i(v.key),role:"option","aria-selected":F,$active:F,$selected:v.key===o,onPointerDown:I=>{I.preventDefault(),c(v.key)},onMouseEnter:()=>s(j),children:l?l(v):v.label??v.key},v.key)})]},g))})}const Wt=u.div`
  position: absolute;
  ${({$placement:e})=>e==="above"?"bottom: calc(100% + 2px);":"top: calc(100% + 2px);"}
  left: 0;
  right: 0;
  min-width: 16rem;
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  max-height: 280px;
  overflow-y: auto;
  z-index: var(--z-dropdown);
`,Gt=u.div``,Ut=u.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  padding: var(--inset-menu-group-label);
  position: sticky;
  top: 0;
  background: var(--color-surface-raised);
`;function Kt(e,t){return e?"background: var(--color-surface-panel);":t?pt("go"):"background: transparent;"}const qt=u.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--inset-menu-item);
  cursor: pointer;
  ${({$active:e,$selected:t})=>Kt(e,t)}
  /* Focus stays on the input, so the highlighted option carries the focus colour as an inset bar. */
  box-shadow: ${({$active:e})=>e?"inset 3px 0 0 var(--color-focus)":"none"};

  &:hover {
    background: var(--color-surface-panel);
  }

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`;function Yt(){return n.jsx(mt,{level:"muted",children:me})}function Rr({tone:e,children:t,live:r=!1,pulse:a,...o}){const i=r?{role:"status","aria-live":"polite"}:{};return n.jsxs(Vt,{"data-tone":e,...i,...o,children:[n.jsx(Zt,{"data-tone":e,$pulse:a,"aria-hidden":"true"}),n.jsx(Qt,{children:t})]})}const Vt=u.div`
  display: flex;
  align-items: center;
  gap: var(--gap-glyph-box);
  font-size: var(--font-size-compact);
  /* Small, so a wrapped sentence clears the border without pushing a single line past the control height. */
  padding: var(--inset-status-box);
  /* A boxed readout that sits in bars beside controls, so it takes the kit's one control height. */
  min-height: var(--control-height);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid;
  border-radius: var(--radius-regular);

  border-color: ${({"data-tone":e})=>gt(e)};
`,Xt=De`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
`,Zt=u.span`
  width: 8px;
  height: 8px;
  border-radius: var(--radius-circle);
  flex-shrink: 0;

  background: ${({"data-tone":e})=>Q[e]};

  /* A looping pulse needs its own reduced-motion guard; the 1s/2s periods encode connection state. */
  ${({$pulse:e})=>e?D`
          @media (prefers-reduced-motion: no-preference) {
            animation: ${Xt} ${e==="fast"?"1s":"2s"}
              var(--ease-emphasis) infinite;
          }
        `:""}
`,Qt=u.span`
  color: var(--color-text-primary);
  line-height: var(--line-height-body);
`;function zr(e){return e.command?n.jsx(en,{...e,command:e.command}):n.jsx(Jt,{...e})}function Jt({checked:e,onChange:t,label:r,disabled:a,id:o,"aria-label":i}){return n.jsxs(Je,{$disabled:a,children:[n.jsx(et,{type:"checkbox",id:o,checked:e,disabled:a,onChange:s=>t(s.target.checked),"aria-label":r?void 0:i}),n.jsx(ye,{$checked:e,$disabled:a,children:n.jsx(tt,{$checked:e,$disabled:a})}),r&&n.jsx(nt,{children:r})]})}function en({command:e,state:t,unavailable:r,label:a,id:o,"aria-label":i}){const s=xt({command:e,unavailable:r}),c=t===!0,l=typeof t=="boolean";return n.jsx(Ge,{text:s.tip,children:n.jsxs(Je,{$disabled:s.inert,children:[n.jsx(et,{type:"checkbox",id:o,checked:c,"aria-disabled":s.inert||void 0,onChange:()=>{l&&s.send(!t)},"aria-label":a?void 0:i}),n.jsx(ye,{$checked:c,$disabled:s.inert,...s.edge,children:n.jsx(tt,{$checked:c,$disabled:s.inert})}),a&&n.jsx(nt,{children:a}),n.jsx(tn,{"aria-hidden":"true",children:s.word}),n.jsx(he,{visuallyHidden:!0,children:s.announce})]})})}const Je=u.label`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--gap-glyph-control);
  cursor: ${({$disabled:e})=>e?"not-allowed":"pointer"};
  user-select: none;
  opacity: ${({$disabled:e})=>e?.5:1};

  @media (pointer: coarse) {
    /* Expand tap target to 44px tall without enlarging the visual track. */
    min-height: var(--touch-target);
    padding: var(--inset-switch-touch);
  }
`,ye=u.div`
  width: 28px;
  height: 14px;
  /* --radius-pill keeps the stadium shape through a height change. */
  border-radius: var(--radius-pill);
  background: ${({$checked:e})=>e?"var(--color-go-mark)":"var(--color-surface-raised)"};
  border: var(--border-width-hairline) solid ${({$checked:e})=>e?"var(--color-go-mark)":"var(--color-border-strong)"};
  position: relative;
  flex-shrink: 0;
  transition: background var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard);
  ${vt}
`,tn=u.span`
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
`,et=u.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;

  &:focus-visible + ${ye} {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,tt=u.div`
  position: absolute;
  /* Measured inside the border: the track is border-box, so its 1px border leaves a 26 by 12 box, and 2px on every side centres the 8px thumb at either end. */
  top: 2px;
  left: ${({$checked:e})=>e?"16px":"2px"};
  width: 8px;
  height: 8px;
  border-radius: var(--radius-circle);
  background: ${({$checked:e})=>e?"var(--color-accent-fg)":"var(--color-text-faint)"};
  transition: left var(--duration-base) var(--ease-standard), background var(--duration-base) var(--ease-standard);
`,nt=u.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
`;function nn(e,t,r,a=!1){const[o,i]=p.useState(null);return p.useLayoutEffect(()=>{const s=e(),c=t();if(!s||!c){i(null);return}const l=()=>{const h=t();if(!h)return;const m=a?rn(s,h):{left:h.offsetLeft,width:h.offsetWidth};i(g=>g&&g.left===m.left&&g.width===m.width?g:m)};l();const f=new ResizeObserver(l);return f.observe(s),f.observe(c),()=>f.disconnect()},[r]),o}function rn(e,t){const r=e.getBoundingClientRect(),a=t.getBoundingClientRect(),o=e.offsetWidth>0?r.width/e.offsetWidth:1;return{left:(a.left-r.left)/o-e.clientLeft+e.scrollLeft,width:a.width/o}}function an(...e){return`
  transition:
    ${["left","width",...e].map(r=>`${r} var(--duration-base) var(--ease-standard)`).join(`,
    `)};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`}const on="is no longer available";function Fr({keys:e,value:t,onChange:r,clearable:a=!1,placeholder:o="Search...",subjectNoun:i="value",id:s,"aria-label":c}){const[l,f]=p.useState(""),[h,m]=p.useState(!1),[g,w]=p.useState(-1),x=p.useRef(null),v=p.useRef(null),j=p.useId(),F=p.useId(),I=p.useId(),k=d=>`${F}-${d}`,$=e.find(d=>d.key===t),T=t!==null&&t!==""&&$===void 0&&e.length>0,A=e.some(d=>d.common),W=p.useMemo(()=>Pt(l===""&&A?e.filter(d=>d.common):e,l,(d,y)=>Qe(d,y)||(d.summary?.toLowerCase().includes(y.toLowerCase())??!1)),[e,l,A]),P=p.useMemo(()=>Ht(W),[W]),R=p.useMemo(()=>Nt(P),[P]),q=p.useCallback(()=>{m(!0),f(""),w(-1)},[]),E=p.useCallback(()=>{m(!1),f(""),w(-1)},[]),Y=p.useCallback(d=>{r(d),E()},[r,E]),H=d=>{if(!h){(d.key==="Enter"||d.key==="ArrowDown")&&q();return}switch(d.key){case"Escape":d.stopPropagation(),E();break;case"ArrowDown":d.preventDefault(),w(y=>Fe(y,1,R.length));break;case"ArrowUp":d.preventDefault(),w(y=>Fe(y,-1,R.length));break;case"Enter":{const y=l!=="",_=g>=0?R[g]:y?R[0]:void 0;_&&Y(_.key);break}}};p.useEffect(()=>{if(!h)return;const d=y=>{x.current?.contains(y.target)||E()};return document.addEventListener("pointerdown",d),()=>document.removeEventListener("pointerdown",d)},[h,E]);const N=h?l:$?.summary??$?.label??t??"",G=h&&g>=0?R[g]:void 0;return n.jsxs(sn,{ref:x,children:[n.jsx(ln,{ref:v,id:s,"aria-label":c,value:N,placeholder:h&&A?`Search all ${e.length} fields...`:t?void 0:o,$hasValue:!!t&&!h,$retired:T&&!h,"aria-invalid":T&&!h?!0:void 0,"aria-describedby":T&&!h?I:void 0,onFocus:q,onBlur:E,onChange:d=>{f(d.target.value),w(-1)},onKeyDown:H,role:"combobox","aria-expanded":h,"aria-controls":j,"aria-autocomplete":"list","aria-activedescendant":G?k(G.key):void 0}),T&&!h&&n.jsx(dn,{id:I,children:`This ${i} ${on}. Pick another.`}),a&&t&&!h&&n.jsx(cn,{children:n.jsx(bt,{type:"button","aria-label":`Clear ${i}`,onClick:()=>{r(null),E()},children:"×"})}),h&&n.jsx(Dt,{id:j,groups:P,flatOptions:R,activeIndex:g,selectedKey:t,getOptionId:k,onHoverIndex:w,onSelectKey:Y,"aria-label":c??"Data keys",renderItem:d=>n.jsxs(n.Fragment,{children:[n.jsx(un,{children:d.label??d.key}),d.unit&&n.jsx(fn,{children:d.unit})]})})]})}const sn=u.div`
  position: relative;
  flex-grow: 1;
  min-width: 0;
`,ln=u.input`
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid ${({$retired:e})=>e?"var(--color-nogo-text)":"var(--color-border-strong)"};
  border-radius: var(--radius-regular);
  color: ${({$hasValue:e,$retired:t})=>t?"var(--color-nogo-text)":e?"var(--color-text-primary)":"var(--color-text-muted)"};
  font-size: var(--font-size-value);
  padding: var(--inset-field);
  width: 100%;

  &:focus {
    border-color: var(--color-text-faint);
    outline: none;
  }

  ${wt}

  &::placeholder {
    color: var(--color-text-faint);
  }

  @media (pointer: coarse) {
    min-height: var(--touch-target);
    padding: var(--inset-field-touch);
    /* Under a coarse pointer the large step is 17px, above the 16px at which iOS Safari zooms on focus. */
    font-size: var(--font-size-lg);
  }
`,cn=u.span`
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;

  @media (pointer: coarse) {
    right: 0;
  }
`,dn=u.div`
  color: var(--color-nogo-text);
  font-size: var(--font-size-compact);
  margin-top: var(--gap-caption);
`,un=u.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);

  @media (pointer: coarse) {
    font-size: var(--font-size-prose);
  }
`,fn=u.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  margin-left: var(--gap-trailing-mark);
`,hn=6,pn=3,de={track:8,hub:4,needle:.92},mn={regular:{size:16,drop:18},large:{size:24,drop:32}};function K(e,t,r,a){const o=a*Math.PI/180;return{x:e+r*Math.sin(o),y:t-r*Math.cos(o)}}function Ae(e,t,r,a,o){const i=K(e,t,r,a),s=K(e,t,r,o),c=o-a,l=Math.abs(c)>180?1:0,f=c>=0?1:0;return`M ${i.x.toFixed(2)} ${i.y.toFixed(2)} A ${r} ${r} 0 ${l} ${f} ${s.x.toFixed(2)} ${s.y.toFixed(2)}`}function gn({value:e,min:t,max:r,width:a=120,height:o=120,startAngle:i=0,sweep:s=360,wrap:c=!1,zones:l,ticks:f,valueLabel:h,readout:m,format:g,needleColor:w="var(--color-text-primary)",trackColor:x="var(--color-border-subtle)","aria-label":v}){const j=te(e),{shown:F,held:I,caption:k,band:$}=j,{anchor:T,tip:A}=yt(k),W=F?.magnitude??Number.NaN,P=Number.isFinite(W)?F:null,R=t.magnitude,q=r.magnitude,E=q-R,Y=Number.isFinite(W)?W:R,H=E>0?c?R+((Y-R)%E+E)%E:Math.max(R,Math.min(q,Y)):R,N=P!=null,G=P==null?null:{magnitude:c?H:W,unit:P.unit},d=h??(G===null?null:Ve(G,{format:g})),y=G===null?me:ee(G,{format:g}),_=P==null||$===null?null:Ze($,P.unit)??null,z=m!==void 0&&s<=180,S=z?de.track:hn,ht=z?de.hub:pn,V=m===void 0?null:mn[m],O=a/2,M=z&&V!==null?Math.min((a-S)/2,o-S-V.drop):Math.min(a,o)/2-S-2,C=z?M+S/2:o/2,re=b=>{const B=E>0?(b-R)/E:0;return i+B*s},X=b=>b.max(t).min(r),Z=b=>re(b.magnitude),ce=b=>s!==0?(b-i)/s:0,$e=_!==null&&Ue(ce(re(H)),[ce(Z(X(_.lo))),ce(Z(X(_.hi)))],Ke({wraps:c}))?_:null,je=s>=360,ke=K(O,C,M*(z?de.needle:.88),re(H));return n.jsxs(xn,{...kt(j),...T,...N?{role:"meter","aria-label":Te(v,k),...Se(k),"aria-valuenow":H,"aria-valuemin":R,"aria-valuemax":q,"aria-valuetext":y}:{role:"img","aria-label":Te(`${v}: ${y}`,k),...Se(k)},children:[n.jsxs("svg",{width:a,height:o,viewBox:`0 0 ${a} ${o}`,"aria-hidden":"true",style:{display:"block",fontFamily:"var(--font-family-mono)",maxWidth:"100%",height:"auto",overflow:z?"visible":void 0},children:[M>0&&(je?n.jsx("circle",{cx:O,cy:C,r:M,fill:"none",stroke:x,strokeWidth:S}):n.jsx("path",{d:Ae(O,C,M,i,i+s),fill:"none",stroke:x,strokeWidth:S,strokeLinecap:"round"})),M>0&&!je&&l?.flatMap(b=>{const B=X(b.from.min(b.to)),L=X(b.from.max(b.to));return L.greaterThan(B)?[B.greaterThan(t)?null:i,r.greaterThan(L)?null:i+s].flatMap(U=>{if(U===null)return[];const ne=K(O,C,M,U);return[n.jsx("circle",{"data-dial-cap":"",cx:ne.x,cy:ne.y,r:S/2,fill:b.color},`cap-${b.color}-${U}`)]}):[]}),M>0&&l?.map(b=>{const B=X(b.from.min(b.to)),L=X(b.from.max(b.to));return L.greaterThan(B)?n.jsx("path",{d:Ae(O,C,M,Z(B),Z(L)),fill:"none",stroke:b.color,strokeWidth:S,strokeLinecap:"butt"},`zone-${b.color}-${Z(B)}-${Z(L)}`):null}),M>0&&f?.map(b=>{const B=b.value.magnitude,L=re(B),U=K(O,C,M,L),ne=K(O,C,M-S,L),_e=K(O,C,M-S-8,L);return n.jsxs("g",{children:[n.jsx("line",{x1:ne.x,y1:ne.y,x2:U.x,y2:U.y,stroke:"var(--color-text-faint)",strokeWidth:1}),b.label&&n.jsx("text",{x:_e.x,y:_e.y,textAnchor:"middle",dominantBaseline:"middle",fontSize:9,fill:"var(--color-text-faint)",children:b.label})]},`tick-${B}-${b.label??""}`)}),M>0&&$e!==null&&["lo","hi"].map(b=>{const B=Z(X($e[b])),L=K(O,C,M-S/2,B),U=K(O,C,M+S/2,B);return n.jsx($t,{end:b,x1:L.x,y1:L.y,x2:U.x,y2:U.y},b)}),M>0&&N&&n.jsxs(n.Fragment,{children:[n.jsx("line",{x1:O,y1:C,x2:ke.x,y2:ke.y,stroke:w,strokeWidth:2,strokeLinecap:"round"}),n.jsx("circle",{cx:O,cy:C,r:ht,fill:w})]}),n.jsxs("text",{x:O,y:z&&V!==null?C+V.drop:C+M*.55,textAnchor:"middle",fontSize:z&&V!==null?V.size:13,fontWeight:z?void 0:"bold",fill:d===null?"var(--color-text-muted)":"var(--color-text-primary)",children:[d??me,I&&d!==null&&n.jsx(jt,{size:z?7:6,figureSize:z&&V!==null?V.size:13})]})]}),A]})}const xn=u.div`
  display: block;
  max-width: 100%;
`;function Ar({rows:e,segment:t="filters",emptyLabel:r="Nothing matches the filter"}){const a=_t({segment:t}),o=e.filter(i=>a.matches(i.searchText));return n.jsx(St,{filter:a,children:o.length>0?n.jsx(Bt,{gap:"related",children:o.map(i=>n.jsx("div",{children:i.node},i.id))}):n.jsx(We,{children:r})})}function vn({lit:e,of:t,tone:r="neutral",label:a}){const o=e===null?"unknown":`${e} of ${t}`;return n.jsx(bn,{role:"img","aria-label":a===void 0?o:`${a} ${o}`,"data-level-bars":"",children:Array.from({length:t},(i,s)=>n.jsx(wn,{$fill:e!==null&&s<e?Q[r]:null,$height:(s+1)/t},s))})}const bn=u.span`
  display: inline-flex;
  align-items: flex-end;
  gap: var(--gap-signal-bars);
  height: 0.8em;
  flex: none;
`,wn=u.span`
  width: 0.22em;
  height: ${({$height:e})=>`${Math.round(e*100)}%`};
  background: ${({$fill:e})=>e??"transparent"};
  border: var(--border-width-hairline) solid ${({$fill:e})=>e??"var(--color-border-subtle)"};
`,yn="8px";function rt({percent:e,tone:t,fillColor:r,trackHeld:a=!1,fillHeld:o=!1,children:i,...s}){return n.jsxs($n,{"data-track-held":a?"":void 0,...s,children:[e!==null&&n.jsx(kn,{$tone:t,$fillColor:r,$held:o,"data-fill-held":o?"":void 0,style:{width:`${e}%`}}),a&&n.jsx(jn,{"data-track-hatch":"",style:{left:`${e??0}%`}}),i]})}const $n=u.div`
  width: 100%;
  border-radius: var(--radius-pill);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  overflow: hidden;
  /* Positioned for the fill only: this overflow rounds the fill's ends and would clip any mark drawn over it. */
  position: relative;
  height: ${yn};
`,jn=u.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  background-image: repeating-linear-gradient(
    -45deg,
    ${Q.warn} 0 1px,
    transparent 1px 4px
  );
  opacity: 0.55;
  pointer-events: none;
`,kn=u.div`
  height: 100%;
  border-radius: var(--radius-pill);
  transition: width var(--duration-slow) var(--ease-standard);
  /* A held reading dims the fill, not the hue and not the whole bar, so a label beside it stays readable. */
  ${({$held:e})=>e?"opacity: 0.55;":""}
  background: ${({$tone:e,$fillColor:t})=>t??Q[e]};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;function Er({label:e,value:t,capacity:r,format:a,tone:o="neutral",fillColor:i,valueLabel:s,valueLabelNode:c,layout:l="stacked",hideLabel:f=!1,wrapLabel:h=!1,statement:m=!1,reckoned:g=!1,...w}){const x=Ee(t,g),v=Ee(r,g),j=_n(x.figure,r===void 0?void 0:v.figure);if(j===null||!Number.isFinite(j))return f?null:n.jsx(lt,{layout:l,label:e,wrapLabel:h,display:n.jsx(Yt,{}),...w,children:n.jsx(rt,{percent:null,tone:o,"aria-hidden":"true"})});const F=Math.min(1,Math.max(0,j)),I={label:e,layout:l,hideLabel:f,wrapLabel:h,statement:m,pct:Math.round(F*100),tone:o,fillColor:i,trackHeld:v.reading?.state==="held"&&!ze(v.figure),fillHeld:x.reading?.state==="held"&&!ze(x.figure),...w},k=xe(1,ge(v.reading,v.figure,v.figure));if(r!==void 0)return n.jsx(Tt,{of:x.figure?.unit,format:a,children:n.jsx(Tn,{...I,value:t,capacity:r,shown:x,held:v,reckoned:g,endBounds:k,at:F,valueLabel:s,valueLabelNode:c})});const $=xe(F,ge(x.reading,x.figure,null));return n.jsx(st,{...I,bounds:$,endBounds:k,display:c??(s===void 0?n.jsx(J,{value:t,format:a,reckoned:g}):n.jsx(ot,{caption:le(t,g),children:s})),spoken:it(s===void 0?ee(x.figure,{format:a}):at(s,le(t,g)),$,k)})}function le(e,t=!1){const{held:r,caption:a}=te(e??null,{drawsReckoning:t});return r?a:null}function at(e,t){return t===null?e:`${e}, ${t}`}function ot({caption:e,children:t}){return e===null?n.jsx(n.Fragment,{children:t}):n.jsx(qe,{caption:e,children:t})}function Ee(e,t){return typeof e!="object"||e===null||!("state"in e)?{figure:e??null,reading:null}:{figure:(t?te(e,{drawsReckoning:!0}).shown:e.value)??null,reading:e}}function _n(e,t){return e===null||t===null||t!==void 0&&!t.isPositive()?null:(t===void 0?e:e.dividedBy(t)).magnitude}function ge(e,t,r){if(e===null||e.reckoning.status!=="available"||t===null)return null;const a=Ze(e.reckoning.band,t.unit);if(!a)return null;const o={loSaid:a.lo,hiSaid:a.hi,kind:a.kind};return r===null?{lo:ae(a.lo,0),hi:ae(a.hi,0),...o}:r.isPositive()?{lo:ae(a.lo.dividedBy(r),0),hi:ae(a.hi.dividedBy(r),0),...o}:null}function xe(e,t){return t===null?null:Ue(e,[t.lo,t.hi],Ke())?t:null}function it(e,t,r,a){const o=(s,c)=>{const l=ee(s.loSaid,a),f=ee(s.hiSaid,a);return`${c}with bands at ${l} and ${f}`},i=[t===null?null:o(t,""),r===null?null:o(r,"capacity ")].filter(s=>s!==null);return i.length===0?e:`${e}, ${i.join(", ")}`}function Sn(e){if(!Number.isFinite(e))return 0;const t=Math.min(1,Math.max(0,e));return Math.round(t*1e4)/100}function oe(e){const t=Sn(e),r=t<=0?0:t>=100?-2:-1;return{style:{left:`${t}%`,transform:`translateX(${r}px)`}}}function st({label:e,layout:t,hideLabel:r,wrapLabel:a,statement:o,pct:i,tone:s,fillColor:c,trackHeld:l,fillHeld:f,display:h,spoken:m,bounds:g,endBounds:w,...x}){return n.jsxs(lt,{layout:t,label:e,display:h,hideHead:r,wrapLabel:a,statement:o,...x,children:[n.jsx(rt,{percent:i,tone:s,fillColor:c,trackHeld:l,fillHeld:f,role:"meter","aria-label":e,"aria-valuenow":i,"aria-valuemin":0,"aria-valuemax":100,"aria-valuetext":m}),(g!==null||w!==null)&&n.jsxs(In,{"aria-hidden":"true",children:[g!==null&&n.jsxs(n.Fragment,{children:[n.jsx(ie,{"data-bound":"lo",...oe(g.lo)}),n.jsx(ie,{"data-bound":"hi",...oe(g.hi)})]}),w!==null&&n.jsxs(n.Fragment,{children:[n.jsx(ie,{"data-end-bound":"lo",...oe(w.lo)}),n.jsx(ie,{"data-end-bound":"hi",...oe(w.hi)})]})]})]})}function lt({rowAction:e,layout:t,label:r,display:a,hideHead:o=!1,wrapLabel:i=!1,statement:s=!1,children:c,...l}){return o?n.jsxs(ue,{$row:!1,...l,children:[n.jsx(fe,{$row:!1,children:c}),s&&n.jsx(En,{"data-meter-part":"statement",children:a})]}):t==="row"?n.jsxs(ue,{$row:!0,"data-meter-row":"",...l,children:[n.jsx(Ce,{"data-meter-part":"label",children:r}),n.jsx(fe,{$row:!0,"data-meter-part":"bar",children:c}),n.jsxs(Be,{$row:!0,$hasAction:e!=null,"data-meter-part":"figure",children:[a,e&&n.jsx(An,{children:e})]})]}):n.jsxs(ue,{$row:!1,...l,children:[n.jsxs(Fn,{children:[n.jsx(Ce,{$wrap:i,children:r}),n.jsx(Be,{$row:!1,children:a})]}),n.jsx(fe,{$row:!1,children:c})]})}function Tn({value:e,capacity:t,shown:r,held:a,at:o,valueLabel:i,valueLabelNode:s,reckoned:c,...l}){const f=i===void 0,h=Me(f?r.figure:void 0),m=Me(f?a.figure:void 0),g=h??m??{},w=le(e,c)??le(t,c),x=s??(i!==void 0?n.jsx(ot,{caption:w,children:i}):l.layout==="row"?n.jsxs(Cn,{$marked:l.fillHeld||l.trackHeld,children:[n.jsx(J,{value:e,hideUnitInGroup:!0,reckoned:c})," / ",n.jsx(J,{value:t,reckoned:c}),(l.fillHeld||l.trackHeld)&&n.jsx(Mt,{"aria-hidden":"true","data-held-mark":""})]}):n.jsxs(n.Fragment,{children:[n.jsx(J,{value:e,reckoned:c})," / ",n.jsx(J,{value:t,reckoned:c})]})),v=i===void 0?`${ee(r.figure,g)} of ${ee(a.figure,g)}`:at(i,w),j=xe(o,ge(r.reading,r.figure,a.figure));return n.jsx(st,{...l,display:x,spoken:it(v,j,l.endBounds,g),bounds:j})}const ve=48;function Ir({children:e,...t}){const r=p.useRef(null);return p.useLayoutEffect(()=>{const a=r.current;if(!a||typeof ResizeObserver>"u")return;const o=()=>{a.clientWidth!==0&&a.toggleAttribute("data-figures-below",!Mn(a))};let i=0;const s=()=>{cancelAnimationFrame(i),i=requestAnimationFrame(o)},c=new ResizeObserver(s),l=()=>{c.disconnect(),c.observe(a);for(const h of ct(a))c.observe(h)},f=new MutationObserver(l);return f.observe(a,{childList:!0,subtree:!0}),l(),o(),()=>{cancelAnimationFrame(i),c.disconnect(),f.disconnect()}},[]),n.jsx(zn,{ref:r,...t,children:e})}const Cr=u.div.attrs({"data-meter-row-group":""})`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  row-gap: var(--gap-meter-rows);
  min-width: 0;

  & > * {
    grid-column: 1 / -1;
    min-width: 0;
  }
`;function ct(e){return Array.from(e.querySelectorAll(':scope > [data-meter-row] > [data-meter-part="label"], :scope > [data-meter-row] > [data-meter-part="figure"], :scope > [data-meter-row-group] > [data-meter-row] > [data-meter-part="label"], :scope > [data-meter-row-group] > [data-meter-row] > [data-meter-part="figure"]'))}function Mn(e){const t=ct(e);if(t.length===0)return!0;let r=0,a=0;for(const l of t)l.dataset.meterPart==="label"?r=Math.max(r,Rn(l)):a=Math.max(a,l.scrollWidth);const o=getComputedStyle(e),i=l=>Number.parseFloat(l)||0,s=i(o.columnGap),c=e.clientWidth-i(o.paddingLeft)-i(o.paddingRight);return r+s+ve+s+a<=c}function Rn(e){const t=e.style.whiteSpace;e.style.whiteSpace="nowrap";const r=e.scrollWidth;return e.style.whiteSpace=t,r}const zn=u.div`
  display: grid;
  grid-template-columns:
    minmax(min-content, max-content)
    minmax(${ve}px, 1fr)
    max-content;
  gap: var(--gap-meter-columns);
  width: 100%;

  & > * {
    grid-column: 1 / -1;
    min-width: 0;
  }

  & > [data-meter-row],
  & > [data-meter-row-group] > [data-meter-row] {
    display: grid;
    grid-template-columns: subgrid;
    column-gap: normal;
  }

  & > [data-meter-row] > [data-meter-part="label"],
  & > [data-meter-row-group] > [data-meter-row] > [data-meter-part="label"] {
    white-space: normal;
  }

  &[data-figures-below] {
    grid-template-columns:
      minmax(min-content, max-content)
      minmax(${ve}px, 1fr);
  }

  &[data-figures-below] > [data-meter-row] > [data-meter-part="bar"],
  &[data-figures-below]
    > [data-meter-row-group]
    > [data-meter-row]
    > [data-meter-part="bar"] {
    grid-column: 2 / -1;
  }

  &[data-figures-below] > [data-meter-row] > [data-meter-part="figure"],
  &[data-figures-below]
    > [data-meter-row-group]
    > [data-meter-row]
    > [data-meter-part="figure"] {
    grid-column: 1 / -1;
  }
`,Ie="1px",ue=u.div`
  display: flex;
  width: 100%;
  min-width: 0;
  ${({$row:e})=>e?D`
          flex-direction: row;
          flex-wrap: wrap;
          align-items: center;
          column-gap: var(--gap-meter-columns);
          row-gap: var(--gap-caption);
        `:D`
          flex-direction: column;
          gap: var(--gap-caption);
        `}
`,Fn=u.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--gap-label-value);
  min-width: 0;
  /* The value may drop to its own line at narrow widths rather than crushing the label. */
  flex-wrap: wrap;
`,Ce=u.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: calc(0.06em * var(--tracking-scale));
  ${({$wrap:e})=>e?"overflow-wrap: anywhere;":"white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"}
  /* Never shrinks below the name: overflow hidden zeroes a flex item's automatic minimum size. */
  flex: 0 0 auto;
  max-width: 100%;
`,Be=u.span`
  font-size: ${({$row:e})=>e?"var(--font-size-compact)":"var(--font-size-value)"};
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  flex: 0 0 auto;
  /* Pins the value to the trailing edge on the shared line and when it wraps to its own. */
  margin-left: auto;
  max-width: 100%;
  overflow: ${({$hasAction:e})=>e?"visible":"hidden"};
  text-overflow: ellipsis;
  /* Room for the held mark Unit draws outside this box, reserved unconditionally so a quiet channel causes no reflow. */
  padding-right: max(0.44em, var(--inset-meter-mark));
`,An=u.span`
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
`,En=u.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,In=u.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,fe=u.div`
  position: relative;
  ${({$row:e})=>e?D`
          flex: 1 1 28px;
          min-width: 28px;
        `:""}
`,Cn=u(Rt)`
  /* The pair's own mark reserves the room; the figures inside it carry none. */
  &::after {
    content: ${({$marked:e})=>e?'""':"none"};
  }
  & > span > [data-held-mark] {
    display: none;
  }
  & > span::after {
    content: none;
  }
`,ie=u.div`
  position: absolute;
  top: ${Ie};
  bottom: ${Ie};
  width: 2px;
  background: var(--color-text-primary);
  /* Inset and outset, so the mark keeps an edge against a light or saturated fill on either side of its end. */
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--color-shadow) 55%, transparent),
    inset 0 0 0 0.5px color-mix(in srgb, var(--color-shadow) 35%, transparent);
  opacity: 0.62;
  pointer-events: none;
`,Bn=u.div`
  display: ${({$size:e})=>e==="hero"?"flex":"inline-flex"};
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.04em * var(--tracking-scale));
  color: ${({$tone:e})=>we[e]};
  ${({$size:e})=>e==="hero"?D`
          flex: 1;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: var(--gap-tiny-content);
          text-align: center;
          /* A fluid size off the type scale, with a line height tuned to it so descenders do not clip. */
          font-size: clamp(20px, 6vw, 38px);
          line-height: 1.05;
          min-width: 0;
        `:D`
          align-items: baseline;
          gap: var(--gap-value-tag);
          /* Display tier: the type scale stops at lg, so this stays literal. */
          font-size: 22px;
        `}
`;function Br({size:e="inline",tone:t="neutral",...r}){return n.jsx(Bn,{$size:e,$tone:t,...r})}const Or=u.span`
  font-size: var(--font-size-caption);
  font-weight: 400;
  letter-spacing: calc(0.05em * var(--tracking-scale));
  color: var(--color-text-muted);
  text-transform: uppercase;
`,Oe=p.forwardRef(function(t,r){if(t.command!==void 0)return n.jsx(zt,{...t});const{pressed:a=!1,tone:o="go",size:i="md",type:s="button","aria-pressed":c,command:l,...f}=t;return n.jsx(Ye,{ref:r,type:s,tone:a?o:void 0,size:i,pressed:a,"aria-pressed":c??a,...f})});function Le(e,t,r,a){const o=t-e;if(o===0){const i=(r+a)/2;return()=>i}return i=>r+(i-e)/o*(a-r)}function On(e,t,r,a){return e.map((o,i)=>`${i===0?"M":"L"}${r(o).toFixed(2)},${a(t[i]).toFixed(2)}`).join(" ")}function Ln({values:e,width:t,height:r,color:a="var(--color-text-primary)",strokeWidth:o=1.5,yDomain:i,showZeroBaseline:s=!1,background:c=!0,"aria-label":l="Trend sparkline"}){const f=p.useMemo(()=>e.filter($=>Number.isFinite($)),[e]),h=`sparkline-fill-${p.useId().replace(/:/g,"")}`,m=p.useMemo(()=>{if(i)return i;if(f.length===0)return[0,1];let $=f[0],T=f[0];for(const A of f)A<$&&($=A),A>T&&(T=A);if($===T){const A=Math.abs($)>0?Math.abs($)*.01:1;return[$-A,T+A]}return[$,T]},[i,f]);if(t<=0||r<=0||f.length<2)return n.jsx("svg",{width:Math.max(0,t),height:Math.max(0,r),role:"img","aria-label":l,style:{display:"block"},children:n.jsx("title",{children:l})});const g=o/2,w=f.map(($,T)=>T),x=Le(0,f.length-1,0,t),v=Le(m[0],m[1],r-g,g),j=On(w,f,x,v),F=`${j} L ${t},${r} L 0,${r} Z`,I=s&&m[0]<=0&&m[1]>=0,k=I?v(0):null;return n.jsxs("svg",{width:t,height:r,role:"img","aria-label":l,style:{display:"block"},children:[n.jsx("title",{children:l}),c&&n.jsx("defs",{children:n.jsxs("linearGradient",{id:h,x1:"0",y1:"0",x2:"0",y2:"1",children:[n.jsx("stop",{offset:"0%",stopColor:a,stopOpacity:"0.25"}),n.jsx("stop",{offset:"100%",stopColor:a,stopOpacity:"0.02"})]})}),I&&k!==null&&n.jsx("line",{x1:0,y1:k,x2:t,y2:k,stroke:"var(--color-border-subtle)",strokeWidth:1}),c&&n.jsx("path",{d:F,fill:`url(#${h})`,stroke:"none"}),n.jsx("path",{d:j,stroke:a,strokeWidth:o,fill:"none",strokeLinejoin:"round",strokeLinecap:"round"})]})}function Lr({size:e=12,thickness:t=2,color:r="var(--color-accent-fg)","aria-label":a="Loading",...o}){return n.jsx(Hn,{...o,role:"status","aria-label":a,$size:e,$thickness:t,$color:r})}const Pn=De`
  to { transform: rotate(360deg); }
`,Hn=u.span`
  display: inline-block;
  width: ${({$size:e})=>`${e}px`};
  height: ${({$size:e})=>`${e}px`};
  border-radius: var(--radius-circle);
  border: ${({$thickness:e})=>`${e}px`} solid
    var(--color-border-subtle);
  border-top-color: ${({$color:e})=>e};
  flex-shrink: 0;
  @media (prefers-reduced-motion: no-preference) {
    /* Off the motion scale: continuous rotation, not a UI transition. */
    animation: ${Pn} 700ms linear infinite;
  }
`,dt=240,Nn=8;function Dn(e,t){if(e<=0||t<2)return!1;const r=t*dt+(t-1)*Nn;return e>=r}function Pr({tabs:e,activeId:t,onChange:r,expandWhenRoomy:a=!1,"aria-label":o,"aria-labelledby":i,className:s}){const c=p.useId(),l=p.useMemo(()=>e.map((d,y)=>({...d,id:d.id??`tab-${y}`})),[e]),f=t!==void 0,[h,m]=p.useState(()=>t??l[0]?.id??""),g=f?t:h,w=l.find(d=>d.id===g),x=w&&!w.disabled?w:l.find(d=>!d.disabled)??w??l[0],v=p.useCallback(d=>{f||m(d),r?.(d)},[f,r]),j=p.useMemo(()=>l.filter(d=>!d.disabled),[l]),{ref:F,size:I}=Ft({w:0,h:0}),k=a&&Dn(I.w,j.length),$=p.useRef(new Map),T=p.useRef(null),A=p.useRef(null),[W,P]=p.useState(!1),[R,q]=p.useState(null),E=p.useCallback(d=>{T.current=d,q(d)},[]),Y=At(R);p.useLayoutEffect(()=>{const d=T.current;if(!d)return;const y=()=>{P(z=>{z||(A.current=d.scrollWidth);const S=A.current;return S==null?!1:S>d.clientWidth})};y();const _=new ResizeObserver(y);return _.observe(d),()=>_.disconnect()},[k,l.length]);const H=nn(()=>T.current,()=>x?$.current.get(x.id):void 0,`${x?.id}|${l.length}|${k}`),N=p.useCallback((d,y)=>{const _=l.length;for(let z=1;z<=_;z++){const S=l[((d+y*z)%_+_)%_];if(!(!S||S.disabled)){v(S.id),$.current.get(S.id)?.focus();return}}},[l,v]),G=p.useCallback(d=>{const y=l.findIndex(_=>_.id===x?.id);if(!(y<0))switch(d.key){case"ArrowRight":case"ArrowDown":d.preventDefault(),N(y,1);break;case"ArrowLeft":case"ArrowUp":d.preventDefault(),N(y,-1);break;case"Home":d.preventDefault(),N(-1,1);break;case"End":d.preventDefault(),N(l.length,-1);break}},[l,x?.id,N]);return k?n.jsx(Pe,{ref:F,"data-tabs-root":"",className:s,children:n.jsx(Et,{minColWidth:`${dt}px`,align:"start",gap:"related-comfortable",children:j.map(d=>n.jsxs(Xe,{children:[n.jsxs(Ot,{as:"h3",$rule:!0,children:[d.label,d.indicator&&n.jsxs(n.Fragment,{children:[n.jsx(He,{"aria-hidden":"true"}),n.jsx(pe,{children:", needs attention"})]})]}),d.content]},d.id))})}):n.jsxs(Pe,{ref:F,"data-tabs-root":"",className:s,children:[n.jsxs(Wn,{children:[n.jsx(Gn,{ref:E,children:n.jsxs(Un,{role:"tablist","aria-label":o,"aria-labelledby":i,children:[H&&n.jsx(Kn,{"aria-hidden":"true",style:{left:H.left,width:H.width}}),l.map(d=>{const y=d.id===x?.id;return n.jsxs(qn,{ref:_=>{_?$.current.set(d.id,_):$.current.delete(d.id)},role:"tab",type:"button",id:`${c}${d.id}-tab`,"aria-selected":y,"aria-controls":`${c}${d.id}-panel`,"aria-describedby":d.indicator?`${c}${d.id}-attention`:void 0,tabIndex:y?0:-1,disabled:d.disabled,$active:y,onClick:()=>v(d.id),onKeyDown:G,$compact:W,children:[d.label,d.indicator&&n.jsxs(n.Fragment,{children:[n.jsx(He,{"aria-hidden":"true"}),n.jsx("span",{id:`${c}${d.id}-attention`,hidden:!0,children:"Needs attention"})]})]},d.id)})]})}),n.jsx(Re,{$position:"left",$visible:Y.left}),n.jsx(Re,{$position:"right",$visible:Y.right})]}),x&&n.jsx(Yn,{role:"tabpanel",id:`${c}${x.id}-panel`,"aria-labelledby":`${c}${x.id}-tab`,children:x.content})]})}const Pe=u.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-tabs-panel);
  /* Fills the panel and constrains children, so a flex:1 tab body can scroll. */
  flex: 1;
  min-height: 0;
`,Wn=u.div`
  position: relative;
  margin-inline: calc(-1 * var(--bleed-inline));
`,Gn=u.div`
  display: flex;
  padding-inline: var(--bleed-inline);
  overflow-x: auto;
  overflow-y: hidden;
  /* Native scrollbar hidden: the edge glows show scroll state. */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
`,Un=u.div`
  position: relative;
  flex: 1 0 auto;
  display: flex;
  gap: var(--gap-tab);
  background: var(--color-surface-sunken);
  border-radius: var(--radius-pill);
  padding: var(--inset-tab-track);
  flex-wrap: nowrap;
`,Kn=u.span`
  position: absolute;
  top: var(--inset-tab-track);
  bottom: var(--inset-tab-track);
  border-radius: var(--radius-pill);
  background: var(--color-accent-bg);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--color-shadow) 35%, transparent);
  ${an()}
`,He=u.span`
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-left: var(--gap-trailing-mark);
  vertical-align: middle;
  border-radius: var(--radius-circle);
  background: var(--color-warn-mark);
`,qn=u.button`
  /* Transparent: the blob behind it is the selected background. */
  background: transparent;
  border: none;
  /* Lifts the label over the blob by DOM order, no z-index involved. */
  position: relative;
  /* Tabs never shrink: a short label losing its word is worse than a long one continuing offscreen behind the overflow glow. */
  flex: 0 0 auto;
  white-space: nowrap;
  /* Inverts on the accent blob, where primary text fails contrast. */
  color: ${({$active:e})=>e?"var(--color-text-inverse)":"var(--color-text-faint)"};
  cursor: pointer;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-bold);
  text-transform: uppercase;
  border-radius: var(--radius-pill);
  /* Compact gives back the inset and tracking, never the label. Plain concatenation: a nested template literal breaks the parse. */
  ${({$compact:e})=>e?"padding: var(--inset-tab-compact);letter-spacing: calc(0.04em * var(--tracking-scale));":"padding: var(--inset-control);letter-spacing: calc(0.12em * var(--tracking-scale));"}
  /* The label gives under the press, the only feedback a tab gets on touch. */
  transition: transform var(--duration-fast) var(--ease-standard);

  &:active:not(:disabled) {
    transform: scale(0.96);
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
    &:active:not(:disabled) {
      transform: none;
    }
  }

  /* Only an unselected tab takes the primary text colour under hover: on the accent blob that colour measures 1.2:1, so the selected tab keeps its inverse label. */
  @media (hover: hover) {
    &:hover:not(:disabled):not([aria-selected="true"]) {
      color: var(--color-text-primary);
    }
  }

  /* Present but inert: legible enough to say what is missing, and the cursor says it will not respond. */
  &:disabled {
    cursor: not-allowed;
    opacity: 0.4;
  }

  ${It}

  @media (pointer: coarse) {
    min-height: var(--touch-target);
    /* Compact still applies on touch: a tab scrolled half out of view is a smaller target, not a bigger one. */
    ${({$compact:e})=>e?"padding: var(--inset-tab-compact-touch);":"padding: var(--inset-control-touch);"}
  }
`,Yn=u.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;function Vn(e){return e===null||!e.capacity.isPositive()?null:e.amount.dividedBy(e.capacity).magnitude}const be={w:5,h:4},Xn=8,Zn=7;function Hr(e,t){return e===void 0||t===void 0?"normal":e<be.w||t<be.h?"tiny":e<Xn||t<Zn?"small":"normal"}const ut=1.6,Qn=1/ut;function Nr(e,t){if(e===void 0||t===void 0||t===0)return{shape:"square",aspect:1};const r=e/t;return r>=ut?{shape:"landscape",aspect:r}:r<=Qn?{shape:"portrait",aspect:r}:{shape:"square",aspect:r}}function Dr({title:e,essentials:t,equalRows:r=!1}){const a=r?void 0:t[0],o=r?t:t.slice(1),{rowsRef:i,drawn:s}=Jn(o),c=t.some(m=>m.urgent!==void 0),l=a!==void 0&&o.length===0&&a.label.toUpperCase()===e.toUpperCase(),f=a?.value!=null&&a.gauge?.style==="arc"?a.gauge:void 0,h=f!==void 0;return n.jsx(Ct,{panelTitle:e,fitToSize:!0,hoverTitle:!0,panelTrend:a?.trend===void 0?void 0:({w:m,h:g})=>n.jsx(Ln,{values:a.trend??[],width:m,height:g,"aria-label":`${a.label} trend`}),sections:n.jsxs(Xe,{full:!0,children:[n.jsx(he,{visuallyHidden:!0,children:dr(t.filter(m=>m.urgent!==!0))}),c&&n.jsx(he,{visuallyHidden:!0,assertive:!0,additionsOnly:!0,children:ur(t).map(m=>n.jsx(p.Fragment,{children:`${m}. `},m))}),a!==void 0&&n.jsxs(fr,{"data-tiny-essential":"",children:[l||h?n.jsx(pe,{as:"dt",children:a.label}):n.jsx(Ne,{children:a.label}),a.value!=null&&f!==void 0?n.jsx(or,{essential:a,gauge:f}):a.gauge===void 0?n.jsx(ft,{$tone:a.tone??"neutral",children:n.jsx(se,{essential:a})}):n.jsxs(hr,{$tone:a.tone??"neutral",children:[n.jsx(pr,{children:n.jsx(se,{essential:a})}),n.jsx(ar,{essential:a,gauge:a.gauge})]})]}),o.length>0&&n.jsxs(xr,{ref:i,$equal:r,children:[o.slice(0,s).map(m=>n.jsxs(vr,{"data-tiny-essential":"",$equal:r,children:[n.jsx(Ne,{children:m.label}),n.jsx(br,{$tone:m.tone??"neutral",children:n.jsx(se,{essential:m})})]},m.label)),o.slice(s).map(m=>n.jsxs(pe,{as:"div",children:[n.jsx("dt",{children:m.label}),n.jsx("dd",{children:m.control===void 0?n.jsx(se,{essential:m}):m.control.label})]},m.label))]})]})})}function Jn(e){const t=p.useRef(null),[r,a]=p.useState(e.length),[o,i]=p.useState(0),s=e.map(c=>`${c.label}\0${c.word??er(c.value)}`).join("");return p.useLayoutEffect(()=>{a(e.length)},[s,o,e.length]),p.useLayoutEffect(()=>{const c=t.current?.closest("[data-panel-fit-body]"),l=c?.firstElementChild;!c||!l||r===0||tr(l)>c.clientHeight&&a(r-1)}),p.useLayoutEffect(()=>{const c=t.current?.closest("[data-panel-fit-body]");if(!c||typeof ResizeObserver>"u")return;let l=c.clientHeight;const f=new ResizeObserver(()=>{c.clientHeight!==l&&(l=c.clientHeight,i(h=>h+1))});return f.observe(c),()=>f.disconnect()},[]),{rowsRef:t,drawn:r}}function er(e){try{return JSON.stringify(e)??""}catch{return String(e)}}function tr(e){const t=[],r=[];for(const a of Array.from(e.querySelectorAll("[data-tiny-essential]"))){const o=a.getBoundingClientRect();t.push(o.top),r.push(o.bottom)}return t.length===0?0:Math.max(...r)-Math.min(...t)}function se({essential:e}){const{control:t}=e;if(t?.command!==void 0){const{command:r}=t;return"kind"in r&&r.kind==="value"?n.jsx(Oe,{size:"sm",command:r,state:t.active,name:t.title,unavailable:t.disabled?t.hint??t.title:null,tip:t.hint??t.title,"aria-label":t.title,children:()=>t.label}):n.jsx(Ye,{size:"sm",command:r,pressed:t.active,unavailable:t.disabled?t.hint??t.title:null,tip:t.hint??t.title,"aria-label":t.title,blockedAriaLabel:t.title,children:t.label})}return t!==void 0?n.jsx(Ge,{text:t.hint??t.title,children:n.jsx(Oe,{size:"sm",pressed:t.active,disabled:t.disabled,onClick:t.onPress,marked:t.held===void 0?null:{kind:"held",caption:t.held},"aria-label":t.title,children:t.label})}):n.jsxs(n.Fragment,{children:[e.level!==void 0&&n.jsx(vn,{lit:e.level.lit,of:e.level.of,tone:e.tone,label:e.label}),e.word!==void 0?e.word:n.jsx(rr,{essential:e})]})}function nr(e,t){return typeof e=="object"&&e!==null&&"state"in e?{...e,value:t.abs()}:t.abs()}function rr({essential:e}){const{mark:t,value:r,decimals:a}=e,{held:o,shown:i}=te(r),s=e.signed===!0&&i?.isFinite()===!0,c=s&&a!==void 0&&Math.abs(i.valueOf())<.5*10**-a,l=s&&(c||!i.isNegative())?"+":"",f=c?nr(r,i):r,h=n.jsxs(n.Fragment,{children:[l,n.jsx(J,{value:f,decimals:a,scale:"compact",elsewhere:t?.elsewhere===!0&&(o||t.kind===void 0)?t.caption:void 0})]});return t===void 0||o||t.kind===void 0?h:n.jsx(qe,{kind:t.kind,elsewhere:t.elsewhere,caption:t.caption,children:h})}function ar({essential:e,gauge:t}){const{shown:r,held:a}=te(e.value),o=s=>Vn({amount:s.max(t.min).min(t.max).minus(t.min),capacity:t.max.minus(t.min)})??0,i=r==null?null:o(r);return n.jsxs(gr,{"aria-hidden":"true","data-tiny-gauge":"","data-held":a?"":void 0,viewBox:"0 0 100 1",preserveAspectRatio:"none",children:[(t.bands??[]).map(s=>n.jsx("rect",{x:o(s.from)*100,y:0,width:(o(s.to)-o(s.from))*100,height:1,fill:Q[s.tone],opacity:.35},`${o(s.from)}-${o(s.to)}`)),i!==null&&n.jsx("rect",{"data-tiny-gauge-fill":"",x:0,y:0,width:i*100,height:1,fill:Q[e.tone??"neutral"],opacity:a?.55:1})]})}function or({essential:e,gauge:t}){const{ref:r,room:a}=ir(),o=Math.min(a.w,sr),i=Math.min(a.h-lr,Math.round(o/2)+cr),s=e.value;if(s==null)return null;const c=te(s).shown;return n.jsx(mr,{ref:r,children:n.jsx(gn,{startAngle:-90,sweep:180,value:s,min:t.min,max:t.max,zones:(t.bands??[]).map(l=>({from:l.from,to:l.to,color:Q[l.tone]})),width:o,height:i,readout:"large","aria-label":c==null?e.label:`${e.label} ${Ve(c)}`})})}function ir(){const e=p.useRef(null),[t,r]=p.useState({w:200,h:110});return p.useLayoutEffect(()=>{const a=e.current?.closest("[data-panel-fit-body]"),o=a?.closest("[data-panel-body]");if(!a||!o||typeof ResizeObserver>"u")return;const i=()=>{const c=getComputedStyle(o),l=getComputedStyle(a),f=o.clientWidth-Number.parseFloat(c.paddingLeft)-Number.parseFloat(c.paddingRight),h=o.clientHeight-Number.parseFloat(c.paddingTop)-Number.parseFloat(c.paddingBottom)-Number.parseFloat(l.marginTop)-Number.parseFloat(l.marginBottom);f>0&&h>0&&r({w:Math.floor(f),h:Math.floor(h)})};i();const s=new ResizeObserver(i);return s.observe(o),()=>s.disconnect()},[]),{ref:e,room:t}}const sr=280,lr=16,cr=40;function dr(e){return e.filter(t=>t.word!==void 0).map(t=>`${t.label} ${t.word}`).join(", ")}function ur(e){return e.filter(t=>t.urgent===!0&&t.word!==void 0).map(t=>`${t.label} ${t.word}`)}function Wr(e,t,r){if(e.tiny===void 0||t===void 0||r===void 0)return!1;const a=e.minSize??be;return t<a.w||r<a.h}function Gr(e){return e.tiny!==void 0?Lt:e.minSize}const fr=u.dl`
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: var(--gap-tiny-content);
  margin: 0;
  min-width: 0;
`,ft=u.dd`
  display: inline-flex;
  align-items: baseline;
  gap: var(--gap-figure-parts);
  margin: 0;
  /* Sized against the tile, which the fit body makes a query container. */
  font-size: clamp(
    var(--font-size-lg),
    20cqw,
    calc(var(--font-size-lg) * 2)
  );
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-tight);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: ${({$tone:e})=>we[e]};
`,hr=u(ft)`
  flex-direction: column;
  align-items: stretch;
  gap: var(--gap-caption);
  line-height: var(--line-height-flush);
`,pr=u.span`
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  gap: var(--gap-figure-parts);
`,mr=u.dd`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
`,gr=u.svg`
  display: block;
  width: 100%;
  height: var(--size-tiny-gauge);
`,Ne=u.dt`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  white-space: nowrap;
`,xr=u.dl`
  ${({$equal:e})=>e?D`
          display: grid;
          grid-template-columns: auto auto;
          justify-content: space-between;
          /* The section around the rows shrinks to its content, so the rows take the tile's width from the fit body, which is the query container. */
          min-width: 100cqw;
          align-items: baseline;
          column-gap: var(--gap-label-value-tight);
          row-gap: var(--gap-related-packed);
        `:D`
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--gap-row-wrap);
        `}
  margin: 0;
  max-width: 100%;
`,vr=u.div`
  ${({$equal:e})=>e?D`
          display: grid;
          grid-template-columns: subgrid;
          grid-column: 1 / -1;
          align-items: baseline;
          white-space: nowrap;
        `:D`
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: baseline;
          column-gap: var(--gap-label-value-tight);
        `}
  max-width: 100%;
`,br=u.dd`
  display: inline-flex;
  justify-content: flex-end;
  align-items: baseline;
  gap: var(--gap-figure-parts);
  margin: 0;
  font-size: var(--font-size-value);
  font-weight: var(--font-weight-bold);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: ${({$tone:e})=>we[e]};
`;export{Dt as C,Fr as D,Ar as F,vn as L,Er as M,Yt as N,Br as R,Ln as S,dt as T,Ir as a,Or as b,Lr as c,Rr as d,zr as e,Pr as f,Oe as g,gn as h,Cr as i,be as j,Dr as k,Pt as l,Nt as m,Hr as n,Nr as o,Gr as p,Ht as q,Fe as r,Dn as s,Wr as t,nn as u,an as v};
