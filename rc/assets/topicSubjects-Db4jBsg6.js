import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{er as ue,dm as mt,cU as vt,ew as Me,f$ as Q,c as bt,a$ as xt,fI as yt,fV as St,g4 as wt,g3 as kt,gP as jt,fR as Ct,gT as Mt,bZ as Ft,eq as Y,ep as Tt,dK as de,dH as et,cq as Nt,dk as At,dh as we,ed as Et,dX as fe,fO as Rt,dp as It,gW as zt}from"./context-DFn2Ufef.js";import{r as f}from"./ext-react-C0MU9AHG.js";import{l as tt,D as ie,s as Lt,L as Ut}from"./ksp-enum-names-CmLYfuW3.js";import{m as Ot,u as $t}from"./wait-ends-Ds0WRgTR.js";import"./logger-2_QM1wvD.js";import"./use-command-u8ggRvy-.js";import{h as Pt,o as ke}from"./use-transmissions-CKlk4lCU.js";import"./provider-patches-qFmK88TT.js";import{s as Dt,c as Vt}from"./websocket-transport-CVci2F1W.js";import{y as W,I as be,az as Bt,b8 as _t,E as Kt,w as Fe,$ as Ht,B as Gt}from"./Modal-Cp385Jhl.js";import{G as Yt,M as Te,N as qt}from"./Notice-Bm1jtD9N.js";import{N as Ne,H as xe}from"./contributionsRead-CSNn4bES.js";import"./processorPerfBudget-CR9KJs97.js";import{l as Ae}from"./index-DqUIH49W.js";import{j as Wt,D as Jt}from"./highContrast-UWKgnY2H.js";import m from"./ext-styled-components-DAuodqsN.js";import{s as Xt}from"./types-DmqHi0GO.js";import{k as Ee}from"./orbital-TlLXwh_b.js";import{e as Zt}from"./topic-fields-CU1DZVWt.js";const te="replay",nt="flight",Qt="title",en=[.5,1,2,5,10,50],ne=e=>({startUt:0,endUt:0,samples:[],noTimeline:e});function tn(e,t){let n=Number.POSITIVE_INFINITY,r=Number.NEGATIVE_INFINITY,o,i;for(const u of e){const g=JSON.parse(u);if(typeof g!="object"||g===null)continue;const h=g;if(h.type!=="stream-data"&&h.type!=="event")continue;const v=Number(h.meta?.validAt);if(Number.isFinite(v)){if(h.carried!==!0&&(n=Math.min(n,v),r=Math.max(r,v)),h.topic==="vessel.flight"&&h.carried!==!0&&i===void 0){const y=h.payload?.altitudeAsl;i=typeof y=="number"&&Number.isFinite(y)?y:void 0}if(h.topic==="vessel.identity"){const y=Number(h.payload?.launchUt);Number.isFinite(y)&&y>0&&(o=y)}}}if(!(r>n))return ne("Nothing recorded");const a=o===void 0||o>n?n:o,l=t&&i!==void 0&&i<=nn?rn(t,a):[];return{startUt:n,endUt:r,samples:[],frames:e,rates:en,...o===void 0||o>n?{}:{launchUt:o},...l.length>0?{runs:l}:{}}}const nn=2e3;function rn(e,t){return e.runs.map(n=>({weight:n.weight,landed:n.landed,samples:n.track.map(r=>({topic:"vessel.flight",validAt:t+r.t,payload:{latitude:r.latitude,longitude:r.longitude,altitudeAsl:r.altitude}}))}))}function on(){return ue("missionHistory")}Ot(te,{start:({inputs:e,publish:t})=>{const n=e[nt],r=on();let o=!1;return n?r?(Promise.all([r.exportFlight(n),r.getFlightPrediction(n).catch(()=>null)]).then(([i,a])=>{o||t(i.frames.length===0?ne("Recording not found"):tn(i.frames,a))}).catch(()=>{o||t(ne("Recording not found"))}),()=>{o=!0}):(t(ne("No recordings on this screen")),()=>{}):(t(ne("No recording chosen")),()=>{})}});const rt={recording:!1,vesselName:null,frameCount:0,saveFailure:null};let q=rt;const re=new Set;function Re(){return q}function Fo(e){q={...e,saveFailure:q.saveFailure};for(const t of re)t()}function To(e){if(q.saveFailure!==e){q={...q,saveFailure:e};for(const t of re)t()}}function sn(e){return re.add(e),()=>{re.delete(e)}}function No(){q=rt,re.clear()}function pe(){return ue("missionHistory")}function J(e){if(!Number.isFinite(e)||e<0)return"00:00";const t=Math.floor(e/1e3),n=Math.floor(t/3600),r=Math.floor(t%3600/60),o=t%60;return n>0?`${n}:${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`:`${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function ae(e){const t=e.trim();if(t==="")return null;if(!t.includes(":")){const a=Number(t);return Number.isFinite(a)&&a>=0?a*1e3:null}const n=t.split(":").map(a=>a.trim());if(n.some(a=>a===""||!/^\d+(\.\d+)?$/.test(a)))return null;const r=n.map(Number),i=r.length===2?r[0]*60+r[1]:r.length===3?r[0]*3600+r[1]*60+r[2]:null;return i===null?null:i*1e3}function an({flight:e,onChange:t}){const n=e.chapters??[],r=Math.max(0,e.lastSampleAt-e.launchedAt),[o,i]=f.useState(""),[a,l]=f.useState(""),[u,g]=f.useState(""),[h,v]=f.useState(null),[y,w]=f.useState(null),[z,N]=f.useState(""),[A,C]=f.useState(""),[L,E]=f.useState(""),[k,F]=f.useState(null);function V(b){w(b.id),N(b.label),C(J(b.startMs)),E(J(b.endMs)),F(null)}function R(){w(null),F(null)}async function j(){const b=pe();if(!b)return;const p=ae(a),x=ae(u);if(o.trim()===""){v("Label required");return}if(p===null||x===null){v("Start and end must be mm:ss");return}if(x<=p){v("End must be after start");return}v(null),await b.addChapter(e.id,{label:o.trim(),startMs:p,endMs:x}),i(""),l(""),g(""),t()}async function K(b){const p=pe();if(!p)return;const x=ae(A),I=ae(L);if(z.trim()===""){F("Label required");return}if(x===null||I===null){F("Start and end must be mm:ss");return}if(I<=x){F("End must be after start");return}F(null),await p.updateChapter(e.id,b,{label:z.trim(),startMs:x,endMs:I}),w(null),t()}async function $(b){const p=pe();p&&(await p.removeChapter(e.id,b),y===b&&R(),t())}return s.jsxs(ln,{children:[s.jsx(cn,{children:"Chapters"}),n.length===0?s.jsx(dn,{children:"No chapters yet. Add markers to slice the flight."}):s.jsx(un,{children:n.slice().sort((b,p)=>b.startMs-p.startMs).map(b=>{const p=y===b.id;return s.jsx(hn,{children:p?s.jsxs(s.Fragment,{children:[s.jsx(W,{type:"text",value:z,onChange:x=>N(x.target.value),"aria-label":"Chapter label"}),s.jsx(W,{type:"text",value:A,onChange:x=>C(x.target.value),"aria-label":"Chapter start (mm:ss)",placeholder:"mm:ss"}),s.jsx(W,{type:"text",value:L,onChange:x=>E(x.target.value),"aria-label":"Chapter end (mm:ss)",placeholder:"mm:ss"}),s.jsxs(Ie,{children:[s.jsx(vn,{type:"button",onClick:()=>void K(b.id),children:"Save"}),s.jsx(bn,{type:"button",onClick:R,children:"Cancel"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(fn,{title:b.label,children:b.label}),s.jsxs(pn,{children:[J(b.startMs)," – ",J(b.endMs)]}),s.jsxs(gn,{children:["(",J(b.endMs-b.startMs),")"]}),s.jsxs(Ie,{children:[s.jsx(mn,{type:"button",onClick:()=>V(b),children:"edit"}),s.jsx(be,{type:"button",onClick:()=>void $(b.id),"aria-label":`Remove chapter ${b.label}`,children:"×"})]})]})},b.id)})}),k&&s.jsx(ze,{children:k}),s.jsxs(xn,{children:[s.jsx(W,{type:"text",placeholder:"Chapter name",value:o,onChange:b=>i(b.target.value),"aria-label":"New chapter label"}),s.jsx(W,{type:"text",placeholder:"0:00",value:a,onChange:b=>l(b.target.value),"aria-label":"New chapter start (mm:ss)"}),s.jsx(W,{type:"text",placeholder:J(r),value:u,onChange:b=>g(b.target.value),"aria-label":"New chapter end (mm:ss)"}),s.jsx(yn,{type:"button",onClick:()=>void j(),children:"+ add"})]}),h&&s.jsx(ze,{children:h})]})}const ln=m.div`
  padding: var(--inset-chapters-band);
  background: var(--color-surface-app);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,cn=m.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  margin-bottom: var(--gap-heading-hint);
`,dn=m.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  margin-bottom: var(--gap-related-comfortable);
`,un=m.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  margin-bottom: var(--gap-related-comfortable);
`,hn=m(Bt).attrs({cols:"minmax(120px, 1fr) auto auto auto",gap:"related-comfortable"})`
  font-size: var(--font-size-compact);
`,fn=m.span`
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,pn=m.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-muted);
  white-space: nowrap;
