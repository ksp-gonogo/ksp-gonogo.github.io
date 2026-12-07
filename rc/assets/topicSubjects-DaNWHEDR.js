import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{eF as fe,dB as mt,d5 as vt,eK as Fe,gd as te,c as bt,b5 as xt,fX as yt,g7 as St,gi as wt,gh as kt,h1 as jt,g3 as Ct,h5 as Mt,c4 as Ft,eE as q,eD as Tt,dY as he,dV as tt,cz as Nt,dz as At,dw as je,er as Et,e9 as ge,g0 as Rt,dD as It,h8 as zt}from"./context-BAOyFclh.js";import{r as h}from"./ext-react-C0MU9AHG.js";import{l as nt,D as le,s as Lt,L as Ut}from"./ksp-enum-names-49uEhKhe.js";import{m as Ot,u as $t}from"./wait-ends-Ds0WRgTR.js";import"./logger-2_QM1wvD.js";import"./use-command-BJv-vMcv.js";import{h as Pt,o as Ce}from"./use-transmissions-OmAmib46.js";import"./provider-patches-BlCUjgXA.js";import{s as Dt,c as Vt}from"./websocket-transport-GRmcpl4k.js";import{y as X,I as ye,az as Bt,b8 as _t,E as Kt,w as Te,$ as Ht,B as Gt}from"./Modal-B8eh-uij.js";import{G as Yt,M as Ne,N as qt}from"./Notice-DUhF2BUg.js";import{N as Ae,H as Se}from"./contributionsRead-DRcaCEjC.js";import"./processorPerfBudget-BwGzJL5t.js";import{l as Ee}from"./index-DqUIH49W.js";import{j as Wt,D as Jt}from"./highContrast-BefqJ2b1.js";import f from"./ext-styled-components-DAuodqsN.js";import{s as Xt}from"./types-DmqHi0GO.js";import{k as Re}from"./orbital-B7EcHNw0.js";import{e as Zt}from"./topic-fields-DYt51yKi.js";const re="replay",rt="flight",Qt="title",en=[.5,1,2,5,10,50],oe=e=>({startUt:0,endUt:0,samples:[],noTimeline:e});function tn(e,t){let n=Number.POSITIVE_INFINITY,r=Number.NEGATIVE_INFINITY,o,i;for(const u of e){const p=JSON.parse(u);if(typeof p!="object"||p===null)continue;const v=p;if(v.type!=="stream-data"&&v.type!=="event")continue;const g=Number(v.meta?.validAt);if(Number.isFinite(g)){if(v.carried!==!0&&(n=Math.min(n,g),r=Math.max(r,g)),v.topic==="vessel.flight"&&v.carried!==!0&&i===void 0){const x=v.payload?.altitudeAsl;i=typeof x=="number"&&Number.isFinite(x)?x:void 0}if(v.topic==="vessel.identity"){const x=Number(v.payload?.launchUt);Number.isFinite(x)&&x>0&&(o=x)}}}if(!(r>n))return oe("Nothing recorded");const a=o===void 0||o>n?n:o,c=t&&i!==void 0&&i<=nn?rn(t,a):[];return{startUt:n,endUt:r,samples:[],frames:e,rates:en,...o===void 0||o>n?{}:{launchUt:o},...c.length>0?{runs:c}:{}}}const nn=2e3;function rn(e,t){return e.runs.map(n=>({weight:n.weight,landed:n.landed,samples:n.track.map(r=>({topic:"vessel.flight",validAt:t+r.t,payload:{latitude:r.latitude,longitude:r.longitude,altitudeAsl:r.altitude}}))}))}function on(){return fe("missionHistory")}Ot(re,{start:({inputs:e,publish:t})=>{const n=e[rt],r=on();let o=!1;return n?r?(Promise.all([r.exportFlight(n),r.getFlightPrediction(n).catch(()=>null)]).then(([i,a])=>{o||t(i.frames.length===0?oe("Recording not found"):tn(i.frames,a))}).catch(()=>{o||t(oe("Recording not found"))}),()=>{o=!0}):(t(oe("No recordings on this screen")),()=>{}):(t(oe("No recording chosen")),()=>{})}});const ot={recording:!1,vesselName:null,frameCount:0,saveFailure:null};let W=ot;const se=new Set;function Ie(){return W}function To(e){W={...e,saveFailure:W.saveFailure};for(const t of se)t()}function No(e){if(W.saveFailure!==e){W={...W,saveFailure:e};for(const t of se)t()}}function sn(e){return se.add(e),()=>{se.delete(e)}}function Ao(){W=ot,se.clear()}function me(){return fe("missionHistory")}function Z(e){if(!Number.isFinite(e)||e<0)return"00:00";const t=Math.floor(e/1e3),n=Math.floor(t/3600),r=Math.floor(t%3600/60),o=t%60;return n>0?`${n}:${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`:`${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function ce(e){const t=e.trim();if(t==="")return null;if(!t.includes(":")){const a=Number(t);return Number.isFinite(a)&&a>=0?a*1e3:null}const n=t.split(":").map(a=>a.trim());if(n.some(a=>a===""||!/^\d+(\.\d+)?$/.test(a)))return null;const r=n.map(Number),i=r.length===2?r[0]*60+r[1]:r.length===3?r[0]*3600+r[1]*60+r[2]:null;return i===null?null:i*1e3}function an({flight:e,onChange:t}){const n=e.chapters??[],r=Math.max(0,e.lastSampleAt-e.launchedAt),[o,i]=h.useState(""),[a,c]=h.useState(""),[u,p]=h.useState(""),[v,g]=h.useState(null),[x,M]=h.useState(null),[S,F]=h.useState(""),[U,k]=h.useState(""),[z,D]=h.useState(""),[j,T]=h.useState(null);function V(m){M(m.id),F(m.label),k(Z(m.startMs)),D(Z(m.endMs)),T(null)}function N(){M(null),T(null)}async function R(){const m=me();if(!m)return;const w=ce(a),E=ce(u);if(o.trim()===""){g("Label required");return}if(w===null||E===null){g("Start and end must be mm:ss");return}if(E<=w){g("End must be after start");return}g(null),await m.addChapter(e.id,{label:o.trim(),startMs:w,endMs:E}),i(""),c(""),p(""),t()}async function Y(m){const w=me();if(!w)return;const E=ce(U),J=ce(z);if(S.trim()===""){T("Label required");return}if(E===null||J===null){T("Start and end must be mm:ss");return}if(J<=E){T("End must be after start");return}T(null),await w.updateChapter(e.id,m,{label:S.trim(),startMs:E,endMs:J}),M(null),t()}async function $(m){const w=me();w&&(await w.removeChapter(e.id,m),x===m&&N(),t())}return s.jsxs(ln,{children:[s.jsx(cn,{children:"Chapters"}),n.length===0?s.jsx(dn,{children:"No chapters yet. Add markers to slice the flight."}):s.jsx(un,{children:n.slice().sort((m,w)=>m.startMs-w.startMs).map(m=>{const w=x===m.id;return s.jsx(hn,{children:w?s.jsxs(s.Fragment,{children:[s.jsx(X,{type:"text",value:S,onChange:E=>F(E.target.value),"aria-label":"Chapter label"}),s.jsx(X,{type:"text",value:U,onChange:E=>k(E.target.value),"aria-label":"Chapter start (mm:ss)",placeholder:"mm:ss"}),s.jsx(X,{type:"text",value:z,onChange:E=>D(E.target.value),"aria-label":"Chapter end (mm:ss)",placeholder:"mm:ss"}),s.jsxs(ze,{children:[s.jsx(vn,{type:"button",onClick:()=>void Y(m.id),children:"Save"}),s.jsx(bn,{type:"button",onClick:N,children:"Cancel"})]})]}):s.jsxs(s.Fragment,{children:[s.jsx(fn,{title:m.label,children:m.label}),s.jsxs(pn,{children:[Z(m.startMs)," – ",Z(m.endMs)]}),s.jsxs(gn,{children:["(",Z(m.endMs-m.startMs),")"]}),s.jsxs(ze,{children:[s.jsx(mn,{type:"button",onClick:()=>V(m),children:"edit"}),s.jsx(ye,{type:"button",onClick:()=>void $(m.id),"aria-label":`Remove chapter ${m.label}`,children:"×"})]})]})},m.id)})}),j&&s.jsx(Le,{children:j}),s.jsxs(xn,{children:[s.jsx(X,{type:"text",placeholder:"Chapter name",value:o,onChange:m=>i(m.target.value),"aria-label":"New chapter label"}),s.jsx(X,{type:"text",placeholder:"0:00",value:a,onChange:m=>c(m.target.value),"aria-label":"New chapter start (mm:ss)"}),s.jsx(X,{type:"text",placeholder:Z(r),value:u,onChange:m=>p(m.target.value),"aria-label":"New chapter end (mm:ss)"}),s.jsx(yn,{type:"button",onClick:()=>void R(),children:"+ add"})]}),v&&s.jsx(Le,{children:v})]})}const ln=f.div`
  padding: var(--inset-chapters-band);
  background: var(--color-surface-app);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,cn=f.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  margin-bottom: var(--gap-heading-hint);
`,dn=f.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  margin-bottom: var(--gap-related-comfortable);
`,un=f.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  margin-bottom: var(--gap-related-comfortable);
`,hn=f(Bt).attrs({cols:"minmax(120px, 1fr) auto auto auto",gap:"related-comfortable"})`
  font-size: var(--font-size-compact);
`,fn=f.span`
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,pn=f.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-muted);
  white-space: nowrap;
