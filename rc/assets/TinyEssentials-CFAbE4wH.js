import{j as n}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import f,{css as B,keyframes as Ve}from"./ext-styled-components-DeiMR9EC.js";import{E as qe,c0 as Tt,ba as Rt,bK as At,b6 as X,c1 as Mt,bb as de,ab as le,c2 as Ft,b8 as Ye,b7 as Et,bM as Xe,c3 as zt,c4 as It,c5 as Ct,aV as Pt,b9 as ke,c6 as Qe,I as Ot,b_ as Bt,bS as Lt,bI as Ze,bA as Je,c7 as Nt,aF as Dt,c8 as Me,bH as Fe,bP as Ht,au as Wt,bd as Gt,bc as ee,c9 as Ee,aT as Kt,az as et,ca as Ut,cb as $e,cc as Vt,cd as qt,ce as Yt,e as tt,a6 as Xt,cf as Qt,ax as Zt,a2 as me,cg as ze,ch as Jt,P as en}from"./Modal-isEOH7ka.js";import{r as g}from"./ext-react-C0MU9AHG.js";import{N as ge,r as Q,T as nt,B as te,d as tn,i as nn,S as rt,g as rn}from"./contributionsRead-2u5ILcgG.js";import{af as at,gz as Ie,ei as ae,em as an}from"./provider-arc-N_zEKoeU.js";import"./ksp-enum-names-L2frfAZo.js";import"./logger-2_QM1wvD.js";import"./use-command-u_qDgQ3n.js";function ot(e,t){if(!t)return!0;const r=t.toLowerCase();return(e.label??e.key).toLowerCase().includes(r)||e.key.toLowerCase().includes(r)}function on(e,t,r=ot){return e.filter(a=>r(a,t))}function sn(e,t="Other"){const r=new Map;for(const a of e){const o=a.group??t;let l=r.get(o);l||(l=[],r.set(o,l)),l.push(a)}return[...r.entries()].sort(([a],[o])=>a.localeCompare(o))}function ln(e){return e.flatMap(([,t])=>t)}function Ce(e,t,r){return r===0?-1:Math.max(0,Math.min(e+t,r-1))}function cn({id:e,groups:t,flatOptions:r,activeIndex:a,selectedKey:o,getOptionId:l,onHoverIndex:s,onSelectKey:c,renderItem:i,emptyLabel:h="No matches","aria-label":p,placement:m="below"}){return n.jsx(dn,{role:"listbox",id:e,"aria-label":p,$placement:m,onMouseDown:u=>u.preventDefault(),children:r.length===0?n.jsx(qe,{layout:"fill",children:h}):t.map(([u,b],v)=>n.jsxs(un,{role:"group","aria-labelledby":`${e}-group-${v}`,children:[n.jsx(fn,{id:`${e}-group-${v}`,"aria-hidden":"true",children:u}),b.map(x=>{const j=r.indexOf(x),_=j===a;return n.jsx(pn,{id:l(x.key),role:"option","aria-selected":_,$active:_,$selected:x.key===o,onPointerDown:T=>{T.preventDefault(),c(x.key)},onMouseEnter:()=>s(j),children:i?i(x):x.label??x.key},x.key)})]},u))})}const dn=f.div`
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
`,un=f.div``,fn=f.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  padding: var(--inset-menu-group-label);
  position: sticky;
  top: 0;
  background: var(--color-surface-raised);
`;function hn(e,t){return e?"background: var(--color-surface-panel);":t?Tt("go"):"background: transparent;"}const pn=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--inset-menu-item);
  cursor: pointer;
  ${({$active:e,$selected:t})=>hn(e,t)}
  /* Focus stays on the input, so the highlighted option carries the focus colour as an inset bar. */
  box-shadow: ${({$active:e})=>e?"inset 3px 0 0 var(--color-focus)":"none"};

  &:hover {
    background: var(--color-surface-panel);
  }

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`;function mn(){return n.jsx(Rt,{level:"muted",children:ge})}function ra({tone:e,children:t,live:r=!1,pulse:a,...o}){const l=r?{role:"status","aria-live":"polite"}:{};return n.jsxs(gn,{"data-tone":e,...l,...o,children:[n.jsx(xn,{"data-tone":e,$pulse:a,"aria-hidden":"true"}),n.jsx(bn,{children:t})]})}const gn=f.div`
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

  border-color: ${({"data-tone":e})=>At(e)};
`,vn=Ve`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
`,xn=f.span`
  width: 8px;
  height: 8px;
  border-radius: var(--radius-circle);
  flex-shrink: 0;

  background: ${({"data-tone":e})=>X[e]};

  /* A looping pulse needs its own reduced-motion guard; the 1s/2s periods encode connection state. */
  ${({$pulse:e})=>e?B`
          @media (prefers-reduced-motion: no-preference) {
            animation: ${vn} ${e==="fast"?"1s":"2s"}
              var(--ease-emphasis) infinite;
          }
        `:""}
`,bn=f.span`
  color: var(--color-text-primary);
  line-height: var(--line-height-body);
`;function aa(e){return e.command?n.jsx(yn,{...e,command:e.command}):n.jsx(wn,{...e})}function wn({checked:e,onChange:t,label:r,disabled:a,id:o,"aria-label":l}){return n.jsxs(it,{$disabled:a,children:[n.jsx(st,{type:"checkbox",id:o,checked:e,disabled:a,onChange:s=>t(s.target.checked),"aria-label":r?void 0:l}),n.jsx(je,{$checked:e,$disabled:a,children:n.jsx(lt,{$checked:e,$disabled:a})}),r&&n.jsx(ct,{children:r})]})}function yn({command:e,state:t,unavailable:r,label:a,id:o,"aria-label":l}){const s=Mt({command:e,unavailable:r}),c=t===!0,i=typeof t=="boolean";return n.jsx(de,{text:s.tip,children:n.jsxs(it,{$disabled:s.inert,children:[n.jsx(st,{type:"checkbox",id:o,checked:c,"aria-disabled":s.inert||void 0,onChange:()=>{i&&s.send(!t)},"aria-label":a?void 0:l}),n.jsx(je,{$checked:c,$disabled:s.inert,...s.edge,children:n.jsx(lt,{$checked:c,$disabled:s.inert})}),a&&n.jsx(ct,{children:a}),n.jsx(kn,{"aria-hidden":"true",children:s.word}),n.jsx(le,{visuallyHidden:!0,children:s.announce})]})})}const it=f.label`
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
`,je=f.div`
  width: 28px;
  height: 14px;
  /* --radius-pill keeps the stadium shape through a height change. */
  border-radius: var(--radius-pill);
  background: ${({$checked:e})=>e?"var(--color-go-mark)":"var(--color-surface-raised)"};
  border: var(--border-width-hairline) solid ${({$checked:e})=>e?"var(--color-go-mark)":"var(--color-border-strong)"};
  position: relative;
  flex-shrink: 0;
  transition: background var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard);
  ${Ft}
`,kn=f.span`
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
`,st=f.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;

  &:focus-visible + ${je} {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,lt=f.div`
  position: absolute;
  /* Measured inside the border: the track is border-box, so its 1px border leaves a 26 by 12 box, and 2px on every side centres the 8px thumb at either end. */
  top: 2px;
  left: ${({$checked:e})=>e?"16px":"2px"};
  width: 8px;
  height: 8px;
  border-radius: var(--radius-circle);
  background: ${({$checked:e})=>e?"var(--color-accent-fg)":"var(--color-text-faint)"};
  transition: left var(--duration-base) var(--ease-standard), background var(--duration-base) var(--ease-standard);
`,ct=f.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
`;function _e(e,t,r,a=!1){const[o,l]=g.useState(null);return g.useLayoutEffect(()=>{const s=e(),c=t();if(!s||!c){l(null);return}const i=()=>{const p=t();if(!p)return;const m=a?$n(s,p):{left:p.offsetLeft,width:p.offsetWidth};l(u=>u&&u.left===m.left&&u.width===m.width?u:m)};i();const h=new ResizeObserver(i);return h.observe(s),h.observe(c),()=>h.disconnect()},[r]),o}function $n(e,t){const r=e.getBoundingClientRect(),a=t.getBoundingClientRect(),o=e.offsetWidth>0?r.width/e.offsetWidth:1;return{left:(a.left-r.left)/o-e.clientLeft+e.scrollLeft,width:a.width/o}}function dt(...e){return`
  transition:
    ${["left","width",...e].map(r=>`${r} var(--duration-base) var(--ease-standard)`).join(`,
    `)};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`}function oa({options:e,value:t,onChange:r,disabledReason:a,"aria-label":o,"aria-labelledby":l}){const s=a!==void 0&&a!=="",c=g.useRef([]),i=g.useRef(null),h=e.findIndex(u=>u.value===t),p=_e(()=>i.current,()=>c.current[h],String(h),!0),m=(u,b)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(u.key)||(u.preventDefault(),s))return;const v=b===0?1:0;r(e[v].value),c.current[v]?.focus()};return n.jsx(de,{text:s?a:void 0,children:n.jsxs(ut,{ref:i,role:"radiogroup","aria-label":o,"aria-labelledby":l,"aria-disabled":s||void 0,$disabled:s,children:[p&&h>=0&&n.jsx(ft,{"aria-hidden":"true",$tone:e[h].tone??"neutral",style:{left:p.left,width:p.width}}),e.map((u,b)=>{const v=u.value===t;return n.jsx(ht,{ref:x=>{c.current[b]=x},type:"button",role:"radio","aria-checked":v,"aria-disabled":s||void 0,tabIndex:v?0:-1,$chosen:v,$tone:u.tone??"neutral",onClick:()=>{!s&&!v&&r(u.value)},onKeyDown:x=>m(x,b),children:u.label},u.value)})]})})}const ut=f.div`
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
`,ft=f.span`
  position: absolute;
  top: var(--inset-segment-track);
  bottom: var(--inset-segment-track);
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>Ye[e]};
  box-shadow: inset 0 0 0 var(--border-width-hairline)
    ${({$tone:e})=>X[e]};
  ${dt("background","box-shadow")}