`,gn=m.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-faint);
  font-size: var(--font-size-compact);
  white-space: nowrap;
`,Ie=m.span`
  display: inline-flex;
  gap: var(--gap-related);
  align-items: center;
  justify-self: end;
`,mn=m.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,vn=m.button`
  background: var(--color-go-status);
  border: var(--border-width-hairline) solid var(--color-go-status);
  color: var(--color-go-on-status);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
`,bn=m.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,xn=m.div`
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 80px 80px auto;
  gap: var(--gap-related);
  align-items: center;
  margin-top: var(--gap-actions);
`,yn=m.button`
  background: none;
  border: var(--border-width-hairline) dashed var(--color-text-faint);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  white-space: nowrap;
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,ze=m.div`
  margin-top: var(--gap-sub-readout);
  font-size: var(--font-size-compact);
  color: var(--color-tag-red-fg);
`,ot=new WeakMap;function Sn(e,t){ot.set(e,t)}function wn(e){return ot.get(e)}const ye={t:[],v:[]};function kn(e){switch(e){case Me.LastBeforeBlackout:return"last-before-blackout";case Me.Recorded:return"recorded";default:return null}}function jn(e){const t=[];let n=null;for(let r=0;r<e.length;r++){const o=kn(e[r].meta.staleness);if(o===null){n=null;continue}if(n!==null&&n.status===o){n.to=r;continue}n={from:r,to:r,status:o},t.push(n)}return t}const Le=new WeakMap;function Cn(e){const t=Le.get(e);if(t)return t;const n={t:e.t,v:e.v.map(r=>{const o=oe(r);return typeof o=="number"?o:Number.NaN}),basis:e.basis};return Le.set(e,n),n}function Mn(e,t){return e.length===t.length&&e.every((n,r)=>n.to===t[r].to&&n.v===t[r].v)}function Fn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.status===t[r].status)}function Ue(e,t){return e===void 0||t===void 0?e===t:e.length===t.length&&e.every((n,r)=>Object.is(n,t[r]))}function Tn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.basis===t[r].basis&&n.bandKind===t[r].bandKind&&Ue(n.bandLo,t[r].bandLo)&&Ue(n.bandHi,t[r].bandHi))}function Nn(e,t){return e===void 0||t===void 0?e===t:e.lo.length===t.lo.length&&e.lo.every((n,r)=>Object.is(n,t.lo[r]))&&e.hi.every((n,r)=>Object.is(n,t.hi[r]))}function st(e,t){return[e?.toWire(),t?.toWire()]}function An(e,t,n,r,o){const i=new Map((t.sampleRange(n,r,o)??[]).map(u=>[u.validAt,JSON.stringify(u.payload)])),a=[];let l;for(const u of e){const g=i.get(u.validAt)??JSON.stringify(u.payload);g!==l&&(l=g,a.push(u))}return a}function oe(e){return e!==null&&typeof e=="object"&&"magnitude"in e?e.magnitude:e}function Ao(e,t){return it(e,t,void 0)}function it(e,t,n){const r=f.useRef(ye),o=f.useRef(void 0),i=e,{client:a,store:l}=mt(i),u=f.useCallback(h=>{if(!a||!l)return()=>{};const v=vt(a,l,i),y=l.holdWindow(i,t),w=l.subscribeFrame(h);return()=>{w(),y(),v()}},[a,l,i,t]),g=f.useCallback(()=>{if(!l)return ye;const h=l.currentFrame(),v=n??h.viewUt,y=`${i}\0${t}\0${v}\0${l.clock.getEpoch()}\0${l.sampleStatus(i,h)}\0${l.dataRevision()}`;if(o.current===y)return r.current;const w=En(l,i,t,v,r.current);return o.current=y,r.current=w,w},[l,i,t,n]);return f.useSyncExternalStore(u,g)}function En(e,t,n,r,o){const i=r-n,a=e.isProcessorTopic(t)?e.sampleProcessorRange(t,i,r):e.sampleRange(t,i,r),l=e.sampleReckonedTail(t,i,r),u=e.tagsOf(t),g=u.kind==="event"?"none":u.kind==="discrete"?"step":"linear",h=u.kind==="event"?An(a??[],e,u.topic,i,r):a??[];if(h.length===0&&l.length===0)return ye;const v=h.map(p=>p.validAt),y=u.kind==="event"?void 0:Dt(e,t,i,r),w=h.map(p=>oe(p.payload)),z=h.map(p=>p.payload),N=new Map,A=[],C=[];for(let p=0;p<h.length;p++){if(p===0)continue;if(g==="none")break;if(h[p].meta.gapSinceUt!=null){A.push(p);continue}if(Object.is(w[p],w[p-1]))continue;const x=e.gapModel(t,h[p-1],h[p]);if(x?.carried===!1){A.push(p);continue}x?.carried&&C.push({to:p,...Cn(x)})}const L=jn(h),E=[];for(const p of l){const x=v.length;v.push(p.atUt),w.push(oe(p.value)),z.push(p.value);const{bandLo:I,bandHi:H}=p,[U,P]=st(I,H),G=U!==void 0&&P!==void 0?p.bandKind:void 0;N.set(x,{basis:p.basis,band:I!==void 0&&H!==void 0&&G!==void 0?{lo:I,hi:H,kind:G}:void 0});const D=E[E.length-1],se=D!==void 0&&D.basis===p.basis&&D.to===x-1&&D.bandKind===G;if(D!==void 0&&se){D.to=x,U!==void 0&&P!==void 0&&G!==void 0&&(D.bandLo?.push(U),D.bandHi?.push(P));continue}if(U!==void 0&&P!==void 0&&G!==void 0){E.push({from:x,to:x,basis:p.basis,bandLo:[U],bandHi:[P],bandKind:G});continue}E.push({from:x,to:x,basis:p.basis})}let k;if(y){const p=[],x=[];for(let I=0;I<v.length;I++){const H=I<h.length?y.get(v[I]):void 0,U=w[I],P=I<h.length&&typeof U=="number";p.push(P?Math.min(H?.lo??U,U):Number.NaN),x.push(P?Math.max(H?.hi??U,U):Number.NaN)}k={lo:p,hi:x}}const F=h.length>0?v[h.length-1]:-1,V=E.length===0&&h.length>0&&g!=="none"&&e.sampleStatus(t,e.currentFrame())==="live"&&Math.floor(r)>F,R=E.length>0?r:V?Math.floor(r):void 0,j=o,K=j.breaks??[];if(j.t.length===v.length&&j.t.every((p,x)=>p===v[x])&&j.v.every((p,x)=>Object.is(p,w[x]))&&K.length===A.length&&K.every((p,x)=>p===A[x])&&Mn(j.bridges??[],C)&&Fn(j.spans??[],L)&&Tn(j.reckoned??[],E)&&Nn(j.spread,k)&&j.windowEndAt===R&&(j.interpolation??"linear")===g)return j;const b={t:v,v:w,basis:"ut-seconds",breaks:A,bridges:C,spans:L,reckoned:E,...k?{spread:k}:{},interpolation:g,windowEndAt:R};return Sn(b,{payloads:z,modelled:N}),b}const Rn=Object.freeze({ag:"AG",asl:"ASL",eva:"EVA",lan:"LAN",lat:"latitude",lon:"longitude",met:"MET",sas:"SAS",soi:"SOI",twr:"TWR",ut:"UT"});function Z(e){const t=e.split(".").flatMap(i=>i.split(/(?=[A-Z])/)).map(i=>i.toLowerCase()).filter(i=>i.length>0).map(i=>Rn[i]??i);if(t.length===0)return e;const[n,...r]=t;return[n===n.toUpperCase()?n:n[0].toUpperCase()+n.slice(1),...r].join(" ")}function In(e,t){const n=t.split("."),r=[];let o=[],i=!1;for(let a=0;a<n.length;a++){const l=Ct(e,n.slice(0,a+1).join("."));if(l===void 0){o.push(n[a]);continue}o.length>0&&r.push(Z(o.join("."))),o=[],r.push(l),i=!0}return i?(o.length>0&&r.push(Z(o.join("."))),r.join(" › ")):Z(t)}function zn(e,t,n){return n.has(e)?!0:jt(`${e}.${t}`)?.rawTopic===e}const Ln=Object.freeze({"vessel.target":"Target"});function Un(e,t){const n=In(e,t),r=Ln[e];if(r===void 0)return n;const o=n.split(" ")[0],i=o===o.toUpperCase()?n:n[0].toLowerCase()+n.slice(1);return`${r} ${i}`}function On(e,t){return{key:`${e}.${t.path}`,label:Un(e,t.path),group:e,unit:t.unit,kind:t.kind,topic:e,fieldPath:t.path,...t.enumEncoding===void 0?{}:{enumEncoding:t.enumEncoding}}}function $n(e,t){const n=new Set(t),r=[...new Set([...St(),...e,...t])].filter(l=>!wt(l)).sort(),o=[],i=[],a=[];for(const l of r){if(kt(l)){a.push(l);continue}const u=Zt(l).filter(g=>zn(l,g.path,n));if(u.length===0){i.push(l);continue}for(const g of u)o.push(On(l,g))}return{keys:o,undescribed:i,collections:a}}function he(){return[...bt.map(e=>e.topic),...xt().map(e=>e.topic)]}let ge;function je(e,t){const n=`${e.join(",")}|${t.join(",")}|${yt()}`;if(ge?.key===n)return ge.built;const r=$n(e,t);return ge={key:n,built:r},r}function at(e=Q(),t=he()){return je(e,t).keys}function Pn(e){const t=e.kind;return t!==void 0?t==="quantity":e.unit!==void 0&&!Dn.has(e.unit)}const Dn=new Set(["bool","enum","flag","id","raw","text"]);function Vn(e){return e.kind==="enum"?e.enumEncoding!==void 0:e.kind==="quantity"||e.kind==="text"||e.kind==="flag"}function Eo(e,t){const n=e?.enumEncoding;return n?.by!=="ordinal"||typeof t!="number"?t:n.names[t]??t}function Ro(e=Q(),t=he()){return je(e,t).undescribed}function Io(e=Q(),t=he()){return je(e,t).collections}function Oe(){return he().join(",")}function lt(){const e=f.useSyncExternalStore(Mt,Q,Q),t=f.useSyncExternalStore(Ft,Oe,Oe);return f.useMemo(()=>at(e,t.split(",")),[e,t])}function Bn(){const e=lt();return f.useMemo(()=>e.filter(Pn),[e])}function zo(){const e=lt();return f.useMemo(()=>e.filter(Vn),[e])}const $e=["var(--color-accent-fg)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-tag-purple-fg)","var(--color-nogo-mark)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-accent-fg)"];function Pe(){return ue("missionHistory")}function _n({missionId:e,fromUt:t,toUt:n}){const r=Bn(),[o,i]=f.useState(new Set),[a,l]=f.useState([]),[u,g]=f.useState(!1),[h,v]=f.useState(null);f.useEffect(()=>()=>{Pe()?.evictFullHistoryStore(e)},[e]);const y=f.useMemo(()=>r.map(k=>({key:k.key,label:k.label??k.key,unit:k.unit,group:Hn(k.key)})),[r]);f.useEffect(()=>{const k=Pe();if(!k||o.size===0){l([]),v(null);return}let F=!1;g(!0),v(null);const V=[...o];return Promise.all(V.map(R=>k.queryRange(R,t,n,e))).then(R=>{if(F)return;const j=new Map(r.map($=>[$.key,$])),K=V.map(($,b)=>{const p=Kn(R[b],t),x=j.get($);return{id:$,label:x?.label??$,axis:"primary",color:$e[b%$e.length],type:"line",data:p}});l(K)}).catch(R=>{F||v(R instanceof Error?R.message:String(R))}).finally(()=>{F||g(!1)}),()=>{F=!0}},[o,e,t,n,r]);const w=Math.max(0,(n-t)*1e3),z=w>0?[0,w]:[0,6e4],N=a.some(k=>k.data.x.length>0),A=[...o].map(k=>r.find(F=>F.key===k)),C=[...new Set(A.map((k,F)=>k?.label??[...o][F]))],L=[...new Set(A.map(k=>k?.unit))],E=Wt(C.length>0&&C.length<=2?C.join(" / "):void 0,L.length===1?L[0]:void 0);return s.jsxs(Gn,{children:[s.jsxs(Yn,{children:[s.jsx(qn,{children:"Series"}),s.jsx(Jt,{keys:y,value:o,onChange:i,placeholder:"Add a data key...",emptyHint:y.length===0?"No numeric keys in the current schema":"No matches"})]}),h&&s.jsxs(Xn,{role:"alert",children:["Failed to load samples: ",h]}),o.size===0?s.jsx(De,{children:"Pick one or more numeric telemetry keys above to plot them."}):s.jsxs(Wn,{children:[u&&s.jsx(Jn,{children:"Loading..."}),!u&&!N&&s.jsx(De,{children:"No recorded samples for the selected keys."}),N&&s.jsx(Yt,{chrome:"bare",series:a,xDomain:z,xAxisLabel:"Mission time",yAxisLabel:E,height:260})]})]})}function Kn(e,t){const n=[],r=[];for(let o=0;o<e.t.length;o++){const i=oe(e.v[o]);typeof i!="number"||!Number.isFinite(i)||(n.push((e.t[o]-t)*1e3),r.push(i))}return{x:n,y:r}}function Hn(e){switch(e.split(".")[0]){case"v":return"Vessel";case"o":return"Orbit";case"t":return"Time";case"r":return"Resources";case"dv":return"ΔV";case"n":return"Navigation";case"f":return"Flight controls";case"tar":return"Target";case"dock":return"Docking";case"comm":return"CommNet";case"therm":return"Thermal";case"land":return"Landing";case"b":return"Bodies";case"s":return"Sensors";case"a":return"API / meta";default:return"Other"}}const Gn=m.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  padding: var(--inset-surface);
  background: var(--color-surface-panel);
  border-top: var(--border-width-hairline) solid var(--color-surface-raised);
`,Yn=m.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
`,qn=m.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.12em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,Wn=m.div`
  position: relative;
  min-height: 260px;
