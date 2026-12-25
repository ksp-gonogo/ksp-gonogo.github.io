import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import w,{css as C,createGlobalStyle as mc,keyframes as dr}from"./ext-styled-components-DeiMR9EC.js";import{r as p,R as Cn}from"./ext-react-C0MU9AHG.js";import{h as Ls,l as vc}from"./logger-2_QM1wvD.js";import{v as De,g3 as Tt,ex as At,g7 as Is,e_ as ca,e5 as xc,es as Ps,aW as bc}from"./provider-arc-D3QwSZNf.js";import{aW as yc}from"./ksp-enum-names-DP038EKo.js";import{R as wc,d as zn,H as kc,e as Fs,ah as $c,a9 as _c}from"./use-command-djpRXmxn.js";import{$ as jc,a0 as Sc,T as je,t as Mc,_ as Ec,r as io,N as Xo,d as Os,a1 as Ac,a2 as Rc,c as Ns,M as ur,q as hr,a3 as fr,a4 as Tc,a5 as Cc,a6 as Lc,a7 as Ds,a8 as Ic,a9 as Pc,aa as zs,z as Fc,B as da,ab as Oc,ac as Nc,ad as Dc,ae as zc,af as Bc,V as Bt,G as Hc,i as Bs,X as Wc,I as Hs,ag as Uc,S as Ws,ah as Us,O as ua,f as ha,s as Eo,A as on,ai as fa,aj as Xc,ak as Gc,w as Yc}from"./contributionsRead-e0MBhjEa.js";import{r as Xs}from"./ext-react-dom-DVisZhm3.js";import"./use-transmissions-4QXgod-h.js";import"./provider-patches-DrwnWP4E.js";import{gridToPixels as qc}from"./ext-ui-kit-grid-CYQFMmYG.js";const E1={colors:{text:{primary:"var(--color-text-primary)",muted:"var(--color-text-muted)",dim:"var(--color-text-dim)",faint:"var(--color-text-faint)",inverse:"var(--color-text-inverse)"},surface:{app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"},border:{subtle:"var(--color-border-subtle)",strong:"var(--color-border-strong)"},accent:{fg:"var(--color-accent-fg)",bg:"var(--color-accent-bg)"},focus:"var(--color-focus)",palette:{go1:"var(--status-go-1)",go2:"var(--status-go-2)",go3:"var(--status-go-3)",go4:"var(--status-go-4)",nogo1:"var(--status-nogo-1)",nogo2:"var(--status-nogo-2)",nogo3:"var(--status-nogo-3)",warn1:"var(--status-warn-1)",warn2:"var(--status-warn-2)",warn3:"var(--status-warn-3)",warn4:"var(--status-warn-4)",info1:"var(--status-info-1)",onFill:"var(--status-on-fill)"},tag:{blueFg:"var(--color-tag-blue-fg)",blueBg:"var(--color-tag-blue-bg)",blueBorder:"var(--color-tag-blue-border)",purpleFg:"var(--color-tag-purple-fg)",purpleBg:"var(--color-tag-purple-bg)",purpleBorder:"var(--color-tag-purple-border)",yellowFg:"var(--color-tag-yellow-fg)",yellowBg:"var(--color-tag-yellow-bg)",yellowBorder:"var(--color-tag-yellow-border)",darkBrownBg:"var(--color-tag-dark-brown-bg)",darkBrownBorder:"var(--color-tag-dark-brown-border)",cyanFg:"var(--color-tag-cyan-fg)",orangeFg:"var(--color-tag-orange-fg)",redFg:"var(--color-tag-red-fg)"},marker:{prograde:"var(--color-marker-prograde)",normal:"var(--color-marker-normal)",radial:"var(--color-marker-radial)",maneuver:"var(--color-marker-maneuver)",target:"var(--color-marker-target)"},shadow:"var(--color-shadow)",scrim:"var(--color-scrim)",imagery:{ksc:"var(--color-imagery-ksc)",launchSite:"var(--color-imagery-launch-site)",contract:"var(--color-imagery-contract)",anomaly:"var(--color-imagery-anomaly)",other:"var(--color-imagery-other)"},highlight:"var(--color-highlight)",alarm:{set:"var(--color-alarm-set)",arm:"var(--color-alarm-arm)",fire:"var(--color-alarm-fire)",notice:"var(--color-alarm-notice)",offline:"var(--color-alarm-offline)",overlay:"var(--color-alarm-overlay)"},poll:{go:"var(--color-poll-go)",noGo:"var(--color-poll-no-go)",abort:"var(--color-poll-abort)",none:"var(--color-poll-none)"},diagram:{orbitBurn:"var(--color-diagram-orbit-burn)",orbitRetro:"var(--color-diagram-orbit-retro)",atmosphereOxygen:"var(--color-diagram-atmosphere-oxygen)",atmosphereInert:"var(--color-diagram-atmosphere-inert)",encounter:"var(--color-diagram-encounter)",flyby:"var(--color-diagram-flyby)",impact:"var(--color-diagram-impact)",depthAbove:"var(--color-diagram-depth-above)",depthLevel:"var(--color-diagram-depth-level)",depthBelow:"var(--color-diagram-depth-below)",dockingMisaligned:"var(--color-diagram-docking-misaligned)",signalLive:"var(--color-diagram-signal-live)",danger:"var(--color-diagram-danger)",power:"var(--color-diagram-power)"},data:["var(--color-data-1)","var(--color-data-2)","var(--color-data-3)","var(--color-data-4)","var(--color-data-5)","var(--color-data-6)","var(--color-data-7)","var(--color-data-8)","var(--color-data-9)","var(--color-data-10)","var(--color-data-11)","var(--color-data-12)","var(--color-data-13)","var(--color-data-14)","var(--color-data-15)","var(--color-data-16)","var(--color-data-17)","var(--color-data-18)","var(--color-data-19)","var(--color-data-20)","var(--color-data-21)","var(--color-data-22)","var(--color-data-23)","var(--color-data-24)"]},typography:{family:{mono:"var(--font-family-mono)"},size:{xs:"var(--font-size-xs)",sm:"var(--font-size-sm)",base:"var(--font-size-base)",lg:"var(--font-size-lg)"},microSize:"var(--font-size-2xs)",lineHeight:{flush:"var(--line-height-flush)",tight:"var(--line-height-tight)",body:"var(--line-height-body)",prose:"var(--line-height-prose)"},weight:{semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-bold)"},iconSize:{control:"var(--icon-size-control)",standalone:"var(--icon-size-standalone)"}},radius:{regular:"var(--radius-regular)",floating:"var(--radius-floating)",displayFrame:"var(--radius-display-frame)",displayFrameAside:"var(--radius-display-frame-aside)",pill:"var(--radius-pill)",banner:"var(--radius-banner)"},space:{hair:"var(--space-hair)",2:"var(--space-2)",4:"var(--space-4)",6:"var(--space-6)",8:"var(--space-8)",10:"var(--space-10)",12:"var(--space-12)",16:"var(--space-16)",24:"var(--space-24)"},sizes:{controlHeight:"var(--control-height)",fab:"var(--fab-size)"},density:{related:{comfortable:"var(--gap-related-comfortable)",compact:"var(--gap-related-compact)",dense:"var(--gap-related-dense)",packed:"var(--gap-related-packed)"},section:{comfortable:"var(--gap-section-comfortable)",compact:"var(--gap-section-compact)"},panelGutter:"var(--gutter-panel)",screenGutter:"var(--gutter-screen)"},floating:{padding:"var(--inset-floating)"},borderWidth:{hairline:"var(--border-width-hairline)",strong:"var(--border-width-strong)"},motion:{standard:"var(--ease-standard)",emphasis:"var(--ease-emphasis)"}};function A1({children:e,layout:t="inline",...n}){return s.jsx(Kc,{$layout:t,...n,children:e})}const Vc={inline:C``,fill:C`
    width: 100%;
    height: 100%;
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: var(--inset-empty-state);
  `},Kc=w.div`
  color: var(--color-text-muted);
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.04em * var(--tracking-scale));

  ${({$layout:e})=>Vc[e]}
`,Oe={neutral:"var(--color-neutral-text)",info:"var(--color-info-text)",go:"var(--color-go-text)",caution:"var(--color-caution-text)",warn:"var(--color-warn-text)",nogo:"var(--color-nogo-text)",offline:"var(--color-offline-text)"},he={neutral:"var(--color-neutral-mark)",info:"var(--color-info-mark)",go:"var(--color-go-mark)",caution:"var(--color-caution-mark)",warn:"var(--color-warn-mark)",nogo:"var(--color-nogo-mark)",offline:"var(--color-offline-mark)"},Xn={neutral:"var(--color-neutral-status)",info:"var(--color-info-status)",go:"var(--color-go-status)",caution:"var(--color-caution-status)",warn:"var(--color-warn-status)",nogo:"var(--color-nogo-status)",offline:"var(--color-offline-status)"},pr={neutral:"var(--color-neutral-on-status)",info:"var(--color-info-on-status)",go:"var(--color-go-on-status)",caution:"var(--color-caution-on-status)",warn:"var(--color-warn-on-status)",nogo:"var(--color-nogo-on-status)",offline:"var(--color-offline-on-status)"},vn={neutral:"neutral",info:"info",go:"nominal",caution:"caution",warn:"warning",nogo:"critical",offline:"offline"};function R1(e){return e==="neutral"?"var(--color-border-subtle)":he[e]}function T1(e){const t=pr[e];return`
  background: ${Xn[e]};
  color: ${t};
  --color-neutral-text: ${t};
  --color-text-primary: ${t};
  --color-text-muted: ${t};
  --color-text-dim: ${t};
  --color-text-faint: ${t};
`}function Zc(){const e=Sc();return{register:e.register,update:e.update,subscribe:e.subscribe,getActiveHandles:e.getSnapshot}}const lo=jc(Zc),C1=lo.Context;function Qc({children:e}){return s.jsx(lo.Provider,{children:s.jsx(Jc,{children:e})})}function Jc({children:e}){const t=lo.useStore();return s.jsx(wc.Provider,{value:t,children:e})}const gr=lo.useStore,ed=()=>()=>{},td=[],pa=()=>td;function nd(){const e=gr();return p.useSyncExternalStore(e?e.subscribe:ed,e?e.getActiveHandles:pa,e?e.getActiveHandles:pa)}const un=new WeakMap,Go=new WeakMap;function ga(e){for(const t of Go.get(e)??[])t()}function od(e){return un.set(e,(un.get(e)??0)+1),ga(e),()=>{un.set(e,(un.get(e)??1)-1),ga(e)}}function Gs(){const e=gr();return p.useSyncExternalStore(t=>{if(!e)return()=>{};const n=Go.get(e)??new Set;return Go.set(e,n),n.add(t),()=>n.delete(t)},()=>e!==null&&(un.get(e)??0)>0,()=>!1)}const Dt={muted:"var(--color-text-muted)",faint:"var(--color-text-faint)"},rd={color:Dt.faint,"--color-neutral-text":Dt.faint,"--color-text-primary":Dt.faint,"--color-text-muted":Dt.faint,"--color-text-dim":Dt.faint};function L1(){return Object.entries(rd).map(([e,t])=>`${e}: ${t};`).join(`
`)}const ad={regular:C`
    font-weight: 400;
  `,semibold:C`
    font-weight: var(--font-weight-semibold);
  `},sd={xs:C`
    font-size: var(--font-size-compact);
  `,sm:C`
    font-size: var(--font-size-value);
  `,base:C`
    font-size: var(--font-size-prose);
  `,lg:C`
    font-size: var(--font-size-figure);
  `};function id({tone:e="neutral",level:t,spaced:n=!1,size:o,weight:r,children:a,...i}){return s.jsx(ld,{$color:e==="neutral"&&t!==void 0?Dt[t]:Oe[e],$spaced:n,$size:o,$weight:r,...i,children:a})}const ld=w.span`
  font-variant-numeric: tabular-nums;
  color: ${({$color:e})=>e};
  ${({$size:e})=>e&&sd[e]}
  ${({$weight:e})=>e&&ad[e]}
  ${({$spaced:e})=>e&&"margin-left: var(--gap-lead-figure);"}
`,ma=e=>je(e),cd=e=>e.isFinite()&&e.greaterThan(De("s",1))?je(De("s",Math.round(e.in("s").valueOf())),{decimals:0}):je(e),pt={contact:{"in-contact":()=>"In contact","loss-in":e=>`LOS in ${ma(e)}`,"back-in":e=>`No contact, back in ${ma(e)}`,none:e=>e==="unpowered"?"No contact, no electric charge aboard":"No contact"},delay:{held:e=>`${cd(e)} signal delay`,absent:()=>"no signal path"},arrival:{expected:"Expected to arrive","likely-lost":"Likely lost"},sends:{now:()=>"Sends now",held:(e,t)=>t===void 0?`Held until ${je(e)}`:`Held until ${je(e)}, arrives ${je(t)}`}};function Ys(e){const{contact:t}=e,n=t.kind==="loss-in"||t.kind==="back-in"?pt.contact[t.kind](t.seconds):t.kind==="none"?pt.contact.none(t.reason):pt.contact[t.kind](),o=e.signalDelay===void 0?pt.delay.absent():pt.delay.held(e.signalDelay),r=e.sends==="now"&&e.arrival==="expected"?pt.sends.now():e.sends==="held"&&e.heldUntilUt!==void 0?pt.sends.held(e.heldUntilUt,e.arrivesUt):pt.arrival[e.arrival];return`${n} · ${o}
${r}`}function qs(e){if(e!==void 0)return e.arrival==="likely-lost"?"at-risk":e.sends==="held"?"held":void 0}function gt(e,t){return je({magnitude:e,unit:t})}function dd(e,t){const{limit:n,actual:o,unit:r}=t;if(n==null||o==null)return null;switch(e){case At.LimitReached:{const a=ud(t.quantity),i=`${gt(o,r)} of ${gt(n,r)}`;return t.facilityName?`the ${t.facilityName} holds ${i} ${a}`:`it holds ${i} ${a}`}case At.AlreadyAtMaximum:return`it is already at ${t.quantity||"level"} ${gt(o,r)} of ${gt(n,r)}`;case At.InsufficientFunds:return`it costs ${gt(Math.trunc(o),r)} and funds are ${gt(Math.trunc(n),r)}`;case At.InsufficientScience:return`it costs ${gt(o,r)} and science is ${gt(n,r)}`;default:return null}}function ud(e){return e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase()}function va(e){return e&&Is(e)?.sentence||null}function hd(e){const t=e?.trim().replace(/\.$/,"");return t||null}function Rt(e){return co(e,"refused")}function Ao(e){return co(e,"unavailable")}function xa(e){return co(e,"likely to be refused")}function fd(e){return co(e,null)}function co(e,t){const n=Tt(e),o=(e.breach?dd(e.errorCode,e.breach):null)??hd(e.detail)??va(e.reason)??va(e.errorCode)??e.reason??e.errorCode;return t===null?n?`${n}: ${o}.`:`${o.charAt(0).toUpperCase()}${o.slice(1)}.`:n?`${n} ${t}: ${o}.`:`${t.charAt(0).toUpperCase()}${t.slice(1)}: ${o}.`}function mr(e){const n=Tt(e)||e.command||"The command";if(e.outcome==="refused"){const o=e.errorCode===void 0?"":pd(Rt({errorCode:e.errorCode,reason:e.reason,command:e.command,args:e.args,label:e.label,breach:e.breach,detail:e.detail}));return o?`${n} was refused: ${o}`:`${n} was refused.`}if(e.outcome==="errored"){const o=e.error?.message?.trim().replace(/\.$/,"");return o?`${n} failed: ${o}.`:`${n} failed.`}return`${n} ran.`}function pd(e){const t=e.indexOf(": ");return t===-1?e:e.slice(t+2)}function vr(e){return`${Tt(e)||e.command||"The command"}: no reply. May have run.`}function gd(e){const t=e.inFlight.filter(n=>n.predictedPhase==="overdue"||n.predictedPhase==="lost");return{unconfirmed:t,hasUnconfirmed:t.length>0||(e.losses?.length??0)>0,hasFailure:(e.undelivered?.length??0)>0||(e.failures?.length??0)>0,dismiss:e.dismiss??(()=>{})}}function md(e,t){const n=e===void 0||e.phase==="in-flight"||e.phase==="idle"?null:e.requestId,o=r=>(r.dispatchedAt??0)+(r.oneWaySeconds??0);return t.filter(r=>r.id!==n&&(r.predictedPhase==="awaiting-reply"||r.predictedPhase==="due")).sort((r,a)=>o(r)-o(a))}function Vs(e,t,n,o){let r=e,a=!1;for(const i of md(t,n)){if(i.args===void 0){if(typeof i.commandedValue=="number"){r=i.commandedValue!==0,a=!0;continue}typeof r=="boolean"&&(r=!r,a=!0);continue}const l=Yo(i.args),c=l!==void 0?l:o?.(r,i.args);c!==void 0&&(a=!0,r=c)}return a?r:void 0}function vd(e,t,n,o=void 0,r){return e?"sent":n.some(a=>a.held===!0)?"held":Vs(o,t,n,r)===void 0?null:"modelled"}function xd(e,t,n,o=[],r){return t!=="modelled"?e:Vs(e,n,o,r)??e}function bd(e,t){return e===void 0||e.phase==="idle"?!1:e.phase==="in-flight"?!0:e.phase!=="confirmed"&&e.phase!=="found"?!1:t.some(n=>n.id===e.requestId)}function Yo(e){if(e===null||typeof e!="object")return;const t="state"in e?e.state:"enabled"in e?e.enabled:void 0;return typeof t=="boolean"?t:void 0}function Ks(e,t){switch(t){case"held":return`${e} held until contact returns`;case"sent":return`${e} sent, not yet received`;case"modelled":return`${e} shown as predicted: the command should have reached the craft, and its reply is on its way back`;default:return null}}function yd(e,t,n){if(t!=="held"&&t!=="modelled")return n;const o=Ks(e,t)??"";return{kind:t,caption:n===null?o:`${n.caption}. ${o}`}}const wd=5e3;function Ro(e){try{return JSON.stringify(e)??""}catch{return null}}const xr="Not connected to the mod. Nothing can be sent",kd=4e3,$d=8e3,_d=500,jd="its state has not been read yet",Ht="SENT",Zs="Refused",Qs="No reply",Js="Found";function ei(e,t){return e.gateFor?e.gateFor(t):e.gate}function uo({command:e,toggle:t,unavailable:n,advise:o}){const r=e.handle,a=e.members?void 0:zn(e),i=e.options.label,[l,c]=p.useState("idle"),[d,u]=p.useState(null),[f,g]=p.useState(null),[m,v]=p.useState(!1),[b,x]=p.useState(0),[j,$]=p.useState(!1),M=p.useRef(null),E=r.streamDown===!0,R=ei(r,a),A=r.gateStopsPress===!0,F=t?.unavailable??n??(A&&o?Ao({errorCode:At.ModeUnavailable,detail:o,label:i,args:a}):null)??null,y=F===null&&t!==void 0&&(t.state===null||t.state===void 0)&&t.args(t.state)===void 0,D=F??(y?Ao({errorCode:At.ModeUnavailable,detail:jd,label:i,args:a}):null),G=R?.blocked===!0&&A||F!==null,O=(R?.blocked===!0&&!A||R?.advisory===!0)&&D===null,I=p.useRef(!0),L=p.useRef(0);p.useEffect(()=>(I.current=!0,()=>{I.current=!1}),[]);const Y=r.founds,te=p.useRef(null),fe=p.useRef(Y?.length??0);p.useEffect(()=>{const X=Y?.length??0,ke=X>fe.current;fe.current=X;const me=Y?.[X-1],Be=te.current;if(!ke||!me||Be===null)return;const tt=me.label!==void 0&&me.label!==""&&Be.label!==void 0&&me.label!==Be.label,nt=me.args!==void 0&&Be.args!==void 0&&JSON.stringify(me.args)!==JSON.stringify(Be.args);tt||nt||(te.current=null,g(me),u(null),c("found"))},[Y]),p.useEffect(()=>{if(l!=="armed")return;const X=setTimeout(()=>c("idle"),kd);return()=>clearTimeout(X)},[l]),p.useEffect(()=>{if(l!=="refused"&&l!=="lost"&&l!=="found")return;const X=setTimeout(()=>{c("idle"),u(null),te.current=null,g(null)},$d);return()=>clearTimeout(X)},[l]);const Z=p.useRef(null);p.useEffect(()=>{if(b===0)return;const X=setTimeout(()=>v(!1),_d);return()=>clearTimeout(X)},[b]);const pe=p.useCallback((X=e)=>{const ke=X.members?void 0:zn(X),me=X.options.label,Be=L.current+1;L.current=Be,te.current=null,M.current=null,c("idle"),u(null),v(!0),x(ye=>ye+1),$(!0);const tt=(ye,ve)=>{Z.current?.seq===Be&&(Z.current=null),!(!I.current||L.current!==Be)&&(u(ve),c(ye),$(!1),ye!=="idle"&&v(!1))},nt=ye=>({errorCode:ye.errorCode,reason:ye.reason,command:ye.command,args:ye.args,label:ye.label??me,breach:ye.breach,detail:ye.detail}),ot=X.options;let ht;if(X.members){const ye=X.members.map(ve=>({...ve,options:{...ve.options,onRejected:K=>{ve.options.onRejected?.(K);const Q=ca(K);Q.kind==="refused"&&ve.options.onRefused?.(Rt({...nt(Q),label:Q.label??ve.options.label}))}}}));ht=kc(ye,X.set??{}).then(ve=>ve.failed>0?Promise.reject(ve.firstError):void 0)}else ot.before?.(ke),ht=X.handle.dangerouslySendWithoutInput(ke,me||ot.topic?{label:me,topic:ot.topic}:void 0);ht.then(ye=>{tt("idle",null),ot.onConfirmed?.(ye)},ye=>{const ve=ca(ye);if(X.members||(ot.onRejected?.(ye),ve.kind==="refused"&&ot.onRefused?.(Rt(nt(ve)))),ve.kind==="lost"){te.current={args:ke,label:me},tt("lost",null);return}if(ve.kind!=="refused"){tt("idle",null);return}tt("refused",nt(ve))})},[e]),{hasUnconfirmed:re,hasFailure:we}=gd(r),q=r.status,le=j&&q?.phase==="in-flight"&&q.accepted!==!0&&(M.current===null||M.current===q.requestId),_e=m||le;p.useEffect(()=>{j&&M.current===null&&q?.phase==="in-flight"&&(M.current=q.requestId),Z.current!==null&&q?.phase==="in-flight"&&q.accepted===!0&&M.current===q.requestId&&(Z.current=null)},[j,q]);const be=t?r.inFlight.filter(t.rows??(()=>!0)):[],_=t?vd(_e,q,be,t.state,t.modelled):null,U=t?xd(t.state,_,q,be,t.modelled):void 0,ee=xc(),ge=p.useRef(void 0),ae=p.useRef(void 0),[Ye,ze]=p.useState(null),Me=q?.phase==="confirmed"?q.requestId:null;p.useEffect(()=>{if(Me===null)return;const X=setTimeout(()=>ze(Me),wd);return()=>clearTimeout(X)},[Me]);const He=p.useRef(null);t!==void 0&&_==="modelled"&&q!==void 0&&q.phase!=="idle"&&ge.current!==void 0&&U===ge.current&&(He.current=q.requestId);const Pe=p.useRef(null);q?.phase==="in-flight"&&be.some(X=>X.id===q.requestId&&X.held===!0)&&(Pe.current=q.requestId);const V=(q?.phase==="confirmed"||q?.phase==="found"&&q.outcome==="ran")&&Pe.current===q.requestId&&be.some(X=>X.id===q.requestId&&X.predictedPhase!=="overdue"&&X.predictedPhase!=="lost");t!==void 0&&ge.current!==void 0&&t.state===ge.current&&t.state!==ae.current&&(ge.current=void 0,ae.current=void 0);const ce=t!==void 0&&_!=="modelled"&&ge.current!==void 0&&t.state===ae.current&&(V||Me!==null&&Me!==Ye&&He.current===Me)?ge.current:U,Ve=(bd(q,r.inFlight)||q?.phase==="confirmed"&&ge.current!==void 0&&t?.state===ae.current)&&ge.current!==void 0?ge.current:ce,Ee=p.useRef(Ve);Ee.current=Ve;const Vt=p.useCallback(X=>{if(E||G)return;if(t){const me=t.args(Ee.current);if(me===void 0)return;ge.current=Yo(me),ae.current=t.state,ge.current!==void 0&&(Ee.current=ge.current),pe({...e,args:me});return}if(l==="refused"||l==="lost"||l==="found"){u(null),g(null),te.current=null,c("idle");return}if(X){if(_e)return;if(l!=="armed"){$t.current=Ro(a),et.current=ee,c("armed");return}}const ke=Ro(a);ke!==null&&Z.current?.key===ke||(pe(),Z.current=ke===null?null:{key:ke,seq:L.current})},[l,_e,E,G,pe,a,t,e,ee]),$t=p.useRef(null),et=p.useRef(ee);p.useEffect(()=>{l==="armed"&&(Ro(a)!==$t.current||ee!==et.current)&&c("idle")},[l,a,ee]);const Ae=l==="refused"||l==="lost"||l==="found"?l:_e?"sent":G?"blocked":l,Ke=Ae==="blocked"||D!==null?null:O&&R?(R.advisory?fd:xa)({...R,label:R.label??i,args:R.args??a}):o?xa({errorCode:At.ModeUnavailable,detail:o,label:i,args:a}):null;return{phase:Ae,isSent:Ae==="sent",isArmed:Ae==="armed",isRefused:Ae==="refused",isLost:Ae==="lost",isFound:Ae==="found",isBlocked:Ae==="blocked",isOffline:E&&Ae!=="sent",isUnavailable:D!==null,isAdvised:Ke!==null,adviceText:Ke,command:e,refusalText:d?Rt(d):D!==null?D:Ae==="blocked"&&R?Ao({...R,label:R.label??i,args:R.args??a}):null,foundText:f?mr(f):null,lossText:Ae==="lost"?vr({args:a,label:i}):null,pressWith:X=>{if(E)return;const ke=zn(X),me=X.handle===r?t?.modelled?.(t.state,ke):void 0;ge.current=Yo(ke)??(typeof me=="boolean"?me:void 0),ae.current=t?.state,pe(X)},toggleAsked:t?ge.current??null:null,toggleView:t?{shown:ce,on:typeof ce=="number"?ce>0:ce===!0,word:_==="sent"?t.sentWord??Ht:t.word(ce),reserve:[...t.words,t.sentWord??Ht],confirmation:_,unavailable:D,marking:yd(t.name,_,t.marking??null),sentence:Ks(t.name,_)}:null,hasUnconfirmed:re,hasFailure:we,press:Vt}}function Sd({command:e,unavailable:t,advise:n}){const o=uo({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},unavailable:t,advise:n}),r=ni(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return ti(o,a,r,i=>{if(a)return;const l=e.toArgs(i);l!==void 0&&o.pressWith(Fs(e.handle,l,e.options))},t??null)}function Md({command:e,unavailable:t,advise:n}){const o=uo({command:e,unavailable:t,advise:n}),r=ni(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return ti(o,a,r,()=>{a||o.press(!1)},t??null)}function ti(e,t,n,o,r){const a=e.command.handle,i=e.isBlocked&&!e.isUnavailable,l=e.isSent?Ht:e.isRefused?Zs:e.isLost?Qs:e.isFound?Js:null,c=a.sendStatus,d=c===void 0?void 0:Ys(c),u=e.foundText??e.refusalText??(e.isLost?e.lossText:null),f=u??(e.isSent?"Sent, not yet received":e.isOffline?xr:r??([e.adviceText,d].filter(Boolean).join(`
`)||void 0));return{control:e,send:o,word:l,tip:f??void 0,inert:t,edge:{"data-command-edge":i?"blocked":e.isLost||e.isRefused||e.hasUnconfirmed||e.hasFailure?"warn":void 0,"data-command-phase":e.phase,"data-stream":e.isOffline?"down":void 0,"data-predicted":i?void 0:qs(c)??(e.isAdvised?"at-risk":void 0),"aria-disabled":t?!0:void 0},announce:n?null:u??(e.isSent?"Sent, not yet received":null)}}function ni(e){return Gs()&&e.command.handle.railed===!0}const oi=C`
  &[data-command-edge="warn"] {
    border-color: var(--color-warn-mark);
  }
  &[data-command-edge="blocked"] {
    border-style: dashed;
    border-color: var(--color-warn-mark);
    opacity: 0.5;
  }
  &[data-stream="down"] {
    opacity: 0.5;
    border-style: dotted;
  }
  &[data-predicted="held"] {
    border-style: dashed;
    border-color: var(--color-go-mark);
  }
  &[data-predicted="at-risk"] {
    border-style: dashed;
    border-color: color-mix(
      in srgb,
      var(--color-warn-mark) 65%,
      var(--color-surface-raised)
    );
  }
  &[aria-disabled="true"] {
    cursor: not-allowed;
  }
`,Ed=C`
  &[data-command-edge="warn"] {
    outline-width: 1px;
    outline-style: solid;
    outline-color: var(--color-warn-mark);
    outline-offset: -1px;
  }
  &[data-command-edge="blocked"] {
    outline-width: 1px;
    outline-style: dashed;
    outline-color: var(--color-warn-mark);
    outline-offset: -1px;
    opacity: 0.5;
  }
  &[data-stream="down"] {
    opacity: 0.5;
    outline-width: 1px;
    outline-style: dotted;
    outline-color: currentColor;
    outline-offset: -1px;
  }
  &[data-predicted="held"] {
    outline-width: 1px;
    outline-style: dashed;
    outline-color: var(--color-go-mark);
    outline-offset: -1px;
  }
  &[data-predicted="at-risk"] {
    outline-width: 1px;
    outline-style: dashed;
    outline-color: color-mix(
      in srgb,
      var(--color-warn-mark) 65%,
      var(--color-surface-raised)
    );
    outline-offset: -1px;
  }
  &[aria-disabled="true"] {
    cursor: not-allowed;
  }
`,qt=C`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,jn=C`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
`,Ad=C`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,dt=w.span`
  ${Ad}
`;function kt({children:e,"aria-label":t,visuallyHidden:n=!1,additionsOnly:o=!1,assertive:r=!1,as:a="span",className:i}){const c={role:n?void 0:r?"alert":"status","aria-live":r?"assertive":"polite","aria-atomic":o?"false":"true","aria-label":t,className:i,"data-live-region":""};return n?s.jsx(dt,{as:a,...c,children:e}):p.createElement(a,c,e)}const qo="data-restoring-focus",Rd=120,Td=48,Cd=600,Ld=120,To=new Set,ba=e=>e.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function Sn(e){return ri(e,"below")}function ri(e,t){const[n,o]=p.useState(null),[r,a]=p.useState(!1),[i,l]=p.useState(!1),[c,d]=p.useState(!1),[u,f]=p.useState(!1),[g,m]=p.useState(!1),v=p.useRef(null),b=p.useRef(null),x=p.useRef(!1),j=p.useRef(!1),$=p.useRef(!1),M=p.useRef(null),E=p.useRef(null),R=e!=null&&e!==""?e:null,A=n!==null&&(r||i||c||u||g),F=p.useCallback(()=>{M.current!==null&&clearTimeout(M.current),M.current=null,E.current!==null&&clearTimeout(E.current),E.current=null},[]),y=p.useCallback(()=>{F(),o(null),a(!1),l(!1),d(!1),f(!1),m(!1),x.current=!1},[F]);p.useEffect(()=>{const O=v.current;if(!A||O===null)return;const I={anchor:O,close:y};for(const L of To)if(L.anchor!==O&&(L.anchor.contains(O)&&L.close(),O.contains(L.anchor))){y();return}return To.add(I),()=>{To.delete(I)}},[A,y]),p.useEffect(()=>{if(!u)return;const O=()=>{const L=document.getSelection(),Y=L!==null&&!L.isCollapsed&&b.current?.contains(L.anchorNode)===!0;!x.current&&!Y&&f(!1)},I=()=>{x.current=!1,O()};return document.addEventListener("pointerup",I),document.addEventListener("selectionchange",O),()=>{document.removeEventListener("pointerup",I),document.removeEventListener("selectionchange",O)}},[u]),p.useEffect(()=>{if(!A)return;const O=I=>{const L=I.target;L instanceof Node&&(v.current?.contains(L)||b.current?.contains(L)||y())};return document.addEventListener("pointerdown",O,!0),()=>document.removeEventListener("pointerdown",O,!0)},[A,y]);const D=p.useCallback(()=>{F(),M.current=setTimeout(()=>{M.current=null,a(!1),d(!1)},Ld)},[F]);if(p.useEffect(()=>F,[F]),p.useEffect(()=>{R===null&&(j.current=!1,y())},[R,y]),p.useEffect(()=>{if(n!==null)return window.addEventListener("scroll",y,!0),window.addEventListener("resize",y),()=>{window.removeEventListener("scroll",y,!0),window.removeEventListener("resize",y)}},[n,y]),p.useEffect(()=>{if(!A||R===null)return;const O=I=>{I.key==="Escape"&&(I.stopPropagation(),y())};return document.addEventListener("keydown",O,!0),()=>document.removeEventListener("keydown",O,!0)},[A,R,y]),R===null)return{anchor:{},tip:null};const G=O=>{v.current=O;const I=O.getBoundingClientRect();o({top:I.bottom,left:I.left,above:t==="above"?I.top>=Td:window.innerHeight-I.bottom<Rd,anchorTop:I.top})};return{anchor:{"data-tooltip":R,onPointerEnter:O=>{O.pointerType!=="touch"&&(F(),$.current=!0)},onPointerMove:O=>{if(O.pointerType==="touch"||!$.current)return;$.current=!1;const I=O.currentTarget;E.current=setTimeout(()=>{E.current=null,G(I),a(!0)},Cd)},onPointerLeave:()=>{$.current=!1,D()},onPointerDown:O=>{$.current=!1,j.current=!0,O.pointerType!=="touch"&&y()},onPointerUp:O=>{if(j.current=!1,O.pointerType==="touch"){if(g){y();return}G(O.currentTarget),m(!0)}},onFocus:O=>{j.current||document.documentElement.hasAttribute(qo)||(G(O.currentTarget),l(!0))},onBlur:()=>{l(!1),!r&&!c&&!g&&o(null)}},tip:A?Xs.createPortal(s.jsx(Id,{ref:b,at:n,text:R,onPress:()=>{x.current=!0,f(!0)},onPointerEnter:()=>{F(),d(!0)},onPointerLeave:D}),document.body):null}}const Id=p.forwardRef(function({at:t,text:n,onPress:o,onPointerEnter:r,onPointerLeave:a},i){const l=t.above?{bottom:window.innerHeight-t.anchorTop}:{top:t.top};return s.jsx(Fd,{ref:i,"aria-hidden":"true","data-tooltip-tip":"","data-above":t.above?"":void 0,onPointerEnter:r,onPointerLeave:a,onPointerDown:c=>{c.stopPropagation(),o()},onPointerUp:c=>c.stopPropagation(),onClick:c=>c.stopPropagation(),style:{...l,left:t.left,"--tip-left":`${t.left}px`},children:n})});function Mt(e,t){return(...n)=>{typeof e=="function"&&e(...n),t?.(...n)}}function Se({text:e,children:t,focusable:n=!1,announce:o=!0,placement:r="below"}){const{anchor:a,tip:i}=ri(e,r);if(e==null||e==="")return s.jsx(s.Fragment,{children:t});const l=t.props,c=l["aria-label"],d=!o||typeof c=="string"&&ba(c).includes(ba(e));return s.jsxs(s.Fragment,{children:[p.cloneElement(t,{"data-tooltip":e,onPointerEnter:Mt(l.onPointerEnter,a.onPointerEnter),onPointerMove:Mt(l.onPointerMove,a.onPointerMove),onPointerLeave:Mt(l.onPointerLeave,a.onPointerLeave),onPointerDown:Mt(l.onPointerDown,a.onPointerDown),onPointerUp:Mt(l.onPointerUp,a.onPointerUp),onFocus:Mt(l.onFocus,a.onFocus),onBlur:Mt(l.onBlur,a.onBlur),"aria-description":d?l["aria-description"]:e,tabIndex:n?l.tabIndex??0:l.tabIndex}),i,n&&s.jsx(Pd,{})]})}const Pd=mc`
  [data-tooltip][tabindex]:not(button, a, input, select, textarea, summary):focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,Fd=w.div`
  position: fixed;
  z-index: var(--z-toast);
  margin-top: var(--offset-popover);
  max-width: min(18rem, calc(100vw - 2 * var(--offset-popover)));
  /* Pulled back inside the viewport when the anchor sits near its right edge. */
  translate: min(0px, calc(100vw - 100% - var(--offset-popover) - var(--tip-left, 0px)));
  padding: var(--inset-tooltip);
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-floating);
  box-shadow: var(--shadow-popover);
  color: var(--color-text-primary);
  font-size: var(--font-size-caption);
  line-height: var(--line-height-body);
  letter-spacing: calc(0.02em * var(--tracking-scale));
  white-space: pre-line;
  user-select: text;
  cursor: text;

  &[data-above] {
    margin-top: 0;
    margin-bottom: var(--offset-popover);
  }
`;function Od(e){return e==="neutral"?"go":e}const Gn=e=>C`
  background: ${Xn[e]};
  border-color: ${Xn[e]};
  color: ${pr[e]};
`,Nd=e=>C`
  border-color: ${he[e]};
  color: ${Oe[e]};
`,ya={default:C`
    background: var(--color-surface-raised);
    border-color: var(--color-border-strong);
    color: var(--color-text-primary);
  `,ghost:C`
    background: none;
    border-color: var(--color-border-strong);
    /* Clears 4.5:1 on the app background. */
    color: var(--color-text-muted);
  `},Dd=C`
  background: none;
  border: none;
  padding: 0;
  min-height: 0;
  font: inherit;
  color: inherit;
  text-align: inherit;
  justify-content: flex-start;

  /* No box to brighten, so the words underline under the pointer. */
  @media (hover: hover) {
    &:hover:not(:disabled) {
      text-decoration: underline;
    }
  }
`,zd=C`
  @media (pointer: coarse) {
    padding: 0;
  }
`;function Bd(e,t){return e==="text"?Dd:e==="primary"?Gn(t):t==="neutral"?ya[e]:C`
    ${ya[e]}
    ${Nd(t)}
  `}const Hd=C`
  @media (hover: hover) {
    &:hover:not(:disabled):not([aria-disabled="true"]) {
      border-color: var(--color-text-faint);
      color: var(--color-text-primary);
    }
  }
`,Wd={sm:C`
    font-size: var(--font-size-caption);
    padding: var(--inset-control-small);
  `,md:C`
    font-size: var(--font-size-compact);
    padding: var(--inset-control);
  `},Ud=C`
  /* A command that was refused, got no reply or never left edges in the warning colour and leaves the state's own fill alone. */
  &[data-command-edge="warn"] {
    border-color: var(--color-warn-mark);
  }
  /* The game said it will refuse the press: dimmed, with a dashed warning edge. */
  &[data-command-edge="blocked"] {
    border-style: dashed;
    border-color: var(--color-warn-mark);
    opacity: 0.5;
  }
  /* The stream to the mod is down: nothing can be sent. Dimmed, with a dotted edge. */
  &[data-stream="down"] {
    opacity: 0.5;
    border-style: dotted;
  }
  &:disabled,
  &[aria-disabled="true"] {
    opacity: 0.4;
    cursor: not-allowed;
  }

  /* A predicted result changes the edge's line style and colour only, never its width, so the box stays the same size; both dashed because they are predictions, apart by colour and the tooltip. */
  &[data-predicted="held"]:not(:disabled) {
    border-style: dashed;
    border-color: var(--color-go-mark);
  }
  &[data-predicted="at-risk"]:not(:disabled) {
    border-style: dashed;
    /* Eased toward the ground so the amber is no louder than the go green beside it. */
    border-color: color-mix(
      in srgb,
      var(--color-warn-mark) 65%,
      var(--color-surface-raised)
    );
  }
`,ai=w.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap-glyph-control);
  border: var(--border-width-hairline) solid;
  border-radius: var(--radius-regular);
  font-family: inherit;
  font-weight: var(--font-weight-semibold);
  /* The kit's one control height, with a flush line height so type size cannot change the box height. */
  min-height: var(--control-height);
  line-height: var(--line-height-flush);
  cursor: pointer;
  transition: background var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);

  ${({$size:e})=>Wd[e]}
  ${({$variant:e,$tone:t})=>Bd(e,t)}
  ${({$pressed:e,$tone:t})=>e?Gn(Od(t)):""}

  ${({$variant:e,$pressed:t})=>e==="primary"||e==="text"||t?"":Hd}
  ${qt}
  &[data-held-button] {
    position: relative;
  }

  ${Ud}

  /* An unconfirmed command may still run and a failed one never left; both read in the warning tone. */
  &[data-unconfirmed="true"],
  &[data-failed="true"] {
    border-color: var(--color-warn-mark);
    color: var(--color-warn-text);
    background: color-mix(
      in srgb,
      var(--color-warn-mark) 18%,
      var(--color-surface-raised)
    );
  }

  @media (pointer: coarse) {
    min-height: var(--touch-target);
    /* Wider on both axes: min-height only covers the vertical target. */
    padding: ${({$size:e})=>e==="sm"?"var(--inset-control-small-touch)":"var(--inset-control-touch)"};
  }

  ${({$variant:e})=>e==="text"?zd:""}
`,br=w.button`
  position: relative;
  background: none;
  border: none;
  cursor: pointer;
  color: var(--color-text-faint);
  font-size: var(--font-size-base);
  line-height: var(--line-height-flush);
  padding: var(--inset-glyph-button);
  border-radius: var(--radius-regular);
  transition: background var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard);

  /* A target of at least 24 by 24 on a fine pointer, whatever size the caller draws the glyph at; a coarse pointer already gets the touch target. */
  @media (pointer: fine) {
    min-width: 24px;
    min-height: 24px;
  }

  @media (hover: hover) {
    &:hover:not(:disabled):not([aria-disabled="true"]):not([aria-pressed="true"]) {
      background: var(--color-surface-raised);
      box-shadow: inset 0 0 0 1px var(--color-border-strong);
      color: var(--color-text-primary);
    }
  }
  &:active:not(:disabled):not([aria-disabled="true"]) {
    ${Gn("go")}
  }
  /* A command that was refused, got no reply or never left tints the glyph in the warning colour. */
  &[data-command-edge="warn"] {
    color: var(--color-warn-text);
  }
  /* A pressed glyph has its fill, so the warning is an edge on the box, as on a box toggle. */
  &[aria-pressed="true"][data-command-edge="warn"] {
    outline-width: 2px;
    outline-style: solid;
    outline-color: var(--color-warn-mark);
    outline-offset: -2px;
  }
  /* The game said it will refuse the press: the glyph is dimmed in the warning colour, with a dashed outline. */
  &[data-command-edge="blocked"] {
    color: var(--color-warn-mark);
    opacity: 0.5;
    outline-width: 1px;
    outline-style: dashed;
    outline-color: var(--color-warn-mark);
  }
  /* The stream to the mod is down: dimmed, with a dotted outline. */
  &[data-stream="down"] {
    opacity: 0.5;
    outline-width: 1px;
    outline-style: dotted;
    outline-color: currentColor;
  }
  &[aria-pressed="true"] {
    ${Gn("go")}
  }
  ${qt}
  &:disabled,
  &[aria-disabled="true"] {
    opacity: 0.4;
    cursor: not-allowed;
  }
  @media (pointer: coarse) {
    min-width: var(--touch-target);
    min-height: var(--touch-target);
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
`;function si(e){let t="";return p.Children.forEach(e,n=>{if(typeof n=="string"||typeof n=="number"){t+=String(n);return}p.isValidElement(n)&&(t+=si(n.props.children))}),t.replace(/\s+/g," ").trim()}function ii({label:e,children:t,disabledReason:n}){return Xd({label:e,children:t,disabledReason:n})}function Xd({label:e,children:t,disabledReason:n}){const o=e!==void 0&&e!==""&&e!==si(t)?e:null;return n!==void 0&&n!==""?o===null?n:`${o}: ${n}`:o}function li(e,t){return e===!0&&t!==void 0&&t!==""}function ci(e){e.preventDefault(),e.stopPropagation()}function di(e,t,n){return t===null||e.props["data-tooltip"]!==void 0?e:s.jsx(Se,{text:t,announce:n,children:e})}const I1=p.forwardRef(function(t,n){if(t.command)return s.jsx(Gd,{...t,command:t.command,ref:n});const{command:o,unavailable:r,...a}=t;return s.jsx(ui,{...a,ref:n})}),Gd=p.forwardRef(function({command:t,unavailable:n,onClick:o,...r},a){const i=Md({command:t,unavailable:n});return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:i.tip,children:s.jsx(ui,{...r,...i.edge,ref:a,word:i.word,onClick:l=>{i.inert||(i.send(),o?.(l))}})}),s.jsx(kt,{visuallyHidden:!0,children:i.announce})]})}),ui=p.forwardRef(function({label:t,icon:n,type:o,word:r,...a},i){return s.jsx(Yd,{ref:i,type:o??"button","aria-label":t,...a,children:s.jsx(hi,{label:t,icon:n,word:r})})}),Yd=w.button`
  ${Ed}
`;function hi({label:e,icon:t,word:n}){const o=p.useRef(null),r=p.useRef(null),[a,i]=p.useState(!0);return p.useLayoutEffect(()=>{const l=o.current,c=r.current;if(!l||!c)return;const d=()=>{i(c.scrollWidth<=l.clientWidth)};if(d(),typeof ResizeObserver>"u")return;const u=new ResizeObserver(d);return u.observe(l),u.observe(c),()=>u.disconnect()},[]),s.jsxs(qd,{ref:o,children:[s.jsx(Vd,{ref:r,"aria-hidden":"true",children:e}),a?s.jsx(Kd,{"aria-hidden":"true",$hidden:!!n,children:e}):s.jsx(Qd,{"aria-hidden":"true","data-fit-label-icon":"",children:t}),a&&n?s.jsx(Zd,{"aria-hidden":"true",children:n}):null]})}const qd=w.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Shrinks to what the parent allows, so an overlong label is detected rather than overflowing its cell. */
  min-width: 0;
  width: 100%;
`,Vd=w.span`
  position: absolute;
  left: 0;
  top: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
`,Kd=w.span`
  /* nowrap, so a label that does not fit overflows and the measurement stays honest. */
  white-space: nowrap;
  ${({$hidden:e})=>e?"visibility: hidden;":""}
`,Zd=w.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  pointer-events: none;
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Qd=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fi=(...e)=>e.filter((t,n,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jd=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eu=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,o)=>o?o.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wa=e=>{const t=eu(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Co={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tu=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},nu=p.createContext({}),ou=()=>p.useContext(nu),ru=p.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:o,className:r="",children:a,iconNode:i,...l},c)=>{const{size:d=24,strokeWidth:u=2,absoluteStrokeWidth:f=!1,color:g="currentColor",className:m=""}=ou()??{},v=o??f?Number(n??u)*24/Number(t??d):n??u;return p.createElement("svg",{ref:c,...Co,width:t??d??Co.width,height:t??d??Co.height,stroke:e??g,strokeWidth:v,className:fi("lucide",m,r),...!a&&!tu(l)&&{"aria-hidden":"true"},...l},[...i.map(([b,x])=>p.createElement(b,x)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=(e,t)=>{const n=p.forwardRef(({className:o,...r},a)=>p.createElement(ru,{ref:a,iconNode:t,className:fi(`lucide-${Jd(wa(e))}`,`lucide-${e}`,o),...r}));return n.displayName=wa(e),n};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const au=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],su=B("arrow-down-to-line",au);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iu=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],lu=B("arrow-down",iu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cu=[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]],du=B("arrow-left-right",cu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uu=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],hu=B("arrow-left",uu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fu=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],pu=B("arrow-right",fu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gu=[["path",{d:"M5 3h14",key:"7usisc"}],["path",{d:"m18 13-6-6-6 6",key:"1kf1n9"}],["path",{d:"M12 7v14",key:"1akyts"}]],mu=B("arrow-up-to-line",gu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vu=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],xu=B("arrow-up",vu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bu=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],yu=B("bell",bu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wu=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ku=B("check",wu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $u=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],_u=B("chevron-down",$u);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ju=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Su=B("chevron-left",ju);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mu=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Eu=B("chevron-right",Mu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Au=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],Ru=B("chevron-up",Au);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]],Cu=B("columns-2",Tu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lu=[["rect",{width:"14",height:"8",x:"5",y:"2",rx:"2",key:"wc9tft"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",key:"w68u3i"}],["path",{d:"M6 18h2",key:"rwmk9e"}],["path",{d:"M12 18h6",key:"aqd8w3"}]],Iu=B("computer",Lu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pu=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],Fu=B("corner-down-left",Pu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ou=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],Nu=B("database",Ou);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Du=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],zu=B("ellipsis",Du);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bu=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],Hu=B("file-text",Bu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wu=[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"19",cy:"5",r:"1",key:"w8mnmm"}],["circle",{cx:"5",cy:"5",r:"1",key:"lttvr7"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}],["circle",{cx:"19",cy:"19",r:"1",key:"shf9b7"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]],Uu=B("grip",Wu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xu=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Gu=B("heart",Xu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],qu=B("history",Yu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vu=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],Ku=B("house",Vu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zu=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Qu=B("info",Zu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ju=[["path",{d:"M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z",key:"jg2n2t"}],["path",{d:"M6 15v-2",key:"gd6mvg"}],["path",{d:"M12 15V9",key:"8c7uyn"}],["circle",{cx:"12",cy:"6",r:"3",key:"1gm2ql"}]],eh=B("joystick",Ju);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const th=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],nh=B("layers",th);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oh=[["path",{d:"M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5",key:"1fkcox"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5",key:"10m8kw"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],rh=B("lightbulb-off",oh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ah=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],sh=B("lightbulb",ah);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ih=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],lh=B("lock",ih);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ch=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],dh=B("maximize",ch);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uh=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],hh=B("menu",uh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fh=[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]],ph=B("microscope",fh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gh=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],mh=B("minimize",gh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vh=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],xh=B("pause",vh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bh=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],yh=B("pencil",bh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wh=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],kh=B("play",wh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],_h=B("plus",$h);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Sh=B("radio",jh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mh=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],Eh=B("rectangle-horizontal",Mh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ah=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],Rh=B("rectangle-vertical",Ah);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Th=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",key:"u4xsad"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",key:"676m9"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",key:"92ym6u"}]],Ch=B("rocket",Th);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lh=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],Ih=B("rotate-ccw",Lh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ph=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],Fh=B("rotate-cw",Ph);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oh=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],Nh=B("route",Oh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 12h18",key:"1i2n21"}]],zh=B("rows-2",Dh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bh=[["path",{d:"M4 10a7.31 7.31 0 0 0 10 10Z",key:"1fzpp3"}],["path",{d:"m9 15 3-3",key:"88sc13"}],["path",{d:"M17 13a6 6 0 0 0-6-6",key:"15cc6u"}],["path",{d:"M21 13A10 10 0 0 0 11 3",key:"11nf8s"}]],Hh=B("satellite-dish",Bh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",key:"dzhfyz"}],["path",{d:"M16.5 7.5 19 5",key:"1ltcjm"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",key:"nfoymv"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",key:"nv9zqy"}]],Uh=B("satellite",Wh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xh=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Gh=B("save",Xh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yh=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],qh=B("settings",Yh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],Kh=B("square",Vh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zh=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Qh=B("star",Zh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jh=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],ef=B("trash-2",Jh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tf=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],nf=B("undo-2",tf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const of=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],rf=B("volume-2",of);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const af=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],sf=B("volume-x",af);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lf=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],cf=B("wrench",lf);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const df=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],uf=B("x",df),hf="var(--icon-size-control)",ff={strokeWidth:1.8,"aria-hidden":!0};function H(e,t){const n=p.forwardRef(({label:o,size:r=hf,style:a,...i},l)=>{const c=typeof r=="number"?{size:r,style:a}:{style:{width:r,height:r,...a}},d=o?{role:"img","aria-label":o,"aria-hidden":!1}:{};return s.jsx(e,{...ff,...t,...d,...i,...c,ref:l})});return n.displayName=e.displayName??e.name,n}const P1=H(Uu),F1=H(Nh),O1=H(Ch),N1=H(zu),D1=H(eh),z1=H(qu),B1=H(Ku),H1=H(Qu),W1=H(lh),U1=H(Sh),X1=H(rf),G1=H(sf),Y1=H(yu),q1=H(nh),V1=H(qh),K1=H(Uh),Z1=H(Hh),Q1=H(dh),J1=H(mh),ey=H(Nu),ty=H(Iu),ny=H(Hu),oy=H(_h,{strokeWidth:2.4}),pi=H(uf),ry=H(yh),ay=H(Gh),sy=H(ef),iy=H(ku),pf=H(Qh),ly=H(Gu),cy=H(hh),gf=H(ph),dy=H(kh),uy=H(xh),hy=H(Kh),fy=H(Ru),py=H(_u),gy=H(Su),my=H(Eu),vy=H(hu),xy=H(du),by=H(xu),yy=H(pu),wy=H(lu),ky=H(mu),$y=H(su),_y=H(nf),jy=H(Fh),Sy=H(Ih),My=H(Cu),Ey=H(Eh),Ay=H(zh),Ry=H(Rh),gi=H(Fu),mf=B("space-helmet",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M10.5 8h3a3.5 3.5 0 0 1 0 7h-3a3.5 3.5 0 0 1 0-7z",key:"visor"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),vf=B("space-helmet-visor-up",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M8 7.5C9.5 5 14.5 5 16 7.5",key:"visor"}],["circle",{cx:"12",cy:"12.5",r:"2",fill:"currentColor",key:"face"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),Ty=H(mf),Cy=H(vf),Ly=H(cf),Iy=H(sh),Py=H(rh),xn="@container (width < 8rem)",yr="max(0.075em, 1.25px)",ue={current:{shape:"ring",glyph:"○",color:"var(--color-elsewhere-mark)",cssVar:"--color-elsewhere-mark",fallback:"rgb(170 156 255)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:5},held:{shape:"square",glyph:"■",color:"var(--color-warn-mark)",cssVar:"--color-warn-mark",fallback:"rgb(217 161 59)",domSize:"max(0.3em, 4px)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:4},modelled:{shape:"triangle",glyph:"▲",color:"var(--color-modelled-mark)",cssVar:"--color-modelled-mark",fallback:"rgb(138 180 248)",domSize:"max(calc(0.3em + 1px), 5px)",hollowDomSize:"max(calc(0.3em + 3px), 7px)",canvasRadius:5}},Vo=ue.held.domSize,Yn=ue.modelled.domSize,wr="0.14em",Fy=Yn,Oy=ue.modelled.hollowDomSize,xf=C`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Vo} + ${wr});
  }
`,bf=C`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Yn} + ${wr});
  }
`;function yf(e){return C`
    &::after {
      content: "";
      display: inline-block;
      width: calc(${ue[e].hollowDomSize} + ${wr});
    }
  `}function mi(e,t=!1){return t?yf(e):e==="current"?null:e==="modelled"?bf:xf}const wf=w.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Vo};
  height: ${Vo};
  background: ${ue.held.color};
`,kf=w.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Yn};
  height: ${Yn};
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  background: ${ue.modelled.color};
`,kr=e=>C`
  position: absolute;
  right: 0;
  top: 0;
  width: ${ue[e].hollowDomSize};
  height: ${ue[e].hollowDomSize};
`,$f=w.span`
  ${kr("current")}
  border: ${yr} solid ${ue.current.color};
  border-radius: var(--radius-circle);
`,_f=w.span`
  ${kr("held")}
  border: ${yr} solid ${ue.held.color};
`,jf=w.span`
  ${kr("modelled")}
  --stroke: ${yr};
  background: ${ue.modelled.color};
  clip-path: polygon(
    50% 0,
    100% 100%,
    0 100%,
    50% 0,
    50% calc(var(--stroke) * 2.4),
    calc(var(--stroke) * 1.9) calc(100% - var(--stroke)),
    calc(100% - var(--stroke) * 1.9) calc(100% - var(--stroke)),
    50% calc(var(--stroke) * 2.4)
  );
`,Sf={current:$f,held:_f,modelled:jf};function vi({kind:e,elsewhere:t=!1}){if(e==="current"&&!t)return null;const n=t?Sf[e]:e==="modelled"?kf:wf;return s.jsx(n,{"aria-hidden":"true","data-held-mark":"","data-reckoning-mark":e,"data-elsewhere":t?"":void 0})}const Mf=w.span`
  position: relative;
  white-space: nowrap;
  ${({$kind:e,$elsewhere:t})=>mi(e??"held",t)}
`;function Ko({caption:e,kind:t="held",elsewhere:n=!1,children:o,...r}){const{anchor:a,tip:i}=Sn(e);return s.jsxs(Mf,{$kind:t,$elsewhere:n,...r,...a,children:[o,s.jsx(vi,{kind:t,elsewhere:n}),e!==null&&s.jsxs(dt,{"data-unit-currency":"",children:[", ",e]}),i]})}const Ef=w(Ko)`
  position: static;

  &::after {
    content: none;
  }

  & > [data-held-mark] {
    top: 3px;
    right: 3px;
  }
`,xi=p.forwardRef(function({variant:t="default",tone:n,size:o="md",pressed:r,predictedOutcome:a,disabledReason:i,marked:l,type:c="button",...d},u){const f=li(d.disabled,i),g=ii({label:d["aria-label"],children:d.children,disabledReason:f?i:void 0}),{disabled:m,onClick:v,children:b,...x}=d;return di(s.jsx(ai,{ref:u,$variant:t,$tone:n??(t==="primary"?"go":"neutral"),$size:o,$pressed:r===!0,"aria-pressed":r,"data-predicted":a,"data-held-button":l?"":void 0,...x,disabled:f?void 0:m,...f?{"aria-disabled":!0}:{},onClick:f?ci:v,type:c,children:l?s.jsx(Ef,{kind:l.kind,caption:l.caption,children:b}):b}),g,f)}),Af=w.span`
  display: inline-grid;
  justify-items: center;
`,Rf=w.span`
  grid-area: 1 / 1;
`,Tf=w.span`
  grid-area: 1 / 1;
  visibility: hidden;

  &::before {
    content: attr(data-word);
  }
`;function Cf({shown:e,reserve:t}){return s.jsxs(Af,{children:[[...new Set(t)].map(n=>s.jsx(Tf,{"data-word":n,"aria-hidden":"true"},n)),s.jsx(Rf,{children:e})]})}function Mn(e){return"press"in e&&typeof e.press=="function"}function Lf(e){return"kind"in e?e:Fs(e,void 0)}function If(e){const{command:t,unavailable:n,advise:o,...r}=e;return Mn(t)?s.jsx($r,{...r,control:t}):s.jsx(bi,{...r,command:t,unavailable:n,advise:o})}function Pf(e){const{command:t,unavailable:n,advise:o,...r}=e;return Mn(t)?s.jsx($r,{...r,glyph:!0,control:t}):s.jsx(bi,{...r,glyph:!0,command:t,unavailable:n,advise:o})}function bi({command:e,unavailable:t,advise:n,...o}){const r=uo({command:Lf(e),unavailable:t,advise:n});return s.jsx($r,{...o,control:r})}function $r({control:e,glyph:t=!1,children:n,confirmLabel:o,refusedLabel:r=Zs,lostLabel:a=Qs,foundLabel:i=Js,confirmAriaLabel:l,sentAriaLabel:c,blockedAriaLabel:d,pressed:u,variant:f="default",tone:g="neutral",icon:m,confirmIcon:v,onPressReady:b,size:x="md",confirmTone:j="go",tip:$,"aria-label":M,...E}){const{phase:R,isSent:A,isArmed:F,isRefused:y,isLost:D,isFound:G,isBlocked:O,isUnavailable:I,isAdvised:L,adviceText:Y,isOffline:te,refusalText:fe,foundText:Z,lossText:pe,hasUnconfirmed:re,hasFailure:we,press:q,command:le}=e,_e=le.handle,be=le.members?void 0:zn(le),_=le.options.label,U=o!==void 0,ee=_?`${_} sent, not yet received`:"Sent, not yet received";p.useEffect(()=>{if(b)return b(()=>q(U)),()=>b(null)},[b,q,U]);const ae=t?A?s.jsx(gi,{"aria-hidden":"true"}):F?v??m??n:n:A?Ht:y?r:D?a:G?i:F?o:n,Ye=m!==void 0&&typeof ae=="string",Me=Ye?s.jsx(hi,{label:ae,icon:F?v??m:m}):!t&&!Ye&&typeof ae=="string"&&ae!==n?s.jsx(Df,{children:ae}):ae,He=[o,Ht,r,a,i],Pe=!t&&m===void 0&&typeof n=="string"&&He.every(X=>X===void 0||typeof X=="string"),V=He.filter(X=>X!==void 0).reduce((X,ke)=>ke.length>X.length?ke:X,Ht),ce=Gs()&&_e.railed===!0?null:y?fe:D?pe:G?Z:A?ee:null,qe=u===!0||F||y,Ve=Nf({restTone:f==="primary"?g:"neutral",filled:qe,isRefused:y,isFound:G,isArmed:F,confirmTone:j,tone:g}),Ee=O&&!I,Vt=Ee?t?"blocked":void 0:D||t&&(y||re||we)?"warn":void 0,$t=t?Hf:Bf,et=_e.sendStatus,Ae=[$,Y,et===void 0?null:Ys(et)].filter(Boolean).join(`
`),Ke=te?[$,xr].filter(Boolean).join(`
`):Ae||void 0;return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:Z??fe??pe??(A?ee:Ke),children:s.jsx($t,{type:"button","data-command-edge":Vt,$tone:Ve,$variant:f,$fit:Ye,$size:x,$pressed:qe,$armed:F,$blocked:Ee,"aria-pressed":u,"aria-disabled":O||te||void 0,"data-unconfirmed":re?"true":void 0,"data-failed":we?"true":void 0,"data-command-phase":R,"data-stream":te?"down":void 0,"data-predicted":Ee?void 0:qs(et)??(L?"at-risk":void 0),"data-gate":Ee?"blocked":L?"advised":ei(_e,be)?.undetermined?"undetermined":void 0,"aria-label":(y?fe??void 0:D?pe??void 0:G?Z??M:O?d??M:A?c??ee:F?l:M)??(Ye?ae:void 0),onClick:()=>q(o!==void 0),"data-rest-label":Pe?n:void 0,"data-armed-label":Pe?V:void 0,...E,children:Pe?s.jsx(zf,{children:Me}):Me})}),s.jsx(kt,{visuallyHidden:!0,children:ce})]})}function Ny(e){const{command:t,...n}=e;return Mn(t)?s.jsx(_r,{...n,control:t}):s.jsx(yi,{...n,command:t})}function Ff(e){const{command:t,...n}=e;return Mn(t)?s.jsx(_r,{...n,glyph:!0,control:t}):s.jsx(yi,{...n,glyph:!0,command:t})}function yi({command:e,state:t,name:n,unavailable:o,advise:r,children:a,sentWord:i,rows:l,modelled:c,marking:d,glyph:u,...f}){const g=v=>typeof a=="function"?a(v):typeof a=="string"?a:"",m=uo({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},toggle:{state:t,name:n??"",word:g,words:[...new Set([g(!0),g(!1)])],sentWord:i,rows:l,modelled:c,marking:d,unavailable:o,args:v=>v==null?void 0:e.toArgs(!(typeof v=="number"?v>0:v))},advise:r});return s.jsx(_r,{...f,glyph:u,control:m})}function Of(e,t){const{isOffline:n,isRefused:o,isLost:r,isBlocked:a,isUnavailable:i,isAdvised:l,adviceText:c,refusalText:d,lossText:u,toggleView:f,hasUnconfirmed:g,hasFailure:m}=e,v=f?.sentence??null,b=f?.confirmation==="held"||f?.confirmation==="modelled",x=n?xr:a&&!i||o?d:r?u:((b?null:v)??[t,c].filter(Boolean).join(`
`))||void 0,M=a&&!i?"blocked":o||r||g||m?"warn":void 0,E=(f?.unavailable??null)!==null||a,R=f?.unavailable??(a?d:null);return{markCarriesIt:b,toggleTip:x,edge:M,predicted:l?"at-risk":void 0,stream:n?"down":void 0,cannotPress:E,cannotPressReason:R}}function _r({control:e,glyph:t=!1,tone:n="go",size:o="md",icon:r,tip:a,"aria-label":i,...l}){const{phase:c,isOffline:d,isAdvised:u,toggleView:f,press:g}=e;if(!f)return null;const{marking:m,sentence:v}=f,{markCarriesIt:b,toggleTip:x,edge:j,cannotPress:$,cannotPressReason:M}=Of(e,a);return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:x,children:t?s.jsx(br,{type:"button","aria-pressed":f.on,"aria-disabled":$||void 0,"aria-label":i,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":j,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...l,children:f.confirmation==="sent"?s.jsx(gi,{"aria-hidden":"true"}):r}):s.jsx(xi,{type:"button",size:o,tone:f.on?n:void 0,pressed:f.on,"aria-pressed":f.on,disabled:$||void 0,disabledReason:M??void 0,marked:m,"aria-label":i,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":j,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...l,children:r!==void 0&&f.confirmation!=="sent"?r:s.jsx(Cf,{shown:f.word,reserve:f.reserve})})}),s.jsx(kt,{visuallyHidden:!0,children:b?"":v??""})]})}function Nf(e){return e.filled?e.isRefused?"warn":e.isFound?"neutral":e.isArmed?e.confirmTone:e.tone:e.restTone}const wi=dr`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.65; }
`,Df=w.span`
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;

  ${xn} {
    white-space: normal;
  }
`,zf=w.span`
  grid-area: 1 / 1;
  /* A face never grows past the button, so a word wider than the button is clipped inside it instead of spilling out. */
  min-width: 0;
  max-width: 100%;
  /* First in the cell's order, so the button's baseline is the face's and not an invisible sizer's. */
  order: -1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--gap-glyph);
`,Bf=w(ai)`
  letter-spacing: calc(0.04em * var(--tracking-scale));

  /* Shrinks below its word so the word can be measured and give way to the icon. */
  ${({$fit:e})=>e?"min-width: 0;":""}

  ${({$armed:e})=>e&&C`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${wi} 1s var(--ease-emphasis) infinite;
      }
    `}

  &:disabled {
    opacity: 0.5;
  }

  /* Dimmed toward the muted text token rather than faded, so the refusal reason stays readable; the warn border says the game refused. */
  ${({$blocked:e})=>e&&C`
      background: transparent;
      border-style: dashed;
      border-color: var(--color-warn-mark);
      color: var(--color-text-muted);
      cursor: help;

      @media (hover: hover) {
        &:hover:not(:disabled) {
          border-color: var(--color-warn-mark);
          color: var(--color-warn-text);
        }
      }
    `}

  /* Both labels sit invisibly in the one grid cell with the face, so the box is as wide as the wider of them. */
  &[data-rest-label] {
    display: inline-grid;
    justify-items: center;
  }
  &[data-rest-label]::before,
  &[data-rest-label]::after {
    grid-area: 1 / 1;
    visibility: hidden;
    height: 0;
  }
  &[data-rest-label]::before {
    content: attr(data-rest-label);
  }
  &[data-rest-label]::after {
    content: attr(data-armed-label);
  }
`,Hf=w(br)`
  ${({$armed:e})=>e&&C`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${wi} 1s var(--ease-emphasis) infinite;
      }
    `}
  ${({$blocked:e})=>e&&C`
      opacity: 0.5;
      cursor: help;
    `}
`,Zo=p.forwardRef(function(t,n){return t.command!==void 0?s.jsx(If,{...t}):s.jsx(xi,{ref:n,...t})}),Dy=w.button`
  background: none;
  border: none;
  color: var(--color-text-muted);
  font-size: var(--font-size-compact);
  font-family: inherit;
  cursor: pointer;
  padding: 0;
  text-decoration: underline;
  transition: color var(--duration-fast) var(--ease-standard);

  @media (hover: hover) {
    &:hover {
      color: var(--color-text-primary);
    }
  }
  ${qt}
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,ki=p.forwardRef(function(t,n){const o=p.useId();if(t.command!==void 0){const{command:$}=t;if("kind"in $&&$.kind==="value"?!0:Mn($)&&$.toggleView!==null){const{children:E,...R}=t;return s.jsx(Ff,{...R,icon:E})}return s.jsx(Pf,{...t})}const{pressed:r,disabledReason:a,mark:i,shortcut:l,command:c,...d}=t,u=li(d.disabled,a),f=ii({label:d["aria-label"],children:d.children,disabledReason:u?a:void 0}),g=f!==null&&l!==void 0&&!u?`${f} (${l})`:f,m=g!==null&&i&&!u?`${g}: ${i.label}`:g,{disabled:v,onClick:b,children:x,...j}=d;return di(s.jsxs(br,{ref:n,"aria-pressed":r,...j,disabled:u?void 0:v,...u?{"aria-disabled":!0}:{},...i?{"aria-describedby":o}:{},onClick:u?ci:b,children:[x,i?s.jsxs(s.Fragment,{children:[s.jsx(Wf,{"data-kind":i.kind,"aria-hidden":"true"}),s.jsx(Uf,{id:o,children:i.label})]}):null]}),m,u)}),jr=p.forwardRef(function(t,n){return s.jsx(ki,{ref:n,...t})}),zy=ki,Wf=w.span`
  position: absolute;
  top: 1px;
  right: 1px;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
  pointer-events: none;
  background: ${he.info};
  &[data-kind="ring"] {
    background: transparent;
    border: 1.5px solid ${he.info};
  }
`,Uf=w.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,By=w.div`
  display: flex;
  flex-direction: column;
  gap: ${({$boxed:e})=>e?"var(--gap-form-field-boxed)":"var(--gap-form-field)"};
  ${({$boxed:e})=>e?`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  padding: var(--inset-form-box);
`:""}
`,Xf=w.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,Hy=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-field-label-inline);
`,Gf=w.label`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,Wy=w.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,Uy=w.div`
  display: flex;
  gap: var(--gap-control-row);
  align-items: center;
`,Sr=C`
  background: var(--color-surface-raised);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-regular);
  color: var(--color-text-primary);
  font-size: var(--font-size-compact);
  padding: var(--inset-field);
  /* The kit's one control height, so a field beside a button stands as tall as it. */
  min-height: var(--control-height);

  &:focus {
    /* The accent border on the raised surface clears WCAG 1.4.11's 3:1. */
    border-color: var(--color-accent-fg);
    outline: none;
  }

  ${qt}

  /* The browser's own clear control ignores the theme; SearchBox draws the kit's. */
  &::-webkit-search-cancel-button {
    appearance: none;
  }

  @media (pointer: coarse) {
    min-height: var(--touch-target);
    padding: var(--inset-field-touch);
    /* 16px stops iOS Safari zooming on focus; a literal, because the threshold is absolute. */
    font-size: 16px;
  }
`,Yf=w.input`
  ${Sr}
  width: 100%;
  ${oi}
  &[data-command-phase] {
    /* Room for the word of a command inside the field, at its end. */
    padding-inline-end: 8ch;
  }
`,Xy=p.forwardRef(function(t,n){if(t.command)return s.jsx(Kf,{...t,command:t.command,forwardedRef:n});const{fit:o,...r}=t;return s.jsx($i,{ref:n,$fit:o===!0,...r})}),$i=w.select`
  ${Sr}
  width: ${({$fit:e})=>e?"auto":"100%"};
  justify-self: ${({$fit:e})=>e?"start":"stretch"};
  appearance: none;
  /* The native arrow hugs the field's edge and cannot be inset, so the chevron is two gradient strokes drawn clear of it. */
  background-image:
    linear-gradient(45deg, transparent 50%, var(--color-text-muted) 50%),
    linear-gradient(135deg, var(--color-text-muted) 50%, transparent 50%);
  background-position:
    calc(100% - var(--offset-select-arrow-far)) 50%,
    calc(100% - var(--offset-select-arrow-near)) 50%;
  background-size:
    var(--size-select-arrow) var(--size-select-arrow),
    var(--size-select-arrow) var(--size-select-arrow);
  background-repeat: no-repeat;
  padding-inline-end: var(--inset-field-select-end);
  ${oi}
  &[data-command-phase] {
    /* Room for the word inside the field, past the chevron. */
    padding-inline-end: calc(var(--inset-field-select-end) + 8ch);
  }

  @media (pointer: coarse) {
    padding-inline-end: var(--inset-field-select-end);
  }
`,qf=w.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--inset-field-select-end);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Vf=w.div`
  position: relative;
  width: 100%;
`;function Kf({command:e,value:t,unavailable:n,forwardedRef:o,children:r,...a}){const i=Sd({command:e,unavailable:n}),[l,c]=p.useState(null),d=i.control.isSent;return p.useEffect(()=>{d||c(null)},[d]),s.jsx(Se,{text:i.tip,children:s.jsxs(Vf,{children:[s.jsx($i,{...a,ref:o,value:l??t,...i.edge,onChange:u=>{i.inert||(c(u.target.value),i.send(u.target.value))},children:r}),s.jsx(qf,{"aria-hidden":"true",children:i.word}),s.jsx(kt,{visuallyHidden:!0,children:i.announce})]})})}const Gy=w.textarea`
  ${Sr}
  width: 100%;
  resize: vertical;
`;function _i(e){return/^(?:T[+−-]|[−-])/.exec(e)?.[0]??""}function ji({words:e,children:t}){return s.jsxs(s.Fragment,{children:[s.jsx("span",{"aria-hidden":"true",children:t}),s.jsx(dt,{"data-unit-word":"",children:e})]})}function Mr(e){return{readsAsOne:(t,n)=>e(t)===e(n)}}function Yy(e={}){return Mr(t=>je(t,e))}const Zf=.01;function qy({wraps:e=!1}={}){const t=n=>e?n-Math.floor(n):Math.min(1,Math.max(0,n));return{readsAsOne(n,o){const r=Math.abs(t(n)-t(o));return(e?Math.min(r,1-r):r)<=Zf}}}function Si(e,t,n){const o=Array.isArray(t)?t:[t];return e==null?o.length>0:o.some(r=>!n.readsAsOne(e,r))}function Er({value:e,clock:t=!1,precise:n=!1}){const o=typeof e=="number"?void 0:e,r=x=>typeof x=="number"?x:x.magnitude,a=x=>Rc(r(x),{ms:n,sign:t}),i=o!=null&&"state"in o?o:void 0,l=Mc(i);if(i?.value!==void 0&&l!==void 0)return Si(i.value,l,Mr(a))?s.jsx(Ko,{"data-held":"",kind:"modelled",caption:`${Ec}, last received ${a(i.value)}`,children:a(l)}):s.jsx(s.Fragment,{children:a(i.value)});const c=io(o,{drawsReckoning:!0}),{shown:d,held:u,mark:f,caption:g}=c,m=typeof e=="number"?e:d;if(m==null)return Xo;const v=a(m),b=Os({...c,shown:m});if(!u){const x=Ac(r(m)),j=s.jsx("span",{"data-figure":b["data-figure"],children:v});return x===void 0?j:s.jsx(Se,{text:x,announce:!1,children:s.jsx("span",{children:s.jsx(ji,{words:`${_i(v)}${x}`,children:j})})})}return s.jsx(Ko,{...b,kind:f??"held",caption:g,children:v})}const ka={left:!1,right:!1};function Qf(e){const[t,n]=p.useState(ka),o=p.useRef(ka);return p.useEffect(()=>{if(!e)return;const r=()=>{const l=e.scrollLeft>1,c=e.scrollLeft+e.clientWidth<e.scrollWidth-1;o.current.left===l&&o.current.right===c||(o.current={left:l,right:c},n(o.current))};r(),e.addEventListener("scroll",r,{passive:!0});const a=typeof ResizeObserver>"u"?null:new ResizeObserver(r);a?.observe(e);for(const l of Array.from(e.children))a?.observe(l);const i=new MutationObserver(()=>{for(const l of Array.from(e.children))a?.observe(l);r()});return i.observe(e,{childList:!0}),()=>{e.removeEventListener("scroll",r),a?.disconnect(),i.disconnect()}},[e]),t}const $a=w.div`
  position: absolute;
  top: 0;
  bottom: 0;
  ${({$position:e})=>e==="left"?"left: 0;":"right: 0;"}
  width: max(28px, var(--bleed-inline));
  pointer-events: none;
  opacity: ${({$visible:e})=>e?1:0};
  transition: opacity var(--duration-base) var(--ease-standard);
  background: linear-gradient(
    to ${({$position:e})=>e==="left"?"right":"left"},
    color-mix(in srgb, var(--color-highlight) 12%, transparent),
    color-mix(in srgb, var(--color-highlight) 0%, transparent) 100%
  );

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;function ho(e){const t=p.useRef(null),[n,o]=p.useState(e),[r,a]=p.useState(null);return p.useEffect(()=>{t.current!==r&&a(t.current)}),p.useEffect(()=>{if(!r||typeof ResizeObserver>"u")return;const i=new ResizeObserver(l=>{for(const c of l)c.contentRect.width>0&&c.contentRect.height>0&&o({w:Math.floor(c.contentRect.width),h:Math.floor(c.contentRect.height)})});return i.observe(r),()=>i.disconnect()},[r]),{ref:t,size:n}}const Jf='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function Mi(e){const t=e.closest("[data-panel-rail-frame], [data-command-list]");if(!t)return;const n=[...t.querySelectorAll("[data-dismiss]")],o=n.indexOf(e),r=n[o+1]??n[o-1];if(r&&r!==e){r.focus();return}const a=t.closest("[data-panel-rail-frame]"),i=a?a.parentElement?.querySelector("[data-panel-body]"):t.closest("[data-panel-body]");if(!i)return;const l=[...i.querySelectorAll(Jf)].find(c=>c!==e);if(l){l.focus();return}i.hasAttribute("tabindex")||i.setAttribute("tabindex","-1"),i.focus()}const bn=700;function Ar(e){const t=e.trim().split(/\s+/).filter(Boolean);return((t.length>1?t[t.length-1]:t[0]??"").replace(/[^a-zA-Z0-9]/g,"")||e).slice(0,4).toUpperCase()}const fo={"in-transit":1/6,"awaiting-reply":1/2,due:2/3,overdue:2/3,lost:2/3};function Ei(e){const t=e.reachEtaSeconds;if(e.hold&&t!==null&&t>0)return ep(e.hold);const n=Ai(e);if(t===null||n===null)return fo[e.predictedPhase];const o=n-t,r=e.replyEtaSeconds===null?1/3:2/3;return Math.max(0,Math.min(r,o/(3*n)))}function _a(e){const t=Ai(e);return t===null?0:Math.max(0,(1-Ei(e))*3*t)}function ep(e){return Math.max(0,Math.min(1,e.outbound))/3}function Ai(e){const t=e.reachEtaSeconds,n=e.replyEtaSeconds;return t!==null&&n!==null&&n>t?n-t:n===null&&e.oneWaySeconds!=null&&e.oneWaySeconds>0?e.oneWaySeconds:null}function Ri(e){return tp(e).map(t=>({id:t.id,label:t.label||t.command,etaSeconds:t.predictedPhase==="in-transit"?t.reachEtaSeconds:t.replyEtaSeconds,phase:t.predictedPhase,progress:t.settling==="confirmed"?1:Ei(t),glyph:t.glyph??Ar(t.label||t.command),...t.held?{held:!0}:{},...t.settling?{settling:t.settling,settleSeconds:t.settleSeconds??0}:{},...t.direction==="telemetry"?{flow:"inbound"}:{}}))}function tp(e){return e.some(t=>t.dispatchedAt!==void 0)?e.map((t,n)=>({item:t,index:n})).sort((t,n)=>(t.item.dispatchedAt??Number.NEGATIVE_INFINITY)-(n.item.dispatchedAt??Number.NEGATIVE_INFINITY)||t.index-n.index).map(({item:t})=>t):e}function Vy({oneWaySeconds:e,canQueue:t,alwaysBadge:n=!1}){return e===null||$c(e)!=="shown"?"none":n||_c({oneWaySeconds:De("s",e)})==="live"?"badge":t?"strip":"none"}const np={"in-transit":"↑","awaiting-reply":"↓",due:"↓",overdue:"!",lost:"?"},op={"in-transit":"in transit","awaiting-reply":"awaiting reply",due:"due",overdue:"overdue",lost:"unconfirmed"};function yn(e){return e.waiting?"waiting for a path":op[e.phase]}function rp(e){return e.flow==="inbound"&&e.phase==="in-transit"?"↓":np[e.phase]}const po=new Set(["overdue","lost"]),ap=180,sp=96;function Ti(e){return je(De("s",Math.max(0,e)))}function ip(e){let t=null;for(const n of e)n.etaSeconds!==null&&(t===null||n.etaSeconds<t)&&(t=n.etaSeconds);return t}const lp=1;function Rr(e){const t=yc(),n=p.useRef(t);n.current=t;const[o,r]=p.useState(e),a=p.useRef({eta:e,ut:Lo(t)}),i=p.useRef(e);return p.useEffect(()=>{const l=a.current.eta;(l===null!=(e===null)||l!==null&&e!==null&&Math.abs(e-l)>=lp)&&(a.current={eta:e,ut:Lo(n.current)},i.current=e,r(e))},[e]),p.useEffect(()=>{const l=setInterval(()=>{const{eta:c,ut:d}=a.current;if(c===null)return;const u=Lo(n.current);if(u===void 0)return;if(d===void 0){a.current={eta:c,ut:u};return}if(u<d){const g=i.current??c;a.current={eta:g,ut:u};return}const f=Math.max(0,c-(u-d));i.current=f,r(f)},1e3);return()=>clearInterval(l)},[]),o}function Lo(e){const t=e?.utNowEstimate();return t!==void 0&&Number.isFinite(t)?t:void 0}function cp({items:e,mode:t,density:n="auto",orientation:o="column","aria-label":r="In-flight commands",variant:a="inline",onDismiss:i}){const{ref:l,size:c}=ho({w:320,h:0}),d=a==="rail"||a==="expanded"?e:e.filter(f=>!f.settling);if(a==="rail")return d.length===0?null:s.jsx(dp,{items:d,"aria-label":r});if(a==="expanded")return d.length===0?null:s.jsx(wp,{items:d,"aria-label":r,onDismiss:i});const u=n!=="auto"?n:c.w>=ap?"full":c.w>=sp?"compact":"badge";return d.length===0?null:u==="badge"?s.jsx(up,{ref:l,items:d,mode:t,"aria-label":r}):s.jsx(Pi,{ref:l,role:"list","aria-label":r,"data-mode":t,"data-density":u,$row:o==="row",children:d.map(f=>s.jsx(hp,{item:f,$compact:u==="compact"},f.id))})}const yt=8,Ci=1/3;function dp({items:e,"aria-label":t}){const n=e.filter(o=>!o.settling);return s.jsx(fp,{role:"img","aria-label":`${t}: ${n.length} in flight`,children:e.map(o=>{const r=Math.max(0,Math.min(1,o.progress??fo[o.phase]));return s.jsx(Ii,{...o.settling?{"data-role":"settling","data-settling":o.settling}:{"data-role":"glow","data-phase":o.phase,...o.held?{"data-held":""}:{}},$settling:o.settling,style:{"--dot-colour":Li(o),"--dot-progress":r,"--settle-seconds":o.settleSeconds??0}},o.id)})})}const up=function({ref:t,items:n,mode:o,"aria-label":r}){const a=Rr(ip(n)),i=n.some(c=>po.has(c.phase)),l=a===null?`${n.length} in flight`:`${n.length} in flight, next in ${Ti(a)}`;return s.jsx(Se,{text:n.map(c=>c.label).join(`
`),focusable:!0,children:s.jsx(Pi,{ref:t,role:"group","aria-label":`${r}: ${l}`,"data-mode":o,"data-density":"badge",$row:!1,children:s.jsxs(Fi,{$phase:i?"overdue":"in-transit",children:[s.jsx(Oi,{"aria-hidden":"true",$pulse:!i,children:"↑"}),s.jsxs(Ni,{children:[n.length,a!==null&&s.jsxs(s.Fragment,{children:[" · ",s.jsx(Er,{value:Math.max(0,a)})]})]})]})})})};function hp({item:e,$compact:t}){const n=Rr(e.etaSeconds),o=po.has(e.phase),r=n===null?`${e.label}, ${yn(e)}`:`${e.label}, ${Ti(n)}`;return s.jsxs(Fi,{$phase:e.phase,role:"listitem",...t?{"aria-label":r,title:r}:{},children:[s.jsx(Oi,{"aria-hidden":"true",$pulse:!o,$inherit:o,children:rp(e)}),!t&&s.jsx(Ap,{children:e.label}),s.jsx(Ni,{children:n===null?yn(e):s.jsx(Er,{value:Math.max(0,n)})})]})}const qn=dr`
  from { opacity: 1; }
  to { opacity: 0; }
`,fp=w.div`
  position: relative;
  display: block;
  width: 100%;
  height: 16px;
  /* Clips the part of each dot above the strip, whatever box holds it. */
  overflow: hidden;
`,pp=14;function gp(e,t,n){const o=Math.min(pp,(n-yt)/Math.max(1,t)),r=Math.ceil(e/2)*(e%2===1?1:-1),a=n/2+r*o;return Math.max(0,Math.min(n-yt,a-yt/2))}function ja({items:e,height:t}){return s.jsx(xp,{role:"group","aria-label":"Commands on the rail",style:{height:t},children:e.map((n,o)=>{const r=Math.max(0,Math.min(1,n.progress??fo[n.phase]));return s.jsx(Se,{text:n.settling?null:`${n.label}, ${yn(n)}`,announce:!1,focusable:!n.settling,children:s.jsx(Ii,{...n.settling?{"data-role":"settling","data-settling":n.settling,"aria-hidden":!0}:{role:"img","aria-label":`${n.label}, ${yn(n)}`,"data-role":"glow","data-phase":n.phase,...n.held?{"data-held":""}:{}},"data-lane":o,$settling:n.settling,$lane:!0,style:{"--dot-colour":Li(n),"--dot-progress":r,"--settle-seconds":n.settleSeconds??0,"--lane-top":`${gp(o,e.length,t)}px`}})},n.id)})})}function Li(e){return e.settling==="confirmed"?"var(--color-accent-fg)":e.held||e.settling==="failed"||po.has(e.phase)?he.warn:"var(--color-accent-fg)"}const mp=e=>e==="confirmed"?C`
        transition: left var(--settle-time) var(--ease-linear);
        animation: ${qn} ${bn}ms var(--ease-standard) var(--settle-time) forwards;
      `:e==="failed"?C`
          animation: ${qn} ${bn}ms var(--ease-standard) forwards;
        `:null,vp=dr`
  from { top: ${-yt*(1-Ci)}px; }
  to { top: var(--lane-top); }
`,xp=w.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`,Ii=w.span`
  position: absolute;
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  top: ${-yt*(1-Ci)}px;
  /* The dot's own width is kept inside the strip, so it is whole at both ends. */
  left: calc((100% - ${yt}px) * var(--dot-progress));
  width: ${yt}px;
  height: ${yt}px;
  border-radius: var(--radius-circle);
  background: var(--dot-colour);
  box-shadow:
    0 0 6px 2px color-mix(in srgb, var(--dot-colour) 60%, transparent),
    0 0 14px 4px color-mix(in srgb, var(--dot-colour) 25%, transparent);

  ${({$lane:e,$settling:t})=>e&&C`
      top: var(--lane-top);
      /* A hover target a little larger than the dot, so its name is easy to find. */
      pointer-events: ${t?"none":"auto"};
      &::before {
        content: "";
        position: absolute;
        inset: -4px;
      }
    `}

  @media (prefers-reduced-motion: no-preference) {
    transition: left var(--duration-slow) var(--ease-linear);
    ${({$settling:e})=>mp(e)}
    ${({$lane:e,$settling:t})=>e&&!t&&C`
        animation: ${vp} var(--duration-base) var(--ease-entrance);
      `}
  }
`,bp=54,pn=5,yp=3,Tr=bp-8-pn,Vn=60,Sa={"in-transit":"var(--color-accent-fg)","awaiting-reply":"var(--color-accent-fg)",due:"var(--color-accent-fg)",overdue:he.warn,lost:he.warn};function wp({items:e,"aria-label":t,onDismiss:n}){const[o,r]=p.useState(null),a=Qf(o),i=a.left||a.right;return s.jsxs($p,{"data-command-list":"",children:[s.jsx(_p,{ref:r,role:"list","aria-label":t,...i?{tabIndex:0,"data-scrolls":""}:{},children:e.map(l=>s.jsx(kp,{item:l,onDismiss:n},l.id))}),s.jsx($a,{$position:"left",$visible:a.left}),s.jsx($a,{$position:"right",$visible:a.right})]})}function kp({item:e,onDismiss:t}){const n=e.glyph??Ar(e.label),o=e.settling==="confirmed"?Sa["awaiting-reply"]:e.held||e.settling==="failed"?he.warn:Sa[e.phase],r=Math.max(0,Math.min(1,(e.progress??fo[e.phase])*1.5)),a=po.has(e.phase)&&!!t&&!e.settling,i=`${e.label}, ${yn(e)}`;return s.jsxs(jp,{role:"listitem","aria-label":i,...e.settling?{"data-settling":e.settling,"aria-hidden":!0}:{"data-phase":e.phase,...e.held?{"data-held":""}:{}},$settling:e.settling,style:{color:o,"--settle-seconds":e.settleSeconds??0},children:[s.jsx(Se,{text:a?`Dismiss ${e.label}`:i,announce:!1,children:s.jsxs(Sp,{as:a?"button":"div",...a?{type:"button","data-dismiss":"",onClick:l=>{Mi(l.currentTarget),t?.(e.id)},"aria-label":`Dismiss ${e.label}`}:{"aria-hidden":!0},children:[s.jsx("span",{className:"glyph","aria-hidden":"true",children:n}),a&&s.jsx("span",{className:"dismiss","aria-hidden":"true",children:"✕"})]})}),s.jsx(Mp,{children:s.jsx("span",{className:"fill",style:{"--fill-ratio":r}})})]})}const $p=w.div.attrs({role:"group"})`
  container-type: inline-size;
  /* Never shrinks in the rail's flex column, so a combined pinned rail shows the whole tile row. */
  flex: 0 0 auto;
  /* The row container the tiles sit in; its horizontal inset matches the standard content margin. */
  margin: var(--outset-command-strip);
  /* The inset equals (panel radius - tile radius), so the first tile's corner nests concentrically in the panel's. */
  --queue-panel-radius: calc(var(--radius-floating) * 2);
  --queue-tile-inset: calc(var(--queue-panel-radius) - var(--radius-regular));
  padding: var(--queue-tile-inset);
  height: calc(
    ${Tr}px + ${pn}px + (var(--queue-tile-inset) * 2)
  );
  border-radius: var(--queue-panel-radius);
  background: color-mix(in srgb, var(--color-surface-raised) 68%, transparent);
  backdrop-filter: blur(6px);
  overflow: hidden;
  /* Holds the overflow glows over the row's edges. */
  position: relative;
`,_p=w.div`
  display: flex;
  flex-direction: row;
  /* Centred on the cross axis so both margins match; the main axis fills from the start, so a short queue reads as started. */
  align-items: center;
  justify-content: flex-start;
  gap: ${yp}px;
  width: 100%;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  /* Native scrollbar hidden: the edge glows show scroll state. */
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  ${jn}
`,jp=w.div`
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  display: flex;
  flex: 0 0 auto;
  flex-direction: row;
  min-width: 0;
  min-height: 0;

  @media (prefers-reduced-motion: no-preference) {
    ${({$settling:e})=>e==="confirmed"?C`
            animation: ${qn} ${bn}ms var(--ease-standard)
              var(--settle-time) forwards;
            .fill {
              transition:
                height var(--settle-time) var(--ease-linear),
                width var(--settle-time) var(--ease-linear);
            }
          `:e==="failed"?C`
              animation: ${qn} ${bn}ms var(--ease-standard) forwards;
            `:null}
  }

  @container (min-width: ${Vn}px) {
    flex-direction: column;
  }
`,Sp=w.div`
  --s: ${Tr}px;
  flex: 0 0 var(--s);
  width: var(--s);
  height: var(--s);
  align-self: center;
  position: relative;
  display: grid;
  place-items: center;
  margin: 0;
  padding: 0;
  appearance: none;
  font: inherit;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-bold);
  color: currentColor;
  background: color-mix(in srgb, currentColor 10%, var(--color-surface-raised));
  border: var(--border-width-hairline) solid currentColor;
  border-right: 0;
  border-radius: var(--radius-regular) 0 0 var(--radius-regular);
  overflow: hidden;

  @container (min-width: ${Vn}px) {
    border-right: var(--border-width-hairline) solid currentColor;
    border-bottom: 0;
    border-radius: var(--radius-regular) var(--radius-regular) 0 0;
  }

  .glyph {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    color: var(--color-text-primary);
  }
  .dismiss {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    opacity: 0;
    background: color-mix(in srgb, currentColor 22%, var(--color-surface-sunken));
  }

  &:is(button) {
    cursor: pointer;
  }
  &:is(button):hover .dismiss,
  &:is(button):focus-visible .dismiss {
    opacity: 1;
  }
  &:is(button):hover .glyph,
  &:is(button):focus-visible .glyph {
    opacity: 0;
  }
  /* Not the kit's shared ring: every other part of the tile follows the phase colour through currentColor. */
  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 1px;
  }
`,Mp=w.div`
  --s: ${Tr}px;
  position: relative;
  flex: 0 0 ${pn}px;
  width: ${pn}px;
  height: var(--s);
  overflow: hidden;
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid currentColor;
  border-radius: 0 var(--radius-regular) var(--radius-regular) 0;

  @container (min-width: ${Vn}px) {
    width: var(--s);
    height: ${pn}px;
    border-radius: 0 0 var(--radius-regular) var(--radius-regular);
  }

  .fill {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: calc(var(--fill-ratio, 0) * 100%);
    background: currentColor;
  }
  @container (min-width: ${Vn}px) {
    .fill {
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: calc(var(--fill-ratio, 0) * 100%);
      height: auto;
    }
  }
`,Pi=w.div`
  flex: 0 0 auto;
  display: flex;
  flex-direction: ${({$row:e})=>e?"row":"column"};
  flex-wrap: ${({$row:e})=>e?"wrap":"nowrap"};
  column-gap: var(--gap-command-list-column);
  gap: var(--gap-command-list-row);
  padding: var(--inset-command-list);
  font-family: var(--font-family-mono);
  font-size: var(--font-size-compact);
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
`,Ep={"in-transit":C`
    color: var(--color-text-primary);
  `,"awaiting-reply":C`
    color: var(--color-text-muted);
  `,due:C`
    color: var(--color-text-muted);
  `,overdue:C`
    color: ${Oe.warn};
  `,lost:C`
    color: ${Oe.warn};
  `},Fi=w.div`
  display: flex;
  align-items: baseline;
  gap: var(--gap-command-row);

  ${({$phase:e})=>Ep[e]}
`,Oi=w.span`
  flex: 0 0 auto;
  color: ${({$inherit:e})=>e?"inherit":"var(--color-accent-fg)"};

  ${({$pulse:e})=>e&&C`
      @media (prefers-reduced-motion: no-preference) {
        animation: in-flight-list-pulse 1.6s var(--ease-emphasis) infinite;
      }
    `}

  @keyframes in-flight-list-pulse {
    50% {
      opacity: 0.35;
    }
  }
`,Ap=w.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ni=w.span`
  flex: 0 0 auto;
`,Rp="Awaiting first signal";function Ky({expectedIn:e}){const t=e??0,n=Number.isFinite(t)&&t>0;return s.jsxs(s.Fragment,{children:[Rp,n&&Ls()&&s.jsx(Tp,{total:t})]})}function Tp({total:e}){return s.jsx(Cp,{seconds:Rr(e)??0})}function Cp({seconds:e}){return e>0?s.jsxs(s.Fragment,{children:[" ",s.jsx(id,{level:"muted",children:s.jsx(Er,{value:Math.ceil(e)})})]}):null}const Cr=e=>C`
  --fit-box: ${e};
`,Lp=e=>C`
  --fit-mask: ${e};
`;function Di(e){return e==="go"||e==="info"?"caution":e}function Kn({tone:e,size:t="md",live:n=!1,report:o,held:r,children:a,...i}){const l=Ns(r),c=l===void 0?e:Di(e),d=c===void 0||c==="neutral"?void 0:c,u=o?.label??(typeof a=="string"?a:"");ur(o?{id:o.id,severity:d??"go",label:u}:null);const f=n?{role:"status","aria-live":"polite"}:{},g=l===void 0?null:hr(l),m=Reflect.get(i,"data-tooltip")!==void 0,{anchor:v,tip:b}=Sn(m?null:g);return s.jsxs(s.Fragment,{children:[s.jsxs(Op,{$severity:d,$size:t,...f,...v,...i,children:[a,g!==null&&s.jsxs(s.Fragment,{children:[s.jsx(Np,{"aria-hidden":"true","data-held-mark":""}),s.jsxs(dt,{"data-unit-currency":"",children:[", ",g]})]})]}),b]})}const Ip=C`
  background: var(--color-surface-raised);
  border-color: var(--color-border-subtle);
  color: var(--color-text-muted);
`,Pp={go:C`
    background: transparent;
    border-color: ${he.go};
    color: ${Oe.go};
  `,info:C`
    background: transparent;
    border-color: ${he.info};
    color: ${Oe.info};
    box-shadow: 0 0 4px 0 color-mix(in srgb, ${he.info} 40%, transparent);
  `,caution:C`
    background: transparent;
    border-color: ${he.caution};
    color: ${Oe.caution};
    box-shadow: 0 0 5px 0 color-mix(in srgb, ${he.caution} 45%, transparent);
  `,warn:C`
    background: transparent;
    border-color: ${he.warn};
    color: ${Oe.warn};
    box-shadow: 0 0 6px 1px color-mix(in srgb, ${he.warn} 55%, transparent);
  `,nogo:C`
    background: transparent;
    border-color: ${he.nogo};
    color: ${Oe.nogo};
    box-shadow: 0 0 8px 2px color-mix(in srgb, ${he.nogo} 65%, transparent);
  `,offline:C`
    background: transparent;
    border-color: ${he.offline};
    color: ${Oe.offline};
  `},Fp={sm:C`
    font-size: var(--font-size-caption);
    padding: var(--inset-chip);
  `,md:C`
    font-size: var(--font-size-compact);
    padding: var(--inset-chip-roomy);
  `},Op=w.span`
  display: inline-block;
  position: relative;
  /* Sized by its own text, never stretched to a taller flex sibling. */
  align-self: center;
  ${Cr("badge")}
  border: var(--border-width-hairline) solid;
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  white-space: nowrap;

  border-radius: var(--radius-pill);

  ${({$size:e})=>Fp[e]}
  ${({$severity:e})=>e===void 0?Ip:Pp[e]}

  /*
   * A badge longer than its container ends in an ellipsis instead of running
   * off the edge, at any width. The header folds its own badges, and the held
   * mark hangs outside the box, so the clip leaves it room.
   */
  max-width: 100%;
  overflow: clip;
  overflow-clip-margin: ${ue.held.domSize};
  text-overflow: ellipsis;
  [data-panel-header] & {
    max-width: none;
    overflow: visible;
    text-overflow: clip;
  }
`,Np=w.span`
  position: absolute;
  top: 0;
  right: 0;
  width: ${ue.held.domSize};
  height: ${ue.held.domSize};
  transform: translate(45%, -45%);
  background: ${ue.held.color};
  box-shadow: 0 0 0 1px var(--color-surface-panel);
  pointer-events: none;
`,Dp={},zp={byKey:new Map,unaddressed:void 0,separate:!1};function Ma(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals}function Bp(e,t){if(e.separate!==t.separate||!Ma(e.unaddressed,t.unaddressed)||e.byKey.size!==t.byKey.size)return!1;for(const[n,o]of e.byKey)if(!Ma(o,t.byKey.get(n)))return!1;return!0}function Hp(e,t,n,o){const r=new Map;e!==void 0&&r.set(fr(e),n);for(const[a,i]of Object.entries(t??{}))i!==void 0&&r.set(Lc(a),i);return{byKey:r,unaddressed:e===void 0&&t===void 0?n:void 0,separate:o}}function Wp(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals&&e.durationUnits===t.durationUnits}function Up(e,t){return e!==void 0&&e.reading===t.reading&&e.unit===t.unit&&e.position?.base===t.position?.base&&e.position?.rung===t.position?.rung}function Xp(){const e=new Set,t=new Set;return{family:e,subscribe(n){return t.add(n),()=>{t.delete(n)}},sweep(n){const o=[...e].sort((a,i)=>a.depth-i.depth);let r=!1;for(const a of o)a.resettle(n)&&(r=!0);if(r)for(const a of t)a()}}}function Gp(e){const t=new Map,n=new Map,o=new Set,r=e?.root??Xp();let a=zp;const i=c=>{let d;for(const u of c){const f=u.position;f!==void 0&&(d===void 0||f.base>d.base)&&(d=f)}return d?.rung},l={root:r,depth:e===void 0?0:e.depth+1,hold(c,d,u){const f=t.get(c);if(u===void 0)f!==void 0&&(f.delete(d),f.size===0&&t.delete(c));else{if(Up(f?.get(d),u))return;f===void 0?t.set(c,new Map([[d,u]])):f.set(d,u)}e===void 0?r.sweep(c):e.hold(c,d,u)},settled:c=>n.get(c),readsAsOneFigure:c=>o.has(c),setPolicy(c){if(!Bp(a,c)){a=c;for(const d of t.keys())r.sweep(d)}},resettle(c){const d=[...t.get(c)?.values()??[]],u=e?.settled(c),f=a.byKey.get(c)??a.unaddressed??Dp,g=f.format??u?.format??i(d),m=f.as??u?.as,v=a.separate?Pc(d,{format:g,as:m}):void 0,b=f.decimals??(a.separate?v:u?.decimals),x=f.decimals!==void 0?void 0:a.separate?v===void 0?void 0:Ic(v):u?.durationUnits,j=g===void 0&&m===void 0&&b===void 0&&x===void 0?void 0:{...g!==void 0&&{format:g},...m!==void 0&&{as:m},...b!==void 0&&{decimals:b},...x!==void 0&&{durationUnits:x}},$=a.separate&&Ds(d,{format:g,as:m,decimals:b,durationUnits:x}),M=$!==o.has(c);return $?o.add(c):o.delete(c),Wp(n.get(c),j)?M:(j===void 0?n.delete(c):n.set(c,j),!0)},attach(){r.family.add(l);for(const c of t.keys())r.sweep(c)},detach(){r.family.delete(l)}};return r.family.add(l),l}const Lr={root:{family:new Set,subscribe:()=>()=>{},sweep:()=>{}},depth:0,hold:()=>{},settled:()=>{},readsAsOneFigure:()=>!1,setPolicy:()=>{},resettle:()=>!1,attach:()=>{},detach:()=>{}},wn=p.createContext(Lr);function Yp(){return p.useContext(wn)!==Lr}function Zy({children:e,of:t,pins:n,format:o,as:r,decimals:a,separate:i=!1}){const l=p.useContext(wn),[c]=p.useState(()=>Gp(l===Lr?void 0:l));return p.useLayoutEffect(()=>(c.attach(),()=>c.detach()),[c]),p.useLayoutEffect(()=>{c.setPolicy(Hp(t,n,{format:o,as:r,decimals:a},i))},[c,t,n,o,r,a,i]),s.jsx(wn.Provider,{value:c,children:e})}function qp(e,t={}){const n=p.useContext(wn),o=p.useId(),r=Ps(e),a=e?.unit,l=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||r===null?void 0:fr(a),c=l===void 0||r===null||a===void 0||Tc(a)===void 0?void 0:Cc(r,a),d=c?.base,u=c?.rung;return p.useLayoutEffect(()=>{if(!(l===void 0||r===null||a===void 0))return n.hold(l,o,{reading:r,unit:a,...d!==void 0&&u!==void 0&&{position:{base:d,rung:u}}}),()=>n.hold(l,o,void 0)},[n,o,l,r,a,d,u]),p.useSyncExternalStore(n.root.subscribe,()=>l===void 0?void 0:n.settled(l),()=>{})}function Qy(e,t={}){const n=p.useContext(wn),r=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||Ps(e)===null||e===null||e===void 0?void 0:fr(e.unit);return p.useSyncExternalStore(n.root.subscribe,()=>r===void 0?!1:n.readsAsOneFigure(r),()=>!1)}const Vp=Bc,Kp={sci:gf,rep:pf},zi=w.span`
  /* Relative to the parent's font size with a floor; attached symbols keep full size, and icons take 0.9em so a thin stroke stays legible. */
  font-size: ${({$attached:e,$icon:t})=>e?"1em":t?"0.9em":"max(0.72em, 10px)"};
  /* No margin: the number-unit gap is a thin space character in the markup, so it survives copying. */
  /* "m/s" and "kg/m³" must never wrap mid-symbol. */
  white-space: nowrap;
  /* A unit must survive an uppercasing parent: m and M are metre and mega. */
  text-transform: none;
  /* A glyph centres on the digits beside it rather than sitting on their baseline; the offset is in em so it holds at every size. */
  ${({$icon:e})=>e?"display: inline-flex; align-items: center; vertical-align: -0.12em;":""}
`,Zp=w.span`
  white-space: nowrap;
  ${({$mark:e,$elsewhere:t})=>e!==null?C`
          position: relative;
          ${mi(e,t)}
        `:""}
`,Qp=w.span`
  color: var(--color-text-muted);
  white-space: nowrap;
`,Jp=w(dt)`
  user-select: none;
`,Bi=w(dt)`
  user-select: none;
`,eg=" ";function tg(e,t,n,o){if(t===void 0)return null;const r=g=>zs(g.magnitude,g.unit,{...n,format:o}).value,a=(g,m)=>r(m.minus(g)),i=Ds([t.lo,t.hi],{...n,format:o});if(!Si(e,[t.lo,t.hi],Mr(r)))return null;const l=a(t.lo,t.value),c=a(t.value,t.hi),d=g=>/^[-+\u2212]?[0.,\s]*$/.test(g);if(!i&&d(l)&&d(c))return null;const u=r(t.value)===r(e),f={...n,format:o};return{oneFigure:i,plusMinus:!i&&u&&l===c?c:null,lo:r(t.lo),hi:r(t.hi),loSaid:da(t.lo,f),hiSaid:da(t.hi,f),kind:t.kind}}function ng(e,t){const n=t===null?null:`with bands at ${t.loSaid} and ${t.hiSaid}`;return e===null?n:n===null?e:`${e}, ${n}`}function Io({token:e,className:t,spaced:n}){const o=Oc(e,Nc(e));if(o==="")return null;const r=Dc(o),a=zc(o),i=Kp[a?.head??o],l=Vp.has(o),c=r!==void 0;return s.jsxs(s.Fragment,{children:[n&&!l?eg:null,s.jsx(Se,{text:r,announce:!1,children:s.jsxs(zi,{$attached:l,$icon:i!==void 0,className:t,"data-unit":e,children:[i?s.jsxs(s.Fragment,{children:[s.jsx(i,{size:"1em"}),a&&s.jsxs("span",{"aria-hidden":"true",children:["/",a.rest]})]}):c?s.jsx("span",{"aria-hidden":"true",children:o}):o,c&&s.jsxs(Bi,{"data-unit-word":"",children:[" ",r]})]})})]})}function Ea({value:e,children:t,className:n,hideUnitInGroup:o,reckoned:r,marked:a,elsewhere:i,...l}){const c=io(e,{drawsReckoning:r}),d=a!=null&&!c.held&&c.shown!=null?{...c,held:!0,mark:a.kind,caption:a.caption}:c,{shown:u,held:f,mark:g,band:m}=d,v=i!=null&&i!==""&&u!=null,b=g??(v?"current":null),x=v?[d.caption,i].filter(Boolean).join("; "):d.caption,j=qp(u,l),$=Yp(),M=o===!0&&$,E=j===void 0?l:{...j,...l},R=zs(u?.magnitude,u?.unit,E),A=u==null||m===null||!f?null:tg(u,bc(m,u.unit),E,R.rung),F=u==null?void 0:Fc(u),y=ng(x,A),{anchor:D,tip:G}=Sn(F===void 0?y:y===null?F:`${F}, ${y}`);if(e!==void 0||t===void 0){const O=s.jsxs(s.Fragment,{children:[R.value,!M&&s.jsx(Io,{token:R.symbol,spaced:!0})]});return s.jsxs(Zp,{className:n,$mark:b,$elsewhere:v,...Os(d),...D,children:[F===void 0?O:s.jsx(ji,{words:`${_i(R.value)}${F}`,children:O}),A!==null&&s.jsxs(Qp,{"data-unit-band":"",children:[A.oneFigure?s.jsxs(s.Fragment,{children:[" (",s.jsx("span",{"aria-hidden":"true",children:"~"}),s.jsx(Bi,{"data-unit-word":"",children:"approximately "}),A.lo]}):A.plusMinus===null?` (${A.lo} to ${A.hi}`:` ± ${A.plusMinus}`,!M&&s.jsx(Io,{token:R.symbol,spaced:!0}),A.plusMinus===null?")":null]}),b!==null&&s.jsx(vi,{kind:b,elsewhere:v}),x!==null&&s.jsxs(Jp,{"data-unit-currency":"",children:[", ",x]}),G]})}return typeof t!="string"?s.jsx(zi,{$attached:!1,$icon:!1,className:n,children:t}):s.jsx(Io,{token:t,className:n,spaced:!1})}const og={between:"space-between",start:"flex-start",center:"center",end:"flex-end"},rg={center:"center",start:"flex-start",baseline:"baseline"},ag=p.forwardRef(function({justify:t="between",align:n="center",gap:o,wrap:r=!1,children:a,...i},l){return s.jsx(sg,{ref:l,$justify:t,$align:n,$gap:o,$wrap:r,...i,children:a})}),sg=w.div`
  display: flex;
  align-items: ${({$align:e})=>rg[e]};
  justify-content: ${({$justify:e})=>og[e]};
  gap: ${({$gap:e})=>e?Bt[e]:"var(--gap-related)"};
  ${({$wrap:e})=>e?"flex-wrap: wrap;":""}
  min-width: 0;
`;function Zn(e){const t=Ns(e.held);return t===void 0?{label:e.label,tone:e.tone,title:e.title}:{label:e.label,tone:Di(e.tone),title:e.title??`${e.label}: ${hr(t)}`,held:t}}const ig=.72,lg=.76;function Qo({size:e,kind:t="held",figureSize:n}){return s.jsx("tspan",{dy:n===void 0?-e*.55:-(n*ig-e*lg),fontSize:e,fill:ue[t].color,"data-held-mark":"","data-reckoning-mark":t,children:ue[t].glyph})}function Jy({end:e,x1:t,y1:n,x2:o,y2:r}){return s.jsx("line",{"data-bound":e,x1:t,y1:n,x2:o,y2:r,stroke:"var(--color-text-primary)",strokeWidth:2,opacity:.62,pointerEvents:"none"})}function Hi(e,t){return t===null?e:`${e}, ${t}`}function cg(e){return e===null?{}:{"data-currency-in-name":""}}function ew({x:e,y:t,size:n,children:o}){return s.jsx("text",{x:e,y:t,textAnchor:"middle",fontSize:n,fill:"var(--color-text-muted)",children:o})}function Aa(e,t){return t?.state!=="held"?e:{...t,value:e}}function bt(e){return e.kind==="continuous"?"ribbon":"dot"}function dg(e){return e.delivery==="acked"}function ug(e){return e.direction==="command"?"outbound":"inbound"}function Wi(e){return e.direction==="command"?"--color-accent-fg":"--color-info-mark"}function go(e){return`${e.direction}/${e.kind}/${e.delivery}`}const hg={"command/event/acked":"in-flight-row","command/discrete/acked":"in-flight-row","command/continuous/acked":"continuous-strip","telemetry/continuous/fire-and-forget":"continuous-strip","telemetry/event/fire-and-forget":"in-flight-row","telemetry/discrete/fire-and-forget":"in-flight-row"};function Ir(e){return hg[go(e)]??null}const Ra=new Set;function Ui(e,t){const n=go(e);if(Ra.has(n))return;Ra.add(n);const o=`Delay rail entry "${t}" is tagged ${n}, and no renderer draws that combination, so it will not appear on the rail. Declare a renderer for it in ui-kit's railTags.ts, or correct the entry's tags.`;Ls()?vc.error(o):console.error(o)}const Xi=16,Xt=Xi/2,Jo=5.5,fg=2,pg=e=>Number.isFinite(e)?e<0?0:e>1?1:e:0;function Pr(e,t,n){return t>0?Math.min(e.length-1,t)/t*n:0}function gg(e,t,n){const o=Math.min(e.length,t);return Math.min(Math.max(1,Math.ceil(n/fg)),Math.max(2,Math.round(o)))}function mg(e,t,n){if(e.length===0)return"";const o=Pr(e,t,n);if(!(o>0))return`M0.00,${Xt.toFixed(2)}`;const r=gg(e,t,o),a=o/n*(t/r),i=e.length-1,l=[];for(let c=0;c<=r;c++){const d=Math.min(c/r*o,o),u=Math.max(0,Math.round((c-.5)*a)),f=Math.min(i,Math.round((c+.5)*a));let g=0;for(let v=u;v<=Math.max(u,f);v++)g=Math.max(g,pg(e[i-Math.min(v,i)]));const m=(c%2===0?-1:1)*g*Jo;l.push(`${d.toFixed(2)},${(Xt+m).toFixed(2)}`)}return`M${l.join(" L")}`}const vg=.25;function xg(e,t,n){const o=Pr(e,t,n);if(!(o>0))return"";const r=e.length-1,a=Math.max(1,Math.min(Math.round(Math.min(e.length,t)),Math.ceil(o/vg))),i=o/n*(t/a),l=[],c=[];for(let d=0;d<a;d++){const u=Math.max(0,Math.round(d*i)),f=Math.min(r,Math.max(u,Math.round((d+1)*i)-1));let g=0,m=0;for(let $=u;$<=f;$++){const M=e[r-$];M&&(Number.isFinite(M.lo)&&(g=Math.min(g,Math.max(-1,M.lo))),Number.isFinite(M.hi)&&(m=Math.max(m,Math.min(1,M.hi))))}const v=d/a*o,b=(d+1)/a*o,x=(Xt-m*Jo).toFixed(2),j=(Xt-g*Jo).toFixed(2);l.push(`${v.toFixed(2)},${x}`,`${b.toFixed(2)},${x}`),c.unshift(`${b.toFixed(2)},${j}`,`${v.toFixed(2)},${j}`)}return`M${l.join(" L")} L${c.join(" L")} Z`}const Fr=.05;function kn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}const Ta=.02,Ca=1.5,bg=.25,Qn=["--color-data-1","--color-data-2","--color-data-3","--color-data-4"],mo=100,hn=30,yg=1.5,Ie=2,wg=4,ct=hn-Ie-wg,Qe=(e,t,n)=>n+(t<=0?0:Math.min(1,e/t))*(mo-n*2),rn=e=>Ie+(1-Math.max(0,Math.min(1,e)))*ct,Gi=e=>e==="inline"?yg:0;function tw(e="inline"){const t=Gi(e);return(mo-t*2)/3}function Yi({tags:e,who:t}){return Ui(e,t),s.jsx("g",{"data-rail-unrepresented":go(e),"data-rail-entry":t})}function Et(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function La(e,t){if(e.length===0||e[0].age>=t)return e;const n=e.findIndex(c=>c.age>=t);if(n===-1)return[];const o=e[n-1],r=e[n],a=r.age-o.age||1,i=(t-o.age)/a,l=o.value+i*(r.value-o.value);return[{age:t,value:l},...e.slice(n)]}function Ia(e,t){if(e.length===0||e[e.length-1].age<=t)return e;const o=e.findIndex(d=>d.age>t),r=e.slice(0,o),a=e[o],i=r[r.length-1];if(!i)return[{age:t,value:a.value}];const l=a.age-i.age||1,c=(t-i.age)/l;return[...r,{age:t,value:i.value+c*(a.value-i.value)}]}const kg=.25;function gn(e,t){if(e.length===0)return null;const n=e[0],o=e[e.length-1];if(t<=n.age)return n.value;if(t>o.age)return null;if(t===o.age)return o.value;for(let r=1;r<e.length;r++){const a=e[r];if(t<=a.age){const i=e[r-1],l=(t-i.age)/(a.age-i.age||1);return i.value+l*(a.value-i.value)}}return o.value}function $g(e,t,n){const o=t.length>0&&t[t.length-1].age>=n-bg,r=e.map(l=>{if(gn(t,l.age)===null)return!1;let c=Number.POSITIVE_INFINITY,d=Number.NEGATIVE_INFINITY;const u=v=>{v!==null&&(c=Math.min(c,v),d=Math.max(d,v))},f=l.age-Ca,g=l.age+Ca;let m=gn(t,g);if(m===null){if(!o)return!1;m=t[t.length-1].value}u(gn(t,f)),u(m);for(const v of t)v.age>f&&v.age<g&&u(v.value);return l.value<c-Ta||l.value>d+Ta}),a=[];let i=0;for(let l=1;l<=r.length;l++)l<r.length&&r[l]===r[i]||(a.push({from:i,to:Math.min(l,r.length-1),off:r[i]}),i=l);return a}function _g({stream:e,span:t,index:n,padX:o,oneT:r,twoT:a}){const l=`var(${Qn[n%Qn.length]})`,c=p.useId(),d=`cds-ramp-${c}-${n}`,u=`cds-fill-${c}-${n}`,f=`cds-tail-${c}-${n}`,g=Ir(e.tags);if(g!=="continuous-strip")return g===null?s.jsx(Yi,{tags:e.tags,who:e.id}):null;const m=dg(e.tags),v=m?e.inTransit:Ia(e.inTransit,r),b=v.map(L=>({x:Qe(L.age,t,o),y:rn(L.value)}));if(b.length===0)return null;const j=(m?[]:Ia(La(e.inTransit,r),r*(1+kg))).map(L=>({x:Qe(L.age,t,o),y:rn(L.value)})),$=j.length>1&&j[j.length-1].x>j[0].x,M=`${Et(b)} L${b[b.length-1].x.toFixed(2)},${(Ie+ct).toFixed(2)} L${b[0].x.toFixed(2)},${(Ie+ct).toFixed(2)} Z`,E=m?La(e.echo,a):[],R=E.map(L=>({x:Qe(L.age,t,o),y:rn(L.value)})),A=E.map(L=>({x:Qe(L.age,t,o),y:rn(gn(e.inTransit,L.age)??L.value)})),F=$g(E,e.inTransit,t),y=v[v.length-1].age,D=gn(E,y),G=E.filter(L=>L.age>y),O=(D===null||G.length===0?G:[{age:y,value:D},...G]).map(L=>({x:Qe(L.age,t,o),y:rn(L.value)})),I=O.length>1?`${Et(O)} L${O[O.length-1].x.toFixed(2)},${(Ie+ct).toFixed(2)} L${O[0].x.toFixed(2)},${(Ie+ct).toFixed(2)} Z`:null;return s.jsxs("g",{"data-stream-group":e.id,"data-return-leg":m,children:[s.jsxs("defs",{children:[s.jsxs("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:b[0].x,y1:"0",x2:Math.max(b[b.length-1].x,b[0].x+1),y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.10"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0.40"})]}),s.jsxs("linearGradient",{id:u,x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.22"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0"})]}),$&&s.jsxs("linearGradient",{id:f,gradientUnits:"userSpaceOnUse",x1:j[0].x,y1:"0",x2:j[j.length-1].x,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.40"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0"})]})]}),s.jsx("path",{"data-role":"area",d:M,fill:`url(#${u})`,stroke:"none"}),I&&s.jsx("path",{"data-role":"echo-area",d:I,fill:`url(#${u})`,stroke:"none"}),s.jsx("path",{"data-role":"commanded","data-stream":e.id,d:Et(b),fill:"none",stroke:`url(#${d})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),$&&s.jsx("path",{"data-role":"commanded-tail","data-stream":e.id,d:Et(j),fill:"none",stroke:`url(#${f})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),F.map(L=>L.off?s.jsxs(p.Fragment,{children:[s.jsx("path",{"data-role":"deviation-actual","data-stream":e.id,"data-deviation":"true",d:Et(R.slice(L.from,L.to+1)),fill:"none",stroke:"var(--color-warn-mark)",strokeWidth:"1",strokeLinecap:"round"}),s.jsx("path",{"data-role":"deviation-expected","data-stream":e.id,d:Et(A.slice(L.from,L.to+1)),fill:"none",stroke:l,strokeWidth:"0.8",strokeDasharray:"2 1.5"})]},L.from):L.to>L.from&&s.jsx("path",{"data-role":"echo","data-stream":e.id,d:Et(R.slice(L.from,L.to+1)),fill:"none",stroke:l,strokeWidth:"0.8",strokeLinecap:"round"},L.from))]})}function jg({ribbon:e,padX:t}){const n=`cds-ribbon-fade-${p.useId()}`,o=e.tags,r=Ir(o);if(r!=="continuous-strip")return r===null?s.jsx(Yi,{tags:o,who:e.id}):null;const a=(mo-t*2)/3,i=e.wave,l=i??e.amplitudes,c=e.spanSamples??l.length,d=i!==void 0?xg(i,c,a):"",u=i!==void 0?d:mg(e.amplitudes,c,a);if(u===""&&!(i!==void 0&&i.length>0))return null;const f=Math.max(Pr(i??e.amplitudes,c,a),1),g=`var(${Wi(o)})`,m=ug(o)==="outbound",v=m?0:2*a;return s.jsxs("g",{"data-ribbon-group":e.id,"data-ribbon-zone":v===0?"outgoing":"confirmed",transform:`translate(${t+v} ${Ie}) scale(1 ${ct/Xi})`,children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:n,gradientUnits:"userSpaceOnUse",x1:m?0:f,y1:"0",x2:m?f:0,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:g,stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:g,stopOpacity:"0.1"})]})}),i!==void 0?s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-role":"ribbon-axis",x1:"0",x2:f,y1:Xt,y2:Xt,stroke:`url(#${n})`,strokeWidth:"1",vectorEffect:"non-scaling-stroke"}),d!==""&&s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d,fill:`url(#${n})`,stroke:"none"})]}):s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d:u,fill:"none",stroke:`url(#${n})`,strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"})]})}function Sg({streams:e,ribbons:t=[],"aria-label":n="Controls in flight",variant:o="inline",delayReading:r}){const a=[...e,...t].find(l=>l.oneWaySeconds!==null),i=a?.oneWaySeconds??null;return!a||!kn(i)?null:s.jsx(qi,{oneWay:i,streams:e,ribbons:t,ariaLabel:n,variant:o,delayReading:r})}function qi({oneWay:e,streams:t=[],ribbons:n=[],ariaLabel:o="Controls in flight",variant:r,delayReading:a}){const i=`cds-divfade-${p.useId()}`,l=a?.state==="held",c=l?io(a??null).caption:null,{anchor:d,tip:u}=Sn(c),f=e>=Fr;if(!f&&n.length===0)return null;const g=3*e,m=e,v=2*e,b=Gi(r),x=Qe(m,g,b),j=Qe(v,g,b),$=t.every(M=>M.inTransit.length===0&&M.echo.length===0)&&n.every(M=>M.amplitudes.length===0);return s.jsxs(Mg,{"data-oneway":e,"data-variant":r,$variant:r,...d,children:[s.jsxs(Eg,{$variant:r,$quiet:$,role:"img","aria-label":Hi(o,c),...cg(c),viewBox:`0 0 ${mo} ${hn}`,preserveAspectRatio:"none",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:i,gradientUnits:"userSpaceOnUse",x1:"0",y1:Ie,x2:"0",y2:Ie+ct,children:[s.jsx("stop",{offset:"0",stopColor:"var(--color-border-subtle)",stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:"var(--color-border-subtle)",stopOpacity:"0"})]})}),(f?t:[]).map((M,E)=>s.jsx(_g,{stream:M,span:g,index:E,padX:b,oneT:m,twoT:v},M.id)),n.map(M=>s.jsx(jg,{ribbon:M,padX:b},M.id)),s.jsx("line",{"data-divider":"t",x1:x,x2:x,y1:Ie,y2:Ie+ct,stroke:`url(#${i})`,strokeWidth:"0.4"}),s.jsx("line",{"data-divider":"2t",x1:j,x2:j,y1:Ie,y2:Ie+ct,stroke:`url(#${i})`,strokeWidth:"0.4"}),r==="inline"&&s.jsxs("g",{"data-role":"hover-labels",children:[s.jsxs("text",{x,y:Ie-.4,textAnchor:"middle",fontSize:"2",children:[je(De("s",e),{decimals:1}),l&&s.jsx(Qo,{size:1.2})]}),s.jsxs("text",{x:j,y:Ie-.4,textAnchor:"middle",fontSize:"2",children:[je(De("s",2*e),{decimals:1}),l&&s.jsx(Qo,{size:1.2})]}),s.jsx("text",{x:Qe(e/2,g,b),y:hn-.6,textAnchor:"middle",fontSize:"2",children:"outgoing"}),s.jsx("text",{x:Qe(1.5*e,g,b),y:hn-.6,textAnchor:"middle",fontSize:"2",children:"echo"}),s.jsx("text",{x:Qe(2.5*e,g,b),y:hn-.6,textAnchor:"middle",fontSize:"2",children:"confirmed"})]})]}),r==="expanded"&&s.jsxs(s.Fragment,{children:[s.jsxs(Ag,{"aria-hidden":"true",children:[s.jsxs("span",{children:["outgoing ",s.jsx("b",{children:"0"})]}),s.jsxs("span",{children:["echo"," ",s.jsx("b",{children:s.jsx(Ea,{value:Aa(De("s",e),a),decimals:1})})]}),s.jsxs("span",{children:["confirmed"," ",s.jsx("b",{children:s.jsx(Ea,{value:Aa(De("s",2*e),a),decimals:1})})]})]}),s.jsxs(Rg,{"aria-hidden":"true",children:[(f?t:[]).map((M,E)=>s.jsxs("span",{children:[s.jsx("i",{style:{background:`var(${Qn[E%Qn.length]})`}}),M.label]},M.id)),n.map(M=>s.jsxs("span",{"data-role":"legend-ribbon",children:[s.jsx("i",{style:{background:`var(${Wi(M.tags)})`}}),M.label]},M.id)),f&&t.length>0&&s.jsxs("span",{"data-role":"legend-deviation",children:[s.jsx("i",{style:{background:"var(--color-warn-mark)"}}),"off-command"]})]})]}),u]})}const Mg=w.div`
  flex: 0 0 auto;
  width: 100%;
  ${({$variant:e})=>e==="expanded"&&"display: flex; flex-direction: column; gap: var(--gap-delay-stream);"}
`,Eg=w.svg`
  display: block;
  width: 100%;
  /* The rail height is the band the Panel reserves, not a size the graph chose. */
  height: ${({$variant:e})=>e==="rail"?"var(--panel-rail-band)":e==="expanded"?"86px":"40px"};

  /* Strokes are scaled by 30/16 against the stretched 30-unit viewBox, so the trace is a real pixel wide in the band. */
  ${({$variant:e})=>e==="rail"?`[data-role="commanded"],
         [data-role="echo"],
         [data-role="deviation-expected"] { stroke-width: 1.5; }
         [data-role="deviation-actual"] { stroke-width: 1.88; }`:""}


  /* The closed strip is too thin to carry the marks; they stay in the drawing so the lines still change appearance at them. */
  ${({$variant:e})=>e==="rail"?"[data-divider] { display: none; }":""}

  [data-role="hover-labels"] {
    opacity: ${({$quiet:e})=>e?1:0};
    fill: var(--color-text-muted);
    font-family: var(--font-family-mono);
  }
  &:hover [data-role="hover-labels"] {
    opacity: 1;
  }
`,Ag=w.div`
  display: flex;
  justify-content: space-between;
  /* The graph stays full-bleed; the zone labels inset to the standard content margin. */
  margin: 0 var(--gutter-panel);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));

  b {
    color: var(--color-text-dim);
    font-weight: var(--font-weight-semibold);
    font-variant-numeric: tabular-nums;
  }
`,Rg=w.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--gap-legend);
  /* The legend sits at the standard content margin, with bottom room since the pinned rail has no padding. */
  margin: var(--outset-delay-legend);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));

  span {
    display: inline-flex;
    align-items: center;
    gap: var(--gap-glyph);
  }
  i {
    display: inline-block;
    width: 10px;
    height: 2px;
  }
`;function Pa({handle:e,handles:t,"aria-label":n,mode:o,density:r,orientation:a,variant:i="inline"}){const l=t??(e?[e]:[]),c=l.length===1?l[0]:null,d=c?Ir(c.tags):null;if(c&&d===null)return s.jsx(Tg,{tags:c.tags,who:c["aria-label"]});if(c&&d!=="in-flight-row"){const m=c,v=m.effectiveDelaySeconds;return kn(v)?s.jsx(Sg,{streams:m.streams??[],ribbons:m.ribbons??[],delayReading:m.delayReading,"aria-label":n??m["aria-label"],variant:i}):null}const u=Ri(l.flatMap(m=>m.inFlight)),g=l.some(m=>m.dismiss)?m=>l.find(v=>v.inFlight.some(b=>b.id===m))?.dismiss?.(m):void 0;return s.jsx(cp,{items:u,"aria-label":n,mode:o,density:r,orientation:a,variant:i,onDismiss:g})}function Tg({tags:e,who:t}){return Ui(e,t??"unnamed handle"),s.jsx("span",{hidden:!0,"data-rail-unrepresented":go(e)})}function er(e){const n=Tt(e)||e.command||"The command",o=e.code===void 0?void 0:Is(e.code);return o?.kind==="fault"?`${n}: failed, ${o.sentence}.`:`${n}: failed, with no verdict from the game.`}function tr(e){return`${Tt(e)||e.command||"The command"}: never sent. Safe to re-send.`}function Vi(e){return`${Tt(e)||e.command||"The command"}: ${e.warning}`}const Cg={refused:"Refused commands",lost:"Commands with no reply",undelivered:"Commands that were never sent",found:"Unconfirmed commands that answered",failed:"Commands that failed",warned:"Commands likely to be lost"},Lg={refused:"refusal",lost:"unconfirmed command",undelivered:"unsent command",found:"found command",failed:"failed command",warned:"warned command"};function Ig(e,t){return e.kind==="refused"?Rt(e.entries[t]):e.kind==="found"?mr(e.entries[t]):e.kind==="failed"?er(e.entries[t]):e.kind==="warned"?Vi(e.entries[t]):e.kind==="undelivered"?tr(e.entries[t]):vr(e.entries[t])}function Pg(e){return e.entries.map((t,n)=>{const o=Tt(t);return{id:t.id,subject:o||t.command||"",sentence:Ig(e,n),dismissLabel:`Dismiss ${o||Lg[e.kind]}`,tags:t.tags}})}function Ft(e){const{kind:t,onDismiss:n,live:o=!0}=e,r=e["aria-label"]??Cg[t],a=t==="found"?"info":"warn";if(!o&&e.entries.length===0)return null;const i=Pg(e).map(l=>s.jsxs(Ng,{role:o?void 0:"listitem",$tone:a,children:[bt(l.tags)==="ribbon"?s.jsx(zg,{$tone:a,children:l.subject}):s.jsx(Dg,{"aria-hidden":"true",$tone:a,children:Ar(l.subject)}),s.jsx(Bg,{children:l.sentence}),n&&s.jsx(jr,{type:"button","data-dismiss":"",onClick:c=>{Mi(c.currentTarget),n(l.id)},"aria-label":l.dismissLabel,children:"✕"})]},l.id));return o?s.jsx(Og,{forwardedAs:"div","aria-label":r,"data-command-list":"",additionsOnly:!0,children:i}):s.jsx(Fg,{role:"list","aria-label":r,"data-command-list":"",children:i})}const Ki=C`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--gap-message-stack);
  /* Matches the queue container's inset, so the boxes line up with the tiles above. */
  margin: var(--outset-command-strip);
`,Fg=w.div`
  ${Ki}
`,Og=w(kt)`
  ${Ki}
  &:empty {
    margin: 0;
  }
`,Ng=w.div`
  display: flex;
  align-items: flex-start;
  gap: var(--gap-glyph-box);
  padding: var(--inset-surface);
  border: var(--border-width-hairline) solid ${({$tone:e})=>he[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${he[e]} 18%, var(--color-surface-raised))`};
  color: var(--color-text-primary);
  text-align: left;
`,Dg=w.span`
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  min-width: 34px;
  padding: var(--inset-glyph);
  align-self: stretch;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Oe[e]};
  border: var(--border-width-hairline) solid ${({$tone:e})=>he[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${he[e]} 14%, var(--color-surface-raised))`};
`,zg=w.span`
  flex: 0 0 auto;
  align-self: center;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Oe[e]};
`,Bg=w.span`
  flex: 1 1 auto;
  min-width: 0;
  font-size: var(--font-size-compact);
  line-height: var(--line-height-body);
  /* Wraps, never truncates: the numbers are at the end of the sentence. */
  overflow-wrap: anywhere;
`;function zt(e,t){if(e===t)return!0;if(e===null||t===null)return e===t;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((n,o)=>zt(n,t[o]));if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(e instanceof Set||t instanceof Set){if(!(e instanceof Set)||!(t instanceof Set)||e.size!==t.size)return!1;const n=[...t];return[...e].every(o=>{const r=n.findIndex(a=>zt(o,a));return r===-1?!1:(n.splice(r,1),!0)})}if(e instanceof Map||t instanceof Map){if(!(e instanceof Map)||!(t instanceof Map)||e.size!==t.size)return!1;for(const[n,o]of e)if(!t.has(n)||!zt(o,t.get(n)))return!1;return!0}if(typeof e=="object"&&typeof t=="object"){const n=e,o=t,r=new Set;for(const a of Object.keys(n))n[a]!==void 0&&r.add(a);for(const a of Object.keys(o))o[a]!==void 0&&r.add(a);for(const a of r)if(!zt(n[a],o[a]))return!1;return!0}return!1}function vo(e,t,n,o){const[r,a]=p.useState(o),i=p.useRef(t);i.current=t;const l=p.useRef(n);l.current=n;const c=p.useRef(r);return c.current=r,p.useEffect(()=>{if(!e)return;let d=c.current;const u=()=>{const v=i.current(e);l.current(d,v)||(d=v,a(v))};u(),e.addEventListener("scroll",u,{passive:!0});const f=new ResizeObserver(u);f.observe(e);for(const v of Array.from(e.children))f.observe(v);let g;const m=new MutationObserver(v=>{if(v.some(b=>b.type==="childList")){for(const b of Array.from(e.children))f.observe(b);u();return}g===void 0&&(g=requestAnimationFrame(()=>{g=void 0,u()}))});return m.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style"]}),()=>{e.removeEventListener("scroll",u),f.disconnect(),m.disconnect(),g!==void 0&&cancelAnimationFrame(g)}},[e]),r}function Hg(e){return e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth}function Zi(e){return vo(e,Hg,Object.is,!1)?0:void 0}function Wg({label:e,selected:t,count:n,onToggle:o}){return s.jsxs(Ug,{type:"button",$selected:t,onClick:o,"aria-pressed":t,children:[s.jsx("span",{children:e}),n!==void 0&&s.jsx(Xg,{children:n})]})}const Ug=w.button`
  ${Cr("chip")}
  display: inline-flex;
  align-items: center;
  gap: var(--gap-glyph-control);
  padding: var(--inset-control-small);
  /* --radius-pill keeps the stadium shape through a padding change. */
  border-radius: var(--radius-pill);
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-semibold);
  /* Sentence case: a real toggle button rather than a Badge, and its label is not the kit's to shout. */
  cursor: pointer;
  transition:
    background var(--duration-fast) var(--ease-standard),
    border-color var(--duration-fast) var(--ease-standard),
    color var(--duration-fast) var(--ease-standard);

  background: ${({$selected:e})=>e?"var(--color-accent-fg)":"transparent"};
  color: ${({$selected:e})=>e?"var(--color-text-inverse)":"var(--color-text-dim)"};
  border: var(--border-width-hairline) solid
    ${({$selected:e})=>e?"var(--color-accent-fg)":"var(--color-border-subtle)"};

  &:hover {
    border-color: var(--color-accent-fg);
    color: ${({$selected:e})=>e?"var(--color-text-inverse)":"var(--color-text-primary)"};
  }

  ${qt}

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`,Xg=w.span`
  font-variant-numeric: tabular-nums;
  font-size: var(--font-size-caption);
  opacity: 0.75;
`;function Gg({value:e,onChange:t,clearLabel:n="Clear search",className:o,...r}){const a=p.useRef(null);return s.jsxs(Yg,{className:o,children:[s.jsx(qg,{...r,ref:a,type:"search",value:e,onChange:i=>t(i.target.value)}),e!==""&&s.jsx(Vg,{children:s.jsx(jr,{type:"button","aria-label":n,onClick:()=>{t(""),a.current?.focus()},children:s.jsx(pi,{size:"var(--icon-size-control)"})})})]})}const Yg=w.div`
  position: relative;
  display: flex;
  align-items: center;
`,qg=w(Yf)`
  && {
    padding-right: var(--inset-field-clearable-end);
  }
`,Vg=w.span`
  position: absolute;
  right: 0;
  display: inline-flex;
`;function nw({segment:e="filters",label:t="Search",placeholder:n="Filter..."}={}){const o=Hc(e),r=[...new Set(o)],[a,i]=p.useState(()=>new Set),[l,c]=p.useState(""),d=p.useId(),u=v=>{i(b=>{const x=new Set(b);return x.has(v)?x.delete(v):x.add(v),x})},f=[...a,l].filter(v=>v.length>0).map(v=>v.toLowerCase()),g=s.jsxs(Bs,{gap:"related-packed",children:[s.jsxs(Xf,{children:[s.jsx(Gf,{htmlFor:d,children:t}),s.jsx(Gg,{id:d,value:l,placeholder:n,onChange:c})]}),r.length>0&&s.jsx(ag,{justify:"start",gap:"related-packed",wrap:!0,role:"group","aria-label":"Filters",children:r.map(v=>s.jsx(Wg,{label:v,selected:a.has(v),onToggle:()=>u(v)},v))})]}),m={matches:v=>{const b=v.toLowerCase();return f.every(x=>b.includes(x))},active:f.length>0};return Qi.set(m,g),m}const Qi=new WeakMap;function Ji(e){return Qi.get(e)??null}function ow({filter:e,children:t,fill:n=!1}){return s.jsxs(Bs,{gap:"related-dense",fill:n,children:[Ji(e),t]})}const Kg=p.createContext(null),Zg="data-floating-layer",Qg={accent:"var(--color-accent-fg)",warn:"var(--color-warn-mark)"},Jg=24,e0=96;function t0({children:e,padded:t,caption:n,footer:o,strip:r,shape:a="rounded",edgeCue:i,...l}){const c=a==="circle",d=!c||i===void 0?[]:[i].flat(),u=!c&&r!==void 0&&r!==null&&r!==!1;return s.jsxs(n0,{$padded:t&&!u,$stacked:u,$circle:c,$cued:d.length>0,"data-shape":c?"circle":void 0,...l,children:[u?s.jsxs(s.Fragment,{children:[s.jsx(l0,{$padded:t,children:e}),s.jsx(c0,{"data-framed-display-strip":"",children:r})]}):c&&i!==void 0?s.jsx(o0,{children:e}):e,d.length>0&&s.jsx(i0,{cues:d}),n!=null&&s.jsx(tl,{children:n}),o!=null&&s.jsx(d0,{children:o})]})}const n0=w.div`
  position: relative;
  display: flex;
  flex-direction: ${({$stacked:e})=>e?"column":"row"};
  min-height: 0;
  min-width: 0;
  /* Sunken: the visual sits inside the panel surface rather than floating on it. */
  background: var(--color-surface-sunken);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  /* The container answers with a corner proportioned to the box, so a frame never needs to know its own size. */
  border-radius: ${({$circle:e})=>e?"50%":"var(--radius-display-frame)"};
  /* A cued circle clips its contents in a layer of its own, so the cue can grow outward past the border. */
  overflow: ${({$cued:e})=>e?"visible":"hidden"};
  padding: ${({$padded:e})=>e?"var(--inset-framed-display)":"0"};
  ${({$circle:e})=>e?"aspect-ratio: 1 / 1; flex: none; align-self: center;":""}

  /* A child SVG or canvas fills the frame instead of its intrinsic 300x150. */
  & > svg,
  & > canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
`,o0=w.div`
  position: relative;
  flex: 1;
  display: flex;
  min-height: 0;
  min-width: 0;
  border-radius: var(--radius-circle);
  overflow: hidden;

  & > svg,
  & > canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
`,We=12,Fa=1,r0=3,el=1,a0=100*el/200,Oa=e=>e*Math.PI/180;function s0(e,t=a0){const n=Math.min(Math.max(e.span??90,1),359),o=Math.min(Math.max(Number.isFinite(e.grow)?e.grow:0,0),1),r=50,i=50+(Fa+(r0-Fa)*o)*t,l=Oa(e.angle-n/2),c=Oa(e.angle+n/2),d=(f,g)=>`${(50+f*Math.cos(g)).toFixed(3)} ${(50-f*Math.sin(g)).toFixed(3)}`,u=n>180?1:0;return`M${d(r,l)}A${r} ${r} 0 ${u} 0 ${d(r,c)}L${d(i,c)}A${i} ${i} 0 ${u} 1 ${d(i,l)}Z`}function i0({cues:e}){const{ref:t,size:n}=ho({w:100+2*We,h:100+2*We}),o=(100+2*We)/Math.max(n.w,1),r=el*o;return s.jsx("div",{ref:t,"aria-hidden":"true",style:{position:"absolute",left:`${-We}%`,top:`${-We}%`,width:`${100+2*We}%`,height:`${100+2*We}%`,pointerEvents:"none"},children:s.jsx("svg",{"aria-hidden":"true","data-edge-cues":"",viewBox:`${-We} ${-We} ${100+2*We} ${100+2*We}`,style:{display:"block",width:"100%",height:"100%",overflow:"visible"},children:e.map(a=>s.jsx("path",{"data-edge-cue":"",d:s0(a,r),fill:Qg[a.tone]},`${a.angle}-${a.tone}`))})})}const l0=w.div`
  flex: 7 1 0;
  display: flex;
  min-height: 0;
  min-width: 0;
  padding: ${({$padded:e})=>e?"var(--inset-framed-display)":"0"};

  & > svg,
  & > canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
`,c0=w.div`
  flex: 3 1 0;
  display: flex;
  min-height: ${Jg}px;
  max-height: ${e0}px;
  min-width: 0;
  overflow: hidden;
`,tl=w.div`
  position: absolute;
  top: var(--offset-frame-caption-top);
  left: var(--offset-frame-caption-left);
  z-index: 1;
  padding: var(--inset-notice-pill);
  border-radius: var(--radius-regular);
  /* The smallest rung, flush, so the label covers as little of the drawing as it can. */
  font-size: var(--font-size-caption);
  line-height: var(--line-height-flush);
  color: var(--color-text-muted);
  background: var(--color-surface-sunken);
  pointer-events: none;

  /* A circle cuts the corners away, so its labels sit on the vertical axis. */
  [data-shape="circle"] > & {
    left: 50%;
    transform: translateX(-50%);
  }
`,d0=w(tl)`
  top: auto;
  bottom: var(--offset-frame-footer-bottom);
  left: var(--offset-frame-footer-left);
`,Na={width:160,height:72},u0=2.5,h0=420;function rw({width:e,height:t,plotHasData:n}){return!n&&e>=Na.width&&t>=Na.height?"center":e>=h0&&e>=t*u0?"beside":"inline"}const f0={overlay:C`
    position: absolute;
    bottom: var(--offset-graph-notice-bottom);
    left: var(--offset-graph-notice-left);
  `,center:C`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-width: 90%;
    text-align: center;
  `,inline:C`
    flex: 0 0 auto;
    align-self: flex-start;
    max-width: 100%;
    margin-top: var(--gap-sub-readout);
  `,beside:C`
    flex: 0 1 30%;
    align-self: flex-start;
    max-width: 40%;
  `};function p0({placement:e,role:t="status",children:n,...o}){return s.jsx(g0,{$placement:e,role:t,...o,children:n})}const g0=w.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  /* No surface token is translucent, so this scrim stays a raw value. */
  background: color-mix(in srgb, var(--color-scrim) 70%, transparent);
  padding: var(--inset-notice-pill);
  border-radius: ${Wc.regular};
  pointer-events: none;

  ${({$placement:e})=>f0[e]}
`,Jn=8;function nl(e){const t=[{cols:1,rows:e}];for(let n=2;n<=e;n++){const o=Math.ceil(e/n);o<(t.at(-1)?.rows??e)&&t.push({cols:n,rows:o})}return t}function ol(e){return e===0?"0px":`(${e}px + var(--gap-related))`}const rl=(e,t)=>`calc(${e} * ${t} + ${(e-1)*Jn}px)`,m0=(e,t,n)=>`calc(${e} * (${t} + ${n+Jn}px) + ${(e-1)*Jn}px)`;function v0(e,t,n,o,r){const a=ol(n),i=nl(e).slice(1).map(({cols:c,rows:d})=>`
  @container grid-squares-width (width >= ${rl(c,t)}) {
    --cell: calc((100cqw - ${c-1} * ${o}) / ${c});
    --rows: ${d};
  }`).join(""),l=c=>`calc(var(--rows) * (${c} + ${a}) + (var(--rows) - 1) * ${o})`;return r!==void 0?`
  --cell: 100cqw;
  --rows: ${e};
  ${i}
  min-height: var(--grid-squares-height, ${l(r)});
`:`
  --cell: 100cqw;
  --rows: ${e};
  ${i}
  min-height: var(--grid-squares-height, clamp(${l(`min(var(--cell), ${t}, 100cqh - ${a})`)}, 100cqh, ${l("var(--cell)")}));
`}function x0(e,t,n,o){const r=nl(e),a=o!==void 0;return r.slice(1).map(({cols:i,rows:l},c)=>`
  @container grid-squares (aspect-ratio >= ${(.88*i/r[c].rows).toFixed(2)}) and ((width >= ${rl(i,t)}) or (height < ${m0(a?l:r[c].rows,o??t,n)})) {
    --cols: ${i};
    --rows: ${l};
  }`).join("")}function b0(e,t){const n=`
  & > * > * {
    --grid-square-heading: ${e===0?"0px":`calc${ol(e)}`};
  }`;return e===0||t===void 0?n:`${n}
  @container (width < ${t}px) or (height < ${t+e+Jn}px) {
    & > * > * {
      --grid-square-heading: 0px;
    }
    & > * [data-grid-square-heading] {
      display: none;
    }
  }`}function Da({unconfirmed:e,failed:t,answered:n,tiny:o}){const r=[{count:e,word:o?"no reply":"unconfirmed"},{count:t,word:"failed"},{count:n,word:"answered"}].filter(i=>i.count>0);if(o)return r.map(i=>`${i.count} ${i.word}`).join(", ");const a=i=>i===1?"command":"commands";if(r.length>1){const i=r[r.length-1];return`${r.map(l=>`${l.count} ${l.word}`).join(", ")} ${a(i.count)}`}return t>0?`${t} ${a(t)} failed`:e>0?`${e} ${a(e)} unconfirmed`:n>0?`${n} answered`:""}function y0(e){const t=new Set;return e.map(n=>{const o=n.inFlight.filter(r=>t.has(r.id)?!1:(t.add(r.id),!0));return o.length===n.inFlight.length?n:{...n,inFlight:o}})}function an(e){const t=new Set;return e.filter(n=>t.has(n.id)?!1:(t.add(n.id),!0))}function w0(e){const t=new Map;for(const n of e)for(const o of n.warnings??[]){const r=`${o.command}\0${o.label}\0${o.warning}`;t.has(r)||t.set(r,{...o,id:r,tags:n.tags})}return[...t.values()]}const k0=360,$0=.7;function _0(e){const n=e?.closest("[data-panel-body]")?.clientHeight??0;return n>0?n:null}const za=new Map,j0=new Set(["overdue","lost"]);function S0(e){const t=new Set,n=new Set;for(const o of e){for(const r of o.refusals??[])t.add(r.id);for(const r of o.failures??[])t.add(r.id);for(const r of o.undelivered??[])t.add(r.id);for(const r of o.founds??[])(r.outcome==="ran"?n:t).add(r.id)}return{failed:t,ran:n}}function M0(e){const t=new Map;for(const d of e)for(const u of d.inFlight)u.settling||t.set(u.id,{handleId:d.id,row:u});const{failed:n,ran:o}=S0(e),[r,a]=p.useState({last:za,settling:za}),i=[...r.last].filter(([d])=>!t.has(d));if(i.length>0||t.size!==r.last.size||[...t].some(([d,u])=>r.last.get(d)?.row!==u.row)){const d=i.map(([u,f])=>{const g=n.has(u)||j0.has(f.row.predictedPhase)&&!o.has(u)?"failed":"confirmed",m=g==="confirmed"?_a(f.row):0;return[u,{...f,row:{...f.row,settling:g,settleSeconds:m}}]});a({last:t,settling:d.length===0?r.settling:new Map([...r.settling,...d])})}const c=p.useRef(new Map);return p.useEffect(()=>{const d=c.current;for(const[u,f]of r.settling){if(d.has(u))continue;const g=setTimeout(()=>{d.delete(u),a(m=>{const v=new Map(m.settling);return v.delete(u),{...m,settling:v}})},(f.row.settleSeconds??0)*1e3+bn);d.set(u,g)}},[r.settling]),p.useEffect(()=>{const d=c.current;return()=>{for(const u of d.values())clearTimeout(u)}},[]),r.settling.size===0?e:e.map(d=>{const u=[...r.settling.values()].filter(f=>f.handleId===d.id&&!t.has(f.row.id)).map(f=>f.row.settling==="confirmed"&&n.has(f.row.id)?{...f.row,settling:"failed",settleSeconds:0}:f.row.settling==="failed"&&o.has(f.row.id)?{...f.row,settling:"confirmed",settleSeconds:_a(f.row)}:f.row);return u.length===0?d:{...d,inFlight:[...d.inFlight,...u]}})}function E0(e){if(bt(e.tags)==="ribbon"){const t=e.effectiveDelaySeconds,n=e.ribbons?.length??0,o=e.streams?.length??0;return kn(t)?n>0||(t??0)>=Fr&&o>0:!1}return e.inFlight.length>0}function al({tiny:e}={}){const t=nd(),n=gr();p.useEffect(()=>n?od(n):void 0,[n]);const o=y0(M0(t)).filter(E0),r=w0(t),a=an(t.flatMap(_=>(_.refusals??[]).map(U=>({...U,tags:_.tags})))),i=an(t.flatMap(_=>(_.losses??[]).map(U=>({...U,tags:_.tags})))),l=an(t.flatMap(_=>(_.founds??[]).map(U=>({...U,tags:_.tags})))),c=an(t.flatMap(_=>(_.undelivered??[]).map(U=>({...U,tags:_.tags})))),d=an(t.flatMap(_=>(_.failures??[]).map(U=>({...U,tags:_.tags})))),u=a.length+c.length+d.length,f=o.length>0||u>0||i.length>0||l.length>0||r.length>0,[g,m]=p.useState(!1),[v,b]=p.useState(!1),[x,j]=p.useState(!1),$=g||v&&!x;p.useEffect(()=>{f||(m(!1),b(!1),j(!1))},[f]);const M=p.useId(),E=p.useRef(null),[R,A]=p.useState(null);p.useLayoutEffect(()=>{if(!$){A(null);return}const _=()=>A(_0(E.current));_();const U=E.current?.closest("[data-panel-body]");if(!U||typeof ResizeObserver>"u")return;const ee=new ResizeObserver(_);return ee.observe(U),()=>ee.disconnect()},[$]);const F=R!==null&&R<k0,y=$&&(!g||F),D=[...o.filter(_=>bt(_.tags)==="ribbon"),...o.filter(_=>bt(_.tags)!=="ribbon")],G=o.some(_=>bt(_.tags)==="ribbon"),O=D.filter(_=>bt(_.tags)!=="ribbon"),I=o.find(_=>kn(_.effectiveDelaySeconds))?.effectiveDelaySeconds??null,L=$&&!G&&kn(I)&&I>=Fr,Y=Ri(o.filter(_=>bt(_.tags)!=="ribbon").flatMap(_=>_.inFlight)),fe=t.some(_=>_.dismiss&&(_.refusals?.length??0)>0)?_=>{for(const U of t)U.refusals?.some(ee=>ee.id===_)&&U.dismiss?.(_)}:void 0,pe=t.some(_=>_.dismiss&&(_.losses?.length??0)>0)?_=>t.find(U=>U.losses?.some(ee=>ee.id===_))?.dismiss?.(_):void 0,we=t.some(_=>_.dismiss&&(_.undelivered?.length??0)>0)?_=>t.find(U=>U.undelivered?.some(ee=>ee.id===_))?.dismiss?.(_):void 0,le=t.some(_=>_.dismiss&&(_.failures?.length??0)>0)?_=>{for(const U of t)U.failures?.some(ee=>ee.id===_)&&U.dismiss?.(_)}:void 0,be=t.some(_=>_.dismiss&&(_.founds?.length??0)>0)?_=>{for(const U of t)U.founds?.some(ee=>ee.id===_)&&U.dismiss?.(_)}:void 0;return s.jsxs(A0,{ref:E,"data-panel-rail-frame":"","data-overlays":y||void 0,style:y&&R!==null?{"--panel-rail-overlay-height":`${Math.floor(R*$0)}px`}:void 0,$tiny:e,$hasContent:f,onMouseEnter:()=>{j(!1),b(!0)},onMouseLeave:()=>b(!1),children:[t.length>0&&s.jsxs(kt,{visuallyHidden:!0,additionsOnly:!0,children:[a.map(_=>s.jsxs("span",{children:[Rt(_)," "]},`refusal:${_.id}`)),i.map(_=>s.jsxs("span",{children:[vr(_)," "]},`loss:${_.id}`)),c.map(_=>s.jsxs("span",{children:[tr(_)," "]},`undelivered:${_.id}`)),d.map(_=>s.jsxs("span",{children:[er(_)," "]},`failure:${_.id}`)),l.map(_=>s.jsxs("span",{children:[mr(_)," "]},`found:${_.id}`)),r.map(_=>s.jsx("span",{children:Vi(_)},`warning:${_.id}`))]}),f?s.jsxs("div",{"data-panel-rail-opening":"",children:[s.jsxs(T0,{"data-panel-rail":"","data-grown":$,"data-pinned":g,"data-suppress-hover":x,onKeyDown:_=>{_.key==="Escape"&&g&&(_.stopPropagation(),m(!1),j(!0))},children:[$&&Y.length>0&&!G&&!L&&s.jsx(Ba,{children:s.jsx(ja,{items:Y,height:I0})}),s.jsx(Se,{text:!$&&u>0?[...a.map(Rt),...c.map(tr),...d.map(er)].join(" "):!$&&Y.length>0?`In flight: ${Y.filter(_=>!_.settling).map(_=>_.label).join(", ")}`:null,children:s.jsx(C0,{type:"button","aria-expanded":g,"aria-controls":M,"aria-label":"Signal-delay detail",onClick:()=>{m(_=>{const U=!_;return U||j(!0),U})},children:s.jsx(N0,{"aria-hidden":"true",hidden:!$,children:"▲"})})}),s.jsxs(P0,{id:M,"data-panel-rail-detail":"",children:[L&&I!==null&&s.jsx(qi,{oneWay:I,variant:"expanded",ariaLabel:"Delay detail"}),D.filter(_=>!$||bt(_.tags)==="ribbon").map(_=>s.jsx(Pa,{handle:_,variant:$?"expanded":"rail","aria-label":_["aria-label"]??($?"Delay detail":void 0)},_.id)),$&&O.length>0&&s.jsx(Pa,{handles:O,variant:"expanded","aria-label":"Commands in flight"},"queue"),!$&&(u>0||i.length>0||l.length>0||r.length>0)&&s.jsxs(F0,{children:[(u>0||i.length>0)&&s.jsx(Ha,{children:Da({unconfirmed:i.length,failed:u,answered:l.length,tiny:e===!0})}),r.length>0&&s.jsx(Ha,{children:r.length===1?"1 warning":`${r.length} warnings`}),l.length>0&&u===0&&i.length===0&&s.jsx(O0,{children:Da({unconfirmed:0,failed:0,answered:l.length,tiny:e===!0})})]})]}),$&&Y.length>0&&(G||L)&&s.jsx(Ba,{"data-over-graph":"true",children:s.jsx(ja,{items:Y,height:L0})})]}),$&&r.length>0&&s.jsx(Ft,{kind:"warned",entries:r,live:!1}),$&&a.length>0&&s.jsx(Ft,{kind:"refused",entries:a,onDismiss:fe,live:!1}),$&&i.length>0&&s.jsx(Ft,{kind:"lost",entries:i,onDismiss:pe,live:!1}),$&&c.length>0&&s.jsx(Ft,{kind:"undelivered",entries:c,onDismiss:we,live:!1}),$&&d.length>0&&s.jsx(Ft,{kind:"failed",entries:d,onDismiss:le,live:!1}),$&&l.length>0&&s.jsx(Ft,{kind:"found",entries:l,onDismiss:be,live:!1})]}):null]})}const A0=w.div`
  /* Never shrinks below its content: the grown rail keeps its full height and the body gives up the difference. */
  flex: 0 0 auto;
  /* Fully opaque so content scrolling under the rail never ghosts through: except a tiny panel's empty band, which paints nothing so the panel's own focus ring stays visible behind it. */
  background: ${({$tiny:e,$hasContent:t})=>e&&!t?"transparent":"var(--color-surface-panel)"};
  /* Up into the container's top inset, the band; both read --panel-rail-band, so they cannot drift. */
  margin-top: calc(-1 * var(--panel-rail-band));
  min-height: var(--panel-rail-band);

  /* On hover and on a short panel the frame keeps the band's height and the grown rail is laid over the title and body below it. */
  &[data-overlays] {
    position: relative;
    height: var(--panel-rail-band);
  }

  /* No z-index: positioned, it already paints over the header and body, which sit later in the sticky unit and the scroller in normal flow. */
  &[data-overlays] > [data-panel-rail-opening] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    max-height: var(--panel-rail-overlay-height, none);
    overflow-x: hidden;
    overflow-y: auto;
    background: var(--color-surface-panel);
    border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
    box-shadow: var(--shadow-raised);
  }
`,R0=C`
  display: flex;
  flex-direction: column;
  gap: var(--gap-delay-rail);
  /* A generous cap the grown content fits inside; the visible height settles at the content height. */
  max-height: 800px;
  /* Full-bleed, so the stream graph spans the widget edge to edge; each child owns its own inset. */
  padding: 0;

  & > *,
  & > [data-panel-rail-detail] > * {
    grid-area: auto;
  }
`,T0=w.div`
  width: 100%;
  margin: 0;
  padding: 0;
  position: relative;

  /* Height follows min(content, max-height), so animating max-height opens and collapses the rail (auto is not animatable). */
  display: grid;
  height: auto;
  /* The band, and nothing over it: the strip a widget reserves is the strip the rail fills. */
  max-height: var(--panel-rail-band);
  /* A count alone is one line tall, so without a floor the grid shrinks to it and the count rides the panel's top edge instead of centring in the band. */
  min-height: var(--panel-rail-band);
  overflow: hidden;
  transition: max-height var(--duration-slow) var(--ease-standard);

  & > *,
  & > [data-panel-rail-detail] > * {
    grid-area: 1 / 1;
  }

  &:not([data-pinned="true"]) > [data-panel-rail-detail] > * {
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }

  /* Open (pinned or hover preview) grows past the band, driven by React state because the published height must be the grown one only. */
  &[data-grown="true"] {
    ${R0}
  }
`,C0=w.button`
  appearance: none;
  position: absolute;
  inset: 0;
  border: 0;
  margin: 0;
  padding: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  cursor: pointer;

  ${jn}

  &[aria-expanded="true"] {
    pointer-events: none;
  }

`,L0=86,I0=40,Ba=w.div`
  pointer-events: none;

  &[data-over-graph="true"] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }
`,P0=w.div`
  display: contents;
`,Ha=w.span`
  color: ${Oe.warn};
`,F0=w.span`
  align-self: center;
  justify-self: end;
  /* A run wider than the band is clipped at the band's edge rather than drawn past the panel. */
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  display: flex;
  gap: var(--gap-rail-summaries);
  padding: 0 var(--gutter-panel);
  font-size: var(--font-size-compact);
  /* Flush, so single-line chrome text fits the reserved band on a coarse pointer too. */
  line-height: var(--line-height-flush);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.04em * var(--tracking-scale));
  white-space: nowrap;
  pointer-events: none;
`,O0=w.span`
  color: var(--color-info-text);
`,N0=w.span`
  position: absolute;
  top: var(--offset-rail-hint);
  right: var(--gutter-panel);
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.06em * var(--tracking-scale));
  text-transform: uppercase;
  pointer-events: auto;
  cursor: pointer;
  z-index: 1;

  &::before {
    content: "";
    position: absolute;
    inset: calc(-1 * var(--outset-rail-hint-target));
  }
`,sl=p.createContext(null);function aw({badges:e,children:t}){return s.jsx(sl.Provider,{value:e,children:t})}function D0(){return p.useContext(sl)}function nr({severity:e,count:t=1,label:n,hidden:o}){const r=t>1;return s.jsx(z0,{"data-panel-status-dot":"","data-severity":e,hidden:o,role:"img","aria-label":n??(r?`${t} ${vn[e]}`:vn[e]),$mark:he[e],$digits:r?String(t).length:1,children:r&&s.jsx(B0,{$fill:Xn[e],$ink:pr[e],children:s.jsx(H0,{"aria-hidden":"true",children:s.jsx("text",{x:"50%",y:"50%",dy:"0.365em",textAnchor:"middle",children:t})})})})}const Wa="8px",z0=w.span`
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  &[hidden] {
    display: none;
  }
  align-items: center;
  justify-content: center;
  /* One fixed diameter whether or not a count is shown; the count is out of flow, so it cannot affect this box's size. */
  height: ${Wa};
  /* The count's own size, so the width below can be counted in its digits. Digits this size are six pixels tall, which centre in the eight-pixel dot on whole pixels; at seven they are five, and one engine places the baseline half a pixel above or below the middle. */
  font-size: 8px;
  /* More than one digit grows the dot sideways into a pill, keeping its height and its place on the title's line. */
  width: ${({$digits:e})=>e>1?`calc(${e}ch + 4px)`:Wa};
  border-radius: ${({$digits:e})=>e>1?"var(--radius-pill)":"var(--radius-circle)"};
  background: ${({$mark:e})=>e};
  /* A rim in a lighter tint of the dot's own fill plus a glow bloom, so the dot reads as a lit indicator. */
  box-shadow:
    0 0 0 1px color-mix(in srgb, ${({$mark:e})=>e} 78%, white),
    0 0 4px 1px ${({$mark:e})=>e};
`,B0=w.span`
  /* Out of flow, centred over the fixed parent box with no say over its size. */
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: ${({$fill:e})=>e};
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  color: ${({$ink:e})=>e};
  /* Below the --font-size-2xs floor, which would not fit the 8px dot. */
  font-size: inherit;
  font-variant-numeric: tabular-nums;
  font-weight: var(--font-weight-bold);
  line-height: var(--line-height-flush);
`,H0=w.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: currentColor;
`,W0=()=>()=>{},Ua=()=>Uc;function il(){const e=Hs();return p.useSyncExternalStore(e?e.subscribe:W0,e?e.getBreakdown:Ua,e?e.getBreakdown:Ua)}const U0=()=>()=>{},Xa=()=>null;function X0(){const e=Hs();return p.useSyncExternalStore(e?e.subscribe:U0,e?e.getSummary:Xa,e?e.getSummary:Xa)}const Or=C`
  font-size: var(--font-size-value);
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.15em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,G0=12;function Y0(e,t){if(!e||typeof document>"u")return 0;const n=e.cloneNode(!0);n.textContent=t,n.style.position="fixed",n.style.visibility="hidden",n.style.pointerEvents="none",n.style.left="-99999px",n.style.top="-99999px",n.style.width="max-content",n.style.maxWidth="none",document.body.appendChild(n);const o=n.getBoundingClientRect().width;return document.body.removeChild(n),o}function q0(e,t,n){if(t<=0||n.length===0||n[0]<=0)return 0;for(let o=0;o<n.length;o++){const r=o<e?t-G0:t;if(n[o]<=r)return o}return n.length-1}function V0(e,t,n){const[o,r]=p.useState(0),a=p.useRef(o);a.current=o;const i=[t,...n].join(`
`),l=p.useCallback(()=>{const c=e.current,d=i.split(`
`);if(!c||d.length<2){a.current!==0&&(a.current=0,r(0));return}const u=d.map(g=>Y0(c,g)),f=q0(a.current,c.clientWidth,u);f!==a.current&&(a.current=f,r(f))},[e,i]);return p.useLayoutEffect(()=>{l()},[l]),p.useEffect(()=>{const c=e.current;if(!c||typeof ResizeObserver>"u")return;const d=new ResizeObserver(()=>l());return d.observe(c),()=>d.disconnect()},[e,l]),{index:o,compacted:o>0}}const K0=24;function Z0(e,t,n,o,r=!0){if(t<=0||n<=0)return e;const a=o!==void 0&&o>0&&o!==n;return e&&!a&&r?!(t>n+K0):n>t}function Po(e,t={},n,o){const r=e?.parentNode;if(!e||!r)return 0;const a=e.cloneNode(!0);n!==void 0&&(a.textContent=n),Object.assign(a.style,{position:"absolute",visibility:"hidden",pointerEvents:"none",top:"0",left:"0",width:"max-content",minWidth:"0",maxWidth:"none",...t}),a.setAttribute("aria-hidden","true"),o?.(a),r.insertBefore(a,e.nextSibling);const i=a.getBoundingClientRect().width;return r.removeChild(a),i}const Q0={flexDirection:"row",flexWrap:"nowrap",padding:"0",border:"0"},ll='[data-panel-status-dot][data-severity="neutral"]';function J0(e){e.querySelector(ll)?.removeAttribute("hidden")}function mt(e){return Number.parseFloat(e)||0}function em(e,t,n,o,r){const[a,i]=p.useState(!1),[l,c]=p.useState(!0),d=p.useRef(a);d.current=a;const u=p.useRef(void 0),f=p.useRef(void 0),g=p.useRef(!1),m=p.useRef(o);m.current=o;const v=p.useCallback(()=>{const x=e.current;if(!x)return;const j=getComputedStyle(x),$=x.getBoundingClientRect().width-mt(j.paddingLeft)-mt(j.paddingRight),M=Po(t.current,{},m.current),E=Po(n.current,Q0),R=n.current?.closest("[data-panel-aside-expand]")?.parentElement,A=R?getComputedStyle(R):null,F=M===0||E===0?M+E:M+mt(j.columnGap)+mt(A?.paddingLeft??"")+mt(A?.paddingRight??"")+E,y=r?.current??null;if(y?.querySelector(ll)&&$>0){const I=Po(y,{display:"inline-flex"},void 0,J0);I>0&&c(M===0||M+mt(j.columnGap)+mt(A?.paddingLeft??"")+mt(A?.paddingRight??"")+I<=$)}const D=d.current,G=$>0&&f.current!==void 0&&$<f.current;D&&G&&(g.current=!0);const O=Z0(D,$,F,u.current,g.current);O!==D&&(g.current=O&&G),$>0&&(f.current=$),F>0&&(u.current=F),O!==d.current&&(d.current=O,i(O))},[e,t,n,r]),b=p.useRef({title:null,aside:null,observer:null});return p.useLayoutEffect(()=>{const x=t.current,j=n.current,$=b.current;if($.observer===null||$.title!==x||$.aside!==j){$.observer?.disconnect(),$.title=x,$.aside=j,$.observer=typeof MutationObserver>"u"?null:new MutationObserver(()=>v());for(const E of[x,j])E&&$.observer?.observe(E,{subtree:!0,childList:!0,characterData:!0,attributes:!0});const M=r?.current;M&&$.observer?.observe(M,{subtree:!0,childList:!0,characterData:!0}),v();return}$.observer.takeRecords().length>0&&v()}),p.useEffect(()=>{const x=b.current;return()=>{x.observer?.disconnect(),x.observer=null}},[]),p.useEffect(()=>{const x=e.current;if(!x||typeof ResizeObserver>"u")return;const j=new ResizeObserver(()=>v());return j.observe(x),n.current&&j.observe(n.current),()=>j.disconnect()},[e,n,v]),{collapsed:a,neutralDotFits:l}}const cl=p.createContext("full"),tm=cl.Provider;function sw(){return p.useContext(cl)}const xo=p.createContext(null);function dl({children:e}){const[t,n]=p.useState(null),o=p.useMemo(()=>({scroller:t,registerScroller:n}),[t]);return s.jsx(xo.Provider,{value:o,children:e})}function nm({children:e}){return s.jsx(dl,{children:e})}const ul=`
  & > [${Us}] {
    flex: 1 1 auto;
    min-height: var(--size-section-fill-floor);
  }
`,eo=w.div`
  /* Chrome only: border, surface and clip. The inset is Panel.Body's and the glow is Panel.Glow's. */
  background: var(--color-surface-panel);
  /* A size container, so the popped-open aside sizes itself in cqw against the panel's width. */
  container-type: inline-size;
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  box-shadow: var(--shadow-raised);
  /* Top only: the delay rail's band, reserved on every widget so a command in flight never pushes the title down. Sides and bottom stay zero so visual content can reach the chrome. */
  padding: var(--panel-rail-band) 0 0;
  /* When the rail travels with the header, the band is the sticky unit's first row instead. */
  ${({$railTravels:e})=>e?"padding-top: 0;":""}
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 0;
  overflow: hidden;
  /* A hoverTitle panel is itself the tab stop, and the grid cell clips an outset ring, so the ring is drawn inside the edge. */
  ${({$hoverTitle:e})=>e?"position: relative;":""}
  ${({$hoverTitle:e})=>e?jn:""}
  /* A hand-composed panel can put sections straight in here, so this box owns the leftover height. */
  ${ul}
`,om=w.h3`
  margin: 0;
  /* No top inset: PanelHeader__Row carries it, so the header pays for it once. */
  padding: var(--inset-panel-header);
  ${Or}
  /* Flush, so the all-caps glyphs centre on the box the row aligns the aside against. */
  line-height: var(--line-height-flush);
  /* One line always: a wrapped title would push the aside down. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,hl=p.forwardRef(function({compact:t,children:n,...o},r){const a=p.useRef(null),i=typeof n=="string"?n:"",l=t===void 0||i===""?rm:typeof t=="string"?[t]:t,{index:c,compacted:d}=V0(a,i,l);return s.jsx(Se,{text:d?i:void 0,children:s.jsx(om,{...o,ref:u=>{if(a.current=u,typeof r=="function"){r(u);return}r&&(r.current=u)},"aria-label":d?i:void 0,children:c===0?n:l[c-1]})})}),rm=[],am=w.div`
  padding-top: var(--inset-panel-header-top);
  display: flex;
  /* Centred, which levels the collapsed dots and chevron on the single-line title. */
  align-items: center;
  justify-content: space-between;
  gap: var(--gap-panel-header);
  min-width: 0;
  /* Wraps so PanelToolbar's full basis starts its own line; the aside never wraps, because the title column absorbs the pressure first. */
  flex-wrap: wrap;
  /* Never shrink, or a short tile's body would overprint the title. */
  flex-shrink: 0;
`,sm=w.div`
  min-width: 0;
  /* A zero basis, so a long title shrinks beside the aside instead of wrapping it onto a second line; useFittedTitle measures the room this leaves. */
  flex-grow: 1;
  flex-shrink: 1;
  flex-basis: 0;
  display: flex;
  align-items: center;
  & > h3 {
    flex: 1 1 auto;
    min-width: 0;
  }
`,im=w.span`
  display: flex;
  flex: 0 0 0;
  width: 0;
  overflow: hidden;
  visibility: hidden;
  & > *::before {
    content: "\\00a0";
  }
`,lm=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  /* Never grows or wraps: an aside that stops fitting collapses to the dots. */
  justify-content: flex-end;
  flex-shrink: 0;
  /* Mirrors PanelTitle's inset so the badges line up with the title. No left inset: the title's own and the row's gap already part the two. */
  padding: var(--inset-panel-header);
  padding-left: 0;
`,cm=w.details`
  position: relative;
  margin: 0;
  display: flex;
  align-items: center;
  /* Drops the ::details-content box, which otherwise breaks this element's shrink-to-fit sizing. */
  &::details-content {
    display: contents;
  }
  /* Exactly its content wide: the inline aside, or the dots summary once collapsed. */
  flex: 0 0 auto;

  & > summary {
    /* Wide default: no collapsed affordance, the aside just shows inline. */
    display: none;
    align-items: center;
    gap: var(--gap-panel-aside);
    list-style: none;
    cursor: pointer;
    /* Lands the dots on the title's cap band rather than its line box centre. */
    transform: translateY(-1px);
    /* Panel sets no foreground, so the currentColor chevron needs one. */
    color: var(--color-text-dim);
  }
  & > summary {
    ${qt}
  }
  & > summary::-webkit-details-marker {
    display: none;
  }
  & > summary [data-panel-aside-chevron] {
    /* A CSS caret, not an icon, so the header stays out of every widget's SVG queries. Points down closed. */
    flex: 0 0 auto;
    width: 6px;
    height: 6px;
    /* Extra space before the chevron only: the rotated box's corner eats into the gap. */
    margin-left: var(--gap-panel-aside);
    border-right: 1.5px solid currentColor;
    border-bottom: 1.5px solid currentColor;
    /* The rotation leaves the ink centroid 1.4px low; the lift centres it on the dots. */
    transform: translateY(-1.4px) rotate(45deg);
    transition: transform var(--duration-base) var(--ease-standard);
  }
  &[open] > summary [data-panel-aside-chevron] {
    /* Points up when open; the centroid moves above centre, so the lift flips sign. */
    transform: translateY(1.4px) rotate(225deg);
  }

  & > [data-panel-aside-full] {
    /* Wide default: the full aside shows inline whatever the [open] state. */
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: var(--gap-panel-aside);
    flex-wrap: wrap;
    min-width: 0;
  }

  ${({$collapsed:e})=>e&&C`
      & > summary {
        display: inline-flex;
      }
      /* Hidden rather than display: none, so useHeaderAsideFit's clone measurement sees it as it sees the inline state. */
      &:not([open]):not([data-hovering]) > [data-panel-aside-full] {
        position: absolute;
        top: 0;
        right: 0;
        visibility: hidden;
        pointer-events: none;
      }
      /* Collapsed and open, or held open by the pointer: floats over the body so its controls do not reflow the panel. */
      &[open] > [data-panel-aside-full],
      &[data-hovering] > [data-panel-aside-full] {
        position: absolute;
        top: calc(100% + var(--offset-popover));
        right: 0;
        /* Widget-internal stacking above the header, off the app-global z ladder. */
        z-index: 3;
        flex-direction: column;
        align-items: stretch;
        justify-content: flex-start;
        flex-wrap: nowrap;
        /* A real floor so a control has room, capped at the panel width. */
        min-width: min(14rem, 90cqw);
        max-width: 90cqw;
        padding: var(--inset-popover);
        background: var(--color-surface-panel);
        border: var(--border-width-hairline) solid var(--color-border-subtle);
        border-radius: var(--radius-regular);
        box-shadow: var(--shadow-popover);
      }
      &[open] > [data-panel-aside-full] > [data-panel-aside-group],
      &[data-hovering] > [data-panel-aside-full] > [data-panel-aside-group] {
        flex-direction: column;
        align-items: stretch;
      }
      &[open] > [data-panel-aside-full] > [data-panel-aside-group="readouts"],
      &[data-hovering]
        > [data-panel-aside-full]
        > [data-panel-aside-group="readouts"] {
        border-left: none;
        padding-left: 0;
        border-top: var(--border-width-hairline) solid
          var(--color-border-subtle);
        padding-top: var(--gap-panel-aside);
      }
    `}
`,Ga=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);

  &[data-panel-aside-group="readouts"] {
    border-left: var(--border-width-hairline) solid var(--color-border-subtle);
    padding-left: var(--gap-panel-aside);
  }
`;function dm({controls:e,readouts:t}){return e===null||t===null?s.jsxs(s.Fragment,{children:[e,t]}):s.jsxs(s.Fragment,{children:[s.jsx(Ga,{"data-panel-aside-group":"controls",children:e}),s.jsx(Ga,{"data-panel-aside-group":"readouts",children:t})]})}const um=120,fl=p.createContext([]);function pl(e){const t=e.map(n=>n.labels.length===0?`${n.count} ${vn[n.severity]}`:`${vn[n.severity]}: ${n.labels.join(", ")}`);return t.length===0?null:t.join(`
`)}function gl({title:e,compactTitle:t,aside:n,toolbar:o,...r}){const a=il(),i=p.useRef(null),l=p.useRef(null),c=p.useRef(null),d=p.useRef(null),u=p.useRef(null),{collapsed:f,neutralDotFits:g}=em(i,l,c,typeof e=="string"?e:void 0,u),[m,v]=p.useState(!1),[b,x]=p.useState(!1),j=p.useRef(null),$=p.useCallback(()=>{j.current!==null&&clearTimeout(j.current),j.current=null},[]);p.useEffect(()=>{f||(v(!1),x(!1))},[f]),p.useEffect(()=>$,[$]);const M=f&&(m||b);p.useEffect(()=>{if(!M)return;const y=G=>{G.key==="Escape"&&d.current?.contains(document.activeElement)&&(G.stopPropagation(),$(),x(!1),v(!1),u.current?.focus())},D=G=>{d.current?.contains(G.target)||($(),x(!1),v(!1))};return document.addEventListener("keydown",y,!0),document.addEventListener("pointerdown",D,!0),()=>{document.removeEventListener("keydown",y,!0),document.removeEventListener("pointerdown",D,!0)}},[M,$]);const E=p.useContext(fl),R=f&&[pl(a),...E].filter(Boolean).join(`
`)||null,{anchor:A,tip:F}=Sn(M?null:R);return s.jsxs(am,{ref:i,"data-panel-header":"",...r,children:[s.jsxs(sm,{children:[e!==void 0&&s.jsx(hl,{ref:l,compact:t,children:e}),s.jsx(im,{"aria-hidden":"true",children:s.jsx(Kn,{children:null})})]}),n!==void 0&&s.jsx(lm,{children:s.jsxs(cm,{ref:d,"data-panel-aside-expand":"","data-hovering":f&&b?"":void 0,$collapsed:f,open:f?m:!0,onToggle:y=>{f&&(v(y.currentTarget.open),y.currentTarget.open||x(!1))},onPointerEnter:y=>{!f||y.pointerType==="touch"||($(),x(!0))},onPointerLeave:y=>{y.pointerType!=="touch"&&($(),j.current=setTimeout(()=>{j.current=null,x(!1)},um))},children:[s.jsxs("summary",{ref:u,"data-tooltip":A["data-tooltip"],onPointerDown:A.onPointerDown,onPointerUp:A.onPointerUp,onFocus:A.onFocus,onBlur:A.onBlur,"aria-description":R??void 0,"aria-label":a.length===0&&E.length===0?"Panel status and controls":`${[...a.map(y=>`${y.count} ${vn[y.severity]}`),...E].join(", ")}. Panel status and controls`,children:[a.map(y=>s.jsx(nr,{severity:y.severity,count:y.count},y.severity)),E.length>0?s.jsx(nr,{severity:"neutral",count:E.length,label:E.join(", "),hidden:!g}):null,s.jsx("span",{"data-panel-aside-chevron":"","aria-hidden":"true"})]}),F,s.jsx(tm,{value:f?"collapsed":"full",children:s.jsx("div",{"data-panel-aside-full":"",ref:c,children:n})})]})}),o!==void 0&&s.jsx(ml,{children:o})]})}const ml=w.div`
  ${Cr("panel-toolbar")}
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--gap-control-row);
  padding: var(--inset-panel-toolbar);
  min-width: 0;
  /* Never shrink, or a short tile squeezes the controls away. */
  flex-shrink: 0;
  /* A full basis, so the toolbar always takes its own line in the wrapping header row. */
  flex-basis: 100%;
  width: 100%;
  /* Opaque: the sticky header's scroll glow only masks its top strip, so a tall toolbar would let scrolled rows draw through it. */
  background: var(--color-surface-panel);
`,vl="44px",Ya="32px",xl=`scroll-padding-block: ${vl};`,hm=w.div`
  --gap-related: var(--gap-related-comfortable);
  --gap-section: var(--gap-section-comfortable);
  --bleed-inline: var(--gutter-panel);
  /* The body's side and bottom inset; a lone framed drawing steps this down under a narrow container. */
  --panel-body-gutter: var(--gutter-panel);
  --panel-body-bottom: var(--inset-panel-bottom);

  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: var(--gap-related);
  /* Longhands, because jsdom drops a shorthand made of var() calls. */
  padding-top: var(--inset-panel-top);
  padding-right: var(--panel-body-gutter);
  padding-bottom: var(--panel-body-bottom);
  padding-left: var(--panel-body-gutter);
  /* Body is the scroller, so the inset sits inside the scrolling box and never clips overflow. */
  overflow: auto;
  ${xl}
  ${jn}
  /* The glow shows scroll state, so the native bar is hidden. */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
  /* Fit-to-size never scrolls, and centres only once measurement says the content fits: Firefox clips safe center while reporting support for it. */
  ${({$fitToSize:e})=>e?"flex: 1; overflow: hidden;":""}
  ${({$loneFrame:e})=>e?`@container (width < ${fm}) {
           --panel-body-gutter: var(--inset-tiny);
           --panel-body-bottom: var(--inset-tiny);
         }`:""}
  /* The title row is out of flow entirely (see PanelHoverTop), so the body
     takes the same thin inset a lone framed drawing gets under a narrow
     container, unconditionally: a hoverTitle panel is always that narrow. */
  ${({$hoverTitle:e})=>e?`--panel-body-gutter: var(--inset-tiny);
         --panel-body-bottom: var(--inset-tiny);`:""}
  /*
   * A body section nests several insets, and in a narrow tile what is left can
   * be narrower than one word or one button. Boxes and controls give way here,
   * so what is composed into the body does not scroll it sideways.
   */
  ${xn} {
    /* The header fits its title and folds its aside itself, and a box holding an icon keeps the icon's room. */
    :where(div, section, fieldset, p, span, label, legend, h3, h4, h5, h6, dt, dd):not(
        [data-panel-header] *,
        :has(> svg)
      ) {
      min-width: 0;
    }

    /* And the tile is short of height, so it takes the compact gaps a card does. */
    --gap-related: var(--gap-related-compact);
    --gap-section: var(--gap-section-compact);

    button,
    select,
    input {
      min-width: 0;
      max-width: 100%;
    }

    /* A button may give up its words' room, never its icon's shape. */
    button svg {
      flex-shrink: 0;
    }
  }
  /* A word is never split: in a narrow body, one longer than its line ends in an ellipsis. */
  ${({$hoverTitle:e})=>e?"":C`
          ${xn} {
            /* Text with no elements inside it, so a mark placed outside its box is never cut. */
            :where(div, p, span, button, label, legend, h3, h4, h5, h6, dt, dd):not(
                :has(*),
                [data-figure],
                [data-unit],
                [data-panel-header] *
              ) {
              overflow-x: clip;
              text-overflow: ellipsis;
            }

            /* A button's flex row overflows both ways and draws no ellipsis, so one holding only words is laid out as a block. */
            button:not(:has(*)) {
              display: inline-block;
              padding-inline: var(--gap-tiny-content);
            }
          }
        `}
  ${ul}
  /* A lone drawing is the whole body, so nothing squeezes it and it keeps giving room back. */
  ${({$loneFrame:e})=>e?`& > [${Us}] {
           min-height: 0;
         }`:""}
`,fm="25rem";function bl({children:e,fitToSize:t,loneFrame:n,hoverTitle:o,...r}){const i=p.useContext(xo)?.registerScroller,[l,c]=p.useState(null),d=p.useCallback(f=>{i?.(f),c(f)},[i]),u=Zi(l);return s.jsx(hm,{ref:d,tabIndex:u,"data-panel-body":"",$fitToSize:t,$loneFrame:n,"data-panel-lone-frame":n?"":void 0,$hoverTitle:o,...r,children:e})}const pm="13rem",yl=w.div`
  display: grid;
  grid-template-columns: repeat(
    auto-fit,
    minmax(
      max(
        min(${({$min:e})=>e}, 100%),
        ${({$columns:e})=>`calc((100% - ${e-1} * var(--gap-panel-columns)) / ${e})`}
      ),
      1fr
    )
  );
  /* Wider between columns than rows: a column gap has no section title doing the separating. */
  gap: var(--gap-panel-sections) var(--gap-panel-columns);
  /* Natural heights, so a short section beside a tall one does not read as an empty box. */
  align-items: start;
  & > [${Xc}] {
    grid-column: 1 / -1;
  }
  /* A grid opened only to carry the augment slot, with nothing bound, takes no gap above it: a filling section reaches the body's bottom inset. */
  &:empty {
    display: none;
  }
`,gm=w.div`
  align-self: stretch;
  display: flex;
  flex-direction: column;
  gap: var(--gap-panel-sections);
  /* The same space above as between two sections of the grid */
  margin-top: calc(var(--gap-panel-sections) - var(--gap-tiny-content));
  &:empty {
    display: none;
  }
`;function mm({children:e,hoverTitle:t}){const n=p.useRef(null),o=p.useRef(null),{fits:r,extraShown:a}=bm(n,o);return s.jsx(vm,{ref:n,$fits:r,"data-panel-fit-body":"","data-fit-extra-hidden":a?void 0:"",children:s.jsx(xm,{ref:o,$fits:r,$hoverTitle:t,"data-panel-fit-shifted":r&&t?"":void 0,children:e})})}const vm=w.div`
  flex: 1;
  min-height: 0;
  /* Takes back the body's gap above and its bottom inset, so the box is all the room a tiny tile has and centring is measured against it. Reads the body's own custom property rather than the raw token, so a stepped-down bottom inset (loneFrame, hoverTitle) is taken back by exactly as much. */
  margin-top: calc(-1 * var(--gap-related));
  margin-bottom: calc(-1 * var(--panel-body-bottom));
  display: flex;
  flex-direction: column;
  /* Never clips: the body owns the real boundary. */
  ${({$fits:e})=>e?"justify-content: center;":"justify-content: flex-start;"}
  /* Sections that would not fit under the content take no room, so they never move it. */
  &[data-fit-extra-hidden] [data-fit-extra] {
    display: none;
  }
`,xm=w.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  /* Aligned like its box: centring here would push overflowing content up under the header. */
  ${({$fits:e})=>e?"justify-content: center;":"justify-content: flex-start;"}
  /* The delay rail band above still reserves its own strip on a hoverTitle
     panel (see PanelProps.hoverTitle), so the box this centres within is
     shorter at the top than the panel actually is, by the band's own height.
     Centred content would read as sitting low by half of it, the same way it
     would if the box below a real header were centred on the whole panel
     instead of the room under that header. The band has no visible header to
     read as the reason, so the shift here is what keeps the figure reading as
     centred on the panel while the box itself stays exactly what fitToSize's
     own docs promise: never clipped, and unaffected while the content does
     not fit.

     The flex centring above absorbs half of any margin change into its own
     free-space split (a flex item's centred position moves by m/2 for a
     margin-top of m, not m), so the full band's height is what actually
     buys the half-band visual shift this needs. */
  ${({$fits:e,$hoverTitle:t})=>e&&t?"margin-top: calc(-1 * var(--panel-rail-band));":""}
  gap: var(--gap-tiny-content);
  min-height: 0;
  /*
   * In a narrow tile, a sections grid wider than the tile would hang off both
   * edges, and nothing scrolls to the left one. A widget's own content is left
   * to size itself, and so is a tiny tile, whose form may use the tile's inset.
   */
  ${({$hoverTitle:e})=>e?"":C`
          ${xn} {
            & > ${yl} {
              max-width: 100%;
              min-width: 0;
            }
          }
        `}
  /* A query container, so a tiny presentation sizes its headline in cqw against the tile rather than the viewport. */
  container-type: inline-size;
`;function bm(e,t){const[n,o]=p.useState({fits:!0,extraShown:!0}),r=p.useRef(0);return p.useLayoutEffect(()=>{const a=e.current,i=t.current;if(!a||!i)return;const l=()=>{const f=a.clientHeight,g=qa(i,!1),m=qa(i,!0);m>g&&(r.current=m-g);const v={fits:Va(g,f),extraShown:Va(g+r.current,f)};o(b=>b.fits===v.fits&&b.extraShown===v.extraShown?b:v)};if(l(),typeof ResizeObserver>"u")return;const c=new ResizeObserver(l),d=()=>{c.observe(a),c.observe(i);for(const f of Array.from(i.children))c.observe(f)};d();const u=new MutationObserver(()=>{d(),l()});return u.observe(i,{childList:!0}),()=>{c.disconnect(),u.disconnect()}},[e,t]),n}function qa(e,t){const n=Array.from(e.children).filter(o=>(t||!o.hasAttribute("data-fit-extra"))&&o.getClientRects().length>0).map(o=>o.getBoundingClientRect());return n.length===0?e.scrollHeight:Math.max(...n.map(o=>o.bottom))-Math.min(...n.map(o=>o.top))}function Va(e,t){return e<=t}const ym=w.div`
  position: relative;
  display: flex;
  flex-direction: column;
  /* Fills the flex-column parent so the inner scroller engages rather than spilling past the panel edge. */
  flex: 1;
  min-height: 0;
  /* Out to the panel's edges, its content back on the column, so a strip inside that bleeds is not clipped by this scroller. */
  margin-inline: calc(-1 * var(--bleed-inline));
  /* A frame owns its edge and its inset, so the glow meets the border and no caller padding can come between them. */
  ${({$framed:e,$maxHeight:t})=>e?`
    flex: 0 1 auto;
    margin-inline: 0;
    --bleed-inline: var(--gap-related);
    border: var(--border-width-hairline) solid var(--color-border-subtle);
    border-radius: var(--radius-regular);
    overflow: hidden;
    max-height: ${t??"16rem"};
  `:""}
`,wm=w.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding-inline: var(--bleed-inline);
  ${xl}
  ${jn}
  /* The glow indicators show scroll state, so the native bar is hidden. */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
`,to=w.div`
  position: absolute;
  /* Flush with the scroller's edges: the body's inset is inside the scroller, so nothing pads this. */
  left: 0;
  right: 0;
  ${({$position:e})=>e==="top"?"top: 0;":"bottom: 0;"}
  /* The box both layers fade within; each sets its own reach in its gradient stops. */
  height: ${vl};
  /* The audit reads the mask depth from the gradient stops, not from this height. */
  ${Lp("panel-scroll-glow")}
  pointer-events: none;
  opacity: ${({$visible:e})=>e?1:0};
  transition: opacity var(--duration-base) var(--ease-standard);
  /*
   * A fully opaque panel-colour mask, full width, since only an opaque mask
   * keeps scrolled content from ghosting through the sticky title. The light
   * affordance tint over it is a layer of its own, so it alone can taper at
   * the sides.
   */
  background: linear-gradient(
    ${({$position:e})=>e==="top"?"to bottom":"to top"},
    var(--color-surface-panel) 0%,
    var(--color-surface-panel) 27%,
    transparent 50%
  );
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(
      ${({$position:e})=>e==="top"?"to bottom":"to top"},
      color-mix(
        in srgb,
        color-mix(in srgb, var(--color-surface-panel), white 20%) 55%,
        transparent
      ),
      transparent 40%
    );
    mask-image: linear-gradient(
      to right,
      transparent,
      black ${Ya},
      black calc(100% - ${Ya}),
      transparent
    );
  }
  /* Widget-internal stacking, off the app-global z ladder so it never lifts over dashboard chrome. */
  z-index: 1;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Nr=p.forwardRef(function({children:t,framed:n,maxHeight:o,...r},a){const i=p.useRef(null),[l,c]=p.useState(null),d=p.useCallback(g=>{i.current=g,c(g)},[]);p.useImperativeHandle(a,()=>i.current);const u=vo(l,zr,Br,Dr),f=Zi(l);return s.jsxs(ym,{...r,$framed:n,$maxHeight:o,children:[s.jsx(wm,{ref:d,tabIndex:f,"data-scroll-area-inner":"",children:t}),s.jsx(to,{$position:"top",$visible:u.top}),s.jsx(to,{$position:"bottom",$visible:u.bottom})]})});function km(e){const t=Number.parseFloat(e);if(Number.isFinite(t)){if(e.endsWith("px"))return t;if(e.endsWith("rem")){const n=typeof document>"u"?16:Number.parseFloat(getComputedStyle(document.documentElement).fontSize||"16");return t*(Number.isFinite(n)?n:16)}}}const Ka="14rem",$m=5,_m="45%",jm=`min(${qc(1,$m).pxH}px, ${_m})`;function Za(e,t){return e==="start"?`minmax(0, ${t}) minmax(0, 1fr)`:`minmax(0, 1fr) minmax(0, ${t})`}const Sm=w.div`
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: grid;
  gap: 0;
  /* Every track is minmax(0, ...), or a sidebar with its own ScrollArea floors at its content and is clipped instead of scrolling. */
  ${({$axis:e,$side:t,$size:n})=>e==="inline"?`grid-template-columns: ${Za(t,n)};
         grid-template-rows: minmax(0, 1fr);`:`grid-template-columns: minmax(0, 1fr);
         grid-template-rows: ${Za(t,n)};`}

  /* Visual placement only: the sidebar always follows the body in the DOM, so reading and tab order never depend on its side. */
  ${({$side:e})=>e==="start"?"& > [data-panel-sidebar] { order: -1; }":""}

  /* The sidebar gets the rail band when the rail travels with the header, since only the body's scroller holds it. Under the body it is nowhere near the header, so it takes none. */
  ${({$railBand:e,$axis:t,$side:n})=>e&&!(t==="block"&&n==="end")?`& > [data-panel-sidebar] {
           padding-block-start: var(--panel-rail-band);
         }`:""}

  /* Under the body the sidebar follows the body's own bottom inset, so it takes a small top inset rather than the panel's. */
  ${({$axis:e,$side:t})=>e==="block"&&t==="end"?`& > [data-panel-sidebar] > * > [data-scroll-area-inner] {
           padding-top: var(--inset-panel-sidebar-under);
         }`:""}

  /* On the inline axis the sidebar gives back its inset on the edge facing the body, which already pays one. */
  ${({$axis:e,$side:t})=>e==="inline"?`& > [data-panel-sidebar] > * > [data-scroll-area-inner] {
           padding-inline-${t==="start"?"end":"start"}: 0;
         }`:""}
`;function Mm({side:e="end",size:t,placement:n="auto",railBand:o,children:r,...a}){const{ref:i,size:l}=ho({w:1,h:1}),c=km(t??Ka),d=l.w<=1||c===void 0||l.w>=c*2,u=n==="below"?"block":(n==="beside"||l.w>=l.h)&&d?"inline":"block",f=t??(u==="inline"?Ka:jm);return s.jsx(Sm,{ref:i,"data-panel-split":u,$axis:u,$side:e,$size:f,$railBand:o,...a,children:r})}const Em=w(Nr)`
  /* Longhands, because jsdom drops a shorthand made of var() calls. */
  & > [data-scroll-area-inner] {
    padding-top: var(--inset-panel-top);
    padding-right: var(--gutter-panel);
    padding-bottom: var(--inset-panel-bottom);
    padding-left: var(--gutter-panel);
  }
`,Am=w.div`
  display: flex;
  flex-direction: column;
  /* Grid items floor at min-content, which would let the ScrollArea grow the track instead of scrolling. */
  min-width: 0;
  min-height: 0;
`;function wl({children:e,...t}){return s.jsx(Am,{"data-panel-sidebar":"",...t,children:s.jsx(Em,{children:e})})}const Dr={top:!1,bottom:!1};function zr(e){return{top:e.scrollTop>1,bottom:e.scrollTop+e.clientHeight<e.scrollHeight-1}}function Br(e,t){return e.top===t.top&&e.bottom===t.bottom}const Rm=w.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;function kl({children:e,railBandAbove:t,...n}){const o=p.useContext(xo),r=o?.scroller??null;p.useEffect(()=>{},[o]);const a=vo(r,zr,Br,Dr);return s.jsxs(Rm,{...n,children:[e,s.jsx(to,{$position:"top",$visible:a.top&&!t}),s.jsx(to,{$position:"bottom",$visible:a.bottom})]})}function Tm(e,t){if(e===void 0||e.length===0)return t??[];if(t===null||t.length===0)return e;const n=new Set(e.map(o=>o.id));return[...e,...t.filter(o=>!n.has(o.id))]}const iw=["sections","actions"],sn=Object.freeze({});function Cm({summary:e}){const t=p.useRef(e.severity),[n,o]=p.useState(0);p.useEffect(()=>{t.current!==e.severity&&(t.current=e.severity,o(a=>a+1))},[e.severity]);const r=pl(il());return s.jsx(Lm,{$pulse:n,children:s.jsx(Se,{text:r,focusable:!0,children:s.jsx(Kn,{tone:e.severity,size:"sm",children:e.label})})})}const Lm=w.span`
  display: inline-flex;
  ${({$pulse:e})=>e>0&&C`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${e%2===0?"panel-status-pulse":"panel-status-pulse-b"}
          var(--duration-slow) var(--ease-emphasis);
      }
    `}
  @keyframes panel-status-pulse-b {
    0% {
      transform: scale(1);
    }
    35% {
      transform: scale(1.14);
    }
    100% {
      transform: scale(1);
    }
  }
  @keyframes panel-status-pulse {
    0% {
      transform: scale(1);
    }
    35% {
      transform: scale(1.14);
    }
    100% {
      transform: scale(1);
    }
  }
`,$l=w.div`
  flex-shrink: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  padding: var(--inset-panel-footer);
  background: var(--color-surface-panel);
`,Im=w.div`
  position: sticky;
  /* Reach the scroller's true top edge, cancelling the body's own top inset. */
  top: calc(-1 * var(--inset-panel-top));
  z-index: 2;
  /* Cancel the body's inset so the unit spans the full panel width. */
  margin: calc(-1 * var(--inset-panel-top)) calc(-1 * var(--panel-body-gutter))
    0;
  display: flex;
  flex-direction: column;
  /* Never shrink, or a short tile crushes the band and the title. */
  flex-shrink: 0;
  /* Opaque: the scroll glow only masks the first strip of the header, so rows scrolled under a taller title would show through. */
  background: var(--color-surface-panel);

  /* The band is this unit's own first row, so the rail frame does not pull up into container padding. */
  & > [data-panel-rail-frame] {
    margin-top: 0;
    /* The unit's backing is the opaque surface and the glow sits on it, so the band shows the glow with the rail drawn over it. */
    background: transparent;
  }

  /* A tiny tile's centred content is pulled up into the rail band's strip and cannot scroll under it, so an opaque backing would only clip the figure's top. */
  &:has(+ [data-panel-fit-body] [data-panel-fit-shifted]) {
    background: transparent;
  }

  /* The top glow is the first background layer while the body is scrolled, over the opaque surface and under the rail and header; capped at the unit's height so a short unit never masks rows below it. */
  &[data-panel-glow-top] {
    background:
      linear-gradient(
          to bottom,
          color-mix(
            in srgb,
            color-mix(in srgb, var(--color-surface-panel), white 20%) 55%,
            transparent
          ),
          transparent 40%
        )
        top / 100% min(44px, 100%) no-repeat,
      linear-gradient(
          to bottom,
          var(--color-surface-panel) 0%,
          var(--color-surface-panel) 27%,
          transparent 50%
        )
        top / 100% min(44px, 100%) no-repeat,
      var(--color-surface-panel);
  }

  /* Rows scrolling under the header fade out at its lower edge, where the eye meets them, instead of being cut off hard. */
  &[data-panel-glow-top]::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    top: 100%;
    height: 20px;
    pointer-events: none;
    background: linear-gradient(
      to bottom,
      var(--color-surface-panel),
      transparent
    );
  }
`;function Pm({children:e}){const t=p.useContext(xo),n=vo(t?.scroller??null,zr,Br,Dr);return s.jsx(Im,{"data-panel-sticky-top":"","data-panel-glow-top":n.top?"":void 0,children:e})}function Fm({render:e}){const{ref:t,size:n}=ho({w:0,h:0});return s.jsx(Om,{ref:t,"data-panel-trend":"",children:n.w>0&&n.h>0&&e(n)})}const Om=w.div`
  flex: 0 0 var(--size-panel-trend);
  height: var(--size-panel-trend);
  min-width: 0;
  overflow: hidden;
`,Nm=w.div`
  flex: 1 1 100%;
  min-width: 0;
`,Dm=w(gl)`
  /* The rail band above is this header's top inset. */
  padding-top: 0;
  /* The one header that reads over scrolled content gets a title a notch brighter than the dim chrome token. */
  & h3 {
    color: color-mix(
      in srgb,
      var(--color-text-dim),
      var(--color-text-primary) 45%
    );
  }
`,zm=w.div`
  position: absolute;
  top: var(--inset-tiny);
  left: var(--inset-tiny);
  right: var(--inset-tiny);
  /* Above the panel's own content (PanelGlow, trend, footer), local sibling ordering inside this panel's own stacking context. Not app-global chrome, so no named z rung. */
  z-index: 3;
  display: flex;
  align-items: flex-start;
  gap: var(--gap-panel-aside);
  pointer-events: none;
`,Bm=w(dt)`
  margin: 0;
  ${Or}
  font-size: var(--font-size-caption);
  line-height: var(--line-height-flush);
  max-width: 100%;
  text-overflow: ellipsis;
  ${eo}:hover &,
  ${eo}:focus & {
    position: static;
    width: auto;
    height: auto;
    clip: auto;
    background: var(--color-surface-raised);
    border: var(--border-width-hairline) solid var(--color-border-strong);
    border-radius: var(--radius-pill);
    padding: var(--inset-chip);
  }
`;function no(e){return e.held===void 0?e.label:`${e.label}: ${hr(e.held)}`}function Hm(e){let t=null;for(const n of e){const o=Zn(n),{tone:r}=o;r===void 0||r==="neutral"||(t===null||fa(r)>fa(t.severity))&&(t={severity:r,label:no(o)})}return t}function Qa({badges:e}){return s.jsx(s.Fragment,{children:e.map(t=>s.jsx(Wm,{entry:t},t.id))})}function Wm({entry:e}){const t=Zn(e),{tone:n}=t;return ur(n===void 0||n==="neutral"?null:{id:e.id,severity:n,label:no(t)}),null}function Um({summary:e,announcement:t}){return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:e.label,focusable:!0,children:s.jsx(Xm,{children:s.jsx(nr,{severity:e.severity})})}),s.jsx(kt,{visuallyHidden:!0,assertive:!0,children:t})]})}const Xm=w.span`
  display: inline-flex;
  align-items: center;
  padding: var(--inset-chip);
`,Gm=w.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  pointer-events: auto;
`;function Ym(e){return e.hoverTitle?s.jsx(qm,{...e}):s.jsx(_l,{...e,hoverTitleId:void 0})}function qm(e){const t=p.useId();return s.jsx(_l,{...e,hoverTitleId:t})}function _l({panelTitle:e,compactTitle:t,panelAside:n,panelBadges:o,panelStatus:r,panelToolbar:a,panelFilter:i,panelFooter:l,panelTrend:c,inactive:d,fitToSize:u,hoverTitle:f,hoverTitleId:g,panelSidebar:m,sidebarSide:v,sidebarSize:b,sidebarPlacement:x,sections:j,sectionMinWidth:$=pm,children:M,...E}){const R=D0(),A=ua("actions"),F=ua("sections"),y=Tm(o,R),D=y.map(Zn).filter(V=>V.tone===void 0||V.tone==="neutral").map(V=>no(V)).join("\0"),G=p.useMemo(()=>D===""?[]:D.split("\0"),[D]),O=y.length===0?null:y.map(V=>{const oe=Zn(V),{label:ce,tone:qe,title:Ve}=oe;return s.jsx(Se,{text:Ve,focusable:!0,children:s.jsx(Kn,{tone:qe,held:oe.held,report:qe===void 0||qe==="neutral"?void 0:{id:V.id,label:no(oe)},children:ce})},V.id)}),I=i===void 0?a:s.jsxs(s.Fragment,{children:[a,s.jsx(Nm,{children:Ji(i)})]}),L=r??null,Y=L!==null&&L!=="none"&&L!=="live"?L:null;ur(Y?{id:"stream",severity:Eo(Y),label:ha(Y)??""}:null);const te=X0(),fe=te!==null&&y.some(V=>V.id===te.id),Z=Y===null?null:ha(Y),pe=fe?null:te!==null?s.jsx(Cm,{summary:te}):Y===null||Z===null?null:s.jsx(Se,{text:`Telemetry stream: ${Z}`,focusable:!0,children:s.jsx(Kn,{tone:Eo(Y),size:"sm",children:Z})}),re=te?.label??Z,we=re===null||re===""?"":typeof e=="string"?`${e}: ${re}`:`Status: ${re}`,q=n===void 0&&pe===null&&O===null&&!A?void 0:s.jsx(dm,{controls:n===void 0&&!A?null:s.jsxs(s.Fragment,{children:[n,A&&s.jsx(on,{segment:"actions",props:sn})]}),readouts:O===null&&pe===null?null:s.jsxs(s.Fragment,{children:[O,pe]})}),le=te??Hm(y)??(Y===null||Z===null?null:{severity:Eo(Y),label:Z}),_e=le?.severity!=="nogo"?void 0:typeof e=="string"?`${e}: ${le.label}`:`Status: ${le.label}`,be=n===void 0&&le===null&&!A?y.length===0?void 0:s.jsx(Qa,{badges:y}):s.jsxs(s.Fragment,{children:[n,A&&s.jsx(on,{segment:"actions",props:sn}),s.jsx(Qa,{badges:y}),le!==null&&s.jsx(Um,{summary:le,announcement:_e})]}),_=d!==void 0,U=_?[]:p.Children.toArray(j),ee=U.length>0,ge=M===void 0&&!F&&!u&&U.length===1&&Vm(U[0]),ae=[];for(const V of U){const oe=!u&&p.isValidElement(V)&&V.props.fill===!0,ce=ae.at(-1);!oe&&ce!==void 0&&!ce.fill?ce.nodes.push(V):ae.push({fill:oe,nodes:[V]})}ee&&!ae.some(V=>!V.fill)&&ae.push({fill:!1,nodes:[]});const Ye=ae.reduce((V,oe,ce)=>oe.fill?V:ce,-1),ze=V=>Math.max(1,V.filter(oe=>!(p.isValidElement(oe)&&oe.props.full===!0)).length),Me=[];for(const V of ae){const oe=Me.length;if(V.fill){Me.push(V.nodes[0]);continue}Me.push(s.jsxs(yl,{$min:$,$columns:ze(V.nodes),children:[V.nodes,oe===Ye&&!u&&s.jsx(on,{segment:"sections",props:sn})]},`sections-${oe}`))}const He=_?s.jsx(Gc,{reason:d}):ee?s.jsxs(s.Fragment,{children:[M,Me,u&&F&&s.jsx(gm,{"data-fit-extra":"",children:s.jsx(on,{segment:"sections",props:sn})})]}):M,Pe=s.jsxs(bl,{fitToSize:u,loneFrame:ge,hoverTitle:f,children:[s.jsxs(Pm,{children:[s.jsx(al,{tiny:f}),!f&&s.jsx(fl.Provider,{value:G,children:s.jsx(Dm,{title:e,compactTitle:t,aside:q,toolbar:I})})]}),u?s.jsx(mm,{hoverTitle:f,children:He}):He,!ee&&!_&&s.jsx(on,{segment:"sections",props:sn})]});return s.jsx(nm,{children:s.jsxs(eo,{$railTravels:!0,$hoverTitle:f,...f?{tabIndex:0,role:"group","aria-labelledby":g,"data-tiny-panel":""}:{},...E,children:[s.jsx(kl,{railBandAbove:!0,children:m===void 0||_?Pe:s.jsxs(Mm,{side:v,size:b,placement:x,railBand:!0,children:[Pe,s.jsx(wl,{children:m})]})}),!_&&c!==void 0&&s.jsx(Fm,{render:c}),!_&&l!==void 0&&s.jsx($l,{children:l}),f&&s.jsxs(zm,{"data-panel-hover-title":"",children:[s.jsx(Bm,{as:"h3",id:g,children:e}),be!==void 0&&s.jsx(Gm,{children:be})]}),s.jsx(kt,{visuallyHidden:!0,children:f&&_e!==void 0?"":we})]})})}function Vm(e){if(!p.isValidElement(e)||e.type!==Ws||e.props.fill!==!0)return!1;let t=e.props.children;for(;;){const n=p.Children.toArray(t).filter(r=>!(p.isValidElement(r)&&r.type===p0));if(n.length!==1)return!1;const[o]=n;if(!p.isValidElement(o))return!1;if(o.type===t0)return!0;if(o.type!==p.Fragment&&typeof o.type!="string")return!1;t=o.props.children}}const lw=Object.assign(Ym,{Context:dl,Delay:al,Container:eo,Header:gl,Toolbar:ml,Footer:$l,Title:hl,Glow:kl,Body:bl,Section:Ws,Sidebar:wl}),Km={center:"center",start:"start",baseline:"baseline",stretch:"stretch"};function cw({cols:e,minColWidth:t,fit:n=!1,gap:o="related-dense",rowGap:r,align:a="center",squares:i=!1,squareHeadingPx:l=0,squareHeadingMinPx:c,minRowHeight:d,children:u,...f}){const{justify:g="stretch",...m}=f;if(i){const b=p.Children.toArray(u).length,x=t??"120px",j=s.jsx(ov,{$count:b,$min:x,$headingPx:l,$gap:Bt[o],$rowMin:d,children:s.jsx(rv,{$count:b,$min:x,$headingPx:l,$gap:Bt[o],$rowMin:d,$headingMin:c,"data-grid-squares":"",children:u})});return s.jsx(tv,{$rowMin:d,...m,children:d===void 0?j:s.jsx(nv,{children:j})})}const v=e===jl?ev:Ml;return s.jsx(v,{$cols:e,$minColWidth:t,$fit:n,$gap:o,$rowGap:r,$align:a,$justify:g,...m,children:u})}const jl="auto 1fr",Zm=8,Qm=C`
  min-width: 0;

  &[data-grid-stacked] {
    grid-template-columns: minmax(0, 1fr);
    /* Half the panel's right gutter, which a long label needs more than the margin does. */
    margin-right: calc(-0.5 * var(--gutter-panel));

    & > * {
      min-width: 0;
      overflow-wrap: break-word;
    }
  }

  /* Stacking is decided from the columns' content, so side by side they keep its full width in a narrow panel too. */
  &&&:not([data-grid-stacked]) > * {
    min-width: auto;
    overflow-x: visible;
  }

  /* Stacked in a narrow panel, a word too long for the tile is shortened rather than split. */
  ${xn} {
    &[data-grid-stacked] > * {
      overflow-wrap: normal;
    }
  }
`,oo=new Set,Sl=new WeakMap;function Jm(){const e=[...oo].filter(r=>r.isConnected);oo.clear();const t=e.map(r=>{r.removeAttribute("data-grid-stacked");const a=r.getAttribute("style");return r.style.flex="none",r.style.width="min-content",a}),n=e.map(r=>r.offsetWidth);e.forEach((r,a)=>{const i=t[a];i===null?r.removeAttribute("style"):r.setAttribute("style",i)});const o=e.map(r=>r.clientWidth);e.forEach((r,a)=>{Sl.set(r,o[a]),n[a]>o[a]+Zm&&r.setAttribute("data-grid-stacked","")})}function Ja(e){oo.size===0&&queueMicrotask(Jm),oo.add(e)}function ev(e){const t=p.useRef(null),n=p.useRef(void 0);return p.useLayoutEffect(()=>{const o=t.current;if(!o)return;const r=`${o.className}
${o.innerHTML}`;r!==n.current&&(n.current=r,Ja(o))}),p.useLayoutEffect(()=>{const o=t.current;if(!o||typeof ResizeObserver>"u")return;let r=0;const a=new ResizeObserver(()=>{cancelAnimationFrame(r),r=requestAnimationFrame(()=>{o.clientWidth!==Sl.get(o)&&Ja(o)})});return a.observe(o),()=>{cancelAnimationFrame(r),a.disconnect()}},[]),s.jsx(Ml,{ref:t,...e})}const Ml=w.div`
  display: grid;
  align-items: ${({$align:e})=>Km[e]};
  justify-items: ${({$justify:e})=>e};
  gap: ${({$gap:e,$rowGap:t})=>t?`${Bt[t]} ${Bt[e]}`:Bt[e]};
  grid-template-columns: ${({$cols:e,$minColWidth:t,$fit:n})=>e||(t?`repeat(${n?"auto-fit":"auto-fill"}, minmax(min(${t}, 100%), 1fr))`:"1fr")};
  ${({$cols:e})=>e===jl?Qm:""}
`,tv=w.div`
  container: grid-squares-width / inline-size;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  ${({$rowMin:e})=>e&&`
  flex-basis: 0;
  min-height: ${e};
`}
`,nv=w(Nr)`
  & > [data-scroll-area-inner] {
    display: flex;
    flex-direction: column;
  }
`,ov=w.div`
  container: grid-squares / size;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  ${({$count:e,$min:t,$headingPx:n,$gap:o,$rowMin:r})=>v0(e,t,n,o,r)}
`,rv=w.div`
  --cols: 1;
  --rows: ${({$count:e})=>e};
  display: grid;
  flex: 1 1 0;
  min-height: 0;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  grid-template-rows: repeat(var(--rows), minmax(0, 1fr));
  gap: ${({$gap:e})=>e};
  ${({$count:e,$min:t,$headingPx:n,$rowMin:o})=>x0(e,t,n,o)}
  & > * {
    container-type: size;
    min-width: 0;
    min-height: 0;
  }
  ${({$headingPx:e,$headingMin:t})=>b0(e,t)}
`,av={telemetry:{bg:"var(--color-go-status)",fg:"var(--color-accent-fg)",border:"var(--color-go-status)"},control:{bg:"var(--color-tag-dark-brown-bg)",fg:"var(--color-tag-yellow-fg)",border:"var(--color-tag-dark-brown-border)"},system:{bg:"var(--color-tag-blue-bg)",fg:"var(--color-tag-blue-fg)",border:"var(--color-tag-blue-border)"},kos:{bg:"var(--color-tag-purple-bg)",fg:"var(--color-tag-purple-fg)",border:"var(--color-tag-blue-border)"}},sv={bg:"var(--color-surface-panel)",fg:"var(--color-text-dim)",border:"var(--color-border-subtle)"};function iv(e){return av[e]??sv}function dw({label:e,symbol:t,name:n=!1,...o}){const r=iv(e);return s.jsxs(lv,{$bg:r.bg,$fg:r.fg,$border:r.border,$symbol:t!==void 0,$name:n,...o,children:[t!==void 0&&s.jsx(cv,{$name:n,"aria-hidden":"true",children:s.jsx(dv,{children:t})}),t!==void 0?s.jsx(uv,{$name:n,children:e}):e]})}const lv=w.span`
  display: ${({$symbol:e})=>e?"inline-flex":"inline-block"};
  ${({$symbol:e,$name:t})=>e?C`padding: 0;`:t?C`padding: 0 var(--gap-glyph);`:C`padding: var(--inset-chip);`}
  border-radius: var(--radius-regular);
  ${({$symbol:e})=>e&&"overflow: hidden;"}
  ${({$name:e})=>e?C`
          font-size: var(--font-size-compact);
        `:C`
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          letter-spacing: calc(0.08em * var(--tracking-scale));
          text-transform: uppercase;
        `}

  ${({$bg:e,$fg:t,$border:n})=>C`
    background: ${e};
    color: ${t};
    border: var(--border-width-hairline) solid ${n};
  `}
`,cv=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  ${({$name:e})=>e?C`padding: 0 var(--gap-glyph);`:C`padding: var(--inset-chip);`}
  background: currentColor;
`,dv=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3em;
  font-weight: 800;
  line-height: var(--line-height-flush);
  color: var(--color-surface-panel);
`,uv=w.span`
  ${({$name:e})=>e?C`padding: 0 var(--gap-glyph) 0 var(--gap-glyph-tray);`:C`padding: var(--inset-chip);`}
`,El=p.createContext(void 0);function uw({marks:e,children:t}){return s.jsx(El.Provider,{value:e,children:t})}function hv(){return p.useContext(El)}const Al=.89,Hr=.45;function Rl({kind:e,x:t,y:n,scale:o=1,ghost:r=!1}){const a=ue[e],i=a.canvasRadius*o,l={fill:a.color,opacity:r?Hr:void 0,"data-reckoning-mark":e,"aria-hidden":!0};if(e==="held"){const d=i*Al;return s.jsx("rect",{x:t-d,y:n-d,width:2*d,height:2*d,...l})}const c=`${t},${n-i} ${t+i},${n+i*.8} ${t-i},${n+i*.8}`;return s.jsx("polygon",{points:c,...l})}function Tl(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function es(e,t,n,o,r,{ghost:a=!1,scale:i=1}={}){const l=ue[n],c=l.canvasRadius*i;if(t.save(),t.globalAlpha=a?Hr:1,t.fillStyle=Tl(e,l.cssVar,l.fallback),t.beginPath(),n==="held"){const d=c*Al;t.rect(o-d,r-d,2*d,2*d)}else t.moveTo(o,r-c),t.lineTo(o+c,r+c*.8),t.lineTo(o-c,r+c*.8),t.closePath();t.fill(),t.restore()}function hw(e,t,{held:n,modelled:o},r={}){n!==void 0&&o!==void 0&&(t.save(),t.globalAlpha=Hr,t.strokeStyle=Tl(e,ue.modelled.cssVar,ue.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(o.x,o.y),t.stroke(),t.restore()),n!==void 0&&es(e,t,"held",n.x,n.y,{...r,ghost:o!==void 0}),o!==void 0&&es(e,t,"modelled",o.x,o.y,r)}const ro=14,Ge=4,Xe=6,fv=6,ts=12,Fe=6,mn=8,Ln=4.5,or=4,pv=12,gv=190,mv=80;function fn(e,t){return t<1?"":e.length<=t?e:`${e.slice(0,Math.max(1,t-1))}…`}function vv(e,t,n,o){const r=o??e,a=r.x1-r.x0,i=e.y1-e.y0,l=a>=gv&&i>=mv,c=l||o!==void 0,d=l||o?n:n.filter(A=>!A.detail),u=a-Fe*2-Ge*2-mn-or,f=o!==void 0,g=Math.floor(u/Xe),m=A=>fn(A.value??Xo,g-(A.currency?A.currency.length+2:0)),v=A=>{const F=A.value??Xo;if(f)return fn(A.label,g);if(l)return`${A.label} ${F}`;const y=Math.floor((u-F.length*Xe)/Xe)-1-(A.modelled?2:0),D=fn(A.label,Math.min(y,pv));if(D!=="")return`${D} ${F}`;const G=Math.floor(u/Xe)-(A.modelled?2:0);return fn(F,G)},b=A=>(l||f)&&A.currency?A.currency:"",x=A=>b(A)?fv+b(A).length*Xe+(A.modelled?ts:0):A.modelled?ts:0,j=l?0:mn+or,$=Math.floor((a-Fe*2-Ge*2)/Xe),M=Math.max(...d.map(A=>f?j+Math.max(v(A).length*Xe,m(A).length*Xe+x(A)):j+v(A).length*Xe+x(A)),c?Math.min(t.length,$)*Xe:0),E=c?1:0,R=(d.length*(f?2:1)+E)*ro+Ge*2;return{full:l,named:c,headingChars:$,stacked:f,rows:d,text:v,valueText:m,currencyText:b,cardW:f?a:Math.min(M+Ge*2,a-Fe*2),cardH:R,headRows:E,fits:R<=i-Fe*2}}function xv(e,t,n,o,r){const a=(i,l)=>i>=t&&i<=t+o&&l>=n&&l<=n+r;for(let i=1;i<e.cx.length;i++){const[l,c,d,u]=[e.cx[i-1],e.cy[i-1],e.cx[i],e.cy[i]];if(![l,c,d,u].every(Number.isFinite))continue;const f=Math.max(1,Math.ceil(Math.hypot(d-l,u-c)/ro));for(let g=0;g<=f;g++)if(a(l+(d-l)*g/f,c+(u-c)*g/f))return!0}return!1}function Wr({x:e,plot:t,heading:n,rows:o,column:r,avoid:a=[],traces:i=[]}){const l=vv(t,n,o,r),{rows:c,cardW:d,cardH:u,fits:f}=l,g=t.y0+Fe,m=c.flatMap(y=>y.y===void 0||y.y===null?[]:[y.y]),v=(y,D)=>m.every(G=>e+Ln<y||e-Ln>y+d||G+Ln<D||G-Ln>D+u),b=t.x1-e-Fe,x=b>=d||b>=e-t.x0,j=y=>Math.max(t.x0+Fe,Math.min(t.x1-Fe-d,y)),$=x?[e+Fe,e-Fe-d]:[e-Fe-d,e+Fe],M=[g,t.y1-Fe-u].flatMap(y=>$.map(D=>({cardX:j(D),cardY:y}))),E=(y,D)=>i.every(G=>!xv(G,y,D,d,u)),R=(y,D)=>a.every(G=>y+d<G.x0||y>G.x1||D+u<G.y0||D>G.y1),A=M.find(y=>v(y.cardX,y.cardY)&&E(y.cardX,y.cardY)&&R(y.cardX,y.cardY))??M.find(y=>v(y.cardX,y.cardY)&&R(y.cardX,y.cardY))??M.find(y=>v(y.cardX,y.cardY)&&E(y.cardX,y.cardY))??M.find(y=>v(y.cardX,y.cardY)),F=f?r?{cardX:r.x0,cardY:r.y0+Fe}:A:void 0;return{layout:l,place:F}}function fw(e){return Wr(e).place!==void 0}function bv(e){const{layout:t,place:n}=Wr(e);if(n!==void 0)return{x0:n.cardX,y0:n.cardY,x1:n.cardX+t.cardW,y1:n.cardY+t.cardH}}function yv({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:i}){const{layout:l,place:c}=Wr({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:i}),{full:d,named:u,headingChars:f,stacked:g,rows:m,text:v,valueText:b,currencyText:x,cardW:j,cardH:$,headRows:M}=l,E=c!==void 0,R=c?.cardX??0,A=c?.cardY??0,F=y=>y+Ge+(d?0:mn+or);return s.jsxs("g",{pointerEvents:"none","data-plot-crosshair":"",children:[s.jsx("line",{x1:e,y1:t.y0,x2:e,y2:t.y1,stroke:"var(--color-text-primary)",strokeWidth:1,opacity:.7}),m.map(y=>y.y===void 0||y.y===null?null:s.jsx("circle",{cx:e,cy:y.y,r:3.5,fill:y.color,stroke:"var(--color-text-primary)",strokeWidth:1},y.id)),E&&s.jsxs("g",{"data-plot-crosshair-card":"",children:[s.jsx("rect",{x:R,y:A,width:j,height:$,rx:3,fill:"var(--color-surface-panel)",stroke:"var(--color-border-strong)"}),u&&s.jsx("text",{x:R+Ge,y:A+Ge+10,fill:"var(--color-text-muted)",fontSize:10,children:fn(n,f)}),m.map((y,D)=>{const G=g?2:1,O=A+Ge+(D*G+M)*ro+10,I=O+(g?ro:0);return s.jsxs("g",{"data-plot-crosshair-row":y.id,children:[!d&&s.jsx("rect",{x:R+Ge,y:O-8,width:mn,height:mn,fill:y.color,"data-plot-crosshair-swatch":""}),s.jsx("text",{x:F(R),y:O,fill:y.value===null||g?"var(--color-text-faint)":y.color,fontSize:10,style:{whiteSpace:"pre"},children:v(y)}),g&&s.jsx("text",{x:F(R),y:I,fill:y.value===null?"var(--color-text-faint)":y.color,fontSize:10,style:{whiteSpace:"pre"},children:b(y)}),y.modelled&&s.jsx(Rl,{kind:"modelled",x:R+j-Ge-x(y).length*Xe-(x(y)?8:4),y:I-3}),x(y)&&s.jsx("text",{x:R+j-Ge,y:I,textAnchor:"end",fill:"var(--color-text-faint)",fontSize:10,children:x(y)})]},y.id)})]})]})}const ns=720,wv=110,kv=200,os=56,$v=20,_v=112,jv=260,Sv=.4,Mv=300;function Ev({width:e,height:t,contentWidth:n,legendHeight:o=0,cardHeight:r=0}){const a=Math.max(_v,Math.ceil(n));if((t>e||e<ns)&&t>=kv)return{placement:"below"};if(e<ns||t<wv||a>Math.min(jv,e*Sv)||e-a<Mv)return{placement:"overlay"};const l=t>=os+o+r;return!l&&t<os+$v+r?{placement:"overlay"}:{placement:"beside",columnWidth:a,legendBelow:!l}}const Av={combination:"computed from several readings of the same moment","kepler-propagation":"propagated forward on two-body motion","linear-dead-reckoning":"carried forward at the last observed velocity","live-run":"flown forward from the latest readings with the controls as they are","powered-integration":"integrated forward through the burn","rate-integration":"integrated forward at the last observed rate"};function Rv(e){return Av[e]}const rs=4;function Tv({clusters:e,plotY0:t,plotY1:n}){return s.jsx(s.Fragment,{children:e.map(o=>{const r=Math.min(o.from,o.lines[0]-rs),a=Math.max(o.to,o.lines[o.lines.length-1]+rs);return s.jsx(Se,{text:o.name,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":o.name,"data-chart-mark":"",children:[s.jsx("title",{}),s.jsx("rect",{x:r,y:t,width:a-r,height:n-t,fill:"transparent"}),o.lines.map((i,l)=>s.jsx("line",{x1:i,y1:t,x2:i,y2:n,stroke:"var(--color-text-muted)",strokeWidth:1},l)),s.jsx("text",{x:o.from,y:n-4,fill:"var(--color-text-primary)",stroke:"var(--color-surface-panel)",strokeWidth:3,paintOrder:"stroke",fontSize:10,children:o.label})]})},o.id)})})}const Ot=4,In=3,rr=6;function Cv(e,t){return e.x0<t.x1&&e.x1>t.x0&&e.y0<t.y1&&e.y1>t.y0}function Lv(e,t){const n=(o,r)=>o>=t.x0&&o<=t.x1&&r>=t.y0&&r<=t.y1;if(e.cx.length===1)return Number.isFinite(e.cx[0])&&n(e.cx[0],e.cy[0]);for(let o=1;o<e.cx.length;o++){const[r,a,i,l]=[e.cx[o-1],e.cy[o-1],e.cx[o],e.cy[o]];if(![r,a,i,l].every(Number.isFinite))continue;const c=Math.max(1,Math.ceil(Math.hypot(i-r,l-a)/rr));for(let d=0;d<=c;d++)if(n(r+(i-r)*d/c,a+(l-a)*d/c))return!0}return!1}function Iv({plot:e,card:t,traces:n,obstacles:o}){if(t.width<=0||t.height<=0||t.width>e.x1-e.x0-Ot*2||t.height>e.y1-e.y0-Ot*2)return;const r=e.x0+Ot,a=e.x1-Ot-t.width,i=e.y0+Ot,l=e.y1-Ot-t.height;return[{x:a,y:i},{x:r,y:l},{x:a,y:l},{x:r,y:i}].find(d=>{const u={x0:d.x-In,y0:d.y-In,x1:d.x+t.width+In,y1:d.y+t.height+In};return!n.some(f=>Lv(f,u))&&!o.some(f=>Cv(u,f))})}function Pv(e){const t=[],n=[];let o=!0;for(let r=e.y0;r<=e.y1+rr;r+=rr){const a=Math.min(r,e.y1);t.push(o?e.x0:e.x1,o?e.x1:e.x0),n.push(a,a),o=!o}return{cx:t,cy:n}}const Fv=6,ar=3;function as(e,t){const n=e.map(c=>c.mark.label).join(", "),o=n.length*Fv,r=e[0].px,a=e[e.length-1].px,i=r+ar,l=i+o<=t?i:a-ar-o;return{id:e.map(c=>c.mark.id).join(" "),lines:e.map(c=>c.px),label:n,name:e.map(c=>c.mark.name).join("; "),from:l,to:l+o}}function Ov(e,t,n,o){const r=Math.min(...n),a=Math.max(...n),i=e.filter(c=>c.x>=r&&c.x<=a).map(c=>({mark:c,px:t(c.x)})).sort((c,d)=>c.px-d.px),l=[];for(const c of i){let d=[c],u=as(d,o),f=l[l.length-1];for(;f&&u.from<f.cluster.to+ar;)l.pop(),d=[...f.run,...d],u=as(d,o),f=l[l.length-1];l.push({run:d,cluster:u})}return l.map(c=>c.cluster)}function Nv(e,t){return e?.includes(t)??!1}function ss(e,t){const{reckoned:n,spans:o}=e.data;return n?.some(r=>t>=r.from&&t<=r.to)?"modelled":o?.some(r=>t>=r.from&&t<=r.to&&r.status==="recorded")?"recorded":"measured"}function Dv(e){const{x:t,y:n,y2:o}=e.data;let r=!0;for(let i=0;i<t.length;i++)if(!Number.isFinite(t[i])||i>0&&t[i]<t[i-1]){r=!1;break}if(r)return e;const a=t.map((i,l)=>l).filter(i=>Number.isFinite(t[i])).sort((i,l)=>t[i]-t[l]||i-l);return{...e,data:{x:a.map(i=>t[i]),y:a.map(i=>n[i]),...o?{y2:a.map(i=>o[i])}:{}}}}function zv(e,t,n){const o=e.data.x,r=e.data.y,a=Math.min(o.length,r.length);if(a===0||t<o[0]||t>o[a-1])return null;let i=0,l=a-1;for(;i<l;){const v=i+l>>1;o[v]<t?i=v+1:l=v}const c=i,d=Math.max(0,c-1);if(o[c]!==t&&c>0&&Nv(e.data.breaks,c))return null;const u=t-o[d]<=o[c]-t?d:c;if(n!==void 0&&Math.abs(o[u]-t)>n)return null;const f=o[c]-o[d];if(e.readBetween&&f>0&&o[c]!==t){const v=r[d]+(r[c]-r[d])*(t-o[d])/f;return Number.isFinite(v)?{index:u,x:t,y:v,currency:ss(e,u)}:null}const g=r[u];if(!Number.isFinite(g))return null;const m=e.data.y2?.[u];return{index:u,x:o[u],y:g,...m!==void 0&&Number.isFinite(m)?{y2:m}:{},currency:ss(e,u)}}function Bv(e){const t=new Set;for(const n of e)if(!((n.type??"line")==="band"&&!n.data.y2))for(const o of n.data.x)Number.isFinite(o)&&t.add(o);return[...t].sort((n,o)=>n-o)}function is(e,t,n){if(e.length===0)return null;if(t===null)return e[e.length-1];let o=0,r=e.length-1;for(;o<r;){const i=o+r>>1;e[i]<t?o=i+1:r=i}let a=o+n;return e[o]!==t&&n>0&&(a-=1),e[Math.max(0,Math.min(e.length-1,a))]}function Hv({x:e,y:t,size:n,color:o,text:r}){const a=n/2,i=`M 0 ${-a} L ${a} ${a*.8} L ${-a} ${a*.8} Z`,l=`M -0.9 ${-a*.42} H 0.9 V ${a*.2} H -0.9 Z`,c=`M -0.9 ${a*.4} H 0.9 V ${a*.64} H -0.9 Z`;return s.jsx(Se,{text:r,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":r,"data-limit-crossing":"",transform:`translate(${e} ${t})`,children:[s.jsx("title",{}),s.jsx("circle",{r:12,fill:"transparent"}),s.jsx("path",{d:`${i} ${l} ${c}`,fillRule:"evenodd",fill:"var(--color-warn-mark)"}),s.jsx("path",{d:i,fill:"none",stroke:o,strokeWidth:1.5,strokeLinejoin:"round"})]})})}function Cl(e,t,n){return n==="above"?e>=t:e<=t}function Wv({y:e,cx:t,cy:n,limit:o,limitY:r,bad:a,breaks:i=[],step:l=!1,minGapPx:c}){const d=(x,j,$)=>{if(!j)return{index:x,x:t[x],y:n[x],entered:!1};if($===null)return{index:x,x:t[x],y:r,entered:!0};const M=n[x]-n[$],E=M===0?1:(r-n[$])/M;return{index:x,x:t[$]+(t[x]-t[$])*E,y:r,entered:!0}},u=new Set(i),f=[];let g=null,m=!1,v=!1,b=Number.NEGATIVE_INFINITY;for(let x=0;x<e.length;x++){if(!Number.isFinite(e[x])){g=null;continue}const j=Cl(e[x],o,a);if(j&&!v){const $=d(x,m,l||u.has(x)?null:g),M=f[f.length-1];M!==void 0&&$.x-b<c?M.spells++:f.push({...$,spells:1}),b=$.x}v=j,m=!0,g=x}return f}const Uv=1;function Xv(e,t,n,o,r){const a=n.to;if(a<1||a>=e.length)return!1;const i=o(e[a-1]),l=o(e[a]),c=r(t[a-1]),d=r(t[a]);return l>i?n.t.some((u,f)=>{const g=o(u),m=c+(d-c)*(g-i)/(l-i);return Math.abs(r(n.v[f])-m)>Uv}):!1}function Fo(e,t,n,o){const r=t-e;if(r===0){const a=(n+o)/2;return()=>a}return a=>n+(a-e)/r*(o-n)}function sr(e,t,n=5){if(e===t)return Array.from({length:n},()=>e);const r=(t-e)/(n-1),a=10**Math.floor(Math.log10(r)),l=([1,2,2.5,5,10].find(g=>g*a>=r)??10)*a,c=Math.ceil(e/l)*l,d=[];for(let g=0;d.length<n;g++){const m=c+g*l;if(m>t+l*.01)break;d.push(m)}if(d.length>=2)return d;const u=Math.floor(e/l)*l,f=Math.ceil(t/l)*l;return f>u?[u,f]:[u,u+l]}function Ll(e,t){const n=Math.floor(e/1e3);if(t>=36e5){const a=Math.floor(n/3600),i=Math.floor(n%3600/60),l=n%60;return`${a}:${String(i).padStart(2,"0")}:${String(l).padStart(2,"0")}`}const o=Math.floor(n/60),r=n%60;return`${o}:${String(r).padStart(2,"0")}`}function ls(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let i=!1;for(let l=0;l<e.length;l++){if(!bo(e[l],t[l])){i=!1;continue}const c=n(e[l]).toFixed(2),d=o(t[l]).toFixed(2),u=!i||r.includes(l);a.push(`${u?"M":"L"}${c},${d}`),i=!0,u&&Il(e,t,l,r)&&a.push(`L${c},${d}`)}return a.join(" ")}function bo(e,t){return Number.isFinite(e)&&Number.isFinite(t)}function Il(e,t,n,o){return n+1>=e.length||o.includes(n+1)||!bo(e[n+1],t[n+1])}function Gv(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let i=null;for(let l=0;l<e.length;l++){if(!bo(e[l],t[l])){i=null;continue}const c=n(e[l]).toFixed(2),d=o(t[l]).toFixed(2);if(i===null||r.includes(l)){a.push(`M${c},${d}`),Il(e,t,l,r)&&a.push(`L${c},${d}`),i=d;continue}a.push(`H${c}`),d!==i&&a.push(`V${d}`),i=d}return a.join(" ")}function Yv(e,t,n,o,r,a=[],i=[],l=[]){if(e.length===0)return[];if(i.length===0&&l.length===0)return[{d:r(e,t,n,o,a)}];function c(b,x){const j=new Array(e.length);for(const $ of b){const M=Math.min(e.length-1,$.to);for(let E=Math.max(0,$.from);E<=M;E++)j[E]=x($)}return j}const d=c(i,b=>b.status),u=c(l,b=>b.basis),f=new Set(a),g=[];let m=0;const v=(b,x)=>{const j=b>0&&!f.has(b)?b-1:b,$=R=>R.slice(j,x+1),M=[];for(const R of a)R>j&&R<=x&&M.push(R-j);const E=r($(e),$(t),n,o,M);E!==""&&g.push({status:d[b],basis:u[b],d:E})};for(let b=1;b<=e.length;b++)(b===e.length||d[b]!==d[m]||u[b]!==u[m])&&(v(m,b-1),m=b);return g}function $n(e,t,n,o,r,a=[]){if(e.length===0)return"";const i=Math.min(e.length,t.length,n.length),l=[[]];for(let d=0;d<i;d++)a.includes(d)&&l[l.length-1].length>0&&l.push([]),bo(e[d],t[d])&&Number.isFinite(n[d])&&l[l.length-1].push(d);const c=[];for(const d of l)if(d.length!==0){d.forEach((u,f)=>{const g=o(e[u]).toFixed(2),m=r(n[u]).toFixed(2);c.push(`${f===0?"M":"L"}${g},${m}`)});for(let u=d.length-1;u>=0;u--){const f=d[u],g=o(e[f]).toFixed(2),m=r(t[f]).toFixed(2);c.push(`L${g},${m}`)}c.push("Z")}return c.join(" ")}function qv(e,t,n,o){const r=[];for(const a of t){const{bandLo:i,bandHi:l,bandKind:c}=a;if(!i||!l||c===void 0)continue;const d=[];for(let f=a.from;f<=a.to&&f<e.length;f++)d.push(e[f]);const u=$n(d,i,l,n,o);u!==""&&r.push({d:u,kind:c})}return r}function Vv(e,t,n){const o=[];for(const r of e){const{bandLo:a,bandHi:i,bandKind:l}=r;if(!a||!i||l===void 0)continue;const c=$n([...r.t],[...a],[...i],t,n);c!==""&&o.push({d:c,kind:l})}return o}function Kv(e,t,n,o){const r=[],a=t.filter(({to:l,swing:c})=>c&&l>=1&&l<e.length).sort((l,c)=>l.to-c.to);for(const{to:l,swing:c}of a){if(!c)continue;let d=r.at(-1);(!d||d.to!==l-1)&&(d={x:[],lo:[],hi:[],to:l},r.push(d)),d.x.push(e[l-1],e[l]),d.lo.push(c.lo,c.lo),d.hi.push(c.hi,c.hi),d.to=l}const i=[];for(const l of r){const c=$n(l.x,l.lo,l.hi,n,o);c!==""&&i.push({d:c,kind:"bound"})}return i}function cs(e,t,n,o){if(e===t){const d=(n+o)/2;return()=>d}const r=e>0?e:1e-9,a=t>r?t:r*10,i=Math.log10(r),c=Math.log10(a)-i;if(c===0){const d=(n+o)/2;return()=>d}return d=>{const u=d>0?d:r;return n+(Math.log10(u)-i)/c*(o-n)}}function Zv(e,t,n=5){if(!(e>0)||!(t>0)||t<=e)return sr(e,t,n);const o=Math.log10(e),r=Math.log10(t);if(r-o<1)return sr(e,t,n);const i=Math.ceil(o),l=Math.floor(r),c=Math.max(1,Math.ceil((l-i+1)/n)),d=[];for(let u=i;u<=l;u+=c)d.push(10**u);return d.length>0?d:[e,t]}const Oo=.86,ds=[[0,-1.15],[1.05,.8],[-1.05,.8]],us=.3,Ne={cssVar:"--color-accent-fg",color:"var(--color-accent-fg)",fallback:"rgb(0 255 136)",lost:{cssVar:"--color-nogo-mark",color:"var(--color-nogo-mark)",fallback:"rgb(255 77 77)"},squareHalf:Oo,triangle:ds,outlineWidth:us,keylineWidth:.2,reach:Math.max(Math.hypot(Oo,Oo),...ds.map(([e,t])=>Math.hypot(e,t)))+us/2},Qv={"aria-hidden":!0};function Pl(e,t,n,o){const r=Ne.squareHalf;return(e==="modelled"?Ne.triangle:[[-r,-r],[r,-r],[r,r],[-r,r]]).map(([i,l])=>[t+i*o,n+l*o])}const Fl=[{ring:"light",color:"rgb(250 250 250)",widths:2},{ring:"dark",color:"rgb(5 5 5)",widths:1}];function Ol(e,t,n){const o=e==="current"?0:Ne.outlineWidth;return t*(o+2*n*Ne.keylineWidth)}function Jv({x:e,y:t,r:n,state:o="current",keyline:r=!1}){const a=o==="current"?"":Pl(o,0,0,n).map(([i,l])=>`${i},${l}`).join(" ");return s.jsxs("g",{"data-vessel-mark":o,transform:`translate(${e} ${t})`,...Qv,children:[r&&Fl.map(({ring:i,color:l,widths:c})=>{const d={"data-vessel-keyline":i,fill:"none",stroke:l,strokeWidth:Ol(o,n,c),strokeLinejoin:"round"};return o==="current"?s.jsx("circle",{r:n,...d},i):s.jsx("polygon",{points:a,...d},i)}),o==="current"?s.jsx("circle",{r:n,fill:Ne.color}):s.jsx("polygon",{points:a,fill:o==="lost"?"none":ue[o].color,stroke:o==="lost"?Ne.lost.color:Ne.color,strokeWidth:n*Ne.outlineWidth,strokeLinejoin:"round"})]})}function Bn(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Nl(e,t,n,o,r){if(e.beginPath(),t==="current"){e.arc(n,o,r,0,Math.PI*2);return}Pl(t,n,o,r).forEach(([a,i],l)=>{l===0?e.moveTo(a,i):e.lineTo(a,i)}),e.closePath()}function ex(e,t,n,o,r){e.save(),e.lineJoin="round";for(const{color:a,widths:i}of Fl)Nl(e,t,n,o,r),e.strokeStyle=a,e.lineWidth=Ol(t,r,i),e.stroke();e.restore()}function tx(e,t,n,o,r,a=4,{keyline:i=!1}={}){i&&ex(t,n,o,r,a);const l=Bn(e,Ne.cssVar,Ne.fallback);if(t.save(),Nl(t,n,o,r,a),n==="current")t.fillStyle=l,t.fill();else{if(n!=="lost"){const c=ue[n];t.fillStyle=Bn(e,c.cssVar,c.fallback),t.fill()}t.strokeStyle=n==="lost"?Bn(e,Ne.lost.cssVar,Ne.lost.fallback):l,t.lineWidth=a*Ne.outlineWidth,t.lineJoin="round",t.stroke()}t.restore()}function pw(e,t,n,o=4,r={}){const{held:a,modelled:i}=n;a!==void 0&&i!==void 0&&(t.save(),t.globalAlpha=.45,t.strokeStyle=Bn(e,ue.modelled.cssVar,ue.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(a.x,a.y),t.lineTo(i.x,i.y),t.stroke(),t.restore());for(const l of["lost","held","current","modelled"]){const c=n[l];c!==void 0&&tx(e,t,l,c.x,c.y,o,r)}}const Gt=56;function Dl(e,t,n,o){const r=Math.max(0,Math.min(t-1,Math.floor(n))),a=Math.max(0,Math.min(t-1,Math.floor(o))),i=Math.min(t-1,r+1),l=Math.min(t-1,a+1),c=Math.max(0,Math.min(1,n-r)),d=Math.max(0,Math.min(1,o-a)),u=e[a*t+r]+(e[a*t+i]-e[a*t+r])*c,f=e[l*t+r]+(e[l*t+i]-e[l*t+r])*c;return u+(f-u)*d}const hs=400,nx=16,ox=8,fs=.06,rx=3.3,ax=.6,sx=60,ix=40,ps=[6,12],gs=[48,96],Pn=2;function No(e,t,n){const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function ms(e,t){const n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function vs(e,t){const n=t/e,o=e<=t?.07:.09,r=rx**Math.exp(-((e-t)**2)/(2*o**2*t**2));return n**5*Math.exp(-1.25*n**4)*r}function zl(e,t,n){if(!(e>0)||!(t>0)||!(n>0)||!Number.isFinite(e+t+n))return[];const o=Math.sqrt(n*2*Math.PI/hs),r=vs(o,o),a=[];for(let i=-Pn;i<=nx*Pn;i++){const l=hs/2**(i/Pn),c=l/e,d=No(ps[0],ps[1],c)*(1-No(gs[0],gs[1],c))*(1-No(t,2*t,l));if(d<=.001)continue;const u=2*Math.PI/l,f=Math.sqrt(n*u),g=Math.sqrt(Math.min(1,vs(f,o)/r)),m=(f>=o?fs:fs*g)/Math.sqrt(Pn),v=(sx+(ms(i,1)-.5)*2*ix)*Math.PI/180;a.push({kx:u*Math.sin(v),ky:u*Math.cos(v),k:u,amplitude:m/u,omega:f,phase:ms(i,2)*2*Math.PI,weight:d})}return a.slice(0,ox)}function lx(e,t,n,o){let r=0;for(const a of e)r+=a.weight*a.amplitude*Math.cos(a.kx*t+a.ky*n-a.omega*o+a.phase);return r}const Hn=Bl(-.25,.3,.92),cx=2.6,dx=Bl(Hn[0],Hn[1],Hn[2]+1),ux=.8,hx=3,fx=.95,px=.35,gx=235,mx=.5,vx=.35;function Bl(e,t,n){const o=Math.hypot(e,t,n);return[e/o,t/o,n/o]}function xx(e,t,n,o){const{east0:r,north0:a,dx:i,dy:l,seconds:c,colour:d,waves:u,isSea:f}=o,[g,m,v]=Hn,[b,x,j]=dx,$=u.length,M=new Float64Array($*t),E=new Float64Array($*t),R=new Float64Array($*n),A=new Float64Array($*n);for(let I=0;I<$;I++){const L=u[I];for(let Y=0;Y<t;Y++){const te=L.kx*(r+(Y+.5)*i);M[I*t+Y]=Math.cos(te),E[I*t+Y]=Math.sin(te)}for(let Y=0;Y<n;Y++){const te=L.ky*(a-(Y+.5)*l)-L.omega*c+L.phase;R[I*n+Y]=Math.cos(te),A[I*n+Y]=Math.sin(te)}}const F=new Float64Array($),y=new Float64Array($),D=u.map(I=>I.kx*I.weight*I.amplitude),G=u.map(I=>I.ky*I.weight*I.amplitude),O=u.map(I=>ax*I.k*I.weight*I.amplitude);for(let I=0;I<n;I++)for(let L=0;L<t;L++){const Y=(I*t+L)*4;if(f&&!f(L,I)){e[Y+3]=0;continue}let te=0,fe=0,Z=1;for(let _=0;_<$;_++){const U=M[_*t+L],ee=E[_*t+L],ge=R[_*n+I],ae=A[_*n+I];F[_]=U*ge-ee*ae,y[_]=ee*ge+U*ae}for(let _=0;_<$;_++){const U=$>1?1+ux*F[(_+hx)%$]:1;te-=D[_]*F[_]*U,fe-=G[_]*F[_]*U,Z-=O[_]*y[_]*U}const pe=1/Math.sqrt(te*te+fe*fe+Z*Z),re=(te*g+fe*m+Z*v)*pe-v,we=1+cx*re;let q=0;const le=(te*b+fe*x+Z*j)*pe;if(le>fx){let _=le;for(let U=0;U<7;U++)_*=_;q=255*px*_}const _e=Math.max(0,we-1)*vx,be=Math.min(1,we)*mx;e[Y]=d.r*be+(255-d.r*be)*_e+q,e[Y+1]=d.g*be+(255-d.g*be)*_e+q,e[Y+2]=d.b*be+(255-d.b*be)*_e+q,e[Y+3]=gx}}function xs(e){const t=n=>{const o=n/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4};return .2126*t(e.r)+.7152*t(e.g)+.0722*t(e.b)}function bx(e,t){const n=xs(t),o=Math.max(e.r,e.g,e.b,1),r=c=>({r:Math.min(255,e.r*c),g:Math.min(255,e.g*c),b:Math.min(255,e.b*c)});let a=0,i=255/o;for(let c=0;c<32;c++){const d=(a+i)/2;xs(r(d))<n?a=d:i=d}const l=r((a+i)/2);return{r:Math.round(l.r),g:Math.round(l.g),b:Math.round(l.b)}}const yx=192,wx=30,kx="--color-info-mark",$x=.42;function _x(e,t){const n=e.view==="plan",o=t.scaleX,r=t.scaleYPrimary,a=1/(o(1)-o(0)),i=1/(r(1)-r(0)),l=j=>(j-o(0))*a,c=j=>(j-r(0))*i,d=Math.min(o(e.bounds.x0),o(e.bounds.x1)),u=Math.max(o(e.bounds.x0),o(e.bounds.x1)),f=Math.min(r(e.bounds.y0),r(e.bounds.y1)),g=Math.max(r(e.bounds.y0),r(e.bounds.y1)),m=n?d:Math.max(t.plotX0,d),v=n?u:Math.min(t.plotX1,u),b=n?f:Math.max(t.plotY0,f),x=n?g:Math.min(t.plotY1,g);return n&&(u<t.plotX0||d>t.plotX1||g<t.plotY0||f>t.plotY1)||!(v-m>=1&&x-b>=1)||!Number.isFinite(a+i)?null:{left:m,top:b,width:v-m,height:x-b,x0:l(m),x1:l(v),y0:c(x),y1:c(b)}}function bs(e,t){if(!t)return null;e.fillStyle=t;const n=/^#([0-9a-f]{6})$/i.exec(String(e.fillStyle));if(!n)return null;const o=Number.parseInt(n[1],16);return{r:o>>16&255,g:o>>8&255,b:o&255}}function jx(e,t,n){const o=bs(t,getComputedStyle(e).getPropertyValue(kx).trim());if(!o)return null;const r=n?bs(t,n):null;return r?bx(r,o):o}function Sx(e,t,n,o,r,a){const i=Gt,l=(n.x1-n.x0)/i,c=(n.y1-n.y0)/i,d=t.sea,u=o.scaleYPrimary(t.bounds.y0)<o.scaleYPrimary(t.bounds.y1),f=d&&d.size>1&&d.heights.length>=d.size*d.size?(m,v)=>{const b=u?v:i-1-v;return Dl(d.heights,d.size,m/(i-1)*(d.size-1),b/(i-1)*(d.size-1))<0}:void 0,g=e.createImageData(i,i);xx(g.data,i,i,{east0:t.origin.east+n.x0,north0:t.origin.north+n.y1,dx:l,dy:c,seconds:r,colour:a,waves:zl(Math.max(l,c),n.x1-n.x0,t.gravity),isSea:f}),e.putImageData(g,0,0)}function Mx(e,t,n,o,r){const{width:a,height:i}=e.canvas,l=Ex(t,n,a),c=l.length>1?(l[l.length-1]-l[0])/(l.length-1):n.x1-n.x0,d=zl(c,n.x1-n.x0,t.gravity),u=(t.bearingDeg??90)*Math.PI/180,f=v=>(v-n.x0)/(n.x1-n.x0)*a,g=v=>(n.y1-v)/(n.y1-n.y0)*i;e.clearRect(0,0,a,i),e.beginPath(),l.forEach((v,b)=>{const x=lx(d,t.origin.east+v*Math.sin(u),t.origin.north+v*Math.cos(u),o);b===0?e.moveTo(f(v),g(x)):e.lineTo(f(v),g(x))});const m=`${r.r}, ${r.g}, ${r.b}`;e.strokeStyle=`rgba(${m}, 0.9)`,e.lineWidth=1,e.stroke(),e.lineTo(f(l[l.length-1]),i),e.lineTo(f(l[0]),i),e.closePath(),e.fillStyle=`rgba(${m}, ${$x})`,e.fill()}function Ex(e,t,n){const o=(e.samples??[]).filter(r=>r>t.x0&&r<t.x1);return e.samples&&e.samples.length>1?[t.x0,...o,t.x1]:Array.from({length:n+1},(r,a)=>t.x0+a/n*(t.x1-t.x0))}function Ax({layer:e,frame:t}){const n=_x(e,t),o=p.useRef(null),r=p.useRef(null);r.current=n?{layer:e,at:n,frame:t}:null;const a=n?e.view==="plan"?Gt:Math.max(1,Math.min(yx,Math.round(n.width))):0,i=n?e.view==="plan"?Gt:Math.max(1,Math.round(n.height*a/n.width)):0,l=e.tint;return p.useEffect(()=>{const c=o.current,d=c?.getContext("2d")??null;if(!c||!d||a===0||i===0)return;const u=jx(c,d,l);if(!u)return;const f=()=>{const $=r.current;if(!$)return;const M=Date.now()/1e3;$.layer.view==="plan"?Sx(d,$.layer,$.at,$.frame,M,u):Mx(d,$.layer,$.at,M,u)};if(f(),typeof window.matchMedia!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof requestAnimationFrame!="function")return;let m=!0;const v=typeof IntersectionObserver=="function"?new IntersectionObserver($=>{m=$.some(M=>M.isIntersecting)}):null;v?.observe(c);let b=Number.NEGATIVE_INFINITY,x=0;const j=$=>{x=requestAnimationFrame(j),!(!m||document.hidden||$-b<1e3/wx)&&(b=$,f())};return x=requestAnimationFrame(j),()=>{cancelAnimationFrame(x),v?.disconnect()}},[a,i,l]),n?s.jsx("g",{"aria-hidden":"true","data-plot-layer":e.id,"data-plot-layer-kind":"water",children:s.jsx("foreignObject",{x:n.left,y:n.top,width:n.width,height:n.height,children:s.jsx("canvas",{ref:o,width:a,height:i,style:{display:"block",width:"100%",height:"100%",imageRendering:e.view==="plan"?"pixelated":"auto"}})})}):null}const Rx={faint:.45,normal:.85,bright:1},Tx=1.5,Cx=5,Lx=.9,ln=7,Wt=6,ir=10,Yt=9,lt=12,Hl=6.2,Wn=4,Ix=9,lr=13,Px=.1,Ut={paintOrder:"stroke",strokeWidth:3,strokeLinejoin:"round"},Do=5,Fx=.5,Ox=.5;function wt(e){return he[e.tone??"neutral"]}function _n(e){return Oe[e.tone??"neutral"]}function Je(e){return Rx[e.emphasis??"normal"]}function ut(e,t){return t.axis==="secondary"?e.scaleYSecondary:e.scaleYPrimary}function Nx(e){const t=e.axis==="secondary"?"secondary":"primary";switch(e.kind){case"series":return{xs:e.points.map(n=>n.x),ys:e.points.map(n=>n.y),axis:t};case"region":return{xs:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.x),ys:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.y),axis:t};case"rule":return e.along==="y"?{xs:[],ys:[e.value],axis:t}:{xs:[e.value],ys:[],axis:t};case"marker":case"annotation":return{xs:[e.at.x],ys:[e.at.y],axis:t};default:return{xs:[],ys:[],axis:t}}}const yo=5.8,cn=11,zo=4;function Dx(e,t){const n=t.text.length*yo,{frame:o}=t,r=t.anchorX+t.gap,a=r+n<=o.plotX1-4?"start":"end",i=a==="start"?r:t.anchorX-t.gap,l=a==="start"?i:i-n,c=l+n,d=x=>e.some(j=>l<j.x1&&c>j.x0&&x-cn<j.y1&&x+2>j.y0),u=x=>Math.min(Math.max(x,o.plotY0+cn),o.plotY1-cn),f=u(t.anchorY+3),g=x=>u(f+x*cn),m=Array.from({length:zo+1},(x,j)=>g(j)),v=Array.from({length:zo},(x,j)=>g(-j-1)),b=[...m,...v].find(x=>!d(x))??g(-zo);return e.push({x0:l,x1:c,y0:b-cn,y1:b+2}),{x:i,y:b,anchor:a}}function zx(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function Bx(e){if(e.length===0)return"";const t=[`M${e[0].x.toFixed(2)},${e[0].y.toFixed(2)}`];for(let n=1;n<e.length;n++)t.push(`H${e[n].x.toFixed(2)}`,`V${e[n].y.toFixed(2)}`);return t.join(" ")}function Wl(e,t,n){if(e.length===0)return[];const o=e[0],r=e[e.length-1],a=[...e];if(t==="right"||t==="left"){const i=t==="right"?n.plotX1:n.plotX0;a.push({x:i,y:r.y},{x:i,y:o.y})}else{const i=t==="above"?n.plotY0:n.plotY1;a.push({x:r.x,y:i},{x:o.x,y:i})}return a}function Hx(e,t){const n=[];for(const o of e){if(o.kind==="relief"||o.kind==="water"){const i=ut(t,o),{x0:l,y0:c,x1:d,y1:u}=o.bounds;n.push([{x:t.scaleX(l),y:i(c)},{x:t.scaleX(d),y:i(c)},{x:t.scaleX(d),y:i(u)},{x:t.scaleX(l),y:i(u)}]);continue}if(o.kind!=="region"||o.hatched)continue;const r=ut(t,o),a=o.boundary.map(i=>({x:t.scaleX(i.x),y:r(i.y)}));if(!(a.length<2))if(o.side==="between"){if(!o.boundaryHigh)continue;n.push([...a,...o.boundaryHigh.map(i=>({x:t.scaleX(i.x),y:r(i.y)})).reverse()])}else n.push(Wl(a,o.side,t))}return(o,r)=>n.some(a=>{let i=!1;for(let l=0,c=a.length-1;l<a.length;c=l++){const d=a[l],u=a[c];d.y>r!=u.y>r&&o<(u.x-d.x)*(r-d.y)/(u.y-d.y)+d.x&&(i=!i)}return i})}function Wx({layer:e,frame:t}){if(e.stops.length===0)return null;const n=ut(t,e),o=e.along==="y"?t.plotY1-t.plotY0:t.plotX1-t.plotX0;if(o<=0)return null;const r=e.along==="y"?t.plotY0:t.plotX0,a=e.along==="y"?n:t.scaleX,i=e.maxOpacity??Ox,l=e.tint??wt(e),c=e.blur!==void 0?Math.ceil(e.blur*3):0,d=`plot-field-${e.id}-${t.uid}`,u=`plot-field-blur-${e.id}-${t.uid}`,f=e.along==="y"?t.plotY1:t.plotX1,g=e.stops.map(m=>({offset:(a(m.at)-r)/o*100,intensity:Math.max(0,Math.min(1,m.intensity))})).sort((m,v)=>m.offset-v.offset);return s.jsxs(s.Fragment,{children:[s.jsxs("defs",{children:[s.jsx("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:t.plotX0,y1:t.plotY0,x2:e.along==="x"?f:t.plotX0,y2:e.along==="y"?f:t.plotY0,children:g.map((m,v)=>s.jsx("stop",{offset:`${m.offset.toFixed(2)}%`,stopColor:l,stopOpacity:i*m.intensity},v))}),e.blur!==void 0&&s.jsx("filter",{id:u,children:s.jsx("feGaussianBlur",{stdDeviation:e.blur})})]}),s.jsx("rect",{"data-plot-layer":e.id,"data-plot-layer-kind":"field",x:t.plotX0-c,y:t.plotY0-c,width:t.plotX1-t.plotX0+2*c,height:t.plotY1-t.plotY0+2*c,fill:`url(#${d})`,filter:e.blur!==void 0?`url(#${u})`:void 0})]})}const Ux=6,Nt=[[0,[26,32,40]],[.35,[36,52,56]],[.6,[58,70,66]],[.8,[90,90,74]],[1,[132,130,116]]];function Xx(e){const t=Math.max(0,Math.min(1,e));for(let n=1;n<Nt.length;n++)if(t<=Nt[n][0]){const[o,r]=Nt[n-1],[a,i]=Nt[n],l=a>o?(t-o)/(a-o):0;return[Math.round(r[0]+(i[0]-r[0])*l),Math.round(r[1]+(i[1]-r[1])*l),Math.round(r[2]+(i[2]-r[2])*l)]}return Nt[Nt.length-1][1]}const Gx=[150,156,160],Yx=[200,80,70];function qx(e,t){if(t===3)return Gx;if(t!==1&&t!==2)return e;const n=.3*e[0]+.59*e[1]+.11*e[2],o=(a,i,l)=>a+(l-a)*i,r=e.map(a=>o(o(a,.5,n),.06,235));return t===1?r:r.map((a,i)=>o(a,.3,Yx[i]))}function Vx(e,t){const n=2*(t-1),o=(e%n+n)%n;return o<t?o:n-o}function Kx(e,t,n,o,r,a,i){const l=e[a*n+i],c=r?Vx(l,o):l,[d,u,f]=qx(Xx(c/(o-1)),t[a*n+i]),g=i>0?e[a*n+i-1]:l,m=a>0?e[(a-1)*n+i]:l,v=g!==l||m!==l?.5:1;return`rgb(${Math.round(d*v)}, ${Math.round(u*v)}, ${Math.round(f*v)})`}function Zx(e,t){const{bounds:n}=e,o=ut(t,e),r=t.scaleX(n.x0),a=t.scaleX(n.x1),i=o(n.y0),l=o(n.y1),c=Math.abs(a-r)/Gt,d=Math.abs(l-i)/Gt;return!(c>0)||!(d>0)?null:{left:Math.min(r,a),top:Math.min(i,l),cellW:c,cellH:d,flipRows:i<l}}function Qx(e,t){const{size:n,values:o}=e;if(!t||n<2||o.length<n*n)return null;const{left:r,top:a,cellW:i,cellH:l,flipRows:c}=t;let d=Number.POSITIVE_INFINITY,u=Number.NEGATIVE_INFINITY;for(let E=0;E<n*n;E++){const R=o[E];if(!Number.isFinite(R))return null;R<d&&(d=R),R>u&&(u=R)}const f=u-d,g=e.bandMetres!=null&&e.bandMetres>0?e.bandMetres:null,m=e.veil,v=Math.max(2,e.bands??Ux),b=Gt,x=new Int16Array(b*b),j=new Uint8Array(b*b),$=m!=null&&m.length>=n*n;for(let E=0;E<b;E++)for(let R=0;R<b;R++){const A=R/(b-1)*(n-1),F=E/(b-1)*(n-1);$&&(j[E*b+R]=m[Math.round(F)*n+Math.round(A)]??0);const y=Dl(o,n,A,F);if(g!=null){x[E*b+R]=Math.floor(y/g);continue}const D=f>0?(y-d)/f:.5;x[E*b+R]=Math.max(0,Math.min(v-1,Math.floor(D*v)))}const M=[];for(let E=0;E<b;E++){const R=c?E:b-1-E;let A=0,F="";for(let y=0;y<=b;y++){const D=y<b?Kx(x,j,b,v,g!=null,E,y):"";if(y===0){F=D;continue}D===F&&y<b||(M.push(s.jsx("rect",{x:r+A*i,y:a+R*l,width:(y-A)*i+.5,height:l+.5,fill:F},`${E}-${A}`)),A=y,F=D)}}return M}function Jx({layer:e,frame:t}){const n=Zx(e,t),{values:o,size:r,veil:a,bandMetres:i,bands:l}=e,{left:c,top:d,cellW:u,cellH:f,flipRows:g}=n??{},m=p.useMemo(()=>Qx(e,n),[o,r,a,i,l,c,d,u,f,g]);return m?s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"relief",shapeRendering:"crispEdges",opacity:Je(e),"aria-hidden":"true",children:m}):null}function eb({layer:e,frame:t}){const n=p.useId(),o=ut(t,e),r=d=>({x:t.scaleX(d.x),y:o(d.y)}),a=e.boundary.map(r);if(a.length<2)return null;const i=e.side==="between"?[...a,...(e.boundaryHigh??[]).map(r).reverse()]:Wl(a,e.side,t);if(e.side==="between"&&!e.boundaryHigh)return null;const l=e.side==="right"?t.plotX1-4:e.side==="left"?t.plotX0+11:a[a.length-1].x,c=(t.plotY0+t.plotY1)/2;return s.jsxs(s.Fragment,{children:[e.hatched&&s.jsx("defs",{children:s.jsx("pattern",{id:n,width:Do,height:Do,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:s.jsx("line",{x1:0,y1:0,x2:0,y2:Do,stroke:wt(e),strokeWidth:1,strokeOpacity:e.opacity??Fx})})}),s.jsx("polygon",{"data-plot-layer":e.id,"data-plot-layer-kind":"region","data-hatched":e.hatched?"":void 0,points:i.map(d=>`${d.x.toFixed(2)},${d.y.toFixed(2)}`).join(" "),fill:e.hatched?`url(#${n})`:wt(e),fillOpacity:e.hatched?void 0:e.opacity??Px}),t.labels&&e.label&&s.jsx("text",{x:l,y:c,transform:`rotate(-90 ${l} ${c})`,textAnchor:"middle",fontSize:Ix,letterSpacing:"0.14em",fill:"var(--color-text-muted)",stroke:"var(--color-surface-raised)",...Ut,children:e.label})]})}function tb({layer:e,frame:t}){const n=ut(t,e),o=e.points.map(a=>({x:t.scaleX(a.x),y:n(a.y)}));if(o.length===0)return null;const r=Tx*(e.weight??1);if(e.style==="scatter"){const a=e.radius===void 0?r:Math.abs(t.scaleX(e.radius)-t.scaleX(0));return s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",fill:wt(e),opacity:Je(e),children:o.map((i,l)=>s.jsx("circle",{cx:i.x,cy:i.y,r:a},l))})}return s.jsx("path",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",d:e.style==="step"?Bx(o):zx(o),fill:"none",stroke:wt(e),strokeOpacity:Je(e),strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:e.dashed?"5 3.5":void 0})}function nb({layer:e,frame:t}){const n=ut(t,e),o=e.dashed??!0,r=wt(e),a=e.along==="y",i=a?n(e.value):t.scaleX(e.value),l=!a&&i+3+(e.label?.length??0)*yo>t.plotX1,c=l?i-3:i+3;return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"rule",x1:a?t.plotX0:i,x2:a?t.plotX1:i,y1:a?i:t.plotY0,y2:a?i:t.plotY1,stroke:r,strokeOpacity:Je(e),strokeWidth:1,strokeDasharray:o?"4 3":void 0}),t.labels&&e.label&&s.jsx("text",{"data-rule-label":"",x:a?t.plotX1-4:c,y:a?i-3:t.plotY0+10,textAnchor:a||l?"end":"start",fill:_n(e),fontSize:Yt,children:e.label})]})}function ob({layer:e,frame:t,placed:n}){const o=ut(t,e),r=t.scaleX(e.at.x),a=o(e.at.y),i=e.across??"x",l=wt(e),c=t.labels&&e.label?Dx(n,{anchorX:r,anchorY:a,gap:ln+3,text:e.label,frame:t}):null;return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"annotation",x1:i==="x"?r-ln:r,x2:i==="x"?r+ln:r,y1:i==="x"?a:a-ln,y2:i==="x"?a:a+ln,stroke:l,strokeOpacity:Je(e),strokeWidth:1.75,strokeLinecap:"round"}),c&&e.label&&s.jsx("text",{x:c.x,y:c.y,textAnchor:c.anchor,fontSize:Yt,letterSpacing:"0.05em",fill:_n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...Ut,children:e.label})]})}function rb({layer:e,frame:t}){const n=ut(t,e),o=t.scaleX(e.at.x),r=n(e.at.y)+(e.offsetPx??0),a=Cx*(e.scale??1),i=wt(e),l=e.shape??"dot",c={"data-plot-layer":e.id,"data-plot-layer-kind":"marker",opacity:Je(e)},d=l==="none"?null:l==="vessel"?s.jsx("g",{...c,children:s.jsx(Jv,{state:e.markState??"current",x:o,y:r,r:a*Lx,keyline:!0})}):l==="dot"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:i,stroke:"var(--color-surface-raised)",strokeWidth:1.5}):l==="ring"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:"none",stroke:i,strokeWidth:1.5}):l==="cross"?s.jsx("path",{...c,d:`M${o-a},${r} L${o+a},${r} M${o},${r-a} L${o},${r+a}`,stroke:i,strokeWidth:1.5,strokeLinecap:"round"}):l==="chevron-up"||l==="chevron-down"?s.jsx("polyline",{...c,points:l==="chevron-up"?`${o-a},${r+a*.5} ${o},${r-a*.5} ${o+a},${r+a*.5}`:`${o-a},${r-a*.5} ${o},${r+a*.5} ${o+a},${r-a*.5}`,fill:"none",stroke:i,strokeWidth:1.25,strokeLinecap:"round",strokeLinejoin:"round"}):null,u=(e.label?.length??0)*yo/2+3,f=l==="none"?Math.min(Math.max(o,t.plotX0+u),t.plotX1-u):o+a+3,g=l==="none"?Math.min(Math.max(r+3,t.plotY0+Yt+3),t.plotY1-4):r+3;return s.jsxs(s.Fragment,{children:[d,t.labels&&e.label&&s.jsx("text",{x:f,y:g,textAnchor:l==="none"?"middle":void 0,fontSize:Yt,fill:_n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...Ut,children:e.label})]})}function ab(e,t){const n=[];for(const o of e.split(" ")){const r=n[n.length-1];r===void 0||r.length+1+o.length>t?n.push(o):n[n.length-1]=`${r} ${o}`}return n}function sb(e,t,n){const o=t.plotX1-t.plotX0-Wt-(n.left?lr:0)-(n.right?lr:0)-Wn;return ab(e,Math.floor(o/Hl))}function Ul(e,t,n,o){const r=e.anchor.startsWith("top"),a=e.anchor.endsWith("right"),i=x=>Wt+(x?lr:0),l=a?t.plotX1-i(o.right):t.plotX0+i(o.left),c=sb(e.text,t,o),d=c.length+(e.caption?1:0),u=r?t.plotY0+Wt+ir+n:t.plotY1-Wt-n-(c.length-1)*lt,f=Math.max(Math.max(...c.map(x=>x.length))*Hl,(e.caption?.length??0)*yo)+2*Wn,g=d*lt+1,m=a?l-f+Wn:l-Wn,v=(r?u:u-(e.caption?lt:0))-ir-1;return{top:r,right:a,x:l,words:c,lines:d,baseY:u,backing:{x:m,y:v,width:f,height:g}}}function ib(e,t,n){const o=new Map,r=new Map,a=[];for(const i of e){if(i.kind!=="caption")continue;const l=o.get(i.anchor)??{row:0,taken:0},{lines:c,backing:d}=Ul(i,t,l.taken,n);r.set(i,l),o.set(i.anchor,{row:l.row+1,taken:l.taken+c*lt+2}),!i.anchor.endsWith("-edge")&&a.push({x0:d.x,x1:d.x+d.width,y0:d.y,y1:d.y+d.height})}return{slots:r,backings:a}}function lb({layer:e,frame:t,row:n,taken:o,edges:r}){if(e.anchor==="left-edge"||e.anchor==="right-edge"){const g=e.anchor==="left-edge"?t.plotX0+Wt+n*lt:t.plotX1-Wt-n*lt,m=t.plotY1-34;return s.jsx("text",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",x:g,y:m,transform:`rotate(-90 ${g} ${m})`,fontSize:Yt,letterSpacing:"0.14em",fill:_n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...Ut,children:e.text})}const{top:a,right:i,x:l,words:c,baseY:d,backing:u}=Ul(e,t,o,r),f=d-lt;return s.jsxs("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",textAnchor:i?"end":"start",children:[s.jsx("rect",{...u,rx:3,fill:"var(--color-surface-raised)",fillOpacity:.8}),e.caption&&s.jsx("text",{x:l,y:a?d:f,fontSize:Yt,letterSpacing:"0.05em",fill:"var(--color-text-faint)",stroke:"var(--color-surface-raised)",...Ut,children:e.caption}),s.jsx("text",{x:l,y:e.caption&&a?d+lt:d,fontSize:ir,fontWeight:700,fill:_n(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...Ut,children:c.length===1?e.text:c.map((g,m)=>s.jsx("tspan",{x:l,dy:m===0?0:lt,children:m<c.length-1?`${g} `:g},m))})]})}const ys={relief:-1,field:0,region:1,water:1.5,series:2,rule:3,annotation:4,marker:5,caption:6},cb={relief:"background",water:"background",field:"background",region:"background",series:"foreground",rule:"foreground",annotation:"foreground",marker:"foreground",caption:"caption"};function Bo({layers:e,frame:t,pass:n}){const o=e.map((c,d)=>({layer:c,index:d})).sort((c,d)=>ys[c.layer.kind]-ys[d.layer.kind]||(c.layer.z??0)-(d.layer.z??0)||c.index-d.index),r=o.filter(({layer:c})=>cb[c.kind]===n),a={left:e.some(c=>c.kind==="caption"&&c.anchor==="left-edge"||c.kind==="region"&&c.side==="left"&&!!c.label),right:e.some(c=>c.kind==="caption"&&c.anchor==="right-edge"||c.kind==="region"&&c.side==="right"&&!!c.label)},i=ib(o.map(({layer:c})=>c),t,a),l=[...i.backings];return s.jsx(s.Fragment,{children:r.map(({layer:c,index:d})=>{const u=`${c.id}-${d}`;switch(c.kind){case"relief":return s.jsx(Jx,{layer:c,frame:t},u);case"water":return s.jsx(Ax,{layer:c,frame:t},u);case"field":return s.jsx(Wx,{layer:c,frame:t},u);case"region":return s.jsx(eb,{layer:c,frame:t},u);case"series":return s.jsx(tb,{layer:c,frame:t},u);case"rule":return s.jsx(nb,{layer:c,frame:t},u);case"annotation":return s.jsx(ob,{layer:c,frame:t,placed:l},u);case"marker":return s.jsx(rb,{layer:c,frame:t},u);case"caption":{const{row:f,taken:g}=i.slots.get(c)??{row:0,taken:0};return s.jsx(lb,{layer:c,frame:t,row:f,taken:g,edges:a},u)}default:return null}})})}function db(e){return e.map(t=>t.description).filter(t=>typeof t=="string"&&t.length>0)}const ws=11,Fn=3,On=4,ks=(e,t)=>e.x0<t.x1&&t.x0<e.x1&&e.y0<t.y1&&t.y0<e.y1;function ub(e,t,n,o,r){let a=0,i=1;const l=n-e,c=o-t,d=[[-l,e-r.x0],[l,r.x1-e],[-c,t-r.y0],[c,r.y1-t]];for(const[u,f]of d){if(u===0&&f<0)return!1;if(u!==0){const g=f/u;u<0?a=Math.max(a,g):i=Math.min(i,g)}}return a<=i}function hb(e,t){for(let n=1;n<e.cx.length;n++){const o=[e.cx[n-1],e.cy[n-1],e.cx[n],e.cy[n]];if(o.every(Number.isFinite)&&ub(o[0],o[1],o[2],o[3],t))return!0}return!1}function fb({labels:e,plot:t,obstacles:n,traces:o}){const r=[],a=new Map;for(const i of e){const l={y0:i.lineY-Fn-ws,y1:i.lineY-Fn},c={y0:i.lineY+Fn,y1:i.lineY+Fn+ws},d={x0:t.x1-On-i.width,x1:t.x1-On},u={x0:t.x0+On,x1:t.x0+On+i.width},f=[{...d,...l,anchor:"end"},{...d,...c,anchor:"end"},{...u,...l,anchor:"start"},{...u,...c,anchor:"start"}];let g=null;for(const m of f){if(!(m.x0>=t.x0&&m.x1<=t.x1&&m.y0>=t.y0&&m.y1<=t.y1)||r.some(x=>ks(m,x)))continue;const b=2*n.filter(x=>ks(m,x)).length+o.filter(x=>hb(x,m)).length;(g===null||b<g.cost)&&(g={spot:m,cost:b})}if(g===null){a.set(i.id,null);continue}r.push(g.spot),a.set(i.id,{x:g.spot.anchor==="end"?g.spot.x1:g.spot.x0,y:g.spot.y1-2,anchor:g.spot.anchor})}return a}function pb(e,t,n,o="linear"){const r=n&&xb(t,n)?0:t;if(n&&o==="log")return je(De(e,r),{decimals:cr(e,r).decimals});if(!n)return je(De(e,r),{decimals:0});const a=gb(e,n)?e:void 0;return je(De(e,r),{decimals:bb(e,r,n,a),...a?{format:a}:{}})}function gb(e,t){const n=t.map(o=>je(De(e,o),{decimals:Un}));return n.some((o,r)=>r>0&&o===n[r-1])}function mb(e,t){const n=new Set(t.map(o=>pb(e,o,t).replace(/^[\d.,\s-]+/,"")));return n.size===1?[...n][0]:void 0}function vb(e,t,n){const o=mb(t,n);if(o===void 0)return e;const r=Yc({magnitude:0,unit:t},{format:t}).symbol,a=` (${r})`;return r!==""&&e.endsWith(a)?`${e.slice(0,-a.length)} (${o})`:e}function xb(e,t){const n=t.length>1?Math.abs(t[1]-t[0]):0;return n>0&&Math.abs(e)<n*1e-6}const Un=3;function Xl(e){return{figure:Number.parseFloat(e.replace(/[^\d.-]/g,"")),unit:e.replace(/[\d.,\s-]/g,"")}}function cr(e,t,n){const o=a=>Xl(je(De(e,t),{decimals:a,...n?{format:n}:{}})),r=o(Un);for(let a=0;a<Un;a++)if(o(a).figure===r.figure)return{decimals:a,unit:r.unit};return{decimals:Un,unit:r.unit}}function bb(e,t,n,o){const r=cr(e,t,o);let a=r.decimals;for(const i of n){const l=cr(e,i,o);l.unit===r.unit&&(a=Math.max(a,l.decimals))}return a}function gw(e){const t=Xl(je(e,{decimals:3})),n=Math.abs(t.figure),o=Number.isFinite(n)&&n>0?Math.max(0,2-Math.floor(Math.log10(n))):0;return je(e,{decimals:o})}function Ho(e,t,n){for(let o=n;o<6;o++){const r=e.map(a=>(a/t).toFixed(o));if(r.every((a,i)=>i===0||a!==r[i-1]))return o}return 6}const yb=4,Nn=2,wb=2.5;function kb(e,t){if(e.length===0)return!1;const n=e[e.length-1]-t;return n===0?!0:e.length===1?!1:Math.sign(e[0]-t)!==Math.sign(n)}function $b(e,t){return e==="marker"?{line:"var(--color-text-primary)",label:"var(--color-text-primary)"}:t?e==="limit"?{line:"var(--color-warn-mark)",label:"var(--color-warn-text)"}:{line:"var(--color-go-mark)",label:"var(--color-go-text)"}:{line:"var(--color-text-faint)",label:"var(--color-text-faint)"}}const _b=(e,t)=>Ll(e-t[0],t[1]-t[0]),mw=(e,t)=>Ll((e-t[0])*1e3,(t[1]-t[0])*1e3),Wo={top:10,bottom:28,left:50};function Gl(e,t,n){const o=(a,i,l)=>Math.max(a,Math.min(l,i)),r=o(30,Math.round(e*.18),Wo.left);return{top:Wo.top,right:n?r:o(14,Math.round(e*.07),20),bottom:t<150?20:Wo.bottom,left:r}}const $s=e=>e.length*6.5+6,jb=4,Sb=.4,Mb=26,xt=14,Eb=3,Ab=6,Rb=160,Ue=16,Dn=4,Tb=6,dn=(e,t)=>Math.min(e.length*6+8,t);function Cb(e,t){const n=[];let o=0,r=0;for(const a of e)r>0&&r+a>t&&(o+=1,r=0),n.push({row:o,x:r}),r+=a+Tb;return{rows:e.length===0?0:o+1,positions:n}}const _s=4,Lb=.03;function Uo(e,t){const n=Math.max(0,Math.floor(t/6));if(e.length<=n)return e;const o=e.lastIndexOf(" (");if(o>0&&e.length-o+4<=n){const r=n-(e.length-o)-3;return`${e.slice(0,r)}...${e.slice(o)}`}return n<4?"":`${e.slice(0,n-3)}...`}function js(e,t){const n=e.split(/(?=M)/).filter(r=>r.length>0),o=[];for(const r of n){const a=[...r.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)];if(a.length<2)continue;const i=a[0],l=a[a.length-1];o.push(`${r.trim()} L${l[1]},${t} L${i[1]},${t} Z`)}return o.length>0?o.join(" "):null}function Ib(e,t,n,o,r=1){const a=[],i=Mb*Math.max(.5,Math.min(2,r));for(let l=e+i/2;l<t;l+=i)for(let c=n+i/2;c<o;c+=i)a.push({key:`sg-${Math.round(l)}-${Math.round(c)}`,x:l,y:c});return a}const Pb=120,Fb=90,Ob=70,Nb=35,Db=.02,zb=.6,Bb=2,Hb=12,Ss=8,Wb=2,vt=14,ao=6,so=12,Ub=16,Xb=12,Gb=200,Ms=10,Yb=.2,Es=.6,As="5 3",qb=.15,Vb=.25,Kb=.45,Zb="the value is inside the shaded region";function it(e,t){for(const n of t)e.push(n)}function Qb(e){const t=[...e.data.y];(e.type??"line")==="band"&&e.data.y2&&it(t,e.data.y2);for(const n of e.data.reckoned??[])n.bandLo&&n.bandHi&&(it(t,n.bandLo),it(t,n.bandHi));e.data.spread&&(it(t,e.data.spread.lo),it(t,e.data.spread.hi));for(const n of e.data.bridges??[])it(t,n.v),n.swing&&t.push(n.swing.lo,n.swing.hi),n.bandLo&&n.bandHi&&(it(t,n.bandLo),it(t,n.bandHi));return t.filter(Number.isFinite)}const Jb=1e-5,e1=1e-9;function t1({series:e,thresholds:t,yTickFormat:n}){const o=a=>a*ao,r=[];for(const a of e)r.push(o(a.label.length)+8);for(const a of t){if(a.kind==="marker"&&!a.label)continue;const i=a.label??n(a.value);r.push(o(i.length)+so+8)}return Math.max(0,...r)+Hb}function n1({width:e,height:t,hasSecondary:n,series:o,thresholds:r}){const a=r.filter(u=>u.label);if(o.length===0||a.length===0)return!1;const i=Math.max(...o.map(u=>u.label.length*6+8)),l=Math.max(...a.map(u=>(u.label?.length??0)*ao+so)),c=Gl(e,t,n),d=e-c.left-c.right-xt-Ub;return i+l+Xb>d}function vw({series:e,xDomain:t,yDomainPrimary:n,yDomainSecondary:o,yTickValues:r,yGutter:a,xTickFormat:i=_b,yTickFormat:l=o1,yScalePrimary:c="linear",yScaleSecondary:d="linear",thresholds:u,legend:f="overlay",hideXAxis:g=!1,density:m="chart",spatial:v=!1,gridScale:b=1,layers:x,"aria-label":j,crosshair:$=!1,xKind:M="time",xReadFormat:E,xAxisLabel:R,yAxisLabel:A,ySecondaryAxisLabel:F,yTickUnit:y,card:D,cardForms:G=1,plotNotice:O,width:I,height:L}){const Y=p.useId(),te=hv(),fe=m==="compact",Z=fe?"none":f,pe=v,re=pe||fe,we=$&&!re&&e.some(h=>h.data.x.length>0),[q,le]=p.useState(null),[_e,be]=p.useState(!1),[_,U]=p.useState(""),[ee,ge]=p.useState(null),[ae,Ye]=p.useState(null),ze=ae?.w===I&&ae.h===L?ae.form:0,[Me,He]=p.useState(null),Pe=D!=null,V=Me?.form===ze?Me:null;p.useLayoutEffect(()=>{if(!ee){He(null);return}const h=()=>He(S=>{const P={w:ee.offsetWidth,h:ee.offsetHeight,form:ze};return S?.w===P.w&&S?.h===P.h&&S?.form===P.form?S:P});h();const k=new ResizeObserver(h);return k.observe(ee),()=>k.disconnect()},[ee,ze]);const oe=I,ce=L,qe=e.filter(h=>h.axis==="primary"&&h.data.x.length>0),Ve=e.filter(h=>h.axis==="secondary"&&h.data.x.length>0),Ee=Ve.length>0,Vt=Z!=="none"&&e.length>0||(u??[]).some(h=>h.label),$t=t1({series:e,thresholds:u??[],yTickFormat:l}),et=Pe&&V!==null&&V.w+Ss<=Math.max(112,Math.ceil($t)),Ae=re||!Vt?{placement:"overlay"}:Ev({width:oe,height:ce,contentWidth:$t,legendHeight:Z==="none"?0:e.length*Ue+6,cardHeight:et&&V!==null?V.h:0}),Ke=Ae.placement==="overlay"&&!re&&Z!=="none"&&ce>=Gb&&n1({width:oe,height:ce,hasSecondary:Ee,series:e,thresholds:u??[]})?{placement:"below"}:Ae,X=Z!=="none"&&(Ke.placement==="below"||Ke.placement==="beside"&&Ke.legendBelow),ke=X?Cb(e.map(h=>dn(h.label,oe-2*Dn)),oe-2*Dn):{rows:0,positions:[]},me=ke.rows===0?0:ke.rows*Ue+4,Be=oe>=Rb,tt=!re&&!g&&!!R,nt=!re&&Be&&!!A,ot=!re&&Be&&Ee&&!!F,ht=pe?0:1,ye=re?{top:ht,right:ht,bottom:ht,left:ht}:Gl(oe,ce,Ee),ve={...ye,bottom:ye.bottom+(tt?xt:0)+me},K=ve.top,Q=ce-ve.bottom,Ze=Q-K,En=p.useMemo(()=>{const h={primary:[],secondary:[]};for(const k of x??[]){const S=Nx(k);it(h[S.axis],S.ys)}return h},[x]),Ct=p.useMemo(()=>Rs(qe,n,c,En.primary),[qe,n,c,En]),Lt=p.useMemo(()=>Rs(Ve,o,d,En.secondary),[Ve,o,d,En]),Te=c==="log"?cs(Ct[0],Ct[1],Q,K):Fo(Ct[0],Ct[1],Q,K),Ce=d==="log"?cs(Lt[0],Lt[1],Q,K):Fo(Lt[0],Lt[1],Q,K),Ur=Math.max(2,Math.min(7,Math.round(Ze/Nb))),wo=(h,k,S,P,z=!1)=>{const W=Math.min(h,k),N=Math.max(h,k),T=(N-W)*1e-6||1e-6,ne=at=>at>=W-T&&at<=N+T,se=at=>P==="log"?Zv(W,N,at):sr(W,N,at),$e=z?Math.max(2,Math.ceil(S*zb)):2,rt=z?S+1:S;let nn;for(let at=S;at<=64;at*=2){const st=se(at).filter(ne);if(st.length<2)continue;if(st.length<$e){nn??=st;continue}if(st.length<=rt)return st;if(z){const ia=Math.ceil((st.length-1)/S);return st.filter((la,gc)=>gc%ia===0)}const fc=(st.length-1)/(S-1),pc=Array.from({length:S},(ia,la)=>st[Math.round(la*fc)]);return Array.from(new Set(pc))}return nn??[W,N]},Kt=r?[...r]:wo(Ct[0],Ct[1],Ur,c==="log"?"log":"linear",c!=="log"),An=Ee?wo(Lt[0],Lt[1],Ur,d==="log"?"log":"linear",d!=="log"):[],Xr=(h,k)=>h.length===0?k:Math.max(k,Math.min(Math.round(oe*Sb),Math.max(...h.map(S=>$s(l(S,h))))+jb)),Rn=nt?y&&c!=="log"?vb(A,y,Kt):A:"",Gr=Rn.length<=Eb,Yr=Gr?Math.max(xt,Rn.length*Ab+4):xt,ko=re?ve:{left:Math.max(Xr(Kt,ve.left)+(nt?Yr:0),a??0),right:(Ee?Xr(An,ve.right):ve.right)+(ot?xt:0)},J=ko.left,$o=Ke.placement==="beside"?Ke.columnWidth:0,xe=oe-ko.right-$o,Le=xe-J,qr=oe-$o-xt/2,_t=Le>=Pb&&Ze>=Fb,de=$o>0?{x0:xe+(Ee?ko.right:0)+Ss,y0:K,x1:oe-Wb,y1:Q}:void 0,Vr=Z==="none"||de||X?[]:e.map((h,k)=>({x0:J+3,y0:K+6+k*Ue,x1:J+3+dn(h.label,Le-6),y1:K+6+k*Ue+13})),ie=Fo(t[0],t[1],J,xe),Vl=Math.max(2,Math.min(8,Math.round(Le/Ob))),Zt=wo(t[0],t[1],Vl,"linear"),Kl=p.useMemo(()=>{const h=[],k=Zt.length-1;if(k<0)return h;const S=$s,P=6,z=N=>{const T=Zt[N],ne=i(T,t,Zt),se=ie(T),$e=S(ne),rt=N===0?"start":N===k?"end":"middle",nn=rt==="start"?se:rt==="end"?se-$e:se-$e/2;return{x:se,text:ne,anchor:rt,leftEdge:nn,rightEdge:nn+$e}},W=z(0);if(h.push({x:W.x,text:W.text,anchor:W.anchor}),k>=1){const N=z(k);if(N.leftEdge>=W.rightEdge+P){let T=W.rightEdge;for(let ne=1;ne<k;ne++){const se=z(ne);se.leftEdge>=T+P&&se.rightEdge<=N.leftEdge-P&&(h.push({x:se.x,text:se.text,anchor:se.anchor}),T=se.rightEdge)}h.push({x:N.x,text:N.text,anchor:N.anchor})}}return h},[Zt,t,ie,i]),Kr=(h,k,S)=>{const P=new Set,z=h.length;if(z===0||(P.add(0),z===1))return P;const W=16,N=k(h[0]),T=k(h[z-1]);if(Math.abs(T-N)<W)return P;if(!S){const se=Math.abs(k(h[1])-N),$e=Math.max(1,Math.ceil(W/Math.max(se,1e-6)));for(let rt=$e;rt<z;rt+=$e)P.add(rt);return P}let ne=N;for(let se=1;se<z-1;se++){const $e=k(h[se]);Math.abs($e-ne)>=W&&Math.abs(T-$e)>=W&&(P.add(se),ne=$e)}return P.add(z-1),P},Zl=Kr(Kt,Te,c==="log"),Ql=Kr(An,Ce,d==="log"),ft=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>{const k=h.axis==="primary"?Te:Ce,S=h.type??"line";if(S==="band")return h.data.y2?{id:h.id,kind:"band",color:h.color,opacity:h.fillOpacity??Yb,d:$n(h.data.x,h.data.y,h.data.y2,ie,k,h.data.breaks)}:{id:h.id,kind:"noop"};if(S==="scatter"){const T=h.data.x.flatMap((ne,se)=>{const $e=h.data.y[se];return Number.isFinite(ne)&&Number.isFinite($e)?[{cx:ie(ne),cy:k($e)}]:[]});return{id:h.id,kind:"scatter",color:h.color,points:T}}const P=S==="step"?Gv:ls,z=(h.data.bridges??[]).filter(T=>T.swing!==void 0&&T.to>=1&&T.to<h.data.x.length),W=(h.data.bridges??[]).filter(T=>T.swing===void 0&&Xv(h.data.x,h.data.y,T,ie,k)),N=[...new Set([...h.data.breaks??[],...W.map(T=>T.to),...z.map(T=>T.to)])].sort((T,ne)=>T-ne);return{id:h.id,kind:"stroked",color:h.color,dashed:h.dashed??!1,uncertainty:[...h.data.spread?[{d:$n(h.data.x,[...h.data.spread.lo],[...h.data.spread.hi],ie,k),kind:"spread"}].filter(T=>T.d!==""):[],...qv(h.data.x,h.data.reckoned??[],ie,k),...Vv(h.data.bridges??[],ie,k),...Kv(h.data.x,z,ie,k)],segments:Yv(h.data.x,h.data.y,ie,k,P,N,h.data.spans,h.data.reckoned),modelled:W.map(T=>({basis:T.basis,d:ls([h.data.x[T.to-1],...T.t,h.data.x[T.to]],[h.data.y[T.to-1],...T.v,h.data.y[T.to]],ie,k)})),tail:h.data.x.length>0&&(h.data.reckoned??[]).some(T=>T.to>=h.data.x.length-1)?{cx:ie(h.data.x[h.data.x.length-1]),cy:k(h.data.y[h.data.y.length-1])}:null,observed:[...new Set([...W,...z].flatMap(T=>[T.to-1,T.to]))].filter(T=>Number.isFinite(h.data.y[T])).map(T=>({cx:ie(h.data.x[T]),cy:k(h.data.y[T])}))}}),[e,ie,Te,Ce]),jt=p.useMemo(()=>u?u.map(h=>{const k=h.axis??"primary",S=e.filter(z=>z.axis===k&&z.type!=="band"&&!z.dashed),P=h.kind==="limit"?S.some(z=>{const W=z.data.y.filter(T=>Number.isFinite(T));return(h.judgedBy==="any"?W:W.slice(-1)).some(T=>Cl(T,h.value,h.bad))}):h.kind==="target"&&S.some(z=>kb(z.data.y,h.value));return{id:h.id,label:h.label,spokenLabel:h.spokenLabel,value:h.value,kind:h.kind,passed:P,currency:io(h.reading,{drawsReckoning:!0}),tone:$b(h.kind,P),dashed:h.kind!=="marker",y:k==="primary"?Te(h.value):Ce(h.value)}}):[],[u,e,Te,Ce]),Qt=p.useMemo(()=>{const h=(k,S,P)=>Math.max(k,Math.min(P,S));return(u??[]).flatMap(k=>{if(k.kind!=="limit"||!Number.isFinite(k.value))return[];const S=k.axis??"primary",P=S==="primary"?Te:Ce,z=P(k.value),W=k.bad==="above"?-1:1,N=k.label||`the limit at ${l(k.value)}`;return e.filter(T=>T.axis===S&&T.data.x.length>0&&(T.type??"line")!=="band"&&!T.dashed).flatMap(T=>Wv({y:T.data.y,cx:T.data.x.map(ie),cy:T.data.y.map(P),limit:k.value,limitY:z,bad:k.bad,breaks:T.data.breaks,step:T.type==="step"||T.type==="scatter",minGapPx:vt}).slice(_t?0:-1).map(ne=>{const se=l(T.data.y[ne.index]),$e=i(T.data.x[ne.index],t);return{key:`${k.id}-${T.id}-${ne.index}`,color:T.color,x:h(J+vt/2+1,ne.x-Ms*(ne.entered?1:-1),xe-vt/2-1),y:h(K+vt/2+1,ne.y+W*Ms,Q-vt/2-1),text:ne.entered?ne.spells>1?`${T.label} went past ${N} ${ne.spells} times from ${$e}, first reading ${se}`:`${T.label} went past ${N} at ${$e}, reading ${se}`:`${T.label} was already past ${N} when this window began at ${$e}, reading ${se}`}}))})},[u,e,ie,Te,Ce,i,l,t,J,xe,K,Q,_t]),Re=(()=>{if(!Pe||V===null||re)return;if(de&&et){const z={x0:de.x0,y0:Q-V.h,x1:de.x0+V.w,y1:Q},W=K+(Z==="none"||X?0:e.length*Ue+6);return z.x1<=de.x1&&z.y0>=W?z:void 0}const h=vt/2,k=[...e.filter(z=>(z.type??"line")!=="band").flatMap(z=>{const W=z.axis==="primary"?Te:Ce,N=z.data.x.map(ie),T=z.data.y.map(W);return z.type==="scatter"?N.map((ne,se)=>({cx:[ne],cy:[T[se]]})):[{cx:N,cy:T}]}),...jt.map(z=>({cx:[J,xe],cy:[z.y,z.y]}))],S=[...Qt.map(z=>({x0:z.x-h,y0:z.y-h,x1:z.x+h,y1:z.y+h})),...Z==="none"||de||X?[]:e.map((z,W)=>({x0:J+3,y0:K+6+W*16,x1:J+3+Math.min(z.label.length*6+8,Le-6),y1:K+6+W*16+13}))],P=Iv({plot:{x0:J,y0:K,x1:xe,y1:Q},card:{width:V.w,height:V.h},traces:k,obstacles:S});return P?{x0:P.x,y0:P.y,x1:P.x+V.w,y1:P.y+V.h}:void 0})(),It=p.useMemo(()=>{if(!_t)return new Map;const h=vt/2;return fb({labels:jt.filter(k=>k.label).map(k=>({id:k.id,width:(k.label?.length??0)*ao+(k.currency.held?so:0),lineY:k.y})),plot:de??{x0:J,y0:K,x1:xe,y1:Q},obstacles:[...Re?[Re]:[],...Qt.map(k=>({x0:k.x-h,y0:k.y-h,x1:k.x+h,y1:k.y+h})),...Z==="none"||X?[]:e.map((k,S)=>({x0:de?de.x0:J+3,y0:K+6+S*Ue,x1:(de?de.x0:J+3)+dn(k.label,de?de.x1-de.x0:Le-6),y1:K+6+S*Ue+13}))],traces:(de?[]:e).filter(k=>(k.type??"line")!=="band").map(k=>({cx:k.data.x.map(ie),cy:k.data.y.map(k.axis==="primary"?Te:Ce)}))})},[_t,Re,de,jt,Qt,Z,X,e,ie,Te,Ce,J,xe,K,Q,Le]),Jl=(()=>{const h=K+6;if(Z==="none"||X||e.length===0)return h;const k=de?de.x0:J+3,S=k+Math.max(...e.map(W=>dn(W.label,de?de.x1-de.x0:Le-6))),P=jt.flatMap(W=>{const N=It.get(W.id);if(!W.label||!N)return[];const T=W.label.length*ao+(W.currency.held?so:0),ne=N.anchor==="end"?N.x-T:N.x;return[{x0:ne,y0:N.y-9,x1:ne+T,y1:N.y+2}]});Re&&P.push(Re);const z=e.length*Ue-3;for(let W=h;W+z<=Q;W+=Ue){const N={x0:k,y0:W,x1:S,y1:W+z};if(!P.some(T=>N.x0<T.x1&&T.x0<N.x1&&N.y0<T.y1&&T.y0<N.y1))return W}return h})(),ec=e.flatMap(h=>{const k=ft.find(N=>N.id===h.id),S=[...k?.kind==="stroked"?k.modelled.map(N=>N.basis):[],...(h.data.bridges??[]).filter(N=>N.swing!==void 0).map(N=>N.basis)],P=h.data.reckoned??[];if(P.length===0&&S.length===0)return[];const W=[...new Set([...P.map(N=>N.basis),...S])].map(N=>`${h.label}: part of this trace is reckoned, ${Rv(N)}, not measured`);return(P.some(N=>N.bandLo&&N.bandHi)||(h.data.bridges??[]).some(N=>N.bandLo&&N.bandHi||N.swing))&&W.push(`${h.label}: ${Zb}`),W}),tc=jt.flatMap(h=>{const k=h.spokenLabel??h.label??h.id,S=[];return h.passed&&h.kind==="limit"&&S.push(`${k}: limit passed`),h.passed&&h.kind==="target"&&S.push(`${k}: target reached`),h.currency.held&&S.push(Hi(k,h.currency.caption)),h.label&&!It.get(h.id)&&S.length===0&&S.push(h.spokenLabel??h.label),S}),_o=[...ec,...tc],nc=[j??"Telemetry line chart",...db(x??[]),..._o].join("; "),jo=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>M==="value"?Dv(h):h),[e,M]),So=p.useMemo(()=>we?Bv(jo):[],[we,jo]),Jt=Math.min(t[0],t[1]),en=Math.max(t[0],t[1]),oc=M==="value"?(en-Jt)*Lb:void 0;function Zr(h){const k=jo.map(S=>{const P=zv(S,h,oc),z=S.format??l,W=S.axis==="primary"?Te:Ce,N=(S.type??"line")==="band";return P===null?{id:S.id,label:S.label,color:S.color,value:null}:{id:S.id,label:S.label,color:S.color,value:N&&P.y2!==void 0?`${z(P.y)} to ${z(P.y2)}`:z(P.y),currency:P.currency==="measured"?void 0:P.currency,modelled:P.currency==="modelled",y:N?void 0:W(P.y)}});if(_t)for(const S of jt)S.kind!=="marker"&&k.push({id:`threshold-${S.id}`,label:S.kind,color:S.tone.label,value:S.label??l(S.value),detail:!0,currency:S.currency.held?S.currency.mark==="modelled"?"modelled":"held":void 0,modelled:S.currency.held&&S.currency.mark==="modelled"});return{heading:(E??i)(h,t),rows:k}}function Qr(h){const{heading:k,rows:S}=Zr(h);return[k,...S.map(P=>`${P.label} ${P.value??"no sample"}${P.currency?`, ${P.currency}`:""}`)].join("; ")}const Jr=e.filter(h=>(h.type??"line")!=="band").map(h=>({cx:h.data.x.map(ie),cy:h.data.y.map(h.axis==="primary"?Te:Ce)})),ea=Re?[...Jr,Pv(Re)]:Jr,ta=Pe&&!re&&V!==null&&V.w>0&&V.h>0&&!Re&&ze<G-1;p.useLayoutEffect(()=>{ta&&Ye({w:I,h:L,form:ze+1})},[ta,I,L,ze]);const rc=h=>{let k=h,S=Number.POSITIVE_INFINITY;for(const P of So)P<Jt||P>en||Math.abs(P-h)<S&&(S=Math.abs(P-h),k=P);return k},St=we&&q!==null&&q.at>=Jt&&q.at<=en?rc(q.at):null,Pt=St===null?null:Zr(St),tn=Pt!==null&&St!==null?bv({x:ie(St),plot:{x0:J,y0:K,x1:xe,y1:Q},heading:Pt.heading,rows:Pt.rows,avoid:Vr,traces:ea}):void 0,ac=Re!==void 0&&tn!==void 0&&tn.x0<Re.x1&&tn.x1>Re.x0&&tn.y0<Re.y1&&tn.y1>Re.y0;function sc(h){const k=h.currentTarget.getBoundingClientRect(),S=h.clientX-k.left;return S<J||S>xe?null:t[0]+(S-J)/(xe-J)*(t[1]-t[0])}function ic(h){const k=sc(h);if(k===null){le(S=>S?.source==="pointer"?null:S);return}le({at:k,source:"pointer"})}function lc(h){const k=So.filter(W=>W>=Jt&&W<=en),S={ArrowLeft:h.shiftKey?-10:-1,ArrowRight:h.shiftKey?10:1,Home:-k.length,End:k.length};if(h.key==="Escape"){if(q===null)return;h.preventDefault(),le(null),U("");return}const P=S[h.key];if(P===void 0)return;h.preventDefault();const z=is(k,St,P);z!==null&&(le({at:z,source:"keys"}),U(Qr(z)))}function cc(h){try{be(h.currentTarget.matches(":focus-visible"))}catch{be(!0)}if(q!==null)return;const k=is(So.filter(S=>S>=Jt&&S<=en),null,0);k!==null&&(le({at:k,source:"keys"}),U(Qr(k)))}function dc(){be(!1),le(h=>h?.source==="keys"?null:h),U("")}const uc=we?{tabIndex:0,onPointerMove:ic,onPointerLeave:()=>le(h=>h?.source==="pointer"?null:h),onKeyDown:lc,onFocus:cc,onBlur:dc}:{},Tn={scaleX:ie,scaleYPrimary:Te,scaleYSecondary:Ce,plotX0:J,plotX1:xe,plotY0:K,plotY1:Q,uid:Y,labels:_t},hc=pe&&x?Hx(x,Tn):()=>!1,Mo=`plot-layer-clip-${Y}`,na=`plot-trace-clip-${Y}`,oa=te&&!pe?Ov(te,ie,t,xe):[];if(Le<=0||Ze<=0)return s.jsx("svg",{width:Math.max(0,oe),height:Math.max(0,ce),role:"img","aria-label":"Chart too small to render",style:{display:"block"},children:s.jsx("title",{children:"Chart too small to render"})});const ra=s.jsxs("svg",{width:oe,height:ce,role:Qt.length>0||oa.length>0||we?"group":"img","aria-label":nc,"aria-describedby":we?`${Y}-crosshair-hint`:void 0,...uc,style:{fontFamily:"var(--font-family-mono)",overflow:"visible",display:"block",...we?{touchAction:"pan-y",outline:_e?"2px solid var(--color-focus)":"none",outlineOffset:2}:{}},children:[s.jsxs("defs",{children:[s.jsx("clipPath",{id:Mo,children:s.jsx("rect",{x:J,y:K,width:Le,height:Ze})}),s.jsx("clipPath",{id:na,children:s.jsx("rect",{x:J-Nn,y:K-Nn,width:Le+2*Nn,height:Ze+2*Nn})})]}),_o.length>0&&s.jsx("title",{children:_o.join("; ")}),s.jsx("rect",{"data-plot-area":"",x:J,y:K,width:Le,height:Ze,fill:"var(--color-surface-panel)"}),x&&x.length>0&&s.jsx("g",{clipPath:`url(#${Mo})`,children:s.jsx(Bo,{layers:x,frame:Tn,pass:"background"})}),!re&&Kt.map((h,k)=>{const S=Te(h);return s.jsxs(Cn.Fragment,{children:[s.jsx("line",{x1:J,y1:S,x2:xe,y2:S,stroke:"var(--color-border-subtle)",strokeWidth:1}),Zl.has(k)&&s.jsx("text",{x:J-4,y:S,textAnchor:"end",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:l(h,Kt)})]},`py-${k}`)}),!re&&An.map((h,k)=>Ql.has(k)?s.jsx("text",{x:xe+4,y:Ce(h),textAnchor:"start",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:l(h,An)},`sy-${k}`):null),!g&&!re&&Zt.map((h,k)=>s.jsx("line",{x1:ie(h),y1:K,x2:ie(h),y2:Q,stroke:"var(--color-border-subtle)",strokeWidth:1},`xg-${k}`)),!g&&!re&&Kl.map((h,k)=>s.jsx("text",{x:h.x,y:Q+14,textAnchor:h.anchor,fill:"var(--color-text-faint)",fontSize:11,children:h.text},`xl-${k}`)),tt&&s.jsx("text",{x:(J+xe)/2,y:ce-me-5,textAnchor:"middle",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"x",children:Uo(R,Le)}),nt&&(Gr?s.jsx("text",{x:Yr/2,y:K+6,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:Rn}):s.jsx("text",{x:xt/2,y:(K+Q)/2,transform:`rotate(-90 ${xt/2} ${(K+Q)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:Uo(Rn,Ze)})),ot&&s.jsx("text",{x:qr,y:(K+Q)/2,transform:`rotate(90 ${qr} ${(K+Q)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y2",children:Uo(F,Ze)}),pe&&Ib(J,xe,K,Q,b).filter(h=>!hc(h.x,h.y)).map(h=>s.jsx("circle",{cx:h.x,cy:h.y,r:1,fill:"var(--color-text-faint)",opacity:.35},h.key)),!re&&s.jsxs(s.Fragment,{children:[s.jsx("line",{x1:J,y1:K,x2:J,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1}),s.jsx("line",{x1:J,y1:Q,x2:xe,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1}),Ee&&s.jsx("line",{x1:xe,y1:K,x2:xe,y2:Q,stroke:"var(--color-border-strong)",strokeWidth:1})]}),s.jsxs("g",{clipPath:`url(#${na})`,children:[ft.filter(h=>h.kind==="band").map(h=>s.jsx("path",{d:h.d,fill:h.color,fillOpacity:h.opacity,stroke:"none"},h.id)),ft.filter(h=>h.kind==="stroked").flatMap(h=>h.uncertainty.map((k,S)=>s.jsx("path",{d:k.d,"data-band-kind":k.kind,fill:h.color,fillOpacity:k.kind==="spread"?Vb:qb,stroke:k.kind==="bound"?h.color:"none",strokeOpacity:k.kind==="bound"?Kb:void 0,strokeWidth:k.kind==="bound"?1:void 0},`${h.id}-band-${S}`))),ft.filter(h=>h.kind==="stroked").flatMap(h=>h.segments.map((k,S)=>s.jsxs(Cn.Fragment,{children:[fe&&k.basis===void 0&&js(k.d,Q)&&s.jsx("path",{d:js(k.d,Q)??void 0,fill:h.color,fillOpacity:.12,stroke:"none"}),s.jsx("path",{d:k.d,"data-stream-status":k.status,"data-reckoning-basis":k.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:k.basis!==void 0?Es:void 0,strokeDasharray:k.basis!==void 0?As:h.dashed?"4 3":void 0})]},`${h.id}-${S}`))),ft.filter(h=>h.kind==="stroked").flatMap(h=>h.modelled.map((k,S)=>s.jsx("path",{d:k.d,"data-reckoning-basis":k.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:Es,strokeDasharray:As},`${h.id}-modelled-${S}`))),ft.map(h=>h.kind==="stroked"&&h.tail!==null?s.jsx(Rl,{kind:"modelled",x:h.tail.cx,y:h.tail.cy},`${h.id}-tail`):null),ft.filter(h=>h.kind==="stroked").flatMap(h=>h.observed.map((k,S)=>s.jsx("circle",{cx:k.cx,cy:k.cy,r:wb,fill:h.color,"data-observed-sample":""},`${h.id}-observed-${S}`))),ft.filter(h=>h.kind==="scatter").flatMap(h=>h.points.map((k,S)=>s.jsx("circle",{cx:k.cx,cy:k.cy,r:Bb,fill:h.color},`${h.id}-${S}`)))]}),e.map(h=>{if(!h.headMark)return null;const k=h.axis==="primary"?Te:Ce;let S=h.data.x.length-1;for(;S>=0&&!(Number.isFinite(h.data.x[S])&&Number.isFinite(h.data.y[S]));)S-=1;return S<0?null:s.jsx("circle",{cx:ie(h.data.x[S]),cy:k(h.data.y[S]),r:yb,fill:h.headMark==="dot"?h.color:"var(--color-surface-panel)",stroke:h.color,strokeWidth:h.headMark==="dot"?0:1.5,"data-head-mark":h.headMark},`${h.id}-head`)}),x&&x.length>0&&s.jsx("g",{clipPath:`url(#${Mo})`,children:s.jsx(Bo,{layers:x,frame:Tn,pass:"foreground"})}),jt.map(h=>s.jsxs(Cn.Fragment,{children:[s.jsx("line",{x1:J,y1:h.y,x2:fe&&h.kind==="marker"?J+24:xe,y2:h.y,stroke:h.tone.line,strokeWidth:1,strokeDasharray:h.dashed?"4 3":void 0,"data-threshold-kind":h.kind,"data-threshold-passed":h.passed||void 0}),fe&&h.kind==="marker"&&h.label&&s.jsx("text",{x:J+28,y:h.y+3.5,fill:h.tone.label,fontSize:10,children:h.label}),!(fe&&h.kind==="marker")&&h.label&&It.get(h.id)&&s.jsxs("text",{x:It.get(h.id)?.x,y:It.get(h.id)?.y,textAnchor:It.get(h.id)?.anchor,fill:h.tone.label,fontSize:10,children:[h.label,h.currency.held&&s.jsx(Qo,{size:10,kind:h.currency.mark??"held"})]})]},h.id)),s.jsx(Tv,{clusters:oa,plotY0:K,plotY1:Q}),Qt.map(h=>s.jsx(Hv,{x:h.x,y:h.y,size:vt,color:h.color,text:h.text},h.key)),Z!=="none"&&e.map((h,k)=>{const S=X?ke.positions[k]:void 0,P=S?ce-me+2+S.row*Ue:Jl+k*Ue;if(!X&&P+13>Q)return null;const z=S?Dn+S.x:de?de.x0:J+3,W=X?oe-2*Dn:de?de.x1-de.x0:Le-6,N=dn(h.label,W),T=Math.max(1,Math.floor((N-8)/6)),ne=h.label.length>T?`${h.label.slice(0,Math.max(1,T-1))}...`:h.label;return s.jsxs(Cn.Fragment,{children:[s.jsx("rect",{x:z,y:P,width:N,height:13,rx:2,fill:"color-mix(in srgb, var(--color-scrim) 55%, transparent)"}),s.jsx("text",{x:z+3,y:P+10,fill:h.color,fontSize:10,children:ne})]},h.id)}),x&&x.length>0&&_t&&s.jsx(Bo,{layers:x,frame:Tn,pass:"caption"}),Pt!==null&&St!==null&&s.jsx(yv,{x:ie(St),plot:{x0:J,y0:K,x1:xe,y1:Q},heading:Pt.heading,rows:Pt.rows,avoid:Vr,traces:ea})]}),aa=Pe?s.jsx("div",{ref:ge,"data-plot-card":"",style:{position:"absolute",left:Re?.x0??0,top:Re?.y0??0,visibility:Re&&!ac?"visible":"hidden",pointerEvents:"none",width:"max-content",padding:"var(--gap-line) var(--gap-related)",background:"var(--color-surface-panel)",border:"var(--border-width-hairline) solid var(--color-border-strong)",borderRadius:3},children:typeof D=="function"?D({width:Le-_s*2,height:Ze-_s*2,form:ze}):D}):null,sa=O?s.jsx("div",{"data-plot-notice":"",style:{position:"absolute",left:J,top:K,width:Le,height:Ze,pointerEvents:"none"},children:O}):null;return we?s.jsxs(s.Fragment,{children:[ra,aa,sa,s.jsx(dt,{id:`${Y}-crosshair-hint`,children:"Use the arrow keys to read the values at each sample"}),s.jsx(dt,{role:"status","aria-live":"polite",children:_})]}):s.jsxs(s.Fragment,{children:[ra,aa,sa]})}function Rs(e,t,n,o=[]){if(t)return t;if(e.length===0&&o.length===0)return n==="log"?[1,10]:[0,1];let r=[...e.flatMap(Qb),...o.filter(Number.isFinite)];if(n==="log"&&(r=r.filter(c=>c>0)),r.length===0)return n==="log"?[1,10]:[0,1];let a=r[0],i=r[0];for(const c of r)c<a&&(a=c),c>i&&(i=c);const l=Math.max(Math.max(Math.abs(a),Math.abs(i))*Jb,e1);if(n==="linear"||n===void 0){if(a>0&&a<(i-a)*Db&&(a=0),i===a){const c=Math.abs(a)>0?Math.abs(a)*.1:1;return[a-c,i+c]}if(i>a&&i-a<l){const c=(a+i)/2;return[c-l,c+l]}}return[a,i]}function o1(e,t){if(e===0)return"0";const n=Math.abs(e);if(n>=1e6){const o=t?Ho(t,1e6,1):1;return`${(e/1e6).toFixed(o)}M`}if(n>=1e3){const o=t?Ho(t,1e3,1):1;return`${(e/1e3).toFixed(o)}k`}if(Number.isInteger(e))return String(e);if(n<.01){const o=Math.floor(Math.log10(n)),r=e/10**o;return Math.abs(r-1)<1e-9?`1e${o}`:`${r.toFixed(1)}e${o}`}return e.toFixed(t?Ho(t,1,2):2)}const Yl=p.createContext(null);function r1(e,t){const n=p.useContext(Yl),o=n?.setFooter,r=n?.setDirty;p.useEffect(()=>(o?.(e),()=>o?.(null)),[o,e]),p.useEffect(()=>(r?.(t),()=>r?.(!1)),[r,t])}function xw(e){const{onSave:t,value:n,saved:o,saveLabel:r="Save",extra:a,disabled:i}=e,l=p.useRef(null);l.current===null&&(l.current={v:n});const c=!zt(n,l.current.v)&&!zt(n,o),d=p.useRef(t);d.current=t;const u=p.useMemo(()=>s.jsxs(s.Fragment,{children:[a,s.jsx(Zo,{variant:"primary",type:"button",onClick:()=>d.current(),disabled:i,children:r})]}),[a,i,r]);r1(u,c)}const ql=p.createContext(null);let a1=0;function bw({children:e}){const[t,n]=p.useState([]),o=p.useCallback((i,l)=>{const c=`modal-${++a1}`;return n(d=>[...d,{id:c,title:l?.title,titleAdornment:l?.titleAdornment,headerActions:l?.headerActions,"aria-label":l?.["aria-label"],width:l?.width,expanded:l?.expanded,content:i}]),c},[]),r=p.useCallback(i=>{n(l=>l.filter(c=>c.id!==i))},[]),a=p.useMemo(()=>({open:o,close:r}),[o,r]);return s.jsxs(ql.Provider,{value:a,children:[e,t.map((i,l)=>s.jsx(s1,{entry:i,isTop:l===t.length-1,onClose:()=>r(i.id)},i.id))]})}function yw(){const e=p.useContext(ql);if(!e)throw new Error("useModal must be used inside <ModalProvider>");return e}const Ts='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function s1({entry:e,isTop:t,onClose:n}){const o=p.useRef(null),[r,a]=p.useState(null),i=p.useRef(t);i.current=t,p.useEffect(()=>{const E=document.activeElement instanceof HTMLElement?document.activeElement:null;return()=>{if(E?.isConnected){document.documentElement.setAttribute(qo,"");try{E.focus()}finally{document.documentElement.removeAttribute(qo)}}}},[]);const l=p.useId(),c=p.useRef(!1),[d,u]=p.useState(null),[f,g]=p.useState(!1),[m,v]=p.useState(!1),b=p.useRef(null),x=p.useRef(f);x.current=f;const j=p.useRef(m);j.current=m;const $=p.useMemo(()=>({setFooter:u,setDirty:g}),[]),M=p.useCallback(()=>{if(x.current){v(!0);return}n()},[n]);return p.useEffect(()=>{function E(R){if(!(R.key!=="Escape"||!i.current)){if(j.current){R.stopPropagation(),v(!1);return}M()}}return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[M]),p.useEffect(()=>{m&&b.current?.focus()},[m]),p.useEffect(()=>{function E(R){const A=o.current;if(R.key!=="Tab"||!i.current||!A)return;const F=A.querySelectorAll(Ts),y=F[0],D=F[F.length-1];if(F.length===0){R.preventDefault();return}if(R.shiftKey){document.activeElement===y&&(R.preventDefault(),D?.focus());return}document.activeElement===D&&(R.preventDefault(),y?.focus())}return document.addEventListener("keydown",E),()=>document.removeEventListener("keydown",E)},[]),p.useEffect(()=>{m||Array.from(o.current?.querySelectorAll(Ts)??[]).find(E=>!E.matches('[role="img"]')&&!E.closest("[data-modal-adornment]"))?.focus()},[m]),s.jsx(s.Fragment,{children:Xs.createPortal(s.jsx(i1,{ref:a,[Zg]:"",onMouseDown:E=>{c.current=E.target===E.currentTarget},onMouseUp:E=>{c.current&&E.target===E.currentTarget&&M(),c.current=!1},children:s.jsxs(l1,{ref:o,role:"dialog","aria-modal":"true","aria-labelledby":e.title?l:void 0,"aria-label":e.title?void 0:e["aria-label"],$width:e.width,$expanded:e.expanded,children:[s.jsxs(c1,{children:[e.title&&s.jsxs(u1,{children:[s.jsx(f1,{id:l,children:e.title}),e.titleAdornment&&s.jsx(h1,{"data-modal-adornment":!0,children:e.titleAdornment})]}),s.jsxs(d1,{children:[e.headerActions&&s.jsx("span",{"data-modal-adornment":!0,children:e.headerActions}),s.jsx(jr,{onClick:M,"aria-label":"Close","data-tooltip":"",children:s.jsx(pi,{size:16})})]})]}),s.jsx(p1,{children:s.jsx(Qc,{children:s.jsx(Yl.Provider,{value:$,children:s.jsx(Kg.Provider,{value:r,children:e.content})})})}),d&&!m&&s.jsx(Cs,{children:d}),m&&s.jsxs(Cs,{role:"alertdialog","aria-label":"Discard unsaved changes?",children:[s.jsx(g1,{children:"Discard unsaved changes?"}),s.jsx(Zo,{variant:"ghost",type:"button",onClick:()=>v(!1),children:"Keep editing"}),s.jsx(Zo,{variant:"primary",ref:b,type:"button",onClick:()=>{v(!1),n()},children:"Discard"})]})]})}),document.body)})}const i1=w.div`
  position: fixed;
  inset: 0;
  background: color-mix(in srgb, var(--color-shadow) 72%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
`,l1=w.div`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-strong);
  border-radius: var(--radius-floating);
  min-width: min(320px, 100vw - 16px);
  max-width: ${({$width:e})=>e??"560px"};
  width: 90vw;
  /* The dvh line is the visible viewport on a phone, where vh is the height with the browser bars away. */
  max-height: 80vh;
  max-height: 80dvh;
  display: flex;
  flex-direction: column;
  box-shadow: var(--shadow-modal);
  ${({$expanded:e})=>e?`
    width: calc(100vw - 48px);
    max-width: none;
    height: calc(100vh - 48px);
    height: calc(100dvh - 48px);
    max-height: none;
  `:""}
`,c1=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--inset-modal-bar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,d1=w.div`
  display: flex;
  margin-inline-start: auto;
  align-items: center;
  gap: var(--gap-related);
  flex-shrink: 0;
`,u1=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-width: 0;
`,h1=w.span`
  display: inline-flex;
  align-items: center;
`,f1=w.h2`
  margin: 0;
  ${Or}
`,p1=w(Nr)`
  margin-inline: 0;

  [data-scroll-area-inner] {
    padding: var(--inset-modal-body);
    /* A tab strip or table inside reaches the dialog's edges, not just the body's content column. */
    --bleed-inline: var(--inset-modal-body);
    -webkit-overflow-scrolling: touch;
  }

  /* Content that asks for a minimum width (a form row, a table) must not push the body wider than a phone: it wraps or scrolls inside the dialog instead of scrolling the whole body sideways. */
  [data-scroll-area-inner] > * {
    min-width: 0;
  }
`,Cs=w.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-control-row);
  padding: var(--inset-modal-bar);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,g1=w.span`
  margin-right: auto;
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
`;export{dw as $,vy as A,Kn as B,iy as C,ey as D,A1 as E,Xf as F,P1 as G,Ay as H,jr as I,D1 as J,bw as K,q1 as L,cy as M,uy as N,ry as O,lw as P,dy as Q,oy as R,$y as S,ky as T,_y as U,K1 as V,Nr as W,Xy as X,V1 as Y,pf as Z,hy as _,yy as a,Fr as a$,Dy as a0,Gy as a1,dt as a2,zt as a3,E1 as a4,Nx as a5,ho as a6,yw as a7,r1 as a8,xw as a9,Ty as aA,Cy as aB,B1 as aC,cp as aD,H1 as aE,Qo as aF,Ly as aG,Iy as aH,Py as aI,W1 as aJ,zy as aK,Yl as aL,N1 as aM,G1 as aN,aw as aO,F1 as aP,yv as aQ,ue as aR,$d as aS,vi as aT,Rl as aU,Cf as aV,O1 as aW,Sy as aX,jy as aY,_d as aZ,xr as a_,mw as aa,kt as ab,kd as ac,Rp as ad,wy as ae,xy as af,Ky as ag,uw as ah,gy as ai,ag as aj,Pa as ak,Ft as al,ty as am,Sg as an,Er as ao,C1 as ap,Qc as aq,sy as ar,rd as as,iw as at,ow as au,I1 as av,p0 as aw,cw as ax,Z1 as ay,Ko as az,by as b,Vy as b$,ay as b0,Gg as b1,gi as b2,X1 as b3,ji as b4,vn as b5,he as b6,pr as b7,Xn as b8,Oe as b9,qy as bA,bv as bB,fw as bC,qs as bD,go as bE,Rv as bF,tw as bG,Hi as bH,Si as bI,Ri as bJ,R1 as bK,nd as bL,uo as bM,gr as bN,sw as bO,nw as bP,il as bQ,X0 as bR,Sn as bS,xg as bT,mg as bU,Mr as bV,Yy as bW,vw as bX,gw as bY,pb as bZ,qt as b_,id as ba,Se as bb,Ea as bc,Zy as bd,Ne as be,Jv as bf,Jo as bg,Xt as bh,Zn as bi,er as bj,mr as bk,Ao as bl,vr as bm,gd as bn,Rt as bo,tr as bp,Vi as bq,Zc as br,Ys as bs,L1 as bt,hw as bu,es as bv,tx as bw,pw as bx,rw as by,Ev as bz,Y1 as c,T1 as c0,Sd as c1,oi as c2,Of as c3,Ef as c4,Ud as c5,xn as c6,Jy as c7,cg as c8,qp as c9,Oy as ca,wr as cb,Fy as cc,Mf as cd,Ny as ce,Qf as cf,$a as cg,jn as ch,Md as ci,Qy as cj,Aa as ck,Zi as cl,Kg as cm,Zg as cn,Ad as co,Ed as cp,ew as cq,U1 as d,Zo as e,py as f,my as g,fy as h,pi as i,By as j,ny as k,Wy as l,Gf as m,Hy as n,Wg as o,Uy as p,t0 as q,Ry as r,Ey as s,Q1 as t,J1 as u,My as v,ly as w,z1 as x,Yf as y,gf as z};