`,ht=f.button`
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
  ${({$chosen:e,$tone:t})=>e?`background: ${Ye[t]}; color: ${Et[t]};`:""}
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
`,jn="Its state has not been read yet";function _n(e){return e.command!==void 0?n.jsx(Sn,{...e}):n.jsx(pt,{...e})}function Sn({command:e,state:t,name:r,unavailable:a,advise:o,marking:l,rows:s,...c}){const i=c.onWord??"ON",h=c.offWord??"OFF",p=u=>({kind:"bound",handle:e.handle,args:e.toArgs(u),options:e.options}),m=Xe({command:p(!0),toggle:{state:t,name:r,word:u=>u==null?"":(typeof u=="number"?u>0:u)?i:h,words:[i,h],rows:s,marking:l,unavailable:a,args:u=>u==null?void 0:e.toArgs(!(typeof u=="number"?u>0:u))},advise:o});return n.jsx(pt,{...c,control:m,on:p(!0),off:p(!1)})}function pt({control:e,on:t,off:r,onWord:a="ON",offWord:o="OFF",tone:l="go",tip:s,"aria-label":c}){const{toggleView:i,pressWith:h}=e,p=g.useRef([]),m=g.useRef(null),[u,b]=g.useState(null),v=i!==null&&i.shown!==null&&i.shown!==void 0,x=v?i.on?"on":"off":null,j=x===null?-1:x==="on"?0:1,_=_e(()=>m.current,()=>p.current[j],String(j),!0);if(!i)return null;const T=zt(e,s),S=!v,y=T.cannotPress||S,R=T.cannotPressReason??(S?jn:null),E=i.confirmation==="sent",G=e.toggleAsked===!0?"on":e.toggleAsked===!1?"off":u,L=i.sentence,F=$=>{y||(b($),h($==="on"?t:r))},N={on:a,off:o};return n.jsxs(n.Fragment,{children:[n.jsx(de,{text:T.toggleTip??(y?R??void 0:void 0),children:n.jsxs(Tn,{ref:m,role:"group","aria-label":c,"aria-disabled":y||void 0,$disabled:!1,"data-command-phase":e.phase,"data-command-edge":T.edge,"data-stream":T.stream,"data-predicted":T.predicted,children:[_&&x!==null&&n.jsx(ft,{"aria-hidden":"true",$tone:x==="on"?l:"neutral",style:{left:_.left,width:_.width}}),["on","off"].map(($,U)=>{const C=x===$,W=E&&G===$?i.word:N[$],K=[N[$],...i.reserve.filter(w=>w!==a&&w!==o)],d=n.jsx(Pt,{shown:W,reserve:K});return n.jsx(Rn,{ref:w=>{p.current[U]=w},type:"button","aria-label":C&&i.marking?.caption?`${N[$]}, ${i.marking.caption}`:N[$],"aria-pressed":v?C:void 0,"aria-disabled":y||void 0,"data-held-button":C&&i.marking?"":void 0,$chosen:C,$tone:$==="on"?l:"neutral",onClick:()=>F($),children:C&&i.marking?n.jsx(It,{kind:i.marking.kind,caption:i.marking.caption,children:d}):d},$)})]})}),n.jsx(le,{visuallyHidden:!0,children:T.markCarriesIt?"":L??""})]})}const Tn=f(ut)`
  --inset-segment-track: var(--inset-paddle-track);
  gap: 0;
  ${Ct}