`,De=m.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  padding: var(--inset-chart-empty);
  text-align: center;
`,Jn=m.div`
  position: absolute;
  top: var(--offset-corner);
  right: var(--offset-corner);
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  background: rgba(0, 0, 0, 0.6);
  padding: var(--inset-chip);
  border-radius: var(--radius-regular);
  /* Local sibling ordering inside ChartWrap only: this badge just has to sit
     over the chart canvas beside it. The absolute number is meaningless
     outside that context, so it stays off the app-global z ladder. */
  z-index: 2;
`,Xn=m.div`
  font-size: var(--font-size-compact);
  color: var(--color-nogo-text);
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  padding: var(--inset-surface);
  border-radius: var(--radius-regular);
`;function Zn(e,t,n=[]){return t.filter(r=>ct(e,r.validAt)?r.recordedAt===void 0?!0:(Qn(n,r.validAt,r.recordedAt)??e)===e:!1)}function ct(e,t){const{firstValidUt:n,lastValidUt:r}=e;return n===void 0||r===void 0?!1:t>=n&&t<=r}function Qn(e,t,n){let r;for(const o of e)!ct(o,t)||o.launchedAt>n||(r===void 0||o.launchedAt>r.launchedAt)&&(r=o);return r}function Ve(e,t){t.firstValidUt!==void 0&&(e.firstValidUt=Math.min(e.firstValidUt??t.firstValidUt,t.firstValidUt)),t.lastValidUt!==void 0&&(e.lastValidUt=Math.max(e.lastValidUt??t.lastValidUt,t.lastValidUt))}function er(e,t){const n=[],r=new Map;for(const o of e){const i=o.lastSampleAt-o.launchedAt,a=o.endReason===void 0&&o.outcome===void 0&&t.has(o.vesselName),l=a?r.get(o.vesselName):void 0;if(l){l.ids.push(o.id),l.launchedAt=Math.min(l.launchedAt,o.launchedAt),l.durationMs+=i,l.sampleCount+=o.sampleCount,Ve(l,o);continue}const u={flight:o,ids:[o.id],stillFlying:a,launchedAt:o.launchedAt,durationMs:i,sampleCount:o.sampleCount};Ve(u,o),n.push(u),a&&r.set(o.vesselName,u)}return n}function tr(e){return new Date(e).toLocaleString()}function nr(e,t){return xe(de("s",(t-e)/1e3))}const rr={[Y.Recovered]:"Recovered",[Y.Crashed]:"Crashed",[Y.Reverted]:"Reverted",[Y.Destroyed]:"Destroyed",[Y.Terminated]:"Terminated",[Y.Docked]:"Docked"};function or(e,t){if(e===void 0)return"Not known";const n=rr[e]??"Not known";return e===Y.Docked&&t?`${n} with ${t}`:n}function sr(e){const t=[e.fundsEarned===null?null:`+${xe(de("funds",e.fundsEarned),{decimals:0})}`,e.scienceEarned===null?null:`+${xe(de("science",e.scienceEarned),{decimals:1})}`].filter(n=>n!==null);return[`Recovered ${e.recoveryLocation}`,e.recoveryFactor,t.length>0?t.join(" · "):"no funds or science awarded"].filter(n=>n!=="").join(" · ")}function B(){return ue("missionHistory")}function Be(e){const t=(e.vesselName||"flight").replace(/[^a-z0-9._-]+/gi,"_").toLowerCase(),n=new Date(e.launchedAt).toISOString().replace(/[:.]/g,"-").replace(/Z$/,"");return`${t}-${n}.fixture.json`}function _e(e,t){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),r=URL.createObjectURL(n),o=document.createElement("a");o.href=r,o.download=t,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(r)}function Lo({screen:e="main",missionHistoryEnabled:t=!0,recordAllTopics:n=!1}={}){const r=e==="main",o=Pt(),[i,a]=f.useState([]),[l,u]=f.useState([]),[g,h]=f.useState(null),[v,y]=f.useState(!1),[w,z]=f.useState(!1),[N,A]=f.useState(null),[C,L]=f.useState(()=>new Set),[E,k]=f.useState(()=>tt()),F=ke("trackingStation.catalog"),V=f.useMemo(()=>{const d=F.state==="observed"||F.state==="held"?F.value:void 0;return new Set((d?.entries??[]).filter(c=>c.contact!==Tt.Gone).map(c=>c.name))},[F]),R=f.useMemo(()=>er(i,V),[i,V]),j=f.useCallback(async()=>{const d=B();if(!d)return;let c;try{c=await d.listFlights()}catch(S){console.warn("FlightsManager: failed to load flights",S);return}if(a(c.sort((S,T)=>T.launchedAt-S.launchedAt)),typeof d.listContractFinishes=="function"){try{u(await d.listContractFinishes())}catch(S){console.warn("FlightsManager: failed to load contract finishes",S)}L(S=>{const T=new Set;for(const M of c)S.has(M.id)&&T.add(M.id);return T.size===S.size?S:T})}},[]);f.useEffect(()=>{j()},[j]),f.useEffect(()=>{const d=B();if(typeof d?.onFlightListChange=="function")return d.onFlightListChange(()=>{j()})},[j]);const K=async d=>{const c=B();if(c){for(const S of d)await c.deleteFlight(S);h(null),await j()}},$=async d=>{const c=B();if(!c)return;const S=await c.exportFlight(d.id);_e(S,Be(d))},b=_t[$t().find(d=>d.id===te)?.tone??"info"],p=d=>{o.setInput(te,nt,d.id),o.setInput(te,Qt,d.vesselName||""),o.enter(te)},x=async()=>{const d=B();d&&(await d.clearAllFlights(),y(!1),await j())},I=d=>{L(c=>{const S=new Set(c),T=d.every(M=>S.has(M));for(const M of d)T?S.delete(M):S.add(M);return S})},H=()=>{L(d=>d.size===i.length?new Set:new Set(i.map(c=>c.id)))},U=async()=>{const d=B();if(!d)return;const c=Array.from(C);for(const S of c)await d.deleteFlight(S);z(!1),await j()},P=async d=>{const c=B();c&&(await c.setFlightStarred(d.id,!d.starred),await j())},G=async d=>{const c=B(),S=d?ie:0;Lt(S),k(S),d&&c&&(await c.pruneFlightsKeepLatest({keepCount:S}),await j())},D=async()=>{const d=B();if(!d)return;const c=Array.from(C),S=new Map(i.map(T=>[T.id,T]));for(const T of c){const M=S.get(T);if(!M)continue;const gt=await d.exportFlight(T);_e(gt,Be(M))}},se=i.length>0&&C.size===i.length,pt=C.size>0&&C.size<i.length,Ce=(()=>{const d=[...i].sort((T,M)=>M.launchedAt-T.launchedAt);let c=0,S=0;for(const T of d)T.starred||(c+=1,c>ie&&(S+=1));return S})();return s.jsxs(ar,{children:[r&&s.jsx(ir,{missionHistoryEnabled:t,recordAllTopics:n}),i.length===0?s.jsx(Kt,{children:"No flight history recorded yet"}):s.jsxs(s.Fragment,{children:[s.jsxs(fr,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx(yr,{children:s.jsx(ve,{ref:d=>{d&&(d.indeterminate=pt)},checked:se,onChange:H,"aria-label":se?"Clear selection":"Select all flights"})}),s.jsxs(Sr,{children:[s.jsx(Fe,{size:12,fill:"currentColor","aria-hidden":"true"}),s.jsx(Ke,{children:"Kept (exempt from auto-delete)"})]}),s.jsx(X,{children:"Vessel"}),s.jsx(X,{children:"Launched"}),s.jsx(X,{title:"Game time, not time at the desk",children:"Duration"}),s.jsx(X,{children:"Samples"}),s.jsx(X,{children:"Ended"}),s.jsx(X,{children:s.jsx(Ke,{children:"Actions"})})]})}),s.jsx("tbody",{children:R.map(d=>{const c=d.flight,S=N===c.id,T=d.ids.every(M=>C.has(M));return s.jsxs(f.Fragment,{children:[s.jsxs(Ye,{$current:!1,children:[s.jsx(_,{children:s.jsx(ve,{checked:T,onChange:()=>I(d.ids),"aria-label":`Select flight ${c.vesselName||c.id}`})}),s.jsx(_,{children:s.jsx(be,{type:"button",pressed:!!c.starred,onClick:()=>void P(c),"aria-label":c.starred?`Unstar ${c.vesselName||"flight"}`:`Star ${c.vesselName||"flight"} (keep from auto-delete)`,title:c.starred?"Kept from auto-delete":"Keep from auto-delete",children:s.jsx(Fe,{size:"var(--icon-size-control)",fill:c.starred?"currentColor":"none"})})}),s.jsxs(_,{children:[c.vesselName||Ne,c.tags?.map(M=>s.jsx(Ht,{label:M.label,name:!0},M.id)),c.launchName&&s.jsxs(mr,{children:["launched as ",c.launchName]}),c.evaKerbals&&c.evaKerbals.length>0&&s.jsxs(pr,{children:["EVA: ",c.evaKerbals.join(", ")]}),Zn(d,l,R).map(M=>s.jsxs(gr,{children:[s.jsx(Gt,{size:"sm",tone:M.outcome==="Completed"?"go":"nogo",children:M.outcome==="Completed"?"completed":"failed"}),s.jsx("span",{children:M.title??Ne}),s.jsx(qe,{children:s.jsx(Te,{value:M.validAt,context:{frame:"scet"}})}),s.jsx(qe,{children:s.jsx(Te,{value:M.deliveredAt,context:{frame:"received"}})})]},`${M.id}:${M.outcome}`)),c.outcome?.kind==="recovered"&&s.jsx(We,{$tone:"go",title:sr(c.outcome),children:"recovered"}),c.outcome?.kind==="crashed"&&s.jsx(We,{$tone:"nogo",title:`Crashed at ${c.outcome.body} (${c.outcome.situation}) · ${c.outcome.partsLostCount} part(s) lost${c.outcome.kerbalsKilled.length>0?` · KIA: ${c.outcome.kerbalsKilled.join(", ")}`:""}`,children:"crashed"})]}),s.jsx(_,{children:tr(d.launchedAt)}),s.jsx(_,{children:nr(0,d.durationMs)}),s.jsx(_,{children:d.sampleCount.toLocaleString()}),s.jsx(_,{children:d.stillFlying?"Still flying":or(c.endReason,c.joinedVesselName)}),s.jsx(_,{children:s.jsxs(lr,{children:[s.jsx(cr,{type:"button",$open:S,onClick:()=>A(S?null:c.id),"aria-label":S?"Close graph":"Graph this flight","aria-expanded":S,children:S?"− graph":"＋ graph"}),s.jsx(dr,{type:"button",$colour:b,onClick:()=>p(c),"aria-label":`Replay ${c.vesselName||"flight"}`,title:"Replay this mission in the dashboard",children:"▶ replay"}),s.jsx(He,{type:"button",onClick:()=>void $(c),"aria-label":`Download fixture for ${c.vesselName||"flight"}`,title:"Download as replay fixture (.json)",children:"↓ fixture"}),g===c.id?s.jsxs(me,{children:[s.jsx(le,{onClick:()=>void K(d.ids),children:"Delete"}),s.jsx(ce,{onClick:()=>h(null),children:"Cancel"})]}):s.jsx(be,{onClick:()=>h(c.id),children:"×"})]})})]}),S&&s.jsx(Ye,{$current:!1,children:s.jsxs(_,{colSpan:8,style:{padding:0},children:[s.jsx(an,{flight:c,onChange:()=>void j()}),s.jsx(_n,{missionId:c.id,fromUt:c.firstValidUt??c.firstFrameUt??0,toUt:c.lastValidUt??c.lastFrameUt??0})]})})]},c.id)})})]}),s.jsxs(vr,{children:[s.jsx(br,{children:C.size>0&&(w?s.jsxs(me,{children:[s.jsxs("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:["Delete ",C.size," selected flight",C.size===1?"":"s","?"]}),s.jsx(le,{onClick:()=>void U(),children:"Delete"}),s.jsx(ce,{onClick:()=>z(!1),children:"Cancel"})]}):s.jsxs(s.Fragment,{children:[s.jsxs(xr,{children:[C.size," selected"]}),s.jsx(He,{type:"button",onClick:()=>void D(),title:"Download fixtures for the selected flights",children:"↓ download"}),s.jsx(le,{onClick:()=>z(!0),children:"Delete"}),s.jsx(ce,{onClick:()=>L(new Set),children:"Clear"})]}))}),s.jsxs(wr,{children:[s.jsxs(kr,{title:`Keep the ${ie} most recently launched flights and silently delete the rest. Starred flights are exempt and don't count toward the cap. Runs at app startup and immediately when toggled on.`,children:[s.jsx(ve,{checked:E>0,onChange:d=>void G(d.target.checked)}),s.jsxs("span",{children:["Keep latest ",ie,E===0&&Ce>0&&s.jsxs(jr,{children:[" ","(",Ce," would be deleted)"]})]})]}),v?s.jsxs(me,{children:[s.jsx("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:"Delete all flight history?"}),s.jsx(le,{onClick:()=>void x(),children:"Clear all"}),s.jsx(ce,{onClick:()=>y(!1),children:"Cancel"})]}):s.jsx(Cr,{onClick:()=>y(!0),children:"Clear all"})]})]})]})]})}function ir({missionHistoryEnabled:e,recordAllTopics:t}){const n=f.useSyncExternalStore(sn,Re,Re);return s.jsxs(ur,{children:[n.saveFailure&&s.jsxs(qt,{tone:"nogo",title:"Flight not saved",children:[n.saveFailure.vesselName,": ",n.saveFailure.cause]}),e?n.recording?s.jsxs(hr,{children:["● recording ",n.vesselName??"flight"," (",n.frameCount.toLocaleString()," frames)",t?" · all topics":""]}):s.jsx(Ge,{children:"Auto-record armed: capture starts the moment a flight begins."}):s.jsx(Ge,{children:"Mission history is off, enable it in Settings to auto-record."})]})}const Ke=m.span`
  position: absolute;
  /* The 1px box and its cancelling -1px margin are the visually-hidden
     clip-rect idiom, not spacing: the margin exists to pull the 1px box out
     of flow so the node cannot be scrolled to. They move together or not at
     all, so they stay off the spacing ladder. */
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,ar=m.div`
  display: flex;
  flex-direction: column;
  min-width: min(500px, 100%);
  /* Graph panels expand in-place, so let the whole thing scroll rather than
     clipping the chart. Horizontal scroll catches narrow viewports where the
     row-action button cluster won't fit even in the wide flight modal. */
  max-height: 80vh;
  max-height: 80dvh;
  overflow: auto;
