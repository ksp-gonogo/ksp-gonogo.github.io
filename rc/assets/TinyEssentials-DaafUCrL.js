import{j as n}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import f,{css as L,keyframes as Ye}from"./ext-styled-components-DeiMR9EC.js";import{E as Qe,c0 as Mt,ba as Ft,bK as Et,b6 as Q,c1 as zt,bb as ue,ab as ce,c2 as It,b8 as Xe,b7 as Ct,bM as Pt,c3 as Ot,c4 as Bt,c5 as Lt,aV as Nt,b9 as $e,c6 as Ze,I as Dt,b_ as Ht,bS as Wt,c7 as Je,bI as et,bA as tt,c8 as Gt,aF as Ut,c9 as Fe,bH as Ee,bP as Kt,au as Vt,bd as qt,bc as ee,ca as ze,aT as Yt,az as nt,cb as Qt,cc as je,cd as Xt,ce as Zt,cf as Jt,e as rt,a6 as en,cg as tn,ax as nn,a2 as ge,ch as Ie,ci as rn,P as an}from"./Modal-DLbIN2NI.js";import{r as g}from"./ext-react-C0MU9AHG.js";import{N as ve,r as X,T as at,B as te,d as on,i as sn,S as ot,g as ln}from"./contributionsRead-CMtd9zgD.js";import{aW as it,gA as Ce,Q as oe,ep as cn}from"./provider-arc-CjX16rbd.js";import"./ksp-enum-names-Cy1ohw2h.js";import"./logger-2_QM1wvD.js";import{d as Pe}from"./use-command-Cpl08gWU.js";function st(e,t){if(!t)return!0;const r=t.toLowerCase();return(e.label??e.key).toLowerCase().includes(r)||e.key.toLowerCase().includes(r)}function dn(e,t,r=st){return e.filter(a=>r(a,t))}function un(e,t="Other"){const r=new Map;for(const a of e){const o=a.group??t;let s=r.get(o);s||(s=[],r.set(o,s)),s.push(a)}return[...r.entries()].sort(([a],[o])=>a.localeCompare(o))}function fn(e){return e.flatMap(([,t])=>t)}function Oe(e,t,r){return r===0?-1:Math.max(0,Math.min(e+t,r-1))}function hn({id:e,groups:t,flatOptions:r,activeIndex:a,selectedKey:o,getOptionId:s,onHoverIndex:i,onSelectKey:l,renderItem:c,emptyLabel:u="No matches","aria-label":h,placement:m="below"}){return n.jsx(pn,{role:"listbox",id:e,"aria-label":h,$placement:m,onMouseDown:p=>p.preventDefault(),children:r.length===0?n.jsx(Qe,{layout:"fill",children:u}):t.map(([p,b],v)=>n.jsxs(mn,{role:"group","aria-labelledby":`${e}-group-${v}`,children:[n.jsx(gn,{id:`${e}-group-${v}`,"aria-hidden":"true",children:p}),b.map(x=>{const $=r.indexOf(x),w=$===a;return n.jsx(xn,{id:s(x.key),role:"option","aria-selected":w,$active:w,$selected:x.key===o,onPointerDown:R=>{R.preventDefault(),l(x.key)},onMouseEnter:()=>i($),children:c?c(x):x.label??x.key},x.key)})]},p))})}const pn=f.div`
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
`,mn=f.div``,gn=f.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  padding: var(--inset-menu-group-label);
  position: sticky;
  top: 0;
  background: var(--color-surface-raised);
`;function vn(e,t){return e?"background: var(--color-surface-panel);":t?Mt("go"):"background: transparent;"}const xn=f.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--inset-menu-item);
  cursor: pointer;
  ${({$active:e,$selected:t})=>vn(e,t)}
  /* Focus stays on the input, so the highlighted option carries the focus colour as an inset bar. */
  box-shadow: ${({$active:e})=>e?"inset 3px 0 0 var(--color-focus)":"none"};

  &:hover {
    background: var(--color-surface-panel);
  }

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`;function bn(){return n.jsx(Ft,{level:"muted",children:ve})}function sa({tone:e,children:t,live:r=!1,pulse:a,...o}){const s=r?{role:"status","aria-live":"polite"}:{};return n.jsxs(wn,{"data-tone":e,...s,...o,children:[n.jsx(kn,{"data-tone":e,$pulse:a,"aria-hidden":"true"}),n.jsx($n,{children:t})]})}const wn=f.div`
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

  border-color: ${({"data-tone":e})=>Et(e)};
`,yn=Ye`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
`,kn=f.span`
  width: 8px;
  height: 8px;
  border-radius: var(--radius-circle);
  flex-shrink: 0;

  background: ${({"data-tone":e})=>Q[e]};

  /* A looping pulse needs its own reduced-motion guard; the 1s/2s periods encode connection state. */
  ${({$pulse:e})=>e?L`
          @media (prefers-reduced-motion: no-preference) {
            animation: ${yn} ${e==="fast"?"1s":"2s"}
              var(--ease-emphasis) infinite;
          }
        `:""}
`,$n=f.span`
  color: var(--color-text-primary);
  line-height: var(--line-height-body);
`;function la(e){return e.command?n.jsx(_n,{...e,command:e.command}):n.jsx(jn,{...e})}function jn({checked:e,onChange:t,label:r,disabled:a,id:o,"aria-label":s}){return n.jsxs(lt,{$disabled:a,children:[n.jsx(ct,{type:"checkbox",id:o,checked:e,disabled:a,onChange:i=>t(i.target.checked),"aria-label":r?void 0:s}),n.jsx(_e,{$checked:e,$disabled:a,children:n.jsx(dt,{$checked:e,$disabled:a})}),r&&n.jsx(ut,{children:r})]})}function _n({command:e,state:t,unavailable:r,label:a,id:o,"aria-label":s}){const i=zt({command:e,unavailable:r}),l=t===!0,c=typeof t=="boolean";return n.jsx(ue,{text:i.tip,children:n.jsxs(lt,{$disabled:i.inert,children:[n.jsx(ct,{type:"checkbox",id:o,checked:l,"aria-disabled":i.inert||void 0,onChange:()=>{c&&i.send(!t)},"aria-label":a?void 0:s}),n.jsx(_e,{$checked:l,$disabled:i.inert,...i.edge,children:n.jsx(dt,{$checked:l,$disabled:i.inert})}),a&&n.jsx(ut,{children:a}),n.jsx(Sn,{"aria-hidden":"true",children:i.word}),n.jsx(ce,{visuallyHidden:!0,children:i.announce})]})})}const lt=f.label`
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
`,_e=f.div`
  width: 28px;
  height: 14px;
  /* --radius-pill keeps the stadium shape through a height change. */
  border-radius: var(--radius-pill);
  background: ${({$checked:e})=>e?"var(--color-go-mark)":"var(--color-surface-raised)"};
  border: var(--border-width-hairline) solid ${({$checked:e})=>e?"var(--color-go-mark)":"var(--color-border-strong)"};
  position: relative;
  flex-shrink: 0;
  transition: background var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard);
  ${It}
`,Sn=f.span`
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
`,ct=f.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;

  &:focus-visible + ${_e} {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,dt=f.div`
  position: absolute;
  /* Measured inside the border: the track is border-box, so its 1px border leaves a 26 by 12 box, and 2px on every side centres the 8px thumb at either end. */
  top: 2px;
  left: ${({$checked:e})=>e?"16px":"2px"};
  width: 8px;
  height: 8px;
  border-radius: var(--radius-circle);
  background: ${({$checked:e})=>e?"var(--color-accent-fg)":"var(--color-text-faint)"};
  transition: left var(--duration-base) var(--ease-standard), background var(--duration-base) var(--ease-standard);
`,ut=f.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
`;function Se(e,t,r,a=!1){const[o,s]=g.useState(null);return g.useLayoutEffect(()=>{const i=e(),l=t();if(!i||!l){s(null);return}const c=()=>{const h=t();if(!h)return;const m=a?Tn(i,h):{left:h.offsetLeft,width:h.offsetWidth};s(p=>p&&p.left===m.left&&p.width===m.width?p:m)};c();const u=new ResizeObserver(c);return u.observe(i),u.observe(l),()=>u.disconnect()},[r]),o}function Tn(e,t){const r=e.getBoundingClientRect(),a=t.getBoundingClientRect(),o=e.offsetWidth>0?r.width/e.offsetWidth:1;return{left:(a.left-r.left)/o-e.clientLeft+e.scrollLeft,width:a.width/o}}function ft(...e){return`
  transition:
    ${["left","width",...e].map(r=>`${r} var(--duration-base) var(--ease-standard)`).join(`,
    `)};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`}function ca({options:e,value:t,onChange:r,disabledReason:a,"aria-label":o,"aria-labelledby":s}){const i=a!==void 0&&a!=="",l=g.useRef([]),c=g.useRef(null),u=e.findIndex(p=>p.value===t),h=Se(()=>c.current,()=>l.current[u],String(u),!0),m=(p,b)=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(p.key)||(p.preventDefault(),i))return;const v=b===0?1:0;r(e[v].value),l.current[v]?.focus()};return n.jsx(ue,{text:i?a:void 0,children:n.jsxs(ht,{ref:c,role:"radiogroup","aria-label":o,"aria-labelledby":s,"aria-disabled":i||void 0,$disabled:i,children:[h&&u>=0&&n.jsx(pt,{"aria-hidden":"true",$tone:e[u].tone??"neutral",style:{left:h.left,width:h.width}}),e.map((p,b)=>{const v=p.value===t;return n.jsx(mt,{ref:x=>{l.current[b]=x},type:"button",role:"radio","aria-checked":v,"aria-disabled":i||void 0,tabIndex:v?0:-1,$chosen:v,$tone:p.tone??"neutral",onClick:()=>{!i&&!v&&r(p.value)},onKeyDown:x=>m(x,b),children:p.label},p.value)})]})})}const ht=f.div`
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
`,pt=f.span`
  position: absolute;
  top: var(--inset-segment-track);
  bottom: var(--inset-segment-track);
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>Xe[e]};
  box-shadow: inset 0 0 0 var(--border-width-hairline)
    ${({$tone:e})=>Q[e]};
  ${ft("background","box-shadow")}