`,Rn=f(ht)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 24px;
  padding: 0 var(--inset-paddle-side-inline);
  line-height: var(--line-height-flush);

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`,An=f.div`
  display: ${({$size:e})=>e==="hero"?"flex":"inline-flex"};
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.04em * var(--tracking-scale));
  color: ${({$tone:e})=>ke[e]};
  ${({$size:e})=>e==="hero"?B`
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
        `:B`
          align-items: baseline;
          gap: var(--gap-value-tag);
          /* Display tier: the type scale stops at lg, so this stays literal. */
          font-size: 22px;

          /* Too narrow for a caption beside the figure, so it goes under it. */
          ${Qe} {
            flex-wrap: wrap;
          }
        `}
`;function ia({size:e="inline",tone:t="neutral",...r}){return n.jsx(An,{$size:e,$tone:t,...r})}const sa=f.span`
  font-size: var(--font-size-caption);
  font-weight: 400;
  letter-spacing: calc(0.05em * var(--tracking-scale));
  color: var(--color-text-muted);
  text-transform: uppercase;

  /* A caption moves under a wide figure rather than shortening beside it. */
  ${Qe} {
    && {
      min-width: min-content;
    }
  }
`,Mn="is no longer available";function la({keys:e,value:t,onChange:r,clearable:a=!1,placeholder:o="Search...",subjectNoun:l="value",id:s,"aria-label":c}){const[i,h]=g.useState(""),[p,m]=g.useState(!1),[u,b]=g.useState(-1),v=g.useRef(null),x=g.useRef(null),j=g.useId(),_=g.useId(),T=g.useId(),S=d=>`${_}-${d}`,y=e.find(d=>d.key===t),R=t!==null&&t!==""&&y===void 0&&e.length>0,E=e.some(d=>d.common),G=g.useMemo(()=>on(i===""&&E?e.filter(d=>d.common):e,i,(d,w)=>ot(d,w)||(d.summary?.toLowerCase().includes(w.toLowerCase())??!1)),[e,i,E]),L=g.useMemo(()=>sn(G),[G]),F=g.useMemo(()=>ln(L),[L]),N=g.useCallback(()=>{m(!0),h(""),b(-1)},[]),$=g.useCallback(()=>{m(!1),h(""),b(-1)},[]),U=g.useCallback(d=>{r(d),$()},[r,$]),C=d=>{if(!p){(d.key==="Enter"||d.key==="ArrowDown")&&N();return}switch(d.key){case"Escape":d.stopPropagation(),$();break;case"ArrowDown":d.preventDefault(),b(w=>Ce(w,1,F.length));break;case"ArrowUp":d.preventDefault(),b(w=>Ce(w,-1,F.length));break;case"Enter":{const w=i!=="",A=u>=0?F[u]:w?F[0]:void 0;A&&U(A.key);break}}};g.useEffect(()=>{if(!p)return;const d=w=>{v.current?.contains(w.target)||$()};return document.addEventListener("pointerdown",d),()=>document.removeEventListener("pointerdown",d)},[p,$]);const W=p?i:y?.summary??y?.label??t??"",K=p&&u>=0?F[u]:void 0;return n.jsxs(Fn,{ref:v,children:[n.jsx(En,{ref:x,id:s,"aria-label":c,value:W,placeholder:p&&E?`Search all ${e.length} fields...`:t?void 0:o,$hasValue:!!t&&!p,$retired:R&&!p,"aria-invalid":R&&!p?!0:void 0,"aria-describedby":R&&!p?T:void 0,onFocus:N,onBlur:$,onChange:d=>{h(d.target.value),b(-1)},onKeyDown:C,role:"combobox","aria-expanded":p,"aria-controls":j,"aria-autocomplete":"list","aria-activedescendant":K?S(K.key):void 0}),R&&!p&&n.jsx(In,{id:T,children:`This ${l} ${Mn}. Pick another.`}),a&&t&&!p&&n.jsx(zn,{children:n.jsx(Ot,{type:"button","aria-label":`Clear ${l}`,onClick:()=>{r(null),$()},children:"×"})}),p&&n.jsx(cn,{id:j,groups:L,flatOptions:F,activeIndex:u,selectedKey:t,getOptionId:S,onHoverIndex:b,onSelectKey:U,"aria-label":c??"Data keys",renderItem:d=>n.jsxs(n.Fragment,{children:[n.jsx(Cn,{children:d.label??d.key}),d.unit&&n.jsx(Pn,{children:d.unit})]})})]})}const Fn=f.div`
  position: relative;
  flex-grow: 1;
  min-width: 0;
`,En=f.input`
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

  ${Bt}

  &::placeholder {
    color: var(--color-text-faint);
  }

  @media (pointer: coarse) {
    min-height: var(--touch-target);
    padding: var(--inset-field-touch);
    /* Under a coarse pointer the large step is 17px, above the 16px at which iOS Safari zooms on focus. */
    font-size: var(--font-size-lg);
  }
`,zn=f.span`
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;

  @media (pointer: coarse) {
    right: 0;
  }
`,In=f.div`
  color: var(--color-nogo-text);
  font-size: var(--font-size-compact);
  margin-top: var(--gap-caption);
`,Cn=f.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);

  @media (pointer: coarse) {
    font-size: var(--font-size-prose);
  }
