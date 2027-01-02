import{j as a}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import{eV as fe,e3 as yt,s as St,e_ as Ne,gv as te,a2 as wt,bL as kt,gd as Ct,gp as jt,gA as Mt,gz as Ft,hl as Tt,gl as At,hp as Nt,cI as Et,eX as q,eY as Rt,v as he,P as ot,d7 as It,u as zt,dZ as je,eW as Lt,U as ge,gi as Ot,a as st,hs as Ut}from"./same-curve-CWnipM9P.js";import{r as f}from"./ext-react-C0MU9AHG.js";import{l as at,D as ie,s as Pt,L as $t}from"./ksp-enum-names-Df95i9pv.js";import{m as Dt,u as Vt}from"./wait-ends-Ds0WRgTR.js";import"./logger-2_QM1wvD.js";import"./use-command-C_BV-0c0.js";import{j as Bt,p as Me}from"./use-transmissions-Bc0EWPJl.js";import"./provider-patches-CQNDFi84.js";import{u as _t,e as Kt}from"./websocket-transport-IPLXkbT_.js";import{y as X,I as we,az as Ht,b8 as Gt,E as Yt,w as Ee,$ as qt,B as Wt}from"./Modal-BedXuiGz.js";import{G as Jt,M as Re,N as Xt}from"./Notice-CvL3uCzQ.js";import{N as Ie,T as ke}from"./contributionsRead-BLUnO3e9.js";import"./tourTarget-Dt5BSNqX.js";import{l as ze}from"./index-BlktaoCv.js";import{j as Zt,D as Qt}from"./highContrast-HCjti6oH.js";import p from"./ext-styled-components-DeiMR9EC.js";import{s as en}from"./types-DmqHi0GO.js";import{k as Le}from"./orbital-CLdxFuhZ.js";import{e as tn}from"./topic-fields-C8LSqLH5.js";const re="replay",it="flight",nn="title",rn=[.5,1,2,5,10,50],oe=e=>({startUt:0,endUt:0,samples:[],noTimeline:e});function on(e,t){let n=Number.POSITIVE_INFINITY,r=Number.NEGATIVE_INFINITY,o,s;for(const d of e){const h=JSON.parse(d);if(typeof h!="object"||h===null)continue;const m=h;if(m.type!=="stream-data"&&m.type!=="event")continue;const v=Number(m.meta?.validAt);if(Number.isFinite(v)){if(m.carried!==!0&&(n=Math.min(n,v),r=Math.max(r,v)),m.topic==="vessel.flight"&&m.carried!==!0&&s===void 0){const y=m.payload?.altitudeAsl;s=typeof y=="number"&&Number.isFinite(y)?y:void 0}if(m.topic==="vessel.identity"){const y=Number(m.payload?.launchUt);Number.isFinite(y)&&y>0&&(o=y)}}}if(!(r>n))return oe("Nothing recorded");const i=o===void 0||o>n?n:o,l=t&&s!==void 0&&s<=sn?an(t,i):[];return{startUt:n,endUt:r,samples:[],frames:e,rates:rn,...o===void 0||o>n?{}:{launchUt:o},...l.length>0?{runs:l}:{}}}const sn=2e3;function an(e,t){return e.runs.map(n=>({weight:n.weight,landed:n.landed,samples:n.track.map(r=>({topic:"vessel.flight",validAt:t+r.t,payload:{latitude:r.latitude,longitude:r.longitude,altitudeAsl:r.altitude}}))}))}function ln(){return fe("missionHistory")}Dt(re,{start:({inputs:e,publish:t})=>{const n=e[it],r=ln();let o=!1;return n?r?(Promise.all([r.exportFlight(n),r.getFlightPrediction(n).catch(()=>null)]).then(([s,i])=>{o||t(s.frames.length===0?oe("Recording not found"):on(s.frames,i))}).catch(()=>{o||t(oe("Recording not found"))}),()=>{o=!0}):(t(oe("No recordings on this screen")),()=>{}):(t(oe("No recording chosen")),()=>{})}});const lt={recording:!1,vesselName:null,frameCount:0,saveFailure:null};let W=lt;const se=new Set;function Oe(){return W}function Uo(e){W={...e,saveFailure:W.saveFailure};for(const t of se)t()}function Po(e){if(W.saveFailure!==e){W={...W,saveFailure:e};for(const t of se)t()}}function cn(e){return se.add(e),()=>{se.delete(e)}}function $o(){W=lt,se.clear()}function me(){return fe("missionHistory")}function Z(e){if(!Number.isFinite(e)||e<0)return"00:00";const t=Math.floor(e/1e3),n=Math.floor(t/3600),r=Math.floor(t%3600/60),o=t%60;return n>0?`${n}:${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`:`${String(r).padStart(2,"0")}:${String(o).padStart(2,"0")}`}function le(e){const t=e.trim();if(t==="")return null;if(!t.includes(":")){const i=Number(t);return Number.isFinite(i)&&i>=0?i*1e3:null}const n=t.split(":").map(i=>i.trim());if(n.some(i=>i===""||!/^\d+(\.\d+)?$/.test(i)))return null;const r=n.map(Number),s=r.length===2?r[0]*60+r[1]:r.length===3?r[0]*3600+r[1]*60+r[2]:null;return s===null?null:s*1e3}function dn({flight:e,onChange:t}){const n=e.chapters??[],r=Math.max(0,e.lastSampleAt-e.launchedAt),[o,s]=f.useState(""),[i,l]=f.useState(""),[d,h]=f.useState(""),[m,v]=f.useState(null),[y,F]=f.useState(null),[N,S]=f.useState(""),[T,k]=f.useState(""),[I,B]=f.useState(""),[A,C]=f.useState(null);function D(b){F(b.id),S(b.label),k(Z(b.startMs)),B(Z(b.endMs)),C(null)}function L(){F(null),C(null)}async function E(){const b=me();if(!b)return;const R=le(i),w=le(d);if(o.trim()===""){v("Label required");return}if(R===null||w===null){v("Start and end must be mm:ss");return}if(w<=R){v("End must be after start");return}v(null),await b.addChapter(e.id,{label:o.trim(),startMs:R,endMs:w}),s(""),l(""),h(""),t()}async function _(b){const R=me();if(!R)return;const w=le(T),Y=le(I);if(N.trim()===""){C("Label required");return}if(w===null||Y===null){C("Start and end must be mm:ss");return}if(Y<=w){C("End must be after start");return}C(null),await R.updateChapter(e.id,b,{label:N.trim(),startMs:w,endMs:Y}),F(null),t()}async function P(b){const R=me();R&&(await R.removeChapter(e.id,b),y===b&&L(),t())}return a.jsxs(un,{children:[a.jsx(hn,{children:"Chapters"}),n.length===0?a.jsx(fn,{children:"No chapters yet. Add markers to slice the flight."}):a.jsx(pn,{children:n.slice().sort((b,R)=>b.startMs-R.startMs).map(b=>{const R=y===b.id;return a.jsx(gn,{children:R?a.jsxs(a.Fragment,{children:[a.jsx(X,{type:"text",value:N,onChange:w=>S(w.target.value),"aria-label":"Chapter label"}),a.jsx(X,{type:"text",value:T,onChange:w=>k(w.target.value),"aria-label":"Chapter start (mm:ss)",placeholder:"mm:ss"}),a.jsx(X,{type:"text",value:I,onChange:w=>B(w.target.value),"aria-label":"Chapter end (mm:ss)",placeholder:"mm:ss"}),a.jsxs(Ue,{children:[a.jsx(yn,{type:"button",onClick:()=>void _(b.id),children:"Save"}),a.jsx(Sn,{type:"button",onClick:L,children:"Cancel"})]})]}):a.jsxs(a.Fragment,{children:[a.jsx(mn,{title:b.label,children:b.label}),a.jsxs(vn,{children:[Z(b.startMs)," – ",Z(b.endMs)]}),a.jsxs(bn,{children:["(",Z(b.endMs-b.startMs),")"]}),a.jsxs(Ue,{children:[a.jsx(xn,{type:"button",onClick:()=>D(b),children:"edit"}),a.jsx(we,{type:"button",onClick:()=>void P(b.id),"aria-label":`Remove chapter ${b.label}`,children:"×"})]})]})},b.id)})}),A&&a.jsx(Pe,{children:A}),a.jsxs(wn,{children:[a.jsx(X,{type:"text",placeholder:"Chapter name",value:o,onChange:b=>s(b.target.value),"aria-label":"New chapter label"}),a.jsx(X,{type:"text",placeholder:"0:00",value:i,onChange:b=>l(b.target.value),"aria-label":"New chapter start (mm:ss)"}),a.jsx(X,{type:"text",placeholder:Z(r),value:d,onChange:b=>h(b.target.value),"aria-label":"New chapter end (mm:ss)"}),a.jsx(kn,{type:"button",onClick:()=>void E(),children:"+ add"})]}),m&&a.jsx(Pe,{children:m})]})}const un=p.div`
  padding: var(--inset-chapters-band);
  background: var(--color-surface-app);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,hn=p.div`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-faint);
  margin-bottom: var(--gap-heading-hint);