`,mt=f.button`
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
  ${({$chosen:e,$tone:t})=>e?`background: ${Xe[t]}; color: ${Ct[t]};`:""}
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
`,Rn="Its state has not been read yet";function An(e){return e.command!==void 0?n.jsx(Mn,{...e}):e.control===void 0?n.jsx(gt,{...e}):n.jsx(vt,{...e})}function Mn({command:e,...t}){const r=a=>({kind:"bound",handle:e.handle,args:e.toArgs(a),options:e.options});return n.jsx(gt,{...t,command:void 0,rows:t.rows??(()=>!0),on:r(!0),off:r(!1)})}const re=(e,t)=>JSON.stringify(e)===JSON.stringify(t);function gt({on:e,off:t,state:r,name:a,unavailable:o,advise:s,marking:i,rows:l,...c}){const u=c.onWord??"ON",h=c.offWord??"OFF",m=w=>typeof w=="number"?w>0:w===!0,b=r!=null&&!m(r)?e:t,v=Pe(e),x=Pe(t),$=Pt({command:b,toggle:{state:r,name:a,word:w=>w==null?"":m(w)?u:h,words:[u,h],rows:l??(w=>w.args!==void 0&&(re(w.args,v)||re(w.args,x))),marking:i,unavailable:o,modelled:(w,R)=>re(v,x)?b===e:re(R,v)?!0:re(R,x)?!1:void 0,args:w=>w==null?c.pressableUnlit?x:void 0:m(w)?x:v},advise:s});return n.jsx(vt,{...c,control:$,on:e,off:t})}function vt({control:e,on:t,off:r,onWord:a="ON",offWord:o="OFF",tone:s="go",tip:i,pressableUnlit:l=!1,"aria-label":c}){const{toggleView:u,pressWith:h}=e,m=g.useRef([]),p=g.useRef(null),[b,v]=g.useState(null),x=u!==null&&u.shown!==null&&u.shown!==void 0,$=x?u.on?"on":"off":null,w=$===null?-1:$==="on"?0:1,R=Se(()=>p.current,()=>m.current[w],String(w),!0);if(!u)return null;const j=Ot(e,i),_=!x,S=j.cannotPress||_&&!l,z=j.cannotPressReason??(_?Rn:null),G=u.confirmation==="sent",N=e.toggleAsked===!0?"on":e.toggleAsked===!1?"off":b,E=u.sentence,K=M=>{S||(v(M),h(M==="on"?t:r))},A={on:a,off:o};return n.jsxs(n.Fragment,{children:[n.jsx(ue,{text:j.toggleTip??(S?z??void 0:void 0),children:n.jsxs(Fn,{ref:p,role:"group","aria-label":c,"aria-disabled":S||void 0,$disabled:!1,"data-command-phase":e.phase,"data-command-edge":j.edge,"data-stream":j.stream,"data-predicted":j.predicted,children:[R&&$!==null&&n.jsx(pt,{"aria-hidden":"true",$tone:$==="on"?s:"neutral",style:{left:R.left,width:R.width}}),["on","off"].map((M,W)=>{const P=$===M,U=G&&N===M?u.word:A[M],d=[A[M],...u.reserve.filter(T=>T!==a&&T!==o)],y=n.jsx(Nt,{shown:U,reserve:d});return n.jsx(En,{ref:T=>{m.current[W]=T},type:"button","aria-label":P&&u.marking?.caption?`${A[M]}, ${u.marking.caption}`:A[M],"aria-pressed":x?P:void 0,"aria-disabled":S||void 0,"data-held-button":P&&u.marking?"":void 0,$chosen:P,$tone:M==="on"?s:"neutral",onClick:()=>K(M),children:P&&u.marking?n.jsx(Bt,{kind:u.marking.kind,caption:u.marking.caption,children:y}):y},M)})]})}),n.jsx(ce,{visuallyHidden:!0,children:j.markCarriesIt?"":E??""})]})}const Fn=f(ht)`
  --inset-segment-track: var(--inset-paddle-track);
  gap: 0;
  ${Lt}
