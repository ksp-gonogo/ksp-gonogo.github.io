import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{eX as fe,e0 as xt,s as yt,eV as Ne,gs as te,a0 as St,bJ as wt,ga as kt,gm as jt,gx as Ct,gw as Mt,hg as Ft,gi as Tt,hk as At,cF as Nt,eW as W,eT as Et,v as he,P as ot,d4 as Rt,u as It,dW as Ce,eH as zt,Q as ge,gf as Lt,a as st,hn as Ut}from"./same-curve-BJQD3b3u.js";import{r as h}from"./ext-react-C0MU9AHG.js";import{l as it,D as ae,s as Ot,L as $t}from"./ksp-enum-names-Cm4wHyFb.js";import{m as Pt,u as Dt}from"./wait-ends-Ds0WRgTR.js";import"./logger-2_QM1wvD.js";import"./use-command-Su8SFzfG.js";import{j as Vt,p as Me}from"./use-transmissions-BkkvC8Qh.js";import"./provider-patches-DC9yN19L.js";import{u as Bt,e as _t}from"./websocket-transport-BFs9nRwL.js";import{y as X,I as we,az as Kt,b8 as Ht,E as Gt,w as Ee,$ as Yt,B as Wt}from"./Modal-BirxNX1C.js";import{G as qt,M as Re,N as Jt}from"./Notice-CEl2jZsW.js";import{N as Ie,T as ke}from"./contributionsRead-DlvIG4m2.js";import"./tourTarget-8uJRucgF.js";import{l as ze}from"./index-BlktaoCv.js";import{j as Xt,D as Zt}from"./highContrast-XBkb0YnU.js";import p from"./ext-styled-components-DeiMR9EC.js";import{s as Qt}from"./types-DmqHi0GO.js";import{k as Le}from"./orbital-BpS0z22z.js";import{e as en}from"./topic-fields-CybCWNLm.js";const re="replay",at="flight",tn="title",nn=[.5,1,2,5,10,50],oe=e=>({startUt:0,endUt:0,samples:[],noTimeline:e});function rn(e,t){let n=Number.POSITIVE_INFINITY,r=Number.NEGATIVE_INFINITY,o,i;for(const u of e){const f=JSON.parse(u);if(typeof f!="object"||f===null)continue;const x=f;if(x.type!=="stream-data"&&x.type!=="event")continue;const b=Number(x.meta?.validAt);if(Number.isFinite(b)){if(x.carried!==!0&&(n=Math.min(n,b),r=Math.max(r,b)),x.topic==="vessel.flight"&&x.carried!==!0&&i===void 0){const S=x.payload?.altitudeAsl;i=typeof S=="number"&&Number.isFinite(S)?S:void 0}if(x.topic==="vessel.identity"){const S=Number(x.payload?.launchUt);Number.isFinite(S)&&S>0&&(o=S)}}}if(!(r>n))return oe("Nothing recorded");const a=o===void 0||o>n?n:o,l=t&&i!==void 0&&i<=on?sn(t,a):[];return{startUt:n,endUt:r,samples:[],frames:e,rates:nn,...o===void 0||o>n?{}:{launchUt:o},...l.length>0?{runs:l}:{}}}const on=2e3;function sn(e,t){return e.runs.map(n=>({weight:n.weight,landed:n.landed,samples:n.track.map(r=>({topic:"vessel.flight",validAt:t+r.t,payload:{latitude:r.latitude,longitude:r.longitude,altitudeAsl:r.altitude}}))}))}function an(){return fe("missionHistory")}Pt(re,{start:({inputs:e,publish:t})=>{const n=e[at],r=an();let o=!1;return n?r?(Promise.all([r.exportFlight(n),r.getFlightPrediction(n).catch(()=>null)]).then(([i,a])=>{o||t(i.frames.length===0?oe("Recording not found"):rn(i.frames,a))}).catch(()=>{o||t(oe("Recording not found"))}),()=>{o=!0}):(t(oe("No recordings on this screen")),()=>{}):(t(oe("No recording chosen")),()=>{})}});const lt={recording:!1,vesselName:null,frameCount:0,saveFailure:null};let q=lt;const se=new Set;function Ue(){return q}function zo(e){q={...e,saveFailure:q.saveFailure};for(const t of se)t()}function Lo(e){if(q.saveFailure!==e){q={...q,saveFailure:e};for(const t of se)t()}}function ln(e){return se.add(e),()=>{se.delete(e)}}function Uo(){q=lt,se.clear()}function me(){return fe("missionHistory")}function Z(e){if(!Number.isFinite(e)||e<0)return"00:00";const t=Math.floor(e/1e3),n=Math.floor(t/3600),r=Math.floor(t%3600/60),o=t%60;return n>0?`${n}:${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`:`${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function le(e){const t=e.trim();if(t==="")return null;if(!t.includes(":")){const a=Number(t);return Number.isFinite(a)&&a>=0?a*1e3:null}const n=t.split(":").map(a=>a.trim());if(n.some(a=>a===""||!/^\d+(\.\d+)?$/.test(a)))return null;const r=n.map(Number),i=r.length===2?r[0]*60+r[1]:r.length===3?r[0]*3600+r[1]*60+r[2]:null;return i===null?null:i*1e3}function cn({flight:e,onChange:t}){const n=e.chapters??[],r=Math.max(0,e.lastSampleAt-e.launchedAt),[o,i]=h.useState(""),[a,l]=h.useState(""),[u,f]=h.useState(""),[x,b]=h.useState(null),[S,N]=h.useState(null),[E,y]=h.useState(""),[F,k]=h.useState(""),[I,B]=h.useState(""),[T,j]=h.useState(null);function D(m){N(m.id),y(m.label),k(Z(m.startMs)),B(Z(m.endMs)),j(null)}function L(){N(null),j(null)}async function A(){const m=me();if(!m)return;const R=le(a),w=le(u);if(o.trim()===""){b("Label required");return}if(R===null||w===null){b("Start and end must be mm:ss");return}if(w<=R){b("End must be after start");return}b(null),await m.addChapter(e.id,{label:o.trim(),startMs:R,endMs:w}),i(""),l(""),f(""),t()}async function _(m){const R=me();if(!R)return;const w=le(F),Y=le(I);if(E.trim()===""){j("Label required");return}if(w===null||Y===null){j("Start and end must be mm:ss");return}if(Y<=w){j("End must be after start");return}j(null),await R.updateChapter(e.id,m,{label:E.trim(),startMs:w,endMs:Y}),N(null),t()}async function $(m){const R=me();R&&(await R.removeChapter(e.id,m),S===m&&L(),t())}return s.jsxs(dn,{children:[s.jsx(un,{children:"Chapters"}),n.length===0?s.jsx(hn,{children:"No chapters yet. Add markers to slice the flight."}):s.jsx(fn,{children:n.slice().sort((m,R)=>m.startMs-R.startMs).map(m=>{const R=S===m.id;return s.jsx(pn,{children:R?s.jsxs(s.Fragment,{children:[s.jsx(X,{type:"text",value:E,onChange:w=>y(w.target.value),"aria-label":"Chapter label"}),s.jsx(X,{type:"text",value:F,onChange:w=>k(w.target.value),"aria-label":"Chapter start (mm:ss)",placeholder:"mm:ss"}),s.jsx(X,{type:"text",value:I,onChange:w=>B(w.target.value),"aria-label":"Chapter end (mm:ss)",placeholder:"mm:ss"}),s.jsxs(Oe,{children:[s.jsx(xn,{type:"button",onClick:()=>void _(m.id),children:"Save"}),s.jsx(yn,{type:"button",onClick:L,children:"Cancel"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(gn,{title:m.label,children:m.label}),s.jsxs(mn,{children:[Z(m.startMs)," – ",Z(m.endMs)]}),s.jsxs(vn,{children:["(",Z(m.endMs-m.startMs),")"]}),s.jsxs(Oe,{children:[s.jsx(bn,{type:"button",onClick:()=>D(m),children:"edit"}),s.jsx(we,{type:"button",onClick:()=>void $(m.id),"aria-label":`Remove chapter ${m.label}`,children:"×"})]})]})},m.id)})}),T&&s.jsx($e,{children:T}),s.jsxs(Sn,{children:[s.jsx(X,{type:"text",placeholder:"Chapter name",value:o,onChange:m=>i(m.target.value),"aria-label":"New chapter label"}),s.jsx(X,{type:"text",placeholder:"0:00",value:a,onChange:m=>l(m.target.value),"aria-label":"New chapter start (mm:ss)"}),s.jsx(X,{type:"text",placeholder:Z(r),value:u,onChange:m=>f(m.target.value),"aria-label":"New chapter end (mm:ss)"}),s.jsx(wn,{type:"button",onClick:()=>void A(),children:"+ add"})]}),x&&s.jsx($e,{children:x})]})}const dn=p.div`
  padding: var(--inset-chapters-band);
  background: var(--color-surface-app);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,un=p.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  margin-bottom: var(--gap-heading-hint);
`,hn=p.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  margin-bottom: var(--gap-related-comfortable);
`,fn=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  margin-bottom: var(--gap-related-comfortable);
`,pn=p(Kt).attrs({cols:"minmax(120px, 1fr) auto auto auto",gap:"related-comfortable"})`
  font-size: var(--font-size-compact);
`,gn=p.span`
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,mn=p.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-muted);
  white-space: nowrap;