`,fn=p.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  margin-bottom: var(--gap-related-comfortable);
`,pn=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  margin-bottom: var(--gap-related-comfortable);
`,gn=p(Ht).attrs({cols:"minmax(120px, 1fr) auto auto auto",gap:"related-comfortable"})`
  font-size: var(--font-size-compact);
`,mn=p.span`
  color: var(--color-text-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,vn=p.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-muted);
  white-space: nowrap;
`,bn=p.span`
  font-family: var(--font-family-mono);
  color: var(--color-text-faint);
  font-size: var(--font-size-compact);
  white-space: nowrap;
`,Ue=p.span`
  display: inline-flex;
  gap: var(--gap-related);
  align-items: center;
  justify-self: end;
`,xn=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,yn=p.button`
  background: var(--color-go-status);
  border: var(--border-width-hairline) solid var(--color-go-status);
  color: var(--color-go-on-status);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
`,Sn=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-text-primary); }
`,wn=p.div`
  display: grid;
  grid-template-columns: minmax(120px, 1fr) 80px 80px auto;
  gap: var(--gap-related);
  align-items: center;
  margin-top: var(--gap-actions);
`,kn=p.button`
  background: none;
  border: var(--border-width-hairline) dashed var(--color-text-faint);
  color: var(--color-text-muted);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  white-space: nowrap;
  &:hover { color: var(--color-text-primary); border-color: var(--color-text-dim); }
`,Pe=p.div`
  margin-top: var(--gap-sub-readout);
  font-size: var(--font-size-compact);
  color: var(--color-tag-red-fg);
`,ct=new WeakMap;function Cn(e,t){ct.set(e,t)}function jn(e){return ct.get(e)}const ue={t:[],v:[]};function Mn(e){switch(e){case Ne.LastBeforeBlackout:return"last-before-blackout";case Ne.Recorded:return"recorded";default:return null}}function Fn(e){const t=[];let n=null;for(let r=0;r<e.length;r++){const o=Mn(e[r].meta.staleness);if(o===null){n=null;continue}if(n!==null&&n.status===o){n.to=r;continue}n={from:r,to:r,status:o},t.push(n)}return t}const ve=new WeakMap;function Tn(e){const t=ve.get(e);if(t)return t;const n=e.v.map(i=>{const l=J(i);return typeof l=="number"?l:Number.NaN}),r=e.swing;if(r){const i=J(r.lo),l=J(r.hi);if(typeof i=="number"&&typeof l=="number"){const d={t:e.t,v:n,basis:e.basis,swing:{lo:i,hi:l}};return ve.set(e,d),d}}const o=e.band,s=o&&o.length===n.length?{t:e.t,v:n,basis:e.basis,bandLo:n.map((i,l)=>i-o[l]),bandHi:n.map((i,l)=>i+o[l]),bandKind:"measured"}:{t:e.t,v:n,basis:e.basis};return ve.set(e,s),s}function An(e,t){return e.length===t.length&&e.every((n,r)=>n.to===t[r].to&&n.v===t[r].v)}function Nn(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.status===t[r].status)}function $e(e,t){return e===void 0||t===void 0?e===t:e.length===t.length&&e.every((n,r)=>Object.is(n,t[r]))}function En(e,t){return e.length===t.length&&e.every((n,r)=>n.from===t[r].from&&n.to===t[r].to&&n.basis===t[r].basis&&n.bandKind===t[r].bandKind&&$e(n.bandLo,t[r].bandLo)&&$e(n.bandHi,t[r].bandHi))}function Rn(e,t){return e===void 0||t===void 0?e===t:e.lo.length===t.lo.length&&e.lo.every((n,r)=>Object.is(n,t.lo[r]))&&e.hi.every((n,r)=>Object.is(n,t.hi[r]))}function dt({store:e,topic:t}){return{epoch:e.clock.getEpoch(),status:e.sampleStatus(t,e.currentFrame()),revision:e.dataRevision(),tags:e.tagsOf(t),activeCraft:e.sample("ksp.activeVessel")}}function In(e,t,n){if(!(Object.is(n,e.toUt)||n>e.toUt&&n<e.changesAt))return!1;const o=e.asked;if(o.store!==t.store||o.topic!==t.topic||o.windowSec!==t.windowSec||o.leadIn!==t.leadIn||o.keepLatest!==t.keepLatest)return!1;const s=dt(t);return s.epoch===e.epoch&&s.status===e.status&&s.revision===e.revision&&s.tags===e.tags&&s.activeCraft===e.activeCraft}function zn({store:e,topic:t,windowSec:n},r,o){if(r!=="live"&&r!=="resyncing"&&r!=="absent")return o;let i=Math.floor(o)+1;for(const l of e.resolveSubscriptionTopics(t)){const d=e.getTimeline(l);for(const h of[0,n,2*n]){const m=o-h,v=d.at(m);if(h>0&&v?.validAt===m)return o;const y=v?d.straddle(m)?.[1]:d.earliest();y&&(i=Math.min(i,y.validAt+h))}}return i}function ut(e,t){return[e?.toWire(),t?.toWire()]}function Ln(e,t,n,r,o){const s=new Map((t.sampleRange(n,r,o)??[]).map(d=>[d.validAt,JSON.stringify(d.payload)])),i=[];let l;for(const d of e){const h=s.get(d.validAt)??JSON.stringify(d.payload);h!==l&&(l=h,i.push(d))}return i}function On(e,t,n,r){const o=e[e.length-1];if(!o)return[];if(o.validAt<t&&!r)return[];const s=Math.min(t,o.validAt-n);let i=0;for(;i+1<e.length&&e[i+1].validAt<=s;)i++;return e.slice(i)}function Un(e,t,n){const r=e[0];if(!r||r.validAt<=t)return e;const o=n(Number.NEGATIVE_INFINITY,t)?.at(-1);return o?[o,...e]:e}function Pn(e,t,n){return e.length>=2?e:n(Number.NEGATIVE_INFINITY,t)?.slice(-2)??e}function J(e){return e!==null&&typeof e=="object"&&"magnitude"in e?e.magnitude:e}function Do(e,t){return Fe(e,t,void 0)}function Vo(e,t){const{v:n}=Fe(e,t,void 0,{leadIn:!0,keepLatest:!0});return f.useMemo(()=>n.filter(r=>typeof r=="number"&&Number.isFinite(r)),[n])}function Fe(e,t,n,{leadIn:r=!1,keepLatest:o=!1}={}){const s=f.useRef(ue),i=f.useRef(),l=e,{client:d,store:h}=yt(l),m=f.useCallback(y=>{if(!d||!h)return()=>{};const F=St(d,h,l),N=h.spanRunTopics(l).map(k=>d.subscribe(k,()=>{})),S=h.holdWindow(l,t),T=h.subscribeFrame(y);return()=>{T(),S();for(const k of N)k();F()}},[d,h,l,t]),v=f.useCallback(()=>{if(!h)return ue;const y=n??h.currentFrame().viewUt,F={store:h,topic:l,windowSec:t,leadIn:r,keepLatest:o},N=i.current;if(N&&In(N,F,y))return s.current;const S=dt(F),T=$n(h,l,t,y,N?.asked.store===h?s.current:ue,r,o);return i.current={asked:F,toUt:y,changesAt:zn(F,S.status,y),...S},s.current=T,T},[h,l,t,n,r,o]);return f.useSyncExternalStore(m,v)}function $n(e,t,n,r,o,s,i){const l=r-n,d=e.tagsOf(t),h=s&&d.kind!=="event",m=(g,j)=>e.isProcessorTopic(t)?e.sampleProcessorRange(t,g,j):e.sampleRange(t,g,j),v=m(h?l-n:l,r),y=h?On(Un(i?Pn(v??[],r,m):v??[],l,m),l,n,i):v,F=e.sampleReckonedTail(t,l,r),N=d.kind==="event"?"none":d.kind==="discrete"?"step":"linear",S=d.kind==="event"?Ln(y??[],e,d.topic,l,r):y??[];if(S.length===0&&F.length===0)return ue;const T=S.map(g=>g.validAt),k=d.kind==="event"?void 0:_t(e,t,l,r),I=S.map(g=>J(g.payload)),B=S.map(g=>g.payload),A=new Map,C=[],D=[];for(let g=0;g<S.length;g++){if(g===0)continue;if(N==="none")break;if(S[g].meta.gapSinceUt!=null){C.push(g);continue}if(Object.is(I[g],I[g-1]))continue;const j=e.gapModel(t,S[g-1],S[g]);if(j?.carried===!1){C.push(g);continue}j?.carried&&D.push({to:g,...Tn(j)})}const L=Fn(S),E=[];for(const g of F){const j=T.length;T.push(g.atUt),I.push(J(g.value)),B.push(g.value);const{bandLo:$,bandHi:K}=g,[O,V]=ut($,K),u=O!==void 0&&V!==void 0?g.bandKind:void 0;A.set(j,{basis:g.basis,band:$!==void 0&&K!==void 0&&u!==void 0?{lo:$,hi:K,kind:u}:void 0});const c=E[E.length-1],x=c!==void 0&&c.basis===g.basis&&c.to===j-1&&c.bandKind===u;if(c!==void 0&&x){c.to=j,O!==void 0&&V!==void 0&&u!==void 0&&(c.bandLo?.push(O),c.bandHi?.push(V));continue}if(O!==void 0&&V!==void 0&&u!==void 0){E.push({from:j,to:j,basis:g.basis,bandLo:[O],bandHi:[V],bandKind:u});continue}E.push({from:j,to:j,basis:g.basis})}let _;if(k){const g=[],j=[];for(let $=0;$<T.length;$++){const K=$<S.length?k.get(T[$]):void 0,O=I[$],V=$<S.length&&typeof O=="number";g.push(V?Math.min(K?.lo??O,O):Number.NaN),j.push(V?Math.max(K?.hi??O,O):Number.NaN)}_={lo:g,hi:j}}const P=S.length>0?T[S.length-1]:-1,b=E.length===0&&S.length>0&&N!=="none"&&e.sampleStatus(t,e.currentFrame())==="live"&&Math.floor(r)>P,R=E.length>0?r:b?Math.floor(r):void 0,w=o,Y=w.breaks??[];if(w.t.length===T.length&&w.t.every((g,j)=>g===T[j])&&w.v.every((g,j)=>Object.is(g,I[j]))&&Y.length===C.length&&Y.every((g,j)=>g===C[j])&&An(w.bridges??[],D)&&Nn(w.spans??[],L)&&En(w.reckoned??[],E)&&Rn(w.spread,_)&&w.windowEndAt===R&&(w.interpolation??"linear")===N)return w;const ae={t:T,v:I,basis:"ut-seconds",breaks:C,bridges:D,spans:L,reckoned:E,..._?{spread:_}:{},interpolation:N,windowEndAt:R};return Cn(ae,{payloads:B,modelled:A}),ae}const Dn=Object.freeze({ag:"AG",asl:"ASL",eva:"EVA",lan:"LAN",lat:"latitude",lon:"longitude",met:"MET",sas:"SAS",soi:"SOI",twr:"TWR",ut:"UT"});function ee(e){const t=e.split(".").flatMap(s=>s.split(/(?=[A-Z])/)).map(s=>s.toLowerCase()).filter(s=>s.length>0).map(s=>Dn[s]??s);if(t.length===0)return e;const[n,...r]=t;return[n===n.toUpperCase()?n:n[0].toUpperCase()+n.slice(1),...r].join(" ")}function Vn(e,t){const n=t.split("."),r=[];let o=[],s=!1;for(let i=0;i<n.length;i++){const l=At(e,n.slice(0,i+1).join("."));if(l===void 0){o.push(n[i]);continue}o.length>0&&r.push(ee(o.join("."))),o=[],r.push(l),s=!0}return s?(o.length>0&&r.push(ee(o.join("."))),r.join(" › ")):ee(t)}function Bn(e,t,n){return n.has(e)?!0:Tt(`${e}.${t}`)?.rawTopic===e}const _n=Object.freeze({"vessel.target":"Target"});function Kn(e,t){const n=Vn(e,t),r=_n[e];if(r===void 0)return n;const o=n.split(" ")[0],s=o===o.toUpperCase()?n:n[0].toLowerCase()+n.slice(1);return`${r} ${s}`}function Hn(e,t){return{key:`${e}.${t.path}`,label:Kn(e,t.path),group:e,unit:t.unit,kind:t.kind,topic:e,fieldPath:t.path,...t.enumEncoding===void 0?{}:{enumEncoding:t.enumEncoding}}}function Gn(e,t){const n=new Set(t),r=[...new Set([...jt(),...e,...t])].filter(l=>!Mt(l)).sort(),o=[],s=[],i=[];for(const l of r){if(Ft(l)){i.push(l);continue}const d=tn(l).filter(h=>Bn(l,h.path,n));if(d.length===0){s.push(l);continue}for(const h of d)o.push(Hn(l,h))}return{keys:o,undescribed:s,collections:i}}function pe(){return[...wt.map(e=>e.topic),...kt().map(e=>e.topic)]}let be;function Te(e,t){const n=`${e.join(",")}|${t.join(",")}|${Ct()}`;if(be?.key===n)return be.built;const r=Gn(e,t);return be={key:n,built:r},r}function ht(e=te(),t=pe()){return Te(e,t).keys}function Yn(e){const t=e.kind;return t!==void 0?t==="quantity":e.unit!==void 0&&!qn.has(e.unit)}const qn=new Set(["bool","enum","flag","id","raw","text"]);function Wn(e){return e.kind==="enum"?e.enumEncoding!==void 0:e.kind==="quantity"||e.kind==="text"||e.kind==="flag"}function Bo(e,t){const n=e?.enumEncoding;return n?.by!=="ordinal"||typeof t!="number"?t:n.names[t]??t}function _o(e=te(),t=pe()){return Te(e,t).undescribed}function Ko(e=te(),t=pe()){return Te(e,t).collections}function De(){return pe().join(",")}function ft(){const e=f.useSyncExternalStore(Nt,te,te),t=f.useSyncExternalStore(Et,De,De);return f.useMemo(()=>ht(e,t.split(",")),[e,t])}function Jn(){const e=ft();return f.useMemo(()=>e.filter(Yn),[e])}function Ho(){const e=ft();return f.useMemo(()=>e.filter(Wn),[e])}const Ve=["var(--color-accent-fg)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-tag-purple-fg)","var(--color-nogo-mark)","var(--color-info-mark)","var(--color-warn-mark)","var(--color-accent-fg)"];function Be(){return fe("missionHistory")}function Xn({missionId:e,fromUt:t,toUt:n}){const r=Jn(),[o,s]=f.useState(new Set),[i,l]=f.useState([]),[d,h]=f.useState(!1),[m,v]=f.useState(null);f.useEffect(()=>()=>{Be()?.evictFullHistoryStore(e)},[e]);const y=f.useMemo(()=>r.map(A=>({key:A.key,label:A.label??A.key,unit:A.unit,group:Qn(A.key)})),[r]);f.useEffect(()=>{const A=Be();if(!A||o.size===0){l([]),v(null);return}let C=!1;h(!0),v(null);const D=[...o];return Promise.all(D.map(L=>A.queryRange(L,t,n,e))).then(L=>{if(C)return;const E=new Map(r.map(P=>[P.key,P])),_=D.map((P,b)=>{const R=Zn(L[b],t),w=E.get(P);return{id:P,label:w?.label??P,axis:"primary",color:Ve[b%Ve.length],type:"line",data:R}});l(_)}).catch(L=>{C||v(L instanceof Error?L.message:String(L))}).finally(()=>{C||h(!1)}),()=>{C=!0}},[o,e,t,n,r]);const F=Math.max(0,(n-t)*1e3),N=F>0?[0,F]:[0,6e4],S=i.some(A=>A.data.x.length>0),T=[...o].map(A=>r.find(C=>C.key===A)),k=[...new Set(T.map((A,C)=>A?.label??[...o][C]))],I=[...new Set(T.map(A=>A?.unit))],B=Zt(k.length>0&&k.length<=2?k.join(" / "):void 0,I.length===1?I[0]:void 0);return a.jsxs(er,{children:[a.jsxs(tr,{children:[a.jsx(nr,{children:"Series"}),a.jsx(Qt,{keys:y,value:o,onChange:s,placeholder:"Add a data key...",emptyHint:y.length===0?"No numeric keys in the current schema":"No matches"})]}),m&&a.jsxs(sr,{role:"alert",children:["Failed to load samples: ",m]}),o.size===0?a.jsx(_e,{children:"Pick one or more numeric telemetry keys above to plot them."}):a.jsxs(rr,{children:[d&&a.jsx(or,{children:"Loading..."}),!d&&!S&&a.jsx(_e,{children:"No recorded samples for the selected keys."}),S&&a.jsx(Jt,{chrome:"bare",series:i,xDomain:N,xAxisLabel:"Mission time",yAxisLabel:B,height:260})]})]})}function Zn(e,t){const n=[],r=[];for(let o=0;o<e.t.length;o++){const s=J(e.v[o]);typeof s!="number"||!Number.isFinite(s)||(n.push((e.t[o]-t)*1e3),r.push(s))}return{x:n,y:r}}function Qn(e){switch(e.split(".")[0]){case"v":return"Vessel";case"o":return"Orbit";case"t":return"Time";case"r":return"Resources";case"dv":return"ΔV";case"n":return"Navigation";case"f":return"Flight controls";case"tar":return"Target";case"dock":return"Docking";case"comm":return"CommNet";case"therm":return"Thermal";case"land":return"Landing";case"b":return"Bodies";case"s":return"Sensors";case"a":return"API / meta";default:return"Other"}}const er=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  padding: var(--inset-surface);
  background: var(--color-surface-panel);
  border-top: var(--border-width-hairline) solid var(--color-surface-raised);
