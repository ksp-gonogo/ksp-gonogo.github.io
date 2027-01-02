import{j as t}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{r as x}from"./ext-react-C0MU9AHG.js";import{eA as Te}from"./same-curve-CWnipM9P.js";import"./ksp-enum-names-Df95i9pv.js";import"./logger-2_QM1wvD.js";import"./use-command-C_BV-0c0.js";import{al as Be,by as Ae,q as Fe,bX as Ee,P as Ne,bY as Se,ay as $e,bZ as se,aB as ze,ad as He,a2 as Me,ab as Oe,bK as Ce}from"./Modal-BedXuiGz.js";import{S as De,r as oe,E as Le,e as We,U as Ge}from"./contributionsRead-BLUnO3e9.js";import g from"./ext-styled-components-DeiMR9EC.js";function Pe({children:e,status:i,gap:s="related-packed",align:r="center"}){return t.jsxs(Be,{align:r,gap:s,justify:"between",wrap:!0,children:[e,i]})}const le=g.div`
  color: var(--color-text-primary);
  font-weight: var(--font-weight-semibold);
  /* One rung above the body the arrangement sets; both halves are declared here, so a site cannot break the step. */
  font-size: var(--font-size-value);
  line-height: var(--line-height-tight);
  /* A content-sized basis, so a long title wraps instead of running into the badge beside it. */
  flex: 1 1 auto;
  min-width: 0;
`,Ye=g.div`
  display: flex;
  align-items: baseline;
  gap: var(--gap-record-lead);
  flex: 1 1 auto;
  min-width: 0;
`;function ce({left:e,right:i,gap:s,children:r}){return t.jsx(Pe,{align:"baseline",status:i,gap:s,children:e==null?r:t.jsxs(Ye,{children:[e,r]})})}const Ie=g.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--gap-related);
`,de=g.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  flex: 1 1 var(--block-body-floor, 9rem);
  min-width: 0;
`,F=g.div`
  min-width: 0;
  ${({$side:e})=>e?`flex: 0 0 auto;
    --radius-display-frame: var(--radius-display-frame-aside);`:""}
`,he=g.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--gap-related);
  flex-wrap: wrap;