`,Pn=f.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  margin-left: var(--gap-trailing-mark);
`,On=6,Bn=3,fe={track:8,hub:4,needle:.92},Ln={regular:{size:16,drop:18},large:{size:24,drop:32}};function q(e,t,r,a){const o=a*Math.PI/180;return{x:e+r*Math.sin(o),y:t-r*Math.cos(o)}}function Pe(e,t,r,a,o){const l=q(e,t,r,a),s=q(e,t,r,o),c=o-a,i=Math.abs(c)>180?1:0,h=c>=0?1:0;return`M ${l.x.toFixed(2)} ${l.y.toFixed(2)} A ${r} ${r} 0 ${i} ${h} ${s.x.toFixed(2)} ${s.y.toFixed(2)}`}function Nn({value:e,min:t,max:r,width:a=120,height:o=120,startAngle:l=0,sweep:s=360,wrap:c=!1,zones:i,ticks:h,valueLabel:p,readout:m,format:u,needleColor:b="var(--color-text-primary)",trackColor:v="var(--color-border-subtle)","aria-label":x}){const j=Q(e),{shown:_,held:T,caption:S,band:y}=j,{anchor:R,tip:E}=Lt(S),G=_?.magnitude??Number.NaN,L=Number.isFinite(G)?_:null,F=t.magnitude,N=r.magnitude,$=N-F,U=Number.isFinite(G)?G:F,C=$>0?c?F+((U-F)%$+$)%$:Math.max(F,Math.min(N,U)):F,W=L!=null,K=L==null?null:{magnitude:c?C:G,unit:L.unit},d=p??(K===null?null:nt(K,{format:u})),w=K===null?ge:te(K,{format:u}),A=L==null||y===null?null:at(y,L.unit)??null,I=m!==void 0&&s<=180,M=I?fe.track:On,St=I?fe.hub:Bn,Y=m===void 0?null:Ln[m],D=a/2,z=I&&Y!==null?Math.min((a-M)/2,o-M-Y.drop):Math.min(a,o)/2-M-2,P=I?z+M/2:o/2,re=k=>{const O=$>0?(k-F)/$:0;return l+O*s},Z=k=>k.max(t).min(r),J=k=>re(k.magnitude),ue=k=>s!==0?(k-l)/s:0,Se=A!==null&&Ze(ue(re(C)),[ue(J(Z(A.lo))),ue(J(Z(A.hi)))],Je({wraps:c}))?A:null,Te=s>=360,Re=q(D,P,z*(I?fe.needle:.88),re(C));return n.jsxs(Dn,{...tn(j),...R,...W?{role:"meter","aria-label":Fe(x,S),...Me(S),"aria-valuenow":C,"aria-valuemin":F,"aria-valuemax":N,"aria-valuetext":w}:{role:"img","aria-label":Fe(`${x}: ${w}`,S),...Me(S)},children:[n.jsxs("svg",{width:a,height:o,viewBox:`0 0 ${a} ${o}`,"aria-hidden":"true",style:{display:"block",fontFamily:"var(--font-family-mono)",maxWidth:"100%",height:"auto",overflow:I?"visible":void 0},children:[z>0&&(Te?n.jsx("circle",{cx:D,cy:P,r:z,fill:"none",stroke:v,strokeWidth:M}):n.jsx("path",{d:Pe(D,P,z,l,l+s),fill:"none",stroke:v,strokeWidth:M,strokeLinecap:"round"})),z>0&&!Te&&i?.flatMap(k=>{const O=Z(k.from.min(k.to)),H=Z(k.from.max(k.to));return H.greaterThan(O)?[O.greaterThan(t)?null:l,r.greaterThan(H)?null:l+s].flatMap(V=>{if(V===null)return[];const ne=q(D,P,z,V);return[n.jsx("circle",{"data-dial-cap":"",cx:ne.x,cy:ne.y,r:M/2,fill:k.color},`cap-${k.color}-${V}`)]}):[]}),z>0&&i?.map(k=>{const O=Z(k.from.min(k.to)),H=Z(k.from.max(k.to));return H.greaterThan(O)?n.jsx("path",{d:Pe(D,P,z,J(O),J(H)),fill:"none",stroke:k.color,strokeWidth:M,strokeLinecap:"butt"},`zone-${k.color}-${J(O)}-${J(H)}`):null}),z>0&&h?.map(k=>{const O=k.value.magnitude,H=re(O),V=q(D,P,z,H),ne=q(D,P,z-M,H),Ae=q(D,P,z-M-8,H);return n.jsxs("g",{children:[n.jsx("line",{x1:ne.x,y1:ne.y,x2:V.x,y2:V.y,stroke:"var(--color-text-faint)",strokeWidth:1}),k.label&&n.jsx("text",{x:Ae.x,y:Ae.y,textAnchor:"middle",dominantBaseline:"middle",fontSize:9,fill:"var(--color-text-faint)",children:k.label})]},`tick-${O}-${k.label??""}`)}),z>0&&Se!==null&&["lo","hi"].map(k=>{const O=J(Z(Se[k])),H=q(D,P,z-M/2,O),V=q(D,P,z+M/2,O);return n.jsx(Nt,{end:k,x1:H.x,y1:H.y,x2:V.x,y2:V.y},k)}),z>0&&W&&n.jsxs(n.Fragment,{children:[n.jsx("line",{x1:D,y1:P,x2:Re.x,y2:Re.y,stroke:b,strokeWidth:2,strokeLinecap:"round"}),n.jsx("circle",{cx:D,cy:P,r:St,fill:b})]}),n.jsxs("text",{x:D,y:I&&Y!==null?P+Y.drop:P+z*.55,textAnchor:"middle",fontSize:I&&Y!==null?Y.size:13,fontWeight:I?void 0:"bold",fill:d===null?"var(--color-text-muted)":"var(--color-text-primary)",children:[d??ge,T&&d!==null&&n.jsx(Dt,{size:I?7:6,figureSize:I&&Y!==null?Y.size:13})]})]}),E]})}const Dn=f.div`
  display: block;
  max-width: 100%;
`;function ca({rows:e,segment:t="filters",emptyLabel:r="Nothing matches the filter"}){const a=Ht({segment:t}),o=e.filter(l=>a.matches(l.searchText));return n.jsx(Wt,{filter:a,children:o.length>0?n.jsx(nn,{gap:"related",children:o.map(l=>n.jsx("div",{children:l.node},l.id))}):n.jsx(qe,{children:r})})}function Hn({lit:e,of:t,tone:r="neutral",label:a}){const o=e===null?"unknown":`${e} of ${t}`;return n.jsx(Wn,{role:"img","aria-label":a===void 0?o:`${a} ${o}`,"data-level-bars":"",children:Array.from({length:t},(l,s)=>n.jsx(Gn,{$fill:e!==null&&s<e?X[r]:null,$height:(s+1)/t},s))})}const Wn=f.span`
  display: inline-flex;
  align-items: flex-end;
  gap: var(--gap-signal-bars);
  height: 0.8em;
  flex: none;
`,Gn=f.span`
  width: 0.22em;
  height: ${({$height:e})=>`${Math.round(e*100)}%`};
  background: ${({$fill:e})=>e??"transparent"};
  border: var(--border-width-hairline) solid ${({$fill:e})=>e??"var(--color-border-subtle)"};
`,Kn="8px";function mt({percent:e,tone:t,fillColor:r,trackHeld:a=!1,fillHeld:o=!1,children:l,...s}){return n.jsxs(Un,{"data-track-held":a?"":void 0,...s,children:[e!==null&&n.jsx(qn,{$tone:t,$fillColor:r,$held:o,"data-fill-held":o?"":void 0,style:{width:`${e}%`}}),a&&n.jsx(Vn,{"data-track-hatch":"",style:{left:`${e??0}%`}}),l]})}const Un=f.div`
  width: 100%;
  border-radius: var(--radius-pill);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  overflow: hidden;
  /* Positioned for the fill only: this overflow rounds the fill's ends and would clip any mark drawn over it. */
  position: relative;
  height: ${Kn};
`,Vn=f.div`
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  background-image: repeating-linear-gradient(
    -45deg,
    ${X.warn} 0 1px,
    transparent 1px 4px
  );
  opacity: 0.55;
  pointer-events: none;
`,qn=f.div`
  height: 100%;
  border-radius: var(--radius-pill);
  transition: width var(--duration-slow) var(--ease-standard);
  /* A held reading dims the fill, not the hue and not the whole bar, so a label beside it stays readable. */
  ${({$held:e})=>e?"opacity: 0.55;":""}
  background: ${({$tone:e,$fillColor:t})=>t??X[e]};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;function da({label:e,value:t,capacity:r,format:a,tone:o="neutral",fillColor:l,valueLabel:s,valueLabelNode:c,layout:i="stacked",hideLabel:h=!1,wrapLabel:p=!1,statement:m=!1,reckoned:u=!1,...b}){const v=Oe(t,u),x=Oe(r,u),j=Yn(v.figure,r===void 0?void 0:x.figure);if(j===null||!Number.isFinite(j))return h?null:n.jsx(wt,{layout:i,label:e,wrapLabel:p,display:n.jsx(mn,{}),...b,children:n.jsx(mt,{percent:null,tone:o,"aria-hidden":"true"})});const _=Math.min(1,Math.max(0,j)),T={label:e,layout:i,hideLabel:h,wrapLabel:p,statement:m,pct:Math.round(_*100),tone:o,fillColor:l,trackHeld:x.reading?.state==="held"&&!Ie(x.figure),fillHeld:v.reading?.state==="held"&&!Ie(v.figure),...b},S=xe(1,ve(x.reading,x.figure,x.figure));if(r!==void 0)return n.jsx(Gt,{of:v.figure?.unit,format:a,children:n.jsx(Qn,{...T,value:t,capacity:r,shown:v,held:x,reckoned:u,endBounds:S,at:_,valueLabel:s,valueLabelNode:c})});const y=xe(_,ve(v.reading,v.figure,null));return n.jsx(bt,{...T,bounds:y,endBounds:S,display:c??(s===void 0?n.jsx(ee,{value:t,format:a,reckoned:u}):n.jsx(vt,{caption:ce(t,u),children:s})),spoken:xt(s===void 0?te(v.figure,{format:a}):gt(s,ce(t,u)),y,S)})}function ce(e,t=!1){const{held:r,caption:a}=Q(e??null,{drawsReckoning:t});return r?a:null}function gt(e,t){return t===null?e:`${e}, ${t}`}function vt({caption:e,children:t}){return e===null?n.jsx(n.Fragment,{children:t}):n.jsx(et,{caption:e,children:t})}function Oe(e,t){return typeof e!="object"||e===null||!("state"in e)?{figure:e??null,reading:null}:{figure:(t?Q(e,{drawsReckoning:!0}).shown:e.value)??null,reading:e}}function Yn(e,t){return e===null||t===null||t!==void 0&&!t.isPositive()?null:(t===void 0?e:e.dividedBy(t)).magnitude}function ve(e,t,r){if(e===null||e.reckoning.status!=="available"||t===null)return null;const a=at(e.reckoning.band,t.unit);if(!a)return null;const o={loSaid:a.lo,hiSaid:a.hi,kind:a.kind};return r===null?{lo:ae(a.lo,0),hi:ae(a.hi,0),...o}:r.isPositive()?{lo:ae(a.lo.dividedBy(r),0),hi:ae(a.hi.dividedBy(r),0),...o}:null}function xe(e,t){return t===null?null:Ze(e,[t.lo,t.hi],Je())?t:null}function xt(e,t,r,a){const o=(s,c)=>{const i=te(s.loSaid,a),h=te(s.hiSaid,a);return`${c}with bands at ${i} and ${h}`},l=[t===null?null:o(t,""),r===null?null:o(r,"capacity ")].filter(s=>s!==null);return l.length===0?e:`${e}, ${l.join(", ")}`}function Xn(e){if(!Number.isFinite(e))return 0;const t=Math.min(1,Math.max(0,e));return Math.round(t*1e4)/100}function oe(e){const t=Xn(e),r=t<=0?0:t>=100?-2:-1;return{style:{left:`${t}%`,transform:`translateX(${r}px)`}}}function bt({label:e,layout:t,hideLabel:r,wrapLabel:a,statement:o,pct:l,tone:s,fillColor:c,trackHeld:i,fillHeld:h,display:p,spoken:m,bounds:u,endBounds:b,...v}){return n.jsxs(wt,{layout:t,label:e,display:p,hideHead:r,wrapLabel:a,statement:o,...v,children:[n.jsx(mt,{percent:l,tone:s,fillColor:c,trackHeld:i,fillHeld:h,role:"meter","aria-label":e,"aria-valuenow":l,"aria-valuemin":0,"aria-valuemax":100,"aria-valuetext":m}),(u!==null||b!==null)&&n.jsxs(or,{"aria-hidden":"true",children:[u!==null&&n.jsxs(n.Fragment,{children:[n.jsx(ie,{"data-bound":"lo",...oe(u.lo)}),n.jsx(ie,{"data-bound":"hi",...oe(u.hi)})]}),b!==null&&n.jsxs(n.Fragment,{children:[n.jsx(ie,{"data-end-bound":"lo",...oe(b.lo)}),n.jsx(ie,{"data-end-bound":"hi",...oe(b.hi)})]})]})]})}function wt({rowAction:e,layout:t,label:r,display:a,hideHead:o=!1,wrapLabel:l=!1,statement:s=!1,children:c,...i}){return o?n.jsxs(he,{$row:!1,...i,children:[n.jsx(pe,{$row:!1,children:c}),s&&n.jsx(ar,{"data-meter-part":"statement",children:a})]}):t==="row"?n.jsxs(he,{$row:!0,"data-meter-row":"",...i,children:[n.jsx(Ne,{"data-meter-part":"label",children:r}),n.jsx(pe,{$row:!0,"data-meter-part":"bar",children:c}),n.jsxs(De,{$row:!0,$hasAction:e!=null,"data-meter-part":"figure",children:[a,e&&n.jsx(we,{children:e})]})]}):n.jsxs(he,{$row:!1,...i,children:[n.jsxs(er,{children:[n.jsx(Ne,{$wrap:l,children:r}),n.jsx(De,{$row:!1,children:a})]}),n.jsx(pe,{$row:!1,children:c})]})}function Qn({value:e,capacity:t,shown:r,held:a,at:o,valueLabel:l,valueLabelNode:s,reckoned:c,...i}){const h=l===void 0,p=Ee(h?r.figure:void 0),m=Ee(h?a.figure:void 0),u=p??m??{},b=Q(e,{drawsReckoning:c}).mark??Q(t,{drawsReckoning:c}).mark,v=ce(e,c)??ce(t,c),x=s??(l!==void 0?n.jsx(vt,{caption:v,children:l}):i.layout==="row"?n.jsxs(sr,{$kind:b??void 0,children:[n.jsx(ee,{value:e,hideUnitInGroup:!0,reckoned:c})," / ",n.jsx(ee,{value:t,reckoned:c}),b!==null&&n.jsx(Kt,{kind:b})]}):n.jsxs(n.Fragment,{children:[n.jsx(ir,{value:e,reckoned:c})," / ",n.jsx(ee,{value:t,reckoned:c})]})),j=l===void 0?`${te(r.figure,u)} of ${te(a.figure,u)}`:gt(l,v),_=xe(o,ve(r.reading,r.figure,a.figure));return n.jsx(bt,{...i,display:x,spoken:xt(j,_,i.endBounds,u),bounds:_})}const be=48;function ua({children:e,...t}){const r=g.useRef(null);return g.useLayoutEffect(()=>{const a=r.current;if(!a||typeof ResizeObserver>"u")return;const o=()=>{a.clientWidth!==0&&a.toggleAttribute("data-figures-below",!Zn(a))};let l=0;const s=()=>{cancelAnimationFrame(l),l=requestAnimationFrame(o)},c=new ResizeObserver(s),i=()=>{c.disconnect(),c.observe(a);for(const p of yt(a))c.observe(p)},h=new MutationObserver(i);return h.observe(a,{childList:!0,subtree:!0}),i(),o(),()=>{cancelAnimationFrame(l),c.disconnect(),h.disconnect()}},[]),n.jsx(Jn,{ref:r,...t,children:e})}const fa=f.div.attrs({"data-meter-row-group":""})`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  row-gap: var(--gap-meter-rows);
  min-width: 0;

  & > * {
    grid-column: 1 / -1;
    min-width: 0;
  }