`,vn=p.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-faint);
  font-size: var(--font-size-compact);
  white-space: nowrap;
`,Oe=p.span`
  display: inline-flex;
  gap: var(--gap-related);
  align-items: center;
  justify-self: end;
`,bn=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,xn=p.button`
  background: var(--color-go-status);
  border: var(--border-width-hairline) solid var(--color-go-status);
  color: var(--color-go-on-status);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
`,yn=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,Sn=p.div`
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 80px 80px auto;
  gap: var(--gap-related);
  align-items: center;
  margin-top: var(--gap-actions);
`,wn=p.button`
  background: none;
  border: var(--border-width-hairline) dashed var(--color-text-faint);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  white-space: nowrap;
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,$e=p.div`
  margin-top: var(--gap-sub-readout);
  font-size: var(--font-size-compact);
  color: var(--color-tag-red-fg);
`,ct=new WeakMap;function kn(e,t){ct.set(e,t)}function jn(e){return ct.get(e)}const ue={t:[],v:[]};function Cn(e){switch(e){case Ne.LastBeforeBlackout:return"last-before-blackout";case Ne.Recorded:return"recorded";default:return null}}function Mn(e){const t=[];let n=null;for(let r=0;r<e.length;r++){const o=Cn(e[r].meta.staleness);if(o===null){n=null;continue}if(n!==null&&n.status===o){n.to=r;continue}n={from:r,to:r,status:o},t.push(n)}return t}const ve=new WeakMap;function Fn(e){const t=ve.get(e);if(t)return t;const n=e.v.map(a=>{const l=J(a);return typeof l=="number"?l:Number.NaN}),r=e.swing;if(r){const a=J(r.lo),l=J(r.hi);if(typeof a=="number"&&typeof l=="number"){const u={t:e.t,v:n,basis:e.basis,swing:{lo:a,hi:l}};return ve.set(e,u),u}}const o=e.band,i=o&&o.length===n.length?{t:e.t,v:n,basis:e.basis,bandLo:n.map((a,l)=>a-o[l]),bandHi:n.map((a,l)=>a+o[l]),bandKind:"measured"}:{t:e.t,v:n,basis:e.basis};return ve.set(e,i),i}function Tn(e,t){return e.length===t.length&&e.every((n,r)=>n.to===t[r].to&&n.v===t[r].v)}function An(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.status===t[r].status)}function Pe(e,t){return e===void 0||t===void 0?e===t:e.length===t.length&&e.every((n,r)=>Object.is(n,t[r]))}function Nn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.basis===t[r].basis&&n.bandKind===t[r].bandKind&&Pe(n.bandLo,t[r].bandLo)&&Pe(n.bandHi,t[r].bandHi))}function En(e,t){return e===void 0||t===void 0?e===t:e.lo.length===t.lo.length&&e.lo.every((n,r)=>Object.is(n,t.lo[r]))&&e.hi.every((n,r)=>Object.is(n,t.hi[r]))}function dt(e,t){return[e?.toWire(),t?.toWire()]}function Rn(e,t,n,r,o){const i=new Map((t.sampleRange(n,r,o)??[]).map(u=>[u.validAt,JSON.stringify(u.payload)])),a=[];let l;for(const u of e){const f=i.get(u.validAt)??JSON.stringify(u.payload);f!==l&&(l=f,a.push(u))}return a}function In(e,t,n,r){const o=e[e.length-1];if(!o)return[];if(o.validAt<t&&!r)return[];const i=Math.min(t,o.validAt-n);let a=0;for(;a+1<e.length&&e[a+1].validAt<=i;)a++;return e.slice(a)}function zn(e,t,n){const r=e[0];if(!r||r.validAt<=t)return e;const o=n(Number.NEGATIVE_INFINITY,t)?.at(-1);return o?[o,...e]:e}function Ln(e,t,n){return e.length>=2?e:n(Number.NEGATIVE_INFINITY,t)?.slice(-2)??e}function J(e){return e!==null&&typeof e=="object"&&"magnitude"in e?e.magnitude:e}function Oo(e,t){return Fe(e,t,void 0)}function $o(e,t){const{v:n}=Fe(e,t,void 0,{leadIn:!0,keepLatest:!0});return h.useMemo(()=>n.filter(r=>typeof r=="number"&&Number.isFinite(r)),[n])}function Fe(e,t,n,{leadIn:r=!1,keepLatest:o=!1}={}){const i=h.useRef(ue),a=h.useRef(),l=e,{client:u,store:f}=xt(l),x=h.useCallback(S=>{if(!u||!f)return()=>{};const N=yt(u,f,l),E=f.spanRunTopics(l).map(k=>u.subscribe(k,()=>{})),y=f.holdWindow(l,t),F=f.subscribeFrame(S);return()=>{F(),y();for(const k of E)k();N()}},[u,f,l,t]),b=h.useCallback(()=>{if(!f)return ue;const S=f.currentFrame(),N=n??S.viewUt,E=`${l}\0${r}\0${o}\0${t}\0${N}\0${f.clock.getEpoch()}\0${f.sampleStatus(l,S)}\0${f.dataRevision()}`,y=a.current?.store===f;if(y&&a.current?.key===E)return i.current;const F=Un(f,l,t,N,y?i.current:ue,r,o);return a.current={store:f,key:E},i.current=F,F},[f,l,t,n,r,o]);return h.useSyncExternalStore(x,b)}function Un(e,t,n,r,o,i,a){const l=r-n,u=e.tagsOf(t),f=i&&u.kind!=="event",x=(g,C)=>e.isProcessorTopic(t)?e.sampleProcessorRange(t,g,C):e.sampleRange(t,g,C),b=x(f?l-n:l,r),S=f?In(zn(a?Ln(b??[],r,x):b??[],l,x),l,n,a):b,N=e.sampleReckonedTail(t,l,r),E=u.kind==="event"?"none":u.kind==="discrete"?"step":"linear",y=u.kind==="event"?Rn(S??[],e,u.topic,l,r):S??[];if(y.length===0&&N.length===0)return ue;const F=y.map(g=>g.validAt),k=u.kind==="event"?void 0:Bt(e,t,l,r),I=y.map(g=>J(g.payload)),B=y.map(g=>g.payload),T=new Map,j=[],D=[];for(let g=0;g<y.length;g++){if(g===0)continue;if(E==="none")break;if(y[g].meta.gapSinceUt!=null){j.push(g);continue}if(Object.is(I[g],I[g-1]))continue;const C=e.gapModel(t,y[g-1],y[g]);if(C?.carried===!1){j.push(g);continue}C?.carried&&D.push({to:g,...Fn(C)})}const L=Mn(y),A=[];for(const g of N){const C=F.length;F.push(g.atUt),I.push(J(g.value)),B.push(g.value);const{bandLo:P,bandHi:K}=g,[U,V]=dt(P,K),d=U!==void 0&&V!==void 0?g.bandKind:void 0;T.set(C,{basis:g.basis,band:P!==void 0&&K!==void 0&&d!==void 0?{lo:P,hi:K,kind:d}:void 0});const c=A[A.length-1],v=c!==void 0&&c.basis===g.basis&&c.to===C-1&&c.bandKind===d;if(c!==void 0&&v){c.to=C,U!==void 0&&V!==void 0&&d!==void 0&&(c.bandLo?.push(U),c.bandHi?.push(V));continue}if(U!==void 0&&V!==void 0&&d!==void 0){A.push({from:C,to:C,basis:g.basis,bandLo:[U],bandHi:[V],bandKind:d});continue}A.push({from:C,to:C,basis:g.basis})}let _;if(k){const g=[],C=[];for(let P=0;P<F.length;P++){const K=P<y.length?k.get(F[P]):void 0,U=I[P],V=P<y.length&&typeof U=="number";g.push(V?Math.min(K?.lo??U,U):Number.NaN),C.push(V?Math.max(K?.hi??U,U):Number.NaN)}_={lo:g,hi:C}}const $=y.length>0?F[y.length-1]:-1,m=A.length===0&&y.length>0&&E!=="none"&&e.sampleStatus(t,e.currentFrame())==="live"&&Math.floor(r)>$,R=A.length>0?r:m?Math.floor(r):void 0,w=o,Y=w.breaks??[];if(w.t.length===F.length&&w.t.every((g,C)=>g===F[C])&&w.v.every((g,C)=>Object.is(g,I[C]))&&Y.length===j.length&&Y.every((g,C)=>g===j[C])&&Tn(w.bridges??[],D)&&An(w.spans??[],L)&&Nn(w.reckoned??[],A)&&En(w.spread,_)&&w.windowEndAt===R&&(w.interpolation??"linear")===E)return w;const ie={t:F,v:I,basis:"ut-seconds",breaks:j,bridges:D,spans:L,reckoned:A,..._?{spread:_}:{},interpolation:E,windowEndAt:R};return kn(ie,{payloads:B,modelled:T}),ie}const On=Object.freeze({ag:"AG",asl:"ASL",eva:"EVA",lan:"LAN",lat:"latitude",lon:"longitude",met:"MET",sas:"SAS",soi:"SOI",twr:"TWR",ut:"UT"});function ee(e){const t=e.split(".").flatMap(i=>i.split(/(?=[A-Z])/)).map(i=>i.toLowerCase()).filter(i=>i.length>0).map(i=>On[i]??i);if(t.length===0)return e;const[n,...r]=t;return[n===n.toUpperCase()?n:n[0].toUpperCase()+n.slice(1),...r].join(" ")}function $n(e,t){const n=t.split("."),r=[];let o=[],i=!1;for(let a=0;a<n.length;a++){const l=Tt(e,n.slice(0,a+1).join("."));if(l===void 0){o.push(n[a]);continue}o.length>0&&r.push(ee(o.join("."))),o=[],r.push(l),i=!0}return i?(o.length>0&&r.push(ee(o.join("."))),r.join(" › ")):ee(t)}function Pn(e,t,n){return n.has(e)?!0:Ft(`${e}.${t}`)?.rawTopic===e}const Dn=Object.freeze({"vessel.target":"Target"});function Vn(e,t){const n=$n(e,t),r=Dn[e];if(r===void 0)return n;const o=n.split(" ")[0],i=o===o.toUpperCase()?n:n[0].toLowerCase()+n.slice(1);return`${r} ${i}`}function Bn(e,t){return{key:`${e}.${t.path}`,label:Vn(e,t.path),group:e,unit:t.unit,kind:t.kind,topic:e,fieldPath:t.path,...t.enumEncoding===void 0?{}:{enumEncoding:t.enumEncoding}}}function _n(e,t){const n=new Set(t),r=[...new Set([...jt(),...e,...t])].filter(l=>!Ct(l)).sort(),o=[],i=[],a=[];for(const l of r){if(Mt(l)){a.push(l);continue}const u=en(l).filter(f=>Pn(l,f.path,n));if(u.length===0){i.push(l);continue}for(const f of u)o.push(Bn(l,f))}return{keys:o,undescribed:i,collections:a}}function pe(){return[...St.map(e=>e.topic),...wt().map(e=>e.topic)]}let be;function Te(e,t){const n=`${e.join(",")}|${t.join(",")}|${kt()}`;if(be?.key===n)return be.built;const r=_n(e,t);return be={key:n,built:r},r}function ut(e=te(),t=pe()){return Te(e,t).keys}function Kn(e){const t=e.kind;return t!==void 0?t==="quantity":e.unit!==void 0&&!Hn.has(e.unit)}const Hn=new Set(["bool","enum","flag","id","raw","text"]);function Gn(e){return e.kind==="enum"?e.enumEncoding!==void 0:e.kind==="quantity"||e.kind==="text"||e.kind==="flag"}function Po(e,t){const n=e?.enumEncoding;return n?.by!=="ordinal"||typeof t!="number"?t:n.names[t]??t}function Do(e=te(),t=pe()){return Te(e,t).undescribed}function Vo(e=te(),t=pe()){return Te(e,t).collections}function De(){return pe().join(",")}function ht(){const e=h.useSyncExternalStore(At,te,te),t=h.useSyncExternalStore(Nt,De,De);return h.useMemo(()=>ut(e,t.split(",")),[e,t])}function Yn(){const e=ht();return h.useMemo(()=>e.filter(Kn),[e])}function Bo(){const e=ht();return h.useMemo(()=>e.filter(Gn),[e])}const Ve=["var(--color-accent-fg)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-tag-purple-fg)","var(--color-nogo-mark)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-accent-fg)"];function Be(){return fe("missionHistory")}function Wn({missionId:e,fromUt:t,toUt:n}){const r=Yn(),[o,i]=h.useState(new Set),[a,l]=h.useState([]),[u,f]=h.useState(!1),[x,b]=h.useState(null);h.useEffect(()=>()=>{Be()?.evictFullHistoryStore(e)},[e]);const S=h.useMemo(()=>r.map(T=>({key:T.key,label:T.label??T.key,unit:T.unit,group:Jn(T.key)})),[r]);h.useEffect(()=>{const T=Be();if(!T||o.size===0){l([]),b(null);return}let j=!1;f(!0),b(null);const D=[...o];return Promise.all(D.map(L=>T.queryRange(L,t,n,e))).then(L=>{if(j)return;const A=new Map(r.map($=>[$.key,$])),_=D.map(($,m)=>{const R=qn(L[m],t),w=A.get($);return{id:$,label:w?.label??$,axis:"primary",color:Ve[m%Ve.length],type:"line",data:R}});l(_)}).catch(L=>{j||b(L instanceof Error?L.message:String(L))}).finally(()=>{j||f(!1)}),()=>{j=!0}},[o,e,t,n,r]);const N=Math.max(0,(n-t)*1e3),E=N>0?[0,N]:[0,6e4],y=a.some(T=>T.data.x.length>0),F=[...o].map(T=>r.find(j=>j.key===T)),k=[...new Set(F.map((T,j)=>T?.label??[...o][j]))],I=[...new Set(F.map(T=>T?.unit))],B=Xt(k.length>0&&k.length<=2?k.join(" / "):void 0,I.length===1?I[0]:void 0);return s.jsxs(Xn,{children:[s.jsxs(Zn,{children:[s.jsx(Qn,{children:"Series"}),s.jsx(Zt,{keys:S,value:o,onChange:i,placeholder:"Add a data key...",emptyHint:S.length===0?"No numeric keys in the current schema":"No matches"})]}),x&&s.jsxs(nr,{role:"alert",children:["Failed to load samples: ",x]}),o.size===0?s.jsx(_e,{children:"Pick one or more numeric telemetry keys above to plot them."}):s.jsxs(er,{children:[u&&s.jsx(tr,{children:"Loading..."}),!u&&!y&&s.jsx(_e,{children:"No recorded samples for the selected keys."}),y&&s.jsx(qt,{chrome:"bare",series:a,xDomain:E,xAxisLabel:"Mission time",yAxisLabel:B,height:260})]})]})}function qn(e,t){const n=[],r=[];for(let o=0;o<e.t.length;o++){const i=J(e.v[o]);typeof i!="number"||!Number.isFinite(i)||(n.push((e.t[o]-t)*1e3),r.push(i))}return{x:n,y:r}}function Jn(e){switch(e.split(".")[0]){case"v":return"Vessel";case"o":return"Orbit";case"t":return"Time";case"r":return"Resources";case"dv":return"ΔV";case"n":return"Navigation";case"f":return"Flight controls";case"tar":return"Target";case"dock":return"Docking";case"comm":return"CommNet";case"therm":return"Thermal";case"land":return"Landing";case"b":return"Bodies";case"s":return"Sensors";case"a":return"API / meta";default:return"Other"}}const Xn=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  padding: var(--inset-surface);
  background: var(--color-surface-panel);
  border-top: var(--border-width-hairline) solid var(--color-surface-raised);
`,Zn=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
`,Qn=p.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.12em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,er=p.div`
  position: relative;
  min-height: 260px;