`,lr=m.div`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
`,cr=m.button`
  background: ${({$open:e})=>e?"var(--color-go-status)":"none"};
  border: var(--border-width-hairline) solid ${({$open:e})=>e?"var(--color-go-status)":"var(--color-border-strong)"};
  color: ${({$open:e})=>e?"var(--color-go-text)":"var(--color-text-muted)"};
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  letter-spacing: calc(0.06em * var(--tracking-scale));

  @media (hover: hover) {
    &:hover {
      border-color: var(--color-go-status);
      color: var(--color-go-on-status);
    }
  }
`,He=m.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  letter-spacing: calc(0.06em * var(--tracking-scale));

  @media (hover: hover) {
    &:hover {
      border-color: var(--color-tag-blue-fg);
      color: var(--color-tag-blue-fg);
    }
  }
`,dr=m.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  letter-spacing: calc(0.06em * var(--tracking-scale));

  @media (hover: hover) {
    &:hover {
      border-color: ${({$colour:e})=>e};
      color: ${({$colour:e})=>e};
    }
  }
`,ur=m.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-section);
  padding-bottom: var(--inset-toolbar-bottom);
  margin-bottom: var(--gap-toolbar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ge=m.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,hr=m.span`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  background: var(--color-nogo-status);
  border: var(--border-width-hairline) solid var(--color-nogo-mark);
  color: var(--color-nogo-on-status);
  font-size: var(--font-size-compact);
  padding: var(--inset-chip);
  border-radius: var(--radius-regular);
  letter-spacing: calc(0.06em * var(--tracking-scale));