`;function yt(e){return Array.from(e.querySelectorAll(':scope > [data-meter-row] > [data-meter-part="label"], :scope > [data-meter-row] > [data-meter-part="figure"], :scope > [data-meter-row-group] > [data-meter-row] > [data-meter-part="label"], :scope > [data-meter-row-group] > [data-meter-row] > [data-meter-part="figure"]'))}function Zn(e){const t=yt(e);if(t.length===0)return!0;let r=0,a=0;for(const i of t)i.dataset.meterPart==="label"?r=Math.max(r,Be(i)):a=Math.max(a,Be(i));const o=getComputedStyle(e),l=i=>Number.parseFloat(i)||0,s=l(o.columnGap),c=e.clientWidth-l(o.paddingLeft)-l(o.paddingRight);return r+s+be+s+a<=c}function Be(e){const t=e.style.whiteSpace;e.style.whiteSpace="nowrap";const r=e.scrollWidth;return e.style.whiteSpace=t,r}const Jn=f.div`
  display: grid;
  grid-template-columns:
    minmax(min-content, max-content)
    minmax(${be}px, 1fr)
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
      minmax(${be}px, 1fr);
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
`,Le="1px",he=f.div`
  display: flex;
  width: 100%;
  min-width: 0;
  ${({$row:e})=>e?B`
          flex-direction: row;
          flex-wrap: wrap;
          align-items: center;
          column-gap: var(--gap-meter-columns);
          row-gap: var(--gap-caption);
        `:B`
          flex-direction: column;
          gap: var(--gap-caption);
        `}
`,er=f.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--gap-label-value);
  min-width: 0;
  /* The value may drop to its own line at narrow widths rather than crushing the label. */
  flex-wrap: wrap;
`,Ne=f.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: calc(0.06em * var(--tracking-scale));
  ${({$wrap:e})=>e?"overflow-wrap: anywhere;":"white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"}
  /* Never shrinks below the name: overflow hidden zeroes a flex item's automatic minimum size. */
  flex: 0 0 auto;
  max-width: 100%;
`,we=f.span`
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
`,kt=B`
  & > span:last-child::after,
  & > span:has(+ ${()=>we})::after {
    content: none;
  }
  & > span:last-child > [data-held-mark],
  & > span:has(+ ${()=>we}) > [data-held-mark] {
    right: auto;
    left: calc(100% + ${$e});
  }