`,_e=p.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  padding: var(--inset-chart-empty);
  text-align: center;
`,tr=p.div`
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
`,nr=p.div`
  font-size: var(--font-size-compact);
  color: var(--color-nogo-text);
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  padding: var(--inset-surface);
  border-radius: var(--radius-regular);
`;function rr(e,t,n=[]){return t.filter(r=>ft(e,r.validAt)?r.recordedAt===void 0?!0:(or(n,r.validAt,r.recordedAt)??e)===e:!1)}function ft(e,t){const{firstValidUt:n,lastValidUt:r}=e;return n===void 0||r===void 0?!1:t>=n&&t<=r}function or(e,t,n){let r;for(const o of e)!ft(o,t)||o.launchedAt>n||(r===void 0||o.launchedAt>r.launchedAt)&&(r=o);return r}function Ke(e,t){t.firstValidUt!==void 0&&(e.firstValidUt=Math.min(e.firstValidUt??t.firstValidUt,t.firstValidUt)),t.lastValidUt!==void 0&&(e.lastValidUt=Math.max(e.lastValidUt??t.lastValidUt,t.lastValidUt))}function sr(e,t){const n=[],r=new Map;for(const o of e){const i=o.lastSampleAt-o.launchedAt,a=o.endReason===void 0&&o.outcome===void 0&&t.has(o.vesselName),l=a?r.get(o.vesselName):void 0;if(l){l.ids.push(o.id),l.launchedAt=Math.min(l.launchedAt,o.launchedAt),l.durationMs+=i,l.sampleCount+=o.sampleCount,Ke(l,o);continue}const u={flight:o,ids:[o.id],stillFlying:a,launchedAt:o.launchedAt,durationMs:i,sampleCount:o.sampleCount};Ke(u,o),n.push(u),a&&r.set(o.vesselName,u)}return n}function ir(e){return new Date(e).toLocaleString()}function ar(e,t){return ke(he("s",(t-e)/1e3))}const lr={[W.Recovered]:"Recovered",[W.Crashed]:"Crashed",[W.Reverted]:"Reverted",[W.Destroyed]:"Destroyed",[W.Terminated]:"Terminated",[W.Docked]:"Docked"};function cr(e,t){if(e===void 0)return"Not known";const n=lr[e]??"Not known";return e===W.Docked&&t?`${n} with ${t}`:n}function dr(e){const t=[e.fundsEarned===null?null:`+${ke(he("funds",e.fundsEarned),{decimals:0})}`,e.scienceEarned===null?null:`+${ke(he("science",e.scienceEarned),{decimals:1})}`].filter(n=>n!==null);return[`Recovered ${e.recoveryLocation}`,e.recoveryFactor,t.length>0?t.join(" · "):"no funds or science awarded"].filter(n=>n!=="").join(" · ")}function H(){return fe("missionHistory")}function He(e){const t=(e.vesselName||"flight").replace(/[^a-z0-9._-]+/gi,"_").toLowerCase(),n=new Date(e.launchedAt).toISOString().replace(/[:.]/g,"-").replace(/Z$/,"");return`${t}-${n}.fixture.json`}function Ge(e,t){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),r=URL.createObjectURL(n),o=document.createElement("a");o.href=r,o.download=t,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(r)}function _o({screen:e="main",missionHistoryEnabled:t=!0,recordAllTopics:n=!1}={}){const r=e==="main",o=Vt(),[i,a]=h.useState([]),[l,u]=h.useState([]),[f,x]=h.useState(null),[b,S]=h.useState(!1),[N,E]=h.useState(!1),[y,F]=h.useState(null),[k,I]=h.useState(()=>new Set),[B,T]=h.useState(()=>it()),j=Me("trackingStation.catalog"),D=h.useMemo(()=>{const d=j.state==="observed"||j.state==="held"?j.value:void 0;return new Set((d?.entries??[]).filter(c=>c.contact!==Et.Gone).map(c=>c.name))},[j]),L=h.useMemo(()=>sr(i,D),[i,D]),A=h.useCallback(async()=>{const d=H();if(!d)return;let c;try{c=await d.listFlights()}catch(v){console.warn("FlightsManager: failed to load flights",v);return}if(a(c.sort((v,z)=>z.launchedAt-v.launchedAt)),typeof d.listContractFinishes=="function"){try{u(await d.listContractFinishes())}catch(v){console.warn("FlightsManager: failed to load contract finishes",v)}I(v=>{const z=new Set;for(const M of c)v.has(M.id)&&z.add(M.id);return z.size===v.size?v:z})}},[]);h.useEffect(()=>{A()},[A]),h.useEffect(()=>{const d=H();if(typeof d?.onFlightListChange=="function")return d.onFlightListChange(()=>{A()})},[A]);const _=async d=>{const c=H();if(c){for(const v of d)await c.deleteFlight(v);x(null),await A()}},$=async d=>{const c=H();if(!c)return;const v=await c.exportFlight(d.id);Ge(v,He(d))},m=Ht[Dt().find(d=>d.id===re)?.tone??"info"],R=d=>{o.setInput(re,at,d.id),o.setInput(re,tn,d.vesselName||""),o.enter(re)},w=async()=>{const d=H();d&&(await d.clearAllFlights(),S(!1),await A())},Y=d=>{I(c=>{const v=new Set(c),z=d.every(M=>v.has(M));for(const M of d)z?v.delete(M):v.add(M);return v})},Ae=()=>{I(d=>d.size===i.length?new Set:new Set(i.map(c=>c.id)))},ie=async()=>{const d=H();if(!d)return;const c=Array.from(k);for(const v of c)await d.deleteFlight(v);E(!1),await A()},g=async d=>{const c=H();c&&(await c.setFlightStarred(d.id,!d.starred),await A())},C=async d=>{const c=H(),v=d?ae:0;Ot(v),T(v),d&&c&&(await c.pruneFlightsKeepLatest({keepCount:v}),await A())},P=async()=>{const d=H();if(!d)return;const c=Array.from(k),v=new Map(i.map(z=>[z.id,z]));for(const z of c){const M=v.get(z);if(!M)continue;const bt=await d.exportFlight(z);Ge(bt,He(M))}},K=i.length>0&&k.size===i.length,U=k.size>0&&k.size<i.length,V=(()=>{const d=[...i].sort((z,M)=>M.launchedAt-z.launchedAt);let c=0,v=0;for(const z of d)z.starred||(c+=1,c>ae&&(v+=1));return v})();return s.jsxs(hr,{children:[r&&s.jsx(ur,{missionHistoryEnabled:t,recordAllTopics:n}),i.length===0?s.jsx(Gt,{children:"No flight history recorded yet"}):s.jsxs(s.Fragment,{children:[s.jsxs(br,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx(Cr,{children:s.jsx(ye,{ref:d=>{d&&(d.indeterminate=U)},checked:K,onChange:Ae,"aria-label":K?"Clear selection":"Select all flights"})}),s.jsxs(Mr,{children:[s.jsx(Ee,{size:12,fill:"currentColor","aria-hidden":"true"}),s.jsx(Ye,{children:"Kept (exempt from auto-delete)"})]}),s.jsx(Q,{children:"Vessel"}),s.jsx(Q,{children:"Launched"}),s.jsx(Q,{title:"Game time, not time at the desk",children:"Duration"}),s.jsx(Q,{children:"Samples"}),s.jsx(Q,{children:"Ended"}),s.jsx(Q,{children:s.jsx(Ye,{children:"Actions"})})]})}),s.jsx("tbody",{children:L.map(d=>{const c=d.flight,v=y===c.id,z=d.ids.every(M=>k.has(M));return s.jsxs(h.Fragment,{children:[s.jsxs(Je,{$current:!1,children:[s.jsx(G,{children:s.jsx(ye,{checked:z,onChange:()=>Y(d.ids),"aria-label":`Select flight ${c.vesselName||c.id}`})}),s.jsx(G,{children:s.jsx(we,{type:"button",pressed:!!c.starred,onClick:()=>void g(c),"aria-label":c.starred?`Unstar ${c.vesselName||"flight"}`:`Star ${c.vesselName||"flight"} (keep from auto-delete)`,title:c.starred?"Kept from auto-delete":"Keep from auto-delete",children:s.jsx(Ee,{size:"var(--icon-size-control)",fill:c.starred?"currentColor":"none"})})}),s.jsxs(G,{children:[c.vesselName||Ie,c.tags?.map(M=>s.jsx(Yt,{label:M.label,name:!0},M.id)),c.launchName&&s.jsxs(Sr,{children:["launched as ",c.launchName]}),c.evaKerbals&&c.evaKerbals.length>0&&s.jsxs(xr,{children:["EVA: ",c.evaKerbals.join(", ")]}),rr(d,l,L).map(M=>s.jsxs(yr,{children:[s.jsx(Wt,{size:"sm",tone:M.outcome==="Completed"?"go":"nogo",children:M.outcome==="Completed"?"completed":"failed"}),s.jsx("span",{children:M.title??Ie}),s.jsx(Xe,{children:s.jsx(Re,{value:M.validAt,context:{frame:"scet"}})}),s.jsx(Xe,{children:s.jsx(Re,{value:M.deliveredAt,context:{frame:"received"}})})]},`${M.id}:${M.outcome}`)),c.outcome?.kind==="recovered"&&s.jsx(Ze,{$tone:"go",title:dr(c.outcome),children:"recovered"}),c.outcome?.kind==="crashed"&&s.jsx(Ze,{$tone:"nogo",title:`Crashed at ${c.outcome.body} (${c.outcome.situation}) · ${c.outcome.partsLostCount} part(s) lost${c.outcome.kerbalsKilled.length>0?` · KIA: ${c.outcome.kerbalsKilled.join(", ")}`:""}`,children:"crashed"})]}),s.jsx(G,{children:ir(d.launchedAt)}),s.jsx(G,{children:ar(0,d.durationMs)}),s.jsx(G,{children:d.sampleCount.toLocaleString()}),s.jsx(G,{children:d.stillFlying?"Still flying":cr(c.endReason,c.joinedVesselName)}),s.jsx(G,{children:s.jsxs(fr,{children:[s.jsx(pr,{type:"button",$open:v,onClick:()=>F(v?null:c.id),"aria-label":v?"Close graph":"Graph this flight","aria-expanded":v,children:v?"− graph":"＋ graph"}),s.jsx(gr,{type:"button",$colour:m,onClick:()=>R(c),"aria-label":`Replay ${c.vesselName||"flight"}`,title:"Replay this mission in the dashboard",children:"▶ replay"}),s.jsx(We,{type:"button",onClick:()=>void $(c),"aria-label":`Download fixture for ${c.vesselName||"flight"}`,title:"Download as replay fixture (.json)",children:"↓ fixture"}),f===c.id?s.jsxs(xe,{children:[s.jsx(ce,{onClick:()=>void _(d.ids),children:"Delete"}),s.jsx(de,{onClick:()=>x(null),children:"Cancel"})]}):s.jsx(we,{onClick:()=>x(c.id),children:"×"})]})})]}),v&&s.jsx(Je,{$current:!1,children:s.jsxs(G,{colSpan:8,style:{padding:0},children:[s.jsx(cn,{flight:c,onChange:()=>void A()}),s.jsx(Wn,{missionId:c.id,fromUt:c.firstValidUt??c.firstFrameUt??0,toUt:c.lastValidUt??c.lastFrameUt??0})]})})]},c.id)})})]}),s.jsxs(wr,{children:[s.jsx(kr,{children:k.size>0&&(N?s.jsxs(xe,{children:[s.jsxs("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:["Delete ",k.size," selected flight",k.size===1?"":"s","?"]}),s.jsx(ce,{onClick:()=>void ie(),children:"Delete"}),s.jsx(de,{onClick:()=>E(!1),children:"Cancel"})]}):s.jsxs(s.Fragment,{children:[s.jsxs(jr,{children:[k.size," selected"]}),s.jsx(We,{type:"button",onClick:()=>void P(),title:"Download fixtures for the selected flights",children:"↓ download"}),s.jsx(ce,{onClick:()=>E(!0),children:"Delete"}),s.jsx(de,{onClick:()=>I(new Set),children:"Clear"})]}))}),s.jsxs(Fr,{children:[s.jsxs(Tr,{title:`Keep the ${ae} most recently launched flights and silently delete the rest. Starred flights are exempt and don't count toward the cap. Runs at app startup and immediately when toggled on.`,children:[s.jsx(ye,{checked:B>0,onChange:d=>void C(d.target.checked)}),s.jsxs("span",{children:["Keep latest ",ae,B===0&&V>0&&s.jsxs(Ar,{children:[" ","(",V," would be deleted)"]})]})]}),b?s.jsxs(xe,{children:[s.jsx("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:"Delete all flight history?"}),s.jsx(ce,{onClick:()=>void w(),children:"Clear all"}),s.jsx(de,{onClick:()=>S(!1),children:"Cancel"})]}):s.jsx(Nr,{onClick:()=>S(!0),children:"Clear all"})]})]})]})]})}function ur({missionHistoryEnabled:e,recordAllTopics:t}){const n=h.useSyncExternalStore(ln,Ue,Ue);return s.jsxs(mr,{children:[n.saveFailure&&s.jsxs(Jt,{tone:"nogo",title:"Flight not saved",children:[n.saveFailure.vesselName,": ",n.saveFailure.cause]}),e?n.recording?s.jsxs(vr,{children:["● recording ",n.vesselName??"flight"," (",n.frameCount.toLocaleString()," frames)",t?" · all topics":""]}):s.jsx(qe,{children:"Auto-record armed: capture starts the moment a flight begins."}):s.jsx(qe,{children:"Mission history is off, enable it in Settings to auto-record."})]})}const Ye=p.span`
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
`,hr=p.div`
  display: flex;
  flex-direction: column;
  min-width: min(500px, 100%);
  /* Graph panels expand in-place, so let the whole thing scroll rather than
     clipping the chart. Horizontal scroll catches narrow viewports where the
     row-action button cluster won't fit even in the wide flight modal. */
  max-height: 80vh;
  max-height: 80dvh;
  overflow: auto;
`,fr=p.div`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
`,pr=p.button`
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
`,We=p.button`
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
`,gr=p.button`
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
`,mr=p.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-section);
  padding-bottom: var(--inset-toolbar-bottom);
  margin-bottom: var(--gap-toolbar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,qe=p.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,vr=p.span`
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
`,br=p.table`
  border-collapse: collapse;
  width: 100%;
  overflow-y: auto;
  font-size: var(--font-size-compact);
`,Q=p.th`
  text-align: left;
  padding: var(--inset-surface);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Je=p.tr`
  background: ${({$current:e})=>e?"var(--color-go-status)":"transparent"};
  &:hover { background: var(--color-surface-raised); }
`,G=p.td`
  /* 7px is computed, not chosen: it is the 6px vertical half of the surface
     inset Th carries, plus the 1px that makes a body row taller than the
     header row. It tracks Th, not the spacing grid. */
  padding: 7px var(--gutter-table-cell);
  color: var(--color-text-primary);
  border-bottom: var(--border-width-hairline) solid var(--color-surface-raised);
  white-space: nowrap;
`,xr=p.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,yr=p.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 var(--gap-trailing-mark);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,Xe=p.span`
  white-space: nowrap;
`,Sr=p.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,Ze=p.span`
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
`,xe=p.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
`,ce=p.button`
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  color: var(--color-tag-red-fg);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { background: var(--color-nogo-muted); }
`,de=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,wr=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap-section);
  padding: var(--inset-table-footer);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