`,gn=f.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-faint);
  font-size: var(--font-size-compact);
  white-space: nowrap;
`,ze=f.span`
  display: inline-flex;
  gap: var(--gap-related);
  align-items: center;
  justify-self: end;
`,mn=f.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,vn=f.button`
  background: var(--color-go-status);
  border: var(--border-width-hairline) solid var(--color-go-status);
  color: var(--color-go-on-status);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
`,bn=f.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,xn=f.div`
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 80px 80px auto;
  gap: var(--gap-related);
  align-items: center;
  margin-top: var(--gap-actions);
`,yn=f.button`
  background: none;
  border: var(--border-width-hairline) dashed var(--color-text-faint);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  white-space: nowrap;
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,Le=f.div`
  margin-top: var(--gap-sub-readout);
  font-size: var(--font-size-compact);
  color: var(--color-tag-red-fg);
`,st=new WeakMap;function Sn(e,t){st.set(e,t)}function wn(e){return st.get(e)}const we={t:[],v:[]};function kn(e){switch(e){case Fe.LastBeforeBlackout:return"last-before-blackout";case Fe.Recorded:return"recorded";default:return null}}function jn(e){const t=[];let n=null;for(let r=0;r<e.length;r++){const o=kn(e[r].meta.staleness);if(o===null){n=null;continue}if(n!==null&&n.status===o){n.to=r;continue}n={from:r,to:r,status:o},t.push(n)}return t}const Ue=new WeakMap;function Cn(e){const t=Ue.get(e);if(t)return t;const n={t:e.t,v:e.v.map(r=>{const o=ie(r);return typeof o=="number"?o:Number.NaN}),basis:e.basis};return Ue.set(e,n),n}function Mn(e,t){return e.length===t.length&&e.every((n,r)=>n.to===t[r].to&&n.v===t[r].v)}function Fn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.status===t[r].status)}function Oe(e,t){return e===void 0||t===void 0?e===t:e.length===t.length&&e.every((n,r)=>Object.is(n,t[r]))}function Tn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.basis===t[r].basis&&n.bandKind===t[r].bandKind&&Oe(n.bandLo,t[r].bandLo)&&Oe(n.bandHi,t[r].bandHi))}function Nn(e,t){return e===void 0||t===void 0?e===t:e.lo.length===t.lo.length&&e.lo.every((n,r)=>Object.is(n,t.lo[r]))&&e.hi.every((n,r)=>Object.is(n,t.hi[r]))}function it(e,t){return[e?.toWire(),t?.toWire()]}function An(e,t,n,r,o){const i=new Map((t.sampleRange(n,r,o)??[]).map(u=>[u.validAt,JSON.stringify(u.payload)])),a=[];let c;for(const u of e){const p=i.get(u.validAt)??JSON.stringify(u.payload);p!==c&&(c=p,a.push(u))}return a}function En(e,t,n){const r=e[e.length-1];if(!r||r.validAt<t)return[];const o=Math.min(t,r.validAt-n);let i=0;for(;i+1<e.length&&e[i+1].validAt<=o;)i++;return e.slice(i)}function ie(e){return e!==null&&typeof e=="object"&&"magnitude"in e?e.magnitude:e}function Eo(e,t){return at(e,t,void 0)}function at(e,t,n,{leadIn:r=!1}={}){const o=h.useRef(we),i=h.useRef(void 0),a=e,{client:c,store:u}=mt(a),p=h.useCallback(g=>{if(!c||!u)return()=>{};const x=vt(c,u,a),M=u.holdWindow(a,t),S=u.subscribeFrame(g);return()=>{S(),M(),x()}},[c,u,a,t]),v=h.useCallback(()=>{if(!u)return we;const g=u.currentFrame(),x=n??g.viewUt,M=`${a}\0${r}\0${t}\0${x}\0${u.clock.getEpoch()}\0${u.sampleStatus(a,g)}\0${u.dataRevision()}`;if(i.current===M)return o.current;const S=Rn(u,a,t,x,o.current,r);return i.current=M,o.current=S,S},[u,a,t,n,r]);return h.useSyncExternalStore(p,v)}function Rn(e,t,n,r,o,i){const a=r-n,c=e.tagsOf(t),u=i&&c.kind!=="event",p=u?a-n:a,v=e.isProcessorTopic(t)?e.sampleProcessorRange(t,p,r):e.sampleRange(t,p,r),g=u?En(v??[],a,n):v,x=e.sampleReckonedTail(t,a,r),M=c.kind==="event"?"none":c.kind==="discrete"?"step":"linear",S=c.kind==="event"?An(g??[],e,c.topic,a,r):g??[];if(S.length===0&&x.length===0)return we;const F=S.map(b=>b.validAt),U=c.kind==="event"?void 0:Dt(e,t,a,r),k=S.map(b=>ie(b.payload)),z=S.map(b=>b.payload),D=new Map,j=[],T=[];for(let b=0;b<S.length;b++){if(b===0)continue;if(M==="none")break;if(S[b].meta.gapSinceUt!=null){j.push(b);continue}if(Object.is(k[b],k[b-1]))continue;const A=e.gapModel(t,S[b-1],S[b]);if(A?.carried===!1){j.push(b);continue}A?.carried&&T.push({to:b,...Cn(A)})}const V=jn(S),N=[];for(const b of x){const A=F.length;F.push(b.atUt),k.push(ie(b.value)),z.push(b.value);const{bandLo:P,bandHi:G}=b,[L,B]=it(P,G),_=L!==void 0&&B!==void 0?b.bandKind:void 0;D.set(A,{basis:b.basis,band:P!==void 0&&G!==void 0&&_!==void 0?{lo:P,hi:G,kind:_}:void 0});const d=N[N.length-1],l=d!==void 0&&d.basis===b.basis&&d.to===A-1&&d.bandKind===_;if(d!==void 0&&l){d.to=A,L!==void 0&&B!==void 0&&_!==void 0&&(d.bandLo?.push(L),d.bandHi?.push(B));continue}if(L!==void 0&&B!==void 0&&_!==void 0){N.push({from:A,to:A,basis:b.basis,bandLo:[L],bandHi:[B],bandKind:_});continue}N.push({from:A,to:A,basis:b.basis})}let R;if(U){const b=[],A=[];for(let P=0;P<F.length;P++){const G=P<S.length?U.get(F[P]):void 0,L=k[P],B=P<S.length&&typeof L=="number";b.push(B?Math.min(G?.lo??L,L):Number.NaN),A.push(B?Math.max(G?.hi??L,L):Number.NaN)}R={lo:b,hi:A}}const Y=S.length>0?F[S.length-1]:-1,$=N.length===0&&S.length>0&&M!=="none"&&e.sampleStatus(t,e.currentFrame())==="live"&&Math.floor(r)>Y,m=N.length>0?r:$?Math.floor(r):void 0,w=o,E=w.breaks??[];if(w.t.length===F.length&&w.t.every((b,A)=>b===F[A])&&w.v.every((b,A)=>Object.is(b,k[A]))&&E.length===j.length&&E.every((b,A)=>b===j[A])&&Mn(w.bridges??[],T)&&Fn(w.spans??[],V)&&Tn(w.reckoned??[],N)&&Nn(w.spread,R)&&w.windowEndAt===m&&(w.interpolation??"linear")===M)return w;const ae={t:F,v:k,basis:"ut-seconds",breaks:j,bridges:T,spans:V,reckoned:N,...R?{spread:R}:{},interpolation:M,windowEndAt:m};return Sn(ae,{payloads:z,modelled:D}),ae}const In=Object.freeze({ag:"AG",asl:"ASL",eva:"EVA",lan:"LAN",lat:"latitude",lon:"longitude",met:"MET",sas:"SAS",soi:"SOI",twr:"TWR",ut:"UT"});function ee(e){const t=e.split(".").flatMap(i=>i.split(/(?=[A-Z])/)).map(i=>i.toLowerCase()).filter(i=>i.length>0).map(i=>In[i]??i);if(t.length===0)return e;const[n,...r]=t;return[n===n.toUpperCase()?n:n[0].toUpperCase()+n.slice(1),...r].join(" ")}function zn(e,t){const n=t.split("."),r=[];let o=[],i=!1;for(let a=0;a<n.length;a++){const c=Ct(e,n.slice(0,a+1).join("."));if(c===void 0){o.push(n[a]);continue}o.length>0&&r.push(ee(o.join("."))),o=[],r.push(c),i=!0}return i?(o.length>0&&r.push(ee(o.join("."))),r.join(" › ")):ee(t)}function Ln(e,t,n){return n.has(e)?!0:jt(`${e}.${t}`)?.rawTopic===e}const Un=Object.freeze({"vessel.target":"Target"});function On(e,t){const n=zn(e,t),r=Un[e];if(r===void 0)return n;const o=n.split(" ")[0],i=o===o.toUpperCase()?n:n[0].toLowerCase()+n.slice(1);return`${r} ${i}`}function $n(e,t){return{key:`${e}.${t.path}`,label:On(e,t.path),group:e,unit:t.unit,kind:t.kind,topic:e,fieldPath:t.path,...t.enumEncoding===void 0?{}:{enumEncoding:t.enumEncoding}}}function Pn(e,t){const n=new Set(t),r=[...new Set([...St(),...e,...t])].filter(c=>!wt(c)).sort(),o=[],i=[],a=[];for(const c of r){if(kt(c)){a.push(c);continue}const u=Zt(c).filter(p=>Ln(c,p.path,n));if(u.length===0){i.push(c);continue}for(const p of u)o.push($n(c,p))}return{keys:o,undescribed:i,collections:a}}function pe(){return[...bt.map(e=>e.topic),...xt().map(e=>e.topic)]}let ve;function Me(e,t){const n=`${e.join(",")}|${t.join(",")}|${yt()}`;if(ve?.key===n)return ve.built;const r=Pn(e,t);return ve={key:n,built:r},r}function lt(e=te(),t=pe()){return Me(e,t).keys}function Dn(e){const t=e.kind;return t!==void 0?t==="quantity":e.unit!==void 0&&!Vn.has(e.unit)}const Vn=new Set(["bool","enum","flag","id","raw","text"]);function Bn(e){return e.kind==="enum"?e.enumEncoding!==void 0:e.kind==="quantity"||e.kind==="text"||e.kind==="flag"}function Ro(e,t){const n=e?.enumEncoding;return n?.by!=="ordinal"||typeof t!="number"?t:n.names[t]??t}function Io(e=te(),t=pe()){return Me(e,t).undescribed}function zo(e=te(),t=pe()){return Me(e,t).collections}function $e(){return pe().join(",")}function ct(){const e=h.useSyncExternalStore(Mt,te,te),t=h.useSyncExternalStore(Ft,$e,$e);return h.useMemo(()=>lt(e,t.split(",")),[e,t])}function _n(){const e=ct();return h.useMemo(()=>e.filter(Dn),[e])}function Lo(){const e=ct();return h.useMemo(()=>e.filter(Bn),[e])}const Pe=["var(--color-accent-fg)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-tag-purple-fg)","var(--color-nogo-mark)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-accent-fg)"];function De(){return fe("missionHistory")}function Kn({missionId:e,fromUt:t,toUt:n}){const r=_n(),[o,i]=h.useState(new Set),[a,c]=h.useState([]),[u,p]=h.useState(!1),[v,g]=h.useState(null);h.useEffect(()=>()=>{De()?.evictFullHistoryStore(e)},[e]);const x=h.useMemo(()=>r.map(j=>({key:j.key,label:j.label??j.key,unit:j.unit,group:Gn(j.key)})),[r]);h.useEffect(()=>{const j=De();if(!j||o.size===0){c([]),g(null);return}let T=!1;p(!0),g(null);const V=[...o];return Promise.all(V.map(N=>j.queryRange(N,t,n,e))).then(N=>{if(T)return;const R=new Map(r.map($=>[$.key,$])),Y=V.map(($,m)=>{const w=Hn(N[m],t),E=R.get($);return{id:$,label:E?.label??$,axis:"primary",color:Pe[m%Pe.length],type:"line",data:w}});c(Y)}).catch(N=>{T||g(N instanceof Error?N.message:String(N))}).finally(()=>{T||p(!1)}),()=>{T=!0}},[o,e,t,n,r]);const M=Math.max(0,(n-t)*1e3),S=M>0?[0,M]:[0,6e4],F=a.some(j=>j.data.x.length>0),U=[...o].map(j=>r.find(T=>T.key===j)),k=[...new Set(U.map((j,T)=>j?.label??[...o][T]))],z=[...new Set(U.map(j=>j?.unit))],D=Wt(k.length>0&&k.length<=2?k.join(" / "):void 0,z.length===1?z[0]:void 0);return s.jsxs(Yn,{children:[s.jsxs(qn,{children:[s.jsx(Wn,{children:"Series"}),s.jsx(Jt,{keys:x,value:o,onChange:i,placeholder:"Add a data key...",emptyHint:x.length===0?"No numeric keys in the current schema":"No matches"})]}),v&&s.jsxs(Zn,{role:"alert",children:["Failed to load samples: ",v]}),o.size===0?s.jsx(Ve,{children:"Pick one or more numeric telemetry keys above to plot them."}):s.jsxs(Jn,{children:[u&&s.jsx(Xn,{children:"Loading..."}),!u&&!F&&s.jsx(Ve,{children:"No recorded samples for the selected keys."}),F&&s.jsx(Yt,{chrome:"bare",series:a,xDomain:S,xAxisLabel:"Mission time",yAxisLabel:D,height:260})]})]})}function Hn(e,t){const n=[],r=[];for(let o=0;o<e.t.length;o++){const i=ie(e.v[o]);typeof i!="number"||!Number.isFinite(i)||(n.push((e.t[o]-t)*1e3),r.push(i))}return{x:n,y:r}}function Gn(e){switch(e.split(".")[0]){case"v":return"Vessel";case"o":return"Orbit";case"t":return"Time";case"r":return"Resources";case"dv":return"ΔV";case"n":return"Navigation";case"f":return"Flight controls";case"tar":return"Target";case"dock":return"Docking";case"comm":return"CommNet";case"therm":return"Thermal";case"land":return"Landing";case"b":return"Bodies";case"s":return"Sensors";case"a":return"API / meta";default:return"Other"}}const Yn=f.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  padding: var(--inset-surface);
  background: var(--color-surface-panel);
  border-top: var(--border-width-hairline) solid var(--color-surface-raised);
`,qn=f.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
`,Wn=f.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.12em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,Jn=f.div`
  position: relative;
  min-height: 260px;