`,En=f(mt)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 24px;
  padding: 0 var(--inset-paddle-side-inline);
  line-height: var(--line-height-flush);

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`,zn=f.div`
  display: ${({$size:e})=>e==="hero"?"flex":"inline-flex"};
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.04em * var(--tracking-scale));
  color: ${({$tone:e})=>$e[e]};
  ${({$size:e})=>e==="hero"?L`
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
        `:L`
          align-items: baseline;
          gap: var(--gap-value-tag);
          /* Display tier: the type scale stops at lg, so this stays literal. */
          font-size: 22px;

          /* Too narrow for a caption beside the figure, so it goes under it. */
          ${Ze} {
            flex-wrap: wrap;
          }
        `}
`;function da({size:e="inline",tone:t="neutral",...r}){return n.jsx(zn,{$size:e,$tone:t,...r})}const ua=f.span`
  font-size: var(--font-size-caption);
  font-weight: 400;
  letter-spacing: calc(0.05em * var(--tracking-scale));
  color: var(--color-text-muted);
  text-transform: uppercase;

  /* A caption moves under a wide figure rather than shortening beside it. */
  ${Ze} {
    && {
      min-width: min-content;
    }
  }
`,In="is no longer available";function fa({keys:e,value:t,onChange:r,clearable:a=!1,placeholder:o="Search...",subjectNoun:s="value",id:i,"aria-label":l}){const[c,u]=g.useState(""),[h,m]=g.useState(!1),[p,b]=g.useState(-1),v=g.useRef(null),x=g.useRef(null),$=g.useId(),w=g.useId(),R=g.useId(),j=d=>`${w}-${d}`,_=e.find(d=>d.key===t),S=t!==null&&t!==""&&_===void 0&&e.length>0,z=e.some(d=>d.common),G=g.useMemo(()=>dn(c===""&&z?e.filter(d=>d.common):e,c,(d,y)=>st(d,y)||(d.summary?.toLowerCase().includes(y.toLowerCase())??!1)),[e,c,z]),N=g.useMemo(()=>un(G),[G]),E=g.useMemo(()=>fn(N),[N]),K=g.useCallback(()=>{m(!0),u(""),b(-1)},[]),A=g.useCallback(()=>{m(!1),u(""),b(-1)},[]),M=g.useCallback(d=>{r(d),A()},[r,A]),W=d=>{if(!h){(d.key==="Enter"||d.key==="ArrowDown")&&K();return}switch(d.key){case"Escape":d.stopPropagation(),A();break;case"ArrowDown":d.preventDefault(),b(y=>Oe(y,1,E.length));break;case"ArrowUp":d.preventDefault(),b(y=>Oe(y,-1,E.length));break;case"Enter":{const y=c!=="",T=p>=0?E[p]:y?E[0]:void 0;T&&M(T.key);break}}};g.useEffect(()=>{if(!h)return;const d=y=>{v.current?.contains(y.target)||A()};return document.addEventListener("pointerdown",d),()=>document.removeEventListener("pointerdown",d)},[h,A]);const P=h?c:_?.summary??_?.label??t??"",U=h&&p>=0?E[p]:void 0;return n.jsxs(Cn,{ref:v,children:[n.jsx(Pn,{ref:x,id:i,"aria-label":l,value:P,placeholder:h&&z?`Search all ${e.length} fields...`:t?void 0:o,$hasValue:!!t&&!h,$retired:S&&!h,"aria-invalid":S&&!h?!0:void 0,"aria-describedby":S&&!h?R:void 0,onFocus:K,onBlur:A,onChange:d=>{u(d.target.value),b(-1)},onKeyDown:W,role:"combobox","aria-expanded":h,"aria-controls":$,"aria-autocomplete":"list","aria-activedescendant":U?j(U.key):void 0}),S&&!h&&n.jsx(Bn,{id:R,children:`This ${s} ${In}. Pick another.`}),a&&t&&!h&&n.jsx(On,{children:n.jsx(Dt,{type:"button","aria-label":`Clear ${s}`,onClick:()=>{r(null),A()},children:"×"})}),h&&n.jsx(hn,{id:$,groups:N,flatOptions:E,activeIndex:p,selectedKey:t,getOptionId:j,onHoverIndex:b,onSelectKey:M,"aria-label":l??"Data keys",renderItem:d=>n.jsxs(n.Fragment,{children:[n.jsx(Ln,{children:d.label??d.key}),d.unit&&n.jsx(Nn,{children:d.unit})]})})]})}const Cn=f.div`
  position: relative;
  flex-grow: 1;
  min-width: 0;
`,Pn=f.input`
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

  ${Ht}

  &::placeholder {
    color: var(--color-text-faint);
  }

  @media (pointer: coarse) {
    min-height: var(--touch-target);
    padding: var(--inset-field-touch);
    /* Under a coarse pointer the large step is 17px, above the 16px at which iOS Safari zooms on focus. */
    font-size: var(--font-size-lg);
  }
`,On=f.span`
  position: absolute;
  right: 6px;
  top: 50%;
  transform: translateY(-50%);
  display: inline-flex;

  @media (pointer: coarse) {
    right: 0;
  }
`,Bn=f.div`
  color: var(--color-nogo-text);
  font-size: var(--font-size-compact);
  margin-top: var(--gap-caption);
`,Ln=f.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);

  @media (pointer: coarse) {
    font-size: var(--font-size-prose);
  }