`,tr=p.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
`,nr=p.span`
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.12em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,rr=p.div`
  position: relative;
  min-height: 260px;
`,_e=p.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  padding: var(--inset-chart-empty);
  text-align: center;
`,or=p.div`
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
`,sr=p.div`
  font-size: var(--font-size-compact);
  color: var(--color-nogo-text);
  background: var(--color-tag-dark-brown-bg);
  border: var(--border-width-hairline) solid var(--color-nogo-muted);
  padding: var(--inset-surface);
  border-radius: var(--radius-regular);
`;function ar(e,t,n=[]){return t.filter(r=>pt(e,r.validAt)?r.recordedAt===void 0?!0:(ir(n,r.validAt,r.recordedAt)??e)===e:!1)}function pt(e,t){const{firstValidUt:n,lastValidUt:r}=e;return n===void 0||r===void 0?!1:t>=n&&t<=r}function ir(e,t,n){let r;for(const o of e)!pt(o,t)||o.launchedAt>n||(r===void 0||o.launchedAt>r.launchedAt)&&(r=o);return r}function Ke(e,t){t.firstValidUt!==void 0&&(e.firstValidUt=Math.min(e.firstValidUt??t.firstValidUt,t.firstValidUt)),t.lastValidUt!==void 0&&(e.lastValidUt=Math.max(e.lastValidUt??t.lastValidUt,t.lastValidUt))}function lr(e,t){const n=[],r=new Map;for(const o of e){const s=o.lastSampleAt-o.launchedAt,i=o.endReason===void 0&&o.outcome===void 0&&t.has(o.vesselName),l=i?r.get(o.vesselName):void 0;if(l){l.ids.push(o.id),l.launchedAt=Math.min(l.launchedAt,o.launchedAt),l.durationMs+=s,l.sampleCount+=o.sampleCount,Ke(l,o);continue}const d={flight:o,ids:[o.id],stillFlying:i,launchedAt:o.launchedAt,durationMs:s,sampleCount:o.sampleCount};Ke(d,o),n.push(d),i&&r.set(o.vesselName,d)}return n}function cr(e){return new Date(e).toLocaleString()}function dr(e,t){return ke(he("s",(t-e)/1e3))}const ur={[q.Recovered]:"Recovered",[q.Crashed]:"Crashed",[q.Reverted]:"Reverted",[q.Destroyed]:"Destroyed",[q.Terminated]:"Terminated",[q.Docked]:"Docked"};function hr(e,t){if(e===void 0)return"Not known";const n=ur[e]??"Not known";return e===q.Docked&&t?`${n} with ${t}`:n}function fr(e){const t=[e.fundsEarned===null?null:`+${ke(he("funds",e.fundsEarned),{decimals:0})}`,e.scienceEarned===null?null:`+${ke(he("science",e.scienceEarned),{decimals:1})}`].filter(n=>n!==null);return[`Recovered ${e.recoveryLocation}`,e.recoveryFactor,t.length>0?t.join(" · "):"no funds or science awarded"].filter(n=>n!=="").join(" · ")}function H(){return fe("missionHistory")}function He(e){const t=(e.vesselName||"flight").replace(/[^a-z0-9._-]+/gi,"_").toLowerCase(),n=new Date(e.launchedAt).toISOString().replace(/[:.]/g,"-").replace(/Z$/,"");return`${t}-${n}.fixture.json`}function Ge(e,t){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),r=URL.createObjectURL(n),o=document.createElement("a");o.href=r,o.download=t,document.body.appendChild(o),o.click(),o.remove(),URL.revokeObjectURL(r)}function Go({screen:e="main",missionHistoryEnabled:t=!0,recordAllTopics:n=!1}={}){const r=e==="main",o=Bt(),[s,i]=f.useState([]),[l,d]=f.useState([]),[h,m]=f.useState(null),[v,y]=f.useState(!1),[F,N]=f.useState(!1),[S,T]=f.useState(null),[k,I]=f.useState(()=>new Set),[B,A]=f.useState(()=>at()),C=Me("trackingStation.catalog"),D=f.useMemo(()=>{const u=C.state==="observed"||C.state==="held"?C.value:void 0;return new Set((u?.entries??[]).filter(c=>c.contact!==Rt.Gone).map(c=>c.name))},[C]),L=f.useMemo(()=>lr(s,D),[s,D]),E=f.useCallback(async()=>{const u=H();if(!u)return;let c;try{c=await u.listFlights()}catch(x){console.warn("FlightsManager: failed to load flights",x);return}if(i(c.sort((x,z)=>z.launchedAt-x.launchedAt)),typeof u.listContractFinishes=="function"){try{d(await u.listContractFinishes())}catch(x){console.warn("FlightsManager: failed to load contract finishes",x)}I(x=>{const z=new Set;for(const M of c)x.has(M.id)&&z.add(M.id);return z.size===x.size?x:z})}},[]);f.useEffect(()=>{E()},[E]),f.useEffect(()=>{const u=H();if(typeof u?.onFlightListChange=="function")return u.onFlightListChange(()=>{E()})},[E]);const _=async u=>{const c=H();if(c){for(const x of u)await c.deleteFlight(x);m(null),await E()}},P=async u=>{const c=H();if(!c)return;const x=await c.exportFlight(u.id);Ge(x,He(u))},b=Gt[Vt().find(u=>u.id===re)?.tone??"info"],R=u=>{o.setInput(re,it,u.id),o.setInput(re,nn,u.vesselName||""),o.enter(re)},w=async()=>{const u=H();u&&(await u.clearAllFlights(),y(!1),await E())},Y=u=>{I(c=>{const x=new Set(c),z=u.every(M=>x.has(M));for(const M of u)z?x.delete(M):x.add(M);return x})},Ae=()=>{I(u=>u.size===s.length?new Set:new Set(s.map(c=>c.id)))},ae=async()=>{const u=H();if(!u)return;const c=Array.from(k);for(const x of c)await u.deleteFlight(x);N(!1),await E()},g=async u=>{const c=H();c&&(await c.setFlightStarred(u.id,!u.starred),await E())},j=async u=>{const c=H(),x=u?ie:0;Pt(x),A(x),u&&c&&(await c.pruneFlightsKeepLatest({keepCount:x}),await E())},$=async()=>{const u=H();if(!u)return;const c=Array.from(k),x=new Map(s.map(z=>[z.id,z]));for(const z of c){const M=x.get(z);if(!M)continue;const xt=await u.exportFlight(z);Ge(xt,He(M))}},K=s.length>0&&k.size===s.length,O=k.size>0&&k.size<s.length,V=(()=>{const u=[...s].sort((z,M)=>M.launchedAt-z.launchedAt);let c=0,x=0;for(const z of u)z.starred||(c+=1,c>ie&&(x+=1));return x})();return a.jsxs(gr,{children:[r&&a.jsx(pr,{missionHistoryEnabled:t,recordAllTopics:n}),s.length===0?a.jsx(Yt,{children:"No flight history recorded yet"}):a.jsxs(a.Fragment,{children:[a.jsxs(Sr,{children:[a.jsx("thead",{children:a.jsxs("tr",{children:[a.jsx(Tr,{children:a.jsx(ye,{ref:u=>{u&&(u.indeterminate=O)},checked:K,onChange:Ae,"aria-label":K?"Clear selection":"Select all flights"})}),a.jsxs(Ar,{children:[a.jsx(Ee,{size:12,fill:"currentColor","aria-hidden":"true"}),a.jsx(Ye,{children:"Kept (exempt from auto-delete)"})]}),a.jsx(Q,{children:"Vessel"}),a.jsx(Q,{children:"Launched"}),a.jsx(Q,{title:"Game time, not time at the desk",children:"Duration"}),a.jsx(Q,{children:"Samples"}),a.jsx(Q,{children:"Ended"}),a.jsx(Q,{children:a.jsx(Ye,{children:"Actions"})})]})}),a.jsx("tbody",{children:L.map(u=>{const c=u.flight,x=S===c.id,z=u.ids.every(M=>k.has(M));return a.jsxs(f.Fragment,{children:[a.jsxs(Je,{$current:!1,children:[a.jsx(G,{children:a.jsx(ye,{checked:z,onChange:()=>Y(u.ids),"aria-label":`Select flight ${c.vesselName||c.id}`})}),a.jsx(G,{children:a.jsx(we,{type:"button",pressed:!!c.starred,onClick:()=>void g(c),"aria-label":c.starred?`Unstar ${c.vesselName||"flight"}`:`Star ${c.vesselName||"flight"} (keep from auto-delete)`,title:c.starred?"Kept from auto-delete":"Keep from auto-delete",children:a.jsx(Ee,{size:"var(--icon-size-control)",fill:c.starred?"currentColor":"none"})})}),a.jsxs(G,{children:[c.vesselName||Ie,c.tags?.map(M=>a.jsx(qt,{label:M.label,name:!0},M.id)),c.launchName&&a.jsxs(Cr,{children:["launched as ",c.launchName]}),c.evaKerbals&&c.evaKerbals.length>0&&a.jsxs(wr,{children:["EVA: ",c.evaKerbals.join(", ")]}),ar(u,l,L).map(M=>a.jsxs(kr,{children:[a.jsx(Wt,{size:"sm",tone:M.outcome==="Completed"?"go":"nogo",children:M.outcome==="Completed"?"completed":"failed"}),a.jsx("span",{children:M.title??Ie}),a.jsx(Xe,{children:a.jsx(Re,{value:M.validAt,context:{frame:"scet"}})}),a.jsx(Xe,{children:a.jsx(Re,{value:M.deliveredAt,context:{frame:"received"}})})]},`${M.id}:${M.outcome}`)),c.outcome?.kind==="recovered"&&a.jsx(Ze,{$tone:"go",title:fr(c.outcome),children:"recovered"}),c.outcome?.kind==="crashed"&&a.jsx(Ze,{$tone:"nogo",title:`Crashed at ${c.outcome.body} (${c.outcome.situation}) · ${c.outcome.partsLostCount} part(s) lost${c.outcome.kerbalsKilled.length>0?` · KIA: ${c.outcome.kerbalsKilled.join(", ")}`:""}`,children:"crashed"})]}),a.jsx(G,{children:cr(u.launchedAt)}),a.jsx(G,{children:dr(0,u.durationMs)}),a.jsx(G,{children:u.sampleCount.toLocaleString()}),a.jsx(G,{children:u.stillFlying?"Still flying":hr(c.endReason,c.joinedVesselName)}),a.jsx(G,{children:a.jsxs(mr,{children:[a.jsx(vr,{type:"button",$open:x,onClick:()=>T(x?null:c.id),"aria-label":x?"Close graph":"Graph this flight","aria-expanded":x,children:x?"− graph":"＋ graph"}),a.jsx(br,{type:"button",$colour:b,onClick:()=>R(c),"aria-label":`Replay ${c.vesselName||"flight"}`,title:"Replay this mission in the dashboard",children:"▶ replay"}),a.jsx(qe,{type:"button",onClick:()=>void P(c),"aria-label":`Download fixture for ${c.vesselName||"flight"}`,title:"Download as replay fixture (.json)",children:"↓ fixture"}),h===c.id?a.jsxs(xe,{children:[a.jsx(ce,{onClick:()=>void _(u.ids),children:"Delete"}),a.jsx(de,{onClick:()=>m(null),children:"Cancel"})]}):a.jsx(we,{onClick:()=>m(c.id),children:"×"})]})})]}),x&&a.jsx(Je,{$current:!1,children:a.jsxs(G,{colSpan:8,style:{padding:0},children:[a.jsx(dn,{flight:c,onChange:()=>void E()}),a.jsx(Xn,{missionId:c.id,fromUt:c.firstValidUt??c.firstFrameUt??0,toUt:c.lastValidUt??c.lastFrameUt??0})]})})]},c.id)})})]}),a.jsxs(jr,{children:[a.jsx(Mr,{children:k.size>0&&(F?a.jsxs(xe,{children:[a.jsxs("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:["Delete ",k.size," selected flight",k.size===1?"":"s","?"]}),a.jsx(ce,{onClick:()=>void ae(),children:"Delete"}),a.jsx(de,{onClick:()=>N(!1),children:"Cancel"})]}):a.jsxs(a.Fragment,{children:[a.jsxs(Fr,{children:[k.size," selected"]}),a.jsx(qe,{type:"button",onClick:()=>void $(),title:"Download fixtures for the selected flights",children:"↓ download"}),a.jsx(ce,{onClick:()=>N(!0),children:"Delete"}),a.jsx(de,{onClick:()=>I(new Set),children:"Clear"})]}))}),a.jsxs(Nr,{children:[a.jsxs(Er,{title:`Keep the ${ie} most recently launched flights and silently delete the rest. Starred flights are exempt and don't count toward the cap. Runs at app startup and immediately when toggled on.`,children:[a.jsx(ye,{checked:B>0,onChange:u=>void j(u.target.checked)}),a.jsxs("span",{children:["Keep latest ",ie,B===0&&V>0&&a.jsxs(Rr,{children:[" ","(",V," would be deleted)"]})]})]}),v?a.jsxs(xe,{children:[a.jsx("span",{style:{fontSize:"var(--font-size-compact)",color:"var(--color-text-muted)"},children:"Delete all flight history?"}),a.jsx(ce,{onClick:()=>void w(),children:"Clear all"}),a.jsx(de,{onClick:()=>y(!1),children:"Cancel"})]}):a.jsx(Ir,{onClick:()=>y(!0),children:"Clear all"})]})]})]})]})}function pr({missionHistoryEnabled:e,recordAllTopics:t}){const n=f.useSyncExternalStore(cn,Oe,Oe);return a.jsxs(xr,{children:[n.saveFailure&&a.jsxs(Xt,{tone:"nogo",title:"Flight not saved",children:[n.saveFailure.vesselName,": ",n.saveFailure.cause]}),e?n.recording?a.jsxs(yr,{children:["● recording ",n.vesselName??"flight"," (",n.frameCount.toLocaleString()," frames)",t?" · all topics":""]}):a.jsx(We,{children:"Auto-record armed: capture starts the moment a flight begins."}):a.jsx(We,{children:"Mission history is off, enable it in Settings to auto-record."})]})}const Ye=p.span`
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
`,gr=p.div`
  display: flex;
  flex-direction: column;
  min-width: min(500px, 100%);
  /* Graph panels expand in-place, so let the whole thing scroll rather than
     clipping the chart. Horizontal scroll catches narrow viewports where the
     row-action button cluster won't fit even in the wide flight modal. */
  max-height: 80vh;
  max-height: 80dvh;
  overflow: auto;
`,mr=p.div`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
`,vr=p.button`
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
`,qe=p.button`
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
`,br=p.button`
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
`,xr=p.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-section);
  padding-bottom: var(--inset-toolbar-bottom);
  margin-bottom: var(--gap-toolbar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,We=p.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,yr=p.span`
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
`,Sr=p.table`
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
`,wr=p.span`
  display: block;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,kr=p.span`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0 var(--gap-trailing-mark);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
`,Xe=p.span`
  white-space: nowrap;
`,Cr=p.span`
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
`,jr=p.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--gap-section);
  padding: var(--inset-table-footer);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
`,Mr=p.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-height: 24px;
`,Fr=p.span`
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: uppercase;
`,Tr=p.th`
  width: 28px;
  padding: var(--inset-surface);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
`,ye=p.input.attrs({type:"checkbox"})`
  cursor: pointer;
  margin: 0;
`,Ar=p.th`
  width: 24px;
  /* The one cell that cannot take --inset-surface beside Th and ThCheckbox: a
     24px column carrying a star glyph needs more vertical than horizontal. At
     (6,8) the content box is 8px and the glyph clips. */
  padding: var(--inset-table-narrow-header);
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  text-align: center;
`,Nr=p.div`
  display: flex;
  align-items: center;
  gap: var(--gap-section);
`,Er=p.label`
  display: inline-flex;
  align-items: center;
  gap: var(--gap-related);
  font-size: var(--font-size-compact);
  color: var(--color-text-muted);
  cursor: pointer;
  user-select: none;
`,Rr=p.span`
  color: var(--color-nogo-muted);
`,Ir=p.button`
  background: none;
  border: var(--border-width-hairline) solid var(--color-border-strong);
  color: var(--color-text-dim);
  cursor: pointer;
  font-size: var(--font-size-compact);
  padding: var(--inset-control);
  border-radius: var(--radius-regular);
  &:hover { color: var(--color-tag-red-fg); border-color: var(--color-nogo-muted); }
`;function zr(){return typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`mission-${Date.now()}-${Math.random().toString(36).slice(2,8)}`}function Lr(e){const t={arrived:0};for(const n of e){const r=JSON.parse(n);if(typeof r!="object"||r===null){t.arrived+=1;continue}if(Reflect.get(r,"carried")===!0)continue;t.arrived+=1;const o=Reflect.get(r,"meta");if(typeof o!="object"||o===null)continue;const s=Reflect.get(o,"deliveredAt");if(typeof s!="number")continue;t.firstDeliveredAt=Math.min(t.firstDeliveredAt??s,s),t.lastDeliveredAt=Math.max(t.lastDeliveredAt??s,s);const i=Reflect.get(o,"validAt");typeof i=="number"&&(t.firstValidAt=Math.min(t.firstValidAt??i,i),t.lastValidAt=Math.max(t.lastValidAt??i,i))}return t}function Yo(e){const{fixture:t}=e;if(t.frames.length===0)return null;const n=t.span??Lr(t.frames);if(n.arrived===0)return null;const r=n.firstDeliveredAt??0,o=Math.max(0,n.lastDeliveredAt??0),{firstValidAt:s,lastValidAt:i}=n;return{meta:{id:e.id??zr(),...e.flightId===void 0?{}:{flightId:e.flightId},vesselName:e.vesselName||"Unnamed vessel",...e.launchName&&e.launchName!==e.vesselName?{launchName:e.launchName}:{},launchedAt:e.launchedAt,firstFrameUt:r,lastFrameUt:o,...s!==void 0&&i!==void 0?{firstValidUt:s,lastValidUt:i}:{},frameCount:t.frames.length,...e.endReason===void 0?{}:{endReason:e.endReason},...e.evaKerbals?.length?{evaKerbals:[...e.evaKerbals]}:{},...e.joinedVesselId===void 0?{}:{joinedVesselId:e.joinedVesselId},...e.joinedVesselName===void 0?{}:{joinedVesselName:e.joinedVesselName},...e.tags?.length?{tags:e.tags.map(d=>({...d}))}:{}},fixture:t}}const qo=16*1024*1024,Wo=60;function Or(e,t){const n=[e.firstValidUt,t.firstValidUt].filter(o=>o!==void 0),r=[e.lastValidUt,t.lastValidUt].filter(o=>o!==void 0);return{...e,vesselName:t.vesselName,launchName:t.launchName,firstFrameUt:Math.min(e.firstFrameUt,t.firstFrameUt),lastFrameUt:Math.max(e.lastFrameUt,t.lastFrameUt),...n.length===0?{}:{firstValidUt:Math.min(...n)},...r.length===0?{}:{lastValidUt:Math.max(...r)},frameCount:e.frameCount+t.frameCount,...t.endReason===void 0?{}:{endReason:t.endReason},...t.evaKerbals===void 0?{}:{evaKerbals:t.evaKerbals},...t.joinedVesselId===void 0?{}:{joinedVesselId:t.joinedVesselId},...t.joinedVesselName===void 0?{}:{joinedVesselName:t.joinedVesselName},...t.tags===void 0?{}:{tags:t.tags}}}const Ur=new ot({name:"MissionHistorySource full-history rebuilds/min",threshold:20,windowMs:6e4,unit:"rebuilds"});class Jo{constructor(t){this.missionStore=t}id="missionHistory";name="Mission History";status="connected";flightListSubscribers=new $t;historyCache=new Map;changesInOrder=new Map;continuations=new Map;async settled(){this.changesInOrder.size!==0&&await Promise.all([...this.changesInOrder.values()])}async connect(){await this.pruneToKeepCount()}disconnect(){}schema(){return ht()}subscribe(t,n){return()=>{}}onStatusChange(t){return()=>{}}configSchema(){return[]}configure(t){}getConfig(){return{}}async queryRange(t,n,r,o){if(!o)return{t:[],v:[]};const s=It(t);if(!s)return{t:[],v:[]};const i=await this.getFullHistoryStore(o);if(!i)return{t:[],v:[]};const l=i.isProcessorTopic(s)?i.sampleProcessorRange(s,n,r):i.sampleRange(s,n,r);return l?{t:l.map(d=>d.validAt),v:l.map(d=>d.payload)}:{t:[],v:[]}}async listFlights(){return this.changesInOrder.size>0&&await this.settled(),(await this.missionStore.listMissions()).map(ne)}async findMissionForFlight(t){return await this.settled(),(await this.missionStore.listMissions()).find(r=>r.flightId===t)??null}async getFlight(t){const n=await this.missionStore.getMissionMeta(t);return n?ne(n):null}async saveMission(t){await this.missionStore.saveMission(t),this.flightListSubscribers.fire(),await this.pruneToKeepCount(t.meta.id)}async saveContractFinish(t){await this.missionStore.saveContractFinish(t),this.flightListSubscribers.fire()}listContractFinishes(){return this.missionStore.listContractFinishes()}async saveMissionPart(t,n,r){let o=t.id;await this.inOrder(t.id,async()=>{const s=await this.continuationOf(t);if(s){o=s.into.id,await this.missionStore.saveMissionPart(Or(s.into,t),s.firstPart+n,r);return}await this.missionStore.saveMissionPart(t,n,r)}),this.historyCache.delete(o),this.flightListSubscribers.fire(),await this.pruneToKeepCount(o)}async continuationOf(t){if(this.continuations.has(t.id))return this.continuations.get(t.id)??null;const n=t.flightId===void 0?void 0:(await this.missionStore.listMissions()).find(o=>o.flightId===t.flightId&&o.id!==t.id),r=n?{into:n,firstPart:n.partCount??1}:null;return this.continuations.set(t.id,r),r}async pruneToKeepCount(t){const n=at();if(!(n<=0))try{await this.pruneFlightsKeepLatest({keepCount:n,keepId:t})}catch(r){ze.warn("[MissionHistorySource] keep latest could not prune",{err:String(r)})}}async exportFlight(t){return(await this.missionStore.getMissionFixture(t))?.fixture??{frames:[]}}async saveFlightPrediction(t,n){await this.missionStore.saveMissionPrediction(t,n)}async getFlightPrediction(t){return this.missionStore.getMissionPrediction(t)}async deleteFlight(t){await this.missionStore.deleteMission(t),this.historyCache.delete(t),this.flightListSubscribers.fire()}async clearAllFlights(){await this.missionStore.clearAllMissions(),this.historyCache.clear(),this.flightListSubscribers.fire()}async setFlightStarred(t,n){const r=await this.missionStore.getMissionMeta(t);!r||!!r.starred===n||(await this.missionStore.updateMissionMeta(t,{starred:n}),this.flightListSubscribers.fire())}async setFlightEndReason(t,n,r,o){await this.inOrder(t,async()=>{const s=this.continuations.get(t)?.into.id??t,i=await this.missionStore.getMissionMeta(s);if(!i){ze.warn("[MissionHistorySource] end reason for a mission not stored",{id:t});return}i.endReason===void 0&&(await this.missionStore.updateMissionMeta(s,{endReason:n,...o===void 0?{}:{joinedVesselId:o},...r===void 0?{}:{joinedVesselName:r}}),this.flightListSubscribers.fire())})}inOrder(t,n){const r=this.changesInOrder.get(t),o=r?r.then(n,n):n(),s=o.catch(()=>{});return this.changesInOrder.set(t,s),s.then(()=>{this.changesInOrder.get(t)===s&&this.changesInOrder.delete(t)}),o}async reopenFlight(t){await this.missionStore.updateMissionMeta(this.continuations.get(t)?.into.id??t,{endReason:void 0,joinedVesselId:void 0,joinedVesselName:void 0}),this.flightListSubscribers.fire()}async addChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const s={id:n.id??(typeof crypto<"u"&&crypto.randomUUID?crypto.randomUUID():`ch-${Date.now()}-${Math.random().toString(36).slice(2,8)}`),label:n.label,startMs:n.startMs,endMs:n.endMs},i=[...r.chapters??[],s];return await this.missionStore.updateMissionMeta(t,{chapters:i}),this.flightListSubscribers.fire(),ne({...r,chapters:i})}async updateChapter(t,n,r){const o=await this.missionStore.getMissionMeta(t);if(!o)return null;const s=(o.chapters??[]).map(i=>i.id===n?{...i,...r}:i);return await this.missionStore.updateMissionMeta(t,{chapters:s}),this.flightListSubscribers.fire(),ne({...o,chapters:s})}async removeChapter(t,n){const r=await this.missionStore.getMissionMeta(t);if(!r)return null;const o=(r.chapters??[]).filter(s=>s.id!==n);return await this.missionStore.updateMissionMeta(t,{chapters:o}),this.flightListSubscribers.fire(),ne({...r,chapters:o})}async pruneFlightsKeepLatest(t){const n=await this.missionStore.pruneMissionsKeepLatest(t);for(const r of n)this.historyCache.delete(r);return n.length>0&&this.flightListSubscribers.fire(),n}onFlightListChange(t){return this.flightListSubscribers.add(t)}evictFullHistoryStore(t){t?this.historyCache.delete(t):this.historyCache.clear()}async getFullHistoryStore(t){const n=this.historyCache.get(t);if(n)return n;const r=(async()=>{const o=await this.missionStore.getMissionFixture(t);if(!o)throw new Error(`mission fixture not found: ${t}`);return Ur.record(),Kt(o.fixture)})();this.historyCache.set(t,r);try{return await r}catch{this.historyCache.delete(t);return}}}function ne(e){const t=Math.max(0,(e.lastFrameUt-e.firstFrameUt)*1e3);return{id:e.id,vesselName:e.vesselName,launchName:e.launchName,launchedAt:e.launchedAt,lastSampleAt:e.launchedAt+t,lastMissionTime:e.lastFrameUt-e.firstFrameUt,sampleCount:e.frameCount,starred:e.starred,chapters:e.chapters,outcome:void 0,endReason:e.endReason,evaKerbals:e.evaKerbals,joinedVesselId:e.joinedVesselId,joinedVesselName:e.joinedVesselName,tags:e.tags,firstFrameUt:e.firstFrameUt,lastFrameUt:e.lastFrameUt,firstValidUt:e.firstValidUt,lastValidUt:e.lastValidUt}}const Pr="bodies.texture.",$r=/^[A-Za-z0-9_-]$/;function Dr(e){let t="";for(const n of new TextEncoder().encode(e)){const r=String.fromCharCode(n);t+=$r.test(r)?r:`%${n.toString(16).toUpperCase().padStart(2,"0")}`}return Pr+t}const Vr=new ot({name:"Body maps received/sec",threshold:10,windowMs:1e3,unit:"maps"}),Qe=new Map;function Br(e,t){const n=Qe.get(e);if(n?.png===t)return n.url;Vr.record(),n&&URL.revokeObjectURL(n.url);const r=t,o=URL.createObjectURL(new Blob([r],{type:"image/png"}));return Qe.set(e,{png:t,url:o}),o}function Xo(e){const t=zt(),n=e?Dr(e):void 0,[r,o]=f.useState(void 0);if(f.useEffect(()=>{if(!(!t||!n))return t.subscribe(n,s=>{const i=Array.isArray(s)?s[0]:void 0;o({topic:n,url:i instanceof Uint8Array&&i.byteLength>0?Br(n,i):null})})},[t,n]),!(!n||!r||r.topic!==n))return r.url}function gt(e){const t=new Set(e.parts.map(o=>Number(o.id))),n=e.parts.map(_r),r=n.find(o=>o.parentFlightId==null)??n.find(o=>!t.has(o.parentFlightId));for(const o of n)o.parentFlightId!=null&&!t.has(o.parentFlightId)&&(o.parentFlightId=r&&r!==o?r.flightId:null);return{topologySeq:e.parts.length,rootFlightId:r?r.flightId:0,parts:n}}function Ce(e){return e?[e.x.magnitude,e.y.magnitude,e.z.magnitude]:void 0}function _r(e){return{flightId:Number(e.id),persistentId:Number(e.id),parentFlightId:e.parentId!=null?Number(e.parentId):null,fuelLineTarget:e.fuelLineTargetId!=null?Number(e.fuelLineTargetId):null,name:e.name,title:e.title,manufacturer:"",category:e.category,categoryOrdinal:e.categoryOrdinal??null,inverseStage:e.inverseStage??null,crewCapacity:0,maxTemp:e.maxTemp?.magnitude??null,crashTolerance:0,dryMass:e.dryMass?.magnitude??null,orgPos:[U(e.position.x),U(e.position.y),U(e.position.z)],up:Ce(e.up),forward:Ce(e.forward),bounds:{size:{x:U(e.bounds.size.x),y:U(e.bounds.size.y),z:U(e.bounds.size.z)},center:e.bounds.center?{x:U(e.bounds.center.x),y:U(e.bounds.center.y),z:U(e.bounds.center.z)}:void 0},shape:e.shape??void 0,shapePoses:Kr(e.shapePoses),fairing:Hr(e.fairing),modules:e.modules,isPowerRelated:e.isPowerRelated}}function Kr(e){if(!(!e||e.length===0))return e.map(({mesh:t,shown:n,transform:r})=>r&&r.length===12?{mesh:t,shown:n,transform:r.map(o=>o.magnitude)}:{mesh:t,shown:n})}function Hr(e){if(!e)return;const t=Ce(e.axis)??[0,0,0],n=e.rings.map(U),r=[];for(let o=0;o+1<n.length;o+=2)r.push({h:n[o],r:n[o+1]});return{pivot:{x:U(e.pivot.x),y:U(e.pivot.y),z:U(e.pivot.z)},axis:{x:t[0],y:t[1],z:t[2]},rings:r}}function Gr(e){return e.currentTemp==null?null:{temperature:Le(e.currentTemp.magnitude),maxTemperature:e.maxTemp==null?null:Le(e.maxTemp.magnitude),temperatureK:e.currentTemp.magnitude,maxTemperatureK:e.maxTemp?.magnitude??null}}function Yr(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),Gr(n));return t}function qr(e){const t={};for(const[n,r]of Object.entries(e.resources))t[n]={amount:r.amount?.magnitude??null,maxAmount:r.maxAmount?.magnitude??null,...r.flow!=null?{flow:r.flow.magnitude}:{},...r.nominalFlow!=null?{nominalFlow:r.nominalFlow.magnitude}:{},...r.unratedProcess===!0?{unratedProcess:!0}:{}};return t}function mt(e){const t=new Map;if(!e)return t;for(const n of e.parts)t.set(Number(n.id),qr(n));return t}function Wr(e){return{type:e.type,state:e.state,...e.tracking!=null?{tracking:e.tracking}:{},...e.flameout!=null?{flameout:e.flameout}:{}}}function Jr(e){if(e.moduleStates!=null)return{seq:e.moduleStates.length,modules:e.moduleStates.map(Wr)}}function Xr(e){const t=new Map;if(!e)return t;for(const n of e.parts){const r=Jr(n);r&&t.set(Number(n.id),r)}return t}function U(e){return e.magnitude}function vt(e){return Array.from(new TextEncoder().encode(e),t=>/[A-Za-z0-9_-]/.test(String.fromCharCode(t))?String.fromCharCode(t):`%${t.toString(16).toUpperCase().padStart(2,"0")}`).join("")}function Zo(e,t){return`spaceCenter.craft.${e}.${vt(t)}.parts`}function Qo(e,t){const n=vt(t),r=je(`spaceCenter.craft.${e}.${n}.parts`),o=r.state==="observed"||r.state==="held"?r.value:void 0;return f.useMemo(()=>{if(!o)return;const s=Lt("CraftFileParts",structuredClone(o));return{topology:gt(s),resourcesByFlightId:mt(s)}},[o])}const Zr=[];function Qr(e){const t=[ge(e.dvRadial,0),ge(e.dvNormal,0),ge(e.dvPrograde,0)];return{id:e.id,UT:e.ut.magnitude,deltaV:t,frame:e.frame??null,deltaVMagnitude:e.dvTotal?.magnitude??Math.hypot(t[0],t[1],t[2]),deltaVRemaining:e.dvRemaining??null,ignitionUt:e.ignitionUt?.magnitude??null,cutoffUt:e.cutoffUt?.magnitude??null,orbitPatches:e.patches??[]}}function es(){const e=je("vessel.maneuver"),t=e.state==="observed"||e.state==="held"?e.value.nodes:void 0;return f.useMemo(()=>!Array.isArray(t)||t.length===0?Zr:t.map(Qr),[t])}const eo="parts.shape.";function to(e){return`${eo}${e}`}function no(e){const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}function et(e){const t=no(e),n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=new Uint16Array(t.byteLength>>1);for(let o=0;o<r.length;o++)r[o]=n.getUint16(o*2,!0);return r}function ro(e){const t=[];for(const n of e.meshes){const r=et(n.positions),o=et(n.indices),s=[n.min.x,n.min.y,n.min.z],i=[n.max.x,n.max.y,n.max.z],l=new Float32Array(r.length-r.length%3);for(let h=0;h<l.length;h++){const m=h%3;l[h]=s[m]+r[h]/65535*(i[m]-s[m])}const d=l.length/3;o.length%3!==0||o.some(h=>h>=d)||t.push({key:n.key,shown:n.shown,positions:l,indices:o,sourceTriangles:n.sourceTriangles})}return{name:e.name,variant:e.variant??null,meshes:t}}const tt=new Map;function oo(e,t){const n=tt.get(e);if(n&&n.wire===t)return n.shape;const r=ro(t);return tt.set(e,{wire:t,shape:r}),r}function ts(e){const t=je(to(e)),n=t.state==="observed"||t.state==="held"?t.value:void 0;return f.useMemo(()=>n?oo(e,n):void 0,[e,n])}function ns(e){const t=Me("vessel.parts"),n=t.state==="observed"||t.state==="held"?t.value:void 0,r=f.useMemo(()=>Yr(n),[n]),o=f.useMemo(()=>mt(n),[n]),s=f.useMemo(()=>Xr(n),[n]),i=[...e].sort((l,d)=>l-d).join(",");return f.useMemo(()=>{const l=i.length===0?[]:i.split(",").map(Number),d=new Map;for(const h of l)d.set(h,{thermal:r.get(h)??null,resources:o.get(h)??{},partState:s.get(h)});return d},[i,r,o,s])}const nt=Object.freeze({status:"none"}),so={t:[],readings:[]};function bt(e){return e==="recorded"||e==="last-before-blackout"?e:void 0}function ao(e){return e!==null&&typeof e=="object"&&"magnitude"in e}function io(e,t){if(ao(e))return{value:e,...t};if(typeof e=="number")return{value:Ot(t.lo.unit,e),...t}}function lo(e){const t=jn(e);if(t===void 0)return so;const n=new Map;for(const s of e.spans??[]){const i=bt(s.status);if(i!==void 0)for(let l=s.from;l<=s.to;l++)n.set(l,i)}let r;const o=e.t.map((s,i)=>{const l=he("ut",s),d=t.payloads[i],h=t.modelled.get(i);if(h!==void 0){const v={status:"available",modelled:d,atUt:l,beyondReceived:!0,basis:h.basis,band:h.band?io(d,h.band):void 0};return r===void 0?{state:"pending",reckoning:v}:{state:"held",value:r.payload,asOfUt:r.at,grade:"held",reckoning:v}}r={payload:d,at:l};const m=n.get(i);return m!==void 0?{state:"held",value:d,asOfUt:l,grade:m,reckoning:nt}:{state:"observed",value:d,atUt:l,reckoning:nt}});return{t:e.t,readings:o,basis:e.basis,breaks:e.breaks,bridges:e.bridges,windowEndAt:e.windowEndAt,interpolation:e.interpolation,...e.spread?{spread:e.spread}:{}}}function rs(e,t,n,r){const o=Fe(en(e),t,n,r);return f.useMemo(()=>lo(o),[o])}function co(e,t,n,r){if(r===void 0)return null;if(t!==null&&t.status===r)return t.to=n,t;const o={from:n,to:n,status:r};return e.push(o),o}function uo(e,t,n,r,o){if(r===void 0)return null;if(t!==null&&t.basis===r&&t.bandKind===o?.kind)return t.to=n,o!==void 0&&(t.bandLo?.push(o.lo),t.bandHi?.push(o.hi)),t;const s=o!==void 0?{from:n,to:n,basis:r,bandLo:[o.lo],bandHi:[o.hi],bandKind:o.kind}:{from:n,to:n,basis:r};return e.push(s),s}function ho(e){const t=J(e);return typeof t=="number"?t:Number.NaN}function fo(e){const[t,n]=ut(e?.lo,e?.hi);if(!(e===void 0||t===void 0||n===void 0))return{lo:t,hi:n,kind:e.kind}}function os(e){const t=[],n=[];let r;const o={t:[],v:[],basis:e.basis,breaks:[],spans:t,reckoned:n,bridges:[],windowEndAt:e.windowEndAt,interpolation:e.interpolation},s=new Set(e.breaks??[]),i=new Map((e.bridges??[]).map(v=>[v.to,v])),l=new Map;let d=null,h=null,m=!1;for(let v=0;v<e.t.length;v++){s.has(v)&&(m=!0);const y=e.readings[v],F=y.reckoning.status==="available"?y.reckoning:void 0,N=ho(F?F.modelled:y.value);if(Number.isNaN(N))continue;const S=o.t.length,T=m&&S>0;T&&o.breaks.push(S),m=!1,l.set(v,S);const k=i.get(v);k!==void 0&&!T&&l.get(v-1)===S-1&&k.v.every(Number.isFinite)&&o.bridges.push({...k,to:S}),o.t.push(e.t[v]),o.v.push(N),e.spread&&(r??={lo:[],hi:[]},r.lo.push(e.spread.lo[v]),r.hi.push(e.spread.hi[v]));const I=F===void 0&&y.state==="held"?bt(y.grade):void 0;d=co(t,d,S,I),h=uo(n,h,S,F?.basis,fo(F?.band))}return r&&(o.spread=r),o}function ss(){const e=st(),t=f.useCallback(r=>e?e.subscribeFrame(r):()=>{},[e]),n=f.useCallback(()=>e?.clock.getEpoch(),[e]);return f.useSyncExternalStore(t,n,n)}let Se=0;const rt=new WeakMap;function po(e){const t=e.clock.getEpoch(),n=rt.get(e);return n?.epoch===t?n.key:(Se+=1,rt.set(e,{epoch:t,key:Se}),Se)}function as(){const e=st(),t=f.useCallback(r=>e?e.subscribeFrame(r):()=>{},[e]),n=f.useCallback(()=>e?po(e):void 0,[e]);return f.useSyncExternalStore(t,n,n)}function is(){const e=Me("vessel.parts"),t=e.state==="observed"||e.state==="held"?e.value:void 0;return f.useMemo(()=>t?gt(t):void 0,[t])}const go=new Set(["vessel.flight","vessel.orbit","vessel.propulsion","vessel.resources"]);function mo(e){return ee(e.split(".")[0])}function ls(e,t=new Set(te())){const n=Ut(e.topic);if(t.has(e.topic)){const o=e.topic.split(".").slice(1).join("."),s=n??(o===""?void 0:ee(o)),i=s===void 0?e.label:`${s} › ${e.label}`,l=mo(e.topic);return{group:l,label:i,summary:`${l} › ${i}`,common:!1}}const r=n??ee(e.topic);return{group:r,label:e.label,summary:`${r} › ${e.label}`,common:go.has(e.topic)}}export{Wo as $,ls as A,Pr as B,Po as C,Uo as D,cn as E,Go as F,Xo as G,Qo as H,Do as I,Jn as J,ts as K,ns as L,Jo as M,Ho as N,rs as O,eo as P,Fe as Q,it as R,ss as S,as as T,ft as U,is as V,Vo as W,Bo as X,Yo as Y,Or as Z,qo as _,re as a,mt as b,nn as c,gt as d,ut as e,Dr as f,Xr as g,vt as h,Zo as i,ro as j,oo as k,Oe as l,Ko as m,pe as n,ht as o,_o as p,ee as q,Yn as r,Wn as s,to as t,es as u,os as v,J as w,ho as x,on as y,$o as z};