`,ue=g.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  min-width: 0;
  /* The compact body size, declared here so the title stays one rung above it. */
  font-size: var(--font-size-compact);
`;function X(e,{title:i,titleAs:s,titleLeft:r,titleRight:a,titleGap:l,left:f,right:h,top:d,bottom:c,footer:u,children:p,...b}){const T=i!=null||r!=null||a!=null,y=f!=null||h!=null,w=T&&t.jsx(ce,{left:r,right:a,gap:l,children:i!=null&&t.jsx(le,{as:s,children:i})});return t.jsxs(e,{...b,children:[d!=null&&t.jsx(F,{$side:!1,children:d}),y?t.jsxs(Ie,{children:[f!=null&&t.jsx(F,{$side:!0,children:f}),t.jsxs(de,{children:[w,p]}),h!=null&&t.jsx(F,{$side:!0,children:h})]}):t.jsxs(t.Fragment,{children:[w,p]}),u!=null&&t.jsx(he,{children:u}),c!=null&&t.jsx(F,{$side:!1,children:c})]})}const qe={Title:le,TitleRow:ce,Body:de,Aside:F,Footer:he};function Ke({...e}){return X(ue,e)}const ft=Object.assign(Ke,qe);function Ve(e,i,s){for(let r=1;r<e.length;r++){const[a,l]=[e[r-1],e[r]];if(s>=Math.min(a,l)&&s<=Math.max(a,l)&&l!==a)return i[r-1]+(i[r]-i[r-1])*(s-a)/(l-a)}}function Xe(e,i){const{shown:s}=oe(e.value,{drawsReckoning:!0}),r=Te(s);return r===null?null:{id:e.id??`threshold-${i}`,value:r,...e.kind==="limit"?{kind:e.kind,bad:e.bad,judgedBy:e.judgedBy}:{kind:e.kind},axis:e.axis,label:[e.label,s?Se(s):void 0].filter(Boolean).join(": "),spokenLabel:[e.label,Le(s)].filter(Boolean).join(": "),reading:"state"in e.value?e.value:void 0}}const Qe=Object.freeze([]),Ue={flex:1,display:"flex",position:"relative",minHeight:0,minWidth:0},Ze={flex:1,minHeight:0,minWidth:0},Je={flex:1,position:"relative",minHeight:0,minWidth:0};function et({style:e,children:i}){return t.jsx("div",{"data-unframed":"",style:{...e,display:"flex",flexDirection:"column"},children:i})}function pt({series:e,xDomain:i,yDomainPrimary:s,yDomainSecondary:r,yScalePrimary:a,yScaleSecondary:l,xTickFormat:f,xReadFormat:h,yTickFormat:d,xUnit:c,yUnit:u,thresholds:p,referenceCurves:b,layers:T,xKind:y,xAxisLabel:w,yAxisLabel:E,ySecondaryAxisLabel:M,"aria-label":O,hideXAxis:C,spatial:D,gridScale:N,crosshair:j,legend:L,density:W,notice:G,emptyState:S,footer:$,plotReadout:z,chrome:P,title:k,headerActions:Y,height:B,children:I}){return t.jsx(fe,{series:e,xDomain:i,yDomainPrimary:s,yDomainSecondary:r,yScalePrimary:a,yScaleSecondary:l,xTickFormat:f,xReadFormat:h,yTickFormat:d,xUnit:c,yUnit:u,thresholds:p,referenceCurves:b,layers:T,xKind:y,xAxisLabel:w,yAxisLabel:E,ySecondaryAxisLabel:M,"aria-label":O,hideXAxis:C,spatial:D,gridScale:N,crosshair:j,legend:L,density:W,notice:G,emptyState:S,footer:$,plotReadout:z,chrome:P,title:k,headerActions:Y,height:B,children:I})}function mt(e){return t.jsx(fe,{...e,framed:!1})}function fe({series:e,xDomain:i,yDomainPrimary:s,yDomainSecondary:r,yScalePrimary:a,yScaleSecondary:l,xTickFormat:f,xReadFormat:h,yTickFormat:d,yTickValues:c,yGutter:u,xUnit:p,yUnit:b,thresholds:T,referenceCurves:y,layers:w,xKind:E="time",xAxisLabel:M,yAxisLabel:O,ySecondaryAxisLabel:C,"aria-label":D,hideXAxis:N,spatial:j,gridScale:L,crosshair:W,legend:G,density:S="chart",notice:$,emptyState:z,footer:P,plotReadout:k,chrome:Y="panel",plotSize:B,framed:I=!0,title:pe,headerActions:me,height:Q,children:xe}){const q=w??Qe,U=E==="time",Z=x.useRef(null),[ge,ve]=x.useState(null),H=B?{w:B.width,h:B.height}:ge,J=x.useRef(null),[K,be]=x.useState(null);x.useEffect(()=>{const n=Z.current;if(!n||typeof ResizeObserver>"u")return;const o=new ResizeObserver(v=>{const{width:R,height:m}=v[0].contentRect;ve({w:Math.floor(R),h:Math.floor(m)})});return o.observe(n),()=>o.disconnect()},[]),x.useEffect(()=>{const n=J.current;if(!n||typeof ResizeObserver>"u")return;const o=new ResizeObserver(v=>{const{width:R,height:m}=v[0].contentRect;be({w:Math.floor(R),h:Math.floor(m)})});return o.observe(n),()=>o.disconnect()},[]);const ye=(T??[]).map(Xe).filter(n=>n!==null),ee=!U&&y?y.map(n=>({id:`__ref_${n.id}`,label:n.label,axis:n.axis??"primary",color:n.color??"var(--color-text-faint)",type:"line",dashed:!0,readBetween:!0,data:{x:n.xs,y:n.ys}})):[],te=[...e,...ee],we=f??(p?(n,o,v)=>se(p,n,v):void 0),je=d??(b?(n,o)=>se(b,n,o,a):void 0),ke=e.length===0&&ee.length===0&&q.length===0,ne=q.length>0||te.some(n=>(n.data.x?.length??0)>0),_=[];ke&&z!==void 0&&_.push(z),$&&_.push($);const A=K?Ae({width:K.w,height:K.h,plotHasData:ne}):ne?"inline":"center",V=t.jsx($e,{placement:A,children:_.map((n,o)=>t.jsx("div",{children:n},o))}),_e=(()=>{if(U)return;const n=e.find(m=>m.type!=="band"&&m.data.x.length>0);if(!n)return;let o=n.data.x.length-1;for(;o>=0&&!(Number.isFinite(n.data.x[o])&&Number.isFinite(n.data.y[o]));)o-=1;if(o<0)return;const v=n.data.x[o],R={};for(const m of y??[]){const re=Ve(m.xs,m.ys,v);re!==void 0&&(R[m.id]=re)}return{x:v,y:n.data.y[o],references:R}})(),Re=S==="compact"||!I?et:Fe,ie=t.jsxs("div",{ref:J,style:{...Ue,...Q===void 0?{}:{flex:"0 0 auto",height:Q},flexDirection:A==="beside"?"row":"column"},children:[t.jsxs(Re,{style:Ze,footer:P,children:[t.jsxs("div",{ref:Z,style:Je,children:[H&&t.jsx(Ee,{series:te,xDomain:i,xTickFormat:we,xReadFormat:h,yDomainPrimary:s,yDomainSecondary:r,yScalePrimary:a,yScaleSecondary:l,yTickFormat:je,yTickValues:c,yGutter:u,thresholds:ye,layers:q,hideXAxis:N,spatial:j,gridScale:L,"aria-label":D,legend:G,density:S,crosshair:W??!N,xKind:E,xAxisLabel:j?void 0:M,yAxisLabel:j?void 0:O,yTickUnit:d?void 0:b,ySecondaryAxisLabel:j?void 0:C,card:typeof k=="function"?n=>k({width:n.width,height:n.height,present:_e,compact:n.form>0,tight:n.form>1}):k,cardForms:typeof k=="function"?3:1,plotNotice:_.length>0&&A==="center"?V:void 0,width:H.w,height:H.h}),!H&&_.length>0&&A==="center"&&V]}),xe]}),_.length>0&&A!=="center"&&V]});return Y==="bare"?ie:t.jsx(Ne,{panelTitle:pe,panelAside:me,sections:t.jsx(De,{fill:!0,children:ie})})}function tt(e){if(e.frame==="scet")return{token:"SCET",spoken:"spacecraft event time",title:"Spacecraft event time: when this happens at the craft"};const{vantage:i}=e;return i===void 0?{token:"RECEIVED",spoken:"received",title:"When the telemetry showing this arrives"}:{token:`AT ${i}`,spoken:`received at ${i}`,title:`When the telemetry showing this arrives at ${i}`}}const nt=g.span`
  font-size: max(0.72em, 10px);
  opacity: 0.72;
  white-space: nowrap;
  text-transform: none;
`;function xt({value:e,context:i}){const r=oe(typeof e=="number"?void 0:e),{shown:a,held:l,caption:f}=r,h=typeof e=="number"?e:a?.magnitude,d=We({...r,shown:h}),c=i&&tt(i),u=Ge(h??Number.NaN);return t.jsxs(t.Fragment,{children:[l?t.jsx(ze,{...d,caption:f,children:u}):t.jsx("span",{"data-figure":d["data-figure"],children:u}),c&&t.jsxs(t.Fragment,{children:[" ",t.jsx(He,{text:c.title,focusable:!0,children:t.jsxs(nt,{children:[t.jsx("span",{"aria-hidden":"true",children:c.token}),t.jsx(Me,{children:c.spoken})]})})]})]})}const ae=g(ue)`
  --gap-related: var(--gap-related-comfortable);
  --bleed-inline: 0px;

  background: var(--color-surface-sunken);
  border: var(--border-width-hairline) solid ${({$tone:e})=>Ce(e)};
  border-radius: var(--radius-regular);
  /* A banner is its own strip of the screen, so it takes the roomier inset. */
  padding: var(--inset-surface-standalone);
`;function gt({tone:e="warn",assertive:i=!1,role:s,children:r,...a}){const l=x.useRef(null),[f,h]=x.useState("");if(x.useEffect(()=>{const c=l.current;if(i||s!==void 0||c===null)return;const u=it(c);h(p=>p===u?p:u)}),i)return X(ae,{...a,children:r,role:s??"alert","aria-live":s===void 0?"assertive":void 0,$tone:e});const d=X(ae,{...a,children:r,ref:l,role:s??"note",$tone:e});return s!==void 0?d:t.jsxs(t.Fragment,{children:[d,t.jsx(Oe,{visuallyHidden:!0,children:f})]})}function it(e){const i=[],s=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let r=s.nextNode();r!==null;r=s.nextNode())i.push(r.textContent??"");return i.join(" ").replace(/\s+/g," ").trim()}export{ft as B,pt as G,xt as M,gt as N,Pe as S,mt as U,qe as a,ue as b,X as r};