`,Nn=f.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  margin-left: var(--gap-trailing-mark);
`,Dn=6,Hn=3,he={track:8,hub:4,needle:.92},Wn={regular:{size:16,drop:18},large:{size:24,drop:32}};function q(e,t,r,a){const o=a*Math.PI/180;return{x:e+r*Math.sin(o),y:t-r*Math.cos(o)}}function Be(e,t,r,a,o){const s=q(e,t,r,a),i=q(e,t,r,o),l=o-a,c=Math.abs(l)>180?1:0,u=l>=0?1:0;return`M ${s.x.toFixed(2)} ${s.y.toFixed(2)} A ${r} ${r} 0 ${c} ${u} ${i.x.toFixed(2)} ${i.y.toFixed(2)}`}function Gn({value:e,min:t,max:r,width:a=120,height:o=120,startAngle:s=0,sweep:i=360,wrap:l=!1,zones:c,ticks:u,valueLabel:h,readout:m,format:p,needleColor:b="var(--color-text-primary)",trackColor:v="var(--color-border-subtle)","aria-label":x}){const $=X(e),{shown:w,held:R,caption:j,band:_}=$,{anchor:S,tip:z}=Wt(j),G=w?.magnitude??Number.NaN,N=Number.isFinite(G)?w:null,E=t.magnitude,K=r.magnitude,A=K-E,M=Number.isFinite(G)?G:E,W=A>0?l?E+((M-E)%A+A)%A:Math.max(E,Math.min(K,M)):E,P=N!=null,U=N==null?null:{magnitude:l?W:G,unit:N.unit},d=h??(U===null?null:at(U,{format:p})),y=U===null?ve:te(U,{format:p}),T=N==null||_===null?null:it(_,N.unit)??null,C=m!==void 0&&i<=180,F=C?he.track:Dn,At=C?he.hub:Hn,Y=m===void 0?null:Wn[m],D=a/2,I=C&&Y!==null?Math.min((a-F)/2,o-F-Y.drop):Math.min(a,o)/2-F-2,O=C?I+F/2:o/2,ae=k=>{const B=A>0?(k-E)/A:0;return s+B*i},Z=k=>k.max(t).min(r),J=k=>ae(k.magnitude),fe=k=>i!==0?(k-s)/i:0,Te=Je(T===null?void 0:et(fe(ae(W)),[fe(J(Z(T.lo))),fe(J(Z(T.hi)))],tt({wraps:l})))?T:null,Re=i>=360,Ae=q(D,O,I*(C?he.needle:.88),ae(W));return n.jsxs(Un,{...on($),...S,...P?{role:"meter","aria-label":Ee(x,j),...Fe(j),"aria-valuenow":W,"aria-valuemin":E,"aria-valuemax":K,"aria-valuetext":y}:{role:"img","aria-label":Ee(`${x}: ${y}`,j),...Fe(j)},children:[n.jsxs("svg",{width:a,height:o,viewBox:`0 0 ${a} ${o}`,"aria-hidden":"true",style:{display:"block",fontFamily:"var(--font-family-mono)",maxWidth:"100%",height:"auto",overflow:C?"visible":void 0},children:[I>0&&(Re?n.jsx("circle",{cx:D,cy:O,r:I,fill:"none",stroke:v,strokeWidth:F}):n.jsx("path",{d:Be(D,O,I,s,s+i),fill:"none",stroke:v,strokeWidth:F,strokeLinecap:"round"})),I>0&&!Re&&c?.flatMap(k=>{const B=Z(k.from.min(k.to)),H=Z(k.from.max(k.to));return H.greaterThan(B)?[B.greaterThan(t)?null:s,r.greaterThan(H)?null:s+i].flatMap(V=>{if(V===null)return[];const ne=q(D,O,I,V);return[n.jsx("circle",{"data-dial-cap":"",cx:ne.x,cy:ne.y,r:F/2,fill:k.color},`cap-${k.color}-${V}`)]}):[]}),I>0&&c?.map(k=>{const B=Z(k.from.min(k.to)),H=Z(k.from.max(k.to));return H.greaterThan(B)?n.jsx("path",{d:Be(D,O,I,J(B),J(H)),fill:"none",stroke:k.color,strokeWidth:F,strokeLinecap:"butt"},`zone-${k.color}-${J(B)}-${J(H)}`):null}),I>0&&u?.map(k=>{const B=k.value.magnitude,H=ae(B),V=q(D,O,I,H),ne=q(D,O,I-F,H),Me=q(D,O,I-F-8,H);return n.jsxs("g",{children:[n.jsx("line",{x1:ne.x,y1:ne.y,x2:V.x,y2:V.y,stroke:"var(--color-text-faint)",strokeWidth:1}),k.label&&n.jsx("text",{x:Me.x,y:Me.y,textAnchor:"middle",dominantBaseline:"middle",fontSize:9,fill:"var(--color-text-faint)",children:k.label})]},`tick-${B}-${k.label??""}`)}),I>0&&Te!==null&&["lo","hi"].map(k=>{const B=J(Z(Te[k])),H=q(D,O,I-F/2,B),V=q(D,O,I+F/2,B);return n.jsx(Gt,{end:k,x1:H.x,y1:H.y,x2:V.x,y2:V.y},k)}),I>0&&P&&n.jsxs(n.Fragment,{children:[n.jsx("line",{x1:D,y1:O,x2:Ae.x,y2:Ae.y,stroke:b,strokeWidth:2,strokeLinecap:"round"}),n.jsx("circle",{cx:D,cy:O,r:At,fill:b})]}),n.jsxs("text",{x:D,y:C&&Y!==null?O+Y.drop:O+I*.55,textAnchor:"middle",fontSize:C&&Y!==null?Y.size:13,fontWeight:C?void 0:"bold",fill:d===null?"var(--color-text-muted)":"var(--color-text-primary)",children:[d??ve,R&&d!==null&&n.jsx(Ut,{size:C?7:6,figureSize:C&&Y!==null?Y.size:13})]})]}),z]})}const Un=f.div`
  display: block;
  max-width: 100%;
`;function ha({rows:e,segment:t="filters",emptyLabel:r="Nothing matches the filter"}){const a=Kt({segment:t}),o=e.filter(s=>a.matches(s.searchText));return n.jsx(Vt,{filter:a,children:o.length>0?n.jsx(sn,{gap:"related",children:o.map(s=>n.jsx("div",{children:s.node},s.id))}):n.jsx(Qe,{children:r})})}function Kn({lit:e,of:t,tone:r="neutral",label:a}){const o=e===null?"unknown":`${e} of ${t}`;return n.jsx(Vn,{role:"img","aria-label":a===void 0?o:`${a} ${o}`,"data-level-bars":"",children:Array.from({length:t},(s,i)=>n.jsx(qn,{$fill:e!==null&&i<e?Q[r]:null,$height:(i+1)/t},i))})}const Vn=f.span`
  display: inline-flex;
  align-items: flex-end;
  gap: var(--gap-signal-bars);
  height: 0.8em;
  flex: none;
`,qn=f.span`
  width: 0.22em;
  height: ${({$height:e})=>`${Math.round(e*100)}%`};
  background: ${({$fill:e})=>e??"transparent"};
  border: var(--border-width-hairline) solid ${({$fill:e})=>e??"var(--color-border-subtle)"};
`,Yn="8px";function xt({percent:e,tone:t,fillColor:r,trackHeld:a=!1,fillHeld:o=!1,children:s,...i}){return n.jsxs(Qn,{"data-track-held":a?"":void 0,...i,children:[e!==null&&n.jsx(Zn,{$tone:t,$fillColor:r,$held:o,"data-fill-held":o?"":void 0,style:{width:`${e}%`}}),a&&n.jsx(Xn,{"data-track-hatch":"",style:{left:`${e??0}%`}}),s]})}const Qn=f.div`
  width: 100%;
  border-radius: var(--radius-pill);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  overflow: hidden;
  /* Positioned for the fill only: this overflow rounds the fill's ends and would clip any mark drawn over it. */
  position: relative;
  height: ${Yn};
`,Xn=f.div`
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
`,Zn=f.div`
  height: 100%;
  border-radius: var(--radius-pill);
  transition: width var(--duration-slow) var(--ease-standard);
  /* A held reading dims the fill, not the hue and not the whole bar, so a label beside it stays readable. */
  ${({$held:e})=>e?"opacity: 0.55;":""}
  background: ${({$tone:e,$fillColor:t})=>t??Q[e]};

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;function pa({label:e,value:t,capacity:r,format:a,tone:o="neutral",fillColor:s,valueLabel:i,valueLabelNode:l,layout:c="stacked",hideLabel:u=!1,wrapLabel:h=!1,statement:m=!1,reckoned:p=!1,...b}){const v=Le(t,p),x=Le(r,p),$=Jn(v.figure,r===void 0?void 0:x.figure),w=$!==null&&Number.isFinite($)?$:null,R=Math.min(1,Math.max(0,w??0)),j=be(1,w===null?null:xe(x.reading,x.figure,x.figure)),_=be(R,w===null||r!==void 0?null:xe(v.reading,v.figure,null));if(w===null)return u?null:n.jsx($t,{layout:c,label:e,wrapLabel:h,display:n.jsx(bn,{}),...b,children:n.jsx(xt,{percent:null,tone:o,"aria-hidden":"true"})});const S={label:e,layout:c,hideLabel:u,wrapLabel:h,statement:m,pct:Math.round(R*100),tone:o,fillColor:s,trackHeld:x.reading?.state==="held"&&!Ce(x.figure),fillHeld:v.reading?.state==="held"&&!Ce(v.figure),...b};return r!==void 0?n.jsx(qt,{of:v.figure?.unit,format:a,children:n.jsx(tr,{...S,value:t,capacity:r,shown:v,held:x,reckoned:p,endBounds:j,at:R,valueLabel:i,valueLabelNode:l})}):n.jsx(kt,{...S,bounds:_,endBounds:j,display:l??(i===void 0?n.jsx(ee,{value:t,format:a,reckoned:p}):n.jsx(wt,{caption:de(t,p),children:i})),spoken:yt(i===void 0?te(v.figure,{format:a}):bt(i,de(t,p)),_,j)})}function de(e,t=!1){const{held:r,caption:a}=X(e??null,{drawsReckoning:t});return r?a:null}function bt(e,t){return t===null?e:`${e}, ${t}`}function wt({caption:e,children:t}){return e===null?n.jsx(n.Fragment,{children:t}):n.jsx(nt,{caption:e,children:t})}function Le(e,t){return typeof e!="object"||e===null||!("state"in e)?{figure:e??null,reading:null}:{figure:(t?X(e,{drawsReckoning:!0}).shown:e.value)??null,reading:e}}function Jn(e,t){return e===null||t===null||t!==void 0&&!t.isPositive()?null:(t===void 0?e:e.dividedBy(t)).magnitude}function xe(e,t,r){if(e===null||e.reckoning.status!=="available"||t===null)return null;const a=it(e.reckoning.band,t.unit);if(!a)return null;const o={loSaid:a.lo,hiSaid:a.hi,kind:a.kind};return r===null?{lo:oe(a.lo,0),hi:oe(a.hi,0),...o}:r.isPositive()?{lo:oe(a.lo.dividedBy(r),0),hi:oe(a.hi.dividedBy(r),0),...o}:null}function be(e,t){return Je(t===null?void 0:et(e,[t.lo,t.hi],tt()))?t:null}function yt(e,t,r,a){const o=(i,l)=>{const c=te(i.loSaid,a),u=te(i.hiSaid,a);return`${l}with bands at ${c} and ${u}`},s=[t===null?null:o(t,""),r===null?null:o(r,"capacity ")].filter(i=>i!==null);return s.length===0?e:`${e}, ${s.join(", ")}`}function er(e){if(!Number.isFinite(e))return 0;const t=Math.min(1,Math.max(0,e));return Math.round(t*1e4)/100}function ie(e){const t=er(e),r=t<=0?0:t>=100?-2:-1;return{style:{left:`${t}%`,transform:`translateX(${r}px)`}}}function kt({label:e,layout:t,hideLabel:r,wrapLabel:a,statement:o,pct:s,tone:i,fillColor:l,trackHeld:c,fillHeld:u,display:h,spoken:m,bounds:p,endBounds:b,...v}){return n.jsxs($t,{layout:t,label:e,display:h,hideHead:r,wrapLabel:a,statement:o,...v,children:[n.jsx(xt,{percent:s,tone:i,fillColor:l,trackHeld:c,fillHeld:u,role:"meter","aria-label":e,"aria-valuenow":s,"aria-valuemin":0,"aria-valuemax":100,"aria-valuetext":m}),(p!==null||b!==null)&&n.jsxs(cr,{"aria-hidden":"true",children:[p!==null&&n.jsxs(n.Fragment,{children:[n.jsx(se,{"data-bound":"lo",...ie(p.lo)}),n.jsx(se,{"data-bound":"hi",...ie(p.hi)})]}),b!==null&&n.jsxs(n.Fragment,{children:[n.jsx(se,{"data-end-bound":"lo",...ie(b.lo)}),n.jsx(se,{"data-end-bound":"hi",...ie(b.hi)})]})]})]})}function $t({rowAction:e,layout:t,label:r,display:a,hideHead:o=!1,wrapLabel:s=!1,statement:i=!1,children:l,...c}){return o?n.jsxs(pe,{$row:!1,...c,children:[n.jsx(me,{$row:!1,children:l}),i&&n.jsx(lr,{"data-meter-part":"statement",children:a})]}):t==="row"?n.jsxs(pe,{$row:!0,"data-meter-row":"",...c,children:[n.jsx(He,{"data-meter-part":"label",children:r}),n.jsx(me,{$row:!0,"data-meter-part":"bar",children:l}),n.jsxs(We,{$row:!0,$hasAction:e!=null,"data-meter-part":"figure",children:[a,e&&n.jsx(ye,{children:e})]})]}):n.jsxs(pe,{$row:!1,...c,children:[n.jsxs(ar,{children:[n.jsx(He,{$wrap:s,children:r}),n.jsx(We,{$row:!1,children:a})]}),n.jsx(me,{$row:!1,children:l})]})}function tr({value:e,capacity:t,shown:r,held:a,at:o,valueLabel:s,valueLabelNode:i,reckoned:l,...c}){const u=s===void 0,h=ze(u?r.figure:void 0),m=ze(u?a.figure:void 0),p=h??m??{},b=X(e,{drawsReckoning:l}).mark??X(t,{drawsReckoning:l}).mark,v=de(e,l)??de(t,l),x=i??(s!==void 0?n.jsx(wt,{caption:v,children:s}):c.layout==="row"?n.jsxs(ur,{$kind:b??void 0,children:[n.jsx(ee,{value:e,hideUnitInGroup:!0,reckoned:l})," / ",n.jsx(ee,{value:t,reckoned:l}),b!==null&&n.jsx(Yt,{kind:b})]}):n.jsxs(n.Fragment,{children:[n.jsx(dr,{value:e,reckoned:l})," / ",n.jsx(ee,{value:t,reckoned:l})]})),$=s===void 0?`${te(r.figure,p)} of ${te(a.figure,p)}`:bt(s,v),w=be(o,xe(r.reading,r.figure,a.figure));return n.jsx(kt,{...c,display:x,spoken:yt($,w,c.endBounds,p),bounds:w})}const we=48;function ma({children:e,...t}){const r=g.useRef(null);return g.useLayoutEffect(()=>{const a=r.current;if(!a||typeof ResizeObserver>"u")return;const o=()=>{a.clientWidth!==0&&a.toggleAttribute("data-figures-below",!nr(a))};let s=0;const i=()=>{cancelAnimationFrame(s),s=requestAnimationFrame(o)},l=new ResizeObserver(i),c=()=>{l.disconnect(),l.observe(a);for(const h of jt(a))l.observe(h)},u=new MutationObserver(c);return u.observe(a,{childList:!0,subtree:!0}),c(),o(),()=>{cancelAnimationFrame(s),l.disconnect(),u.disconnect()}},[]),n.jsx(rr,{ref:r,...t,children:e})}const ga=f.div.attrs({"data-meter-row-group":""})`
  grid-column: 1 / -1;
  display: grid;
  grid-template-columns: subgrid;
  row-gap: var(--gap-meter-rows);
  min-width: 0;

  & > * {
    grid-column: 1 / -1;
    min-width: 0;
  }