`,tr=B`
  padding-right: var(--inset-meter-mark);
  & > span:last-child > [data-held-mark] {
    left: auto;
    right: calc(-1 * var(--inset-meter-mark));
  }
`,nr=B`
  white-space: normal;
  text-align: right;
`,rr=B`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 0;
`,De=f.span`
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
  ${kt}
  /* Room for the mark at the end of the figure, held whether or not there is one, so a figure that stops updating moves nothing. */
  padding-right: max(calc(${Ut} + ${$e}), var(--inset-meter-mark));
  ${({$row:e})=>e?tr:""}
  ${({$row:e})=>e?nr:""}
  ${({$row:e,$hasAction:t})=>e&&t?rr:""}
`,ar=f.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  ${kt}
`,or=f.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,pe=f.div`
  position: relative;
  ${({$row:e})=>e?B`
          flex: 1 1 28px;
          min-width: 28px;
        `:""}
`,ir=f(ee)`
  padding-right: calc(${Vt} + ${$e});
  &&::after {
    content: none;
  }
`,sr=f(qt)`
  /* One box the row's figure can wrap inside, so the mark still sits at its end. */
  display: inline-block;
  white-space: inherit;
  & > span > [data-held-mark] {
    display: none;
  }
  & > span::after {
    content: none;
  }
`,ie=f.div`
  position: absolute;
  top: ${Le};
  bottom: ${Le};
  width: 2px;
  background: var(--color-text-primary);
  /* Inset and outset, so the mark keeps an edge against a light or saturated fill on either side of its end. */
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--color-shadow) 55%, transparent),
    inset 0 0 0 0.5px color-mix(in srgb, var(--color-shadow) 35%, transparent);
  opacity: 0.62;
  pointer-events: none;
`,He=g.forwardRef(function(t,r){if(t.command!==void 0)return n.jsx(Yt,{...t});const{pressed:a=!1,tone:o="go",size:l="md",type:s="button","aria-pressed":c,command:i,...h}=t;return n.jsx(tt,{ref:r,type:s,tone:a?o:void 0,size:l,pressed:a,"aria-pressed":c??a,...h})});function We(e,t,r,a){const o=t-e;if(o===0){const l=(r+a)/2;return()=>l}return l=>r+(l-e)/o*(a-r)}function lr(e,t,r,a){return e.map((o,l)=>`${l===0?"M":"L"}${r(o).toFixed(2)},${a(t[l]).toFixed(2)}`).join(" ")}function cr({values:e,width:t,height:r,color:a="var(--color-text-primary)",strokeWidth:o=1.5,yDomain:l,showZeroBaseline:s=!1,background:c=!0,"aria-label":i="Trend sparkline"}){const h=g.useMemo(()=>e.filter(y=>Number.isFinite(y)),[e]),p=`sparkline-fill-${g.useId().replace(/:/g,"")}`,m=g.useMemo(()=>{if(l)return l;if(h.length===0)return[0,1];let y=h[0],R=h[0];for(const E of h)E<y&&(y=E),E>R&&(R=E);if(y===R){const E=Math.abs(y)>0?Math.abs(y)*.01:1;return[y-E,R+E]}return[y,R]},[l,h]);if(t<=0||r<=0||h.length<2)return n.jsx("svg",{width:Math.max(0,t),height:Math.max(0,r),role:"img","aria-label":i,style:{display:"block"},children:n.jsx("title",{children:i})});const u=o/2,b=h.map((y,R)=>R),v=We(0,h.length-1,0,t),x=We(m[0],m[1],r-u,u),j=lr(b,h,v,x),_=`${j} L ${t},${r} L 0,${r} Z`,T=s&&m[0]<=0&&m[1]>=0,S=T?x(0):null;return n.jsxs("svg",{width:t,height:r,role:"img","aria-label":i,style:{display:"block"},children:[n.jsx("title",{children:i}),c&&n.jsx("defs",{children:n.jsxs("linearGradient",{id:p,x1:"0",y1:"0",x2:"0",y2:"1",children:[n.jsx("stop",{offset:"0%",stopColor:a,stopOpacity:"0.25"}),n.jsx("stop",{offset:"100%",stopColor:a,stopOpacity:"0.02"})]})}),T&&S!==null&&n.jsx("line",{x1:0,y1:S,x2:t,y2:S,stroke:"var(--color-border-subtle)",strokeWidth:1}),c&&n.jsx("path",{d:_,fill:`url(#${p})`,stroke:"none"}),n.jsx("path",{d:j,stroke:a,strokeWidth:o,fill:"none",strokeLinejoin:"round",strokeLinecap:"round"})]})}function ha({size:e=12,thickness:t=2,color:r="var(--color-accent-fg)","aria-label":a="Loading",...o}){return n.jsx(ur,{...o,role:"status","aria-label":a,$size:e,$thickness:t,$color:r})}const dr=Ve`
  to { transform: rotate(360deg); }
`,ur=f.span`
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
    animation: ${dr} 700ms linear infinite;
  }
`,$t=240,fr=8;function hr(e,t){if(e<=0||t<2)return!1;const r=t*$t+(t-1)*fr;return e>=r}function pa({tabs:e,activeId:t,onChange:r,expandWhenRoomy:a=!1,"aria-label":o,"aria-labelledby":l,className:s}){const c=g.useId(),i=g.useMemo(()=>e.map((d,w)=>({...d,id:d.id??`tab-${w}`})),[e]),h=t!==void 0,[p,m]=g.useState(()=>t??i[0]?.id??""),u=h?t:p,b=i.find(d=>d.id===u),v=b&&!b.disabled?b:i.find(d=>!d.disabled)??b??i[0],x=g.useCallback(d=>{h||m(d),r?.(d)},[h,r]),j=g.useMemo(()=>i.filter(d=>!d.disabled),[i]),{ref:_,size:T}=Xt({w:0,h:0}),S=a&&hr(T.w,j.length),y=g.useRef(new Map),R=g.useRef(null),E=g.useRef(null),[G,L]=g.useState(!1),[F,N]=g.useState(null),$=g.useCallback(d=>{R.current=d,N(d)},[]),U=Qt(F);g.useLayoutEffect(()=>{const d=R.current;if(!d)return;const w=()=>{L(I=>{I||(E.current=d.scrollWidth);const M=E.current;return M==null?!1:M>d.clientWidth})};w();const A=new ResizeObserver(w);return A.observe(d),()=>A.disconnect()},[S,i.length]);const C=_e(()=>R.current,()=>v?y.current.get(v.id):void 0,`${v?.id}|${i.length}|${S}`),W=g.useCallback((d,w)=>{const A=i.length;for(let I=1;I<=A;I++){const M=i[((d+w*I)%A+A)%A];if(!(!M||M.disabled)){x(M.id),y.current.get(M.id)?.focus();return}}},[i,x]),K=g.useCallback(d=>{const w=i.findIndex(A=>A.id===v?.id);if(!(w<0))switch(d.key){case"ArrowRight":case"ArrowDown":d.preventDefault(),W(w,1);break;case"ArrowLeft":case"ArrowUp":d.preventDefault(),W(w,-1);break;case"Home":d.preventDefault(),W(-1,1);break;case"End":d.preventDefault(),W(i.length,-1);break}},[i,v?.id,W]);return S?n.jsx(Ge,{ref:_,"data-tabs-root":"",className:s,children:n.jsx(Zt,{minColWidth:`${$t}px`,align:"start",gap:"related-comfortable",children:j.map(d=>n.jsxs(rt,{children:[n.jsxs(rn,{as:"h3",$rule:!0,children:[d.label,d.indicator&&n.jsxs(n.Fragment,{children:[n.jsx(Ke,{"aria-hidden":"true"}),n.jsx(me,{children:", needs attention"})]})]}),d.content]},d.id))})}):n.jsxs(Ge,{ref:_,"data-tabs-root":"",className:s,children:[n.jsxs(pr,{children:[n.jsx(mr,{ref:$,children:n.jsxs(gr,{role:"tablist","aria-label":o,"aria-labelledby":l,children:[C&&n.jsx(vr,{"aria-hidden":"true",style:{left:C.left,width:C.width}}),i.map(d=>{const w=d.id===v?.id;return n.jsxs(xr,{ref:A=>{A?y.current.set(d.id,A):y.current.delete(d.id)},role:"tab",type:"button",id:`${c}${d.id}-tab`,"aria-selected":w,"aria-controls":`${c}${d.id}-panel`,"aria-describedby":d.indicator?`${c}${d.id}-attention`:void 0,tabIndex:w?0:-1,disabled:d.disabled,$active:w,onClick:()=>x(d.id),onKeyDown:K,$compact:G,children:[d.label,d.indicator&&n.jsxs(n.Fragment,{children:[n.jsx(Ke,{"aria-hidden":"true"}),n.jsx("span",{id:`${c}${d.id}-attention`,hidden:!0,children:"Needs attention"})]})]},d.id)})]})}),n.jsx(ze,{$position:"left",$visible:U.left}),n.jsx(ze,{$position:"right",$visible:U.right})]}),v&&n.jsx(br,{role:"tabpanel",id:`${c}${v.id}-panel`,"aria-labelledby":`${c}${v.id}-tab`,children:v.content})]})}const Ge=f.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-tabs-panel);
  /* Fills the panel and constrains children, so a flex:1 tab body can scroll. */
  flex: 1;
  min-height: 0;