`,kr=p.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-height: 24px;
`,jr=p.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: uppercase;
`,Cr=p.th`
  width: 28px;
  padding: var(--inset-surface);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,ye=p.input.attrs({type:"checkbox"})`
  cursor: pointer;
  margin: 0;
`,Mr=p.th`
  width: 24px;
  /* The one cell that cannot take --inset-surface beside Th and ThCheckbox: a
     24px column carrying a star glyph needs more vertical than horizontal. At
     (6,8) the content box is 8px and the glyph clips. */
  padding: var(--inset-table-narrow-header);
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  text-align: center;
`,Fr=p.div`
  display: flex;
  align-items: center;
  gap: var(--gap-section);
`,Tr=p.label`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  cursor: pointer;
  user-select: none;
`,Ar=p.span`
  color: var(--color-nogo-muted);
`,Nr=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-dim);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-tag-red-fg); border-color: var(--color-nogo-muted); }
`;function Er(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`mission-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}function Rr(e){const t={arrived:0};for(const n of e){const r=JSON.parse(n);if(typeof r!="object"||r===null){t.arrived+=1;continue}if(Reflect.get(r,"carried")===!0)continue;t.arrived+=1;const o=Reflect.get(r,"meta");if(typeof o!="object"||o===null)continue;const i=Reflect.get(o,"deliveredAt");if(typeof i!="number")continue;t.firstDeliveredAt=Math.min(t.firstDeliveredAt??i,i),t.lastDeliveredAt=Math.max(t.lastDeliveredAt??i,i);const a=Reflect.get(o,"validAt");typeof a=="number"&&(t.firstValidAt=Math.min(t.firstValidAt??a,a),t.lastValidAt=Math.max(t.lastValidAt??a,a))}return t}function Ko(e){const{fixture:t}=e;if(t.frames.length===0)return null;const n=t.span??Rr(t.frames);if(n.arrived===0)return null;const r=n.firstDeliveredAt??0,o=Math.max(0,n.lastDeliveredAt??0),{firstValidAt:i,lastValidAt:a}=n;return{meta:{id:e.id??Er(),...e.flightId===void 0?{}:{flightId:e.flightId},vesselName:e.vesselName||"Unnamed vessel",...e.launchName&&e.launchName!==e.vesselName?{launchName:e.launchName}:{},launchedAt:e.launchedAt,firstFrameUt:r,lastFrameUt:o,...i!==void 0&&a!==void 0?{firstValidUt:i,lastValidUt:a}:{},frameCount:t.frames.length,...e.endReason===void 0?{}:{endReason:e.endReason},...e.evaKerbals?.length?{evaKerbals:[...e.evaKerbals]}:{},...e.joinedVesselId===void 0?{}:{joinedVesselId:e.joinedVesselId},...e.joinedVesselName===void 0?{}:{joinedVesselName:e.joinedVesselName},...e.tags?.length?{tags:e.tags.map(u=>({...u}))}:{}},fixture:t}}const Ho=16*1024*1024,Go=60;function Ir(e,t){const n=[e.firstValidUt,t.firstValidUt].filter(o=>o!==void 0),r=[e.lastValidUt,t.lastValidUt].filter(o=>o!==void 0);return{...e,vesselName:t.vesselName,launchName:t.launchName,firstFrameUt:Math.min(e.firstFrameUt,t.firstFrameUt),lastFrameUt:Math.max(e.lastFrameUt,t.lastFrameUt),...n.length===0?{}:{firstValidUt:Math.min(...n)},...r.length===0?{}:{lastValidUt:Math.max(...r)},frameCount:e.frameCount+t.frameCount,...t.endReason===void 0?{}:{endReason:t.endReason},...t.evaKerbals===void 0?{}:{evaKerbals:t.evaKerbals},...t.joinedVesselId===void 0?{}:{joinedVesselId:t.joinedVesselId},...t.joinedVesselName===void 0?{}:{joinedVesselName:t.joinedVesselName},...t.tags===void 0?{}:{tags:t.tags}}}const zr=new ot({name:"MissionHistorySource full-history rebuilds/min",threshold:20,windowMs:6e4,unit:"rebuilds"});class Yo{constructor(t){this.missionStore=t}id="missionHistory";name="Mission History";status="connected";flightListSubscribers=new $t;historyCache=new Map;changesInOrder=new Map;continuations=new Map;async settled(){this.changesInOrder.size!==0&&await Promise.all([...this.changesInOrder.values()])}async connect(){await this.pruneToKeepCount()}disconnect(){}schema(){return ut()}subscribe(t,n){return()=>{}}onStatusChange(t){return()=>{}}configSchema(){return[]}configure(t){}getConfig(){return{}}async queryRange(t,n,r,o){if(!o)return{t:[],v:[]};const i=Rt(t);if(!i)return{t:[],v:[]};const a=await this.getFullHistoryStore(o);if(!a)return{t:[],v:[]};const l=a.isProcessorTopic(i)?a.sampleProcessorRange(i,n,r):a.sampleRange(i,n,r);return l?{t:l.map(u=>u.validAt),v:l.map(u=>u.payload)}:{t:[],v:[]}}async listFlights(){return this.changesInOrder.size>0&&await this.settled(),(await this.missionStore.listMissions()).map(ne)}async findMissionForFlight(t){return await this.settled(),(await this.missionStore.listMissions()).find(r=>r.flightId===t)??null}async getFlight(t){const n=await this.missionStore.getMissionMeta(t);return n?ne(n):null}async saveMission(t){await this.missionStore.saveMission(t),this.flightListSubscribers.fire(),await this.pruneToKeepCount(t.meta.id)}async saveContractFinish(t){await this.missionStore.saveContractFinish(t),this.flightListSubscribers.fire()}listContractFinishes(){return this.missionStore.listContractFinishes()}async saveMissionPart(t,n,r){let o=t.id;await this.inOrder(t.id,async()=>{const i=await this.continuationOf(t);if(i){o=i.into.id,await this.missionStore.saveMissionPart(Ir(i.into,t),i.firstPart+n,r);return}await this.missionStore.saveMissionPart(t,n,r)}),this.historyCache.delete(o),this.flightListSubscribers.fire(),await this.pruneToKeepCount(o)}async continuationOf(t){if(this.continuations.has(t.id))return this.continuations.get(t.id)??null;const n=t.flightId===void 0?void 0:(await this.missionStore.listMissions()).find(o=>o.flightId===t.flightId&&o.id!==t.id),r=n?{into:n,firstPart:n.partCount??1}:null;return this.continuations.set(t.id,r),r}async pruneToKeepCount(t){const n=it();if(!(n<=0))try{await this.pruneFlightsKeepLatest({keepCount:n,keepId:t})}catch(r){ze.warn("[MissionHistorySource] keep latest could not prune",{err:String(r)})}}async exportFlight(t){return(await this.missionStore.getMissionFixture(t))?.fixture??{frames:[]}}async saveFlightPrediction(t,n){await this.missionStore.saveMissionPrediction(t,n)}async getFlightPrediction(t){return this.missionStore.getMissionPrediction(t)}async deleteFlight(t){await this.missionStore.deleteMission(t),this.historyCache.delete(t),this.flightListSubscribers.fire()}async clearAllFlights(){await this.missionStore.clearAllMissions(),this.historyCache.clear(),this.flightListSubscribers.fire()}async setFlightStarred(t,n){const r=await this.missionStore.getMissionMeta(t);!r||!!r.starred===n||(await this.missionStore.updateMissionMeta(t,{starred:n}),this.flightListSubscribers.fire())}async setFlightEndReason(t,n,r,o){await this.inOrder(t,async()=>{const i=this.continuations.get(t)?.into.id??t,a=await this.missionStore.getMissionMeta(i);if(!a){ze.warn("[MissionHistorySource] end reason for a mission not stored",{id:t});return}a.endReason===void 0&&(await this.missionStore.updateMissionMeta(i,{endReason:n,...o===void 0?{}:{joinedVesselId:o},...r===void 0?{}:{joinedVesselName:r}}),this.flightListSubscribers.fire())})}inOrder(t,n){const r=this.changesInOrder.get(t),o=r?r.then(n,n):n(),i=o.catch(()=>{});return this.changesInOrder.set(t,i),i.then(()=>{this.changesInOrder.get(t)===i&&this.changesInOrder.delete(t)}),o}async reopenFlight(t){await this.missionStore.updateMissionMeta(this.continuations.get(t)?.into.id??t,{endReason:void 0,joinedVesselId:void 0,joinedVesselName:void 0}),this.flightListSubscribers.fire()}async addChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const i={id:n.id??(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`ch-${Date.now()}-${Math.random().toString(36).slice(2,8)}`),label:n.label,startMs:n.startMs,endMs:n.endMs},a=[...r.chapters??[],i];return await this.missionStore.updateMissionMeta(t,{chapters:a}),this.flightListSubscribers.fire(),ne({...r,chapters:a})}async updateChapter(t,n,r){const o=await this.missionStore.getMissionMeta(t);if(!o)return null;const i=(o.chapters??[]).map(a=>a.id===n?{...a,...r}:a);return await this.missionStore.updateMissionMeta(t,{chapters:i}),this.flightListSubscribers.fire(),ne({...o,chapters:i})}async removeChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const o=(r.chapters??[]).filter(i=>i.id!==n);return await this.missionStore.updateMissionMeta(t,{chapters:o}),this.flightListSubscribers.fire(),ne({...r,chapters:o})}async pruneFlightsKeepLatest(t){const n=await this.missionStore.pruneMissionsKeepLatest(t);for(const r of n)this.historyCache.delete(r);return n.length>0&&this.flightListSubscribers.fire(),n}onFlightListChange(t){return this.flightListSubscribers.add(t)}evictFullHistoryStore(t){t?this.historyCache.delete(t):this.historyCache.clear()}async getFullHistoryStore(t){const n=this.historyCache.get(t);if(n)return n;const r=(async()=>{const o=await this.missionStore.getMissionFixture(t);if(!o)throw new Error(`mission fixture not found: ${t}`);return zr.record(),_t(o.fixture)})();this.historyCache.set(t,r);try{return await r}catch{this.historyCache.delete(t);return}}}function ne(e){const t=Math.max(0,(e.lastFrameUt-e.firstFrameUt)*1e3);return{id:e.id,vesselName:e.vesselName,launchName:e.launchName,launchedAt:e.launchedAt,lastSampleAt:e.launchedAt+t,lastMissionTime:e.lastFrameUt-e.firstFrameUt,sampleCount:e.frameCount,starred:e.starred,chapters:e.chapters,outcome:void 0,endReason:e.endReason,evaKerbals:e.evaKerbals,joinedVesselId:e.joinedVesselId,joinedVesselName:e.joinedVesselName,tags:e.tags,firstFrameUt:e.firstFrameUt,lastFrameUt:e.lastFrameUt,firstValidUt:e.firstValidUt,lastValidUt:e.lastValidUt}}const Lr="bodies.texture.",Ur=/^[A-Za-z0-9_-]$/;function Or(e){let t="";for(const n of new TextEncoder().encode(e)){const r=String.fromCharCode(n);t+=Ur.test(r)?r:`%${n.toString(16).toUpperCase().padStart(2,"0")}`}return Lr+t}const $r=new ot({name:"Body maps received/sec",threshold:10,windowMs:1e3,unit:"maps"}),Qe=new Map;function Pr(e,t){const n=Qe.get(e);if(n?.png===t)return n.url;$r.record(),n&&URL.revokeObjectURL(n.url);const r=t,o=URL.createObjectURL(new Blob([r],{type:"image/png"}));return Qe.set(e,{png:t,url:o}),o}function Wo(e){const t=It(),n=e?Or(e):void 0,[r,o]=h.useState(void 0);if(h.useEffect(()=>{if(!(!t||!n))return t.subscribe(n,i=>{const a=Array.isArray(i)?i[0]:void 0;o({topic:n,url:a instanceof Uint8Array&&a.byteLength>0?Pr(n,a):null})})},[t,n]),!(!n||!r||r.topic!==n))return r.url}function pt(e){const t=new Set(e.parts.map(o=>Number(o.id))),n=e.parts.map(Dr),r=n.find(o=>o.parentFlightId==null)??n.find(o=>!t.has(o.parentFlightId));for(const o of n)o.parentFlightId!=null&&!t.has(o.parentFlightId)&&(o.parentFlightId=r&&r!==o?r.flightId:null);return{topologySeq:e.parts.length,rootFlightId:r?r.flightId:0,parts:n}}function je(e){return e?[e.x.magnitude,e.y.magnitude,e.z.magnitude]:void 0}function Dr(e){return{flightId:Number(e.id),persistentId:Number(e.id),parentFlightId:e.parentId!=null?Number(e.parentId):null,fuelLineTarget:e.fuelLineTargetId!=null?Number(e.fuelLineTargetId):null,name:e.name,title:e.title,manufacturer:"",category:e.category,categoryOrdinal:e.categoryOrdinal??null,inverseStage:e.inverseStage??null,crewCapacity:0,maxTemp:e.maxTemp?.magnitude??null,crashTolerance:0,dryMass:e.dryMass?.magnitude??null,orgPos:[O(e.position.x),O(e.position.y),O(e.position.z)],up:je(e.up),forward:je(e.forward),bounds:{size:{x:O(e.bounds.size.x),y:O(e.bounds.size.y),z:O(e.bounds.size.z)},center:e.bounds.center?{x:O(e.bounds.center.x),y:O(e.bounds.center.y),z:O(e.bounds.center.z)}:void 0},shape:e.shape??void 0,shapePoses:Vr(e.shapePoses),fairing:Br(e.fairing),modules:e.modules,isPowerRelated:e.isPowerRelated}}function Vr(e){if(!(!e||e.length===0))return e.map(({mesh:t,shown:n,transform:r})=>r&&r.length===12?{mesh:t,shown:n,transform:r.map(o=>o.magnitude)}:{mesh:t,shown:n})}function Br(e){if(!e)return;const t=je(e.axis)??[0,0,0],n=e.rings.map(O),r=[];for(let o=0;o+1<n.length;o+=2)r.push({h:n[o],r:n[o+1]});return{pivot:{x:O(e.pivot.x),y:O(e.pivot.y),z:O(e.pivot.z)},axis:{x:t[0],y:t[1],z:t[2]},rings:r}}function _r(e){return e.currentTemp==null?null:{temperature:Le(e.currentTemp.magnitude),maxTemperature:e.maxTemp==null?null:Le(e.maxTemp.magnitude),temperatureK:e.currentTemp.magnitude,maxTemperatureK:e.maxTemp?.magnitude??null}}function Kr(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),_r(n));return t}function Hr(e){const t={};for(const[n,r]of Object.entries(e.resources))t[n]={amount:r.amount?.magnitude??null,maxAmount:r.maxAmount?.magnitude??null,...r.flow!=null?{flow:r.flow.magnitude}:{},...r.nominalFlow!=null?{nominalFlow:r.nominalFlow.magnitude}:{},...r.unratedProcess===!0?{unratedProcess:!0}:{}};return t}function gt(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Hr(n));return t}function Gr(e){return{type:e.type,state:e.state,...e.tracking!=null?{tracking:e.tracking}:{},...e.flameout!=null?{flameout:e.flameout}:{}}}function Yr(e){if(e.moduleStates!=null)return{seq:e.moduleStates.length,modules:e.moduleStates.map(Gr)}}function Wr(e){const t=new Map;if(!e)return t;for(const n of e.parts){const r=Yr(n);r&&t.set(Number(n.id),r)}return t}function O(e){return e.magnitude}function mt(e){return Array.from(new TextEncoder().encode(e),t=>/[A-Za-z0-9_-]/.test(String.fromCharCode(t))?String.fromCharCode(t):`%${t.toString(16).toUpperCase().padStart(2,"0")}`).join("")}function qo(e,t){return`spaceCenter.craft.${e}.${mt(t)}.parts`}function Jo(e,t){const n=mt(t),r=Ce(`spaceCenter.craft.${e}.${n}.parts`),o=r.state==="observed"||r.state==="held"?r.value:void 0;return h.useMemo(()=>{if(!o)return;const i=zt("CraftFileParts",structuredClone(o));return{topology:pt(i),resourcesByFlightId:gt(i)}},[o])}const qr=[];function Jr(e){const t=[ge(e.dvRadial,0),ge(e.dvNormal,0),ge(e.dvPrograde,0)];return{id:e.id,UT:e.ut.magnitude,deltaV:t,frame:e.frame??null,deltaVMagnitude:e.dvTotal?.magnitude??Math.hypot(t[0],t[1],t[2]),deltaVRemaining:e.dvRemaining??null,ignitionUt:e.ignitionUt?.magnitude??null,cutoffUt:e.cutoffUt?.magnitude??null,orbitPatches:e.patches??[]}}function Xo(){const e=Ce("vessel.maneuver"),t=e.state==="observed"||e.state==="held"?e.value.nodes:void 0;return h.useMemo(()=>!Array.isArray(t)||t.length===0?qr:t.map(Jr),[t])}const Xr="parts.shape.";function Zr(e){return`${Xr}${e}`}function Qr(e){const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}function et(e){const t=Qr(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Uint16Array(t.byteLength>>1);for(let o=0;o<r.length;o++)r[o]=n.getUint16(o*2,!0);return r}function eo(e){const t=[];for(const n of e.meshes){const r=et(n.positions),o=et(n.indices),i=[n.min.x,n.min.y,n.min.z],a=[n.max.x,n.max.y,n.max.z],l=new Float32Array(r.length-r.length%3);for(let f=0;f<l.length;f++){const x=f%3;l[f]=i[x]+r[f]/65535*(a[x]-i[x])}const u=l.length/3;o.length%3!==0||o.some(f=>f>=u)||t.push({key:n.key,shown:n.shown,positions:l,indices:o,sourceTriangles:n.sourceTriangles})}return{name:e.name,variant:e.variant??null,meshes:t}}const tt=new Map;function to(e,t){const n=tt.get(e);if(n&&n.wire===t)return n.shape;const r=eo(t);return tt.set(e,{wire:t,shape:r}),r}function Zo(e){const t=Ce(Zr(e)),n=t.state==="observed"||t.state==="held"?t.value:void 0;return h.useMemo(()=>n?to(e,n):void 0,[e,n])}function Qo(e){const t=Me("vessel.parts"),n=t.state==="observed"||t.state==="held"?t.value:void 0,r=h.useMemo(()=>Kr(n),[n]),o=h.useMemo(()=>gt(n),[n]),i=h.useMemo(()=>Wr(n),[n]),a=[...e].sort((l,u)=>l-u).join(",");return h.useMemo(()=>{const l=a.length===0?[]:a.split(",").map(Number),u=new Map;for(const f of l)u.set(f,{thermal:r.get(f)??null,resources:o.get(f)??{},partState:i.get(f)});return u},[a,r,o,i])}const nt=Object.freeze({status:"none"}),no={t:[],readings:[]};function vt(e){return e==="recorded"||e==="last-before-blackout"?e:void 0}function ro(e){return e!==null&&typeof e=="object"&&"magnitude"in e}function oo(e,t){if(ro(e))return{value:e,...t};if(typeof e=="number")return{value:Lt(t.lo.unit,e),...t}}function so(e){const t=jn(e);if(t===void 0)return no;const n=new Map;for(const i of e.spans??[]){const a=vt(i.status);if(a!==void 0)for(let l=i.from;l<=i.to;l++)n.set(l,a)}let r;const o=e.t.map((i,a)=>{const l=he("ut",i),u=t.payloads[a],f=t.modelled.get(a);if(f!==void 0){const b={status:"available",modelled:u,atUt:l,beyondReceived:!0,basis:f.basis,band:f.band?oo(u,f.band):void 0};return r===void 0?{state:"pending",reckoning:b}:{state:"held",value:r.payload,asOfUt:r.at,grade:"held",reckoning:b}}r={payload:u,at:l};const x=n.get(a);return x!==void 0?{state:"held",value:u,asOfUt:l,grade:x,reckoning:nt}:{state:"observed",value:u,atUt:l,reckoning:nt}});return{t:e.t,readings:o,basis:e.basis,breaks:e.breaks,bridges:e.bridges,windowEndAt:e.windowEndAt,interpolation:e.interpolation,...e.spread?{spread:e.spread}:{}}}function es(e,t,n,r){const o=Fe(Qt(e),t,n,r);return h.useMemo(()=>so(o),[o])}function io(e,t,n,r){if(r===void 0)return null;if(t!==null&&t.status===r)return t.to=n,t;const o={from:n,to:n,status:r};return e.push(o),o}function ao(e,t,n,r,o){if(r===void 0)return null;if(t!==null&&t.basis===r&&t.bandKind===o?.kind)return t.to=n,o!==void 0&&(t.bandLo?.push(o.lo),t.bandHi?.push(o.hi)),t;const i=o!==void 0?{from:n,to:n,basis:r,bandLo:[o.lo],bandHi:[o.hi],bandKind:o.kind}:{from:n,to:n,basis:r};return e.push(i),i}function lo(e){const t=J(e);return typeof t=="number"?t:Number.NaN}function co(e){const[t,n]=dt(e?.lo,e?.hi);if(!(e===void 0||t===void 0||n===void 0))return{lo:t,hi:n,kind:e.kind}}function ts(e){const t=[],n=[];let r;const o={t:[],v:[],basis:e.basis,breaks:[],spans:t,reckoned:n,bridges:[],windowEndAt:e.windowEndAt,interpolation:e.interpolation},i=new Set(e.breaks??[]),a=new Map((e.bridges??[]).map(b=>[b.to,b])),l=new Map;let u=null,f=null,x=!1;for(let b=0;b<e.t.length;b++){i.has(b)&&(x=!0);const S=e.readings[b],N=S.reckoning.status==="available"?S.reckoning:void 0,E=lo(N?N.modelled:S.value);if(Number.isNaN(E))continue;const y=o.t.length,F=x&&y>0;F&&o.breaks.push(y),x=!1,l.set(b,y);const k=a.get(b);k!==void 0&&!F&&l.get(b-1)===y-1&&k.v.every(Number.isFinite)&&o.bridges.push({...k,to:y}),o.t.push(e.t[b]),o.v.push(E),e.spread&&(r??={lo:[],hi:[]},r.lo.push(e.spread.lo[b]),r.hi.push(e.spread.hi[b]));const I=N===void 0&&S.state==="held"?vt(S.grade):void 0;u=io(t,u,y,I),f=ao(n,f,y,N?.basis,co(N?.band))}return r&&(o.spread=r),o}function ns(){const e=st(),t=h.useCallback(r=>e?e.subscribeFrame(r):()=>{},[e]),n=h.useCallback(()=>e?.clock.getEpoch(),[e]);return h.useSyncExternalStore(t,n,n)}let Se=0;const rt=new WeakMap;function uo(e){const t=e.clock.getEpoch(),n=rt.get(e);return n?.epoch===t?n.key:(Se+=1,rt.set(e,{epoch:t,key:Se}),Se)}function rs(){const e=st(),t=h.useCallback(r=>e?e.subscribeFrame(r):()=>{},[e]),n=h.useCallback(()=>e?uo(e):void 0,[e]);return h.useSyncExternalStore(t,n,n)}function os(){const e=Me("vessel.parts"),t=e.state==="observed"||e.state==="held"?e.value:void 0;return h.useMemo(()=>t?pt(t):void 0,[t])}const ho=new Set(["vessel.flight","vessel.orbit","vessel.propulsion","vessel.resources"]);function fo(e){return ee(e.split(".")[0])}function ss(e,t=new Set(te())){const n=Ut(e.topic);if(t.has(e.topic)){const o=e.topic.split(".").slice(1).join("."),i=n??(o===""?void 0:ee(o)),a=i===void 0?e.label:`${i} › ${e.label}`,l=fo(e.topic);return{group:l,label:a,summary:`${l} › ${a}`,common:!1}}const r=n??ee(e.topic);return{group:r,label:e.label,summary:`${r} › ${e.label}`,common:ho.has(e.topic)}}export{Go as $,ss as A,Lr as B,Lo as C,zo as D,ln as E,_o as F,Wo as G,Jo as H,Oo as I,Yn as J,Zo as K,Qo as L,Yo as M,Bo as N,es as O,Xr as P,Fe as Q,at as R,ns as S,rs as T,ht as U,os as V,$o as W,Po as X,Ko as Y,Ir as Z,Ho as _,re as a,gt as b,tn as c,pt as d,dt as e,Or as f,Wr as g,mt as h,qo as i,eo as j,to as k,Ue as l,Vo as m,pe as n,ut as o,Do as p,ee as q,Kn as r,Gn as s,Zr as t,Xo as u,ts as v,J as w,lo as x,rn as y,Uo as z};