`,Ve=f.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  padding: var(--inset-chart-empty);
  text-align: center;
`,Xn=f.div`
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
`,Zn=f.div`
  font-size: var(--font-size-compact);
  color: var(--color-nogo-text);
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  padding: var(--inset-surface);
  border-radius: var(--radius-regular);
`;function Qn(e,t,n=[]){return t.filter(r=>dt(e,r.validAt)?r.recordedAt===void 0?!0:(er(n,r.validAt,r.recordedAt)??e)===e:!1)}function dt(e,t){const{firstValidUt:n,lastValidUt:r}=e;return n===void 0||r===void 0?!1:t>=n&&t<=r}function er(e,t,n){let r;for(const o of e)!dt(o,t)||o.launchedAt>n||(r===void 0||o.launchedAt>r.launchedAt)&&(r=o);return r}function Be(e,t){t.firstValidUt!==void 0&&(e.firstValidUt=Math.min(e.firstValidUt??t.firstValidUt,t.firstValidUt)),t.lastValidUt!==void 0&&(e.lastValidUt=Math.max(e.lastValidUt??t.lastValidUt,t.lastValidUt))}function tr(e,t){const n=[],r=new Map;for(const o of e){const i=o.lastSampleAt-o.launchedAt,a=o.endReason===void 0&&o.outcome===void 0&&t.has(o.vesselName),c=a?r.get(o.vesselName):void 0;if(c){c.ids.push(o.id),c.launchedAt=Math.min(c.launchedAt,o.launchedAt),c.durationMs+=i,c.sampleCount+=o.sampleCount,Be(c,o);continue}const u={flight:o,ids:[o.id],stillFlying:a,launchedAt:o.launchedAt,durationMs:i,sampleCount:o.sampleCount};Be(u,o),n.push(u),a&&r.set(o.vesselName,u)}return n}function nr(e){return new Date(e).toLocaleString()}function rr(e,t){return Se(he("s",(t-e)/1e3))}const or={[q.Recovered]:"Recovered",[q.Crashed]:"Crashed",[q.Reverted]:"Reverted",[q.Destroyed]:"Destroyed",[q.Terminated]:"Terminated",[q.Docked]:"Docked"};function sr(e,t){if(e===void 0)return"Not known";const n=or[e]??"Not known";return e===q.Docked&&t?`${n} with ${t}`:n}function ir(e){const t=[e.fundsEarned===null?null:`+${Se(he("funds",e.fundsEarned),{decimals:0})}`,e.scienceEarned===null?null:`+${Se(he("science",e.scienceEarned),{decimals:1})}`].filter(n=>n!==null);return[`Recovered ${e.recoveryLocation}`,e.recoveryFactor,t.length>0?t.join(" · "):"no funds or science awarded"].filter(n=>n!=="").join(" · ")}function K(){return fe("missionHistory")}function _e(e){const t=(e.vesselName||"flight").replace(/[^a-z0-9._-]+/gi,"_").toLowerCase(),n=new Date(e.launchedAt).toISOString().replace(/[:.]/g,"-").replace(/Z$/,"");return`${t}-${n}.fixture.json`}function Ke(e,t){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),r=URL.createObjectURL(n),o=document.createElement("a");o.href=r,o.download=t,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(r)}function Uo({screen:e="main",missionHistoryEnabled:t=!0,recordAllTopics:n=!1}={}){const r=e==="main",o=Pt(),[i,a]=h.useState([]),[c,u]=h.useState([]),[p,v]=h.useState(null),[g,x]=h.useState(!1),[M,S]=h.useState(!1),[F,U]=h.useState(null),[k,z]=h.useState(()=>new Set),[D,j]=h.useState(()=>nt()),T=Ce("trackingStation.catalog"),V=h.useMemo(()=>{const d=T.state==="observed"||T.state==="held"?T.value:void 0;return new Set((d?.entries??[]).filter(l=>l.contact!==Tt.Gone).map(l=>l.name))},[T]),N=h.useMemo(()=>tr(i,V),[i,V]),R=h.useCallback(async()=>{const d=K();if(!d)return;let l;try{l=await d.listFlights()}catch(y){console.warn("FlightsManager: failed to load flights",y);return}if(a(l.sort((y,I)=>I.launchedAt-y.launchedAt)),typeof d.listContractFinishes=="function"){try{u(await d.listContractFinishes())}catch(y){console.warn("FlightsManager: failed to load contract finishes",y)}z(y=>{const I=new Set;for(const C of l)y.has(C.id)&&I.add(C.id);return I.size===y.size?y:I})}},[]);h.useEffect(()=>{R()},[R]),h.useEffect(()=>{const d=K();if(typeof d?.onFlightListChange=="function")return d.onFlightListChange(()=>{R()})},[R]);const Y=async d=>{const l=K();if(l){for(const y of d)await l.deleteFlight(y);v(null),await R()}},$=async d=>{const l=K();if(!l)return;const y=await l.exportFlight(d.id);Ke(y,_e(d))},m=_t[$t().find(d=>d.id===re)?.tone??"info"],w=d=>{o.setInput(re,rt,d.id),o.setInput(re,Qt,d.vesselName||""),o.enter(re)},E=async()=>{const d=K();d&&(await d.clearAllFlights(),x(!1),await R())},J=d=>{z(l=>{const y=new Set(l),I=d.every(C=>y.has(C));for(const C of d)I?y.delete(C):y.add(C);return y})},ae=()=>{z(d=>d.size===i.length?new Set:new Set(i.map(l=>l.id)))},b=async()=>{const d=K();if(!d)return;const l=Array.from(k);for(const y of l)await d.deleteFlight(y);S(!1),await R()},A=async d=>{const l=K();l&&(await l.setFlightStarred(d.id,!d.starred),await R())},P=async d=>{const l=K(),y=d?le:0;Lt(y),j(y),d&&l&&(await l.pruneFlightsKeepLatest({keepCount:y}),await R())},G=async()=>{const d=K();if(!d)return;const l=Array.from(k),y=new Map(i.map(I=>[I.id,I]));for(const I of l){const C=y.get(I);if(!C)continue;const gt=await d.exportFlight(I);Ke(gt,_e(C))}},L=i.length>0&&k.size===i.length,B=k.size>0&&k.size<i.length,_=(()=>{const d=[...i].sort((I,C)=>C.launchedAt-I.launchedAt);let l=0,y=0;for(const I of d)I.starred||(l+=1,l>le&&(y+=1));return y})();return s.jsxs(lr,{children:[r&&s.jsx(ar,{missionHistoryEnabled:t,recordAllTopics:n}),i.length===0?s.jsx(Kt,{children:"No flight history recorded yet"}):s.jsxs(s.Fragment,{children:[s.jsxs(pr,{children:[s.jsx("thead",{children:s.jsxs("tr",{children:[s.jsx(Sr,{children:s.jsx(xe,{ref:d=>{d&&(d.indeterminate=B)},checked:L,onChange:ae,"aria-label":L?"Clear selection":"Select all flights"})}),s.jsxs(wr,{children:[s.jsx(Te,{size:12,fill:"currentColor","aria-hidden":"true"}),s.jsx(He,{children:"Kept (exempt from auto-delete)"})]}),s.jsx(Q,{children:"Vessel"}),s.jsx(Q,{children:"Launched"}),s.jsx(Q,{title:"Game time, not time at the desk",children:"Duration"}),s.jsx(Q,{children:"Samples"}),s.jsx(Q,{children:"Ended"}),s.jsx(Q,{children:s.jsx(He,{children:"Actions"})})]})}),s.jsx("tbody",{children:N.map(d=>{const l=d.flight,y=F===l.id,I=d.ids.every(C=>k.has(C));return s.jsxs(h.Fragment,{children:[s.jsxs(qe,{$current:!1,children:[s.jsx(H,{children:s.jsx(xe,{checked:I,onChange:()=>J(d.ids),"aria-label":`Select flight ${l.vesselName||l.id}`})}),s.jsx(H,{children:s.jsx(ye,{type:"button",pressed:!!l.starred,onClick:()=>void A(l),"aria-label":l.starred?`Unstar ${l.vesselName||"flight"}`:`Star ${l.vesselName||"flight"} (keep from auto-delete)`,title:l.starred?"Kept from auto-delete":"Keep from auto-delete",children:s.jsx(Te,{size:"var(--icon-size-control)",fill:l.starred?"currentColor":"none"})})}),s.jsxs(H,{children:[l.vesselName||Ae,l.tags?.map(C=>s.jsx(Ht,{label:C.label,name:!0},C.id)),l.launchName&&s.jsxs(vr,{children:["launched as ",l.launchName]}),l.evaKerbals&&l.evaKerbals.length>0&&s.jsxs(gr,{children:["EVA: ",l.evaKerbals.join(", ")]}),Qn(d,c,N).map(C=>s.jsxs(mr,{children:[s.jsx(Gt,{size:"sm",tone:C.outcome==="Completed"?"go":"nogo",children:C.outcome==="Completed"?"completed":"failed"}),s.jsx("span",{children:C.title??Ae}),s.jsx(We,{children:s.jsx(Ne,{value:C.validAt,context:{frame:"scet"}})}),s.jsx(We,{children:s.jsx(Ne,{value:C.deliveredAt,context:{frame:"received"}})})]},`${C.id}:${C.outcome}`)),l.outcome?.kind==="recovered"&&s.jsx(Je,{$tone:"go",title:ir(l.outcome),children:"recovered"}),l.outcome?.kind==="crashed"&&s.jsx(Je,{$tone:"nogo",title:`Crashed at ${l.outcome.body} (${l.outcome.situation}) · ${l.outcome.partsLostCount} part(s) lost${l.outcome.kerbalsKilled.length>0?` · KIA: ${l.outcome.kerbalsKilled.join(", ")}`:""}`,children:"crashed"})]}),s.jsx(H,{children:nr(d.launchedAt)}),s.jsx(H,{children:rr(0,d.durationMs)}),s.jsx(H,{children:d.sampleCount.toLocaleString()}),s.jsx(H,{children:d.stillFlying?"Still flying":sr(l.endReason,l.joinedVesselName)}),s.jsx(H,{children:s.jsxs(cr,{children:[s.jsx(dr,{type:"button",$open:y,onClick:()=>U(y?null:l.id),"aria-label":y?"Close graph":"Graph this flight","aria-expanded":y,children:y?"− graph":"＋ graph"}),s.jsx(ur,{type:"button",$colour:m,onClick:()=>w(l),"aria-label":`Replay ${l.vesselName||"flight"}`,title:"Replay this mission in the dashboard",children:"▶ replay"}),s.jsx(Ge,{type:"button",onClick:()=>void $(l),"aria-label":`Download fixture for ${l.vesselName||"flight"}`,title:"Download as replay fixture (.json)",children:"↓ fixture"}),p===l.id?s.jsxs(be,{children:[s.jsx(de,{onClick:()=>void Y(d.ids),children:"Delete"}),s.jsx(ue,{onClick:()=>v(null),children:"Cancel"})]}):s.jsx(ye,{onClick:()=>v(l.id),children:"×"})]})})]}),y&&s.jsx(qe,{$current:!1,children:s.jsxs(H,{colSpan:8,style:{padding:0},children:[s.jsx(an,{flight:l,onChange:()=>void R()}),s.jsx(Kn,{missionId:l.id,fromUt:l.firstValidUt??l.firstFrameUt??0,toUt:l.lastValidUt??l.lastFrameUt??0})]})})]},l.id)})})]}),s.jsxs(br,{children:[s.jsx(xr,{children:k.size>0&&(M?s.jsxs(be,{children:[s.jsxs("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:["Delete ",k.size," selected flight",k.size===1?"":"s","?"]}),s.jsx(de,{onClick:()=>void b(),children:"Delete"}),s.jsx(ue,{onClick:()=>S(!1),children:"Cancel"})]}):s.jsxs(s.Fragment,{children:[s.jsxs(yr,{children:[k.size," selected"]}),s.jsx(Ge,{type:"button",onClick:()=>void G(),title:"Download fixtures for the selected flights",children:"↓ download"}),s.jsx(de,{onClick:()=>S(!0),children:"Delete"}),s.jsx(ue,{onClick:()=>z(new Set),children:"Clear"})]}))}),s.jsxs(kr,{children:[s.jsxs(jr,{title:`Keep the ${le} most recently launched flights and silently delete the rest. Starred flights are exempt and don't count toward the cap. Runs at app startup and immediately when toggled on.`,children:[s.jsx(xe,{checked:D>0,onChange:d=>void P(d.target.checked)}),s.jsxs("span",{children:["Keep latest ",le,D===0&&_>0&&s.jsxs(Cr,{children:[" ","(",_," would be deleted)"]})]})]}),g?s.jsxs(be,{children:[s.jsx("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:"Delete all flight history?"}),s.jsx(de,{onClick:()=>void E(),children:"Clear all"}),s.jsx(ue,{onClick:()=>x(!1),children:"Cancel"})]}):s.jsx(Mr,{onClick:()=>x(!0),children:"Clear all"})]})]})]})]})}function ar({missionHistoryEnabled:e,recordAllTopics:t}){const n=h.useSyncExternalStore(sn,Ie,Ie);return s.jsxs(hr,{children:[n.saveFailure&&s.jsxs(qt,{tone:"nogo",title:"Flight not saved",children:[n.saveFailure.vesselName,": ",n.saveFailure.cause]}),e?n.recording?s.jsxs(fr,{children:["● recording ",n.vesselName??"flight"," (",n.frameCount.toLocaleString()," frames)",t?" · all topics":""]}):s.jsx(Ye,{children:"Auto-record armed: capture starts the moment a flight begins."}):s.jsx(Ye,{children:"Mission history is off, enable it in Settings to auto-record."})]})}const He=f.span`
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
`,lr=f.div`
  display: flex;
  flex-direction: column;
  min-width: min(500px, 100%);
  /* Graph panels expand in-place, so let the whole thing scroll rather than
     clipping the chart. Horizontal scroll catches narrow viewports where the
     row-action button cluster won't fit even in the wide flight modal. */
  max-height: 80vh;
  max-height: 80dvh;
  overflow: auto;
`,cr=f.div`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
`,dr=f.button`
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
`,Ge=f.button`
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
`,ur=f.button`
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
`,hr=f.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-section);
  padding-bottom: var(--inset-toolbar-bottom);
  margin-bottom: var(--gap-toolbar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,Ye=f.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,fr=f.span`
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
`,pr=f.table`
  border-collapse: collapse;
  width: 100%;
  overflow-y: auto;
  font-size: var(--font-size-compact);
`,Q=f.th`
  text-align: left;
  padding: var(--inset-surface);
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,qe=f.tr`
  background: ${({$current:e})=>e?"var(--color-go-status)":"transparent"};
  &:hover { background: var(--color-surface-raised); }
`,H=f.td`
  /* 7px is computed, not chosen: it is the 6px vertical half of the surface
     inset Th carries, plus the 1px that makes a body row taller than the
     header row. It tracks Th, not the spacing grid. */
  padding: 7px var(--gutter-table-cell);
  color: var(--color-text-primary);
  border-bottom: var(--border-width-hairline) solid var(--color-surface-raised);
  white-space: nowrap;
`,gr=f.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,mr=f.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 var(--gap-trailing-mark);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,We=f.span`
  white-space: nowrap;
`,vr=f.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,Je=f.span`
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
`,be=f.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
`,de=f.button`
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  color: var(--color-tag-red-fg);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { background: var(--color-nogo-muted); }
`,ue=f.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,br=f.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap-section);
  padding: var(--inset-table-footer);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
