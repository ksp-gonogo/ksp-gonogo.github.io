import{j as t}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{r as x}from"./ext-react-C0MU9AHG.js";import{eq as _e}from"./provider-arc-wAs0VM6L.js";import"./ksp-enum-names-B4yZNzSX.js";import"./logger-2_QM1wvD.js";import"./use-command-CMv8Prht.js";import{aj as Re,by as Te,q as Be,bX as Ae,P as Fe,bY as Ee,aw as Se,bZ as se,az as ze,bb as Ne,a2 as $e,ab as He,bK as Me}from"./Modal-CxkwnucP.js";import{S as Oe,r as oe,B as Ce,d as De,U as Le}from"./contributionsRead-CR3DH2lS.js";import g from"./ext-styled-components-DeiMR9EC.js";function We({children:e,status:i,gap:s="related-packed",align:r="center"}){return t.jsxs(Re,{align:r,gap:s,justify:"between",wrap:!0,children:[e,i]})}const le=g.div`
  color: var(--color-text-primary);
  font-weight: var(--font-weight-semibold);
  /* One rung above the body the arrangement sets; both halves are declared here, so a site cannot break the step. */
  font-size: var(--font-size-value);
  line-height: var(--line-height-tight);
  /* A content-sized basis, so a long title wraps instead of running into the badge beside it. */
  flex: 1 1 auto;
  min-width: 0;
`,Ge=g.div`
  display: flex;
  align-items: baseline;
  gap: var(--gap-record-lead);
  flex: 1 1 auto;
  min-width: 0;
`;function ce({left:e,right:i,gap:s,children:r}){return t.jsx(We,{align:"baseline",status:i,gap:s,children:e==null?r:t.jsxs(Ge,{children:[e,r]})})}const Pe=g.div`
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
`,A=g.div`
  min-width: 0;
  ${({$side:e})=>e?`flex: 0 0 auto;
    --radius-display-frame: var(--radius-display-frame-aside);`:""}
`,ue=g.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--gap-related);
  flex-wrap: wrap;