`,fr=m.table`
  border-collapse: collapse;
  width: 100%;
  overflow-y: auto;
  font-size: var(--font-size-compact);
`,X=m.th`
  text-align: left;
  padding: var(--inset-surface);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ye=m.tr`
  background: ${({$current:e})=>e?"var(--color-go-status)":"transparent"};
  &:hover { background: var(--color-surface-raised); }
`,_=m.td`
  /* 7px is computed, not chosen: it is the 6px vertical half of the surface
     inset Th carries, plus the 1px that makes a body row taller than the
     header row. It tracks Th, not the spacing grid. */
  padding: 7px var(--gutter-table-cell);
  color: var(--color-text-primary);
  border-bottom: var(--border-width-hairline) solid var(--color-surface-raised);
  white-space: nowrap;
`,pr=m.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,gr=m.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 var(--gap-trailing-mark);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,qe=m.span`
  white-space: nowrap;
`,mr=m.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,We=m.span`
  display: inline-block;
  margin-left: var(--gap-trailing-mark);
  font-size: var(--font-size-caption);
  padding: var(--inset-chip);
  /* A stadium, not a corner: the badge renders about 17px tall (11px x 1.2
     plus 1px padding and 1px border each side), so 8px was already at half
     the height. --radius-pill clamps to the same shape and keeps it there
     when the chip inset above widens the badge. The --radius-floating that 8px
     maps to by value would visibly square these GO/NO-GO pills. */
  border-radius: var(--radius-pill);
  text-transform: uppercase;
  letter-spacing: calc(0.05em * var(--tracking-scale));
  cursor: help;
  background: ${e=>e.$tone==="go"?"var(--color-go-status)":"var(--color-nogo-mark)"};
  border: var(--border-width-hairline) solid
    ${e=>e.$tone==="go"?"var(--color-go-status)":"var(--color-nogo-mark)"};
  color: ${e=>e.$tone==="go"?"var(--color-go-text)":"var(--color-nogo-text)"};
`,me=m.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
`,le=m.button`
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  color: var(--color-tag-red-fg);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { background: var(--color-nogo-muted); }
`,ce=m.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,vr=m.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap-section);
  padding: var(--inset-table-footer);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
`,br=m.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-height: 24px;
`,xr=m.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: uppercase;
`,yr=m.th`
  width: 28px;
  padding: var(--inset-surface);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,ve=m.input.attrs({type:"checkbox"})`
  cursor: pointer;
  margin: 0;