`,xr=f.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-height: 24px;
`,yr=f.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: uppercase;
`,Sr=f.th`
  width: 28px;
  padding: var(--inset-surface);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,xe=f.input.attrs({type:"checkbox"})`
  cursor: pointer;
  margin: 0;
`,wr=f.th`
  width: 24px;
  /* The one cell that cannot take --inset-surface beside Th and ThCheckbox: a
     24px column carrying a star glyph needs more vertical than horizontal. At
     (6,8) the content box is 8px and the glyph clips. */
  padding: var(--inset-table-narrow-header);
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  text-align: center;
`,kr=f.div`
  display: flex;
  align-items: center;
  gap: var(--gap-section);
`,jr=f.label`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  cursor: pointer;
  user-select: none;
`,Cr=f.span`
  color: var(--color-nogo-muted);
`,Mr=f.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-dim);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-tag-red-fg); border-color: var(--color-nogo-muted); }
`;function Fr(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`mission-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}function Oo(e){const{fixture:t}=e;if(t.frames.length===0)return null;let n=0,r=Number.POSITIVE_INFINITY,o=0,i=Number.POSITIVE_INFINITY,a=Number.NEGATIVE_INFINITY;for(const u of t.frames){const p=JSON.parse(u),v=typeof p=="object"&&p!==null?Reflect.get(p,"meta"):void 0;if(typeof p=="object"&&p!==null&&Reflect.get(p,"carried")===!0||(n+=1,typeof v!="object"||v===null))continue;const g=Reflect.get(v,"deliveredAt");if(typeof g!="number")continue;g<r&&(r=g),g>o&&(o=g);const x=Reflect.get(v,"validAt");typeof x=="number"&&(x<i&&(i=x),x>a&&(a=x))}return n===0?null:(Number.isFinite(r)||(r=0),{meta:{id:e.id??Fr(),...e.flightId===void 0?{}:{flightId:e.flightId},vesselName:e.vesselName||"Unnamed vessel",...e.launchName&&e.launchName!==e.vesselName?{launchName:e.launchName}:{},launchedAt:e.launchedAt,firstFrameUt:r,lastFrameUt:o,...Number.isFinite(i)?{firstValidUt:i,lastValidUt:a}:{},frameCount:t.frames.length,...e.endReason===void 0?{}:{endReason:e.endReason},...e.evaKerbals?.length?{evaKerbals:[...e.evaKerbals]}:{},...e.joinedVesselId===void 0?{}:{joinedVesselId:e.joinedVesselId},...e.joinedVesselName===void 0?{}:{joinedVesselName:e.joinedVesselName},...e.tags?.length?{tags:e.tags.map(u=>({...u}))}:{}},fixture:t})}const $o=16*1024*1024,Po=60;function Tr(e,t){const n=[e.firstValidUt,t.firstValidUt].filter(o=>o!==void 0),r=[e.lastValidUt,t.lastValidUt].filter(o=>o!==void 0);return{...e,vesselName:t.vesselName,launchName:t.launchName,firstFrameUt:Math.min(e.firstFrameUt,t.firstFrameUt),lastFrameUt:Math.max(e.lastFrameUt,t.lastFrameUt),...n.length===0?{}:{firstValidUt:Math.min(...n)},...r.length===0?{}:{lastValidUt:Math.max(...r)},frameCount:e.frameCount+t.frameCount,...t.endReason===void 0?{}:{endReason:t.endReason},...t.evaKerbals===void 0?{}:{evaKerbals:t.evaKerbals},...t.joinedVesselId===void 0?{}:{joinedVesselId:t.joinedVesselId},...t.joinedVesselName===void 0?{}:{joinedVesselName:t.joinedVesselName},...t.tags===void 0?{}:{tags:t.tags}}}const Nr=new tt({name:"MissionHistorySource full-history rebuilds/min",threshold:20,windowMs:6e4,unit:"rebuilds"});class Do{constructor(t){this.missionStore=t}id="missionHistory";name="Mission History";status="connected";flightListSubscribers=new Ut;historyCache=new Map;changesInOrder=new Map;continuations=new Map;async settled(){this.changesInOrder.size!==0&&await Promise.all([...this.changesInOrder.values()])}async connect(){await this.pruneToKeepCount()}disconnect(){}schema(){return lt()}subscribe(t,n){return()=>{}}onStatusChange(t){return()=>{}}configSchema(){return[]}configure(t){}getConfig(){return{}}async queryRange(t,n,r,o){if(!o)return{t:[],v:[]};const i=Nt(t);if(!i)return{t:[],v:[]};const a=await this.getFullHistoryStore(o);if(!a)return{t:[],v:[]};const c=a.isProcessorTopic(i)?a.sampleProcessorRange(i,n,r):a.sampleRange(i,n,r);return c?{t:c.map(u=>u.validAt),v:c.map(u=>u.payload)}:{t:[],v:[]}}async listFlights(){return this.changesInOrder.size>0&&await this.settled(),(await this.missionStore.listMissions()).map(ne)}async findMissionForFlight(t){return await this.settled(),(await this.missionStore.listMissions()).find(r=>r.flightId===t)??null}async getFlight(t){const n=await this.missionStore.getMissionMeta(t);return n?ne(n):null}async saveMission(t){await this.missionStore.saveMission(t),this.flightListSubscribers.fire(),await this.pruneToKeepCount(t.meta.id)}async saveContractFinish(t){await this.missionStore.saveContractFinish(t),this.flightListSubscribers.fire()}listContractFinishes(){return this.missionStore.listContractFinishes()}async saveMissionPart(t,n,r){let o=t.id;await this.inOrder(t.id,async()=>{const i=await this.continuationOf(t);if(i){o=i.into.id,await this.missionStore.saveMissionPart(Tr(i.into,t),i.firstPart+n,r);return}await this.missionStore.saveMissionPart(t,n,r)}),this.historyCache.delete(o),this.flightListSubscribers.fire(),await this.pruneToKeepCount(o)}async continuationOf(t){if(this.continuations.has(t.id))return this.continuations.get(t.id)??null;const n=t.flightId===void 0?void 0:(await this.missionStore.listMissions()).find(o=>o.flightId===t.flightId&&o.id!==t.id),r=n?{into:n,firstPart:n.partCount??1}:null;return this.continuations.set(t.id,r),r}async pruneToKeepCount(t){const n=nt();if(!(n<=0))try{await this.pruneFlightsKeepLatest({keepCount:n,keepId:t})}catch(r){Ee.warn("[MissionHistorySource] keep latest could not prune",{err:String(r)})}}async exportFlight(t){return(await this.missionStore.getMissionFixture(t))?.fixture??{frames:[]}}async saveFlightPrediction(t,n){await this.missionStore.saveMissionPrediction(t,n)}async getFlightPrediction(t){return this.missionStore.getMissionPrediction(t)}async deleteFlight(t){await this.missionStore.deleteMission(t),this.historyCache.delete(t),this.flightListSubscribers.fire()}async clearAllFlights(){await this.missionStore.clearAllMissions(),this.historyCache.clear(),this.flightListSubscribers.fire()}async setFlightStarred(t,n){const r=await this.missionStore.getMissionMeta(t);!r||!!r.starred===n||(await this.missionStore.updateMissionMeta(t,{starred:n}),this.flightListSubscribers.fire())}async setFlightEndReason(t,n,r,o){await this.inOrder(t,async()=>{const i=this.continuations.get(t)?.into.id??t,a=await this.missionStore.getMissionMeta(i);if(!a){Ee.warn("[MissionHistorySource] end reason for a mission not stored",{id:t});return}a.endReason===void 0&&(await this.missionStore.updateMissionMeta(i,{endReason:n,...o===void 0?{}:{joinedVesselId:o},...r===void 0?{}:{joinedVesselName:r}}),this.flightListSubscribers.fire())})}inOrder(t,n){const r=this.changesInOrder.get(t),o=r?r.then(n,n):n(),i=o.catch(()=>{});return this.changesInOrder.set(t,i),i.then(()=>{this.changesInOrder.get(t)===i&&this.changesInOrder.delete(t)}),o}async reopenFlight(t){await this.missionStore.updateMissionMeta(this.continuations.get(t)?.into.id??t,{endReason:void 0,joinedVesselId:void 0,joinedVesselName:void 0}),this.flightListSubscribers.fire()}async addChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const i={id:n.id??(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`ch-${Date.now()}-${Math.random().toString(36).slice(2,8)}`),label:n.label,startMs:n.startMs,endMs:n.endMs},a=[...r.chapters??[],i];return await this.missionStore.updateMissionMeta(t,{chapters:a}),this.flightListSubscribers.fire(),ne({...r,chapters:a})}async updateChapter(t,n,r){const o=await this.missionStore.getMissionMeta(t);if(!o)return null;const i=(o.chapters??[]).map(a=>a.id===n?{...a,...r}:a);return await this.missionStore.updateMissionMeta(t,{chapters:i}),this.flightListSubscribers.fire(),ne({...o,chapters:i})}async removeChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const o=(r.chapters??[]).filter(i=>i.id!==n);return await this.missionStore.updateMissionMeta(t,{chapters:o}),this.flightListSubscribers.fire(),ne({...r,chapters:o})}async pruneFlightsKeepLatest(t){const n=await this.missionStore.pruneMissionsKeepLatest(t);for(const r of n)this.historyCache.delete(r);return n.length>0&&this.flightListSubscribers.fire(),n}onFlightListChange(t){return this.flightListSubscribers.add(t)}evictFullHistoryStore(t){t?this.historyCache.delete(t):this.historyCache.clear()}async getFullHistoryStore(t){const n=this.historyCache.get(t);if(n)return n;const r=(async()=>{const o=await this.missionStore.getMissionFixture(t);if(!o)throw new Error(`mission fixture not found: ${t}`);return Nr.record(),Vt(o.fixture)})();this.historyCache.set(t,r);try{return await r}catch{this.historyCache.delete(t);return}}}function ne(e){const t=Math.max(0,(e.lastFrameUt-e.firstFrameUt)*1e3);return{id:e.id,vesselName:e.vesselName,launchName:e.launchName,launchedAt:e.launchedAt,lastSampleAt:e.launchedAt+t,lastMissionTime:e.lastFrameUt-e.firstFrameUt,sampleCount:e.frameCount,starred:e.starred,chapters:e.chapters,outcome:void 0,endReason:e.endReason,evaKerbals:e.evaKerbals,joinedVesselId:e.joinedVesselId,joinedVesselName:e.joinedVesselName,tags:e.tags,firstFrameUt:e.firstFrameUt,lastFrameUt:e.lastFrameUt,firstValidUt:e.firstValidUt,lastValidUt:e.lastValidUt}}const Ar="bodies.texture.",Er=/^[A-Za-z0-9_-]$/;function Rr(e){let t="";for(const n of new TextEncoder().encode(e)){const r=String.fromCharCode(n);t+=Er.test(r)?r:`%${n.toString(16).toUpperCase().padStart(2,"0")}`}return Ar+t}const Ir=new tt({name:"Body maps received/sec",threshold:10,windowMs:1e3,unit:"maps"}),Xe=new Map;function zr(e,t){const n=Xe.get(e);if(n?.png===t)return n.url;Ir.record(),n&&URL.revokeObjectURL(n.url);const r=t,o=URL.createObjectURL(new Blob([r],{type:"image/png"}));return Xe.set(e,{png:t,url:o}),o}function Vo(e){const t=At(),n=e?Rr(e):void 0,[r,o]=h.useState(void 0);if(h.useEffect(()=>{if(!(!t||!n))return t.subscribe(n,i=>{const a=Array.isArray(i)?i[0]:void 0;o({topic:n,url:a instanceof Uint8Array&&a.byteLength>0?zr(n,a):null})})},[t,n]),!(!n||!r||r.topic!==n))return r.url}function ut(e){const t=new Set(e.parts.map(o=>Number(o.id))),n=e.parts.map(Lr),r=n.find(o=>o.parentFlightId==null)??n.find(o=>!t.has(o.parentFlightId));for(const o of n)o.parentFlightId!=null&&!t.has(o.parentFlightId)&&(o.parentFlightId=r&&r!==o?r.flightId:null);return{topologySeq:e.parts.length,rootFlightId:r?r.flightId:0,parts:n}}function ke(e){return e?[e.x.magnitude,e.y.magnitude,e.z.magnitude]:void 0}function Lr(e){return{flightId:Number(e.id),persistentId:Number(e.id),parentFlightId:e.parentId!=null?Number(e.parentId):null,fuelLineTarget:e.fuelLineTargetId!=null?Number(e.fuelLineTargetId):null,name:e.name,title:e.title,manufacturer:"",category:e.category,categoryOrdinal:e.categoryOrdinal??null,inverseStage:e.inverseStage??null,crewCapacity:0,maxTemp:e.maxTemp?.magnitude??null,crashTolerance:0,dryMass:e.dryMass?.magnitude??null,orgPos:[O(e.position.x),O(e.position.y),O(e.position.z)],up:ke(e.up),forward:ke(e.forward),bounds:{size:{x:O(e.bounds.size.x),y:O(e.bounds.size.y),z:O(e.bounds.size.z)},center:e.bounds.center?{x:O(e.bounds.center.x),y:O(e.bounds.center.y),z:O(e.bounds.center.z)}:void 0},shape:e.shape??void 0,shapePoses:Ur(e.shapePoses),fairing:Or(e.fairing),modules:e.modules}}function Ur(e){if(!(!e||e.length===0))return e.map(({mesh:t,shown:n,transform:r})=>r&&r.length===12?{mesh:t,shown:n,transform:r.map(o=>o.magnitude)}:{mesh:t,shown:n})}function Or(e){if(!e)return;const t=ke(e.axis)??[0,0,0],n=e.rings.map(O),r=[];for(let o=0;o+1<n.length;o+=2)r.push({h:n[o],r:n[o+1]});return{pivot:{x:O(e.pivot.x),y:O(e.pivot.y),z:O(e.pivot.z)},axis:{x:t[0],y:t[1],z:t[2]},rings:r}}function $r(e){return e.currentTemp==null?null:{temperature:Re(e.currentTemp.magnitude),maxTemperature:e.maxTemp==null?null:Re(e.maxTemp.magnitude),temperatureK:e.currentTemp.magnitude,maxTemperatureK:e.maxTemp?.magnitude??null}}function Pr(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),$r(n));return t}function Dr(e){const t={};for(const[n,r]of Object.entries(e.resources))t[n]={amount:r.amount?.magnitude??null,maxAmount:r.maxAmount?.magnitude??null,...r.flow!=null?{flow:r.flow.magnitude}:{},...r.nominalFlow!=null?{nominalFlow:r.nominalFlow.magnitude}:{},...r.unratedProcess===!0?{unratedProcess:!0}:{}};return t}function ht(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Dr(n));return t}function Vr(e){return{type:e.type,state:e.state,...e.tracking!=null?{tracking:e.tracking}:{},...e.flameout!=null?{flameout:e.flameout}:{}}}function Br(e){return{seq:e.moduleStates.length,modules:e.moduleStates.map(Vr)}}function _r(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Br(n));return t}function O(e){return e.magnitude}function ft(e){return Array.from(new TextEncoder().encode(e),t=>/[A-Za-z0-9_-]/.test(String.fromCharCode(t))?String.fromCharCode(t):`%${t.toString(16).toUpperCase().padStart(2,"0")}`).join("")}function Bo(e,t){return`spaceCenter.craft.${e}.${ft(t)}.parts`}function _o(e,t){const n=ft(t),r=je(`spaceCenter.craft.${e}.${n}.parts`),o=r.state==="observed"||r.state==="held"?r.value:void 0;return h.useMemo(()=>{if(!o)return;const i=Et("CraftFileParts",structuredClone(o));return{topology:ut(i),resourcesByFlightId:ht(i)}},[o])}const Kr=[];function Hr(e){const t=[ge(e.dvRadial,0),ge(e.dvNormal,0),ge(e.dvPrograde,0)];return{id:e.id,UT:e.ut.magnitude,deltaV:t,frame:e.frame??null,deltaVMagnitude:e.dvTotal?.magnitude??Math.hypot(t[0],t[1],t[2]),ignitionUt:e.ignitionUt?.magnitude??null,cutoffUt:e.cutoffUt?.magnitude??null,orbitPatches:e.patches??[]}}function Ko(){const e=je("vessel.maneuver"),t=e.state==="observed"||e.state==="held"?e.value.nodes:void 0;return h.useMemo(()=>!Array.isArray(t)||t.length===0?Kr:t.map(Hr),[t])}const Gr="parts.shape.";function Yr(e){return`${Gr}${e}`}function qr(e){const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}function Ze(e){const t=qr(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Uint16Array(t.byteLength>>1);for(let o=0;o<r.length;o++)r[o]=n.getUint16(o*2,!0);return r}function Wr(e){const t=[];for(const n of e.meshes){const r=Ze(n.positions),o=Ze(n.indices),i=[n.min.x,n.min.y,n.min.z],a=[n.max.x,n.max.y,n.max.z],c=new Float32Array(r.length-r.length%3);for(let p=0;p<c.length;p++){const v=p%3;c[p]=i[v]+r[p]/65535*(a[v]-i[v])}const u=c.length/3;o.length%3!==0||o.some(p=>p>=u)||t.push({key:n.key,shown:n.shown,positions:c,indices:o,sourceTriangles:n.sourceTriangles})}return{name:e.name,variant:e.variant??null,meshes:t}}const Qe=new Map;function Jr(e,t){const n=Qe.get(e);if(n&&n.wire===t)return n.shape;const r=Wr(t);return Qe.set(e,{wire:t,shape:r}),r}function Ho(e){const t=je(Yr(e)),n=t.state==="observed"||t.state==="held"?t.value:void 0;return h.useMemo(()=>n?Jr(e,n):void 0,[e,n])}function Go(e){const t=Ce("vessel.parts"),n=t.state==="observed"||t.state==="held"?t.value:void 0,r=h.useMemo(()=>Pr(n),[n]),o=h.useMemo(()=>ht(n),[n]),i=h.useMemo(()=>_r(n),[n]),a=[...e].sort((c,u)=>c-u).join(",");return h.useMemo(()=>{const c=a.length===0?[]:a.split(",").map(Number),u=new Map;for(const p of c)u.set(p,{thermal:r.get(p)??null,resources:o.get(p)??{},partState:i.get(p)});return u},[a,r,o,i])}const et=Object.freeze({status:"none"}),Xr={t:[],readings:[]};function pt(e){return e==="recorded"||e==="last-before-blackout"?e:void 0}function Zr(e){return e!==null&&typeof e=="object"&&"magnitude"in e}function Qr(e,t){if(Zr(e))return{value:e,...t};if(typeof e=="number")return{value:Rt(t.lo.unit,e),...t}}function eo(e){const t=wn(e);if(t===void 0)return Xr;const n=new Map;for(const i of e.spans??[]){const a=pt(i.status);if(a!==void 0)for(let c=i.from;c<=i.to;c++)n.set(c,a)}let r;const o=e.t.map((i,a)=>{const c=he("ut",i),u=t.payloads[a],p=t.modelled.get(a);if(p!==void 0){const g={status:"available",modelled:u,atUt:c,beyondReceived:!0,basis:p.basis,band:p.band?Qr(u,p.band):void 0};return r===void 0?{state:"pending",reckoning:g}:{state:"held",value:r.payload,asOfUt:r.at,grade:"held",reckoning:g}}r={payload:u,at:c};const v=n.get(a);return v!==void 0?{state:"held",value:u,asOfUt:c,grade:v,reckoning:et}:{state:"observed",value:u,atUt:c,reckoning:et}});return{t:e.t,readings:o,basis:e.basis,breaks:e.breaks,bridges:e.bridges,windowEndAt:e.windowEndAt,interpolation:e.interpolation,...e.spread?{spread:e.spread}:{}}}function Yo(e,t,n,r){const o=at(Xt(e),t,n,r);return h.useMemo(()=>eo(o),[o])}function to(e,t,n,r){if(r===void 0)return null;if(t!==null&&t.status===r)return t.to=n,t;const o={from:n,to:n,status:r};return e.push(o),o}function no(e,t,n,r,o){if(r===void 0)return null;if(t!==null&&t.basis===r&&t.bandKind===o?.kind)return t.to=n,o!==void 0&&(t.bandLo?.push(o.lo),t.bandHi?.push(o.hi)),t;const i=o!==void 0?{from:n,to:n,basis:r,bandLo:[o.lo],bandHi:[o.hi],bandKind:o.kind}:{from:n,to:n,basis:r};return e.push(i),i}function ro(e){const t=ie(e);return typeof t=="number"?t:Number.NaN}function oo(e){const[t,n]=it(e?.lo,e?.hi);if(!(e===void 0||t===void 0||n===void 0))return{lo:t,hi:n,kind:e.kind}}function qo(e){const t=[],n=[];let r;const o={t:[],v:[],basis:e.basis,breaks:[],spans:t,reckoned:n,bridges:[],windowEndAt:e.windowEndAt,interpolation:e.interpolation},i=new Set(e.breaks??[]),a=new Map((e.bridges??[]).map(g=>[g.to,g])),c=new Map;let u=null,p=null,v=!1;for(let g=0;g<e.t.length;g++){i.has(g)&&(v=!0);const x=e.readings[g],M=x.reckoning.status==="available"?x.reckoning:void 0,S=ro(M?M.modelled:x.value);if(Number.isNaN(S))continue;const F=o.t.length,U=v&&F>0;U&&o.breaks.push(F),v=!1,c.set(g,F);const k=a.get(g);k!==void 0&&!U&&c.get(g-1)===F-1&&k.v.every(Number.isFinite)&&o.bridges.push({...k,to:F}),o.t.push(e.t[g]),o.v.push(S),e.spread&&(r??={lo:[],hi:[]},r.lo.push(e.spread.lo[g]),r.hi.push(e.spread.hi[g]));const z=M===void 0&&x.state==="held"?pt(x.grade):void 0;u=to(t,u,F,z),p=no(n,p,F,M?.basis,oo(M?.band))}return r&&(o.spread=r),o}function Wo(){const e=It(),t=h.useCallback(r=>e?e.subscribeFrame(r):()=>{},[e]),n=h.useCallback(()=>e?.clock.getEpoch(),[e]);return h.useSyncExternalStore(t,n,n)}function Jo(){const e=Ce("vessel.parts"),t=e.state==="observed"||e.state==="held"?e.value:void 0;return h.useMemo(()=>t?ut(t):void 0,[t])}const so=new Set(["vessel.flight","vessel.orbit","vessel.propulsion","vessel.resources"]);function io(e){return ee(e.split(".")[0])}function Xo(e,t=new Set(te())){const n=zt(e.topic);if(t.has(e.topic)){const o=e.topic.split(".").slice(1).join("."),i=n??(o===""?void 0:ee(o)),a=i===void 0?e.label:`${i} › ${e.label}`,c=io(e.topic);return{group:c,label:a,summary:`${c} › ${a}`,common:!1}}const r=n??ee(e.topic);return{group:r,label:e.label,summary:`${r} › ${e.label}`,common:so.has(e.topic)}}export{Xo as A,Ar as B,No as C,To as D,sn as E,Uo as F,Vo as G,_o as H,Eo as I,_n as J,Ho as K,Go as L,Do as M,Lo as N,Yo as O,Gr as P,at as Q,rt as R,Wo as S,ct as T,Jo as U,Ro as V,Oo as W,Tr as X,$o as Y,Po as Z,re as a,ht as b,Qt as c,ut as d,it as e,Rr as f,_r as g,ft as h,Bo as i,Wr as j,Jr as k,Ie as l,zo as m,pe as n,lt as o,Io as p,ee as q,Dn as r,Bn as s,Yr as t,Ko as u,qo as v,ie as w,ro as x,tn as y,Ao as z};