`;function jt(e){return Array.from(e.querySelectorAll(':scope > [data-meter-row] > [data-meter-part="label"], :scope > [data-meter-row] > [data-meter-part="figure"], :scope > [data-meter-row-group] > [data-meter-row] > [data-meter-part="label"], :scope > [data-meter-row-group] > [data-meter-row] > [data-meter-part="figure"]'))}function nr(e){const t=jt(e);if(t.length===0)return!0;let r=0,a=0;for(const c of t)c.dataset.meterPart==="label"?r=Math.max(r,Ne(c)):a=Math.max(a,Ne(c));const o=getComputedStyle(e),s=c=>Number.parseFloat(c)||0,i=s(o.columnGap),l=e.clientWidth-s(o.paddingLeft)-s(o.paddingRight);return r+i+we+i+a<=l}function Ne(e){const t=e.style.whiteSpace;e.style.whiteSpace="nowrap";const r=e.scrollWidth;return e.style.whiteSpace=t,r}const rr=f.div`
  display: grid;
  grid-template-columns:
    minmax(min-content, max-content)
    minmax(${we}px, 1fr)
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
      minmax(${we}px, 1fr);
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
`,De="1px",pe=f.div`
  display: flex;
  width: 100%;
  min-width: 0;
  ${({$row:e})=>e?L`
          flex-direction: row;
          flex-wrap: wrap;
          align-items: center;
          column-gap: var(--gap-meter-columns);
          row-gap: var(--gap-caption);
        `:L`
          flex-direction: column;
          gap: var(--gap-caption);
        `}
`,ar=f.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--gap-label-value);
  min-width: 0;
  /* The value may drop to its own line at narrow widths rather than crushing the label. */
  flex-wrap: wrap;
`,He=f.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: calc(0.06em * var(--tracking-scale));
  ${({$wrap:e})=>e?"overflow-wrap: anywhere;":"white-space: nowrap; overflow: hidden; text-overflow: ellipsis;"}
  /* Never shrinks below the name: overflow hidden zeroes a flex item's automatic minimum size. */
  flex: 0 0 auto;
  max-width: 100%;
`,ye=f.span`
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
`,_t=L`
  & > span:last-child::after,
  & > span:has(+ ${()=>ye})::after {
    content: none;
  }
  & > span:last-child > [data-held-mark],
  & > span:has(+ ${()=>ye}) > [data-held-mark] {
    right: auto;
    left: calc(100% + ${je});
  }