`,Sr=m.th`
  width: 24px;
  /* The one cell that cannot take --inset-surface beside Th and ThCheckbox: a
     24px column carrying a star glyph needs more vertical than horizontal. At
     (6,8) the content box is 8px and the glyph clips. */
  padding: var(--inset-table-narrow-header);
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  text-align: center;
`,wr=m.div`
  display: flex;
  align-items: center;
  gap: var(--gap-section);
`,kr=m.label`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  cursor: pointer;
  user-select: none;
`,jr=m.span`
  color: var(--color-nogo-muted);
`,Cr=m.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-dim);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-tag-red-fg); border-color: var(--color-nogo-muted); }
`;function Mr(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`mission-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}function Uo(e){const{fixture:t}=e;if(t.frames.length===0)return null;let n=0,r=Number.POSITIVE_INFINITY,o=0,i=Number.POSITIVE_INFINITY,a=Number.NEGATIVE_INFINITY;for(const u of t.frames){const g=JSON.parse(u),h=typeof g=="object"&&g!==null?Reflect.get(g,"meta"):void 0;if(typeof g=="object"&&g!==null&&Reflect.get(g,"carried")===!0||(n+=1,typeof h!="object"||h===null))continue;const v=Reflect.get(h,"deliveredAt");if(typeof v!="number")continue;v<r&&(r=v),v>o&&(o=v);const y=Reflect.get(h,"validAt");typeof y=="number"&&(y<i&&(i=y),y>a&&(a=y))}return n===0?null:(Number.isFinite(r)||(r=0),{meta:{id:e.id??Mr(),...e.flightId===void 0?{}:{flightId:e.flightId},vesselName:e.vesselName||"Unnamed vessel",...e.launchName&&e.launchName!==e.vesselName?{launchName:e.launchName}:{},launchedAt:e.launchedAt,firstFrameUt:r,lastFrameUt:o,...Number.isFinite(i)?{firstValidUt:i,lastValidUt:a}:{},frameCount:t.frames.length,...e.endReason===void 0?{}:{endReason:e.endReason},...e.evaKerbals?.length?{evaKerbals:[...e.evaKerbals]}:{},...e.joinedVesselId===void 0?{}:{joinedVesselId:e.joinedVesselId},...e.joinedVesselName===void 0?{}:{joinedVesselName:e.joinedVesselName},...e.tags?.length?{tags:e.tags.map(u=>({...u}))}:{}},fixture:t})}const Oo=16*1024*1024,$o=60;function Fr(e,t){const n=[e.firstValidUt,t.firstValidUt].filter(o=>o!==void 0),r=[e.lastValidUt,t.lastValidUt].filter(o=>o!==void 0);return{...e,vesselName:t.vesselName,launchName:t.launchName,firstFrameUt:Math.min(e.firstFrameUt,t.firstFrameUt),lastFrameUt:Math.max(e.lastFrameUt,t.lastFrameUt),...n.length===0?{}:{firstValidUt:Math.min(...n)},...r.length===0?{}:{lastValidUt:Math.max(...r)},frameCount:e.frameCount+t.frameCount,...t.endReason===void 0?{}:{endReason:t.endReason},...t.evaKerbals===void 0?{}:{evaKerbals:t.evaKerbals},...t.joinedVesselId===void 0?{}:{joinedVesselId:t.joinedVesselId},...t.joinedVesselName===void 0?{}:{joinedVesselName:t.joinedVesselName},...t.tags===void 0?{}:{tags:t.tags}}}const Tr=new et({name:"MissionHistorySource full-history rebuilds/min",threshold:20,windowMs:6e4,unit:"rebuilds"});class Po{constructor(t){this.missionStore=t}id="missionHistory";name="Mission History";status="connected";flightListSubscribers=new Ut;historyCache=new Map;changesInOrder=new Map;continuations=new Map;async settled(){this.changesInOrder.size!==0&&await Promise.all([...this.changesInOrder.values()])}async connect(){await this.pruneToKeepCount()}disconnect(){}schema(){return at()}subscribe(t,n){return()=>{}}onStatusChange(t){return()=>{}}configSchema(){return[]}configure(t){}getConfig(){return{}}async queryRange(t,n,r,o){if(!o)return{t:[],v:[]};const i=Nt(t);if(!i)return{t:[],v:[]};const a=await this.getFullHistoryStore(o);if(!a)return{t:[],v:[]};const l=a.isProcessorTopic(i)?a.sampleProcessorRange(i,n,r):a.sampleRange(i,n,r);return l?{t:l.map(u=>u.validAt),v:l.map(u=>u.payload)}:{t:[],v:[]}}async listFlights(){return this.changesInOrder.size>0&&await this.settled(),(await this.missionStore.listMissions()).map(ee)}async findMissionForFlight(t){return await this.settled(),(await this.missionStore.listMissions()).find(r=>r.flightId===t)??null}async getFlight(t){const n=await this.missionStore.getMissionMeta(t);return n?ee(n):null}async saveMission(t){await this.missionStore.saveMission(t),this.flightListSubscribers.fire(),await this.pruneToKeepCount(t.meta.id)}async saveContractFinish(t){await this.missionStore.saveContractFinish(t),this.flightListSubscribers.fire()}listContractFinishes(){return this.missionStore.listContractFinishes()}async saveMissionPart(t,n,r){let o=t.id;await this.inOrder(t.id,async()=>{const i=await this.continuationOf(t);if(i){o=i.into.id,await this.missionStore.saveMissionPart(Fr(i.into,t),i.firstPart+n,r);return}await this.missionStore.saveMissionPart(t,n,r)}),this.historyCache.delete(o),this.flightListSubscribers.fire(),await this.pruneToKeepCount(o)}async continuationOf(t){if(this.continuations.has(t.id))return this.continuations.get(t.id)??null;const n=t.flightId===void 0?void 0:(await this.missionStore.listMissions()).find(o=>o.flightId===t.flightId&&o.id!==t.id),r=n?{into:n,firstPart:n.partCount??1}:null;return this.continuations.set(t.id,r),r}async pruneToKeepCount(t){const n=tt();if(!(n<=0))try{await this.pruneFlightsKeepLatest({keepCount:n,keepId:t})}catch(r){Ae.warn("[MissionHistorySource] keep latest could not prune",{err:String(r)})}}async exportFlight(t){return(await this.missionStore.getMissionFixture(t))?.fixture??{frames:[]}}async saveFlightPrediction(t,n){await this.missionStore.saveMissionPrediction(t,n)}async getFlightPrediction(t){return this.missionStore.getMissionPrediction(t)}async deleteFlight(t){await this.missionStore.deleteMission(t),this.historyCache.delete(t),this.flightListSubscribers.fire()}async clearAllFlights(){await this.missionStore.clearAllMissions(),this.historyCache.clear(),this.flightListSubscribers.fire()}async setFlightStarred(t,n){const r=await this.missionStore.getMissionMeta(t);!r||!!r.starred===n||(await this.missionStore.updateMissionMeta(t,{starred:n}),this.flightListSubscribers.fire())}async setFlightEndReason(t,n,r,o){await this.inOrder(t,async()=>{const i=this.continuations.get(t)?.into.id??t,a=await this.missionStore.getMissionMeta(i);if(!a){Ae.warn("[MissionHistorySource] end reason for a mission not stored",{id:t});return}a.endReason===void 0&&(await this.missionStore.updateMissionMeta(i,{endReason:n,...o===void 0?{}:{joinedVesselId:o},...r===void 0?{}:{joinedVesselName:r}}),this.flightListSubscribers.fire())})}inOrder(t,n){const r=this.changesInOrder.get(t),o=r?r.then(n,n):n(),i=o.catch(()=>{});return this.changesInOrder.set(t,i),i.then(()=>{this.changesInOrder.get(t)===i&&this.changesInOrder.delete(t)}),o}async reopenFlight(t){await this.missionStore.updateMissionMeta(this.continuations.get(t)?.into.id??t,{endReason:void 0,joinedVesselId:void 0,joinedVesselName:void 0}),this.flightListSubscribers.fire()}async addChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const i={id:n.id??(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`ch-${Date.now()}-${Math.random().toString(36).slice(2,8)}`),label:n.label,startMs:n.startMs,endMs:n.endMs},a=[...r.chapters??[],i];return await this.missionStore.updateMissionMeta(t,{chapters:a}),this.flightListSubscribers.fire(),ee({...r,chapters:a})}async updateChapter(t,n,r){const o=await this.missionStore.getMissionMeta(t);if(!o)return null;const i=(o.chapters??[]).map(a=>a.id===n?{...a,...r}:a);return await this.missionStore.updateMissionMeta(t,{chapters:i}),this.flightListSubscribers.fire(),ee({...o,chapters:i})}async removeChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const o=(r.chapters??[]).filter(i=>i.id!==n);return await this.missionStore.updateMissionMeta(t,{chapters:o}),this.flightListSubscribers.fire(),ee({...r,chapters:o})}async pruneFlightsKeepLatest(t){const n=await this.missionStore.pruneMissionsKeepLatest(t);for(const r of n)this.historyCache.delete(r);return n.length>0&&this.flightListSubscribers.fire(),n}onFlightListChange(t){return this.flightListSubscribers.add(t)}evictFullHistoryStore(t){t?this.historyCache.delete(t):this.historyCache.clear()}async getFullHistoryStore(t){const n=this.historyCache.get(t);if(n)return n;const r=(async()=>{const o=await this.missionStore.getMissionFixture(t);if(!o)throw new Error(`mission fixture not found: ${t}`);return Tr.record(),Vt(o.fixture)})();this.historyCache.set(t,r);try{return await r}catch{this.historyCache.delete(t);return}}}function ee(e){const t=Math.max(0,(e.lastFrameUt-e.firstFrameUt)*1e3);return{id:e.id,vesselName:e.vesselName,launchName:e.launchName,launchedAt:e.launchedAt,lastSampleAt:e.launchedAt+t,lastMissionTime:e.lastFrameUt-e.firstFrameUt,sampleCount:e.frameCount,starred:e.starred,chapters:e.chapters,outcome:void 0,endReason:e.endReason,evaKerbals:e.evaKerbals,joinedVesselId:e.joinedVesselId,joinedVesselName:e.joinedVesselName,tags:e.tags,firstFrameUt:e.firstFrameUt,lastFrameUt:e.lastFrameUt,firstValidUt:e.firstValidUt,lastValidUt:e.lastValidUt}}const Nr="bodies.texture.",Ar=/^[A-Za-z0-9_-]$/;function Er(e){let t="";for(const n of new TextEncoder().encode(e)){const r=String.fromCharCode(n);t+=Ar.test(r)?r:`%${n.toString(16).toUpperCase().padStart(2,"0")}`}return Nr+t}const Rr=new et({name:"Body maps received/sec",threshold:10,windowMs:1e3,unit:"maps"}),Je=new Map;function Ir(e,t){const n=Je.get(e);if(n?.png===t)return n.url;Rr.record(),n&&URL.revokeObjectURL(n.url);const r=t,o=URL.createObjectURL(new Blob([r],{type:"image/png"}));return Je.set(e,{png:t,url:o}),o}function Do(e){const t=At(),n=e?Er(e):void 0,[r,o]=f.useState(void 0);if(f.useEffect(()=>{if(!(!t||!n))return t.subscribe(n,i=>{const a=Array.isArray(i)?i[0]:void 0;o({topic:n,url:a instanceof Uint8Array&&a.byteLength>0?Ir(n,a):null})})},[t,n]),!(!n||!r||r.topic!==n))return r.url}function dt(e){const t=new Set(e.parts.map(o=>Number(o.id))),n=e.parts.map(zr),r=n.find(o=>o.parentFlightId==null)??n.find(o=>!t.has(o.parentFlightId));for(const o of n)o.parentFlightId!=null&&!t.has(o.parentFlightId)&&(o.parentFlightId=r&&r!==o?r.flightId:null);return{topologySeq:e.parts.length,rootFlightId:r?r.flightId:0,parts:n}}function Se(e){return e?[e.x.magnitude,e.y.magnitude,e.z.magnitude]:void 0}function zr(e){return{flightId:Number(e.id),persistentId:Number(e.id),parentFlightId:e.parentId!=null?Number(e.parentId):null,fuelLineTarget:e.fuelLineTargetId!=null?Number(e.fuelLineTargetId):null,name:e.name,title:e.title,manufacturer:"",category:e.category,categoryOrdinal:e.categoryOrdinal??null,inverseStage:e.inverseStage??null,crewCapacity:0,maxTemp:e.maxTemp?.magnitude??null,crashTolerance:0,dryMass:e.dryMass?.magnitude??null,orgPos:[O(e.position.x),O(e.position.y),O(e.position.z)],up:Se(e.up),forward:Se(e.forward),bounds:{size:{x:O(e.bounds.size.x),y:O(e.bounds.size.y),z:O(e.bounds.size.z)},center:e.bounds.center?{x:O(e.bounds.center.x),y:O(e.bounds.center.y),z:O(e.bounds.center.z)}:void 0},shape:e.shape??void 0,shapePoses:Lr(e.shapePoses),fairing:Ur(e.fairing),modules:e.modules}}function Lr(e){if(!(!e||e.length===0))return e.map(({mesh:t,shown:n,transform:r})=>r&&r.length===12?{mesh:t,shown:n,transform:r.map(o=>o.magnitude)}:{mesh:t,shown:n})}function Ur(e){if(!e)return;const t=Se(e.axis)??[0,0,0],n=e.rings.map(O),r=[];for(let o=0;o+1<n.length;o+=2)r.push({h:n[o],r:n[o+1]});return{pivot:{x:O(e.pivot.x),y:O(e.pivot.y),z:O(e.pivot.z)},axis:{x:t[0],y:t[1],z:t[2]},rings:r}}function Or(e){return e.currentTemp==null?null:{temperature:Ee(e.currentTemp.magnitude),maxTemperature:e.maxTemp==null?null:Ee(e.maxTemp.magnitude),temperatureK:e.currentTemp.magnitude,maxTemperatureK:e.maxTemp?.magnitude??null}}function $r(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Or(n));return t}function Pr(e){const t={};for(const[n,r]of Object.entries(e.resources))t[n]={amount:r.amount?.magnitude??null,maxAmount:r.maxAmount?.magnitude??null,...r.flow!=null?{flow:r.flow.magnitude}:{},...r.nominalFlow!=null?{nominalFlow:r.nominalFlow.magnitude}:{},...r.unratedProcess===!0?{unratedProcess:!0}:{}};return t}function ut(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Pr(n));return t}function Dr(e){return{type:e.type,state:e.state,...e.tracking!=null?{tracking:e.tracking}:{},...e.flameout!=null?{flameout:e.flameout}:{}}}function Vr(e){return{seq:e.moduleStates.length,modules:e.moduleStates.map(Dr)}}function Br(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Vr(n));return t}function O(e){return e.magnitude}function ht(e){return Array.from(new TextEncoder().encode(e),t=>/[A-Za-z0-9_-]/.test(String.fromCharCode(t))?String.fromCharCode(t):`%${t.toString(16).toUpperCase().padStart(2,"0")}`).join("")}function Vo(e,t){return`spaceCenter.craft.${e}.${ht(t)}.parts`}function Bo(e,t){const n=ht(t),r=we(`spaceCenter.craft.${e}.${n}.parts`),o=r.state==="observed"||r.state==="held"?r.value:void 0;return f.useMemo(()=>{if(!o)return;const i=Et("CraftFileParts",structuredClone(o));return{topology:dt(i),resourcesByFlightId:ut(i)}},[o])}const _r=[];function Kr(e){const t=[fe(e.dvRadial,0),fe(e.dvNormal,0),fe(e.dvPrograde,0)];return{id:e.id,UT:e.ut.magnitude,deltaV:t,frame:e.frame??null,deltaVMagnitude:e.dvTotal?.magnitude??Math.hypot(t[0],t[1],t[2]),ignitionUt:e.ignitionUt?.magnitude??null,cutoffUt:e.cutoffUt?.magnitude??null,orbitPatches:e.patches??[]}}function _o(){const e=we("vessel.maneuver"),t=e.state==="observed"||e.state==="held"?e.value.nodes:void 0;return f.useMemo(()=>!Array.isArray(t)||t.length===0?_r:t.map(Kr),[t])}const Hr="parts.shape.";function Gr(e){return`${Hr}${e}`}function Yr(e){const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}function Xe(e){const t=Yr(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Uint16Array(t.byteLength>>1);for(let o=0;o<r.length;o++)r[o]=n.getUint16(o*2,!0);return r}function qr(e){const t=[];for(const n of e.meshes){const r=Xe(n.positions),o=Xe(n.indices),i=[n.min.x,n.min.y,n.min.z],a=[n.max.x,n.max.y,n.max.z],l=new Float32Array(r.length-r.length%3);for(let g=0;g<l.length;g++){const h=g%3;l[g]=i[h]+r[g]/65535*(a[h]-i[h])}const u=l.length/3;o.length%3!==0||o.some(g=>g>=u)||t.push({key:n.key,shown:n.shown,positions:l,indices:o,sourceTriangles:n.sourceTriangles})}return{name:e.name,variant:e.variant??null,meshes:t}}const Ze=new Map;function Wr(e,t){const n=Ze.get(e);if(n&&n.wire===t)return n.shape;const r=qr(t);return Ze.set(e,{wire:t,shape:r}),r}function Ko(e){const t=we(Gr(e)),n=t.state==="observed"||t.state==="held"?t.value:void 0;return f.useMemo(()=>n?Wr(e,n):void 0,[e,n])}function Ho(e){const t=ke("vessel.parts"),n=t.state==="observed"||t.state==="held"?t.value:void 0,r=f.useMemo(()=>$r(n),[n]),o=f.useMemo(()=>ut(n),[n]),i=f.useMemo(()=>Br(n),[n]),a=[...e].sort((l,u)=>l-u).join(",");return f.useMemo(()=>{const l=a.length===0?[]:a.split(",").map(Number),u=new Map;for(const g of l)u.set(g,{thermal:r.get(g)??null,resources:o.get(g)??{},partState:i.get(g)});return u},[a,r,o,i])}const Qe=Object.freeze({status:"none"}),Jr={t:[],readings:[]};function ft(e){return e==="recorded"||e==="last-before-blackout"?e:void 0}function Xr(e){return e!==null&&typeof e=="object"&&"magnitude"in e}function Zr(e,t){if(Xr(e))return{value:e,...t};if(typeof e=="number")return{value:Rt(t.lo.unit,e),...t}}function Qr(e){const t=wn(e);if(t===void 0)return Jr;const n=new Map;for(const i of e.spans??[]){const a=ft(i.status);if(a!==void 0)for(let l=i.from;l<=i.to;l++)n.set(l,a)}let r;const o=e.t.map((i,a)=>{const l=de("ut",i),u=t.payloads[a],g=t.modelled.get(a);if(g!==void 0){const v={status:"available",modelled:u,atUt:l,beyondReceived:!0,basis:g.basis,band:g.band?Zr(u,g.band):void 0};return r===void 0?{state:"pending",reckoning:v}:{state:"held",value:r.payload,asOfUt:r.at,grade:"held",reckoning:v}}r={payload:u,at:l};const h=n.get(a);return h!==void 0?{state:"held",value:u,asOfUt:l,grade:h,reckoning:Qe}:{state:"observed",value:u,atUt:l,reckoning:Qe}});return{t:e.t,readings:o,basis:e.basis,breaks:e.breaks,bridges:e.bridges,windowEndAt:e.windowEndAt,interpolation:e.interpolation,...e.spread?{spread:e.spread}:{}}}function Go(e,t,n){const r=it(Xt(e),t,n);return f.useMemo(()=>Qr(r),[r])}function eo(e,t,n,r){if(r===void 0)return null;if(t!==null&&t.status===r)return t.to=n,t;const o={from:n,to:n,status:r};return e.push(o),o}function to(e,t,n,r,o){if(r===void 0)return null;if(t!==null&&t.basis===r&&t.bandKind===o?.kind)return t.to=n,o!==void 0&&(t.bandLo?.push(o.lo),t.bandHi?.push(o.hi)),t;const i=o!==void 0?{from:n,to:n,basis:r,bandLo:[o.lo],bandHi:[o.hi],bandKind:o.kind}:{from:n,to:n,basis:r};return e.push(i),i}function no(e){const t=oe(e);return typeof t=="number"?t:Number.NaN}function ro(e){const[t,n]=st(e?.lo,e?.hi);if(!(e===void 0||t===void 0||n===void 0))return{lo:t,hi:n,kind:e.kind}}function Yo(e){const t=[],n=[];let r;const o={t:[],v:[],basis:e.basis,breaks:[],spans:t,reckoned:n,bridges:[],windowEndAt:e.windowEndAt,interpolation:e.interpolation},i=new Set(e.breaks??[]),a=new Map((e.bridges??[]).map(v=>[v.to,v])),l=new Map;let u=null,g=null,h=!1;for(let v=0;v<e.t.length;v++){i.has(v)&&(h=!0);const y=e.readings[v],w=y.reckoning.status==="available"?y.reckoning:void 0,z=no(w?w.modelled:y.value);if(Number.isNaN(z))continue;const N=o.t.length,A=h&&N>0;A&&o.breaks.push(N),h=!1,l.set(v,N);const C=a.get(v);C!==void 0&&!A&&l.get(v-1)===N-1&&C.v.every(Number.isFinite)&&o.bridges.push({...C,to:N}),o.t.push(e.t[v]),o.v.push(z),e.spread&&(r??={lo:[],hi:[]},r.lo.push(e.spread.lo[v]),r.hi.push(e.spread.hi[v]));const L=w===void 0&&y.state==="held"?ft(y.grade):void 0;u=eo(t,u,N,L),g=to(n,g,N,w?.basis,ro(w?.band))}return r&&(o.spread=r),o}function qo(){const e=It(),t=f.useCallback(r=>e?e.subscribeFrame(r):()=>{},[e]),n=f.useCallback(()=>e?.clock.getEpoch(),[e]);return f.useSyncExternalStore(t,n,n)}function Wo(){const e=ke("vessel.parts"),t=e.state==="observed"||e.state==="held"?e.value:void 0;return f.useMemo(()=>t?dt(t):void 0,[t])}const oo=new Set(["vessel.flight","vessel.orbit","vessel.propulsion","vessel.resources"]);function so(e){return Z(e.split(".")[0])}function Jo(e,t=new Set(Q())){const n=zt(e.topic);if(t.has(e.topic)){const o=e.topic.split(".").slice(1).join("."),i=n??(o===""?void 0:Z(o)),a=i===void 0?e.label:`${i} › ${e.label}`,l=so(e.topic);return{group:l,label:a,summary:`${l} › ${a}`,common:!1}}const r=n??Z(e.topic);return{group:r,label:e.label,summary:`${r} › ${e.label}`,common:oo.has(e.topic)}}export{Jo as A,Nr as B,To as C,Fo as D,sn as E,Lo as F,Do as G,Bo as H,Ao as I,Bn as J,Ko as K,Ho as L,Po as M,zo as N,Go as O,Hr as P,it as Q,nt as R,qo as S,lt as T,Wo as U,Eo as V,Uo as W,Fr as X,Oo as Y,$o as Z,te as a,ut as b,Qt as c,dt as d,st as e,Er as f,Br as g,ht as h,Vo as i,qr as j,Wr as k,Re as l,Io as m,he as n,at as o,Ro as p,Z as q,Pn as r,Vn as s,Gr as t,_o as u,Yo as v,oe as w,no as x,tn as y,No as z};