`,pr=f.div`
  position: relative;
  margin-inline: calc(-1 * var(--bleed-inline));
`,mr=f.div`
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
`,gr=f.div`
  position: relative;
  flex: 1 0 auto;
  display: flex;
  gap: var(--gap-tab);
  background: var(--color-surface-sunken);
  border-radius: var(--radius-pill);
  padding: var(--inset-tab-track);
  flex-wrap: nowrap;
`,vr=f.span`
  position: absolute;
  top: var(--inset-tab-track);
  bottom: var(--inset-tab-track);
  border-radius: var(--radius-pill);
  background: var(--color-accent-bg);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--color-shadow) 35%, transparent);
  ${dt()}
`,Ke=f.span`
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-left: var(--gap-trailing-mark);
  vertical-align: middle;
  border-radius: var(--radius-circle);
  background: var(--color-warn-mark);
`,xr=f.button`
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

  ${Jt}

  @media (pointer: coarse) {
    min-height: var(--touch-target);
    /* Compact still applies on touch: a tab scrolled half out of view is a smaller target, not a bigger one. */
    ${({$compact:e})=>e?"padding: var(--inset-tab-compact-touch);":"padding: var(--inset-control-touch);"}
  }
`,br=f.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;function wr(e){return e===null||!e.capacity.isPositive()?null:e.amount.dividedBy(e.capacity).magnitude}const ye={w:5,h:4},yr=8,kr=7;function ma(e,t){return e===void 0||t===void 0?"normal":e<ye.w||t<ye.h?"tiny":e<yr||t<kr?"small":"normal"}const jt=1.6,$r=1/jt;function ga(e,t){if(e===void 0||t===void 0||t===0)return{shape:"square",aspect:1};const r=e/t;return r>=jt?{shape:"landscape",aspect:r}:r<=$r?{shape:"portrait",aspect:r}:{shape:"square",aspect:r}}function va({title:e,essentials:t,equalRows:r=!1}){const a=r?void 0:t[0],o=r?t:t.slice(1),{rowsRef:l,drawn:s}=jr(o),c=t.some(m=>m.urgent!==void 0),i=a!==void 0&&o.length===0&&a.label.toUpperCase()===e.toUpperCase(),h=a?.value!=null&&a.gauge?.style==="arc"?a.gauge:void 0,p=h!==void 0;return n.jsx(en,{panelTitle:e,fitToSize:!0,hoverTitle:!0,panelTrend:a?.trend===void 0?void 0:({w:m,h:u})=>n.jsx(cr,{values:a.trend??[],width:m,height:u,"aria-label":`${a.label} trend`}),sections:n.jsxs(rt,{full:!0,children:[n.jsx(le,{visuallyHidden:!0,children:Cr(t.filter(m=>m.urgent!==!0))}),c&&n.jsx(le,{visuallyHidden:!0,assertive:!0,additionsOnly:!0,children:Pr(t).map(m=>n.jsx(g.Fragment,{children:`${m}. `},m))}),a!==void 0&&n.jsxs(Or,{"data-tiny-essential":"",children:[i||p?n.jsx(me,{as:"dt",children:a.label}):n.jsx(Ue,{children:a.label}),a.value!=null&&h!==void 0?n.jsx(Mr,{essential:a,gauge:h}):a.gauge===void 0?n.jsx(_t,{$tone:a.tone??"neutral",children:n.jsx(se,{essential:a})}):n.jsxs(Br,{$tone:a.tone??"neutral",children:[n.jsx(Lr,{children:n.jsx(se,{essential:a})}),n.jsx(Ar,{essential:a,gauge:a.gauge})]})]}),o.length>0&&n.jsxs(Hr,{ref:l,$equal:r,children:[o.slice(0,s).map(m=>n.jsxs(Wr,{"data-tiny-essential":"",$equal:r,children:[n.jsx(Ue,{children:m.label}),n.jsx(Gr,{$tone:m.tone??"neutral",children:n.jsx(se,{essential:m})})]},m.label)),o.slice(s).map(m=>n.jsxs(me,{as:"div",children:[n.jsx("dt",{children:m.label}),n.jsx("dd",{children:m.control===void 0?n.jsx(se,{essential:m}):m.control.label})]},m.label))]})]})})}function jr(e){const t=g.useRef(null),[r,a]=g.useState(e.length),[o,l]=g.useState(0),s=e.map(c=>`${c.label}\0${c.word??_r(c.value)}`).join("");return g.useLayoutEffect(()=>{a(e.length)},[s,o,e.length]),g.useLayoutEffect(()=>{const c=t.current?.closest("[data-panel-fit-body]"),i=c?.firstElementChild;!c||!i||r===0||Sr(i)>c.clientHeight&&a(r-1)}),g.useLayoutEffect(()=>{const c=t.current?.closest("[data-panel-fit-body]");if(!c||typeof ResizeObserver>"u")return;let i=c.clientHeight;const h=new ResizeObserver(()=>{c.clientHeight!==i&&(i=c.clientHeight,l(p=>p+1))});return h.observe(c),()=>h.disconnect()},[]),{rowsRef:t,drawn:r}}function _r(e){try{return JSON.stringify(e)??""}catch{return String(e)}}function Sr(e){const t=[],r=[];for(const a of Array.from(e.querySelectorAll("[data-tiny-essential]"))){const o=a.getBoundingClientRect();t.push(o.top),r.push(o.bottom)}return t.length===0?0:Math.max(...r)-Math.min(...t)}function se({essential:e}){const{control:t}=e;if(t?.paddle!==void 0)return n.jsx(Ur,{control:t,paddle:t.paddle});if(t?.command!==void 0){const{command:r}=t;return"kind"in r&&r.kind==="value"?n.jsx(He,{size:"sm",command:r,state:t.active,name:t.title,unavailable:t.disabled?t.hint??t.title:null,tip:t.hint??t.title,"aria-label":t.title,children:()=>t.label}):n.jsx(tt,{size:"sm",command:r,pressed:t.active,unavailable:t.disabled?t.hint??t.title:null,tip:t.hint??t.title,"aria-label":t.title,blockedAriaLabel:t.title,children:t.label})}return t!==void 0?n.jsx(de,{text:t.hint??t.title,children:n.jsx(He,{size:"sm",pressed:t.active,disabled:t.disabled,onClick:t.onPress,marked:t.held===void 0?null:{kind:"held",caption:t.held},"aria-label":t.title,children:t.label})}):n.jsxs(n.Fragment,{children:[e.level!==void 0&&n.jsx(Hn,{lit:e.level.lit,of:e.level.of,tone:e.tone,label:e.label}),e.word!==void 0?e.word:n.jsx(Rr,{essential:e})]})}function Tr(e,t){return typeof e=="object"&&e!==null&&"state"in e?{...e,value:t.abs()}:t.abs()}function Rr({essential:e}){const{mark:t,value:r,decimals:a}=e,{held:o,shown:l}=Q(r),s=e.signed===!0&&l?.isFinite()===!0,c=s&&a!==void 0&&Math.abs(l.valueOf())<.5*10**-a,i=s&&(c||!l.isNegative())?"+":"",h=c?Tr(r,l):r,p=n.jsxs(n.Fragment,{children:[i,n.jsx(ee,{value:h,decimals:a,scale:"compact",elsewhere:t?.elsewhere===!0&&(o||t.kind===void 0)?t.caption:void 0})]});return t===void 0||o||t.kind===void 0?p:n.jsx(et,{kind:t.kind,elsewhere:t.elsewhere,caption:t.caption,children:p})}function Ar({essential:e,gauge:t}){const{shown:r,held:a}=Q(e.value),o=s=>wr({amount:s.max(t.min).min(t.max).minus(t.min),capacity:t.max.minus(t.min)})??0,l=r==null?null:o(r);return n.jsxs(Dr,{"aria-hidden":"true","data-tiny-gauge":"","data-held":a?"":void 0,viewBox:"0 0 100 1",preserveAspectRatio:"none",children:[(t.bands??[]).map(s=>n.jsx("rect",{x:o(s.from)*100,y:0,width:(o(s.to)-o(s.from))*100,height:1,fill:X[s.tone],opacity:.35},`${o(s.from)}-${o(s.to)}`)),l!==null&&n.jsx("rect",{"data-tiny-gauge-fill":"",x:0,y:0,width:l*100,height:1,fill:X[e.tone??"neutral"],opacity:a?.55:1})]})}function Mr({essential:e,gauge:t}){const{ref:r,room:a}=Fr(),o=Math.min(a.w,Er),l=Math.min(a.h-zr,Math.round(o/2)+Ir),s=e.value;if(s==null)return null;const c=Q(s).shown;return n.jsx(Nr,{ref:r,children:n.jsx(Nn,{startAngle:-90,sweep:180,value:s,min:t.min,max:t.max,zones:(t.bands??[]).map(i=>({from:i.from,to:i.to,color:X[i.tone]})),width:o,height:l,readout:"large","aria-label":c==null?e.label:`${e.label} ${nt(c)}`})})}function Fr(){const e=g.useRef(null),[t,r]=g.useState({w:200,h:110});return g.useLayoutEffect(()=>{const a=e.current?.closest("[data-panel-fit-body]"),o=a?.closest("[data-panel-body]");if(!a||!o||typeof ResizeObserver>"u")return;const l=()=>{const c=getComputedStyle(o),i=getComputedStyle(a),h=o.clientWidth-Number.parseFloat(c.paddingLeft)-Number.parseFloat(c.paddingRight),p=o.clientHeight-Number.parseFloat(c.paddingTop)-Number.parseFloat(c.paddingBottom)-Number.parseFloat(i.marginTop)-Number.parseFloat(i.marginBottom);h>0&&p>0&&r({w:Math.floor(h),h:Math.floor(p)})};l();const s=new ResizeObserver(l);return s.observe(o),()=>s.disconnect()},[]),{ref:e,room:t}}const Er=280,zr=16,Ir=40;function Cr(e){return e.filter(t=>t.word!==void 0).map(t=>`${t.label} ${t.word}`).join(", ")}function Pr(e){return e.filter(t=>t.urgent===!0&&t.word!==void 0).map(t=>`${t.label} ${t.word}`)}function xa(e,t,r){if(e.tiny===void 0||t===void 0||r===void 0)return!1;const a=e.minSize??ye;return t<a.w||r<a.h}function ba(e){return e.tiny!==void 0?an:e.minSize}const Or=f.dl`
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: var(--gap-tiny-content);
  margin: 0;
  min-width: 0;