`,or=L`
  padding-right: var(--inset-meter-mark);
  & > span:last-child > [data-held-mark] {
    left: auto;
    right: calc(-1 * var(--inset-meter-mark));
  }
`,ir=L`
  white-space: normal;
  text-align: right;
`,sr=L`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding-right: 0;
`,We=f.span`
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
  ${_t}
  /* Room for the mark at the end of the figure, held whether or not there is one, so a figure that stops updating moves nothing. */
  padding-right: max(calc(${Qt} + ${je}), var(--inset-meter-mark));
  ${({$row:e})=>e?or:""}
  ${({$row:e})=>e?ir:""}
  ${({$row:e,$hasAction:t})=>e&&t?sr:""}
`,lr=f.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
  font-variant-numeric: tabular-nums;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  ${_t}
`,cr=f.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
`,me=f.div`
  position: relative;
  ${({$row:e})=>e?L`
          flex: 1 1 28px;
          min-width: 28px;
        `:""}
`,dr=f(ee)`
  padding-right: calc(${Xt} + ${je});
  &&::after {
    content: none;
  }
`,ur=f(Zt)`
  /* One box the row's figure can wrap inside, so the mark still sits at its end. */
  display: inline-block;
  white-space: inherit;
  & > span > [data-held-mark] {
    display: none;
  }
  & > span::after {
    content: none;
  }
`,se=f.div`
  position: absolute;
  top: ${De};
  bottom: ${De};
  width: 2px;
  background: var(--color-text-primary);
  /* Inset and outset, so the mark keeps an edge against a light or saturated fill on either side of its end. */
  box-shadow:
    0 0 0 1px color-mix(in srgb, var(--color-shadow) 55%, transparent),
    inset 0 0 0 0.5px color-mix(in srgb, var(--color-shadow) 35%, transparent);
  opacity: 0.62;
  pointer-events: none;
`,Ge=g.forwardRef(function(t,r){if(t.command!==void 0)return n.jsx(Jt,{...t});const{pressed:a=!1,tone:o="go",size:s="md",type:i="button","aria-pressed":l,command:c,...u}=t;return n.jsx(rt,{ref:r,type:i,tone:a?o:void 0,size:s,pressed:a,"aria-pressed":l??a,...u})});function Ue(e,t,r,a){const o=t-e;if(o===0){const s=(r+a)/2;return()=>s}return s=>r+(s-e)/o*(a-r)}function fr(e,t,r,a){return e.map((o,s)=>`${s===0?"M":"L"}${r(o).toFixed(2)},${a(t[s]).toFixed(2)}`).join(" ")}function hr({values:e,width:t,height:r,color:a="var(--color-text-primary)",strokeWidth:o=1.5,yDomain:s,showZeroBaseline:i=!1,background:l=!0,"aria-label":c="Trend sparkline"}){const u=g.useMemo(()=>e.filter(_=>Number.isFinite(_)),[e]),h=`sparkline-fill-${g.useId().replace(/:/g,"")}`,m=g.useMemo(()=>{if(s)return s;if(u.length===0)return[0,1];let _=u[0],S=u[0];for(const z of u)z<_&&(_=z),z>S&&(S=z);if(_===S){const z=Math.abs(_)>0?Math.abs(_)*.01:1;return[_-z,S+z]}return[_,S]},[s,u]);if(t<=0||r<=0||u.length<2)return n.jsx("svg",{width:Math.max(0,t),height:Math.max(0,r),role:"img","aria-label":c,style:{display:"block"},children:n.jsx("title",{children:c})});const p=o/2,b=u.map((_,S)=>S),v=Ue(0,u.length-1,0,t),x=Ue(m[0],m[1],r-p,p),$=fr(b,u,v,x),w=`${$} L ${t},${r} L 0,${r} Z`,R=i&&m[0]<=0&&m[1]>=0,j=R?x(0):null;return n.jsxs("svg",{width:t,height:r,role:"img","aria-label":c,style:{display:"block"},children:[n.jsx("title",{children:c}),l&&n.jsx("defs",{children:n.jsxs("linearGradient",{id:h,x1:"0",y1:"0",x2:"0",y2:"1",children:[n.jsx("stop",{offset:"0%",stopColor:a,stopOpacity:"0.25"}),n.jsx("stop",{offset:"100%",stopColor:a,stopOpacity:"0.02"})]})}),R&&j!==null&&n.jsx("line",{x1:0,y1:j,x2:t,y2:j,stroke:"var(--color-border-subtle)",strokeWidth:1}),l&&n.jsx("path",{d:w,fill:`url(#${h})`,stroke:"none"}),n.jsx("path",{d:$,stroke:a,strokeWidth:o,fill:"none",strokeLinejoin:"round",strokeLinecap:"round"})]})}function va({size:e=12,thickness:t=2,color:r="var(--color-accent-fg)","aria-label":a="Loading",...o}){return n.jsx(mr,{...o,role:"status","aria-label":a,$size:e,$thickness:t,$color:r})}const pr=Ye`
  to { transform: rotate(360deg); }
`,mr=f.span`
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
    animation: ${pr} 700ms linear infinite;
  }