`,he=g.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  min-width: 0;
  /* The compact body size, declared here so the title stays one rung above it. */
  font-size: var(--font-size-compact);
`;function X(e,{title:i,titleAs:s,titleLeft:r,titleRight:a,titleGap:l,left:f,right:u,top:d,bottom:c,footer:h,children:p,...b}){const T=i!=null||r!=null||a!=null,y=f!=null||u!=null,j=T&&t.jsx(ce,{left:r,right:a,gap:l,children:i!=null&&t.jsx(le,{as:s,children:i})});return t.jsxs(e,{...b,children:[d!=null&&t.jsx(A,{$side:!1,children:d}),y?t.jsxs(Pe,{children:[f!=null&&t.jsx(A,{$side:!0,children:f}),t.jsxs(de,{children:[j,p]}),u!=null&&t.jsx(A,{$side:!0,children:u})]}):t.jsxs(t.Fragment,{children:[j,p]}),h!=null&&t.jsx(ue,{children:h}),c!=null&&t.jsx(A,{$side:!1,children:c})]})}const Ye={Title:le,TitleRow:ce,Body:de,Aside:A,Footer:ue};function qe({...e}){return X(he,e)}const ut=Object.assign(qe,Ye);function Ie(e,i,s){for(let r=1;r<e.length;r++){const[a,l]=[e[r-1],e[r]];if(s>=Math.min(a,l)&&s<=Math.max(a,l)&&l!==a)return i[r-1]+(i[r]-i[r-1])*(s-a)/(l-a)}}function Ke(e,i){const{shown:s}=oe(e.value,{drawsReckoning:!0}),r=_e(s);return r===null?null:{id:e.id??`threshold-${i}`,value:r,...e.kind==="limit"?{kind:e.kind,bad:e.bad,judgedBy:e.judgedBy}:{kind:e.kind},axis:e.axis,label:[e.label,s?Ee(s):void 0].filter(Boolean).join(": "),spokenLabel:[e.label,Ce(s)].filter(Boolean).join(": "),reading:"state"in e.value?e.value:void 0}}const Ve=Object.freeze([]),Xe={flex:1,display:"flex",position:"relative",minHeight:0,minWidth:0},Qe={flex:1,minHeight:0,minWidth:0},Ue={flex:1,position:"relative",minHeight:0,minWidth:0};function Ze({style:e,children:i}){return t.jsx("div",{"data-unframed":"",style:{...e,display:"flex",flexDirection:"column"},children:i})}function ht({series:e,xDomain:i,yDomainPrimary:s,yDomainSecondary:r,yScalePrimary:a,yScaleSecondary:l,xTickFormat:f,xReadFormat:u,yTickFormat:d,xUnit:c,yUnit:h,thresholds:p,referenceCurves:b,layers:T,xKind:y,xAxisLabel:j,yAxisLabel:F,ySecondaryAxisLabel:H,"aria-label":M,hideXAxis:O,spatial:C,gridScale:E,crosshair:w,legend:D,density:L,notice:W,emptyState:S,footer:z,plotReadout:N,chrome:G,title:k,headerActions:P,height:Y,children:q}){return t.jsx(fe,{series:e,xDomain:i,yDomainPrimary:s,yDomainSecondary:r,yScalePrimary:a,yScaleSecondary:l,xTickFormat:f,xReadFormat:u,yTickFormat:d,xUnit:c,yUnit:h,thresholds:p,referenceCurves:b,layers:T,xKind:y,xAxisLabel:j,yAxisLabel:F,ySecondaryAxisLabel:H,"aria-label":M,hideXAxis:O,spatial:C,gridScale:E,crosshair:w,legend:D,density:L,notice:W,emptyState:S,footer:z,plotReadout:N,chrome:G,title:k,headerActions:P,height:Y,children:q})}function ft(e){return t.jsx(fe,{...e,framed:!1})}function fe({series:e,xDomain:i,yDomainPrimary:s,yDomainSecondary:r,yScalePrimary:a,yScaleSecondary:l,xTickFormat:f,xReadFormat:u,yTickFormat:d,yTickValues:c,yGutter:h,xUnit:p,yUnit:b,thresholds:T,referenceCurves:y,layers:j,xKind:F="time",xAxisLabel:H,yAxisLabel:M,ySecondaryAxisLabel:O,"aria-label":C,hideXAxis:E,spatial:w,gridScale:D,crosshair:L,legend:W,density:S="chart",notice:z,emptyState:N,footer:G,plotReadout:k,chrome:P="panel",framed:Y=!0,title:q,headerActions:pe,height:Q,children:me}){const I=j??Ve,U=F==="time",Z=x.useRef(null),[$,xe]=x.useState(null),J=x.useRef(null),[K,ge]=x.useState(null);x.useEffect(()=>{const n=Z.current;if(!n||typeof ResizeObserver>"u")return;const o=new ResizeObserver(v=>{const{width:R,height:m}=v[0].contentRect;xe({w:Math.floor(R),h:Math.floor(m)})});return o.observe(n),()=>o.disconnect()},[]),x.useEffect(()=>{const n=J.current;if(!n||typeof ResizeObserver>"u")return;const o=new ResizeObserver(v=>{const{width:R,height:m}=v[0].contentRect;ge({w:Math.floor(R),h:Math.floor(m)})});return o.observe(n),()=>o.disconnect()},[]);const ve=(T??[]).map(Ke).filter(n=>n!==null),ee=!U&&y?y.map(n=>({id:`__ref_${n.id}`,label:n.label,axis:n.axis??"primary",color:n.color??"var(--color-text-faint)",type:"line",dashed:!0,readBetween:!0,data:{x:n.xs,y:n.ys}})):[],te=[...e,...ee],be=f??(p?(n,o,v)=>se(p,n,v):void 0),ye=d??(b?(n,o)=>se(b,n,o,a):void 0),je=e.length===0&&ee.length===0&&I.length===0,ne=I.length>0||te.some(n=>(n.data.x?.length??0)>0),_=[];je&&N!==void 0&&_.push(N),z&&_.push(z);const B=K?Te({width:K.w,height:K.h,plotHasData:ne}):ne?"inline":"center",V=t.jsx(Se,{placement:B,children:_.map((n,o)=>t.jsx("div",{children:n},o))}),we=(()=>{if(U)return;const n=e.find(m=>m.type!=="band"&&m.data.x.length>0);if(!n)return;let o=n.data.x.length-1;for(;o>=0&&!(Number.isFinite(n.data.x[o])&&Number.isFinite(n.data.y[o]));)o-=1;if(o<0)return;const v=n.data.x[o],R={};for(const m of y??[]){const re=Ie(m.xs,m.ys,v);re!==void 0&&(R[m.id]=re)}return{x:v,y:n.data.y[o],references:R}})(),ke=S==="compact"||!Y?Ze:Be,ie=t.jsxs("div",{ref:J,style:{...Xe,...Q===void 0?{}:{flex:"0 0 auto",height:Q},flexDirection:B==="beside"?"row":"column"},children:[t.jsxs(ke,{style:Qe,footer:G,children:[t.jsxs("div",{ref:Z,style:Ue,children:[$&&t.jsx(Ae,{series:te,xDomain:i,xTickFormat:be,xReadFormat:u,yDomainPrimary:s,yDomainSecondary:r,yScalePrimary:a,yScaleSecondary:l,yTickFormat:ye,yTickValues:c,yGutter:h,thresholds:ve,layers:I,hideXAxis:E,spatial:w,gridScale:D,"aria-label":C,legend:W,density:S,crosshair:L??!E,xKind:F,xAxisLabel:w?void 0:H,yAxisLabel:w?void 0:M,yTickUnit:d?void 0:b,ySecondaryAxisLabel:w?void 0:O,card:typeof k=="function"?n=>k({width:n.width,height:n.height,present:we,compact:n.form>0,tight:n.form>1}):k,cardForms:typeof k=="function"?3:1,plotNotice:_.length>0&&B==="center"?V:void 0,width:$.w,height:$.h}),!$&&_.length>0&&B==="center"&&V]}),me]}),_.length>0&&B!=="center"&&V]});return P==="bare"?ie:t.jsx(Fe,{panelTitle:q,panelAside:pe,sections:t.jsx(Oe,{fill:!0,children:ie})})}function Je(e){if(e.frame==="scet")return{token:"SCET",spoken:"spacecraft event time",title:"Spacecraft event time: when this happens at the craft"};const{vantage:i}=e;return i===void 0?{token:"RECEIVED",spoken:"received",title:"When the telemetry showing this arrives"}:{token:`AT ${i}`,spoken:`received at ${i}`,title:`When the telemetry showing this arrives at ${i}`}}const et=g.span`
  font-size: max(0.72em, 10px);
  opacity: 0.72;
  white-space: nowrap;
  text-transform: none;
`;function pt({value:e,context:i}){const r=oe(typeof e=="number"?void 0:e),{shown:a,held:l,caption:f}=r,u=typeof e=="number"?e:a?.magnitude,d=De({...r,shown:u}),c=i&&Je(i),h=Le(u??Number.NaN);return t.jsxs(t.Fragment,{children:[l?t.jsx(ze,{...d,caption:f,children:h}):t.jsx("span",{"data-figure":d["data-figure"],children:h}),c&&t.jsxs(t.Fragment,{children:[" ",t.jsx(Ne,{text:c.title,focusable:!0,children:t.jsxs(et,{children:[t.jsx("span",{"aria-hidden":"true",children:c.token}),t.jsx($e,{children:c.spoken})]})})]})]})}const ae=g(he)`
  --gap-related: var(--gap-related-comfortable);
  --bleed-inline: 0px;

  background: var(--color-surface-sunken);
  border: var(--border-width-hairline) solid ${({$tone:e})=>Me(e)};
  border-radius: var(--radius-regular);
  /* A banner is its own strip of the screen, so it takes the roomier inset. */
  padding: var(--inset-surface-standalone);
`;function mt({tone:e="warn",assertive:i=!1,role:s,children:r,...a}){const l=x.useRef(null),[f,u]=x.useState("");if(x.useEffect(()=>{const c=l.current;if(i||s!==void 0||c===null)return;const h=tt(c);u(p=>p===h?p:h)}),i)return X(ae,{...a,children:r,role:s??"alert","aria-live":s===void 0?"assertive":void 0,$tone:e});const d=X(ae,{...a,children:r,ref:l,role:s??"note",$tone:e});return s!==void 0?d:t.jsxs(t.Fragment,{children:[d,t.jsx(He,{visuallyHidden:!0,children:f})]})}function tt(e){const i=[],s=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let r=s.nextNode();r!==null;r=s.nextNode())i.push(r.textContent??"");return i.join(" ").replace(/\s+/g," ").trim()}export{ut as B,ht as G,pt as M,mt as N,We as S,ft as U,Ye as a,he as b,X as r};