`,_t=f.dd`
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
  color: ${({$tone:e})=>ke[e]};
`,Br=f(_t)`
  flex-direction: column;
  align-items: stretch;
  gap: var(--gap-caption);
  line-height: var(--line-height-flush);
`,Lr=f.span`
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  gap: var(--gap-figure-parts);
`,Nr=f.dd`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
`,Dr=f.svg`
  display: block;
  width: 100%;
  height: var(--size-tiny-gauge);
`,Ue=f.dt`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  white-space: nowrap;
`,Hr=f.dl`
  ${({$equal:e})=>e?B`
          display: grid;
          grid-template-columns: auto auto;
          justify-content: space-between;
          /* The section around the rows shrinks to its content, so the rows take the tile's width from the fit body, which is the query container. */
          min-width: 100cqw;
          align-items: baseline;
          column-gap: var(--gap-label-value-tight);
          row-gap: var(--gap-related-packed);
        `:B`
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--gap-row-wrap);
        `}
  margin: 0;
  max-width: 100%;
`,Wr=f.div`
  ${({$equal:e})=>e?B`
          display: grid;
          grid-template-columns: subgrid;
          grid-column: 1 / -1;
          align-items: baseline;
          white-space: nowrap;
        `:B`
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: baseline;
          column-gap: var(--gap-label-value-tight);
        `}
  max-width: 100%;
`,Gr=f.dd`
  display: inline-flex;
  justify-content: flex-end;
  align-items: baseline;
  gap: var(--gap-figure-parts);
  margin: 0;
  font-size: var(--font-size-value);
  font-weight: var(--font-weight-bold);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: ${({$tone:e})=>ke[e]};
`,Kr=["ON","OFF"];function Ur({control:e,paddle:t}){const{label:r}=t.on.options,a=Xe({command:t.on,toggle:{state:t.state,name:e.title,word:o=>o===!0?"ON":"OFF",words:Kr,rows:o=>r===void 0||o.label===r,args:()=>{},unavailable:e.disabled?e.hint??e.title:null,marking:e.held===void 0?null:{kind:"held",caption:e.held}}});return n.jsx(Vr,{children:n.jsx(_n,{control:a,on:t.on,off:t.off,tip:e.hint??e.title,"aria-label":e.title})})}const Vr=f.span`
  display: inline-flex;
  margin-top: var(--gap-tiny-control-above);
  --inset-paddle-side-inline: var(--inset-paddle-side-inline-tiny);
`;export{cn as C,la as D,ca as F,Hn as L,da as M,mn as N,oa as P,ia as R,cr as S,$t as T,ua as a,sa as b,ha as c,ra as d,aa as e,pa as f,He as g,_n as h,Nn as i,fa as j,ye as k,va as l,on as m,ln as n,ma as o,ga as p,ba as q,sn as r,hr as s,Ce as t,xa as u};