`,St=240,gr=8;function vr(e,t){if(e<=0||t<2)return!1;const r=t*St+(t-1)*gr;return e>=r}function xa({tabs:e,activeId:t,onChange:r,expandWhenRoomy:a=!1,"aria-label":o,"aria-labelledby":s,className:i}){const l=g.useId(),c=g.useMemo(()=>e.map((d,y)=>({...d,id:d.id??`tab-${y}`})),[e]),u=t!==void 0,[h,m]=g.useState(()=>t??c[0]?.id??""),p=u?t:h,b=c.find(d=>d.id===p),v=b&&!b.disabled?b:c.find(d=>!d.disabled)??b??c[0],x=g.useCallback(d=>{u||m(d),r?.(d)},[u,r]),$=g.useMemo(()=>c.filter(d=>!d.disabled),[c]),{ref:w,size:R}=en({w:0,h:0}),j=a&&vr(R.w,$.length),_=g.useRef(new Map),S=g.useRef(null),z=g.useRef(null),[G,N]=g.useState(!1),[E,K]=g.useState(null),A=g.useCallback(d=>{S.current=d,K(d)},[]),M=tn(E);g.useLayoutEffect(()=>{const d=S.current;if(!d)return;const y=()=>{N(C=>{C||(z.current=d.scrollWidth);const F=z.current;return F==null?!1:F>d.clientWidth})};y();const T=new ResizeObserver(y);return T.observe(d),()=>T.disconnect()},[j,c.length]);const W=Se(()=>S.current,()=>v?_.current.get(v.id):void 0,`${v?.id}|${c.length}|${j}`),P=g.useCallback((d,y)=>{const T=c.length;for(let C=1;C<=T;C++){const F=c[((d+y*C)%T+T)%T];if(!(!F||F.disabled)){x(F.id),_.current.get(F.id)?.focus();return}}},[c,x]),U=g.useCallback(d=>{const y=c.findIndex(T=>T.id===v?.id);if(!(y<0))switch(d.key){case"ArrowRight":case"ArrowDown":d.preventDefault(),P(y,1);break;case"ArrowLeft":case"ArrowUp":d.preventDefault(),P(y,-1);break;case"Home":d.preventDefault(),P(-1,1);break;case"End":d.preventDefault(),P(c.length,-1);break}},[c,v?.id,P]);return j?n.jsx(Ke,{ref:w,"data-tabs-root":"",className:i,children:n.jsx(nn,{minColWidth:`${St}px`,align:"start",gap:"related-comfortable",children:$.map(d=>n.jsxs(ot,{children:[n.jsxs(ln,{as:"h3",$rule:!0,children:[d.label,d.indicator&&n.jsxs(n.Fragment,{children:[n.jsx(Ve,{"aria-hidden":"true"}),n.jsx(ge,{children:", needs attention"})]})]}),d.content]},d.id))})}):n.jsxs(Ke,{ref:w,"data-tabs-root":"",className:i,children:[n.jsxs(xr,{children:[n.jsx(br,{ref:A,children:n.jsxs(wr,{role:"tablist","aria-label":o,"aria-labelledby":s,children:[W&&n.jsx(yr,{"aria-hidden":"true",style:{left:W.left,width:W.width}}),c.map(d=>{const y=d.id===v?.id;return n.jsxs(kr,{ref:T=>{T?_.current.set(d.id,T):_.current.delete(d.id)},role:"tab",type:"button",id:`${l}${d.id}-tab`,"aria-selected":y,"aria-controls":`${l}${d.id}-panel`,"aria-describedby":d.indicator?`${l}${d.id}-attention`:void 0,tabIndex:y?0:-1,disabled:d.disabled,$active:y,onClick:()=>x(d.id),onKeyDown:U,$compact:G,children:[d.label,d.indicator&&n.jsxs(n.Fragment,{children:[n.jsx(Ve,{"aria-hidden":"true"}),n.jsx("span",{id:`${l}${d.id}-attention`,hidden:!0,children:"Needs attention"})]})]},d.id)})]})}),n.jsx(Ie,{$position:"left",$visible:M.left}),n.jsx(Ie,{$position:"right",$visible:M.right})]}),v&&n.jsx($r,{role:"tabpanel",id:`${l}${v.id}-panel`,"aria-labelledby":`${l}${v.id}-tab`,children:v.content})]})}const Ke=f.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-tabs-panel);
  /* Fills the panel and constrains children, so a flex:1 tab body can scroll. */
  flex: 1;
  min-height: 0;
`,xr=f.div`
  position: relative;
  margin-inline: calc(-1 * var(--bleed-inline));
`,br=f.div`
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
`,wr=f.div`
  position: relative;
  flex: 1 0 auto;
  display: flex;
  gap: var(--gap-tab);
  background: var(--color-surface-sunken);
  border-radius: var(--radius-pill);
  padding: var(--inset-tab-track);
  flex-wrap: nowrap;
`,yr=f.span`
  position: absolute;
  top: var(--inset-tab-track);
  bottom: var(--inset-tab-track);
  border-radius: var(--radius-pill);
  background: var(--color-accent-bg);
  box-shadow: 0 1px 2px color-mix(in srgb, var(--color-shadow) 35%, transparent);
  ${ft()}
`,Ve=f.span`
  display: inline-block;
  width: 7px;
  height: 7px;
  margin-left: var(--gap-trailing-mark);
  vertical-align: middle;
  border-radius: var(--radius-circle);
  background: var(--color-warn-mark);
`,kr=f.button`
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

  ${rn}

  @media (pointer: coarse) {
    min-height: var(--touch-target);
    /* Compact still applies on touch: a tab scrolled half out of view is a smaller target, not a bigger one. */
    ${({$compact:e})=>e?"padding: var(--inset-tab-compact-touch);":"padding: var(--inset-control-touch);"}
  }
`,$r=f.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;function jr(e){return e===null||!e.capacity.isPositive()?null:e.amount.dividedBy(e.capacity).magnitude}const ke={w:5,h:4},_r=8,Sr=7;function ba(e,t){return e===void 0||t===void 0?"normal":e<ke.w||t<ke.h?"tiny":e<_r||t<Sr?"small":"normal"}const Tt=1.6,Tr=1/Tt;function wa(e,t){if(e===void 0||t===void 0||t===0)return{shape:"square",aspect:1};const r=e/t;return r>=Tt?{shape:"landscape",aspect:r}:r<=Tr?{shape:"portrait",aspect:r}:{shape:"square",aspect:r}}function ya({title:e,essentials:t,equalRows:r=!1}){const a=r?void 0:t[0],o=r?t:t.slice(1),{rowsRef:s,drawn:i}=Rr(o),l=t.some(m=>m.urgent!==void 0),c=a!==void 0&&o.length===0&&a.label.toUpperCase()===e.toUpperCase(),u=a?.value!=null&&a.gauge?.style==="arc"?a.gauge:void 0,h=u!==void 0;return n.jsx(an,{panelTitle:e,fitToSize:!0,hoverTitle:!0,panelTrend:a?.trend===void 0?void 0:({w:m,h:p})=>n.jsx(hr,{values:a.trend??[],width:m,height:p,"aria-label":`${a.label} trend`}),sections:n.jsxs(ot,{full:!0,children:[n.jsx(ce,{visuallyHidden:!0,children:Lr(t.filter(m=>m.urgent!==!0))}),l&&n.jsx(ce,{visuallyHidden:!0,assertive:!0,additionsOnly:!0,children:Nr(t).map(m=>n.jsx(g.Fragment,{children:`${m}. `},m))}),a!==void 0&&n.jsxs(Dr,{"data-tiny-essential":"",children:[c||h?n.jsx(ge,{as:"dt",children:a.label}):n.jsx(qe,{children:a.label}),a.value!=null&&u!==void 0?n.jsx(Ir,{essential:a,gauge:u}):a.gauge===void 0?n.jsx(Rt,{$tone:a.tone??"neutral",children:n.jsx(le,{essential:a})}):n.jsxs(Hr,{$tone:a.tone??"neutral",children:[n.jsx(Wr,{children:n.jsx(le,{essential:a})}),n.jsx(zr,{essential:a,gauge:a.gauge})]})]}),o.length>0&&n.jsxs(Kr,{ref:s,$equal:r,children:[o.slice(0,i).map(m=>n.jsxs(Vr,{"data-tiny-essential":"",$equal:r,children:[n.jsx(qe,{children:m.label}),n.jsx(qr,{$tone:m.tone??"neutral",children:n.jsx(le,{essential:m})})]},m.label)),o.slice(i).map(m=>n.jsxs(ge,{as:"div",children:[n.jsx("dt",{children:m.label}),n.jsx("dd",{children:m.control===void 0?n.jsx(le,{essential:m}):m.control.label})]},m.label))]})]})})}function Rr(e){const t=g.useRef(null),[r,a]=g.useState(e.length),[o,s]=g.useState(0),i=e.map(l=>`${l.label}\0${l.word??Ar(l.value)}`).join("");return g.useLayoutEffect(()=>{a(e.length)},[i,o,e.length]),g.useLayoutEffect(()=>{const l=t.current?.closest("[data-panel-fit-body]"),c=l?.firstElementChild;!l||!c||r===0||Mr(c)>l.clientHeight&&a(r-1)}),g.useLayoutEffect(()=>{const l=t.current?.closest("[data-panel-fit-body]");if(!l||typeof ResizeObserver>"u")return;let c=l.clientHeight;const u=new ResizeObserver(()=>{l.clientHeight!==c&&(c=l.clientHeight,s(h=>h+1))});return u.observe(l),()=>u.disconnect()},[]),{rowsRef:t,drawn:r}}function Ar(e){try{return JSON.stringify(e)??""}catch{return String(e)}}function Mr(e){const t=[],r=[];for(const a of Array.from(e.querySelectorAll("[data-tiny-essential]"))){const o=a.getBoundingClientRect();t.push(o.top),r.push(o.bottom)}return t.length===0?0:Math.max(...r)-Math.min(...t)}function le({essential:e}){const{control:t}=e;if(t?.paddle!==void 0)return n.jsx(Yr,{control:t,paddle:t.paddle});if(t?.command!==void 0){const{command:r}=t;return"kind"in r&&r.kind==="value"?n.jsx(Ge,{size:"sm",command:r,state:t.active,name:t.title,unavailable:t.disabled?t.hint??t.title:null,tip:t.hint??t.title,"aria-label":t.title,children:()=>t.label}):n.jsx(rt,{size:"sm",command:r,pressed:t.active,unavailable:t.disabled?t.hint??t.title:null,tip:t.hint??t.title,"aria-label":t.title,blockedAriaLabel:t.title,children:t.label})}return t!==void 0?n.jsx(ue,{text:t.hint??t.title,children:n.jsx(Ge,{size:"sm",pressed:t.active,disabled:t.disabled,onClick:t.onPress,marked:t.held===void 0?null:{kind:"held",caption:t.held},"aria-label":t.title,children:t.label})}):n.jsxs(n.Fragment,{children:[e.level!==void 0&&n.jsx(Kn,{lit:e.level.lit,of:e.level.of,tone:e.tone,label:e.label}),e.word!==void 0?e.word:n.jsx(Er,{essential:e})]})}function Fr(e,t){return typeof e=="object"&&e!==null&&"state"in e?{...e,value:t.abs()}:t.abs()}function Er({essential:e}){const{mark:t,value:r,decimals:a}=e,{held:o,shown:s}=X(r),i=e.signed===!0&&s?.isFinite()===!0,l=i&&a!==void 0&&Math.abs(s.valueOf())<.5*10**-a,c=i&&(l||!s.isNegative())?"+":"",u=l?Fr(r,s):r,h=n.jsxs(n.Fragment,{children:[c,n.jsx(ee,{value:u,decimals:a,scale:"compact",elsewhere:t?.elsewhere===!0&&(o||t.kind===void 0)?t.caption:void 0})]});return t===void 0||o||t.kind===void 0?h:n.jsx(nt,{kind:t.kind,elsewhere:t.elsewhere,caption:t.caption,children:h})}function zr({essential:e,gauge:t}){const{shown:r,held:a}=X(e.value),o=i=>jr({amount:i.max(t.min).min(t.max).minus(t.min),capacity:t.max.minus(t.min)})??0,s=r==null?null:o(r);return n.jsxs(Ur,{"aria-hidden":"true","data-tiny-gauge":"","data-held":a?"":void 0,viewBox:"0 0 100 1",preserveAspectRatio:"none",children:[(t.bands??[]).map(i=>n.jsx("rect",{x:o(i.from)*100,y:0,width:(o(i.to)-o(i.from))*100,height:1,fill:Q[i.tone],opacity:.35},`${o(i.from)}-${o(i.to)}`)),s!==null&&n.jsx("rect",{"data-tiny-gauge-fill":"",x:0,y:0,width:s*100,height:1,fill:Q[e.tone??"neutral"],opacity:a?.55:1})]})}function Ir({essential:e,gauge:t}){const{ref:r,room:a}=Cr(),o=Math.min(a.w,Pr),s=Math.min(a.h-Or,Math.round(o/2)+Br),i=e.value;if(i==null)return null;const l=X(i).shown;return n.jsx(Gr,{ref:r,children:n.jsx(Gn,{startAngle:-90,sweep:180,value:i,min:t.min,max:t.max,zones:(t.bands??[]).map(c=>({from:c.from,to:c.to,color:Q[c.tone]})),width:o,height:s,readout:"large","aria-label":l==null?e.label:`${e.label} ${at(l)}`})})}function Cr(){const e=g.useRef(null),[t,r]=g.useState({w:200,h:110});return g.useLayoutEffect(()=>{const a=e.current?.closest("[data-panel-fit-body]"),o=a?.closest("[data-panel-body]");if(!a||!o||typeof ResizeObserver>"u")return;const s=()=>{const l=getComputedStyle(o),c=getComputedStyle(a),u=o.clientWidth-Number.parseFloat(l.paddingLeft)-Number.parseFloat(l.paddingRight),h=o.clientHeight-Number.parseFloat(l.paddingTop)-Number.parseFloat(l.paddingBottom)-Number.parseFloat(c.marginTop)-Number.parseFloat(c.marginBottom);u>0&&h>0&&r({w:Math.floor(u),h:Math.floor(h)})};s();const i=new ResizeObserver(s);return i.observe(o),()=>i.disconnect()},[]),{ref:e,room:t}}const Pr=280,Or=16,Br=40;function Lr(e){return e.filter(t=>t.word!==void 0).map(t=>`${t.label} ${t.word}`).join(", ")}function Nr(e){return e.filter(t=>t.urgent===!0&&t.word!==void 0).map(t=>`${t.label} ${t.word}`)}function ka(e,t,r){if(e.tiny===void 0||t===void 0||r===void 0)return!1;const a=e.minSize??ke;return t<a.w||r<a.h}function $a(e){return e.tiny!==void 0?cn:e.minSize}const Dr=f.dl`
  display: flex;
  flex-direction: column-reverse;
  align-items: center;
  gap: var(--gap-tiny-content);
  margin: 0;
  min-width: 0;
`,Rt=f.dd`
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
  color: ${({$tone:e})=>$e[e]};
`,Hr=f(Rt)`
  flex-direction: column;
  align-items: stretch;
  gap: var(--gap-caption);
  line-height: var(--line-height-flush);
`,Wr=f.span`
  display: inline-flex;
  align-items: baseline;
  justify-content: center;
  gap: var(--gap-figure-parts);
`,Gr=f.dd`
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
`,Ur=f.svg`
  display: block;
  width: 100%;
  height: var(--size-tiny-gauge);
`,qe=f.dt`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-muted);
  white-space: nowrap;
`,Kr=f.dl`
  ${({$equal:e})=>e?L`
          display: grid;
          grid-template-columns: auto auto;
          justify-content: space-between;
          /* The section around the rows shrinks to its content, so the rows take the tile's width from the fit body, which is the query container. */
          min-width: 100cqw;
          align-items: baseline;
          column-gap: var(--gap-label-value-tight);
          row-gap: var(--gap-related-packed);
        `:L`
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--gap-row-wrap);
        `}
  margin: 0;
  max-width: 100%;
`,Vr=f.div`
  ${({$equal:e})=>e?L`
          display: grid;
          grid-template-columns: subgrid;
          grid-column: 1 / -1;
          align-items: baseline;
          white-space: nowrap;
        `:L`
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: baseline;
          column-gap: var(--gap-label-value-tight);
        `}
  max-width: 100%;
`,qr=f.dd`
  display: inline-flex;
  justify-content: flex-end;
  align-items: baseline;
  gap: var(--gap-figure-parts);
  margin: 0;
  font-size: var(--font-size-value);
  font-weight: var(--font-weight-bold);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  color: ${({$tone:e})=>$e[e]};
`;function Yr({control:e,paddle:t}){const{on:r,off:a,state:o,pressableUnlit:s}=t,i=[r.options.label,a.options.label];return n.jsx(Qr,{children:n.jsx(An,{on:r,off:a,state:o,name:e.title,pressableUnlit:s,rows:l=>i.includes(void 0)||i.includes(l.label),unavailable:e.disabled?e.hint??e.title:null,marking:e.held===void 0?null:{kind:"held",caption:e.held},tip:e.hint??e.title,"aria-label":e.title})})}const Qr=f.span`
  display: inline-flex;
  margin-top: var(--gap-tiny-control-above);
  --inset-paddle-side-inline: var(--inset-paddle-side-inline-tiny);
`;export{hn as C,fa as D,ha as F,Kn as L,pa as M,bn as N,ca as P,da as R,hr as S,St as T,ma as a,ua as b,va as c,sa as d,la as e,xa as f,Ge as g,An as h,Gn as i,ga as j,ke as k,ya as l,dn as m,fn as n,ba as o,wa as p,$a as q,un as r,vr as s,Oe as t,ka as u};
