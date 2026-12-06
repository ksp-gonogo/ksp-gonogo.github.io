import{j as t}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{r as x}from"./ext-react-C0MU9AHG.js";import{e3 as _e}from"./context-DFn2Ufef.js";import"./ksp-enum-names-CmLYfuW3.js";import"./logger-2_QM1wvD.js";import"./use-command-u8ggRvy-.js";import{al as Re,bF as Te,q as Be,c2 as Ae,P as Fe,ac as oe,c3 as Ee,ay as Se,c4 as ae,ad as Ne,aB as ze,bd as $e,a2 as He,ab as Me,bR as Oe}from"./Modal-Cp385Jhl.js";import{S as Ce,p as De,I as Le}from"./contributionsRead-CSNn4bES.js";import g from"./ext-styled-components-DAuodqsN.js";function We({children:e,status:i,gap:a="related-packed",align:r="center"}){return t.jsxs(Re,{align:r,gap:a,justify:"between",wrap:!0,children:[e,i]})}const le=g.div`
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
`;function ce({left:e,right:i,gap:a,children:r}){return t.jsx(We,{align:"baseline",status:i,gap:a,children:e==null?r:t.jsxs(Ge,{children:[e,r]})})}const Pe=g.div`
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
`;function Q(e,{title:i,titleAs:a,titleLeft:r,titleRight:s,titleGap:l,left:f,right:h,top:d,bottom:c,footer:u,children:p,...b}){const T=i!=null||r!=null||s!=null,y=f!=null||h!=null,w=T&&t.jsx(ce,{left:r,right:s,gap:l,children:i!=null&&t.jsx(le,{as:a,children:i})});return t.jsxs(e,{...b,children:[d!=null&&t.jsx(A,{$side:!1,children:d}),y?t.jsxs(Pe,{children:[f!=null&&t.jsx(A,{$side:!0,children:f}),t.jsxs(de,{children:[w,p]}),h!=null&&t.jsx(A,{$side:!0,children:h})]}):t.jsxs(t.Fragment,{children:[w,p]}),u!=null&&t.jsx(he,{children:u}),c!=null&&t.jsx(A,{$side:!1,children:c})]})}const Ie={Title:le,TitleRow:ce,Body:de,Aside:A,Footer:he};function Ye({...e}){return Q(ue,e)}const ht=Object.assign(Ye,Ie);function qe(e,i,a){for(let r=1;r<e.length;r++){const[s,l]=[e[r-1],e[r]];if(a>=Math.min(s,l)&&a<=Math.max(s,l)&&l!==s)return i[r-1]+(i[r]-i[r-1])*(a-s)/(l-s)}}function Ve(e,i){const{shown:a}=oe(e.value,{drawsReckoning:!0}),r=_e(a);return r===null?null:{id:e.id??`threshold-${i}`,value:r,...e.kind==="limit"?{kind:e.kind,bad:e.bad}:{kind:e.kind},axis:e.axis,label:[e.label,a?Ee(a):void 0].filter(Boolean).join(": "),spokenLabel:[e.label,De(a)].filter(Boolean).join(": "),reading:"state"in e.value?e.value:void 0}}const Ke=Object.freeze([]),Qe={flex:1,display:"flex",position:"relative",minHeight:0,minWidth:0},Xe={flex:1,minHeight:0,minWidth:0},Je={flex:1,position:"relative",minHeight:0,minWidth:0};function Ue({style:e,children:i}){return t.jsx("div",{"data-unframed":"",style:{...e,display:"flex",flexDirection:"column"},children:i})}function ut({series:e,xDomain:i,yDomainPrimary:a,yDomainSecondary:r,yScalePrimary:s,yScaleSecondary:l,xTickFormat:f,xReadFormat:h,yTickFormat:d,xUnit:c,yUnit:u,thresholds:p,referenceCurves:b,layers:T,xKind:y,xAxisLabel:w,yAxisLabel:F,ySecondaryAxisLabel:H,"aria-label":M,hideXAxis:O,spatial:C,gridScale:E,crosshair:j,legend:D,density:L,notice:W,emptyState:S,footer:N,plotReadout:z,chrome:G,title:k,headerActions:P,height:I,children:Y}){return t.jsx(fe,{series:e,xDomain:i,yDomainPrimary:a,yDomainSecondary:r,yScalePrimary:s,yScaleSecondary:l,xTickFormat:f,xReadFormat:h,yTickFormat:d,xUnit:c,yUnit:u,thresholds:p,referenceCurves:b,layers:T,xKind:y,xAxisLabel:w,yAxisLabel:F,ySecondaryAxisLabel:H,"aria-label":M,hideXAxis:O,spatial:C,gridScale:E,crosshair:j,legend:D,density:L,notice:W,emptyState:S,footer:N,plotReadout:z,chrome:G,title:k,headerActions:P,height:I,children:Y})}function ft(e){return t.jsx(fe,{...e,framed:!1})}function fe({series:e,xDomain:i,yDomainPrimary:a,yDomainSecondary:r,yScalePrimary:s,yScaleSecondary:l,xTickFormat:f,xReadFormat:h,yTickFormat:d,yTickValues:c,yGutter:u,xUnit:p,yUnit:b,thresholds:T,referenceCurves:y,layers:w,xKind:F="time",xAxisLabel:H,yAxisLabel:M,ySecondaryAxisLabel:O,"aria-label":C,hideXAxis:E,spatial:j,gridScale:D,crosshair:L,legend:W,density:S="chart",notice:N,emptyState:z,footer:G,plotReadout:k,chrome:P="panel",framed:I=!0,title:Y,headerActions:pe,height:X,children:me}){const q=w??Ke,J=F==="time",U=x.useRef(null),[$,xe]=x.useState(null),Z=x.useRef(null),[V,ge]=x.useState(null);x.useEffect(()=>{const n=U.current;if(!n||typeof ResizeObserver>"u")return;const o=new ResizeObserver(v=>{const{width:R,height:m}=v[0].contentRect;xe({w:Math.floor(R),h:Math.floor(m)})});return o.observe(n),()=>o.disconnect()},[]),x.useEffect(()=>{const n=Z.current;if(!n||typeof ResizeObserver>"u")return;const o=new ResizeObserver(v=>{const{width:R,height:m}=v[0].contentRect;ge({w:Math.floor(R),h:Math.floor(m)})});return o.observe(n),()=>o.disconnect()},[]);const ve=(T??[]).map(Ve).filter(n=>n!==null),ee=!J&&y?y.map(n=>({id:`__ref_${n.id}`,label:n.label,axis:n.axis??"primary",color:n.color??"var(--color-text-faint)",type:"line",dashed:!0,readBetween:!0,data:{x:n.xs,y:n.ys}})):[],te=[...e,...ee],be=f??(p?(n,o,v)=>ae(p,n,v):void 0),ye=d??(b?(n,o)=>ae(b,n,o,s):void 0),we=e.length===0&&ee.length===0&&q.length===0,ne=q.length>0||te.some(n=>(n.data.x?.length??0)>0),_=[];we&&z!==void 0&&_.push(z),N&&_.push(N);const B=V?Te({width:V.w,height:V.h,plotHasData:ne}):ne?"inline":"center",K=t.jsx(Se,{placement:B,children:_.map((n,o)=>t.jsx("div",{children:n},o))}),je=(()=>{if(J)return;const n=e.find(m=>m.type!=="band"&&m.data.x.length>0);if(!n)return;let o=n.data.x.length-1;for(;o>=0&&!(Number.isFinite(n.data.x[o])&&Number.isFinite(n.data.y[o]));)o-=1;if(o<0)return;const v=n.data.x[o],R={};for(const m of y??[]){const re=qe(m.xs,m.ys,v);re!==void 0&&(R[m.id]=re)}return{x:v,y:n.data.y[o],references:R}})(),ke=S==="compact"||!I?Ue:Be,ie=t.jsxs("div",{ref:Z,style:{...Qe,...X===void 0?{}:{flex:"0 0 auto",height:X},flexDirection:B==="beside"?"row":"column"},children:[t.jsxs(ke,{style:Xe,footer:G,children:[t.jsxs("div",{ref:U,style:Je,children:[$&&t.jsx(Ae,{series:te,xDomain:i,xTickFormat:be,xReadFormat:h,yDomainPrimary:a,yDomainSecondary:r,yScalePrimary:s,yScaleSecondary:l,yTickFormat:ye,yTickValues:c,yGutter:u,thresholds:ve,layers:q,hideXAxis:E,spatial:j,gridScale:D,"aria-label":C,legend:W,density:S,crosshair:L??!E,xKind:F,xAxisLabel:j?void 0:H,yAxisLabel:j?void 0:M,yTickUnit:d?void 0:b,ySecondaryAxisLabel:j?void 0:O,card:typeof k=="function"?n=>k({width:n.width,height:n.height,present:je,compact:n.form>0,tight:n.form>1}):k,cardForms:typeof k=="function"?3:1,plotNotice:_.length>0&&B==="center"?K:void 0,width:$.w,height:$.h}),!$&&_.length>0&&B==="center"&&K]}),me]}),_.length>0&&B!=="center"&&K]});return P==="bare"?ie:t.jsx(Fe,{panelTitle:Y,panelAside:pe,sections:t.jsx(Ce,{fill:!0,children:ie})})}function Ze(e){if(e.frame==="scet")return{token:"SCET",spoken:"spacecraft event time",title:"Spacecraft event time: when this happens at the craft"};const{vantage:i}=e;return i===void 0?{token:"RECEIVED",spoken:"received",title:"When the telemetry showing this arrives"}:{token:`AT ${i}`,spoken:`received at ${i}`,title:`When the telemetry showing this arrives at ${i}`}}const et=g.span`
  font-size: max(0.72em, 10px);
  opacity: 0.72;
  white-space: nowrap;
  text-transform: none;
`;function pt({value:e,context:i}){const r=oe(typeof e=="number"?void 0:e),{shown:s,held:l,caption:f}=r,h=typeof e=="number"?e:s?.magnitude,d=Ne({...r,shown:h}),c=i&&Ze(i),u=Le(h??Number.NaN);return t.jsxs(t.Fragment,{children:[l?t.jsx(ze,{...d,caption:f,children:u}):t.jsx("span",{"data-figure":d["data-figure"],children:u}),c&&t.jsxs(t.Fragment,{children:[" ",t.jsx($e,{text:c.title,focusable:!0,children:t.jsxs(et,{children:[t.jsx("span",{"aria-hidden":"true",children:c.token}),t.jsx(He,{children:c.spoken})]})})]})]})}const se=g(ue)`
  --gap-related: var(--gap-related-comfortable);
  --bleed-inline: 0px;

  background: var(--color-surface-sunken);
  border: var(--border-width-hairline) solid ${({$tone:e})=>Oe(e)};
  border-radius: var(--radius-regular);
  /* A banner is its own strip of the screen, so it takes the roomier inset. */
  padding: var(--inset-surface-standalone);
`;function mt({tone:e="warn",assertive:i=!1,role:a,children:r,...s}){const l=x.useRef(null),[f,h]=x.useState("");if(x.useEffect(()=>{const c=l.current;if(i||a!==void 0||c===null)return;const u=tt(c);h(p=>p===u?p:u)}),i)return Q(se,{...s,children:r,role:a??"alert","aria-live":a===void 0?"assertive":void 0,$tone:e});const d=Q(se,{...s,children:r,ref:l,role:a??"note",$tone:e});return a!==void 0?d:t.jsxs(t.Fragment,{children:[d,t.jsx(Me,{visuallyHidden:!0,children:f})]})}function tt(e){const i=[],a=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(let r=a.nextNode();r!==null;r=a.nextNode())i.push(r.textContent??"");return i.join(" ").replace(/\s+/g," ").trim()}export{ht as B,ut as G,pt as M,mt as N,We as S,ft as U,Ie as a,ue as b,Q as r};
