import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import w,{css as I,createGlobalStyle as ec,keyframes as rr}from"./ext-styled-components-DAuodqsN.js";import{r as p,R as Mn}from"./ext-react-C0MU9AHG.js";import{h as Ss,l as tc}from"./logger-2_QM1wvD.js";import{N as nc,es as ze,hv as St,eT as _t,hH as Ms,af as Fn,fA as ra,cZ as oc,ed as rc,al as Es,i6 as ln,ie as Bn,jE as ac,hG as sc,fQ as ic,eO as As,ai as lc}from"./use-command-BIk9aiaJ.js";import{Q as cc,T as dc,H as Se,l as Ut,U as ar,N as Hn,V as uc,X as hc,B as sr,Y as ir,Z as fc,_ as pc,$ as gc,a0 as Rs,a1 as mc,a2 as vc,n as xc,p as aa,a3 as bc,a4 as yc,a5 as wc,a6 as kc,a7 as $c,J as Dt,v as _c,e as Ts,K as jc,x as Cs,a8 as Sc,S as Is,a9 as Ls,E as sa,f as ia,s as ko,A as En,aa as la,ab as Mc,ac as Ec,q as Ac}from"./contributionsRead-hWPru1l8.js";import{r as Ps}from"./ext-react-dom-DVisZhm3.js";import"./use-transmissions-BcPfo7fx.js";import"./provider-patches-C_QY9U27.js";import{gridToPixels as Rc}from"./ext-ui-kit-grid-CYQFMmYG.js";const r1={colors:{text:{primary:"var(--color-text-primary)",muted:"var(--color-text-muted)",dim:"var(--color-text-dim)",faint:"var(--color-text-faint)",inverse:"var(--color-text-inverse)"},surface:{app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"},border:{subtle:"var(--color-border-subtle)",strong:"var(--color-border-strong)"},accent:{fg:"var(--color-accent-fg)",bg:"var(--color-accent-bg)"},focus:"var(--color-focus)",palette:{go1:"var(--status-go-1)",go2:"var(--status-go-2)",go3:"var(--status-go-3)",go4:"var(--status-go-4)",nogo1:"var(--status-nogo-1)",nogo2:"var(--status-nogo-2)",nogo3:"var(--status-nogo-3)",warn1:"var(--status-warn-1)",warn2:"var(--status-warn-2)",warn3:"var(--status-warn-3)",warn4:"var(--status-warn-4)",info1:"var(--status-info-1)",onFill:"var(--status-on-fill)"},tag:{blueFg:"var(--color-tag-blue-fg)",blueBg:"var(--color-tag-blue-bg)",blueBorder:"var(--color-tag-blue-border)",purpleFg:"var(--color-tag-purple-fg)",purpleBg:"var(--color-tag-purple-bg)",purpleBorder:"var(--color-tag-purple-border)",yellowFg:"var(--color-tag-yellow-fg)",yellowBg:"var(--color-tag-yellow-bg)",yellowBorder:"var(--color-tag-yellow-border)",darkBrownBg:"var(--color-tag-dark-brown-bg)",darkBrownBorder:"var(--color-tag-dark-brown-border)",cyanFg:"var(--color-tag-cyan-fg)",orangeFg:"var(--color-tag-orange-fg)",redFg:"var(--color-tag-red-fg)"},marker:{prograde:"var(--color-marker-prograde)",normal:"var(--color-marker-normal)",radial:"var(--color-marker-radial)",maneuver:"var(--color-marker-maneuver)",target:"var(--color-marker-target)"},shadow:"var(--color-shadow)",scrim:"var(--color-scrim)",imagery:{ksc:"var(--color-imagery-ksc)",launchSite:"var(--color-imagery-launch-site)",contract:"var(--color-imagery-contract)",anomaly:"var(--color-imagery-anomaly)",other:"var(--color-imagery-other)"},highlight:"var(--color-highlight)",alarm:{set:"var(--color-alarm-set)",arm:"var(--color-alarm-arm)",fire:"var(--color-alarm-fire)",notice:"var(--color-alarm-notice)",offline:"var(--color-alarm-offline)",overlay:"var(--color-alarm-overlay)"},poll:{go:"var(--color-poll-go)",noGo:"var(--color-poll-no-go)",abort:"var(--color-poll-abort)",none:"var(--color-poll-none)"},diagram:{orbitBurn:"var(--color-diagram-orbit-burn)",orbitRetro:"var(--color-diagram-orbit-retro)",atmosphereOxygen:"var(--color-diagram-atmosphere-oxygen)",atmosphereInert:"var(--color-diagram-atmosphere-inert)",encounter:"var(--color-diagram-encounter)",flyby:"var(--color-diagram-flyby)",impact:"var(--color-diagram-impact)",depthAbove:"var(--color-diagram-depth-above)",depthLevel:"var(--color-diagram-depth-level)",depthBelow:"var(--color-diagram-depth-below)",dockingMisaligned:"var(--color-diagram-docking-misaligned)",signalLive:"var(--color-diagram-signal-live)",danger:"var(--color-diagram-danger)",power:"var(--color-diagram-power)"},data:["var(--color-data-1)","var(--color-data-2)","var(--color-data-3)","var(--color-data-4)","var(--color-data-5)","var(--color-data-6)","var(--color-data-7)","var(--color-data-8)","var(--color-data-9)","var(--color-data-10)","var(--color-data-11)","var(--color-data-12)","var(--color-data-13)","var(--color-data-14)","var(--color-data-15)","var(--color-data-16)","var(--color-data-17)","var(--color-data-18)","var(--color-data-19)","var(--color-data-20)","var(--color-data-21)","var(--color-data-22)","var(--color-data-23)","var(--color-data-24)"]},typography:{family:{mono:"var(--font-family-mono)"},size:{xs:"var(--font-size-xs)",sm:"var(--font-size-sm)",base:"var(--font-size-base)",lg:"var(--font-size-lg)"},microSize:"var(--font-size-2xs)",lineHeight:{flush:"var(--line-height-flush)",tight:"var(--line-height-tight)",body:"var(--line-height-body)",prose:"var(--line-height-prose)"},weight:{semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-bold)"},iconSize:{control:"var(--icon-size-control)",standalone:"var(--icon-size-standalone)"}},radius:{regular:"var(--radius-regular)",floating:"var(--radius-floating)",displayFrame:"var(--radius-display-frame)",displayFrameAside:"var(--radius-display-frame-aside)",pill:"var(--radius-pill)",banner:"var(--radius-banner)"},space:{hair:"var(--space-hair)",2:"var(--space-2)",4:"var(--space-4)",6:"var(--space-6)",8:"var(--space-8)",10:"var(--space-10)",12:"var(--space-12)",16:"var(--space-16)",24:"var(--space-24)"},sizes:{controlHeight:"var(--control-height)",fab:"var(--fab-size)"},density:{related:{comfortable:"var(--gap-related-comfortable)",compact:"var(--gap-related-compact)",dense:"var(--gap-related-dense)",packed:"var(--gap-related-packed)"},section:{comfortable:"var(--gap-section-comfortable)",compact:"var(--gap-section-compact)"},panelGutter:"var(--gutter-panel)",screenGutter:"var(--gutter-screen)"},floating:{padding:"var(--inset-floating)"},borderWidth:{hairline:"var(--border-width-hairline)",strong:"var(--border-width-strong)"},motion:{standard:"var(--ease-standard)",emphasis:"var(--ease-emphasis)"}};function a1({children:e,layout:t="inline",...n}){return s.jsx(Cc,{$layout:t,...n,children:e})}const Tc={inline:I``,fill:I`
    width: 100%;
    height: 100%;
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: var(--inset-empty-state);
  `},Cc=w.div`
  color: var(--color-text-muted);
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.04em * var(--tracking-scale));

  ${({$layout:e})=>Tc[e]}
`,Fe={neutral:"var(--color-neutral-text)",info:"var(--color-info-text)",go:"var(--color-go-text)",caution:"var(--color-caution-text)",warn:"var(--color-warn-text)",nogo:"var(--color-nogo-text)",offline:"var(--color-offline-text)"},ue={neutral:"var(--color-neutral-mark)",info:"var(--color-info-mark)",go:"var(--color-go-mark)",caution:"var(--color-caution-mark)",warn:"var(--color-warn-mark)",nogo:"var(--color-nogo-mark)",offline:"var(--color-offline-mark)"},Wn={neutral:"var(--color-neutral-status)",info:"var(--color-info-status)",go:"var(--color-go-status)",caution:"var(--color-caution-status)",warn:"var(--color-warn-status)",nogo:"var(--color-nogo-status)",offline:"var(--color-offline-status)"},lr={neutral:"var(--color-neutral-on-status)",info:"var(--color-info-on-status)",go:"var(--color-go-on-status)",caution:"var(--color-caution-on-status)",warn:"var(--color-warn-on-status)",nogo:"var(--color-nogo-on-status)",offline:"var(--color-offline-on-status)"},fn={neutral:"neutral",info:"info",go:"nominal",caution:"caution",warn:"warning",nogo:"critical",offline:"offline"};function s1(e){return e==="neutral"?"var(--color-border-subtle)":ue[e]}function i1(e){const t=lr[e];return`
  background: ${Wn[e]};
  color: ${t};
  --color-neutral-text: ${t};
  --color-text-primary: ${t};
  --color-text-muted: ${t};
  --color-text-dim: ${t};
  --color-text-faint: ${t};
`}function Ic(){const e=dc();return{register:e.register,update:e.update,subscribe:e.subscribe,getActiveHandles:e.getSnapshot}}const oo=cc(Ic),l1=oo.Context;function Lc({children:e}){return s.jsx(oo.Provider,{children:s.jsx(Pc,{children:e})})}function Pc({children:e}){const t=oo.useStore();return s.jsx(nc.Provider,{value:t,children:e})}const cr=oo.useStore,Oc=()=>()=>{},Fc=[],ca=()=>Fc;function Nc(){const e=cr();return p.useSyncExternalStore(e?e.subscribe:Oc,e?e.getActiveHandles:ca,e?e.getActiveHandles:ca)}const rn=new WeakMap,zo=new WeakMap;function da(e){for(const t of zo.get(e)??[])t()}function Dc(e){return rn.set(e,(rn.get(e)??0)+1),da(e),()=>{rn.set(e,(rn.get(e)??1)-1),da(e)}}function Os(){const e=cr();return p.useSyncExternalStore(t=>{if(!e)return()=>{};const n=zo.get(e)??new Set;return zo.set(e,n),n.add(t),()=>n.delete(t)},()=>e!==null&&(rn.get(e)??0)>0,()=>!1)}const Ft={muted:"var(--color-text-muted)",faint:"var(--color-text-faint)"},zc={color:Ft.faint,"--color-neutral-text":Ft.faint,"--color-text-primary":Ft.faint,"--color-text-muted":Ft.faint,"--color-text-dim":Ft.faint};function c1(){return Object.entries(zc).map(([e,t])=>`${e}: ${t};`).join(`
`)}const Bc={regular:I`
    font-weight: 400;
  `,semibold:I`
    font-weight: var(--font-weight-semibold);
  `},Hc={xs:I`
    font-size: var(--font-size-compact);
  `,sm:I`
    font-size: var(--font-size-value);
  `,base:I`
    font-size: var(--font-size-prose);
  `,lg:I`
    font-size: var(--font-size-figure);
  `};function Wc({tone:e="neutral",level:t,spaced:n=!1,size:o,weight:r,children:a,...i}){return s.jsx(Uc,{$color:e==="neutral"&&t!==void 0?Ft[t]:Fe[e],$spaced:n,$size:o,$weight:r,...i,children:a})}const Uc=w.span`
  font-variant-numeric: tabular-nums;
  color: ${({$color:e})=>e};
  ${({$size:e})=>e&&Hc[e]}
  ${({$weight:e})=>e&&Bc[e]}
  ${({$spaced:e})=>e&&"margin-left: var(--gap-lead-figure);"}
`,ua=e=>Se(e),Xc=e=>e.isFinite()&&e.greaterThan(ze("s",1))?Se(ze("s",Math.round(e.in("s").valueOf())),{decimals:0}):Se(e),ct={contact:{"in-contact":()=>"In contact","loss-in":e=>`LOS in ${ua(e)}`,"back-in":e=>`No contact, back in ${ua(e)}`,none:e=>e==="unpowered"?"No contact, no electric charge aboard":"No contact"},delay:{held:e=>`${Xc(e)} signal delay`,absent:()=>"no signal path"},arrival:{expected:"Expected to arrive","likely-lost":"Likely lost"},sends:{now:()=>"Sends now",held:(e,t)=>t===void 0?`Held until ${Se(e)}`:`Held until ${Se(e)}, arrives ${Se(t)}`}};function Fs(e){const{contact:t}=e,n=t.kind==="loss-in"||t.kind==="back-in"?ct.contact[t.kind](t.seconds):t.kind==="none"?ct.contact.none(t.reason):ct.contact[t.kind](),o=e.signalDelay===void 0?ct.delay.absent():ct.delay.held(e.signalDelay),r=e.sends==="now"&&e.arrival==="expected"?ct.sends.now():e.sends==="held"&&e.heldUntilUt!==void 0?ct.sends.held(e.heldUntilUt,e.arrivesUt):ct.arrival[e.arrival];return`${n} · ${o}
${r}`}function Ns(e){if(e!==void 0)return e.arrival==="likely-lost"?"at-risk":e.sends==="held"?"held":void 0}function dt(e,t){return Se({magnitude:e,unit:t})}function Gc(e,t){const{limit:n,actual:o,unit:r}=t;if(n==null||o==null)return null;switch(e){case _t.LimitReached:{const a=Yc(t.quantity),i=`${dt(o,r)} of ${dt(n,r)}`;return t.facilityName?`the ${t.facilityName} holds ${i} ${a}`:`it holds ${i} ${a}`}case _t.AlreadyAtMaximum:return`it is already at ${t.quantity||"level"} ${dt(o,r)} of ${dt(n,r)}`;case _t.InsufficientFunds:return`it costs ${dt(Math.trunc(o),r)} and funds are ${dt(Math.trunc(n),r)}`;case _t.InsufficientScience:return`it costs ${dt(o,r)} and science is ${dt(n,r)}`;default:return null}}function Yc(e){return e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase()}function ha(e){return e&&Ms(e)?.sentence||null}function qc(e){const t=e?.trim().replace(/\.$/,"");return t||null}function jt(e){return dr(e,"refused")}function $o(e){return dr(e,"unavailable")}function fa(e){return dr(e,"likely to be refused")}function dr(e,t){const n=St(e),o=(e.breach?Gc(e.errorCode,e.breach):null)??qc(e.detail)??ha(e.reason)??ha(e.errorCode)??e.reason??e.errorCode;return n?`${n} ${t}: ${o}.`:`${t.charAt(0).toUpperCase()}${t.slice(1)}: ${o}.`}function ur(e){const n=St(e)||e.command||"The command";if(e.outcome==="refused"){const o=e.errorCode===void 0?"":Vc(jt({errorCode:e.errorCode,reason:e.reason,command:e.command,args:e.args,label:e.label,breach:e.breach,detail:e.detail}));return o?`${n} was refused: ${o}`:`${n} was refused.`}if(e.outcome==="errored"){const o=e.error?.message?.trim().replace(/\.$/,"");return o?`${n} failed: ${o}.`:`${n} failed.`}return`${n} ran.`}function Vc(e){const t=e.indexOf(": ");return t===-1?e:e.slice(t+2)}function hr(e){return`${St(e)||e.command||"The command"}: no reply. May have run.`}function Kc(e){const t=e.inFlight.filter(n=>n.predictedPhase==="overdue"||n.predictedPhase==="lost");return{unconfirmed:t,hasUnconfirmed:t.length>0||(e.losses?.length??0)>0,hasFailure:(e.undelivered?.length??0)>0||(e.failures?.length??0)>0,dismiss:e.dismiss??(()=>{})}}function Zc(e,t){const n=e===void 0||e.phase==="in-flight"||e.phase==="idle"?null:e.requestId,o=r=>(r.dispatchedAt??0)+(r.oneWaySeconds??0);return t.filter(r=>r.id!==n&&(r.predictedPhase==="awaiting-reply"||r.predictedPhase==="due")).sort((r,a)=>o(r)-o(a))}function Ds(e,t,n,o){let r=e,a=!1;for(const i of Zc(t,n)){if(i.args===void 0){if(typeof i.commandedValue=="number"){r=i.commandedValue!==0,a=!0;continue}typeof r=="boolean"&&(r=!r,a=!0);continue}const l=Bo(i.args),c=l!==void 0?l:o?.(r,i.args);c!==void 0&&(a=!0,r=c)}return a?r:void 0}function Qc(e,t,n,o=void 0,r){return e?"sent":n.some(a=>a.held===!0)?"held":Ds(o,t,n,r)===void 0?null:"modelled"}function Jc(e,t,n,o=[],r){return t!=="modelled"?e:Ds(e,n,o,r)??e}function ed(e,t){return e===void 0||e.phase==="idle"?!1:e.phase==="in-flight"?!0:e.phase!=="confirmed"&&e.phase!=="found"?!1:t.some(n=>n.id===e.requestId)}function Bo(e){if(e===null||typeof e!="object")return;const t="state"in e?e.state:"enabled"in e?e.enabled:void 0;return typeof t=="boolean"?t:void 0}function zs(e,t){switch(t){case"held":return`${e} held until contact returns`;case"sent":return`${e} sent, not yet received`;case"modelled":return`${e} shown as predicted: the command should have reached the craft, and its reply is on its way back`;default:return null}}function td(e,t,n){if(t!=="held"&&t!=="modelled")return n;const o=zs(e,t)??"";return{kind:t,caption:n===null?o:`${n.caption}. ${o}`}}const nd=5e3;function _o(e){try{return JSON.stringify(e)??""}catch{return null}}const fr="Not connected to the mod. Nothing can be sent",od=4e3,rd=8e3,ad=500,sd="its state has not been read yet",zt="SENT",Bs="Refused",Hs="No reply",Ws="Found";function Us(e,t){return e.gateFor?e.gateFor(t):e.gate}function ro({command:e,toggle:t,unavailable:n,advise:o}){const r=e.handle,a=e.members?void 0:Fn(e),i=e.options.label,[l,c]=p.useState("idle"),[d,u]=p.useState(null),[f,g]=p.useState(null),[m,v]=p.useState(!1),[x,b]=p.useState(0),[E,$]=p.useState(!1),S=p.useRef(null),M=r.streamDown===!0,R=Us(r,a),A=r.gateStopsPress===!0,F=t?.unavailable??n??(A&&o?$o({errorCode:_t.ModeUnavailable,detail:o,label:i,args:a}):null)??null,y=F===null&&t!==void 0&&(t.state===null||t.state===void 0)&&t.args(t.state)===void 0,D=F??(y?$o({errorCode:_t.ModeUnavailable,detail:sd,label:i,args:a}):null),X=R?.blocked===!0&&A||F!==null,N=R?.blocked===!0&&!A&&D===null,L=p.useRef(!0),C=p.useRef(0);p.useEffect(()=>(L.current=!0,()=>{L.current=!1}),[]);const Y=r.founds,ee=p.useRef(null),pe=p.useRef(Y?.length??0);p.useEffect(()=>{const oe=Y?.length??0,je=oe>pe.current;pe.current=oe;const J=Y?.[oe-1],Ae=ee.current;if(!je||!J||Ae===null)return;const Ve=J.label!==void 0&&J.label!==""&&Ae.label!==void 0&&J.label!==Ae.label,it=J.args!==void 0&&Ae.args!==void 0&&JSON.stringify(J.args)!==JSON.stringify(Ae.args);Ve||it||(ee.current=null,g(J),u(null),c("found"))},[Y]),p.useEffect(()=>{if(l!=="armed")return;const oe=setTimeout(()=>c("idle"),od);return()=>clearTimeout(oe)},[l]),p.useEffect(()=>{if(l!=="refused"&&l!=="lost"&&l!=="found")return;const oe=setTimeout(()=>{c("idle"),u(null),ee.current=null,g(null)},rd);return()=>clearTimeout(oe)},[l]);const K=p.useRef(null);p.useEffect(()=>{if(x===0)return;const oe=setTimeout(()=>v(!1),ad);return()=>clearTimeout(oe)},[x]);const xe=p.useCallback((oe=e)=>{const je=oe.members?void 0:Fn(oe),J=oe.options.label,Ae=C.current+1;C.current=Ae,ee.current=null,S.current=null,c("idle"),u(null),v(!0),b(ve=>ve+1),$(!0);const Ve=(ve,be)=>{K.current?.seq===Ae&&(K.current=null),!(!L.current||C.current!==Ae)&&(u(be),c(ve),$(!1),ve!=="idle"&&v(!1))},it=ve=>({errorCode:ve.errorCode,reason:ve.reason,command:ve.command,args:ve.args,label:ve.label??J,breach:ve.breach,detail:ve.detail}),nt=oe.options;let bt;if(oe.members){const ve=oe.members.map(be=>({...be,options:{...be.options,onRejected:Gt=>{be.options.onRejected?.(Gt);const Ke=ra(Gt);Ke.kind==="refused"&&be.options.onRefused?.(jt({...it(Ke),label:Ke.label??be.options.label}))}}}));bt=oc(ve,oe.set??{}).then(be=>be.failed>0?Promise.reject(be.firstError):void 0)}else nt.before?.(je),bt=oe.handle.dangerouslySendWithoutInput(je,J||nt.topic?{label:J,topic:nt.topic}:void 0);bt.then(ve=>{Ve("idle",null),nt.onConfirmed?.(ve)},ve=>{const be=ra(ve);if(oe.members||(nt.onRejected?.(ve),be.kind==="refused"&&nt.onRefused?.(jt(it(be)))),be.kind==="lost"){ee.current={args:je,label:J},Ve("lost",null);return}if(be.kind!=="refused"){Ve("idle",null);return}Ve("refused",it(be))})},[e]),{hasUnconfirmed:se,hasFailure:we}=Kc(r),q=r.status,ce=E&&q?.phase==="in-flight"&&q.accepted!==!0&&(S.current===null||S.current===q.requestId),ke=m||ce;p.useEffect(()=>{E&&S.current===null&&q?.phase==="in-flight"&&(S.current=q.requestId),K.current!==null&&q?.phase==="in-flight"&&q.accepted===!0&&S.current===q.requestId&&(K.current=null)},[E,q]);const _=t?r.inFlight.filter(t.rows??(()=>!0)):[],P=t?Qc(ke,q,_,t.state,t.modelled):null,V=t?Jc(t.state,P,q,_,t.modelled):void 0,ge=rc(),$e=p.useRef(void 0),ie=p.useRef(void 0),[qe,Be]=p.useState(null),_e=q?.phase==="confirmed"?q.requestId:null;p.useEffect(()=>{if(_e===null)return;const oe=setTimeout(()=>Be(_e),nd);return()=>clearTimeout(oe)},[_e]);const We=p.useRef(null);t!==void 0&&P==="modelled"&&q!==void 0&&q.phase!=="idle"&&$e.current!==void 0&&V===$e.current&&(We.current=q.requestId);const U=t!==void 0&&_e!==null&&We.current===_e&&P!=="modelled"&&_e!==null&&_e!==qe&&$e.current!==void 0&&t.state===ie.current?$e.current:V,me=(ed(q,r.inFlight)||q?.phase==="confirmed"&&$e.current!==void 0&&t?.state===ie.current)&&$e.current!==void 0?$e.current:U,Ne=p.useRef(me);Ne.current=me;const et=p.useCallback(oe=>{if(M||X)return;if(t){const J=t.args(Ne.current);if(J===void 0)return;$e.current=Bo(J),ie.current=t.state,$e.current!==void 0&&(Ne.current=$e.current),xe({...e,args:J});return}if(l==="refused"||l==="lost"||l==="found"){u(null),g(null),ee.current=null,c("idle");return}if(oe){if(ke)return;if(l!=="armed"){Te.current=_o(a),Mt.current=ge,c("armed");return}}const je=_o(a);je!==null&&K.current?.key===je||(xe(),K.current=je===null?null:{key:je,seq:C.current})},[l,ke,M,X,xe,a,t,e,ge]),Te=p.useRef(null),Mt=p.useRef(ge);p.useEffect(()=>{l==="armed"&&(_o(a)!==Te.current||ge!==Mt.current)&&c("idle")},[l,a,ge]);const Ee=l==="refused"||l==="lost"||l==="found"?l:ke?"sent":X?"blocked":l,tt=Ee==="blocked"||D!==null?null:N&&R?fa({...R,label:R.label??i,args:R.args??a}):o?fa({errorCode:_t.ModeUnavailable,detail:o,label:i,args:a}):null;return{phase:Ee,isSent:Ee==="sent",isArmed:Ee==="armed",isRefused:Ee==="refused",isLost:Ee==="lost",isFound:Ee==="found",isBlocked:Ee==="blocked",isOffline:M&&Ee!=="sent",isUnavailable:D!==null,isAdvised:tt!==null,adviceText:tt,command:e,refusalText:d?jt(d):D!==null?D:Ee==="blocked"&&R?$o({...R,label:R.label??i,args:R.args??a}):null,foundText:f?ur(f):null,lossText:Ee==="lost"?hr({args:a,label:i}):null,pressWith:oe=>{M||($e.current=Bo(Fn(oe)),ie.current=t?.state,xe(oe))},toggleView:t?{shown:U,on:typeof U=="number"?U>0:U===!0,word:P==="sent"?t.sentWord??zt:t.word(U),reserve:[...t.words,t.sentWord??zt],confirmation:P,unavailable:D,marking:td(t.name,P,t.marking??null),sentence:zs(t.name,P)}:null,hasUnconfirmed:se,hasFailure:we,press:et}}function id({command:e,unavailable:t,advise:n}){const o=ro({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},unavailable:t,advise:n}),r=Gs(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return Xs(o,a,r,i=>{if(a)return;const l=e.toArgs(i);l!==void 0&&o.pressWith(Es(e.handle,l,e.options))},t??null)}function ld({command:e,unavailable:t,advise:n}){const o=ro({command:e,unavailable:t,advise:n}),r=Gs(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return Xs(o,a,r,()=>{a||o.press(!1)},t??null)}function Xs(e,t,n,o,r){const a=e.command.handle,i=e.isBlocked&&!e.isUnavailable,l=e.isSent?zt:e.isRefused?Bs:e.isLost?Hs:e.isFound?Ws:null,c=a.sendStatus,d=c===void 0?void 0:Fs(c),u=e.foundText??e.refusalText??(e.isLost?e.lossText:null),f=u??(e.isSent?"Sent, not yet received":e.isOffline?fr:r??([e.adviceText,d].filter(Boolean).join(`
`)||void 0));return{control:e,send:o,word:l,tip:f??void 0,inert:t,edge:{"data-command-edge":i?"blocked":e.isLost||e.isRefused||e.hasUnconfirmed||e.hasFailure?"warn":void 0,"data-command-phase":e.phase,"data-stream":e.isOffline?"down":void 0,"data-predicted":i?void 0:Ns(c)??(e.isAdvised?"at-risk":void 0),"aria-disabled":t?!0:void 0},announce:n?null:u??(e.isSent?"Sent, not yet received":null)}}function Gs(e){return Os()&&e.command.handle.railed===!0}const Ys=I`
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
`,cd=I`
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
`,Xt=I`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,bn=I`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
`,dd=I`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,at=w.span`
  ${dd}
`;function xt({children:e,"aria-label":t,visuallyHidden:n=!1,additionsOnly:o=!1,assertive:r=!1,as:a="span",className:i}){const c={role:n?void 0:r?"alert":"status","aria-live":r?"assertive":"polite","aria-atomic":o?"false":"true","aria-label":t,className:i,"data-live-region":""};return n?s.jsx(at,{as:a,...c,children:e}):p.createElement(a,c,e)}const Ho="data-restoring-focus",ud=120,hd=48,fd=600,pd=120,jo=new Set,pa=e=>e.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function yn(e){return qs(e,"below")}function qs(e,t){const[n,o]=p.useState(null),[r,a]=p.useState(!1),[i,l]=p.useState(!1),[c,d]=p.useState(!1),[u,f]=p.useState(!1),[g,m]=p.useState(!1),v=p.useRef(null),x=p.useRef(null),b=p.useRef(null),E=p.useRef(!1),$=p.useRef(!1),S=p.useRef(null),M=p.useRef(null),R=e!=null&&e!==""?e:null,A=n!==null&&(r||i||c||u||g),F=p.useCallback(()=>{S.current!==null&&clearTimeout(S.current),S.current=null,M.current!==null&&clearTimeout(M.current),M.current=null},[]),y=p.useCallback(()=>{F(),o(null),a(!1),l(!1),d(!1),f(!1),m(!1),E.current=!1},[F]);p.useEffect(()=>{const N=x.current;if(!A||N===null)return;const L={anchor:N,close:y};for(const C of jo)if(C.anchor!==N&&(C.anchor.contains(N)&&C.close(),N.contains(C.anchor))){y();return}return jo.add(L),()=>{jo.delete(L)}},[A,y]),p.useEffect(()=>{if(!u)return;const N=()=>{const C=document.getSelection(),Y=C!==null&&!C.isCollapsed&&b.current?.contains(C.anchorNode)===!0;!E.current&&!Y&&f(!1)},L=()=>{E.current=!1,N()};return document.addEventListener("pointerup",L),document.addEventListener("selectionchange",N),()=>{document.removeEventListener("pointerup",L),document.removeEventListener("selectionchange",N)}},[u]),p.useEffect(()=>{if(!g)return;const N=L=>{const C=L.target;C instanceof Node&&(v.current?.contains(C)||b.current?.contains(C)||y())};return document.addEventListener("pointerdown",N,!0),()=>document.removeEventListener("pointerdown",N,!0)},[g,y]);const D=p.useCallback(()=>{F(),S.current=setTimeout(()=>{S.current=null,a(!1),d(!1)},pd)},[F]);if(p.useEffect(()=>F,[F]),p.useEffect(()=>{if(n!==null)return window.addEventListener("scroll",y,!0),window.addEventListener("resize",y),()=>{window.removeEventListener("scroll",y,!0),window.removeEventListener("resize",y)}},[n,y]),p.useEffect(()=>{if(!A||R===null)return;const N=L=>{L.key==="Escape"&&(L.stopPropagation(),y())};return document.addEventListener("keydown",N,!0),()=>document.removeEventListener("keydown",N,!0)},[A,R,y]),R===null)return{anchor:{},tip:null};const X=N=>{x.current=N;const L=N.getBoundingClientRect();o({top:L.bottom,left:L.left,above:t==="above"?L.top>=hd:window.innerHeight-L.bottom<ud,anchorTop:L.top})};return{anchor:{"data-tooltip":R,onPointerEnter:N=>{if(N.pointerType==="touch")return;F();const L=N.currentTarget;M.current=setTimeout(()=>{M.current=null,X(L),a(!0)},fd)},onPointerLeave:D,onPointerDown:N=>{$.current=!0,N.pointerType!=="touch"&&y()},onPointerUp:N=>{if($.current=!1,N.pointerType==="touch"){if(g){y();return}v.current=N.currentTarget,X(N.currentTarget),m(!0)}},onFocus:N=>{$.current||document.documentElement.hasAttribute(Ho)||(X(N.currentTarget),l(!0))},onBlur:()=>{l(!1),!r&&!c&&!g&&o(null)}},tip:A?Ps.createPortal(s.jsx(gd,{ref:b,at:n,text:R,onPress:()=>{E.current=!0,f(!0)},onPointerEnter:()=>{F(),d(!0)},onPointerLeave:D}),document.body):null}}const gd=p.forwardRef(function({at:t,text:n,onPress:o,onPointerEnter:r,onPointerLeave:a},i){const l=t.above?{bottom:window.innerHeight-t.anchorTop}:{top:t.top};return s.jsx(vd,{ref:i,"aria-hidden":"true","data-tooltip-tip":"","data-above":t.above?"":void 0,onPointerEnter:r,onPointerLeave:a,onPointerDown:c=>{c.stopPropagation(),o()},onPointerUp:c=>c.stopPropagation(),onClick:c=>c.stopPropagation(),style:{...l,left:t.left,"--tip-left":`${t.left}px`},children:n})});function Ct(e,t){return(...n)=>{typeof e=="function"&&e(...n),t?.(...n)}}function Me({text:e,children:t,focusable:n=!1,announce:o=!0,placement:r="below"}){const{anchor:a,tip:i}=qs(e,r);if(e==null||e==="")return s.jsx(s.Fragment,{children:t});const l=t.props,c=l["aria-label"],d=!o||typeof c=="string"&&pa(c).includes(pa(e));return s.jsxs(s.Fragment,{children:[p.cloneElement(t,{"data-tooltip":e,onPointerEnter:Ct(l.onPointerEnter,a.onPointerEnter),onPointerLeave:Ct(l.onPointerLeave,a.onPointerLeave),onPointerDown:Ct(l.onPointerDown,a.onPointerDown),onPointerUp:Ct(l.onPointerUp,a.onPointerUp),onFocus:Ct(l.onFocus,a.onFocus),onBlur:Ct(l.onBlur,a.onBlur),"aria-description":d?l["aria-description"]:e,tabIndex:n?l.tabIndex??0:l.tabIndex}),i,n&&s.jsx(md,{})]})}const md=ec`
  [data-tooltip][tabindex]:not(button, a, input, select, textarea, summary):focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,vd=w.div`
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
`;function xd(e){return e==="neutral"?"go":e}const Un=e=>I`
  background: ${Wn[e]};
  border-color: ${Wn[e]};
  color: ${lr[e]};
`,bd=e=>I`
  border-color: ${ue[e]};
  color: ${Fe[e]};
`,ga={default:I`
    background: var(--color-surface-raised);
    border-color: var(--color-border-strong);
    color: var(--color-text-primary);
  `,ghost:I`
    background: none;
    border-color: var(--color-border-strong);
    /* Clears 4.5:1 on the app background. */
    color: var(--color-text-muted);
  `},yd=I`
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
`,wd=I`
  @media (pointer: coarse) {
    padding: 0;
  }
`;function kd(e,t){return e==="text"?yd:e==="primary"?Un(t):t==="neutral"?ga[e]:I`
    ${ga[e]}
    ${bd(t)}
  `}const $d=I`
  @media (hover: hover) {
    &:hover:not(:disabled):not([aria-disabled="true"]) {
      border-color: var(--color-text-faint);
      color: var(--color-text-primary);
    }
  }
`,_d={sm:I`
    font-size: var(--font-size-caption);
    padding: var(--inset-control-small);
  `,md:I`
    font-size: var(--font-size-compact);
    padding: var(--inset-control);
  `},jd=I`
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
`,Vs=w.button`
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

  ${({$size:e})=>_d[e]}
  ${({$variant:e,$tone:t})=>kd(e,t)}
  ${({$pressed:e,$tone:t})=>e?Un(xd(t)):""}

  ${({$variant:e,$pressed:t})=>e==="primary"||e==="text"||t?"":$d}
  ${Xt}
  &[data-held-button] {
    position: relative;
  }

  ${jd}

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

  ${({$variant:e})=>e==="text"?wd:""}
`,pr=w.button`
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
    ${Un("go")}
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
    ${Un("go")}
  }
  ${Xt}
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
`;function Ks(e){let t="";return p.Children.forEach(e,n=>{if(typeof n=="string"||typeof n=="number"){t+=String(n);return}p.isValidElement(n)&&(t+=Ks(n.props.children))}),t.replace(/\s+/g," ").trim()}function Zs({label:e,children:t,disabledReason:n}){return Sd({label:e,children:t,disabledReason:n})}function Sd({label:e,children:t,disabledReason:n}){const o=e!==void 0&&e!==""&&e!==Ks(t)?e:null;return n!==void 0&&n!==""?o===null?n:`${o}: ${n}`:o}function Qs(e,t){return e===!0&&t!==void 0&&t!==""}function Js(e){e.preventDefault(),e.stopPropagation()}function ei(e,t,n){return t===null||e.props["data-tooltip"]!==void 0?e:s.jsx(Me,{text:t,announce:n,children:e})}const d1=p.forwardRef(function(t,n){if(t.command)return s.jsx(Md,{...t,command:t.command,ref:n});const{command:o,unavailable:r,...a}=t;return s.jsx(ti,{...a,ref:n})}),Md=p.forwardRef(function({command:t,unavailable:n,onClick:o,...r},a){const i=ld({command:t,unavailable:n});return s.jsxs(s.Fragment,{children:[s.jsx(Me,{text:i.tip,children:s.jsx(ti,{...r,...i.edge,ref:a,word:i.word,onClick:l=>{i.inert||(i.send(),o?.(l))}})}),s.jsx(xt,{visuallyHidden:!0,children:i.announce})]})}),ti=p.forwardRef(function({label:t,icon:n,type:o,word:r,...a},i){return s.jsx(Ed,{ref:i,type:o??"button","aria-label":t,...a,children:s.jsx(ni,{label:t,icon:n,word:r})})}),Ed=w.button`
  ${cd}
`;function ni({label:e,icon:t,word:n}){const o=p.useRef(null),r=p.useRef(null),[a,i]=p.useState(!0);return p.useLayoutEffect(()=>{const l=o.current,c=r.current;if(!l||!c)return;const d=()=>{i(c.scrollWidth<=l.clientWidth)};if(d(),typeof ResizeObserver>"u")return;const u=new ResizeObserver(d);return u.observe(l),u.observe(c),()=>u.disconnect()},[]),s.jsxs(Ad,{ref:o,children:[s.jsx(Rd,{ref:r,"aria-hidden":"true",children:e}),a?s.jsx(Td,{"aria-hidden":"true",$hidden:!!n,children:e}):s.jsx(Id,{"aria-hidden":"true","data-fit-label-icon":"",children:t}),a&&n?s.jsx(Cd,{"aria-hidden":"true",children:n}):null]})}const Ad=w.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Shrinks to what the parent allows, so an overlong label is detected rather than overflowing its cell. */
  min-width: 0;
  width: 100%;
`,Rd=w.span`
  position: absolute;
  left: 0;
  top: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
`,Td=w.span`
  /* nowrap, so a label that does not fit overflows and the measurement stays honest. */
  white-space: nowrap;
  ${({$hidden:e})=>e?"visibility: hidden;":""}
`,Cd=w.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  pointer-events: none;
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Id=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oi=(...e)=>e.filter((t,n,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ld=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pd=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,o)=>o?o.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ma=e=>{const t=Pd(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var So={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Od=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},Fd=p.createContext({}),Nd=()=>p.useContext(Fd),Dd=p.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:o,className:r="",children:a,iconNode:i,...l},c)=>{const{size:d=24,strokeWidth:u=2,absoluteStrokeWidth:f=!1,color:g="currentColor",className:m=""}=Nd()??{},v=o??f?Number(n??u)*24/Number(t??d):n??u;return p.createElement("svg",{ref:c,...So,width:t??d??So.width,height:t??d??So.height,stroke:e??g,strokeWidth:v,className:oi("lucide",m,r),...!a&&!Od(l)&&{"aria-hidden":"true"},...l},[...i.map(([x,b])=>p.createElement(x,b)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=(e,t)=>{const n=p.forwardRef(({className:o,...r},a)=>p.createElement(Dd,{ref:a,iconNode:t,className:oi(`lucide-${Ld(ma(e))}`,`lucide-${e}`,o),...r}));return n.displayName=ma(e),n};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zd=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],Bd=B("arrow-down-to-line",zd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hd=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Wd=B("arrow-down",Hd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ud=[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]],Xd=B("arrow-left-right",Ud);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gd=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Yd=B("arrow-left",Gd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qd=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Vd=B("arrow-right",qd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=[["path",{d:"M5 3h14",key:"7usisc"}],["path",{d:"m18 13-6-6-6 6",key:"1kf1n9"}],["path",{d:"M12 7v14",key:"1akyts"}]],Zd=B("arrow-up-to-line",Kd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qd=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],Jd=B("arrow-up",Qd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eu=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],tu=B("bell",eu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nu=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],ou=B("check",nu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ru=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],au=B("chevron-down",ru);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const su=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],iu=B("chevron-left",su);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lu=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],cu=B("chevron-right",lu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const du=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],uu=B("chevron-up",du);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]],fu=B("columns-2",hu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pu=[["rect",{width:"14",height:"8",x:"5",y:"2",rx:"2",key:"wc9tft"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",key:"w68u3i"}],["path",{d:"M6 18h2",key:"rwmk9e"}],["path",{d:"M12 18h6",key:"aqd8w3"}]],gu=B("computer",pu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mu=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],vu=B("corner-down-left",mu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xu=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],bu=B("database",xu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yu=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],wu=B("ellipsis",yu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ku=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],$u=B("file-text",ku);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _u=[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"19",cy:"5",r:"1",key:"w8mnmm"}],["circle",{cx:"5",cy:"5",r:"1",key:"lttvr7"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}],["circle",{cx:"19",cy:"19",r:"1",key:"shf9b7"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]],ju=B("grip",_u);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Su=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Mu=B("heart",Su);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Au=B("history",Eu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ru=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],Tu=B("house",Ru);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cu=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Iu=B("info",Cu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lu=[["path",{d:"M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z",key:"jg2n2t"}],["path",{d:"M6 15v-2",key:"gd6mvg"}],["path",{d:"M12 15V9",key:"8c7uyn"}],["circle",{cx:"12",cy:"6",r:"3",key:"1gm2ql"}]],Pu=B("joystick",Lu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ou=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Fu=B("layers",Ou);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nu=[["path",{d:"M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5",key:"1fkcox"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5",key:"10m8kw"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Du=B("lightbulb-off",Nu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Bu=B("lightbulb",zu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hu=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Wu=B("lock",Hu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uu=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],Xu=B("maximize",Uu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Yu=B("menu",Gu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qu=[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]],Vu=B("microscope",qu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],Zu=B("minimize",Ku);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qu=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],Ju=B("pause",Qu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],th=B("pencil",eh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],oh=B("play",nh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rh=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],ah=B("plus",rh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],ih=B("radio",sh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lh=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],ch=B("rectangle-horizontal",lh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dh=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],uh=B("rectangle-vertical",dh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hh=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",key:"u4xsad"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",key:"676m9"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",key:"92ym6u"}]],fh=B("rocket",hh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ph=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],gh=B("rotate-ccw",ph);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mh=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],vh=B("rotate-cw",mh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xh=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],bh=B("route",xh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 12h18",key:"1i2n21"}]],wh=B("rows-2",yh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=[["path",{d:"M4 10a7.31 7.31 0 0 0 10 10Z",key:"1fzpp3"}],["path",{d:"m9 15 3-3",key:"88sc13"}],["path",{d:"M17 13a6 6 0 0 0-6-6",key:"15cc6u"}],["path",{d:"M21 13A10 10 0 0 0 11 3",key:"11nf8s"}]],$h=B("satellite-dish",kh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _h=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",key:"dzhfyz"}],["path",{d:"M16.5 7.5 19 5",key:"1ltcjm"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",key:"nfoymv"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",key:"nv9zqy"}]],jh=B("satellite",_h);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Mh=B("save",Sh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Ah=B("settings",Eh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],Th=B("square",Rh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ch=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Ih=B("star",Ch);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lh=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Ph=B("trash-2",Lh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oh=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],Fh=B("undo-2",Oh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Dh=B("volume-2",Nh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Bh=B("volume-x",zh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],Wh=B("wrench",Hh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uh=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Xh=B("x",Uh),Gh="var(--icon-size-control)",Yh={strokeWidth:1.8,"aria-hidden":!0};function H(e,t){const n=p.forwardRef(({label:o,size:r=Gh,style:a,...i},l)=>{const c=typeof r=="number"?{size:r,style:a}:{style:{width:r,height:r,...a}},d=o?{role:"img","aria-label":o,"aria-hidden":!1}:{};return s.jsx(e,{...Yh,...t,...d,...i,...c,ref:l})});return n.displayName=e.displayName??e.name,n}const u1=H(ju),h1=H(bh),f1=H(fh),p1=H(wu),g1=H(Pu),m1=H(Au),v1=H(Tu),x1=H(Iu),b1=H(Wu),y1=H(ih),w1=H(Dh),k1=H(Bh),$1=H(tu),_1=H(Fu),j1=H(Ah),S1=H(jh),M1=H($h),E1=H(Xu),A1=H(Zu),R1=H(bu),T1=H(gu),C1=H($u),I1=H(ah,{strokeWidth:2.4}),ri=H(Xh),L1=H(th),P1=H(Mh),O1=H(Ph),F1=H(ou),qh=H(Ih),N1=H(Mu),D1=H(Yu),Vh=H(Vu),z1=H(oh),B1=H(Ju),H1=H(Th),W1=H(uu),U1=H(au),X1=H(iu),G1=H(cu),Y1=H(Yd),q1=H(Xd),V1=H(Jd),K1=H(Vd),Z1=H(Wd),Q1=H(Zd),J1=H(Bd),ey=H(Fh),ty=H(vh),ny=H(gh),oy=H(fu),ry=H(ch),ay=H(wh),sy=H(uh),ai=H(vu),Kh=B("space-helmet",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M10.5 8h3a3.5 3.5 0 0 1 0 7h-3a3.5 3.5 0 0 1 0-7z",key:"visor"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),Zh=B("space-helmet-visor-up",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M8 7.5C9.5 5 14.5 5 16 7.5",key:"visor"}],["circle",{cx:"12",cy:"12.5",r:"2",fill:"currentColor",key:"face"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),iy=H(Kh),ly=H(Zh),cy=H(Wh),dy=H(Bu),uy=H(Du),gr="max(0.075em, 1.25px)",fe={current:{shape:"ring",glyph:"○",color:"var(--color-elsewhere-mark)",cssVar:"--color-elsewhere-mark",fallback:"rgb(170 156 255)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:5},held:{shape:"square",glyph:"■",color:"var(--color-warn-mark)",cssVar:"--color-warn-mark",fallback:"rgb(217 161 59)",domSize:"max(0.3em, 4px)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:4},modelled:{shape:"triangle",glyph:"▲",color:"var(--color-modelled-mark)",cssVar:"--color-modelled-mark",fallback:"rgb(138 180 248)",domSize:"max(calc(0.3em + 1px), 5px)",hollowDomSize:"max(calc(0.3em + 3px), 7px)",canvasRadius:5}},Wo=fe.held.domSize,Uo=fe.modelled.domSize,Qh=I`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Wo} + 0.14em);
  }
`,Jh=I`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Uo} + 0.14em);
  }
`;function ef(e){return I`
    &::after {
      content: "";
      display: inline-block;
      width: calc(${fe[e].hollowDomSize} + 0.14em);
    }
  `}function si(e,t=!1){return t?ef(e):e==="current"?null:e==="modelled"?Jh:Qh}const tf=w.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Wo};
  height: ${Wo};
  background: ${fe.held.color};
`,nf=w.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Uo};
  height: ${Uo};
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  background: ${fe.modelled.color};
`,mr=e=>I`
  position: absolute;
  right: 0;
  top: 0;
  width: ${fe[e].hollowDomSize};
  height: ${fe[e].hollowDomSize};
`,of=w.span`
  ${mr("current")}
  border: ${gr} solid ${fe.current.color};
  border-radius: var(--radius-circle);
`,rf=w.span`
  ${mr("held")}
  border: ${gr} solid ${fe.held.color};
`,af=w.span`
  ${mr("modelled")}
  --stroke: ${gr};
  background: ${fe.modelled.color};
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
`,sf={current:of,held:rf,modelled:af};function ii({kind:e,elsewhere:t=!1}){if(e==="current"&&!t)return null;const n=t?sf[e]:e==="modelled"?nf:tf;return s.jsx(n,{"aria-hidden":"true","data-held-mark":"","data-reckoning-mark":e,"data-elsewhere":t?"":void 0})}const lf=w.span`
  position: relative;
  white-space: nowrap;
  ${({$kind:e,$elsewhere:t})=>si(e??"held",t)}
`;function Xo({caption:e,kind:t="held",elsewhere:n=!1,children:o,...r}){const{anchor:a,tip:i}=yn(e);return s.jsxs(lf,{$kind:t,$elsewhere:n,...r,...a,children:[o,s.jsx(ii,{kind:t,elsewhere:n}),e!==null&&s.jsxs(at,{"data-unit-currency":"",children:[", ",e]}),i]})}const cf=w(Xo)`
  position: static;

  &::after {
    content: none;
  }

  & > [data-held-mark] {
    top: 3px;
    right: 3px;
  }
`,li=p.forwardRef(function({variant:t="default",tone:n,size:o="md",pressed:r,predictedOutcome:a,disabledReason:i,marked:l,type:c="button",...d},u){const f=Qs(d.disabled,i),g=Zs({label:d["aria-label"],children:d.children,disabledReason:f?i:void 0}),{disabled:m,onClick:v,children:x,...b}=d;return ei(s.jsx(Vs,{ref:u,$variant:t,$tone:n??(t==="primary"?"go":"neutral"),$size:o,$pressed:r===!0,"aria-pressed":r,"data-predicted":a,"data-held-button":l?"":void 0,...b,disabled:f?void 0:m,...f?{"aria-disabled":!0}:{},onClick:f?Js:v,type:c,children:l?s.jsx(cf,{kind:l.kind,caption:l.caption,children:x}):x}),g,f)}),df=w.span`
  display: inline-grid;
  justify-items: center;
`,uf=w.span`
  grid-area: 1 / 1;
`,hf=w.span`
  grid-area: 1 / 1;
  visibility: hidden;

  &::before {
    content: attr(data-word);
  }
`;function ff({shown:e,reserve:t}){return s.jsxs(df,{children:[[...new Set(t)].map(n=>s.jsx(hf,{"data-word":n,"aria-hidden":"true"},n)),s.jsx(uf,{children:e})]})}function wn(e){return"press"in e&&typeof e.press=="function"}function pf(e){return"kind"in e?e:Es(e,void 0)}function gf(e){const{command:t,unavailable:n,advise:o,...r}=e;return wn(t)?s.jsx(vr,{...r,control:t}):s.jsx(ci,{...r,command:t,unavailable:n,advise:o})}function mf(e){const{command:t,unavailable:n,advise:o,...r}=e;return wn(t)?s.jsx(vr,{...r,glyph:!0,control:t}):s.jsx(ci,{...r,glyph:!0,command:t,unavailable:n,advise:o})}function ci({command:e,unavailable:t,advise:n,...o}){const r=ro({command:pf(e),unavailable:t,advise:n});return s.jsx(vr,{...o,control:r})}function vr({control:e,glyph:t=!1,children:n,confirmLabel:o,refusedLabel:r=Bs,lostLabel:a=Hs,foundLabel:i=Ws,confirmAriaLabel:l,sentAriaLabel:c,blockedAriaLabel:d,pressed:u,variant:f="default",tone:g="neutral",icon:m,confirmIcon:v,onPressReady:x,size:b="md",confirmTone:E="go",tip:$,"aria-label":S,...M}){const{phase:R,isSent:A,isArmed:F,isRefused:y,isLost:D,isFound:X,isBlocked:N,isUnavailable:L,isAdvised:C,adviceText:Y,isOffline:ee,refusalText:pe,foundText:K,lossText:xe,hasUnconfirmed:se,hasFailure:we,press:q,command:ce}=e,ke=ce.handle,_=ce.members?void 0:Fn(ce),P=ce.options.label,V=o!==void 0,ge=P?`${P} sent, not yet received`:"Sent, not yet received";p.useEffect(()=>{if(x)return x(()=>q(V)),()=>x(null)},[x,q,V]);const ie=t?A?s.jsx(ai,{"aria-hidden":"true"}):F?v??m??n:n:A?zt:y?r:D?a:X?i:F?o:n,qe=m!==void 0&&typeof ie=="string",_e=qe?s.jsx(ni,{label:ie,icon:F?v??m:m}):!t&&!qe&&typeof ie=="string"&&ie!==n?s.jsx(yf,{children:ie}):ie,We=[o,zt,r,a,i],He=!t&&m===void 0&&typeof n=="string"&&We.every(J=>J===void 0||typeof J=="string"),U=We.filter(J=>J!==void 0).reduce((J,Ae)=>Ae.length>J.length?Ae:J,zt),me=Os()&&ke.railed===!0?null:y?pe:D?xe:X?K:A?ge:null,Ne=u===!0||F||y,et=bf({restTone:f==="primary"?g:"neutral",filled:Ne,isRefused:y,isFound:X,isArmed:F,confirmTone:E,tone:g}),Te=N&&!L,Mt=Te?t?"blocked":void 0:D||t&&(y||se||we)?"warn":void 0,Ee=t?$f:kf,tt=ke.sendStatus,oe=[$,Y,tt===void 0?null:Fs(tt)].filter(Boolean).join(`
`),je=ee?[$,fr].filter(Boolean).join(`
`):oe||void 0;return s.jsxs(s.Fragment,{children:[s.jsx(Me,{text:K??pe??xe??(A?ge:je),children:s.jsx(Ee,{type:"button","data-command-edge":Mt,$tone:et,$variant:f,$fit:qe,$size:b,$pressed:Ne,$armed:F,$blocked:Te,"aria-pressed":u,"aria-disabled":N||ee||void 0,"data-unconfirmed":se?"true":void 0,"data-failed":we?"true":void 0,"data-command-phase":R,"data-stream":ee?"down":void 0,"data-predicted":Te?void 0:Ns(tt)??(C?"at-risk":void 0),"data-gate":Te?"blocked":C?"advised":Us(ke,_)?.undetermined?"undetermined":void 0,"aria-label":(y?pe??void 0:D?xe??void 0:X?K??S:N?d??S:A?c??ge:F?l:S)??(qe?ie:void 0),onClick:()=>q(o!==void 0),"data-rest-label":He?n:void 0,"data-armed-label":He?U:void 0,...M,children:He?s.jsx(wf,{children:_e}):_e})}),s.jsx(xt,{visuallyHidden:!0,children:me})]})}function hy(e){const{command:t,...n}=e;return wn(t)?s.jsx(xr,{...n,control:t}):s.jsx(di,{...n,command:t})}function vf(e){const{command:t,...n}=e;return wn(t)?s.jsx(xr,{...n,glyph:!0,control:t}):s.jsx(di,{...n,glyph:!0,command:t})}function di({command:e,state:t,name:n,unavailable:o,advise:r,children:a,sentWord:i,rows:l,modelled:c,marking:d,glyph:u,...f}){const g=v=>typeof a=="function"?a(v):typeof a=="string"?a:"",m=ro({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},toggle:{state:t,name:n??"",word:g,words:[...new Set([g(!0),g(!1)])],sentWord:i,rows:l,modelled:c,marking:d,unavailable:o,args:v=>v==null?void 0:e.toArgs(!(typeof v=="number"?v>0:v))},advise:r});return s.jsx(xr,{...f,glyph:u,control:m})}function xf(e,t){const{isOffline:n,isRefused:o,isLost:r,isBlocked:a,isUnavailable:i,isAdvised:l,adviceText:c,refusalText:d,lossText:u,toggleView:f,hasUnconfirmed:g,hasFailure:m}=e,v=f?.sentence??null,x=f?.confirmation==="held"||f?.confirmation==="modelled",b=n?fr:a&&!i||o?d:r?u:((x?null:v)??[t,c].filter(Boolean).join(`
`))||void 0,S=a&&!i?"blocked":o||r||g||m?"warn":void 0,M=(f?.unavailable??null)!==null||a,R=f?.unavailable??(a?d:null);return{markCarriesIt:x,toggleTip:b,edge:S,predicted:l?"at-risk":void 0,stream:n?"down":void 0,cannotPress:M,cannotPressReason:R}}function xr({control:e,glyph:t=!1,tone:n="go",size:o="md",icon:r,tip:a,"aria-label":i,...l}){const{phase:c,isOffline:d,isAdvised:u,toggleView:f,press:g}=e;if(!f)return null;const{marking:m,sentence:v}=f,{markCarriesIt:x,toggleTip:b,edge:E,cannotPress:$,cannotPressReason:S}=xf(e,a);return s.jsxs(s.Fragment,{children:[s.jsx(Me,{text:b,children:t?s.jsx(pr,{type:"button","aria-pressed":f.on,"aria-disabled":$||void 0,"aria-label":i,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":E,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...l,children:f.confirmation==="sent"?s.jsx(ai,{"aria-hidden":"true"}):r}):s.jsx(li,{type:"button",size:o,tone:f.on?n:void 0,pressed:f.on,"aria-pressed":f.on,disabled:$||void 0,disabledReason:S??void 0,marked:m,"aria-label":i,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":E,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...l,children:r!==void 0&&f.confirmation!=="sent"?r:s.jsx(ff,{shown:f.word,reserve:f.reserve})})}),s.jsx(xt,{visuallyHidden:!0,children:x?"":v??""})]})}function bf(e){return e.filled?e.isRefused?"warn":e.isFound?"neutral":e.isArmed?e.confirmTone:e.tone:e.restTone}const ui=rr`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.65; }
`,yf=w.span`
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`,wf=w.span`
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
`,kf=w(Vs)`
  letter-spacing: calc(0.04em * var(--tracking-scale));

  /* Shrinks below its word so the word can be measured and give way to the icon. */
  ${({$fit:e})=>e?"min-width: 0;":""}

  ${({$armed:e})=>e&&I`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${ui} 1s var(--ease-emphasis) infinite;
      }
    `}

  &:disabled {
    opacity: 0.5;
  }

  /* Dimmed toward the muted text token rather than faded, so the refusal reason stays readable; the warn border says the game refused. */
  ${({$blocked:e})=>e&&I`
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
`,$f=w(pr)`
  ${({$armed:e})=>e&&I`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${ui} 1s var(--ease-emphasis) infinite;
      }
    `}
  ${({$blocked:e})=>e&&I`
      opacity: 0.5;
      cursor: help;
    `}
`,Go=p.forwardRef(function(t,n){return t.command!==void 0?s.jsx(gf,{...t}):s.jsx(li,{ref:n,...t})}),fy=w.button`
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
  ${Xt}
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,hi=p.forwardRef(function(t,n){const o=p.useId();if(t.command!==void 0){const{command:$}=t;if("kind"in $&&$.kind==="value"?!0:wn($)&&$.toggleView!==null){const{children:M,...R}=t;return s.jsx(vf,{...R,icon:M})}return s.jsx(mf,{...t})}const{pressed:r,disabledReason:a,mark:i,shortcut:l,command:c,...d}=t,u=Qs(d.disabled,a),f=Zs({label:d["aria-label"],children:d.children,disabledReason:u?a:void 0}),g=f!==null&&l!==void 0&&!u?`${f} (${l})`:f,m=g!==null&&i&&!u?`${g}: ${i.label}`:g,{disabled:v,onClick:x,children:b,...E}=d;return ei(s.jsxs(pr,{ref:n,"aria-pressed":r,...E,disabled:u?void 0:v,...u?{"aria-disabled":!0}:{},...i?{"aria-describedby":o}:{},onClick:u?Js:x,children:[b,i?s.jsxs(s.Fragment,{children:[s.jsx(_f,{"data-kind":i.kind,"aria-hidden":"true"}),s.jsx(jf,{id:o,children:i.label})]}):null]}),m,u)}),br=p.forwardRef(function(t,n){return s.jsx(hi,{ref:n,...t})}),py=hi,_f=w.span`
  position: absolute;
  top: 1px;
  right: 1px;
  width: 8px;
  height: 8px;
  border-radius: var(--radius-pill);
  pointer-events: none;
  background: ${ue.info};
  &[data-kind="ring"] {
    background: transparent;
    border: 1.5px solid ${ue.info};
  }
`,jf=w.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,gy=w.div`
  display: flex;
  flex-direction: column;
  gap: ${({$boxed:e})=>e?"var(--gap-form-field-boxed)":"var(--gap-form-field)"};
  ${({$boxed:e})=>e?`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  padding: var(--inset-form-box);
`:""}
`,Sf=w.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,my=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-field-label-inline);
`,Mf=w.label`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,vy=w.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,xy=w.div`
  display: flex;
  gap: var(--gap-control-row);
  align-items: center;
`,yr=I`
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

  ${Xt}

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
`,Ef=w.input`
  ${yr}
  width: 100%;
  ${Ys}
  &[data-command-phase] {
    /* Room for the word of a command inside the field, at its end. */
    padding-inline-end: 8ch;
  }
`,by=p.forwardRef(function(t,n){if(t.command)return s.jsx(Tf,{...t,command:t.command,forwardedRef:n});const{fit:o,...r}=t;return s.jsx(fi,{ref:n,$fit:o===!0,...r})}),fi=w.select`
  ${yr}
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
  ${Ys}
  &[data-command-phase] {
    /* Room for the word inside the field, past the chevron. */
    padding-inline-end: calc(var(--inset-field-select-end) + 8ch);
  }

  @media (pointer: coarse) {
    padding-inline-end: var(--inset-field-select-end);
  }
`,Af=w.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--inset-field-select-end);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Rf=w.div`
  position: relative;
  width: 100%;
`;function Tf({command:e,value:t,unavailable:n,forwardedRef:o,children:r,...a}){const i=id({command:e,unavailable:n}),[l,c]=p.useState(null),d=i.control.isSent;return p.useEffect(()=>{d||c(null)},[d]),s.jsx(Me,{text:i.tip,children:s.jsxs(Rf,{children:[s.jsx(fi,{...a,ref:o,value:l??t,...i.edge,onChange:u=>{i.inert||(c(u.target.value),i.send(u.target.value))},children:r}),s.jsx(Af,{"aria-hidden":"true",children:i.word}),s.jsx(xt,{visuallyHidden:!0,children:i.announce})]})})}const yy=w.textarea`
  ${yr}
  width: 100%;
  resize: vertical;
`;function Cf(e){if(e===void 0)return null;const{value:t}=ar(e.magnitude,e.unit);return t===Hn?null:t}function pi(e,t){const n=Cf(t);return n===null?e:`${e}, as of ${n}`}const wr="modelled to SCET";function If(e){if(!(e==null||e.state!=="observed")&&e.value!==void 0&&e.reckoning.status==="available"&&e.reckoning.beyondReceived)return e.reckoning.modelled}function va(e){return Bn(e.value)||ln(e.value)?{shown:e.value,held:!1,mark:null,isStatic:Bn(e.value),isDeterministic:ln(e.value),caption:null}:{shown:e.value,held:e.value!==void 0,mark:e.value!==void 0?"held":null,isStatic:!1,isDeterministic:!1,caption:e.value===void 0?null:pi(Ut(e.grade),e.asOfUt)}}function ao(e,t={}){if(typeof e!="object"||e===null||!("state"in e))return{shown:e,held:!1,mark:null,isStatic:Bn(e),isDeterministic:ln(e),caption:null,band:null};const n=e.reckoning.status==="available"?e.reckoning.band??null:null;if(t.drawsReckoning&&e.reckoning.status==="available"&&(e.state==="observed"||e.state==="held")&&!ln(e.value)){const o=e.reckoning.modelled;if(e.state==="held"){const a=va(e),i=e.value===void 0,l=a.held||i,c=a.caption??(i?"":null);return{...a,shown:o,held:l,mark:l?"modelled":null,caption:c===null?null:c===""?"modelled":`${c}, modelled`,band:n}}const r=e.reckoning.beyondReceived;return{shown:o,held:r,mark:r?"modelled":null,isStatic:!1,isDeterministic:!1,caption:r?wr:null,band:n}}return e.state==="observed"?{shown:e.value,held:!1,mark:null,isStatic:Bn(e.value),isDeterministic:ln(e.value),caption:null,band:n}:e.state==="held"?{...va(e),band:n}:{shown:null,held:!1,mark:null,isStatic:!1,isDeterministic:!1,caption:null,band:null}}function gi(e){return{"data-figure":e.shown==null?void 0:e.isStatic?"static":e.isDeterministic?"deterministic":"","data-held":e.held?"":void 0,"data-reckoned":e.held?e.mark??"held":void 0}}function Lf(e,t=!1){if(e==null)return null;if(e.state==="observed")return t||e.reckoning.status==="available"&&e.reckoning.beyondReceived?{kind:"modelled",caption:wr}:null;if(e.state==="held"){const n=pi(Ut(e.grade),e.asOfUt);return t||e.reckoning.status==="available"?{kind:"modelled",caption:`${n}, modelled`}:{kind:"held",caption:n}}return null}function wy(e){return e===void 0?null:typeof e!="string"?Lf(e):{kind:"held",caption:Ut(e)}}function kr(e){if(e!==void 0)return typeof e=="string"?e:e.state==="held"?e.grade??"held":void 0}function ky(e,t){const n=kr(t);return n===void 0?e:{state:"held",value:e,grade:n,asOfUt:typeof t=="object"?t.asOfUt:void 0,reckoning:{status:"none"}}}function mi(e){return/^(?:T[+−-]|[−-])/.exec(e)?.[0]??""}function vi({words:e,children:t}){return s.jsxs(s.Fragment,{children:[s.jsx("span",{"aria-hidden":"true",children:t}),s.jsx(at,{"data-unit-word":"",children:e})]})}function $r(e){return{readsAsOne:(t,n)=>e(t)===e(n)}}function $y(e={}){return $r(t=>Se(t,e))}const Pf=.01;function _y({wraps:e=!1}={}){const t=n=>e?n-Math.floor(n):Math.min(1,Math.max(0,n));return{readsAsOne(n,o){const r=Math.abs(t(n)-t(o));return(e?Math.min(r,1-r):r)<=Pf}}}function xi(e,t,n){const o=Array.isArray(t)?t:[t];return e==null?o.length>0:o.some(r=>!n.readsAsOne(e,r))}function _r({value:e,clock:t=!1,precise:n=!1}){const o=typeof e=="number"?void 0:e,r=b=>typeof b=="number"?b:b.magnitude,a=b=>hc(r(b),{ms:n,sign:t}),i=o!=null&&"state"in o?o:void 0,l=If(i);if(i?.value!==void 0&&l!==void 0)return xi(i.value,l,$r(a))?s.jsx(Xo,{"data-held":"",kind:"modelled",caption:`${wr}, last received ${a(i.value)}`,children:a(l)}):s.jsx(s.Fragment,{children:a(i.value)});const c=ao(o,{drawsReckoning:!0}),{shown:d,held:u,mark:f,caption:g}=c,m=typeof e=="number"?e:d;if(m==null)return Hn;const v=a(m),x=gi({...c,shown:m});if(!u){const b=uc(r(m)),E=s.jsx("span",{"data-figure":x["data-figure"],children:v});return b===void 0?E:s.jsx(Me,{text:b,announce:!1,children:s.jsx("span",{children:s.jsx(vi,{words:`${mi(v)}${b}`,children:E})})})}return s.jsx(Xo,{...x,kind:f??"held",caption:g,children:v})}const xa={left:!1,right:!1};function Of(e){const[t,n]=p.useState(xa),o=p.useRef(xa);return p.useEffect(()=>{if(!e)return;const r=()=>{const l=e.scrollLeft>1,c=e.scrollLeft+e.clientWidth<e.scrollWidth-1;o.current.left===l&&o.current.right===c||(o.current={left:l,right:c},n(o.current))};r(),e.addEventListener("scroll",r,{passive:!0});const a=typeof ResizeObserver>"u"?null:new ResizeObserver(r);a?.observe(e);for(const l of Array.from(e.children))a?.observe(l);const i=new MutationObserver(()=>{for(const l of Array.from(e.children))a?.observe(l);r()});return i.observe(e,{childList:!0}),()=>{e.removeEventListener("scroll",r),a?.disconnect(),i.disconnect()}},[e]),t}const ba=w.div`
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
`;function so(e){const t=p.useRef(null),[n,o]=p.useState(e),[r,a]=p.useState(null);return p.useEffect(()=>{t.current!==r&&a(t.current)}),p.useEffect(()=>{if(!r||typeof ResizeObserver>"u")return;const i=new ResizeObserver(l=>{for(const c of l)c.contentRect.width>0&&c.contentRect.height>0&&o({w:Math.floor(c.contentRect.width),h:Math.floor(c.contentRect.height)})});return i.observe(r),()=>i.disconnect()},[r]),{ref:t,size:n}}const Ff='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function bi(e){const t=e.closest("[data-panel-rail-frame], [data-command-list]");if(!t)return;const n=[...t.querySelectorAll("[data-dismiss]")],o=n.indexOf(e),r=n[o+1]??n[o-1];if(r&&r!==e){r.focus();return}const a=t.closest("[data-panel-rail-frame]"),i=a?a.parentElement?.querySelector("[data-panel-body]"):t.closest("[data-panel-body]");if(!i)return;const l=[...i.querySelectorAll(Ff)].find(c=>c!==e);if(l){l.focus();return}i.hasAttribute("tabindex")||i.setAttribute("tabindex","-1"),i.focus()}const pn=700;function jr(e){const t=e.trim().split(/\s+/).filter(Boolean);return((t.length>1?t[t.length-1]:t[0]??"").replace(/[^a-zA-Z0-9]/g,"")||e).slice(0,4).toUpperCase()}const io={"in-transit":1/6,"awaiting-reply":1/2,due:2/3,overdue:2/3,lost:2/3};function yi(e){const t=e.reachEtaSeconds;if(e.hold&&t!==null&&t>0)return Nf(e.hold);const n=wi(e);if(t===null||n===null)return io[e.predictedPhase];const o=n-t,r=e.replyEtaSeconds===null?1/3:2/3;return Math.max(0,Math.min(r,o/(3*n)))}function ya(e){const t=wi(e);return t===null?0:Math.max(0,(1-yi(e))*3*t)}function Nf(e){return Math.max(0,Math.min(1,e.outbound))/3}function wi(e){const t=e.reachEtaSeconds,n=e.replyEtaSeconds;return t!==null&&n!==null&&n>t?n-t:n===null&&e.oneWaySeconds!=null&&e.oneWaySeconds>0?e.oneWaySeconds:null}function ki(e){return Df(e).map(t=>({id:t.id,label:t.label||t.command,etaSeconds:t.predictedPhase==="in-transit"?t.reachEtaSeconds:t.replyEtaSeconds,phase:t.predictedPhase,progress:t.settling==="confirmed"?1:yi(t),glyph:t.glyph??jr(t.label||t.command),...t.held?{held:!0}:{},...t.settling?{settling:t.settling,settleSeconds:t.settleSeconds??0}:{},...t.direction==="telemetry"?{flow:"inbound"}:{}}))}function Df(e){return e.some(t=>t.dispatchedAt!==void 0)?e.map((t,n)=>({item:t,index:n})).sort((t,n)=>(t.item.dispatchedAt??Number.NEGATIVE_INFINITY)-(n.item.dispatchedAt??Number.NEGATIVE_INFINITY)||t.index-n.index).map(({item:t})=>t):e}function jy({oneWaySeconds:e,canQueue:t,alwaysBadge:n=!1}){return e===null||sc(e)!=="shown"?"none":n||ic({oneWaySeconds:ze("s",e)})==="live"?"badge":t?"strip":"none"}const zf={"in-transit":"↑","awaiting-reply":"↓",due:"↓",overdue:"!",lost:"?"},Bf={"in-transit":"in transit","awaiting-reply":"awaiting reply",due:"due",overdue:"overdue",lost:"unconfirmed"};function gn(e){return e.waiting?"waiting for a path":Bf[e.phase]}function Hf(e){return e.flow==="inbound"&&e.phase==="in-transit"?"↓":zf[e.phase]}const lo=new Set(["overdue","lost"]),Wf=180,Uf=96;function $i(e){return Se(ze("s",Math.max(0,e)))}function Xf(e){let t=null;for(const n of e)n.etaSeconds!==null&&(t===null||n.etaSeconds<t)&&(t=n.etaSeconds);return t}const Gf=1;function Sr(e){const t=ac(),n=p.useRef(t);n.current=t;const[o,r]=p.useState(e),a=p.useRef({eta:e,ut:Mo(t)}),i=p.useRef(e);return p.useEffect(()=>{const l=a.current.eta;(l===null!=(e===null)||l!==null&&e!==null&&Math.abs(e-l)>=Gf)&&(a.current={eta:e,ut:Mo(n.current)},i.current=e,r(e))},[e]),p.useEffect(()=>{const l=setInterval(()=>{const{eta:c,ut:d}=a.current;if(c===null)return;const u=Mo(n.current);if(u===void 0)return;if(d===void 0){a.current={eta:c,ut:u};return}if(u<d){const g=i.current??c;a.current={eta:g,ut:u};return}const f=Math.max(0,c-(u-d));i.current=f,r(f)},1e3);return()=>clearInterval(l)},[]),o}function Mo(e){const t=e?.utNowEstimate();return t!==void 0&&Number.isFinite(t)?t:void 0}function Yf({items:e,mode:t,density:n="auto",orientation:o="column","aria-label":r="In-flight commands",variant:a="inline",onDismiss:i}){const{ref:l,size:c}=so({w:320,h:0}),d=a==="rail"||a==="expanded"?e:e.filter(f=>!f.settling);if(a==="rail")return d.length===0?null:s.jsx(qf,{items:d,"aria-label":r});if(a==="expanded")return d.length===0?null:s.jsx(ap,{items:d,"aria-label":r,onDismiss:i});const u=n!=="auto"?n:c.w>=Wf?"full":c.w>=Uf?"compact":"badge";return d.length===0?null:u==="badge"?s.jsx(Vf,{ref:l,items:d,mode:t,"aria-label":r}):s.jsx(Mi,{ref:l,role:"list","aria-label":r,"data-mode":t,"data-density":u,$row:o==="row",children:d.map(f=>s.jsx(Kf,{item:f,$compact:u==="compact"},f.id))})}const mt=8,_i=1/3;function qf({items:e,"aria-label":t}){const n=e.filter(o=>!o.settling);return s.jsx(Zf,{role:"img","aria-label":`${t}: ${n.length} in flight`,children:e.map(o=>{const r=Math.max(0,Math.min(1,o.progress??io[o.phase]));return s.jsx(Si,{...o.settling?{"data-role":"settling","data-settling":o.settling}:{"data-role":"glow","data-phase":o.phase,...o.held?{"data-held":""}:{}},$settling:o.settling,style:{"--dot-colour":ji(o),"--dot-progress":r,"--settle-seconds":o.settleSeconds??0}},o.id)})})}const Vf=function({ref:t,items:n,mode:o,"aria-label":r}){const a=Sr(Xf(n)),i=n.some(c=>lo.has(c.phase)),l=a===null?`${n.length} in flight`:`${n.length} in flight, next in ${$i(a)}`;return s.jsx(Me,{text:n.map(c=>c.label).join(`
`),focusable:!0,children:s.jsx(Mi,{ref:t,role:"group","aria-label":`${r}: ${l}`,"data-mode":o,"data-density":"badge",$row:!1,children:s.jsxs(Ei,{$phase:i?"overdue":"in-transit",children:[s.jsx(Ai,{"aria-hidden":"true",$pulse:!i,children:"↑"}),s.jsxs(Ri,{children:[n.length,a!==null&&s.jsxs(s.Fragment,{children:[" · ",s.jsx(_r,{value:Math.max(0,a)})]})]})]})})})};function Kf({item:e,$compact:t}){const n=Sr(e.etaSeconds),o=lo.has(e.phase),r=n===null?`${e.label}, ${gn(e)}`:`${e.label}, ${$i(n)}`;return s.jsxs(Ei,{$phase:e.phase,role:"listitem",...t?{"aria-label":r,title:r}:{},children:[s.jsx(Ai,{"aria-hidden":"true",$pulse:!o,$inherit:o,children:Hf(e)}),!t&&s.jsx(fp,{children:e.label}),s.jsx(Ri,{children:n===null?gn(e):s.jsx(_r,{value:Math.max(0,n)})})]})}const Xn=rr`
  from { opacity: 1; }
  to { opacity: 0; }
`,Zf=w.div`
  position: relative;
  display: block;
  width: 100%;
  height: 16px;
  /* Clips the part of each dot above the strip, whatever box holds it. */
  overflow: hidden;
`,Qf=14;function Jf(e,t,n){const o=Math.min(Qf,(n-mt)/Math.max(1,t)),r=Math.ceil(e/2)*(e%2===1?1:-1),a=n/2+r*o;return Math.max(0,Math.min(n-mt,a-mt/2))}function wa({items:e,height:t}){return s.jsx(np,{role:"group","aria-label":"Commands on the rail",style:{height:t},children:e.map((n,o)=>{const r=Math.max(0,Math.min(1,n.progress??io[n.phase]));return s.jsx(Me,{text:n.settling?null:`${n.label}, ${gn(n)}`,announce:!1,focusable:!n.settling,children:s.jsx(Si,{...n.settling?{"data-role":"settling","data-settling":n.settling,"aria-hidden":!0}:{role:"img","aria-label":`${n.label}, ${gn(n)}`,"data-role":"glow","data-phase":n.phase,...n.held?{"data-held":""}:{}},"data-lane":o,$settling:n.settling,$lane:!0,style:{"--dot-colour":ji(n),"--dot-progress":r,"--settle-seconds":n.settleSeconds??0,"--lane-top":`${Jf(o,e.length,t)}px`}})},n.id)})})}function ji(e){return e.settling==="confirmed"?"var(--color-accent-fg)":e.held||e.settling==="failed"||lo.has(e.phase)?ue.warn:"var(--color-accent-fg)"}const ep=e=>e==="confirmed"?I`
        transition: left var(--settle-time) var(--ease-linear);
        animation: ${Xn} ${pn}ms var(--ease-standard) var(--settle-time) forwards;
      `:e==="failed"?I`
          animation: ${Xn} ${pn}ms var(--ease-standard) forwards;
        `:null,tp=rr`
  from { top: ${-mt*(1-_i)}px; }
  to { top: var(--lane-top); }
`,np=w.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`,Si=w.span`
  position: absolute;
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  top: ${-mt*(1-_i)}px;
  /* The dot's own width is kept inside the strip, so it is whole at both ends. */
  left: calc((100% - ${mt}px) * var(--dot-progress));
  width: ${mt}px;
  height: ${mt}px;
  border-radius: var(--radius-circle);
  background: var(--dot-colour);
  box-shadow:
    0 0 6px 2px color-mix(in srgb, var(--dot-colour) 60%, transparent),
    0 0 14px 4px color-mix(in srgb, var(--dot-colour) 25%, transparent);

  ${({$lane:e,$settling:t})=>e&&I`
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
    ${({$settling:e})=>ep(e)}
    ${({$lane:e,$settling:t})=>e&&!t&&I`
        animation: ${tp} var(--duration-base) var(--ease-entrance);
      `}
  }
`,op=54,cn=5,rp=3,Mr=op-8-cn,Gn=60,ka={"in-transit":"var(--color-accent-fg)","awaiting-reply":"var(--color-accent-fg)",due:"var(--color-accent-fg)",overdue:ue.warn,lost:ue.warn};function ap({items:e,"aria-label":t,onDismiss:n}){const[o,r]=p.useState(null),a=Of(o),i=a.left||a.right;return s.jsxs(ip,{"data-command-list":"",children:[s.jsx(lp,{ref:r,role:"list","aria-label":t,...i?{tabIndex:0,"data-scrolls":""}:{},children:e.map(l=>s.jsx(sp,{item:l,onDismiss:n},l.id))}),s.jsx(ba,{$position:"left",$visible:a.left}),s.jsx(ba,{$position:"right",$visible:a.right})]})}function sp({item:e,onDismiss:t}){const n=e.glyph??jr(e.label),o=e.settling==="confirmed"?ka["awaiting-reply"]:e.held||e.settling==="failed"?ue.warn:ka[e.phase],r=Math.max(0,Math.min(1,(e.progress??io[e.phase])*1.5)),a=lo.has(e.phase)&&!!t&&!e.settling,i=`${e.label}, ${gn(e)}`;return s.jsxs(cp,{role:"listitem","aria-label":i,...e.settling?{"data-settling":e.settling,"aria-hidden":!0}:{"data-phase":e.phase,...e.held?{"data-held":""}:{}},$settling:e.settling,style:{color:o,"--settle-seconds":e.settleSeconds??0},children:[s.jsx(Me,{text:a?`Dismiss ${e.label}`:i,announce:!1,children:s.jsxs(dp,{as:a?"button":"div",...a?{type:"button","data-dismiss":"",onClick:l=>{bi(l.currentTarget),t?.(e.id)},"aria-label":`Dismiss ${e.label}`}:{"aria-hidden":!0},children:[s.jsx("span",{className:"glyph","aria-hidden":"true",children:n}),a&&s.jsx("span",{className:"dismiss","aria-hidden":"true",children:"✕"})]})}),s.jsx(up,{children:s.jsx("span",{className:"fill",style:{"--fill-ratio":r}})})]})}const ip=w.div.attrs({role:"group"})`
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
    ${Mr}px + ${cn}px + (var(--queue-tile-inset) * 2)
  );
  border-radius: var(--queue-panel-radius);
  background: color-mix(in srgb, var(--color-surface-raised) 68%, transparent);
  backdrop-filter: blur(6px);
  overflow: hidden;
  /* Holds the overflow glows over the row's edges. */
  position: relative;
`,lp=w.div`
  display: flex;
  flex-direction: row;
  /* Centred on the cross axis so both margins match; the main axis fills from the start, so a short queue reads as started. */
  align-items: center;
  justify-content: flex-start;
  gap: ${rp}px;
  width: 100%;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  /* Native scrollbar hidden: the edge glows show scroll state. */
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  ${bn}
`,cp=w.div`
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  display: flex;
  flex: 0 0 auto;
  flex-direction: row;
  min-width: 0;
  min-height: 0;

  @media (prefers-reduced-motion: no-preference) {
    ${({$settling:e})=>e==="confirmed"?I`
            animation: ${Xn} ${pn}ms var(--ease-standard)
              var(--settle-time) forwards;
            .fill {
              transition:
                height var(--settle-time) var(--ease-linear),
                width var(--settle-time) var(--ease-linear);
            }
          `:e==="failed"?I`
              animation: ${Xn} ${pn}ms var(--ease-standard) forwards;
            `:null}
  }

  @container (min-width: ${Gn}px) {
    flex-direction: column;
  }
`,dp=w.div`
  --s: ${Mr}px;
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

  @container (min-width: ${Gn}px) {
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
`,up=w.div`
  --s: ${Mr}px;
  position: relative;
  flex: 0 0 ${cn}px;
  width: ${cn}px;
  height: var(--s);
  overflow: hidden;
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid currentColor;
  border-radius: 0 var(--radius-regular) var(--radius-regular) 0;

  @container (min-width: ${Gn}px) {
    width: var(--s);
    height: ${cn}px;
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
  @container (min-width: ${Gn}px) {
    .fill {
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: calc(var(--fill-ratio, 0) * 100%);
      height: auto;
    }
  }
`,Mi=w.div`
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
`,hp={"in-transit":I`
    color: var(--color-text-primary);
  `,"awaiting-reply":I`
    color: var(--color-text-muted);
  `,due:I`
    color: var(--color-text-muted);
  `,overdue:I`
    color: ${Fe.warn};
  `,lost:I`
    color: ${Fe.warn};
  `},Ei=w.div`
  display: flex;
  align-items: baseline;
  gap: var(--gap-command-row);

  ${({$phase:e})=>hp[e]}
`,Ai=w.span`
  flex: 0 0 auto;
  color: ${({$inherit:e})=>e?"inherit":"var(--color-accent-fg)"};

  ${({$pulse:e})=>e&&I`
      @media (prefers-reduced-motion: no-preference) {
        animation: in-flight-list-pulse 1.6s var(--ease-emphasis) infinite;
      }
    `}

  @keyframes in-flight-list-pulse {
    50% {
      opacity: 0.35;
    }
  }
`,fp=w.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Ri=w.span`
  flex: 0 0 auto;
`,pp="Awaiting first signal";function Sy({expectedIn:e}){const t=e??0,n=Number.isFinite(t)&&t>0;return s.jsxs(s.Fragment,{children:[pp,n&&Ss()&&s.jsx(gp,{total:t})]})}function gp({total:e}){return s.jsx(mp,{seconds:Sr(e)??0})}function mp({seconds:e}){return e>0?s.jsxs(s.Fragment,{children:[" ",s.jsx(Wc,{level:"muted",children:s.jsx(_r,{value:Math.ceil(e)})})]}):null}const Er=e=>I`
  --fit-box: ${e};
`,vp=e=>I`
  --fit-mask: ${e};
`;function Ti(e){return e==="go"||e==="info"?"caution":e}function Yn({tone:e,size:t="md",live:n=!1,report:o,held:r,children:a,...i}){const l=kr(r),c=l===void 0?e:Ti(e),d=c===void 0||c==="neutral"?void 0:c,u=o?.label??(typeof a=="string"?a:"");sr(o?{id:o.id,severity:d??"go",label:u}:null);const f=n?{role:"status","aria-live":"polite"}:{},g=l===void 0?null:Ut(l),m=Reflect.get(i,"data-tooltip")!==void 0,{anchor:v,tip:x}=yn(m?null:g);return s.jsxs(s.Fragment,{children:[s.jsxs(wp,{$severity:d,$size:t,...f,...v,...i,children:[a,g!==null&&s.jsxs(s.Fragment,{children:[s.jsx(kp,{"aria-hidden":"true","data-held-mark":""}),s.jsxs(at,{"data-unit-currency":"",children:[", ",g]})]})]}),x]})}const xp=I`
  background: var(--color-surface-raised);
  border-color: var(--color-border-subtle);
  color: var(--color-text-muted);
`,bp={go:I`
    background: transparent;
    border-color: ${ue.go};
    color: ${Fe.go};
  `,info:I`
    background: transparent;
    border-color: ${ue.info};
    color: ${Fe.info};
    box-shadow: 0 0 4px 0 color-mix(in srgb, ${ue.info} 40%, transparent);
  `,caution:I`
    background: transparent;
    border-color: ${ue.caution};
    color: ${Fe.caution};
    box-shadow: 0 0 5px 0 color-mix(in srgb, ${ue.caution} 45%, transparent);
  `,warn:I`
    background: transparent;
    border-color: ${ue.warn};
    color: ${Fe.warn};
    box-shadow: 0 0 6px 1px color-mix(in srgb, ${ue.warn} 55%, transparent);
  `,nogo:I`
    background: transparent;
    border-color: ${ue.nogo};
    color: ${Fe.nogo};
    box-shadow: 0 0 8px 2px color-mix(in srgb, ${ue.nogo} 65%, transparent);
  `,offline:I`
    background: transparent;
    border-color: ${ue.offline};
    color: ${Fe.offline};
  `},yp={sm:I`
    font-size: var(--font-size-caption);
    padding: var(--inset-chip);
  `,md:I`
    font-size: var(--font-size-compact);
    padding: var(--inset-chip-roomy);
  `},wp=w.span`
  display: inline-block;
  position: relative;
  /* Sized by its own text, never stretched to a taller flex sibling. */
  align-self: center;
  ${Er("badge")}
  border: var(--border-width-hairline) solid;
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  white-space: nowrap;

  border-radius: var(--radius-pill);

  ${({$size:e})=>yp[e]}
  ${({$severity:e})=>e===void 0?xp:bp[e]}
`,kp=w.span`
  position: absolute;
  top: 0;
  right: 0;
  width: ${fe.held.domSize};
  height: ${fe.held.domSize};
  transform: translate(45%, -45%);
  background: ${fe.held.color};
  box-shadow: 0 0 0 1px var(--color-surface-panel);
  pointer-events: none;
`,$p={},_p={byKey:new Map,unaddressed:void 0,separate:!1};function $a(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals}function jp(e,t){if(e.separate!==t.separate||!$a(e.unaddressed,t.unaddressed)||e.byKey.size!==t.byKey.size)return!1;for(const[n,o]of e.byKey)if(!$a(o,t.byKey.get(n)))return!1;return!0}function Sp(e,t,n,o){const r=new Map;e!==void 0&&r.set(ir(e),n);for(const[a,i]of Object.entries(t??{}))i!==void 0&&r.set(gc(a),i);return{byKey:r,unaddressed:e===void 0&&t===void 0?n:void 0,separate:o}}function Mp(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals&&e.durationUnits===t.durationUnits}function Ep(e,t){return e!==void 0&&e.reading===t.reading&&e.unit===t.unit&&e.position?.base===t.position?.base&&e.position?.rung===t.position?.rung}function Ap(){const e=new Set,t=new Set;return{family:e,subscribe(n){return t.add(n),()=>{t.delete(n)}},sweep(n){const o=[...e].sort((a,i)=>a.depth-i.depth);let r=!1;for(const a of o)a.resettle(n)&&(r=!0);if(r)for(const a of t)a()}}}function Rp(e){const t=new Map,n=new Map,o=new Set,r=e?.root??Ap();let a=_p;const i=c=>{let d;for(const u of c){const f=u.position;f!==void 0&&(d===void 0||f.base>d.base)&&(d=f)}return d?.rung},l={root:r,depth:e===void 0?0:e.depth+1,hold(c,d,u){const f=t.get(c);if(u===void 0)f!==void 0&&(f.delete(d),f.size===0&&t.delete(c));else{if(Ep(f?.get(d),u))return;f===void 0?t.set(c,new Map([[d,u]])):f.set(d,u)}e===void 0?r.sweep(c):e.hold(c,d,u)},settled:c=>n.get(c),readsAsOneFigure:c=>o.has(c),setPolicy(c){if(!jp(a,c)){a=c;for(const d of t.keys())r.sweep(d)}},resettle(c){const d=[...t.get(c)?.values()??[]],u=e?.settled(c),f=a.byKey.get(c)??a.unaddressed??$p,g=f.format??u?.format??i(d),m=f.as??u?.as,v=a.separate?vc(d,{format:g,as:m}):void 0,x=f.decimals??(a.separate?v:u?.decimals),b=f.decimals!==void 0?void 0:a.separate?v===void 0?void 0:mc(v):u?.durationUnits,E=g===void 0&&m===void 0&&x===void 0&&b===void 0?void 0:{...g!==void 0&&{format:g},...m!==void 0&&{as:m},...x!==void 0&&{decimals:x},...b!==void 0&&{durationUnits:b}},$=a.separate&&Rs(d,{format:g,as:m,decimals:x,durationUnits:b}),S=$!==o.has(c);return $?o.add(c):o.delete(c),Mp(n.get(c),E)?S:(E===void 0?n.delete(c):n.set(c,E),!0)},attach(){r.family.add(l);for(const c of t.keys())r.sweep(c)},detach(){r.family.delete(l)}};return r.family.add(l),l}const Ar={root:{family:new Set,subscribe:()=>()=>{},sweep:()=>{}},depth:0,hold:()=>{},settled:()=>{},readsAsOneFigure:()=>!1,setPolicy:()=>{},resettle:()=>!1,attach:()=>{},detach:()=>{}},mn=p.createContext(Ar);function Tp(){return p.useContext(mn)!==Ar}function My({children:e,of:t,pins:n,format:o,as:r,decimals:a,separate:i=!1}){const l=p.useContext(mn),[c]=p.useState(()=>Rp(l===Ar?void 0:l));return p.useLayoutEffect(()=>(c.attach(),()=>c.detach()),[c]),p.useLayoutEffect(()=>{c.setPolicy(Sp(t,n,{format:o,as:r,decimals:a},i))},[c,t,n,o,r,a,i]),s.jsx(mn.Provider,{value:c,children:e})}function Cp(e,t={}){const n=p.useContext(mn),o=p.useId(),r=As(e),a=e?.unit,l=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||r===null?void 0:ir(a),c=l===void 0||r===null||a===void 0||fc(a)===void 0?void 0:pc(r,a),d=c?.base,u=c?.rung;return p.useLayoutEffect(()=>{if(!(l===void 0||r===null||a===void 0))return n.hold(l,o,{reading:r,unit:a,...d!==void 0&&u!==void 0&&{position:{base:d,rung:u}}}),()=>n.hold(l,o,void 0)},[n,o,l,r,a,d,u]),p.useSyncExternalStore(n.root.subscribe,()=>l===void 0?void 0:n.settled(l),()=>{})}function Ey(e,t={}){const n=p.useContext(mn),r=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||As(e)===null||e===null||e===void 0?void 0:ir(e.unit);return p.useSyncExternalStore(n.root.subscribe,()=>r===void 0?!1:n.readsAsOneFigure(r),()=>!1)}const Ip=$c,Lp={sci:Vh,rep:qh},Ci=w.span`
  /* Relative to the parent's font size with a floor; attached symbols keep full size, and icons take 0.9em so a thin stroke stays legible. */
  font-size: ${({$attached:e,$icon:t})=>e?"1em":t?"0.9em":"max(0.72em, 10px)"};
  /* No margin: the number-unit gap is a thin space character in the markup, so it survives copying. */
  /* "m/s" and "kg/m³" must never wrap mid-symbol. */
  white-space: nowrap;
  /* A unit must survive an uppercasing parent: m and M are metre and mega. */
  text-transform: none;
  /* A glyph centres on the digits beside it rather than sitting on their baseline; the offset is in em so it holds at every size. */
  ${({$icon:e})=>e?"display: inline-flex; align-items: center; vertical-align: -0.12em;":""}
`,Pp=w.span`
  white-space: nowrap;
  ${({$mark:e,$elsewhere:t})=>e!==null?I`
          position: relative;
          ${si(e,t)}
        `:""}
`,Op=w.span`
  color: var(--color-text-muted);
  white-space: nowrap;
`,Fp=w(at)`
  user-select: none;
`,Ii=w(at)`
  user-select: none;
`,Np=" ";function Dp(e,t,n,o){if(t===void 0)return null;const r=g=>ar(g.magnitude,g.unit,{...n,format:o}).value,a=(g,m)=>r(m.minus(g)),i=Rs([t.lo,t.hi],{...n,format:o});if(!xi(e,[t.lo,t.hi],$r(r)))return null;const l=a(t.lo,t.value),c=a(t.value,t.hi),d=g=>/^[-+\u2212]?[0.,\s]*$/.test(g);if(!i&&d(l)&&d(c))return null;const u=r(t.value)===r(e),f={...n,format:o};return{oneFigure:i,plusMinus:!i&&u&&l===c?c:null,lo:r(t.lo),hi:r(t.hi),loSaid:aa(t.lo,f),hiSaid:aa(t.hi,f),kind:t.kind}}function zp(e,t){const n=t===null?null:`with bands at ${t.loSaid} and ${t.hiSaid}`;return e===null?n:n===null?e:`${e}, ${n}`}function Eo({token:e,className:t,spaced:n}){const o=bc(e,yc(e));if(o==="")return null;const r=wc(o),a=kc(o),i=Lp[a?.head??o],l=Ip.has(o),c=r!==void 0;return s.jsxs(s.Fragment,{children:[n&&!l?Np:null,s.jsx(Me,{text:r,announce:!1,children:s.jsxs(Ci,{$attached:l,$icon:i!==void 0,className:t,"data-unit":e,children:[i?s.jsxs(s.Fragment,{children:[s.jsx(i,{size:"1em"}),a&&s.jsxs("span",{"aria-hidden":"true",children:["/",a.rest]})]}):c?s.jsx("span",{"aria-hidden":"true",children:o}):o,c&&s.jsxs(Ii,{"data-unit-word":"",children:[" ",r]})]})})]})}function _a({value:e,children:t,className:n,hideUnitInGroup:o,reckoned:r,marked:a,elsewhere:i,...l}){const c=ao(e,{drawsReckoning:r}),d=a!=null&&!c.held&&c.shown!=null?{...c,held:!0,mark:a.kind,caption:a.caption}:c,{shown:u,held:f,mark:g,band:m}=d,v=i!=null&&i!==""&&u!=null,x=g??(v?"current":null),b=v?[d.caption,i].filter(Boolean).join("; "):d.caption,E=Cp(u,l),$=Tp(),S=o===!0&&$,M=E===void 0?l:{...E,...l},R=ar(u?.magnitude,u?.unit,M),A=u==null||m===null||!f?null:Dp(u,lc(m,u.unit),M,R.rung),F=u==null?void 0:xc(u),y=zp(b,A),{anchor:D,tip:X}=yn(F===void 0?y:y===null?F:`${F}, ${y}`);if(e!==void 0||t===void 0){const N=s.jsxs(s.Fragment,{children:[R.value,!S&&s.jsx(Eo,{token:R.symbol,spaced:!0})]});return s.jsxs(Pp,{className:n,$mark:x,$elsewhere:v,...gi(d),...D,children:[F===void 0?N:s.jsx(vi,{words:`${mi(R.value)}${F}`,children:N}),A!==null&&s.jsxs(Op,{"data-unit-band":"",children:[A.oneFigure?s.jsxs(s.Fragment,{children:[" (",s.jsx("span",{"aria-hidden":"true",children:"~"}),s.jsx(Ii,{"data-unit-word":"",children:"approximately "}),A.lo]}):A.plusMinus===null?` (${A.lo} to ${A.hi}`:` ± ${A.plusMinus}`,!S&&s.jsx(Eo,{token:R.symbol,spaced:!0}),A.plusMinus===null?")":null]}),x!==null&&s.jsx(ii,{kind:x,elsewhere:v}),b!==null&&s.jsxs(Fp,{"data-unit-currency":"",children:[", ",b]}),X]})}return typeof t!="string"?s.jsx(Ci,{$attached:!1,$icon:!1,className:n,children:t}):s.jsx(Eo,{token:t,className:n,spaced:!1})}const Bp={between:"space-between",start:"flex-start",center:"center",end:"flex-end"},Hp={center:"center",start:"flex-start",baseline:"baseline"},Wp=p.forwardRef(function({justify:t="between",align:n="center",gap:o,wrap:r=!1,children:a,...i},l){return s.jsx(Up,{ref:l,$justify:t,$align:n,$gap:o,$wrap:r,...i,children:a})}),Up=w.div`
  display: flex;
  align-items: ${({$align:e})=>Hp[e]};
  justify-content: ${({$justify:e})=>Bp[e]};
  gap: ${({$gap:e})=>e?Dt[e]:"var(--gap-related)"};
  ${({$wrap:e})=>e?"flex-wrap: wrap;":""}
  min-width: 0;
`;function qn(e){const t=kr(e.held);return t===void 0?{label:e.label,tone:e.tone,title:e.title}:{label:e.label,tone:Ti(e.tone),title:e.title??`${e.label}: ${Ut(t)}`,held:t}}const Xp=.72,Gp=.76;function Yo({size:e,kind:t="held",figureSize:n}){return s.jsx("tspan",{dy:n===void 0?-e*.55:-(n*Xp-e*Gp),fontSize:e,fill:fe[t].color,"data-held-mark":"","data-reckoning-mark":t,children:fe[t].glyph})}function Ay({end:e,x1:t,y1:n,x2:o,y2:r}){return s.jsx("line",{"data-bound":e,x1:t,y1:n,x2:o,y2:r,stroke:"var(--color-text-primary)",strokeWidth:2,opacity:.62,pointerEvents:"none"})}function Li(e,t){return t===null?e:`${e}, ${t}`}function Yp(e){return e===null?{}:{"data-currency-in-name":""}}function Ry({x:e,y:t,size:n,children:o}){return s.jsx("text",{x:e,y:t,textAnchor:"middle",fontSize:n,fill:"var(--color-text-muted)",children:o})}function ja(e,t){return t?.state!=="held"?e:{...t,value:e}}function gt(e){return e.kind==="continuous"?"ribbon":"dot"}function qp(e){return e.delivery==="acked"}function Vp(e){return e.direction==="command"?"outbound":"inbound"}function Pi(e){return e.direction==="command"?"--color-accent-fg":"--color-info-mark"}function co(e){return`${e.direction}/${e.kind}/${e.delivery}`}const Kp={"command/event/acked":"in-flight-row","command/discrete/acked":"in-flight-row","command/continuous/acked":"continuous-strip","telemetry/continuous/fire-and-forget":"continuous-strip","telemetry/event/fire-and-forget":"in-flight-row","telemetry/discrete/fire-and-forget":"in-flight-row"};function Rr(e){return Kp[co(e)]??null}const Sa=new Set;function Oi(e,t){const n=co(e);if(Sa.has(n))return;Sa.add(n);const o=`Delay rail entry "${t}" is tagged ${n}, and no renderer draws that combination, so it will not appear on the rail. Declare a renderer for it in ui-kit's railTags.ts, or correct the entry's tags.`;Ss()?tc.error(o):console.error(o)}const Fi=16,Bt=Fi/2,qo=5.5,Zp=2,Qp=e=>Number.isFinite(e)?e<0?0:e>1?1:e:0;function Tr(e,t,n){return t>0?Math.min(e.length-1,t)/t*n:0}function Jp(e,t,n){const o=Math.min(e.length,t);return Math.min(Math.max(1,Math.ceil(n/Zp)),Math.max(2,Math.round(o)))}function eg(e,t,n){if(e.length===0)return"";const o=Tr(e,t,n);if(!(o>0))return`M0.00,${Bt.toFixed(2)}`;const r=Jp(e,t,o),a=o/n*(t/r),i=e.length-1,l=[];for(let c=0;c<=r;c++){const d=Math.min(c/r*o,o),u=Math.max(0,Math.round((c-.5)*a)),f=Math.min(i,Math.round((c+.5)*a));let g=0;for(let v=u;v<=Math.max(u,f);v++)g=Math.max(g,Qp(e[i-Math.min(v,i)]));const m=(c%2===0?-1:1)*g*qo;l.push(`${d.toFixed(2)},${(Bt+m).toFixed(2)}`)}return`M${l.join(" L")}`}const tg=.25;function ng(e,t,n){const o=Tr(e,t,n);if(!(o>0))return"";const r=e.length-1,a=Math.max(1,Math.min(Math.round(Math.min(e.length,t)),Math.ceil(o/tg))),i=o/n*(t/a),l=[],c=[];for(let d=0;d<a;d++){const u=Math.max(0,Math.round(d*i)),f=Math.min(r,Math.max(u,Math.round((d+1)*i)-1));let g=0,m=0;for(let $=u;$<=f;$++){const S=e[r-$];S&&(Number.isFinite(S.lo)&&(g=Math.min(g,Math.max(-1,S.lo))),Number.isFinite(S.hi)&&(m=Math.max(m,Math.min(1,S.hi))))}const v=d/a*o,x=(d+1)/a*o,b=(Bt-m*qo).toFixed(2),E=(Bt-g*qo).toFixed(2);l.push(`${v.toFixed(2)},${b}`,`${x.toFixed(2)},${b}`),c.unshift(`${x.toFixed(2)},${E}`,`${v.toFixed(2)},${E}`)}return`M${l.join(" L")} L${c.join(" L")} Z`}const Cr=.05;function vn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}const Ma=.02,Ea=1.5,og=.25,Vn=["--color-data-1","--color-data-2","--color-data-3","--color-data-4"],uo=100,an=30,rg=1.5,Pe=2,ag=4,rt=an-Pe-ag,Qe=(e,t,n)=>n+(t<=0?0:Math.min(1,e/t))*(uo-n*2),Jt=e=>Pe+(1-Math.max(0,Math.min(1,e)))*rt,Ni=e=>e==="inline"?rg:0;function Ty(e="inline"){const t=Ni(e);return(uo-t*2)/3}function Di({tags:e,who:t}){return Oi(e,t),s.jsx("g",{"data-rail-unrepresented":co(e),"data-rail-entry":t})}function $t(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function Aa(e,t){if(e.length===0||e[0].age>=t)return e;const n=e.findIndex(c=>c.age>=t);if(n===-1)return[];const o=e[n-1],r=e[n],a=r.age-o.age||1,i=(t-o.age)/a,l=o.value+i*(r.value-o.value);return[{age:t,value:l},...e.slice(n)]}function Ra(e,t){if(e.length===0||e[e.length-1].age<=t)return e;const o=e.findIndex(d=>d.age>t),r=e.slice(0,o),a=e[o],i=r[r.length-1];if(!i)return[{age:t,value:a.value}];const l=a.age-i.age||1,c=(t-i.age)/l;return[...r,{age:t,value:i.value+c*(a.value-i.value)}]}const sg=.25;function dn(e,t){if(e.length===0)return null;const n=e[0],o=e[e.length-1];if(t<=n.age)return n.value;if(t>o.age)return null;if(t===o.age)return o.value;for(let r=1;r<e.length;r++){const a=e[r];if(t<=a.age){const i=e[r-1],l=(t-i.age)/(a.age-i.age||1);return i.value+l*(a.value-i.value)}}return o.value}function ig(e,t,n){const o=t.length>0&&t[t.length-1].age>=n-og,r=e.map(l=>{if(dn(t,l.age)===null)return!1;let c=Number.POSITIVE_INFINITY,d=Number.NEGATIVE_INFINITY;const u=v=>{v!==null&&(c=Math.min(c,v),d=Math.max(d,v))},f=l.age-Ea,g=l.age+Ea;let m=dn(t,g);if(m===null){if(!o)return!1;m=t[t.length-1].value}u(dn(t,f)),u(m);for(const v of t)v.age>f&&v.age<g&&u(v.value);return l.value<c-Ma||l.value>d+Ma}),a=[];let i=0;for(let l=1;l<=r.length;l++)l<r.length&&r[l]===r[i]||(a.push({from:i,to:Math.min(l,r.length-1),off:r[i]}),i=l);return a}function lg({stream:e,span:t,index:n,padX:o,oneT:r,twoT:a}){const l=`var(${Vn[n%Vn.length]})`,c=p.useId(),d=`cds-ramp-${c}-${n}`,u=`cds-fill-${c}-${n}`,f=`cds-tail-${c}-${n}`,g=Rr(e.tags);if(g!=="continuous-strip")return g===null?s.jsx(Di,{tags:e.tags,who:e.id}):null;const m=qp(e.tags),v=m?e.inTransit:Ra(e.inTransit,r),x=v.map(C=>({x:Qe(C.age,t,o),y:Jt(C.value)}));if(x.length===0)return null;const E=(m?[]:Ra(Aa(e.inTransit,r),r*(1+sg))).map(C=>({x:Qe(C.age,t,o),y:Jt(C.value)})),$=E.length>1&&E[E.length-1].x>E[0].x,S=`${$t(x)} L${x[x.length-1].x.toFixed(2)},${(Pe+rt).toFixed(2)} L${x[0].x.toFixed(2)},${(Pe+rt).toFixed(2)} Z`,M=m?Aa(e.echo,a):[],R=M.map(C=>({x:Qe(C.age,t,o),y:Jt(C.value)})),A=M.map(C=>({x:Qe(C.age,t,o),y:Jt(dn(e.inTransit,C.age)??C.value)})),F=ig(M,e.inTransit,t),y=v[v.length-1].age,D=dn(M,y),X=M.filter(C=>C.age>y),N=(D===null||X.length===0?X:[{age:y,value:D},...X]).map(C=>({x:Qe(C.age,t,o),y:Jt(C.value)})),L=N.length>1?`${$t(N)} L${N[N.length-1].x.toFixed(2)},${(Pe+rt).toFixed(2)} L${N[0].x.toFixed(2)},${(Pe+rt).toFixed(2)} Z`:null;return s.jsxs("g",{"data-stream-group":e.id,"data-return-leg":m,children:[s.jsxs("defs",{children:[s.jsxs("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:x[0].x,y1:"0",x2:Math.max(x[x.length-1].x,x[0].x+1),y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.10"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0.40"})]}),s.jsxs("linearGradient",{id:u,x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.22"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0"})]}),$&&s.jsxs("linearGradient",{id:f,gradientUnits:"userSpaceOnUse",x1:E[0].x,y1:"0",x2:E[E.length-1].x,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.40"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0"})]})]}),s.jsx("path",{"data-role":"area",d:S,fill:`url(#${u})`,stroke:"none"}),L&&s.jsx("path",{"data-role":"echo-area",d:L,fill:`url(#${u})`,stroke:"none"}),s.jsx("path",{"data-role":"commanded","data-stream":e.id,d:$t(x),fill:"none",stroke:`url(#${d})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),$&&s.jsx("path",{"data-role":"commanded-tail","data-stream":e.id,d:$t(E),fill:"none",stroke:`url(#${f})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),F.map(C=>C.off?s.jsxs(p.Fragment,{children:[s.jsx("path",{"data-role":"deviation-actual","data-stream":e.id,"data-deviation":"true",d:$t(R.slice(C.from,C.to+1)),fill:"none",stroke:"var(--color-warn-mark)",strokeWidth:"1",strokeLinecap:"round"}),s.jsx("path",{"data-role":"deviation-expected","data-stream":e.id,d:$t(A.slice(C.from,C.to+1)),fill:"none",stroke:l,strokeWidth:"0.8",strokeDasharray:"2 1.5"})]},C.from):C.to>C.from&&s.jsx("path",{"data-role":"echo","data-stream":e.id,d:$t(R.slice(C.from,C.to+1)),fill:"none",stroke:l,strokeWidth:"0.8",strokeLinecap:"round"},C.from))]})}function cg({ribbon:e,padX:t}){const n=`cds-ribbon-fade-${p.useId()}`,o=e.tags,r=Rr(o);if(r!=="continuous-strip")return r===null?s.jsx(Di,{tags:o,who:e.id}):null;const a=(uo-t*2)/3,i=e.wave,l=i??e.amplitudes,c=e.spanSamples??l.length,d=i!==void 0?ng(i,c,a):"",u=i!==void 0?d:eg(e.amplitudes,c,a);if(u===""&&!(i!==void 0&&i.length>0))return null;const f=Math.max(Tr(i??e.amplitudes,c,a),1),g=`var(${Pi(o)})`,m=Vp(o)==="outbound",v=m?0:2*a;return s.jsxs("g",{"data-ribbon-group":e.id,"data-ribbon-zone":v===0?"outgoing":"confirmed",transform:`translate(${t+v} ${Pe}) scale(1 ${rt/Fi})`,children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:n,gradientUnits:"userSpaceOnUse",x1:m?0:f,y1:"0",x2:m?f:0,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:g,stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:g,stopOpacity:"0.1"})]})}),i!==void 0?s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-role":"ribbon-axis",x1:"0",x2:f,y1:Bt,y2:Bt,stroke:`url(#${n})`,strokeWidth:"1",vectorEffect:"non-scaling-stroke"}),d!==""&&s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d,fill:`url(#${n})`,stroke:"none"})]}):s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d:u,fill:"none",stroke:`url(#${n})`,strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"})]})}function dg({streams:e,ribbons:t=[],"aria-label":n="Controls in flight",variant:o="inline",delayReading:r}){const a=[...e,...t].find(l=>l.oneWaySeconds!==null),i=a?.oneWaySeconds??null;return!a||!vn(i)?null:s.jsx(zi,{oneWay:i,streams:e,ribbons:t,ariaLabel:n,variant:o,delayReading:r})}function zi({oneWay:e,streams:t=[],ribbons:n=[],ariaLabel:o="Controls in flight",variant:r,delayReading:a}){const i=`cds-divfade-${p.useId()}`,l=a?.state==="held",c=l?ao(a??null).caption:null,{anchor:d,tip:u}=yn(c),f=e>=Cr;if(!f&&n.length===0)return null;const g=3*e,m=e,v=2*e,x=Ni(r),b=Qe(m,g,x),E=Qe(v,g,x),$=t.every(S=>S.inTransit.length===0&&S.echo.length===0)&&n.every(S=>S.amplitudes.length===0);return s.jsxs(ug,{"data-oneway":e,"data-variant":r,$variant:r,...d,children:[s.jsxs(hg,{$variant:r,$quiet:$,role:"img","aria-label":Li(o,c),...Yp(c),viewBox:`0 0 ${uo} ${an}`,preserveAspectRatio:"none",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:i,gradientUnits:"userSpaceOnUse",x1:"0",y1:Pe,x2:"0",y2:Pe+rt,children:[s.jsx("stop",{offset:"0",stopColor:"var(--color-border-subtle)",stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:"var(--color-border-subtle)",stopOpacity:"0"})]})}),(f?t:[]).map((S,M)=>s.jsx(lg,{stream:S,span:g,index:M,padX:x,oneT:m,twoT:v},S.id)),n.map(S=>s.jsx(cg,{ribbon:S,padX:x},S.id)),s.jsx("line",{"data-divider":"t",x1:b,x2:b,y1:Pe,y2:Pe+rt,stroke:`url(#${i})`,strokeWidth:"0.4"}),s.jsx("line",{"data-divider":"2t",x1:E,x2:E,y1:Pe,y2:Pe+rt,stroke:`url(#${i})`,strokeWidth:"0.4"}),r==="inline"&&s.jsxs("g",{"data-role":"hover-labels",children:[s.jsxs("text",{x:b,y:Pe-.4,textAnchor:"middle",fontSize:"2",children:[Se(ze("s",e),{decimals:1}),l&&s.jsx(Yo,{size:1.2})]}),s.jsxs("text",{x:E,y:Pe-.4,textAnchor:"middle",fontSize:"2",children:[Se(ze("s",2*e),{decimals:1}),l&&s.jsx(Yo,{size:1.2})]}),s.jsx("text",{x:Qe(e/2,g,x),y:an-.6,textAnchor:"middle",fontSize:"2",children:"outgoing"}),s.jsx("text",{x:Qe(1.5*e,g,x),y:an-.6,textAnchor:"middle",fontSize:"2",children:"echo"}),s.jsx("text",{x:Qe(2.5*e,g,x),y:an-.6,textAnchor:"middle",fontSize:"2",children:"confirmed"})]})]}),r==="expanded"&&s.jsxs(s.Fragment,{children:[s.jsxs(fg,{"aria-hidden":"true",children:[s.jsxs("span",{children:["outgoing ",s.jsx("b",{children:"0"})]}),s.jsxs("span",{children:["echo"," ",s.jsx("b",{children:s.jsx(_a,{value:ja(ze("s",e),a),decimals:1})})]}),s.jsxs("span",{children:["confirmed"," ",s.jsx("b",{children:s.jsx(_a,{value:ja(ze("s",2*e),a),decimals:1})})]})]}),s.jsxs(pg,{"aria-hidden":"true",children:[(f?t:[]).map((S,M)=>s.jsxs("span",{children:[s.jsx("i",{style:{background:`var(${Vn[M%Vn.length]})`}}),S.label]},S.id)),n.map(S=>s.jsxs("span",{"data-role":"legend-ribbon",children:[s.jsx("i",{style:{background:`var(${Pi(S.tags)})`}}),S.label]},S.id)),f&&t.length>0&&s.jsxs("span",{"data-role":"legend-deviation",children:[s.jsx("i",{style:{background:"var(--color-warn-mark)"}}),"off-command"]})]})]}),u]})}const ug=w.div`
  flex: 0 0 auto;
  width: 100%;
  ${({$variant:e})=>e==="expanded"&&"display: flex; flex-direction: column; gap: var(--gap-delay-stream);"}
`,hg=w.svg`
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
`,fg=w.div`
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
`,pg=w.div`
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
`;function Ta({handle:e,handles:t,"aria-label":n,mode:o,density:r,orientation:a,variant:i="inline"}){const l=t??(e?[e]:[]),c=l.length===1?l[0]:null,d=c?Rr(c.tags):null;if(c&&d===null)return s.jsx(gg,{tags:c.tags,who:c["aria-label"]});if(c&&d!=="in-flight-row"){const m=c,v=m.effectiveDelaySeconds;return vn(v)?s.jsx(dg,{streams:m.streams??[],ribbons:m.ribbons??[],delayReading:m.delayReading,"aria-label":n??m["aria-label"],variant:i}):null}const u=ki(l.flatMap(m=>m.inFlight)),g=l.some(m=>m.dismiss)?m=>l.find(v=>v.inFlight.some(x=>x.id===m))?.dismiss?.(m):void 0;return s.jsx(Yf,{items:u,"aria-label":n,mode:o,density:r,orientation:a,variant:i,onDismiss:g})}function gg({tags:e,who:t}){return Oi(e,t??"unnamed handle"),s.jsx("span",{hidden:!0,"data-rail-unrepresented":co(e)})}function Vo(e){const n=St(e)||e.command||"The command",o=e.code===void 0?void 0:Ms(e.code);return o?.kind==="fault"?`${n}: failed, ${o.sentence}.`:`${n}: failed, with no verdict from the game.`}function Ko(e){return`${St(e)||e.command||"The command"}: never sent. Safe to re-send.`}function Bi(e){return`${St(e)||e.command||"The command"}: ${e.warning}`}const mg={refused:"Refused commands",lost:"Commands with no reply",undelivered:"Commands that were never sent",found:"Unconfirmed commands that answered",failed:"Commands that failed",warned:"Commands likely to be lost"},vg={refused:"refusal",lost:"unconfirmed command",undelivered:"unsent command",found:"found command",failed:"failed command",warned:"warned command"};function xg(e,t){return e.kind==="refused"?jt(e.entries[t]):e.kind==="found"?ur(e.entries[t]):e.kind==="failed"?Vo(e.entries[t]):e.kind==="warned"?Bi(e.entries[t]):e.kind==="undelivered"?Ko(e.entries[t]):hr(e.entries[t])}function bg(e){return e.entries.map((t,n)=>{const o=St(t);return{id:t.id,subject:o||t.command||"",sentence:xg(e,n),dismissLabel:`Dismiss ${o||vg[e.kind]}`,tags:t.tags}})}function It(e){const{kind:t,onDismiss:n,live:o=!0}=e,r=e["aria-label"]??mg[t],a=t==="found"?"info":"warn";if(!o&&e.entries.length===0)return null;const i=bg(e).map(l=>s.jsxs(kg,{role:o?void 0:"listitem",$tone:a,children:[gt(l.tags)==="ribbon"?s.jsx(_g,{$tone:a,children:l.subject}):s.jsx($g,{"aria-hidden":"true",$tone:a,children:jr(l.subject)}),s.jsx(jg,{children:l.sentence}),n&&s.jsx(br,{type:"button","data-dismiss":"",onClick:c=>{bi(c.currentTarget),n(l.id)},"aria-label":l.dismissLabel,children:"✕"})]},l.id));return o?s.jsx(wg,{forwardedAs:"div","aria-label":r,"data-command-list":"",additionsOnly:!0,children:i}):s.jsx(yg,{role:"list","aria-label":r,"data-command-list":"",children:i})}const Hi=I`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--gap-message-stack);
  /* Matches the queue container's inset, so the boxes line up with the tiles above. */
  margin: var(--outset-command-strip);
`,yg=w.div`
  ${Hi}
`,wg=w(xt)`
  ${Hi}
  &:empty {
    margin: 0;
  }
`,kg=w.div`
  display: flex;
  align-items: flex-start;
  gap: var(--gap-glyph-box);
  padding: var(--inset-surface);
  border: var(--border-width-hairline) solid ${({$tone:e})=>ue[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${ue[e]} 18%, var(--color-surface-raised))`};
  color: var(--color-text-primary);
  text-align: left;
`,$g=w.span`
  flex: 0 0 auto;
  display: grid;
  place-items: center;
  min-width: 34px;
  padding: var(--inset-glyph);
  align-self: stretch;
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Fe[e]};
  border: var(--border-width-hairline) solid ${({$tone:e})=>ue[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${ue[e]} 14%, var(--color-surface-raised))`};
`,_g=w.span`
  flex: 0 0 auto;
  align-self: center;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Fe[e]};
`,jg=w.span`
  flex: 1 1 auto;
  min-width: 0;
  font-size: var(--font-size-compact);
  line-height: var(--line-height-body);
  /* Wraps, never truncates: the numbers are at the end of the sentence. */
  overflow-wrap: anywhere;
`;function Nt(e,t){if(e===t)return!0;if(e===null||t===null)return e===t;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((n,o)=>Nt(n,t[o]));if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(e instanceof Set||t instanceof Set){if(!(e instanceof Set)||!(t instanceof Set)||e.size!==t.size)return!1;const n=[...t];return[...e].every(o=>{const r=n.findIndex(a=>Nt(o,a));return r===-1?!1:(n.splice(r,1),!0)})}if(e instanceof Map||t instanceof Map){if(!(e instanceof Map)||!(t instanceof Map)||e.size!==t.size)return!1;for(const[n,o]of e)if(!t.has(n)||!Nt(o,t.get(n)))return!1;return!0}if(typeof e=="object"&&typeof t=="object"){const n=e,o=t,r=new Set;for(const a of Object.keys(n))n[a]!==void 0&&r.add(a);for(const a of Object.keys(o))o[a]!==void 0&&r.add(a);for(const a of r)if(!Nt(n[a],o[a]))return!1;return!0}return!1}function ho(e,t,n,o){const[r,a]=p.useState(o),i=p.useRef(t);i.current=t;const l=p.useRef(n);l.current=n;const c=p.useRef(r);return c.current=r,p.useEffect(()=>{if(!e)return;let d=c.current;const u=()=>{const v=i.current(e);l.current(d,v)||(d=v,a(v))};u(),e.addEventListener("scroll",u,{passive:!0});const f=new ResizeObserver(u);f.observe(e);for(const v of Array.from(e.children))f.observe(v);let g;const m=new MutationObserver(v=>{if(v.some(x=>x.type==="childList")){for(const x of Array.from(e.children))f.observe(x);u();return}g===void 0&&(g=requestAnimationFrame(()=>{g=void 0,u()}))});return m.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style"]}),()=>{e.removeEventListener("scroll",u),f.disconnect(),m.disconnect(),g!==void 0&&cancelAnimationFrame(g)}},[e]),r}function Sg(e){return e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth}function Wi(e){return ho(e,Sg,Object.is,!1)?0:void 0}function Mg({label:e,selected:t,count:n,onToggle:o}){return s.jsxs(Eg,{type:"button",$selected:t,onClick:o,"aria-pressed":t,children:[s.jsx("span",{children:e}),n!==void 0&&s.jsx(Ag,{children:n})]})}const Eg=w.button`
  ${Er("chip")}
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

  ${Xt}

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`,Ag=w.span`
  font-variant-numeric: tabular-nums;
  font-size: var(--font-size-caption);
  opacity: 0.75;
`;function Rg({value:e,onChange:t,clearLabel:n="Clear search",className:o,...r}){const a=p.useRef(null);return s.jsxs(Tg,{className:o,children:[s.jsx(Cg,{...r,ref:a,type:"search",value:e,onChange:i=>t(i.target.value)}),e!==""&&s.jsx(Ig,{children:s.jsx(br,{type:"button","aria-label":n,onClick:()=>{t(""),a.current?.focus()},children:s.jsx(ri,{size:"var(--icon-size-control)"})})})]})}const Tg=w.div`
  position: relative;
  display: flex;
  align-items: center;
`,Cg=w(Ef)`
  && {
    padding-right: var(--inset-field-clearable-end);
  }
`,Ig=w.span`
  position: absolute;
  right: 0;
  display: inline-flex;
`;function Cy({segment:e="filters",label:t="Search",placeholder:n="Filter..."}={}){const o=_c(e),r=[...new Set(o)],[a,i]=p.useState(()=>new Set),[l,c]=p.useState(""),d=p.useId(),u=v=>{i(x=>{const b=new Set(x);return b.has(v)?b.delete(v):b.add(v),b})},f=[...a,l].filter(v=>v.length>0).map(v=>v.toLowerCase()),g=s.jsxs(Ts,{gap:"related-packed",children:[s.jsxs(Sf,{children:[s.jsx(Mf,{htmlFor:d,children:t}),s.jsx(Rg,{id:d,value:l,placeholder:n,onChange:c})]}),r.length>0&&s.jsx(Wp,{justify:"start",gap:"related-packed",wrap:!0,role:"group","aria-label":"Filters",children:r.map(v=>s.jsx(Mg,{label:v,selected:a.has(v),onToggle:()=>u(v)},v))})]}),m={matches:v=>{const x=v.toLowerCase();return f.every(b=>x.includes(b))},active:f.length>0};return Ui.set(m,g),m}const Ui=new WeakMap;function Xi(e){return Ui.get(e)??null}function Iy({filter:e,children:t,fill:n=!1}){return s.jsxs(Ts,{gap:"related-dense",fill:n,children:[Xi(e),t]})}const Lg=p.createContext(null),Pg={accent:"var(--color-accent-fg)",warn:"var(--color-warn-mark)"},Og=24,Fg=96;function Ng({children:e,padded:t,caption:n,footer:o,strip:r,shape:a="rounded",edgeCue:i,...l}){const c=a==="circle",d=!c||i===void 0?[]:[i].flat(),u=!c&&r!==void 0&&r!==null&&r!==!1;return s.jsxs(Dg,{$padded:t&&!u,$stacked:u,$circle:c,$cued:d.length>0,"data-shape":c?"circle":void 0,...l,children:[u?s.jsxs(s.Fragment,{children:[s.jsx(Xg,{$padded:t,children:e}),s.jsx(Gg,{"data-framed-display-strip":"",children:r})]}):c&&i!==void 0?s.jsx(zg,{children:e}):e,d.length>0&&s.jsx(Ug,{cues:d}),n!=null&&s.jsx(Yi,{children:n}),o!=null&&s.jsx(Yg,{children:o})]})}const Dg=w.div`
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
`,zg=w.div`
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
`,Ue=12,Ca=1,Bg=3,Gi=1,Hg=100*Gi/200,Ia=e=>e*Math.PI/180;function Wg(e,t=Hg){const n=Math.min(Math.max(e.span??90,1),359),o=Math.min(Math.max(Number.isFinite(e.grow)?e.grow:0,0),1),r=50,i=50+(Ca+(Bg-Ca)*o)*t,l=Ia(e.angle-n/2),c=Ia(e.angle+n/2),d=(f,g)=>`${(50+f*Math.cos(g)).toFixed(3)} ${(50-f*Math.sin(g)).toFixed(3)}`,u=n>180?1:0;return`M${d(r,l)}A${r} ${r} 0 ${u} 0 ${d(r,c)}L${d(i,c)}A${i} ${i} 0 ${u} 1 ${d(i,l)}Z`}function Ug({cues:e}){const{ref:t,size:n}=so({w:100+2*Ue,h:100+2*Ue}),o=(100+2*Ue)/Math.max(n.w,1),r=Gi*o;return s.jsx("div",{ref:t,"aria-hidden":"true",style:{position:"absolute",left:`${-Ue}%`,top:`${-Ue}%`,width:`${100+2*Ue}%`,height:`${100+2*Ue}%`,pointerEvents:"none"},children:s.jsx("svg",{"aria-hidden":"true","data-edge-cues":"",viewBox:`${-Ue} ${-Ue} ${100+2*Ue} ${100+2*Ue}`,style:{display:"block",width:"100%",height:"100%",overflow:"visible"},children:e.map(a=>s.jsx("path",{"data-edge-cue":"",d:Wg(a,r),fill:Pg[a.tone]},`${a.angle}-${a.tone}`))})})}const Xg=w.div`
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
`,Gg=w.div`
  flex: 3 1 0;
  display: flex;
  min-height: ${Og}px;
  max-height: ${Fg}px;
  min-width: 0;
  overflow: hidden;
`,Yi=w.div`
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
`,Yg=w(Yi)`
  top: auto;
  bottom: var(--offset-frame-footer-bottom);
  left: var(--offset-frame-footer-left);
`,La={width:160,height:72},qg=2.5,Vg=420;function Ly({width:e,height:t,plotHasData:n}){return!n&&e>=La.width&&t>=La.height?"center":e>=Vg&&e>=t*qg?"beside":"inline"}const Kg={overlay:I`
    position: absolute;
    bottom: var(--offset-graph-notice-bottom);
    left: var(--offset-graph-notice-left);
  `,center:I`
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    max-width: 90%;
    text-align: center;
  `,inline:I`
    flex: 0 0 auto;
    align-self: flex-start;
    max-width: 100%;
    margin-top: var(--gap-sub-readout);
  `,beside:I`
    flex: 0 1 30%;
    align-self: flex-start;
    max-width: 40%;
  `};function Zg({placement:e,role:t="status",children:n,...o}){return s.jsx(Qg,{$placement:e,role:t,...o,children:n})}const Qg=w.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  /* No surface token is translucent, so this scrim stays a raw value. */
  background: color-mix(in srgb, var(--color-scrim) 70%, transparent);
  padding: var(--inset-notice-pill);
  border-radius: ${jc.regular};
  pointer-events: none;

  ${({$placement:e})=>Kg[e]}
`,Kn=8;function qi(e){const t=[{cols:1,rows:e}];for(let n=2;n<=e;n++){const o=Math.ceil(e/n);o<(t.at(-1)?.rows??e)&&t.push({cols:n,rows:o})}return t}function Vi(e){return e===0?"0px":`(${e}px + var(--gap-related))`}const Ki=(e,t)=>`calc(${e} * ${t} + ${(e-1)*Kn}px)`,Jg=(e,t,n)=>`calc(${e} * (${t} + ${n+Kn}px) + ${(e-1)*Kn}px)`;function e0(e,t,n,o,r){const a=Vi(n),i=qi(e).slice(1).map(({cols:c,rows:d})=>`
  @container grid-squares-width (width >= ${Ki(c,t)}) {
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
`}function t0(e,t,n,o){const r=qi(e),a=o!==void 0;return r.slice(1).map(({cols:i,rows:l},c)=>`
  @container grid-squares (aspect-ratio >= ${(.88*i/r[c].rows).toFixed(2)}) and ((width >= ${Ki(i,t)}) or (height < ${Jg(a?l:r[c].rows,o??t,n)})) {
    --cols: ${i};
    --rows: ${l};
  }`).join("")}function n0(e,t){const n=`
  & > * > * {
    --grid-square-heading: ${e===0?"0px":`calc${Vi(e)}`};
  }`;return e===0||t===void 0?n:`${n}
  @container (width < ${t}px) or (height < ${t+e+Kn}px) {
    & > * > * {
      --grid-square-heading: 0px;
    }
    & > * [data-grid-square-heading] {
      display: none;
    }
  }`}function Pa({unconfirmed:e,failed:t,answered:n,tiny:o}){const r=[{count:e,word:o?"no reply":"unconfirmed"},{count:t,word:"failed"},{count:n,word:"answered"}].filter(i=>i.count>0);if(o)return r.map(i=>`${i.count} ${i.word}`).join(", ");const a=i=>i===1?"command":"commands";if(r.length>1){const i=r[r.length-1];return`${r.map(l=>`${l.count} ${l.word}`).join(", ")} ${a(i.count)}`}return t>0?`${t} ${a(t)} failed`:e>0?`${e} ${a(e)} unconfirmed`:n>0?`${n} unconfirmed ${a(n)} answered`:""}function o0(e){const t=new Set;return e.map(n=>{const o=n.inFlight.filter(r=>t.has(r.id)?!1:(t.add(r.id),!0));return o.length===n.inFlight.length?n:{...n,inFlight:o}})}function en(e){const t=new Set;return e.filter(n=>t.has(n.id)?!1:(t.add(n.id),!0))}function r0(e){const t=new Map;for(const n of e)for(const o of n.warnings??[]){const r=`${o.command}\0${o.label}\0${o.warning}`;t.has(r)||t.set(r,{...o,id:r,tags:n.tags})}return[...t.values()]}const a0=360,s0=.7;function i0(e){const n=e?.closest("[data-panel-body]")?.clientHeight??0;return n<=0||n>=a0?null:Math.floor(n*s0)}const Oa=new Map,l0=new Set(["overdue","lost"]);function c0(e){const t=new Set,n=new Set;for(const o of e){for(const r of o.refusals??[])t.add(r.id);for(const r of o.failures??[])t.add(r.id);for(const r of o.undelivered??[])t.add(r.id);for(const r of o.founds??[])(r.outcome==="ran"?n:t).add(r.id)}return{failed:t,ran:n}}function d0(e){const t=new Map;for(const d of e)for(const u of d.inFlight)u.settling||t.set(u.id,{handleId:d.id,row:u});const{failed:n,ran:o}=c0(e),[r,a]=p.useState({last:Oa,settling:Oa}),i=[...r.last].filter(([d])=>!t.has(d));if(i.length>0||t.size!==r.last.size||[...t].some(([d,u])=>r.last.get(d)?.row!==u.row)){const d=i.map(([u,f])=>{const g=n.has(u)||l0.has(f.row.predictedPhase)&&!o.has(u)?"failed":"confirmed",m=g==="confirmed"?ya(f.row):0;return[u,{...f,row:{...f.row,settling:g,settleSeconds:m}}]});a({last:t,settling:d.length===0?r.settling:new Map([...r.settling,...d])})}const c=p.useRef(new Map);return p.useEffect(()=>{const d=c.current;for(const[u,f]of r.settling){if(d.has(u))continue;const g=setTimeout(()=>{d.delete(u),a(m=>{const v=new Map(m.settling);return v.delete(u),{...m,settling:v}})},(f.row.settleSeconds??0)*1e3+pn);d.set(u,g)}},[r.settling]),p.useEffect(()=>{const d=c.current;return()=>{for(const u of d.values())clearTimeout(u)}},[]),r.settling.size===0?e:e.map(d=>{const u=[...r.settling.values()].filter(f=>f.handleId===d.id&&!t.has(f.row.id)).map(f=>f.row.settling==="confirmed"&&n.has(f.row.id)?{...f.row,settling:"failed",settleSeconds:0}:f.row.settling==="failed"&&o.has(f.row.id)?{...f.row,settling:"confirmed",settleSeconds:ya(f.row)}:f.row);return u.length===0?d:{...d,inFlight:[...d.inFlight,...u]}})}function u0(e){if(gt(e.tags)==="ribbon"){const t=e.effectiveDelaySeconds,n=e.ribbons?.length??0,o=e.streams?.length??0;return vn(t)?n>0||(t??0)>=Cr&&o>0:!1}return e.inFlight.length>0}function Zi({tiny:e}={}){const t=Nc(),n=cr();p.useEffect(()=>n?Dc(n):void 0,[n]);const o=o0(d0(t)).filter(u0),r=r0(t),a=en(t.flatMap(_=>(_.refusals??[]).map(P=>({...P,tags:_.tags})))),i=en(t.flatMap(_=>(_.losses??[]).map(P=>({...P,tags:_.tags})))),l=en(t.flatMap(_=>(_.founds??[]).map(P=>({...P,tags:_.tags})))),c=en(t.flatMap(_=>(_.undelivered??[]).map(P=>({...P,tags:_.tags})))),d=en(t.flatMap(_=>(_.failures??[]).map(P=>({...P,tags:_.tags})))),u=a.length+c.length+d.length,f=o.length>0||u>0||i.length>0||l.length>0||r.length>0,[g,m]=p.useState(!1),[v,x]=p.useState(!1),[b,E]=p.useState(!1),$=g||v&&!b;p.useEffect(()=>{f||(m(!1),x(!1),E(!1))},[f]);const S=p.useId(),M=p.useRef(null),[R,A]=p.useState(null);p.useLayoutEffect(()=>{if(!$){A(null);return}const _=()=>A(i0(M.current));_();const P=M.current?.closest("[data-panel-body]");if(!P||typeof ResizeObserver>"u")return;const V=new ResizeObserver(_);return V.observe(P),()=>V.disconnect()},[$]);const F=$&&R!==null,y=[...o.filter(_=>gt(_.tags)==="ribbon"),...o.filter(_=>gt(_.tags)!=="ribbon")],D=o.some(_=>gt(_.tags)==="ribbon"),X=y.filter(_=>gt(_.tags)!=="ribbon"),N=o.find(_=>vn(_.effectiveDelaySeconds))?.effectiveDelaySeconds??null,L=$&&!D&&vn(N)&&N>=Cr,C=ki(o.filter(_=>gt(_.tags)!=="ribbon").flatMap(_=>_.inFlight)),ee=t.some(_=>_.dismiss&&(_.refusals?.length??0)>0)?_=>{for(const P of t)P.refusals?.some(V=>V.id===_)&&P.dismiss?.(_)}:void 0,K=t.some(_=>_.dismiss&&(_.losses?.length??0)>0)?_=>t.find(P=>P.losses?.some(V=>V.id===_))?.dismiss?.(_):void 0,se=t.some(_=>_.dismiss&&(_.undelivered?.length??0)>0)?_=>t.find(P=>P.undelivered?.some(V=>V.id===_))?.dismiss?.(_):void 0,q=t.some(_=>_.dismiss&&(_.failures?.length??0)>0)?_=>{for(const P of t)P.failures?.some(V=>V.id===_)&&P.dismiss?.(_)}:void 0,ke=t.some(_=>_.dismiss&&(_.founds?.length??0)>0)?_=>{for(const P of t)P.founds?.some(V=>V.id===_)&&P.dismiss?.(_)}:void 0;return s.jsxs(h0,{ref:M,"data-panel-rail-frame":"","data-overlays":F||void 0,style:F?{"--panel-rail-overlay-height":`${R}px`}:void 0,$tiny:e,$hasContent:f,onMouseEnter:()=>{E(!1),x(!0)},onMouseLeave:()=>x(!1),children:[t.length>0&&s.jsxs(xt,{visuallyHidden:!0,additionsOnly:!0,children:[a.map(_=>s.jsxs("span",{children:[jt(_)," "]},`refusal:${_.id}`)),i.map(_=>s.jsxs("span",{children:[hr(_)," "]},`loss:${_.id}`)),c.map(_=>s.jsxs("span",{children:[Ko(_)," "]},`undelivered:${_.id}`)),d.map(_=>s.jsxs("span",{children:[Vo(_)," "]},`failure:${_.id}`)),l.map(_=>s.jsxs("span",{children:[ur(_)," "]},`found:${_.id}`)),r.map(_=>s.jsx("span",{children:Bi(_)},`warning:${_.id}`))]}),f?s.jsxs(p0,{"data-panel-rail":"","data-grown":$,"data-pinned":g,"data-suppress-hover":b,onKeyDown:_=>{_.key==="Escape"&&g&&(_.stopPropagation(),m(!1),E(!0))},children:[$&&C.length>0&&!D&&!L&&s.jsx(Fa,{children:s.jsx(wa,{items:C,height:v0})}),s.jsx(Me,{text:!$&&u>0?[...a.map(jt),...c.map(Ko),...d.map(Vo)].join(" "):!$&&C.length>0?`In flight: ${C.filter(_=>!_.settling).map(_=>_.label).join(", ")}`:null,children:s.jsx(g0,{type:"button","aria-expanded":g,"aria-controls":S,"aria-label":"Signal-delay detail",onClick:()=>{m(_=>{const P=!_;return P||E(!0),P})},children:s.jsx(w0,{"aria-hidden":"true",hidden:!$,children:"▲"})})}),s.jsxs(x0,{id:S,"data-panel-rail-detail":"",children:[L&&N!==null&&s.jsx(zi,{oneWay:N,variant:"expanded",ariaLabel:"Delay detail"}),y.filter(_=>!$||gt(_.tags)==="ribbon").map(_=>s.jsx(Ta,{handle:_,variant:$?"expanded":"rail","aria-label":_["aria-label"]??($?"Delay detail":void 0)},_.id)),$&&X.length>0&&s.jsx(Ta,{handles:X,variant:"expanded","aria-label":"Commands in flight"},"queue"),!$&&(u>0||i.length>0||l.length>0||r.length>0)&&s.jsxs(b0,{children:[(u>0||i.length>0)&&s.jsx(Na,{children:Pa({unconfirmed:i.length,failed:u,answered:l.length,tiny:e===!0})}),r.length>0&&s.jsx(Na,{children:r.length===1?"1 warning":`${r.length} warnings`}),l.length>0&&u===0&&i.length===0&&s.jsx(y0,{children:Pa({unconfirmed:0,failed:0,answered:l.length,tiny:e===!0})})]})]}),$&&C.length>0&&(D||L)&&s.jsx(Fa,{"data-over-graph":"true",children:s.jsx(wa,{items:C,height:m0})})]}):null,$&&r.length>0&&s.jsx(It,{kind:"warned",entries:r,live:!1}),$&&a.length>0&&s.jsx(It,{kind:"refused",entries:a,onDismiss:ee,live:!1}),$&&i.length>0&&s.jsx(It,{kind:"lost",entries:i,onDismiss:K,live:!1}),$&&c.length>0&&s.jsx(It,{kind:"undelivered",entries:c,onDismiss:se,live:!1}),$&&d.length>0&&s.jsx(It,{kind:"failed",entries:d,onDismiss:q,live:!1}),$&&l.length>0&&s.jsx(It,{kind:"found",entries:l,onDismiss:ke,live:!1})]})}const h0=w.div`
  /* Never shrinks below its content: the grown rail keeps its full height and the body gives up the difference. */
  flex: 0 0 auto;
  /* Fully opaque so content scrolling under the rail never ghosts through: except a tiny panel's empty band, which paints nothing so the panel's own focus ring stays visible behind it. */
  background: ${({$tiny:e,$hasContent:t})=>e&&!t?"transparent":"var(--color-surface-panel)"};
  /* Up into the container's top inset, the band; both read --panel-rail-band, so they cannot drift. */
  margin-top: calc(-1 * var(--panel-rail-band));
  min-height: var(--panel-rail-band);

  /* On a short panel the frame keeps the band's height and the grown rail is laid over the title and body below it. */
  &[data-overlays] {
    position: relative;
    height: var(--panel-rail-band);
  }

  /* No z-index: positioned, it already paints over the header and body, which sit later in the sticky unit and the scroller in normal flow. */
  &[data-overlays] > [data-panel-rail][data-grown="true"] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    max-height: var(--panel-rail-overlay-height);
    overflow-x: hidden;
    overflow-y: auto;
    background: var(--color-surface-panel);
    border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
    box-shadow: var(--shadow-raised);
  }
`,f0=I`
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
`,p0=w.div`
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
    ${f0}
  }
`,g0=w.button`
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

  ${bn}

  &[aria-expanded="true"] {
    pointer-events: none;
  }

`,m0=86,v0=40,Fa=w.div`
  pointer-events: none;

  &[data-over-graph="true"] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }
`,x0=w.div`
  display: contents;
`,Na=w.span`
  color: ${Fe.warn};
`,b0=w.span`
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
`,y0=w.span`
  color: var(--color-info-text);
`,w0=w.span`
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
`,Qi=p.createContext(null);function Py({badges:e,children:t}){return s.jsx(Qi.Provider,{value:e,children:t})}function k0(){return p.useContext(Qi)}function Zo({severity:e,count:t=1,label:n,hidden:o}){const r=t>1;return s.jsx($0,{"data-panel-status-dot":"","data-severity":e,hidden:o,role:"img","aria-label":n??(r?`${t} ${fn[e]}`:fn[e]),$mark:ue[e],$digits:r?String(t).length:1,children:r&&s.jsx(_0,{$fill:Wn[e],$ink:lr[e],children:s.jsx(j0,{"aria-hidden":"true",children:s.jsx("text",{x:"50%",y:"50%",dy:"0.365em",textAnchor:"middle",children:t})})})})}const Da="8px",$0=w.span`
  position: relative;
  flex: 0 0 auto;
  display: inline-flex;
  &[hidden] {
    display: none;
  }
  align-items: center;
  justify-content: center;
  /* One fixed diameter whether or not a count is shown; the count is out of flow, so it cannot affect this box's size. */
  height: ${Da};
  /* The count's own size, so the width below can be counted in its digits. Digits this size are six pixels tall, which centre in the eight-pixel dot on whole pixels; at seven they are five, and one engine places the baseline half a pixel above or below the middle. */
  font-size: 8px;
  /* More than one digit grows the dot sideways into a pill, keeping its height and its place on the title's line. */
  width: ${({$digits:e})=>e>1?`calc(${e}ch + 4px)`:Da};
  border-radius: ${({$digits:e})=>e>1?"var(--radius-pill)":"var(--radius-circle)"};
  background: ${({$mark:e})=>e};
  /* A rim in a lighter tint of the dot's own fill plus a glow bloom, so the dot reads as a lit indicator. */
  box-shadow:
    0 0 0 1px color-mix(in srgb, ${({$mark:e})=>e} 78%, white),
    0 0 4px 1px ${({$mark:e})=>e};
`,_0=w.span`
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
`,j0=w.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: currentColor;
`,S0=()=>()=>{},za=()=>Sc;function Ji(){const e=Cs();return p.useSyncExternalStore(e?e.subscribe:S0,e?e.getBreakdown:za,e?e.getBreakdown:za)}const M0=()=>()=>{},Ba=()=>null;function E0(){const e=Cs();return p.useSyncExternalStore(e?e.subscribe:M0,e?e.getSummary:Ba,e?e.getSummary:Ba)}const Ir=I`
  font-size: var(--font-size-value);
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.15em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,A0=12;function R0(e,t){if(!e||typeof document>"u")return 0;const n=e.cloneNode(!0);n.textContent=t,n.style.position="fixed",n.style.visibility="hidden",n.style.pointerEvents="none",n.style.left="-99999px",n.style.top="-99999px",n.style.width="max-content",n.style.maxWidth="none",document.body.appendChild(n);const o=n.getBoundingClientRect().width;return document.body.removeChild(n),o}function T0(e,t,n){if(t<=0||n.length===0||n[0]<=0)return 0;for(let o=0;o<n.length;o++){const r=o<e?t-A0:t;if(n[o]<=r)return o}return n.length-1}function C0(e,t,n){const[o,r]=p.useState(0),a=p.useRef(o);a.current=o;const i=[t,...n].join(`
`),l=p.useCallback(()=>{const c=e.current,d=i.split(`
`);if(!c||d.length<2){a.current!==0&&(a.current=0,r(0));return}const u=d.map(g=>R0(c,g)),f=T0(a.current,c.clientWidth,u);f!==a.current&&(a.current=f,r(f))},[e,i]);return p.useLayoutEffect(()=>{l()},[l]),p.useEffect(()=>{const c=e.current;if(!c||typeof ResizeObserver>"u")return;const d=new ResizeObserver(()=>l());return d.observe(c),()=>d.disconnect()},[e,l]),{index:o,compacted:o>0}}const I0=24;function L0(e,t,n,o,r=!0){if(t<=0||n<=0)return e;const a=o!==void 0&&o>0&&o!==n;return e&&!a&&r?!(t>n+I0):n>t}function Ao(e,t={},n,o){const r=e?.parentNode;if(!e||!r)return 0;const a=e.cloneNode(!0);n!==void 0&&(a.textContent=n),Object.assign(a.style,{position:"absolute",visibility:"hidden",pointerEvents:"none",top:"0",left:"0",width:"max-content",minWidth:"0",maxWidth:"none",...t}),a.setAttribute("aria-hidden","true"),o?.(a),r.insertBefore(a,e.nextSibling);const i=a.getBoundingClientRect().width;return r.removeChild(a),i}const P0={flexDirection:"row",flexWrap:"nowrap",padding:"0",border:"0"},el='[data-panel-status-dot][data-severity="neutral"]';function O0(e){e.querySelector(el)?.removeAttribute("hidden")}function ut(e){return Number.parseFloat(e)||0}function F0(e,t,n,o,r){const[a,i]=p.useState(!1),[l,c]=p.useState(!0),d=p.useRef(a);d.current=a;const u=p.useRef(void 0),f=p.useRef(void 0),g=p.useRef(!1),m=p.useRef(o);m.current=o;const v=p.useCallback(()=>{const b=e.current;if(!b)return;const E=getComputedStyle(b),$=b.getBoundingClientRect().width-ut(E.paddingLeft)-ut(E.paddingRight),S=Ao(t.current,{},m.current),M=Ao(n.current,P0),R=n.current?.closest("[data-panel-aside-expand]")?.parentElement,A=R?getComputedStyle(R):null,F=S===0||M===0?S+M:S+ut(E.columnGap)+ut(A?.paddingLeft??"")+ut(A?.paddingRight??"")+M,y=r?.current??null;if(y?.querySelector(el)&&$>0){const L=Ao(y,{display:"inline-flex"},void 0,O0);L>0&&c(S===0||S+ut(E.columnGap)+ut(A?.paddingLeft??"")+ut(A?.paddingRight??"")+L<=$)}const D=d.current,X=$>0&&f.current!==void 0&&$<f.current;D&&X&&(g.current=!0);const N=L0(D,$,F,u.current,g.current);N!==D&&(g.current=N&&X),$>0&&(f.current=$),F>0&&(u.current=F),N!==d.current&&(d.current=N,i(N))},[e,t,n,r]),x=p.useRef({title:null,aside:null,observer:null});return p.useLayoutEffect(()=>{const b=t.current,E=n.current,$=x.current;if($.observer===null||$.title!==b||$.aside!==E){$.observer?.disconnect(),$.title=b,$.aside=E,$.observer=typeof MutationObserver>"u"?null:new MutationObserver(()=>v());for(const M of[b,E])M&&$.observer?.observe(M,{subtree:!0,childList:!0,characterData:!0,attributes:!0});const S=r?.current;S&&$.observer?.observe(S,{subtree:!0,childList:!0,characterData:!0}),v();return}$.observer.takeRecords().length>0&&v()}),p.useEffect(()=>{const b=x.current;return()=>{b.observer?.disconnect(),b.observer=null}},[]),p.useEffect(()=>{const b=e.current;if(!b||typeof ResizeObserver>"u")return;const E=new ResizeObserver(()=>v());return E.observe(b),n.current&&E.observe(n.current),()=>E.disconnect()},[e,n,v]),{collapsed:a,neutralDotFits:l}}const tl=p.createContext("full"),N0=tl.Provider;function Oy(){return p.useContext(tl)}const fo=p.createContext(null);function nl({children:e}){const[t,n]=p.useState(null),o=p.useMemo(()=>({scroller:t,registerScroller:n}),[t]);return s.jsx(fo.Provider,{value:o,children:e})}function D0({children:e}){return s.jsx(nl,{children:e})}const ol=`
  & > [${Ls}] {
    flex: 1 1 auto;
    min-height: var(--size-section-fill-floor);
  }
`,Zn=w.div`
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
  ${({$hoverTitle:e})=>e?bn:""}
  /* A hand-composed panel can put sections straight in here, so this box owns the leftover height. */
  ${ol}
`,z0=w.h3`
  margin: 0;
  /* No top inset: PanelHeader__Row carries it, so the header pays for it once. */
  padding: var(--inset-panel-header);
  ${Ir}
  /* Flush, so the all-caps glyphs centre on the box the row aligns the aside against. */
  line-height: var(--line-height-flush);
  /* One line always: a wrapped title would push the aside down. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,rl=p.forwardRef(function({compact:t,children:n,...o},r){const a=p.useRef(null),i=typeof n=="string"?n:"",l=t===void 0||i===""?B0:typeof t=="string"?[t]:t,{index:c,compacted:d}=C0(a,i,l);return s.jsx(Me,{text:d?i:void 0,children:s.jsx(z0,{...o,ref:u=>{if(a.current=u,typeof r=="function"){r(u);return}r&&(r.current=u)},"aria-label":d?i:void 0,children:c===0?n:l[c-1]})})}),B0=[],H0=w.div`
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
`,W0=w.div`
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
`,U0=w.span`
  display: flex;
  flex: 0 0 0;
  width: 0;
  overflow: hidden;
  visibility: hidden;
  & > *::before {
    content: "\\00a0";
  }
`,X0=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  /* Never grows or wraps: an aside that stops fitting collapses to the dots. */
  justify-content: flex-end;
  flex-shrink: 0;
  /* Mirrors PanelTitle's inset so the badges line up with the title. */
  padding: var(--inset-panel-header);
`,G0=w.details`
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
    ${Xt}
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

  ${({$collapsed:e})=>e&&I`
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
    `}
`,Y0=120,al=p.createContext([]);function sl(e){const t=e.map(n=>n.labels.length===0?`${n.count} ${fn[n.severity]}`:`${fn[n.severity]}: ${n.labels.join(", ")}`);return t.length===0?null:t.join(`
`)}function il({title:e,compactTitle:t,aside:n,toolbar:o,...r}){const a=Ji(),i=p.useRef(null),l=p.useRef(null),c=p.useRef(null),d=p.useRef(null),u=p.useRef(null),{collapsed:f,neutralDotFits:g}=F0(i,l,c,typeof e=="string"?e:void 0,u),[m,v]=p.useState(!1),[x,b]=p.useState(!1),E=p.useRef(null),$=p.useCallback(()=>{E.current!==null&&clearTimeout(E.current),E.current=null},[]);p.useEffect(()=>{f||(v(!1),b(!1))},[f]),p.useEffect(()=>$,[$]);const S=f&&(m||x);p.useEffect(()=>{if(!S)return;const y=X=>{X.key==="Escape"&&d.current?.contains(document.activeElement)&&(X.stopPropagation(),$(),b(!1),v(!1),u.current?.focus())},D=X=>{d.current?.contains(X.target)||($(),b(!1),v(!1))};return document.addEventListener("keydown",y,!0),document.addEventListener("pointerdown",D,!0),()=>{document.removeEventListener("keydown",y,!0),document.removeEventListener("pointerdown",D,!0)}},[S,$]);const M=p.useContext(al),R=f&&[sl(a),...M].filter(Boolean).join(`
`)||null,{anchor:A,tip:F}=yn(S?null:R);return s.jsxs(H0,{ref:i,"data-panel-header":"",...r,children:[s.jsxs(W0,{children:[e!==void 0&&s.jsx(rl,{ref:l,compact:t,children:e}),s.jsx(U0,{"aria-hidden":"true",children:s.jsx(Yn,{children:null})})]}),n!==void 0&&s.jsx(X0,{children:s.jsxs(G0,{ref:d,"data-panel-aside-expand":"","data-hovering":f&&x?"":void 0,$collapsed:f,open:f?m:!0,onToggle:y=>{f&&(v(y.currentTarget.open),y.currentTarget.open||b(!1))},onPointerEnter:y=>{!f||y.pointerType==="touch"||($(),b(!0))},onPointerLeave:y=>{y.pointerType!=="touch"&&($(),E.current=setTimeout(()=>{E.current=null,b(!1)},Y0))},children:[s.jsxs("summary",{ref:u,"data-tooltip":A["data-tooltip"],onPointerDown:A.onPointerDown,onPointerUp:A.onPointerUp,onFocus:A.onFocus,onBlur:A.onBlur,"aria-description":R??void 0,"aria-label":a.length===0&&M.length===0?"Panel status and controls":`${[...a.map(y=>`${y.count} ${fn[y.severity]}`),...M].join(", ")}. Panel status and controls`,children:[a.map(y=>s.jsx(Zo,{severity:y.severity,count:y.count},y.severity)),M.length>0?s.jsx(Zo,{severity:"neutral",count:M.length,label:M.join(", "),hidden:!g}):null,s.jsx("span",{"data-panel-aside-chevron":"","aria-hidden":"true"})]}),F,s.jsx(N0,{value:f?"collapsed":"full",children:s.jsx("div",{"data-panel-aside-full":"",ref:c,children:n})})]})}),o!==void 0&&s.jsx(ll,{children:o})]})}const ll=w.div`
  ${Er("panel-toolbar")}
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
`,cl="44px",Ha="32px",dl=`scroll-padding-block: ${cl};`,q0=w.div`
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
  ${dl}
  ${bn}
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
  ${({$loneFrame:e})=>e?`@container (width < ${V0}) {
           --panel-body-gutter: var(--inset-tiny);
           --panel-body-bottom: var(--inset-tiny);
         }`:""}
  /* The title row is out of flow entirely (see PanelHoverTop), so the body
     takes the same thin inset a lone framed drawing gets under a narrow
     container, unconditionally: a hoverTitle panel is always that narrow. */
  ${({$hoverTitle:e})=>e?`--panel-body-gutter: var(--inset-tiny);
         --panel-body-bottom: var(--inset-tiny);`:""}
  ${ol}
  /* A lone drawing is the whole body, so nothing squeezes it and it keeps giving room back. */
  ${({$loneFrame:e})=>e?`& > [${Ls}] {
           min-height: 0;
         }`:""}
`,V0="25rem";function ul({children:e,fitToSize:t,loneFrame:n,hoverTitle:o,...r}){const i=p.useContext(fo)?.registerScroller,[l,c]=p.useState(null),d=p.useCallback(f=>{i?.(f),c(f)},[i]),u=Wi(l);return s.jsx(q0,{ref:d,tabIndex:u,"data-panel-body":"",$fitToSize:t,$loneFrame:n,"data-panel-lone-frame":n?"":void 0,$hoverTitle:o,...r,children:e})}const K0="13rem",Z0=w.div`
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
  & > [${Mc}] {
    grid-column: 1 / -1;
  }
  /* A grid opened only to carry the augment slot, with nothing bound, takes no gap above it: a filling section reaches the body's bottom inset. */
  &:empty {
    display: none;
  }
`;function Q0({children:e,hoverTitle:t}){const n=p.useRef(null),o=p.useRef(null),r=tm(n,o);return s.jsx(J0,{ref:n,$fits:r,"data-panel-fit-body":"",children:s.jsx(em,{ref:o,$fits:r,$hoverTitle:t,"data-panel-fit-shifted":r&&t?"":void 0,children:e})})}const J0=w.div`
  flex: 1;
  min-height: 0;
  /* Takes back the body's gap above and its bottom inset, so the box is all the room a tiny tile has and centring is measured against it. Reads the body's own custom property rather than the raw token, so a stepped-down bottom inset (loneFrame, hoverTitle) is taken back by exactly as much. */
  margin-top: calc(-1 * var(--gap-related));
  margin-bottom: calc(-1 * var(--panel-body-bottom));
  display: flex;
  flex-direction: column;
  /* Never clips: the body owns the real boundary. */
  ${({$fits:e})=>e?"justify-content: center;":"justify-content: flex-start;"}
`,em=w.div`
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
  /* A query container, so a tiny presentation sizes its headline in cqw against the tile rather than the viewport. */
  container-type: inline-size;
`;function tm(e,t){const[n,o]=p.useState(!0);return p.useLayoutEffect(()=>{const r=e.current,a=t.current;if(!r||!a)return;const i=()=>{o(om(nm(a),r.clientHeight))};if(i(),typeof ResizeObserver>"u")return;const l=new ResizeObserver(i),c=()=>{l.observe(r),l.observe(a);for(const u of Array.from(a.children))l.observe(u)};c();const d=new MutationObserver(()=>{c(),i()});return d.observe(a,{childList:!0}),()=>{l.disconnect(),d.disconnect()}},[e,t]),n}function nm(e){const t=Array.from(e.children,n=>n.getBoundingClientRect());return t.length===0?e.scrollHeight:Math.max(...t.map(n=>n.bottom))-Math.min(...t.map(n=>n.top))}function om(e,t){return e<=t}const rm=w.div`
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
`,am=w.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding-inline: var(--bleed-inline);
  ${dl}
  ${bn}
  /* The glow indicators show scroll state, so the native bar is hidden. */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
`,Qn=w.div`
  position: absolute;
  /* Flush with the scroller's edges: the body's inset is inside the scroller, so nothing pads this. */
  left: 0;
  right: 0;
  ${({$position:e})=>e==="top"?"top: 0;":"bottom: 0;"}
  /* The box both layers fade within; each sets its own reach in its gradient stops. */
  height: ${cl};
  /* The audit reads the mask depth from the gradient stops, not from this height. */
  ${vp("panel-scroll-glow")}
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
      black ${Ha},
      black calc(100% - ${Ha}),
      transparent
    );
  }
  /* Widget-internal stacking, off the app-global z ladder so it never lifts over dashboard chrome. */
  z-index: 1;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Lr=p.forwardRef(function({children:t,framed:n,maxHeight:o,...r},a){const i=p.useRef(null),[l,c]=p.useState(null),d=p.useCallback(g=>{i.current=g,c(g)},[]);p.useImperativeHandle(a,()=>i.current);const u=ho(l,Or,Fr,Pr),f=Wi(l);return s.jsxs(rm,{...r,$framed:n,$maxHeight:o,children:[s.jsx(am,{ref:d,tabIndex:f,"data-scroll-area-inner":"",children:t}),s.jsx(Qn,{$position:"top",$visible:u.top}),s.jsx(Qn,{$position:"bottom",$visible:u.bottom})]})});function sm(e){const t=Number.parseFloat(e);if(Number.isFinite(t)){if(e.endsWith("px"))return t;if(e.endsWith("rem")){const n=typeof document>"u"?16:Number.parseFloat(getComputedStyle(document.documentElement).fontSize||"16");return t*(Number.isFinite(n)?n:16)}}}const Wa="14rem",im=5,lm="45%",cm=`min(${Rc(1,im).pxH}px, ${lm})`;function Ua(e,t){return e==="start"?`minmax(0, ${t}) minmax(0, 1fr)`:`minmax(0, 1fr) minmax(0, ${t})`}const dm=w.div`
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: grid;
  gap: 0;
  /* Every track is minmax(0, ...), or a sidebar with its own ScrollArea floors at its content and is clipped instead of scrolling. */
  ${({$axis:e,$side:t,$size:n})=>e==="inline"?`grid-template-columns: ${Ua(t,n)};
         grid-template-rows: minmax(0, 1fr);`:`grid-template-columns: minmax(0, 1fr);
         grid-template-rows: ${Ua(t,n)};`}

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
`;function um({side:e="end",size:t,placement:n="auto",railBand:o,children:r,...a}){const{ref:i,size:l}=so({w:1,h:1}),c=sm(t??Wa),d=l.w<=1||c===void 0||l.w>=c*2,u=n==="below"?"block":(n==="beside"||l.w>=l.h)&&d?"inline":"block",f=t??(u==="inline"?Wa:cm);return s.jsx(dm,{ref:i,"data-panel-split":u,$axis:u,$side:e,$size:f,$railBand:o,...a,children:r})}const hm=w(Lr)`
  /* Longhands, because jsdom drops a shorthand made of var() calls. */
  & > [data-scroll-area-inner] {
    padding-top: var(--inset-panel-top);
    padding-right: var(--gutter-panel);
    padding-bottom: var(--inset-panel-bottom);
    padding-left: var(--gutter-panel);
  }
`,fm=w.div`
  display: flex;
  flex-direction: column;
  /* Grid items floor at min-content, which would let the ScrollArea grow the track instead of scrolling. */
  min-width: 0;
  min-height: 0;
`;function hl({children:e,...t}){return s.jsx(fm,{"data-panel-sidebar":"",...t,children:s.jsx(hm,{children:e})})}const Pr={top:!1,bottom:!1};function Or(e){return{top:e.scrollTop>1,bottom:e.scrollTop+e.clientHeight<e.scrollHeight-1}}function Fr(e,t){return e.top===t.top&&e.bottom===t.bottom}const pm=w.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;function fl({children:e,railBandAbove:t,...n}){const o=p.useContext(fo),r=o?.scroller??null;p.useEffect(()=>{},[o]);const a=ho(r,Or,Fr,Pr);return s.jsxs(pm,{...n,children:[e,s.jsx(Qn,{$position:"top",$visible:a.top&&!t}),s.jsx(Qn,{$position:"bottom",$visible:a.bottom})]})}function gm(e,t){if(e===void 0||e.length===0)return t??[];if(t===null||t.length===0)return e;const n=new Set(e.map(o=>o.id));return[...e,...t.filter(o=>!n.has(o.id))]}const Fy=["sections","actions"],An=Object.freeze({});function mm({summary:e}){const t=p.useRef(e.severity),[n,o]=p.useState(0);p.useEffect(()=>{t.current!==e.severity&&(t.current=e.severity,o(a=>a+1))},[e.severity]);const r=sl(Ji());return s.jsx(vm,{$pulse:n,children:s.jsx(Me,{text:r,focusable:!0,children:s.jsx(Yn,{tone:e.severity,size:"sm",children:e.label})})})}const vm=w.span`
  display: inline-flex;
  ${({$pulse:e})=>e>0&&I`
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
`,pl=w.div`
  flex-shrink: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  padding: var(--inset-panel-footer);
  background: var(--color-surface-panel);
`,xm=w.div`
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
`;function bm({children:e}){const t=p.useContext(fo),n=ho(t?.scroller??null,Or,Fr,Pr);return s.jsx(xm,{"data-panel-sticky-top":"","data-panel-glow-top":n.top?"":void 0,children:e})}function ym({render:e}){const{ref:t,size:n}=so({w:0,h:0});return s.jsx(wm,{ref:t,"data-panel-trend":"",children:n.w>0&&n.h>0&&e(n)})}const wm=w.div`
  flex: 0 0 var(--size-panel-trend);
  height: var(--size-panel-trend);
  min-width: 0;
  overflow: hidden;
`,km=w.div`
  flex: 1 1 100%;
  min-width: 0;
`,$m=w(il)`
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
`,_m=w.div`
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
`,jm=w(at)`
  margin: 0;
  ${Ir}
  font-size: var(--font-size-caption);
  line-height: var(--line-height-flush);
  max-width: 100%;
  text-overflow: ellipsis;
  ${Zn}:hover &,
  ${Zn}:focus & {
    position: static;
    width: auto;
    height: auto;
    clip: auto;
    background: var(--color-surface-raised);
    border: var(--border-width-hairline) solid var(--color-border-strong);
    border-radius: var(--radius-pill);
    padding: var(--inset-chip);
  }
`;function Jn(e){return e.held===void 0?e.label:`${e.label}: ${Ut(e.held)}`}function Sm(e){let t=null;for(const n of e){const o=qn(n),{tone:r}=o;r===void 0||r==="neutral"||(t===null||la(r)>la(t.severity))&&(t={severity:r,label:Jn(o)})}return t}function Xa({badges:e}){return s.jsx(s.Fragment,{children:e.map(t=>s.jsx(Mm,{entry:t},t.id))})}function Mm({entry:e}){const t=qn(e),{tone:n}=t;return sr(n===void 0||n==="neutral"?null:{id:e.id,severity:n,label:Jn(t)}),null}function Em({summary:e,announcement:t}){return s.jsxs(s.Fragment,{children:[s.jsx(Me,{text:e.label,focusable:!0,children:s.jsx(Am,{children:s.jsx(Zo,{severity:e.severity})})}),s.jsx(xt,{visuallyHidden:!0,assertive:!0,children:t})]})}const Am=w.span`
  display: inline-flex;
  align-items: center;
  padding: var(--inset-chip);
`,Rm=w.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  pointer-events: auto;
`;function Tm(e){return e.hoverTitle?s.jsx(Cm,{...e}):s.jsx(gl,{...e,hoverTitleId:void 0})}function Cm(e){const t=p.useId();return s.jsx(gl,{...e,hoverTitleId:t})}function gl({panelTitle:e,compactTitle:t,panelAside:n,panelBadges:o,panelStatus:r,panelToolbar:a,panelFilter:i,panelFooter:l,panelTrend:c,inactive:d,fitToSize:u,hoverTitle:f,hoverTitleId:g,panelSidebar:m,sidebarSide:v,sidebarSize:x,sidebarPlacement:b,sections:E,sectionMinWidth:$=K0,children:S,...M}){const R=k0(),A=sa("actions"),F=sa("sections"),y=gm(o,R),D=y.map(qn).filter(U=>U.tone===void 0||U.tone==="neutral").map(U=>Jn(U)).join("\0"),X=p.useMemo(()=>D===""?[]:D.split("\0"),[D]),N=y.length===0?null:y.map(U=>{const re=qn(U),{label:me,tone:Ne,title:et}=re;return s.jsx(Me,{text:et,focusable:!0,children:s.jsx(Yn,{tone:Ne,held:re.held,report:Ne===void 0||Ne==="neutral"?void 0:{id:U.id,label:Jn(re)},children:me})},U.id)}),L=i===void 0?a:s.jsxs(s.Fragment,{children:[a,s.jsx(km,{children:Xi(i)})]}),C=r??null,Y=C!==null&&C!=="none"&&C!=="live"?C:null;sr(Y?{id:"stream",severity:ko(Y),label:ia(Y)??""}:null);const ee=E0(),pe=ee!==null&&y.some(U=>U.id===ee.id),K=Y===null?null:ia(Y),xe=pe?null:ee!==null?s.jsx(mm,{summary:ee}):Y===null||K===null?null:s.jsx(Me,{text:`Telemetry stream: ${K}`,focusable:!0,children:s.jsx(Yn,{tone:ko(Y),size:"sm",children:K})}),se=ee?.label??K,we=se===null||se===""?"":typeof e=="string"?`${e}: ${se}`:`Status: ${se}`,q=n===void 0&&xe===null&&N===null&&!A?void 0:s.jsxs(s.Fragment,{children:[n,A&&s.jsx(En,{segment:"actions",props:An}),N,xe]}),ce=ee??Sm(y)??(Y===null||K===null?null:{severity:ko(Y),label:K}),ke=ce?.severity!=="nogo"?void 0:typeof e=="string"?`${e}: ${ce.label}`:`Status: ${ce.label}`,_=n===void 0&&ce===null&&!A?y.length===0?void 0:s.jsx(Xa,{badges:y}):s.jsxs(s.Fragment,{children:[n,A&&s.jsx(En,{segment:"actions",props:An}),s.jsx(Xa,{badges:y}),ce!==null&&s.jsx(Em,{summary:ce,announcement:ke})]}),P=d!==void 0,V=P?[]:p.Children.toArray(E),ge=V.length>0,$e=S===void 0&&!F&&!u&&V.length===1&&Im(V[0]),ie=[];for(const U of V){const re=!u&&p.isValidElement(U)&&U.props.fill===!0,me=ie.at(-1);!re&&me!==void 0&&!me.fill?me.nodes.push(U):ie.push({fill:re,nodes:[U]})}ge&&!ie.some(U=>!U.fill)&&ie.push({fill:!1,nodes:[]});const qe=ie.reduce((U,re,me)=>re.fill?U:me,-1),Be=U=>Math.max(1,U.filter(re=>!(p.isValidElement(re)&&re.props.full===!0)).length),_e=[];for(const U of ie){const re=_e.length;if(U.fill){_e.push(U.nodes[0]);continue}_e.push(s.jsxs(Z0,{$min:$,$columns:Be(U.nodes),children:[U.nodes,re===qe&&s.jsx(En,{segment:"sections",props:An})]},`sections-${re}`))}const We=P?s.jsx(Ec,{reason:d}):ge?s.jsxs(s.Fragment,{children:[S,_e]}):S,He=s.jsxs(ul,{fitToSize:u,loneFrame:$e,hoverTitle:f,children:[s.jsxs(bm,{children:[s.jsx(Zi,{tiny:f}),!f&&s.jsx(al.Provider,{value:X,children:s.jsx($m,{title:e,compactTitle:t,aside:q,toolbar:L})})]}),u?s.jsx(Q0,{hoverTitle:f,children:We}):We,!ge&&!P&&s.jsx(En,{segment:"sections",props:An})]});return s.jsx(D0,{children:s.jsxs(Zn,{$railTravels:!0,$hoverTitle:f,...f?{tabIndex:0,role:"group","aria-labelledby":g,"data-tiny-panel":""}:{},...M,children:[s.jsx(fl,{railBandAbove:!0,children:m===void 0||P?He:s.jsxs(um,{side:v,size:x,placement:b,railBand:!0,children:[He,s.jsx(hl,{children:m})]})}),!P&&c!==void 0&&s.jsx(ym,{render:c}),!P&&l!==void 0&&s.jsx(pl,{children:l}),f&&s.jsxs(_m,{"data-panel-hover-title":"",children:[s.jsx(jm,{as:"h3",id:g,children:e}),_!==void 0&&s.jsx(Rm,{children:_})]}),s.jsx(xt,{visuallyHidden:!0,children:f&&ke!==void 0?"":we})]})})}function Im(e){if(!p.isValidElement(e)||e.type!==Is||e.props.fill!==!0)return!1;let t=e.props.children;for(;;){const n=p.Children.toArray(t).filter(r=>!(p.isValidElement(r)&&r.type===Zg));if(n.length!==1)return!1;const[o]=n;if(!p.isValidElement(o))return!1;if(o.type===Ng)return!0;if(o.type!==p.Fragment&&typeof o.type!="string")return!1;t=o.props.children}}const Ny=Object.assign(Tm,{Context:nl,Delay:Zi,Container:Zn,Header:il,Toolbar:ll,Footer:pl,Title:rl,Glow:fl,Body:ul,Section:Is,Sidebar:hl}),Lm={center:"center",start:"start",baseline:"baseline",stretch:"stretch"};function Dy({cols:e,minColWidth:t,fit:n=!1,gap:o="related-dense",rowGap:r,align:a="center",squares:i=!1,squareHeadingPx:l=0,squareHeadingMinPx:c,minRowHeight:d,children:u,...f}){const{justify:g="stretch",...m}=f;if(i){const v=p.Children.toArray(u).length,x=t??"120px",b=s.jsx(Nm,{$count:v,$min:x,$headingPx:l,$gap:Dt[o],$rowMin:d,children:s.jsx(Dm,{$count:v,$min:x,$headingPx:l,$gap:Dt[o],$rowMin:d,$headingMin:c,"data-grid-squares":"",children:u})});return s.jsx(Om,{$rowMin:d,...m,children:d===void 0?b:s.jsx(Fm,{children:b})})}return s.jsx(Pm,{$cols:e,$minColWidth:t,$fit:n,$gap:o,$rowGap:r,$align:a,$justify:g,...m,children:u})}const Pm=w.div`
  display: grid;
  align-items: ${({$align:e})=>Lm[e]};
  justify-items: ${({$justify:e})=>e};
  gap: ${({$gap:e,$rowGap:t})=>t?`${Dt[t]} ${Dt[e]}`:Dt[e]};
  grid-template-columns: ${({$cols:e,$minColWidth:t,$fit:n})=>e||(t?`repeat(${n?"auto-fit":"auto-fill"}, minmax(min(${t}, 100%), 1fr))`:"1fr")};
`,Om=w.div`
  container: grid-squares-width / inline-size;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  ${({$rowMin:e})=>e&&`
  flex-basis: 0;
  min-height: ${e};
`}
`,Fm=w(Lr)`
  & > [data-scroll-area-inner] {
    display: flex;
    flex-direction: column;
  }
`,Nm=w.div`
  container: grid-squares / size;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  ${({$count:e,$min:t,$headingPx:n,$gap:o,$rowMin:r})=>e0(e,t,n,o,r)}
`,Dm=w.div`
  --cols: 1;
  --rows: ${({$count:e})=>e};
  display: grid;
  flex: 1 1 0;
  min-height: 0;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  grid-template-rows: repeat(var(--rows), minmax(0, 1fr));
  gap: ${({$gap:e})=>e};
  ${({$count:e,$min:t,$headingPx:n,$rowMin:o})=>t0(e,t,n,o)}
  & > * {
    container-type: size;
    min-width: 0;
    min-height: 0;
  }
  ${({$headingPx:e,$headingMin:t})=>n0(e,t)}
`,zm={telemetry:{bg:"var(--color-go-status)",fg:"var(--color-accent-fg)",border:"var(--color-go-status)"},control:{bg:"var(--color-tag-dark-brown-bg)",fg:"var(--color-tag-yellow-fg)",border:"var(--color-tag-dark-brown-border)"},system:{bg:"var(--color-tag-blue-bg)",fg:"var(--color-tag-blue-fg)",border:"var(--color-tag-blue-border)"},kos:{bg:"var(--color-tag-purple-bg)",fg:"var(--color-tag-purple-fg)",border:"var(--color-tag-blue-border)"}},Bm={bg:"var(--color-surface-panel)",fg:"var(--color-text-dim)",border:"var(--color-border-subtle)"};function Hm(e){return zm[e]??Bm}function zy({label:e,symbol:t,name:n=!1,...o}){const r=Hm(e);return s.jsxs(Wm,{$bg:r.bg,$fg:r.fg,$border:r.border,$symbol:t!==void 0,$name:n,...o,children:[t!==void 0&&s.jsx(Um,{$name:n,"aria-hidden":"true",children:s.jsx(Xm,{children:t})}),t!==void 0?s.jsx(Gm,{$name:n,children:e}):e]})}const Wm=w.span`
  display: ${({$symbol:e})=>e?"inline-flex":"inline-block"};
  ${({$symbol:e,$name:t})=>e?I`padding: 0;`:t?I`padding: 0 var(--gap-glyph);`:I`padding: var(--inset-chip);`}
  border-radius: var(--radius-regular);
  ${({$symbol:e})=>e&&"overflow: hidden;"}
  ${({$name:e})=>e?I`
          font-size: var(--font-size-compact);
        `:I`
          font-size: var(--font-size-caption);
          font-weight: var(--font-weight-semibold);
          letter-spacing: calc(0.08em * var(--tracking-scale));
          text-transform: uppercase;
        `}

  ${({$bg:e,$fg:t,$border:n})=>I`
    background: ${e};
    color: ${t};
    border: var(--border-width-hairline) solid ${n};
  `}
`,Um=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  ${({$name:e})=>e?I`padding: 0 var(--gap-glyph);`:I`padding: var(--inset-chip);`}
  background: currentColor;
`,Xm=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3em;
  font-weight: 800;
  line-height: var(--line-height-flush);
  color: var(--color-surface-panel);
`,Gm=w.span`
  ${({$name:e})=>e?I`padding: 0 var(--gap-glyph) 0 var(--gap-glyph-tray);`:I`padding: var(--inset-chip);`}
`,ml=p.createContext(void 0);function By({marks:e,children:t}){return s.jsx(ml.Provider,{value:e,children:t})}function Ym(){return p.useContext(ml)}const vl=.89,Nr=.45;function xl({kind:e,x:t,y:n,scale:o=1,ghost:r=!1}){const a=fe[e],i=a.canvasRadius*o,l={fill:a.color,opacity:r?Nr:void 0,"data-reckoning-mark":e,"aria-hidden":!0};if(e==="held"){const d=i*vl;return s.jsx("rect",{x:t-d,y:n-d,width:2*d,height:2*d,...l})}const c=`${t},${n-i} ${t+i},${n+i*.8} ${t-i},${n+i*.8}`;return s.jsx("polygon",{points:c,...l})}function bl(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Ga(e,t,n,o,r,{ghost:a=!1,scale:i=1}={}){const l=fe[n],c=l.canvasRadius*i;if(t.save(),t.globalAlpha=a?Nr:1,t.fillStyle=bl(e,l.cssVar,l.fallback),t.beginPath(),n==="held"){const d=c*vl;t.rect(o-d,r-d,2*d,2*d)}else t.moveTo(o,r-c),t.lineTo(o+c,r+c*.8),t.lineTo(o-c,r+c*.8),t.closePath();t.fill(),t.restore()}function Hy(e,t,{held:n,modelled:o},r={}){n!==void 0&&o!==void 0&&(t.save(),t.globalAlpha=Nr,t.strokeStyle=bl(e,fe.modelled.cssVar,fe.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(o.x,o.y),t.stroke(),t.restore()),n!==void 0&&Ga(e,t,"held",n.x,n.y,{...r,ghost:o!==void 0}),o!==void 0&&Ga(e,t,"modelled",o.x,o.y,r)}const eo=14,Ye=4,Ge=6,qm=6,Ya=12,Oe=6,un=8,Rn=4.5,Qo=4,Vm=12,Km=190,Zm=80;function sn(e,t){return t<1?"":e.length<=t?e:`${e.slice(0,Math.max(1,t-1))}…`}function Qm(e,t,n,o){const r=o??e,a=r.x1-r.x0,i=e.y1-e.y0,l=a>=Km&&i>=Zm,c=l||o!==void 0,d=l||o?n:n.filter(A=>!A.detail),u=a-Oe*2-Ye*2-un-Qo,f=o!==void 0,g=Math.floor(u/Ge),m=A=>sn(A.value??Hn,g-(A.currency?A.currency.length+2:0)),v=A=>{const F=A.value??Hn;if(f)return sn(A.label,g);if(l)return`${A.label} ${F}`;const y=Math.floor((u-F.length*Ge)/Ge)-1-(A.modelled?2:0),D=sn(A.label,Math.min(y,Vm));if(D!=="")return`${D} ${F}`;const X=Math.floor(u/Ge)-(A.modelled?2:0);return sn(F,X)},x=A=>(l||f)&&A.currency?A.currency:"",b=A=>x(A)?qm+x(A).length*Ge+(A.modelled?Ya:0):A.modelled?Ya:0,E=l?0:un+Qo,$=Math.floor((a-Oe*2-Ye*2)/Ge),S=Math.max(...d.map(A=>f?E+Math.max(v(A).length*Ge,m(A).length*Ge+b(A)):E+v(A).length*Ge+b(A)),c?Math.min(t.length,$)*Ge:0),M=c?1:0,R=(d.length*(f?2:1)+M)*eo+Ye*2;return{full:l,named:c,headingChars:$,stacked:f,rows:d,text:v,valueText:m,currencyText:x,cardW:f?a:Math.min(S+Ye*2,a-Oe*2),cardH:R,headRows:M,fits:R<=i-Oe*2}}function Jm(e,t,n,o,r){const a=(i,l)=>i>=t&&i<=t+o&&l>=n&&l<=n+r;for(let i=1;i<e.cx.length;i++){const[l,c,d,u]=[e.cx[i-1],e.cy[i-1],e.cx[i],e.cy[i]];if(![l,c,d,u].every(Number.isFinite))continue;const f=Math.max(1,Math.ceil(Math.hypot(d-l,u-c)/eo));for(let g=0;g<=f;g++)if(a(l+(d-l)*g/f,c+(u-c)*g/f))return!0}return!1}function Dr({x:e,plot:t,heading:n,rows:o,column:r,avoid:a=[],traces:i=[]}){const l=Qm(t,n,o,r),{rows:c,cardW:d,cardH:u,fits:f}=l,g=t.y0+Oe,m=c.flatMap(y=>y.y===void 0||y.y===null?[]:[y.y]),v=(y,D)=>m.every(X=>e+Rn<y||e-Rn>y+d||X+Rn<D||X-Rn>D+u),x=t.x1-e-Oe,b=x>=d||x>=e-t.x0,E=y=>Math.max(t.x0+Oe,Math.min(t.x1-Oe-d,y)),$=b?[e+Oe,e-Oe-d]:[e-Oe-d,e+Oe],S=[g,t.y1-Oe-u].flatMap(y=>$.map(D=>({cardX:E(D),cardY:y}))),M=(y,D)=>i.every(X=>!Jm(X,y,D,d,u)),R=(y,D)=>a.every(X=>y+d<X.x0||y>X.x1||D+u<X.y0||D>X.y1),A=S.find(y=>v(y.cardX,y.cardY)&&M(y.cardX,y.cardY)&&R(y.cardX,y.cardY))??S.find(y=>v(y.cardX,y.cardY)&&R(y.cardX,y.cardY))??S.find(y=>v(y.cardX,y.cardY)&&M(y.cardX,y.cardY))??S.find(y=>v(y.cardX,y.cardY)),F=f?r?{cardX:r.x0,cardY:r.y0+Oe}:A:void 0;return{layout:l,place:F}}function Wy(e){return Dr(e).place!==void 0}function ev(e){const{layout:t,place:n}=Dr(e);if(n!==void 0)return{x0:n.cardX,y0:n.cardY,x1:n.cardX+t.cardW,y1:n.cardY+t.cardH}}function tv({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:i}){const{layout:l,place:c}=Dr({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:i}),{full:d,named:u,headingChars:f,stacked:g,rows:m,text:v,valueText:x,currencyText:b,cardW:E,cardH:$,headRows:S}=l,M=c!==void 0,R=c?.cardX??0,A=c?.cardY??0,F=y=>y+Ye+(d?0:un+Qo);return s.jsxs("g",{pointerEvents:"none","data-plot-crosshair":"",children:[s.jsx("line",{x1:e,y1:t.y0,x2:e,y2:t.y1,stroke:"var(--color-text-primary)",strokeWidth:1,opacity:.7}),m.map(y=>y.y===void 0||y.y===null?null:s.jsx("circle",{cx:e,cy:y.y,r:3.5,fill:y.color,stroke:"var(--color-text-primary)",strokeWidth:1},y.id)),M&&s.jsxs("g",{"data-plot-crosshair-card":"",children:[s.jsx("rect",{x:R,y:A,width:E,height:$,rx:3,fill:"var(--color-surface-panel)",stroke:"var(--color-border-strong)"}),u&&s.jsx("text",{x:R+Ye,y:A+Ye+10,fill:"var(--color-text-muted)",fontSize:10,children:sn(n,f)}),m.map((y,D)=>{const X=g?2:1,N=A+Ye+(D*X+S)*eo+10,L=N+(g?eo:0);return s.jsxs("g",{"data-plot-crosshair-row":y.id,children:[!d&&s.jsx("rect",{x:R+Ye,y:N-8,width:un,height:un,fill:y.color,"data-plot-crosshair-swatch":""}),s.jsx("text",{x:F(R),y:N,fill:y.value===null||g?"var(--color-text-faint)":y.color,fontSize:10,style:{whiteSpace:"pre"},children:v(y)}),g&&s.jsx("text",{x:F(R),y:L,fill:y.value===null?"var(--color-text-faint)":y.color,fontSize:10,style:{whiteSpace:"pre"},children:x(y)}),y.modelled&&s.jsx(xl,{kind:"modelled",x:R+E-Ye-b(y).length*Ge-(b(y)?8:4),y:L-3}),b(y)&&s.jsx("text",{x:R+E-Ye,y:L,textAnchor:"end",fill:"var(--color-text-faint)",fontSize:10,children:b(y)})]},y.id)})]})]})}const qa=720,nv=110,ov=200,Va=56,rv=20,av=112,sv=260,iv=.4,lv=300;function cv({width:e,height:t,contentWidth:n,legendHeight:o=0,cardHeight:r=0}){const a=Math.max(av,Math.ceil(n));if((t>e||e<qa)&&t>=ov)return{placement:"below"};if(e<qa||t<nv||a>Math.min(sv,e*iv)||e-a<lv)return{placement:"overlay"};const l=t>=Va+o+r;return!l&&t<Va+rv+r?{placement:"overlay"}:{placement:"beside",columnWidth:a,legendBelow:!l}}const dv={combination:"computed from several readings of the same moment","kepler-propagation":"propagated forward on two-body motion","linear-dead-reckoning":"carried forward at the last observed velocity","live-run":"flown forward from the latest readings with the controls as they are","powered-integration":"integrated forward through the burn","rate-integration":"integrated forward at the last observed rate"};function uv(e){return dv[e]}const Ka=4;function hv({clusters:e,plotY0:t,plotY1:n}){return s.jsx(s.Fragment,{children:e.map(o=>{const r=Math.min(o.from,o.lines[0]-Ka),a=Math.max(o.to,o.lines[o.lines.length-1]+Ka);return s.jsx(Me,{text:o.name,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":o.name,"data-chart-mark":"",children:[s.jsx("title",{}),s.jsx("rect",{x:r,y:t,width:a-r,height:n-t,fill:"transparent"}),o.lines.map((i,l)=>s.jsx("line",{x1:i,y1:t,x2:i,y2:n,stroke:"var(--color-text-muted)",strokeWidth:1},l)),s.jsx("text",{x:o.from,y:n-4,fill:"var(--color-text-primary)",stroke:"var(--color-surface-panel)",strokeWidth:3,paintOrder:"stroke",fontSize:10,children:o.label})]})},o.id)})})}const Lt=4,Tn=3,Jo=6;function fv(e,t){return e.x0<t.x1&&e.x1>t.x0&&e.y0<t.y1&&e.y1>t.y0}function pv(e,t){const n=(o,r)=>o>=t.x0&&o<=t.x1&&r>=t.y0&&r<=t.y1;if(e.cx.length===1)return Number.isFinite(e.cx[0])&&n(e.cx[0],e.cy[0]);for(let o=1;o<e.cx.length;o++){const[r,a,i,l]=[e.cx[o-1],e.cy[o-1],e.cx[o],e.cy[o]];if(![r,a,i,l].every(Number.isFinite))continue;const c=Math.max(1,Math.ceil(Math.hypot(i-r,l-a)/Jo));for(let d=0;d<=c;d++)if(n(r+(i-r)*d/c,a+(l-a)*d/c))return!0}return!1}function gv({plot:e,card:t,traces:n,obstacles:o}){if(t.width<=0||t.height<=0||t.width>e.x1-e.x0-Lt*2||t.height>e.y1-e.y0-Lt*2)return;const r=e.x0+Lt,a=e.x1-Lt-t.width,i=e.y0+Lt,l=e.y1-Lt-t.height;return[{x:a,y:i},{x:r,y:l},{x:a,y:l},{x:r,y:i}].find(d=>{const u={x0:d.x-Tn,y0:d.y-Tn,x1:d.x+t.width+Tn,y1:d.y+t.height+Tn};return!n.some(f=>pv(f,u))&&!o.some(f=>fv(u,f))})}function mv(e){const t=[],n=[];let o=!0;for(let r=e.y0;r<=e.y1+Jo;r+=Jo){const a=Math.min(r,e.y1);t.push(o?e.x0:e.x1,o?e.x1:e.x0),n.push(a,a),o=!o}return{cx:t,cy:n}}const vv=6,er=3;function Za(e,t){const n=e.map(c=>c.mark.label).join(", "),o=n.length*vv,r=e[0].px,a=e[e.length-1].px,i=r+er,l=i+o<=t?i:a-er-o;return{id:e.map(c=>c.mark.id).join(" "),lines:e.map(c=>c.px),label:n,name:e.map(c=>c.mark.name).join("; "),from:l,to:l+o}}function xv(e,t,n,o){const r=Math.min(...n),a=Math.max(...n),i=e.filter(c=>c.x>=r&&c.x<=a).map(c=>({mark:c,px:t(c.x)})).sort((c,d)=>c.px-d.px),l=[];for(const c of i){let d=[c],u=Za(d,o),f=l[l.length-1];for(;f&&u.from<f.cluster.to+er;)l.pop(),d=[...f.run,...d],u=Za(d,o),f=l[l.length-1];l.push({run:d,cluster:u})}return l.map(c=>c.cluster)}function bv(e,t){return e?.includes(t)??!1}function Qa(e,t){const{reckoned:n,spans:o}=e.data;return n?.some(r=>t>=r.from&&t<=r.to)?"modelled":o?.some(r=>t>=r.from&&t<=r.to&&r.status==="recorded")?"recorded":"measured"}function yv(e){const{x:t,y:n,y2:o}=e.data;let r=!0;for(let i=0;i<t.length;i++)if(!Number.isFinite(t[i])||i>0&&t[i]<t[i-1]){r=!1;break}if(r)return e;const a=t.map((i,l)=>l).filter(i=>Number.isFinite(t[i])).sort((i,l)=>t[i]-t[l]||i-l);return{...e,data:{x:a.map(i=>t[i]),y:a.map(i=>n[i]),...o?{y2:a.map(i=>o[i])}:{}}}}function wv(e,t,n){const o=e.data.x,r=e.data.y,a=Math.min(o.length,r.length);if(a===0||t<o[0]||t>o[a-1])return null;let i=0,l=a-1;for(;i<l;){const v=i+l>>1;o[v]<t?i=v+1:l=v}const c=i,d=Math.max(0,c-1);if(o[c]!==t&&c>0&&bv(e.data.breaks,c))return null;const u=t-o[d]<=o[c]-t?d:c;if(n!==void 0&&Math.abs(o[u]-t)>n)return null;const f=o[c]-o[d];if(e.readBetween&&f>0&&o[c]!==t){const v=r[d]+(r[c]-r[d])*(t-o[d])/f;return Number.isFinite(v)?{index:u,x:t,y:v,currency:Qa(e,u)}:null}const g=r[u];if(!Number.isFinite(g))return null;const m=e.data.y2?.[u];return{index:u,x:o[u],y:g,...m!==void 0&&Number.isFinite(m)?{y2:m}:{},currency:Qa(e,u)}}function kv(e){const t=new Set;for(const n of e)if(!((n.type??"line")==="band"&&!n.data.y2))for(const o of n.data.x)Number.isFinite(o)&&t.add(o);return[...t].sort((n,o)=>n-o)}function Ja(e,t,n){if(e.length===0)return null;if(t===null)return e[e.length-1];let o=0,r=e.length-1;for(;o<r;){const i=o+r>>1;e[i]<t?o=i+1:r=i}let a=o+n;return e[o]!==t&&n>0&&(a-=1),e[Math.max(0,Math.min(e.length-1,a))]}function $v({x:e,y:t,size:n,color:o,text:r}){const a=n/2,i=`M 0 ${-a} L ${a} ${a*.8} L ${-a} ${a*.8} Z`,l=`M -0.9 ${-a*.42} H 0.9 V ${a*.2} H -0.9 Z`,c=`M -0.9 ${a*.4} H 0.9 V ${a*.64} H -0.9 Z`;return s.jsx(Me,{text:r,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":r,"data-limit-crossing":"",transform:`translate(${e} ${t})`,children:[s.jsx("title",{}),s.jsx("circle",{r:12,fill:"transparent"}),s.jsx("path",{d:`${i} ${l} ${c}`,fillRule:"evenodd",fill:"var(--color-warn-mark)"}),s.jsx("path",{d:i,fill:"none",stroke:o,strokeWidth:1.5,strokeLinejoin:"round"})]})})}function yl(e,t,n){return n==="above"?e>=t:e<=t}function _v({y:e,cx:t,cy:n,limit:o,limitY:r,bad:a,breaks:i=[],step:l=!1,minGapPx:c}){const d=(b,E,$)=>{if(!E)return{index:b,x:t[b],y:n[b],entered:!1};if($===null)return{index:b,x:t[b],y:r,entered:!0};const S=n[b]-n[$],M=S===0?1:(r-n[$])/S;return{index:b,x:t[$]+(t[b]-t[$])*M,y:r,entered:!0}},u=new Set(i),f=[];let g=null,m=!1,v=!1,x=Number.NEGATIVE_INFINITY;for(let b=0;b<e.length;b++){if(!Number.isFinite(e[b])){g=null;continue}const E=yl(e[b],o,a);if(E&&!v){const $=d(b,m,l||u.has(b)?null:g),S=f[f.length-1];S!==void 0&&$.x-x<c?S.spells++:f.push({...$,spells:1}),x=$.x}v=E,m=!0,g=b}return f}const jv=1;function Sv(e,t,n,o,r){const a=n.to;if(a<1||a>=e.length)return!1;const i=o(e[a-1]),l=o(e[a]),c=r(t[a-1]),d=r(t[a]);return l>i?n.t.some((u,f)=>{const g=o(u),m=c+(d-c)*(g-i)/(l-i);return Math.abs(r(n.v[f])-m)>jv}):!1}function Ro(e,t,n,o){const r=t-e;if(r===0){const a=(n+o)/2;return()=>a}return a=>n+(a-e)/r*(o-n)}function tr(e,t,n=5){if(e===t)return Array.from({length:n},()=>e);const r=(t-e)/(n-1),a=10**Math.floor(Math.log10(r)),l=([1,2,2.5,5,10].find(g=>g*a>=r)??10)*a,c=Math.ceil(e/l)*l,d=[];for(let g=0;d.length<n;g++){const m=c+g*l;if(m>t+l*.01)break;d.push(m)}if(d.length>=2)return d;const u=Math.floor(e/l)*l,f=Math.ceil(t/l)*l;return f>u?[u,f]:[u,u+l]}function wl(e,t){const n=Math.floor(e/1e3);if(t>=36e5){const a=Math.floor(n/3600),i=Math.floor(n%3600/60),l=n%60;return`${a}:${String(i).padStart(2,"0")}:${String(l).padStart(2,"0")}`}const o=Math.floor(n/60),r=n%60;return`${o}:${String(r).padStart(2,"0")}`}function es(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let i=!1;for(let l=0;l<e.length;l++){if(!po(e[l],t[l])){i=!1;continue}const c=n(e[l]).toFixed(2),d=o(t[l]).toFixed(2),u=!i||r.includes(l);a.push(`${u?"M":"L"}${c},${d}`),i=!0,u&&kl(e,t,l,r)&&a.push(`L${c},${d}`)}return a.join(" ")}function po(e,t){return Number.isFinite(e)&&Number.isFinite(t)}function kl(e,t,n,o){return n+1>=e.length||o.includes(n+1)||!po(e[n+1],t[n+1])}function Mv(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let i=null;for(let l=0;l<e.length;l++){if(!po(e[l],t[l])){i=null;continue}const c=n(e[l]).toFixed(2),d=o(t[l]).toFixed(2);if(i===null||r.includes(l)){a.push(`M${c},${d}`),kl(e,t,l,r)&&a.push(`L${c},${d}`),i=d;continue}a.push(`H${c}`),d!==i&&a.push(`V${d}`),i=d}return a.join(" ")}function Ev(e,t,n,o,r,a=[],i=[],l=[]){if(e.length===0)return[];if(i.length===0&&l.length===0)return[{d:r(e,t,n,o,a)}];function c(x,b){const E=new Array(e.length);for(const $ of x){const S=Math.min(e.length-1,$.to);for(let M=Math.max(0,$.from);M<=S;M++)E[M]=b($)}return E}const d=c(i,x=>x.status),u=c(l,x=>x.basis),f=new Set(a),g=[];let m=0;const v=(x,b)=>{const E=x>0&&!f.has(x)?x-1:x,$=R=>R.slice(E,b+1),S=[];for(const R of a)R>E&&R<=b&&S.push(R-E);const M=r($(e),$(t),n,o,S);M!==""&&g.push({status:d[x],basis:u[x],d:M})};for(let x=1;x<=e.length;x++)(x===e.length||d[x]!==d[m]||u[x]!==u[m])&&(v(m,x-1),m=x);return g}function nr(e,t,n,o,r,a=[]){if(e.length===0)return"";const i=Math.min(e.length,t.length,n.length),l=[[]];for(let d=0;d<i;d++)a.includes(d)&&l[l.length-1].length>0&&l.push([]),po(e[d],t[d])&&Number.isFinite(n[d])&&l[l.length-1].push(d);const c=[];for(const d of l)if(d.length!==0){d.forEach((u,f)=>{const g=o(e[u]).toFixed(2),m=r(n[u]).toFixed(2);c.push(`${f===0?"M":"L"}${g},${m}`)});for(let u=d.length-1;u>=0;u--){const f=d[u],g=o(e[f]).toFixed(2),m=r(t[f]).toFixed(2);c.push(`L${g},${m}`)}c.push("Z")}return c.join(" ")}function Av(e,t,n,o){const r=[];for(const a of t){const{bandLo:i,bandHi:l,bandKind:c}=a;if(!i||!l||c===void 0)continue;const d=[];for(let f=a.from;f<=a.to&&f<e.length;f++)d.push(e[f]);const u=nr(d,i,l,n,o);u!==""&&r.push({d:u,kind:c})}return r}function ts(e,t,n,o){if(e===t){const d=(n+o)/2;return()=>d}const r=e>0?e:1e-9,a=t>r?t:r*10,i=Math.log10(r),c=Math.log10(a)-i;if(c===0){const d=(n+o)/2;return()=>d}return d=>{const u=d>0?d:r;return n+(Math.log10(u)-i)/c*(o-n)}}function Rv(e,t,n=5){if(!(e>0)||!(t>0)||t<=e)return tr(e,t,n);const o=Math.log10(e),r=Math.log10(t);if(r-o<1)return tr(e,t,n);const i=Math.ceil(o),l=Math.floor(r),c=Math.max(1,Math.ceil((l-i+1)/n)),d=[];for(let u=i;u<=l;u+=c)d.push(10**u);return d.length>0?d:[e,t]}const To=.86,ns=[[0,-1.15],[1.05,.8],[-1.05,.8]],os=.3,De={cssVar:"--color-accent-fg",color:"var(--color-accent-fg)",fallback:"rgb(0 255 136)",lost:{cssVar:"--color-nogo-mark",color:"var(--color-nogo-mark)",fallback:"rgb(255 77 77)"},squareHalf:To,triangle:ns,outlineWidth:os,keylineWidth:.2,reach:Math.max(Math.hypot(To,To),...ns.map(([e,t])=>Math.hypot(e,t)))+os/2},Tv={"aria-hidden":!0};function $l(e,t,n,o){const r=De.squareHalf;return(e==="modelled"?De.triangle:[[-r,-r],[r,-r],[r,r],[-r,r]]).map(([i,l])=>[t+i*o,n+l*o])}const _l=[{ring:"light",color:"rgb(250 250 250)",widths:2},{ring:"dark",color:"rgb(5 5 5)",widths:1}];function jl(e,t,n){const o=e==="current"?0:De.outlineWidth;return t*(o+2*n*De.keylineWidth)}function Cv({x:e,y:t,r:n,state:o="current",keyline:r=!1}){const a=o==="current"?"":$l(o,0,0,n).map(([i,l])=>`${i},${l}`).join(" ");return s.jsxs("g",{"data-vessel-mark":o,transform:`translate(${e} ${t})`,...Tv,children:[r&&_l.map(({ring:i,color:l,widths:c})=>{const d={"data-vessel-keyline":i,fill:"none",stroke:l,strokeWidth:jl(o,n,c),strokeLinejoin:"round"};return o==="current"?s.jsx("circle",{r:n,...d},i):s.jsx("polygon",{points:a,...d},i)}),o==="current"?s.jsx("circle",{r:n,fill:De.color}):s.jsx("polygon",{points:a,fill:o==="lost"?"none":fe[o].color,stroke:o==="lost"?De.lost.color:De.color,strokeWidth:n*De.outlineWidth,strokeLinejoin:"round"})]})}function Nn(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Sl(e,t,n,o,r){if(e.beginPath(),t==="current"){e.arc(n,o,r,0,Math.PI*2);return}$l(t,n,o,r).forEach(([a,i],l)=>{l===0?e.moveTo(a,i):e.lineTo(a,i)}),e.closePath()}function Iv(e,t,n,o,r){e.save(),e.lineJoin="round";for(const{color:a,widths:i}of _l)Sl(e,t,n,o,r),e.strokeStyle=a,e.lineWidth=jl(t,r,i),e.stroke();e.restore()}function Lv(e,t,n,o,r,a=4,{keyline:i=!1}={}){i&&Iv(t,n,o,r,a);const l=Nn(e,De.cssVar,De.fallback);if(t.save(),Sl(t,n,o,r,a),n==="current")t.fillStyle=l,t.fill();else{if(n!=="lost"){const c=fe[n];t.fillStyle=Nn(e,c.cssVar,c.fallback),t.fill()}t.strokeStyle=n==="lost"?Nn(e,De.lost.cssVar,De.lost.fallback):l,t.lineWidth=a*De.outlineWidth,t.lineJoin="round",t.stroke()}t.restore()}function Uy(e,t,n,o=4,r={}){const{held:a,modelled:i}=n;a!==void 0&&i!==void 0&&(t.save(),t.globalAlpha=.45,t.strokeStyle=Nn(e,fe.modelled.cssVar,fe.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(a.x,a.y),t.lineTo(i.x,i.y),t.stroke(),t.restore());for(const l of["lost","held","current","modelled"]){const c=n[l];c!==void 0&&Lv(e,t,l,c.x,c.y,o,r)}}const Ht=56;function Ml(e,t,n,o){const r=Math.max(0,Math.min(t-1,Math.floor(n))),a=Math.max(0,Math.min(t-1,Math.floor(o))),i=Math.min(t-1,r+1),l=Math.min(t-1,a+1),c=Math.max(0,Math.min(1,n-r)),d=Math.max(0,Math.min(1,o-a)),u=e[a*t+r]+(e[a*t+i]-e[a*t+r])*c,f=e[l*t+r]+(e[l*t+i]-e[l*t+r])*c;return u+(f-u)*d}const rs=400,Pv=16,Ov=8,as=.06,Fv=3.3,Nv=.6,Dv=60,zv=40,ss=[6,12],is=[48,96],Cn=2;function Co(e,t,n){const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function ls(e,t){const n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function cs(e,t){const n=t/e,o=e<=t?.07:.09,r=Fv**Math.exp(-((e-t)**2)/(2*o**2*t**2));return n**5*Math.exp(-1.25*n**4)*r}function El(e,t,n){if(!(e>0)||!(t>0)||!(n>0)||!Number.isFinite(e+t+n))return[];const o=Math.sqrt(n*2*Math.PI/rs),r=cs(o,o),a=[];for(let i=-Cn;i<=Pv*Cn;i++){const l=rs/2**(i/Cn),c=l/e,d=Co(ss[0],ss[1],c)*(1-Co(is[0],is[1],c))*(1-Co(t,2*t,l));if(d<=.001)continue;const u=2*Math.PI/l,f=Math.sqrt(n*u),g=Math.sqrt(Math.min(1,cs(f,o)/r)),m=(f>=o?as:as*g)/Math.sqrt(Cn),v=(Dv+(ls(i,1)-.5)*2*zv)*Math.PI/180;a.push({kx:u*Math.sin(v),ky:u*Math.cos(v),k:u,amplitude:m/u,omega:f,phase:ls(i,2)*2*Math.PI,weight:d})}return a.slice(0,Ov)}function Bv(e,t,n,o){let r=0;for(const a of e)r+=a.weight*a.amplitude*Math.cos(a.kx*t+a.ky*n-a.omega*o+a.phase);return r}const Dn=Al(-.25,.3,.92),Hv=2.6,Wv=Al(Dn[0],Dn[1],Dn[2]+1),Uv=.8,Xv=3,Gv=.95,Yv=.35,qv=235,Vv=.5,Kv=.35;function Al(e,t,n){const o=Math.hypot(e,t,n);return[e/o,t/o,n/o]}function Zv(e,t,n,o){const{east0:r,north0:a,dx:i,dy:l,seconds:c,colour:d,waves:u,isSea:f}=o,[g,m,v]=Dn,[x,b,E]=Wv,$=u.length,S=new Float64Array($*t),M=new Float64Array($*t),R=new Float64Array($*n),A=new Float64Array($*n);for(let L=0;L<$;L++){const C=u[L];for(let Y=0;Y<t;Y++){const ee=C.kx*(r+(Y+.5)*i);S[L*t+Y]=Math.cos(ee),M[L*t+Y]=Math.sin(ee)}for(let Y=0;Y<n;Y++){const ee=C.ky*(a-(Y+.5)*l)-C.omega*c+C.phase;R[L*n+Y]=Math.cos(ee),A[L*n+Y]=Math.sin(ee)}}const F=new Float64Array($),y=new Float64Array($),D=u.map(L=>L.kx*L.weight*L.amplitude),X=u.map(L=>L.ky*L.weight*L.amplitude),N=u.map(L=>Nv*L.k*L.weight*L.amplitude);for(let L=0;L<n;L++)for(let C=0;C<t;C++){const Y=(L*t+C)*4;if(f&&!f(C,L)){e[Y+3]=0;continue}let ee=0,pe=0,K=1;for(let P=0;P<$;P++){const V=S[P*t+C],ge=M[P*t+C],$e=R[P*n+L],ie=A[P*n+L];F[P]=V*$e-ge*ie,y[P]=ge*$e+V*ie}for(let P=0;P<$;P++){const V=$>1?1+Uv*F[(P+Xv)%$]:1;ee-=D[P]*F[P]*V,pe-=X[P]*F[P]*V,K-=N[P]*y[P]*V}const xe=1/Math.sqrt(ee*ee+pe*pe+K*K),se=(ee*g+pe*m+K*v)*xe-v,we=1+Hv*se;let q=0;const ce=(ee*x+pe*b+K*E)*xe;if(ce>Gv){let P=ce;for(let V=0;V<7;V++)P*=P;q=255*Yv*P}const ke=Math.max(0,we-1)*Kv,_=Math.min(1,we)*Vv;e[Y]=d.r*_+(255-d.r*_)*ke+q,e[Y+1]=d.g*_+(255-d.g*_)*ke+q,e[Y+2]=d.b*_+(255-d.b*_)*ke+q,e[Y+3]=qv}}function ds(e){const t=n=>{const o=n/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4};return .2126*t(e.r)+.7152*t(e.g)+.0722*t(e.b)}function Qv(e,t){const n=ds(t),o=Math.max(e.r,e.g,e.b,1),r=c=>({r:Math.min(255,e.r*c),g:Math.min(255,e.g*c),b:Math.min(255,e.b*c)});let a=0,i=255/o;for(let c=0;c<32;c++){const d=(a+i)/2;ds(r(d))<n?a=d:i=d}const l=r((a+i)/2);return{r:Math.round(l.r),g:Math.round(l.g),b:Math.round(l.b)}}const Jv=192,ex=30,tx="--color-info-mark",nx=.42;function ox(e,t){const n=e.view==="plan",o=t.scaleX,r=t.scaleYPrimary,a=1/(o(1)-o(0)),i=1/(r(1)-r(0)),l=E=>(E-o(0))*a,c=E=>(E-r(0))*i,d=Math.min(o(e.bounds.x0),o(e.bounds.x1)),u=Math.max(o(e.bounds.x0),o(e.bounds.x1)),f=Math.min(r(e.bounds.y0),r(e.bounds.y1)),g=Math.max(r(e.bounds.y0),r(e.bounds.y1)),m=n?d:Math.max(t.plotX0,d),v=n?u:Math.min(t.plotX1,u),x=n?f:Math.max(t.plotY0,f),b=n?g:Math.min(t.plotY1,g);return n&&(u<t.plotX0||d>t.plotX1||g<t.plotY0||f>t.plotY1)||!(v-m>=1&&b-x>=1)||!Number.isFinite(a+i)?null:{left:m,top:x,width:v-m,height:b-x,x0:l(m),x1:l(v),y0:c(b),y1:c(x)}}function us(e,t){if(!t)return null;e.fillStyle=t;const n=/^#([0-9a-f]{6})$/i.exec(String(e.fillStyle));if(!n)return null;const o=Number.parseInt(n[1],16);return{r:o>>16&255,g:o>>8&255,b:o&255}}function rx(e,t,n){const o=us(t,getComputedStyle(e).getPropertyValue(tx).trim());if(!o)return null;const r=n?us(t,n):null;return r?Qv(r,o):o}function ax(e,t,n,o,r,a){const i=Ht,l=(n.x1-n.x0)/i,c=(n.y1-n.y0)/i,d=t.sea,u=o.scaleYPrimary(t.bounds.y0)<o.scaleYPrimary(t.bounds.y1),f=d&&d.size>1&&d.heights.length>=d.size*d.size?(m,v)=>{const x=u?v:i-1-v;return Ml(d.heights,d.size,m/(i-1)*(d.size-1),x/(i-1)*(d.size-1))<0}:void 0,g=e.createImageData(i,i);Zv(g.data,i,i,{east0:t.origin.east+n.x0,north0:t.origin.north+n.y1,dx:l,dy:c,seconds:r,colour:a,waves:El(Math.max(l,c),n.x1-n.x0,t.gravity),isSea:f}),e.putImageData(g,0,0)}function sx(e,t,n,o,r){const{width:a,height:i}=e.canvas,l=ix(t,n,a),c=l.length>1?(l[l.length-1]-l[0])/(l.length-1):n.x1-n.x0,d=El(c,n.x1-n.x0,t.gravity),u=(t.bearingDeg??90)*Math.PI/180,f=v=>(v-n.x0)/(n.x1-n.x0)*a,g=v=>(n.y1-v)/(n.y1-n.y0)*i;e.clearRect(0,0,a,i),e.beginPath(),l.forEach((v,x)=>{const b=Bv(d,t.origin.east+v*Math.sin(u),t.origin.north+v*Math.cos(u),o);x===0?e.moveTo(f(v),g(b)):e.lineTo(f(v),g(b))});const m=`${r.r}, ${r.g}, ${r.b}`;e.strokeStyle=`rgba(${m}, 0.9)`,e.lineWidth=1,e.stroke(),e.lineTo(f(l[l.length-1]),i),e.lineTo(f(l[0]),i),e.closePath(),e.fillStyle=`rgba(${m}, ${nx})`,e.fill()}function ix(e,t,n){const o=(e.samples??[]).filter(r=>r>t.x0&&r<t.x1);return e.samples&&e.samples.length>1?[t.x0,...o,t.x1]:Array.from({length:n+1},(r,a)=>t.x0+a/n*(t.x1-t.x0))}function lx({layer:e,frame:t}){const n=ox(e,t),o=p.useRef(null),r=p.useRef(null);r.current=n?{layer:e,at:n,frame:t}:null;const a=n?e.view==="plan"?Ht:Math.max(1,Math.min(Jv,Math.round(n.width))):0,i=n?e.view==="plan"?Ht:Math.max(1,Math.round(n.height*a/n.width)):0,l=e.tint;return p.useEffect(()=>{const c=o.current,d=c?.getContext("2d")??null;if(!c||!d||a===0||i===0)return;const u=rx(c,d,l);if(!u)return;const f=()=>{const $=r.current;if(!$)return;const S=Date.now()/1e3;$.layer.view==="plan"?ax(d,$.layer,$.at,$.frame,S,u):sx(d,$.layer,$.at,S,u)};if(f(),typeof window.matchMedia!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof requestAnimationFrame!="function")return;let m=!0;const v=typeof IntersectionObserver=="function"?new IntersectionObserver($=>{m=$.some(S=>S.isIntersecting)}):null;v?.observe(c);let x=Number.NEGATIVE_INFINITY,b=0;const E=$=>{b=requestAnimationFrame(E),!(!m||document.hidden||$-x<1e3/ex)&&(x=$,f())};return b=requestAnimationFrame(E),()=>{cancelAnimationFrame(b),v?.disconnect()}},[a,i,l]),n?s.jsx("g",{"aria-hidden":"true","data-plot-layer":e.id,"data-plot-layer-kind":"water",children:s.jsx("foreignObject",{x:n.left,y:n.top,width:n.width,height:n.height,children:s.jsx("canvas",{ref:o,width:a,height:i,style:{display:"block",width:"100%",height:"100%",imageRendering:e.view==="plan"?"pixelated":"auto"}})})}):null}const cx={faint:.45,normal:.85,bright:1},dx=1.5,ux=5,hx=.9,tn=7,nn=6,Io=10,Wt=9,ht=12,fx=6.2,Lo=4,px=9,gx=13,mx=.1,hn={paintOrder:"stroke",strokeWidth:3,strokeLinejoin:"round"},Po=5,vx=.5,xx=.5;function vt(e){return ue[e.tone??"neutral"]}function xn(e){return Fe[e.tone??"neutral"]}function Je(e){return cx[e.emphasis??"normal"]}function st(e,t){return t.axis==="secondary"?e.scaleYSecondary:e.scaleYPrimary}function bx(e){const t=e.axis==="secondary"?"secondary":"primary";switch(e.kind){case"series":return{xs:e.points.map(n=>n.x),ys:e.points.map(n=>n.y),axis:t};case"region":return{xs:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.x),ys:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.y),axis:t};case"rule":return e.along==="y"?{xs:[],ys:[e.value],axis:t}:{xs:[e.value],ys:[],axis:t};case"marker":case"annotation":return{xs:[e.at.x],ys:[e.at.y],axis:t};default:return{xs:[],ys:[],axis:t}}}const zr=5.8,Pt=11,hs=4;function yx(e,t){const n=t.text.length*zr,{frame:o}=t,r=t.anchorX+t.gap,a=r+n<=o.plotX1-4?"start":"end",i=a==="start"?r:t.anchorX-t.gap,l=a==="start"?i:i-n,c=l+n,d=f=>e.some(g=>l<g.x1&&c>g.x0&&f-Pt<g.y1&&f+2>g.y0);let u=t.anchorY+3;for(let f=0;f<hs&&d(u);f++)u+=Pt;if(d(u)){u=t.anchorY+3;for(let f=0;f<hs&&d(u);f++)u-=Pt}return u=Math.min(Math.max(u,o.plotY0+Pt),o.plotY1-Pt),e.push({x0:l,x1:c,y0:u-Pt,y1:u+2}),{x:i,y:u,anchor:a}}function wx(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function kx(e){if(e.length===0)return"";const t=[`M${e[0].x.toFixed(2)},${e[0].y.toFixed(2)}`];for(let n=1;n<e.length;n++)t.push(`H${e[n].x.toFixed(2)}`,`V${e[n].y.toFixed(2)}`);return t.join(" ")}function Rl(e,t,n){if(e.length===0)return[];const o=e[0],r=e[e.length-1],a=[...e];if(t==="right"||t==="left"){const i=t==="right"?n.plotX1:n.plotX0;a.push({x:i,y:r.y},{x:i,y:o.y})}else{const i=t==="above"?n.plotY0:n.plotY1;a.push({x:r.x,y:i},{x:o.x,y:i})}return a}function $x(e,t){const n=[];for(const o of e){if(o.kind==="relief"||o.kind==="water"){const i=st(t,o),{x0:l,y0:c,x1:d,y1:u}=o.bounds;n.push([{x:t.scaleX(l),y:i(c)},{x:t.scaleX(d),y:i(c)},{x:t.scaleX(d),y:i(u)},{x:t.scaleX(l),y:i(u)}]);continue}if(o.kind!=="region"||o.hatched)continue;const r=st(t,o),a=o.boundary.map(i=>({x:t.scaleX(i.x),y:r(i.y)}));if(!(a.length<2))if(o.side==="between"){if(!o.boundaryHigh)continue;n.push([...a,...o.boundaryHigh.map(i=>({x:t.scaleX(i.x),y:r(i.y)})).reverse()])}else n.push(Rl(a,o.side,t))}return(o,r)=>n.some(a=>{let i=!1;for(let l=0,c=a.length-1;l<a.length;c=l++){const d=a[l],u=a[c];d.y>r!=u.y>r&&o<(u.x-d.x)*(r-d.y)/(u.y-d.y)+d.x&&(i=!i)}return i})}function _x({layer:e,frame:t}){if(e.stops.length===0)return null;const n=st(t,e),o=e.along==="y"?t.plotY1-t.plotY0:t.plotX1-t.plotX0;if(o<=0)return null;const r=e.along==="y"?t.plotY0:t.plotX0,a=e.along==="y"?n:t.scaleX,i=e.maxOpacity??xx,l=e.tint??vt(e),c=e.blur!==void 0?Math.ceil(e.blur*3):0,d=`plot-field-${e.id}-${t.uid}`,u=`plot-field-blur-${e.id}-${t.uid}`,f=e.along==="y"?t.plotY1:t.plotX1,g=e.stops.map(m=>({offset:(a(m.at)-r)/o*100,intensity:Math.max(0,Math.min(1,m.intensity))})).sort((m,v)=>m.offset-v.offset);return s.jsxs(s.Fragment,{children:[s.jsxs("defs",{children:[s.jsx("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:t.plotX0,y1:t.plotY0,x2:e.along==="x"?f:t.plotX0,y2:e.along==="y"?f:t.plotY0,children:g.map((m,v)=>s.jsx("stop",{offset:`${m.offset.toFixed(2)}%`,stopColor:l,stopOpacity:i*m.intensity},v))}),e.blur!==void 0&&s.jsx("filter",{id:u,children:s.jsx("feGaussianBlur",{stdDeviation:e.blur})})]}),s.jsx("rect",{"data-plot-layer":e.id,"data-plot-layer-kind":"field",x:t.plotX0-c,y:t.plotY0-c,width:t.plotX1-t.plotX0+2*c,height:t.plotY1-t.plotY0+2*c,fill:`url(#${d})`,filter:e.blur!==void 0?`url(#${u})`:void 0})]})}const jx=6,Ot=[[0,[26,32,40]],[.35,[36,52,56]],[.6,[58,70,66]],[.8,[90,90,74]],[1,[132,130,116]]];function Sx(e){const t=Math.max(0,Math.min(1,e));for(let n=1;n<Ot.length;n++)if(t<=Ot[n][0]){const[o,r]=Ot[n-1],[a,i]=Ot[n],l=a>o?(t-o)/(a-o):0;return[Math.round(r[0]+(i[0]-r[0])*l),Math.round(r[1]+(i[1]-r[1])*l),Math.round(r[2]+(i[2]-r[2])*l)]}return Ot[Ot.length-1][1]}const Mx=[150,156,160],Ex=[200,80,70];function Ax(e,t){if(t===3)return Mx;if(t!==1&&t!==2)return e;const n=.3*e[0]+.59*e[1]+.11*e[2],o=(a,i,l)=>a+(l-a)*i,r=e.map(a=>o(o(a,.5,n),.06,235));return t===1?r:r.map((a,i)=>o(a,.3,Ex[i]))}function Rx(e,t){const n=2*(t-1),o=(e%n+n)%n;return o<t?o:n-o}function Tx(e,t,n,o,r,a,i){const l=e[a*n+i],c=r?Rx(l,o):l,[d,u,f]=Ax(Sx(c/(o-1)),t[a*n+i]),g=i>0?e[a*n+i-1]:l,m=a>0?e[(a-1)*n+i]:l,v=g!==l||m!==l?.5:1;return`rgb(${Math.round(d*v)}, ${Math.round(u*v)}, ${Math.round(f*v)})`}function Cx(e,t){const{bounds:n}=e,o=st(t,e),r=t.scaleX(n.x0),a=t.scaleX(n.x1),i=o(n.y0),l=o(n.y1),c=Math.abs(a-r)/Ht,d=Math.abs(l-i)/Ht;return!(c>0)||!(d>0)?null:{left:Math.min(r,a),top:Math.min(i,l),cellW:c,cellH:d,flipRows:i<l}}function Ix(e,t){const{size:n,values:o}=e;if(!t||n<2||o.length<n*n)return null;const{left:r,top:a,cellW:i,cellH:l,flipRows:c}=t;let d=Number.POSITIVE_INFINITY,u=Number.NEGATIVE_INFINITY;for(let M=0;M<n*n;M++){const R=o[M];if(!Number.isFinite(R))return null;R<d&&(d=R),R>u&&(u=R)}const f=u-d,g=e.bandMetres!=null&&e.bandMetres>0?e.bandMetres:null,m=e.veil,v=Math.max(2,e.bands??jx),x=Ht,b=new Int16Array(x*x),E=new Uint8Array(x*x),$=m!=null&&m.length>=n*n;for(let M=0;M<x;M++)for(let R=0;R<x;R++){const A=R/(x-1)*(n-1),F=M/(x-1)*(n-1);$&&(E[M*x+R]=m[Math.round(F)*n+Math.round(A)]??0);const y=Ml(o,n,A,F);if(g!=null){b[M*x+R]=Math.floor(y/g);continue}const D=f>0?(y-d)/f:.5;b[M*x+R]=Math.max(0,Math.min(v-1,Math.floor(D*v)))}const S=[];for(let M=0;M<x;M++){const R=c?M:x-1-M;let A=0,F="";for(let y=0;y<=x;y++){const D=y<x?Tx(b,E,x,v,g!=null,M,y):"";if(y===0){F=D;continue}D===F&&y<x||(S.push(s.jsx("rect",{x:r+A*i,y:a+R*l,width:(y-A)*i+.5,height:l+.5,fill:F},`${M}-${A}`)),A=y,F=D)}}return S}function Lx({layer:e,frame:t}){const n=Cx(e,t),{values:o,size:r,veil:a,bandMetres:i,bands:l}=e,{left:c,top:d,cellW:u,cellH:f,flipRows:g}=n??{},m=p.useMemo(()=>Ix(e,n),[o,r,a,i,l,c,d,u,f,g]);return m?s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"relief",shapeRendering:"crispEdges",opacity:Je(e),"aria-hidden":"true",children:m}):null}function Px({layer:e,frame:t}){const n=p.useId(),o=st(t,e),r=d=>({x:t.scaleX(d.x),y:o(d.y)}),a=e.boundary.map(r);if(a.length<2)return null;const i=e.side==="between"?[...a,...(e.boundaryHigh??[]).map(r).reverse()]:Rl(a,e.side,t);if(e.side==="between"&&!e.boundaryHigh)return null;const l=e.side==="right"?t.plotX1-4:e.side==="left"?t.plotX0+11:a[a.length-1].x,c=(t.plotY0+t.plotY1)/2;return s.jsxs(s.Fragment,{children:[e.hatched&&s.jsx("defs",{children:s.jsx("pattern",{id:n,width:Po,height:Po,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:s.jsx("line",{x1:0,y1:0,x2:0,y2:Po,stroke:vt(e),strokeWidth:1,strokeOpacity:e.opacity??vx})})}),s.jsx("polygon",{"data-plot-layer":e.id,"data-plot-layer-kind":"region","data-hatched":e.hatched?"":void 0,points:i.map(d=>`${d.x.toFixed(2)},${d.y.toFixed(2)}`).join(" "),fill:e.hatched?`url(#${n})`:vt(e),fillOpacity:e.hatched?void 0:e.opacity??mx}),t.labels&&e.label&&s.jsx("text",{x:l,y:c,transform:`rotate(-90 ${l} ${c})`,textAnchor:"middle",fontSize:px,letterSpacing:"0.14em",fill:"var(--color-text-muted)",stroke:"var(--color-surface-raised)",...hn,children:e.label})]})}function Ox({layer:e,frame:t}){const n=st(t,e),o=e.points.map(a=>({x:t.scaleX(a.x),y:n(a.y)}));if(o.length===0)return null;const r=dx*(e.weight??1);if(e.style==="scatter"){const a=e.radius===void 0?r:Math.abs(t.scaleX(e.radius)-t.scaleX(0));return s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",fill:vt(e),opacity:Je(e),children:o.map((i,l)=>s.jsx("circle",{cx:i.x,cy:i.y,r:a},l))})}return s.jsx("path",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",d:e.style==="step"?kx(o):wx(o),fill:"none",stroke:vt(e),strokeOpacity:Je(e),strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:e.dashed?"5 3.5":void 0})}function Fx({layer:e,frame:t}){const n=st(t,e),o=e.dashed??!0,r=vt(e),a=e.along==="y",i=a?n(e.value):t.scaleX(e.value);return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"rule",x1:a?t.plotX0:i,x2:a?t.plotX1:i,y1:a?i:t.plotY0,y2:a?i:t.plotY1,stroke:r,strokeOpacity:Je(e),strokeWidth:1,strokeDasharray:o?"4 3":void 0}),t.labels&&e.label&&s.jsx("text",{x:a?t.plotX1-4:i+3,y:a?i-3:t.plotY0+10,textAnchor:a?"end":"start",fill:xn(e),fontSize:Wt,children:e.label})]})}function Nx({layer:e,frame:t,placed:n}){const o=st(t,e),r=t.scaleX(e.at.x),a=o(e.at.y),i=e.across??"x",l=vt(e),c=t.labels&&e.label?yx(n,{anchorX:r,anchorY:a,gap:tn+3,text:e.label,frame:t}):null;return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"annotation",x1:i==="x"?r-tn:r,x2:i==="x"?r+tn:r,y1:i==="x"?a:a-tn,y2:i==="x"?a:a+tn,stroke:l,strokeOpacity:Je(e),strokeWidth:1.75,strokeLinecap:"round"}),c&&e.label&&s.jsx("text",{x:c.x,y:c.y,textAnchor:c.anchor,fontSize:Wt,letterSpacing:"0.05em",fill:xn(e),fillOpacity:Je(e),children:e.label})]})}function Dx({layer:e,frame:t}){const n=st(t,e),o=t.scaleX(e.at.x),r=n(e.at.y)+(e.offsetPx??0),a=ux*(e.scale??1),i=vt(e),l=e.shape??"dot",c={"data-plot-layer":e.id,"data-plot-layer-kind":"marker",opacity:Je(e)},d=l==="none"?null:l==="vessel"?s.jsx("g",{...c,children:s.jsx(Cv,{state:e.markState??"current",x:o,y:r,r:a*hx,keyline:!0})}):l==="dot"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:i,stroke:"var(--color-surface-raised)",strokeWidth:1.5}):l==="ring"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:"none",stroke:i,strokeWidth:1.5}):l==="cross"?s.jsx("path",{...c,d:`M${o-a},${r} L${o+a},${r} M${o},${r-a} L${o},${r+a}`,stroke:i,strokeWidth:1.5,strokeLinecap:"round"}):l==="chevron-up"||l==="chevron-down"?s.jsx("polyline",{...c,points:l==="chevron-up"?`${o-a},${r+a*.5} ${o},${r-a*.5} ${o+a},${r+a*.5}`:`${o-a},${r-a*.5} ${o},${r+a*.5} ${o+a},${r-a*.5}`,fill:"none",stroke:i,strokeWidth:1.25,strokeLinecap:"round",strokeLinejoin:"round"}):null,u=(e.label?.length??0)*zr/2+3,f=l==="none"?Math.min(Math.max(o,t.plotX0+u),t.plotX1-u):o+a+3,g=l==="none"?Math.min(Math.max(r+3,t.plotY0+Wt+3),t.plotY1-4):r+3;return s.jsxs(s.Fragment,{children:[d,t.labels&&e.label&&s.jsx("text",{x:f,y:g,textAnchor:l==="none"?"middle":void 0,fontSize:Wt,fill:xn(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...hn,children:e.label})]})}function zx({layer:e,frame:t,row:n,edges:o}){const r=e.caption?2:1;if(e.anchor==="left-edge"||e.anchor==="right-edge"){const v=e.anchor==="left-edge"?t.plotX0+nn+n*ht:t.plotX1-nn-n*ht,x=t.plotY1-34;return s.jsx("text",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",x:v,y:x,transform:`rotate(-90 ${v} ${x})`,fontSize:Wt,letterSpacing:"0.14em",fill:xn(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...hn,children:e.text})}const a=e.anchor.startsWith("top"),i=e.anchor.endsWith("right"),l=v=>nn+(v?gx:0),c=i?t.plotX1-l(o.right):t.plotX0+l(o.left),d=n*(r*ht+2),u=a?t.plotY0+nn+Io+d:t.plotY1-nn-d,f=u-ht,g=Math.max(e.text.length*fx,(e.caption?.length??0)*zr)+2*Lo,m=(a?u:u-(e.caption?ht:0))-Io-1;return s.jsxs("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",textAnchor:i?"end":"start",children:[s.jsx("rect",{x:i?c-g+Lo:c-Lo,y:m,width:g,height:r*ht+1,rx:3,fill:"var(--color-surface-raised)",fillOpacity:.8}),e.caption&&s.jsx("text",{x:c,y:a?u:f,fontSize:Wt,letterSpacing:"0.05em",fill:"var(--color-text-faint)",stroke:"var(--color-surface-raised)",...hn,children:e.caption}),s.jsx("text",{x:c,y:e.caption&&a?u+ht:u,fontSize:Io,fontWeight:700,fill:xn(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...hn,children:e.text})]})}const fs={relief:-1,field:0,region:1,water:1.5,series:2,rule:3,annotation:4,marker:5,caption:6},Bx={relief:"background",water:"background",field:"background",region:"background",series:"foreground",rule:"foreground",annotation:"foreground",marker:"foreground",caption:"caption"};function Oo({layers:e,frame:t,pass:n}){const o=e.map((l,c)=>({layer:l,index:c})).filter(({layer:l})=>Bx[l.kind]===n).sort((l,c)=>fs[l.layer.kind]-fs[c.layer.kind]||(l.layer.z??0)-(c.layer.z??0)||l.index-c.index),r=new Map,a=[],i={left:e.some(l=>l.kind==="caption"&&l.anchor==="left-edge"||l.kind==="region"&&l.side==="left"&&!!l.label),right:e.some(l=>l.kind==="caption"&&l.anchor==="right-edge"||l.kind==="region"&&l.side==="right"&&!!l.label)};return s.jsx(s.Fragment,{children:o.map(({layer:l,index:c})=>{const d=`${l.id}-${c}`;switch(l.kind){case"relief":return s.jsx(Lx,{layer:l,frame:t},d);case"water":return s.jsx(lx,{layer:l,frame:t},d);case"field":return s.jsx(_x,{layer:l,frame:t},d);case"region":return s.jsx(Px,{layer:l,frame:t},d);case"series":return s.jsx(Ox,{layer:l,frame:t},d);case"rule":return s.jsx(Fx,{layer:l,frame:t},d);case"annotation":return s.jsx(Nx,{layer:l,frame:t,placed:a},d);case"marker":return s.jsx(Dx,{layer:l,frame:t},d);case"caption":{const u=r.get(l.anchor)??0;return r.set(l.anchor,u+1),s.jsx(zx,{layer:l,frame:t,row:u,edges:i},d)}default:return null}})})}function Hx(e){return e.map(t=>t.description).filter(t=>typeof t=="string"&&t.length>0)}const ps=11,In=3,Ln=4,gs=(e,t)=>e.x0<t.x1&&t.x0<e.x1&&e.y0<t.y1&&t.y0<e.y1;function Wx(e,t,n,o,r){let a=0,i=1;const l=n-e,c=o-t,d=[[-l,e-r.x0],[l,r.x1-e],[-c,t-r.y0],[c,r.y1-t]];for(const[u,f]of d){if(u===0&&f<0)return!1;if(u!==0){const g=f/u;u<0?a=Math.max(a,g):i=Math.min(i,g)}}return a<=i}function Ux(e,t){for(let n=1;n<e.cx.length;n++){const o=[e.cx[n-1],e.cy[n-1],e.cx[n],e.cy[n]];if(o.every(Number.isFinite)&&Wx(o[0],o[1],o[2],o[3],t))return!0}return!1}function Xx({labels:e,plot:t,obstacles:n,traces:o}){const r=[],a=new Map;for(const i of e){const l={y0:i.lineY-In-ps,y1:i.lineY-In},c={y0:i.lineY+In,y1:i.lineY+In+ps},d={x0:t.x1-Ln-i.width,x1:t.x1-Ln},u={x0:t.x0+Ln,x1:t.x0+Ln+i.width},f=[{...d,...l,anchor:"end"},{...d,...c,anchor:"end"},{...u,...l,anchor:"start"},{...u,...c,anchor:"start"}];let g=null;for(const m of f){if(!(m.x0>=t.x0&&m.x1<=t.x1&&m.y0>=t.y0&&m.y1<=t.y1)||r.some(b=>gs(m,b)))continue;const x=2*n.filter(b=>gs(m,b)).length+o.filter(b=>Ux(b,m)).length;(g===null||x<g.cost)&&(g={spot:m,cost:x})}if(g===null){a.set(i.id,null);continue}r.push(g.spot),a.set(i.id,{x:g.spot.anchor==="end"?g.spot.x1:g.spot.x0,y:g.spot.y1-2,anchor:g.spot.anchor})}return a}function Gx(e,t,n,o="linear"){const r=n&&Kx(t,n)?0:t;if(n&&o==="log")return Se(ze(e,r),{decimals:or(e,r).decimals});if(!n)return Se(ze(e,r),{decimals:0});const a=Yx(e,n)?e:void 0;return Se(ze(e,r),{decimals:Zx(e,r,n,a),...a?{format:a}:{}})}function Yx(e,t){const n=t.map(o=>Se(ze(e,o),{decimals:zn}));return n.some((o,r)=>r>0&&o===n[r-1])}function qx(e,t){const n=new Set(t.map(o=>Gx(e,o,t).replace(/^[\d.,\s-]+/,"")));return n.size===1?[...n][0]:void 0}function Vx(e,t,n){const o=qx(t,n);if(o===void 0)return e;const r=Ac({magnitude:0,unit:t},{format:t}).symbol,a=` (${r})`;return r!==""&&e.endsWith(a)?`${e.slice(0,-a.length)} (${o})`:e}function Kx(e,t){const n=t.length>1?Math.abs(t[1]-t[0]):0;return n>0&&Math.abs(e)<n*1e-6}const zn=3;function Tl(e){return{figure:Number.parseFloat(e.replace(/[^\d.-]/g,"")),unit:e.replace(/[\d.,\s-]/g,"")}}function or(e,t,n){const o=a=>Tl(Se(ze(e,t),{decimals:a,...n?{format:n}:{}})),r=o(zn);for(let a=0;a<zn;a++)if(o(a).figure===r.figure)return{decimals:a,unit:r.unit};return{decimals:zn,unit:r.unit}}function Zx(e,t,n,o){const r=or(e,t,o);let a=r.decimals;for(const i of n){const l=or(e,i,o);l.unit===r.unit&&(a=Math.max(a,l.decimals))}return a}function Xy(e){const t=Tl(Se(e,{decimals:3})),n=Math.abs(t.figure),o=Number.isFinite(n)&&n>0?Math.max(0,2-Math.floor(Math.log10(n))):0;return Se(e,{decimals:o})}function Fo(e,t,n){for(let o=n;o<6;o++){const r=e.map(a=>(a/t).toFixed(o));if(r.every((a,i)=>i===0||a!==r[i-1]))return o}return 6}const Qx=4,Pn=2,Jx=2.5;function eb(e,t){if(e.length===0)return!1;const n=e[e.length-1]-t;return n===0?!0:e.length===1?!1:Math.sign(e[0]-t)!==Math.sign(n)}function tb(e,t){return e==="marker"?{line:"var(--color-text-primary)",label:"var(--color-text-primary)"}:t?e==="limit"?{line:"var(--color-warn-mark)",label:"var(--color-warn-text)"}:{line:"var(--color-go-mark)",label:"var(--color-go-text)"}:{line:"var(--color-text-faint)",label:"var(--color-text-faint)"}}const nb=(e,t)=>wl(e-t[0],t[1]-t[0]),Gy=(e,t)=>wl((e-t[0])*1e3,(t[1]-t[0])*1e3),No={top:10,bottom:28,left:50};function Cl(e,t,n){const o=(a,i,l)=>Math.max(a,Math.min(l,i)),r=o(30,Math.round(e*.18),No.left);return{top:No.top,right:n?r:o(14,Math.round(e*.07),20),bottom:t<150?20:No.bottom,left:r}}const ms=e=>e.length*6.5+6,ob=4,rb=.4,ab=26,pt=14,sb=3,ib=6,lb=160,Xe=16,On=4,cb=6,on=(e,t)=>Math.min(e.length*6+8,t);function db(e,t){const n=[];let o=0,r=0;for(const a of e)r>0&&r+a>t&&(o+=1,r=0),n.push({row:o,x:r}),r+=a+cb;return{rows:e.length===0?0:o+1,positions:n}}const vs=4,ub=.03;function Do(e,t){const n=Math.max(0,Math.floor(t/6));if(e.length<=n)return e;const o=e.lastIndexOf(" (");if(o>0&&e.length-o+4<=n){const r=n-(e.length-o)-3;return`${e.slice(0,r)}...${e.slice(o)}`}return n<4?"":`${e.slice(0,n-3)}...`}function xs(e,t){const n=e.split(/(?=M)/).filter(r=>r.length>0),o=[];for(const r of n){const a=[...r.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)];if(a.length<2)continue;const i=a[0],l=a[a.length-1];o.push(`${r.trim()} L${l[1]},${t} L${i[1]},${t} Z`)}return o.length>0?o.join(" "):null}function hb(e,t,n,o,r=1){const a=[],i=ab*Math.max(.5,Math.min(2,r));for(let l=e+i/2;l<t;l+=i)for(let c=n+i/2;c<o;c+=i)a.push({key:`sg-${Math.round(l)}-${Math.round(c)}`,x:l,y:c});return a}const fb=120,pb=90,gb=70,mb=35,vb=.02,xb=2,bb=12,bs=8,yb=2,ft=14,to=6,no=12,wb=16,kb=12,$b=200,ys=10,_b=.2,ws=.6,ks="5 3",jb=.15,Sb=.25,Mb=.45,Eb="the value is inside the shaded region";function Ab(e){const t=[...e.data.y];(e.type??"line")==="band"&&e.data.y2&&t.push(...e.data.y2);for(const n of e.data.reckoned??[])n.bandLo&&n.bandHi&&t.push(...n.bandLo,...n.bandHi);e.data.spread&&t.push(...e.data.spread.lo,...e.data.spread.hi);for(const n of e.data.bridges??[])t.push(...n.v);return t.filter(Number.isFinite)}const Rb=1e-5,Tb=1e-9;function Cb({series:e,thresholds:t,yTickFormat:n}){const o=a=>a*to,r=[];for(const a of e)r.push(o(a.label.length)+8);for(const a of t){if(a.kind==="marker"&&!a.label)continue;const i=a.label??n(a.value);r.push(o(i.length)+no+8)}return Math.max(0,...r)+bb}function Ib({width:e,height:t,hasSecondary:n,series:o,thresholds:r}){const a=r.filter(u=>u.label);if(o.length===0||a.length===0)return!1;const i=Math.max(...o.map(u=>u.label.length*6+8)),l=Math.max(...a.map(u=>(u.label?.length??0)*to+no)),c=Cl(e,t,n),d=e-c.left-c.right-pt-wb;return i+l+kb>d}function Yy({series:e,xDomain:t,yDomainPrimary:n,yDomainSecondary:o,yTickValues:r,yGutter:a,xTickFormat:i=nb,yTickFormat:l=Lb,yScalePrimary:c="linear",yScaleSecondary:d="linear",thresholds:u,legend:f="overlay",hideXAxis:g=!1,density:m="chart",spatial:v=!1,gridScale:x=1,layers:b,"aria-label":E,crosshair:$=!1,xKind:S="time",xReadFormat:M,xAxisLabel:R,yAxisLabel:A,ySecondaryAxisLabel:F,yTickUnit:y,card:D,cardForms:X=1,plotNotice:N,width:L,height:C}){const Y=p.useId(),ee=Ym(),pe=m==="compact",K=pe?"none":f,xe=v,se=xe||pe,we=$&&!se&&e.some(h=>h.data.x.length>0),[q,ce]=p.useState(null),[ke,_]=p.useState(!1),[P,V]=p.useState(""),[ge,$e]=p.useState(null),[ie,qe]=p.useState(null),Be=ie?.w===L&&ie.h===C?ie.form:0,[_e,We]=p.useState(null),He=D!=null,U=_e?.form===Be?_e:null;p.useLayoutEffect(()=>{if(!ge){We(null);return}const h=()=>We(j=>{const O={w:ge.offsetWidth,h:ge.offsetHeight,form:Be};return j?.w===O.w&&j?.h===O.h&&j?.form===O.form?j:O});h();const k=new ResizeObserver(h);return k.observe(ge),()=>k.disconnect()},[ge,Be]);const re=L,me=C,Ne=e.filter(h=>h.axis==="primary"&&h.data.x.length>0),et=e.filter(h=>h.axis==="secondary"&&h.data.x.length>0),Te=et.length>0,Mt=K!=="none"&&e.length>0||(u??[]).some(h=>h.label),Ee=Cb({series:e,thresholds:u??[],yTickFormat:l}),tt=He&&U!==null&&U.w+bs<=Math.max(112,Math.ceil(Ee)),oe=se||!Mt?{placement:"overlay"}:cv({width:re,height:me,contentWidth:Ee,legendHeight:K==="none"?0:e.length*Xe+6,cardHeight:tt&&U!==null?U.h:0}),je=oe.placement==="overlay"&&!se&&K!=="none"&&me>=$b&&Ib({width:re,height:me,hasSecondary:Te,series:e,thresholds:u??[]})?{placement:"below"}:oe,J=K!=="none"&&(je.placement==="below"||je.placement==="beside"&&je.legendBelow),Ae=J?db(e.map(h=>on(h.label,re-2*On)),re-2*On):{rows:0,positions:[]},Ve=Ae.rows===0?0:Ae.rows*Xe+4,it=re>=lb,nt=!se&&!g&&!!R,bt=!se&&it&&!!A,ve=!se&&it&&Te&&!!F,be=xe?0:1,Gt=se?{top:be,right:be,bottom:be,left:be}:Cl(re,me,Te),Ke={...Gt,bottom:Gt.bottom+(nt?pt:0)+Ve},Z=Ke.top,ne=me-Ke.bottom,Ze=ne-Z,kn=p.useMemo(()=>{const h={primary:[],secondary:[]};for(const k of b??[]){const j=bx(k);h[j.axis].push(...j.ys)}return h},[b]),Et=p.useMemo(()=>$s(Ne,n,c,kn.primary),[Ne,n,c,kn]),At=p.useMemo(()=>$s(et,o,d,kn.secondary),[et,o,d,kn]),Ce=c==="log"?ts(Et[0],Et[1],ne,Z):Ro(Et[0],Et[1],ne,Z),Ie=d==="log"?ts(At[0],At[1],ne,Z):Ro(At[0],At[1],ne,Z),Br=Math.max(2,Math.min(7,Math.round(Ze/mb))),go=(h,k,j,O)=>{const z=Math.min(h,k),W=Math.max(h,k),T=(W-z)*1e-6||1e-6,G=te=>te>=z-T&&te<=W+T,ae=te=>O==="log"?Rv(z,W,te):tr(z,W,te);for(let te=j;te<=64;te*=2){const ye=ae(te).filter(G);if(ye.length<2)continue;if(ye.length<=j)return ye;const ot=(ye.length-1)/(j-1),Sn=Array.from({length:j},(Yb,Jl)=>ye[Math.round(Jl*ot)]);return Array.from(new Set(Sn))}return[z,W]},Yt=r?[...r]:go(Et[0],Et[1],Br,c==="log"?"log":"linear"),$n=Te?go(At[0],At[1],Br,d==="log"?"log":"linear"):[],Hr=(h,k)=>h.length===0?k:Math.max(k,Math.min(Math.round(re*rb),Math.max(...h.map(j=>ms(l(j,h))))+ob)),_n=bt?y&&c!=="log"?Vx(A,y,Yt):A:"",Wr=_n.length<=sb,Ur=Wr?Math.max(pt,_n.length*ib+4):pt,mo=se?Ke:{left:Math.max(Hr(Yt,Ke.left)+(bt?Ur:0),a??0),right:(Te?Hr($n,Ke.right):Ke.right)+(ve?pt:0)},Q=mo.left,vo=je.placement==="beside"?je.columnWidth:0,he=re-mo.right-vo,Le=he-Q,Xr=re-vo-pt/2,yt=Le>=fb&&Ze>=pb,le=vo>0?{x0:he+(Te?mo.right:0)+bs,y0:Z,x1:re-yb,y1:ne}:void 0,Gr=K==="none"||le||J?[]:e.map((h,k)=>({x0:Q+3,y0:Z+6+k*Xe,x1:Q+3+on(h.label,Le-6),y1:Z+6+k*Xe+13})),de=Ro(t[0],t[1],Q,he),Pl=Math.max(2,Math.min(8,Math.round(Le/gb))),qt=go(t[0],t[1],Pl,"linear"),Ol=p.useMemo(()=>{const h=[],k=qt.length-1;if(k<0)return h;const j=ms,O=6,z=T=>{const G=qt[T],ae=i(G,t,qt),te=de(G),ye=j(ae),ot=T===0?"start":T===k?"end":"middle",Sn=ot==="start"?te:ot==="end"?te-ye:te-ye/2;return{x:te,text:ae,anchor:ot,leftEdge:Sn,rightEdge:Sn+ye}},W=z(0);if(h.push({x:W.x,text:W.text,anchor:W.anchor}),k>=1){const T=z(k);if(T.leftEdge>=W.rightEdge+O){let G=W.rightEdge;for(let ae=1;ae<k;ae++){const te=z(ae);te.leftEdge>=G+O&&te.rightEdge<=T.leftEdge-O&&(h.push({x:te.x,text:te.text,anchor:te.anchor}),G=te.rightEdge)}h.push({x:T.x,text:T.text,anchor:T.anchor})}}return h},[qt,t,de,i]),Yr=(h,k,j)=>{const O=new Set,z=h.length;if(z===0||(O.add(0),z===1))return O;const W=16,T=k(h[0]),G=k(h[z-1]);if(Math.abs(G-T)<W)return O;if(!j){const te=Math.abs(k(h[1])-T),ye=Math.max(1,Math.ceil(W/Math.max(te,1e-6)));for(let ot=ye;ot<z;ot+=ye)O.add(ot);return O}let ae=T;for(let te=1;te<z-1;te++){const ye=k(h[te]);Math.abs(ye-ae)>=W&&Math.abs(G-ye)>=W&&(O.add(te),ae=ye)}return O.add(z-1),O},Fl=Yr(Yt,Ce,c==="log"),Nl=Yr($n,Ie,d==="log"),lt=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>{const k=h.axis==="primary"?Ce:Ie,j=h.type??"line";if(j==="band")return h.data.y2?{id:h.id,kind:"band",color:h.color,opacity:h.fillOpacity??_b,d:nr(h.data.x,h.data.y,h.data.y2,de,k,h.data.breaks)}:{id:h.id,kind:"noop"};if(j==="scatter"){const T=h.data.x.map((G,ae)=>({cx:de(G),cy:k(h.data.y[ae])}));return{id:h.id,kind:"scatter",color:h.color,points:T}}const O=j==="step"?Mv:es,z=(h.data.bridges??[]).filter(T=>Sv(h.data.x,h.data.y,T,de,k)),W=[...new Set([...h.data.breaks??[],...z.map(T=>T.to)])].sort((T,G)=>T-G);return{id:h.id,kind:"stroked",color:h.color,dashed:h.dashed??!1,uncertainty:[...h.data.spread?[{d:nr(h.data.x,[...h.data.spread.lo],[...h.data.spread.hi],de,k),kind:"spread"}].filter(T=>T.d!==""):[],...Av(h.data.x,h.data.reckoned??[],de,k)],segments:Ev(h.data.x,h.data.y,de,k,O,W,h.data.spans,h.data.reckoned),modelled:z.map(T=>({basis:T.basis,d:es([h.data.x[T.to-1],...T.t,h.data.x[T.to]],[h.data.y[T.to-1],...T.v,h.data.y[T.to]],de,k)})),tail:h.data.x.length>0&&(h.data.reckoned??[]).some(T=>T.to>=h.data.x.length-1)?{cx:de(h.data.x[h.data.x.length-1]),cy:k(h.data.y[h.data.y.length-1])}:null,observed:[...new Set(z.flatMap(T=>[T.to-1,T.to]))].map(T=>({cx:de(h.data.x[T]),cy:k(h.data.y[T])}))}}),[e,de,Ce,Ie]),wt=p.useMemo(()=>u?u.map(h=>{const k=h.axis??"primary",j=e.filter(z=>z.axis===k&&z.type!=="band"&&!z.dashed),O=h.kind==="limit"?j.some(z=>{const W=z.data.y.filter(T=>Number.isFinite(T));return W.length>0&&yl(W[W.length-1],h.value,h.bad)}):h.kind==="target"&&j.some(z=>eb(z.data.y,h.value));return{id:h.id,label:h.label,spokenLabel:h.spokenLabel,value:h.value,kind:h.kind,passed:O,currency:ao(h.reading,{drawsReckoning:!0}),tone:tb(h.kind,O),dashed:h.kind!=="marker",y:k==="primary"?Ce(h.value):Ie(h.value)}}):[],[u,e,Ce,Ie]),Vt=p.useMemo(()=>{const h=(k,j,O)=>Math.max(k,Math.min(O,j));return(u??[]).flatMap(k=>{if(k.kind!=="limit"||!Number.isFinite(k.value))return[];const j=k.axis??"primary",O=j==="primary"?Ce:Ie,z=O(k.value),W=k.bad==="above"?-1:1,T=k.label||`the limit at ${l(k.value)}`;return e.filter(G=>G.axis===j&&G.data.x.length>0&&(G.type??"line")!=="band"&&!G.dashed).flatMap(G=>_v({y:G.data.y,cx:G.data.x.map(de),cy:G.data.y.map(O),limit:k.value,limitY:z,bad:k.bad,breaks:G.data.breaks,step:G.type==="step"||G.type==="scatter",minGapPx:ft}).slice(yt?0:-1).map(ae=>{const te=l(G.data.y[ae.index]),ye=i(G.data.x[ae.index],t);return{key:`${k.id}-${G.id}-${ae.index}`,color:G.color,x:h(Q+ft/2+1,ae.x-ys*(ae.entered?1:-1),he-ft/2-1),y:h(Z+ft/2+1,ae.y+W*ys,ne-ft/2-1),text:ae.entered?ae.spells>1?`${G.label} went past ${T} ${ae.spells} times from ${ye}, first reading ${te}`:`${G.label} went past ${T} at ${ye}, reading ${te}`:`${G.label} was already past ${T} when this window began at ${ye}, reading ${te}`}}))})},[u,e,de,Ce,Ie,i,l,t,Q,he,Z,ne,yt]),Re=(()=>{if(!He||U===null||se)return;if(le&&tt){const z={x0:le.x0,y0:ne-U.h,x1:le.x0+U.w,y1:ne},W=Z+(K==="none"||J?0:e.length*Xe+6);return z.x1<=le.x1&&z.y0>=W?z:void 0}const h=ft/2,k=[...e.filter(z=>(z.type??"line")!=="band").flatMap(z=>{const W=z.axis==="primary"?Ce:Ie,T=z.data.x.map(de),G=z.data.y.map(W);return z.type==="scatter"?T.map((ae,te)=>({cx:[ae],cy:[G[te]]})):[{cx:T,cy:G}]}),...wt.map(z=>({cx:[Q,he],cy:[z.y,z.y]}))],j=[...Vt.map(z=>({x0:z.x-h,y0:z.y-h,x1:z.x+h,y1:z.y+h})),...K==="none"||le||J?[]:e.map((z,W)=>({x0:Q+3,y0:Z+6+W*16,x1:Q+3+Math.min(z.label.length*6+8,Le-6),y1:Z+6+W*16+13}))],O=gv({plot:{x0:Q,y0:Z,x1:he,y1:ne},card:{width:U.w,height:U.h},traces:k,obstacles:j});return O?{x0:O.x,y0:O.y,x1:O.x+U.w,y1:O.y+U.h}:void 0})(),Rt=p.useMemo(()=>{if(!yt)return new Map;const h=ft/2;return Xx({labels:wt.filter(k=>k.label).map(k=>({id:k.id,width:(k.label?.length??0)*to+(k.currency.held?no:0),lineY:k.y})),plot:le??{x0:Q,y0:Z,x1:he,y1:ne},obstacles:[...Re?[Re]:[],...Vt.map(k=>({x0:k.x-h,y0:k.y-h,x1:k.x+h,y1:k.y+h})),...K==="none"||J?[]:e.map((k,j)=>({x0:le?le.x0:Q+3,y0:Z+6+j*Xe,x1:(le?le.x0:Q+3)+on(k.label,le?le.x1-le.x0:Le-6),y1:Z+6+j*Xe+13}))],traces:(le?[]:e).filter(k=>(k.type??"line")!=="band").map(k=>({cx:k.data.x.map(de),cy:k.data.y.map(k.axis==="primary"?Ce:Ie)}))})},[yt,Re,le,wt,Vt,K,J,e,de,Ce,Ie,Q,he,Z,ne,Le]),Dl=(()=>{const h=Z+6;if(K==="none"||J||e.length===0)return h;const k=le?le.x0:Q+3,j=k+Math.max(...e.map(W=>on(W.label,le?le.x1-le.x0:Le-6))),O=wt.flatMap(W=>{const T=Rt.get(W.id);if(!W.label||!T)return[];const G=W.label.length*to+(W.currency.held?no:0),ae=T.anchor==="end"?T.x-G:T.x;return[{x0:ae,y0:T.y-9,x1:ae+G,y1:T.y+2}]});Re&&O.push(Re);const z=e.length*Xe-3;for(let W=h;W+z<=ne;W+=Xe){const T={x0:k,y0:W,x1:j,y1:W+z};if(!O.some(G=>T.x0<G.x1&&G.x0<T.x1&&T.y0<G.y1&&G.y0<T.y1))return W}return h})(),zl=e.flatMap(h=>{const k=lt.find(T=>T.id===h.id),j=k?.kind==="stroked"?k.modelled.map(T=>T.basis):[],O=h.data.reckoned??[];if(O.length===0&&j.length===0)return[];const W=[...new Set([...O.map(T=>T.basis),...j])].map(T=>`${h.label}: part of this trace is reckoned, ${uv(T)}, not measured`);return O.some(T=>T.bandLo&&T.bandHi)&&W.push(`${h.label}: ${Eb}`),W}),Bl=wt.flatMap(h=>{const k=h.spokenLabel??h.label??h.id,j=[];return h.passed&&h.kind==="limit"&&j.push(`${k}: limit passed`),h.passed&&h.kind==="target"&&j.push(`${k}: target reached`),h.currency.held&&j.push(Li(k,h.currency.caption)),h.label&&!Rt.get(h.id)&&j.length===0&&j.push(h.spokenLabel??h.label),j}),xo=[...zl,...Bl],Hl=[E??"Telemetry line chart",...Hx(b??[]),...xo].join("; "),bo=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>S==="value"?yv(h):h),[e,S]),yo=p.useMemo(()=>we?kv(bo):[],[we,bo]),Kt=Math.min(t[0],t[1]),Zt=Math.max(t[0],t[1]),Wl=S==="value"?(Zt-Kt)*ub:void 0;function qr(h){const k=bo.map(j=>{const O=wv(j,h,Wl),z=j.format??l,W=j.axis==="primary"?Ce:Ie,T=(j.type??"line")==="band";return O===null?{id:j.id,label:j.label,color:j.color,value:null}:{id:j.id,label:j.label,color:j.color,value:T&&O.y2!==void 0?`${z(O.y)} to ${z(O.y2)}`:z(O.y),currency:O.currency==="measured"?void 0:O.currency,modelled:O.currency==="modelled",y:T?void 0:W(O.y)}});if(yt)for(const j of wt)j.kind!=="marker"&&k.push({id:`threshold-${j.id}`,label:j.kind,color:j.tone.label,value:j.label??l(j.value),detail:!0,currency:j.currency.held?j.currency.mark==="modelled"?"modelled":"held":void 0,modelled:j.currency.held&&j.currency.mark==="modelled"});return{heading:(M??i)(h,t),rows:k}}function Vr(h){const{heading:k,rows:j}=qr(h);return[k,...j.map(O=>`${O.label} ${O.value??"no sample"}${O.currency?`, ${O.currency}`:""}`)].join("; ")}const Kr=e.filter(h=>(h.type??"line")!=="band").map(h=>({cx:h.data.x.map(de),cy:h.data.y.map(h.axis==="primary"?Ce:Ie)})),Zr=Re?[...Kr,mv(Re)]:Kr,Qr=He&&!se&&U!==null&&U.w>0&&U.h>0&&!Re&&Be<X-1;p.useLayoutEffect(()=>{Qr&&qe({w:L,h:C,form:Be+1})},[Qr,L,C,Be]);const Ul=h=>{let k=h,j=Number.POSITIVE_INFINITY;for(const O of yo)O<Kt||O>Zt||Math.abs(O-h)<j&&(j=Math.abs(O-h),k=O);return k},kt=we&&q!==null&&q.at>=Kt&&q.at<=Zt?Ul(q.at):null,Tt=kt===null?null:qr(kt),Qt=Tt!==null&&kt!==null?ev({x:de(kt),plot:{x0:Q,y0:Z,x1:he,y1:ne},heading:Tt.heading,rows:Tt.rows,avoid:Gr,traces:Zr}):void 0,Xl=Re!==void 0&&Qt!==void 0&&Qt.x0<Re.x1&&Qt.x1>Re.x0&&Qt.y0<Re.y1&&Qt.y1>Re.y0;function Gl(h){const k=h.currentTarget.getBoundingClientRect(),j=h.clientX-k.left;return j<Q||j>he?null:t[0]+(j-Q)/(he-Q)*(t[1]-t[0])}function Yl(h){const k=Gl(h);if(k===null){ce(j=>j?.source==="pointer"?null:j);return}ce({at:k,source:"pointer"})}function ql(h){const k=yo.filter(W=>W>=Kt&&W<=Zt),j={ArrowLeft:h.shiftKey?-10:-1,ArrowRight:h.shiftKey?10:1,Home:-k.length,End:k.length};if(h.key==="Escape"){if(q===null)return;h.preventDefault(),ce(null),V("");return}const O=j[h.key];if(O===void 0)return;h.preventDefault();const z=Ja(k,kt,O);z!==null&&(ce({at:z,source:"keys"}),V(Vr(z)))}function Vl(h){try{_(h.currentTarget.matches(":focus-visible"))}catch{_(!0)}if(q!==null)return;const k=Ja(yo.filter(j=>j>=Kt&&j<=Zt),null,0);k!==null&&(ce({at:k,source:"keys"}),V(Vr(k)))}function Kl(){_(!1),ce(h=>h?.source==="keys"?null:h),V("")}const Zl=we?{tabIndex:0,onPointerMove:Yl,onPointerLeave:()=>ce(h=>h?.source==="pointer"?null:h),onKeyDown:ql,onFocus:Vl,onBlur:Kl}:{},jn={scaleX:de,scaleYPrimary:Ce,scaleYSecondary:Ie,plotX0:Q,plotX1:he,plotY0:Z,plotY1:ne,uid:Y,labels:yt},Ql=xe&&b?$x(b,jn):()=>!1,wo=`plot-layer-clip-${Y}`,Jr=`plot-trace-clip-${Y}`,ea=ee&&!xe?xv(ee,de,t,he):[];if(Le<=0||Ze<=0)return s.jsx("svg",{width:Math.max(0,re),height:Math.max(0,me),role:"img","aria-label":"Chart too small to render",style:{display:"block"},children:s.jsx("title",{children:"Chart too small to render"})});const ta=s.jsxs("svg",{width:re,height:me,role:Vt.length>0||ea.length>0||we?"group":"img","aria-label":Hl,"aria-describedby":we?`${Y}-crosshair-hint`:void 0,...Zl,style:{fontFamily:"var(--font-family-mono)",overflow:"visible",display:"block",...we?{touchAction:"pan-y",outline:ke?"2px solid var(--color-focus)":"none",outlineOffset:2}:{}},children:[s.jsxs("defs",{children:[s.jsx("clipPath",{id:wo,children:s.jsx("rect",{x:Q,y:Z,width:Le,height:Ze})}),s.jsx("clipPath",{id:Jr,children:s.jsx("rect",{x:Q-Pn,y:Z-Pn,width:Le+2*Pn,height:Ze+2*Pn})})]}),xo.length>0&&s.jsx("title",{children:xo.join("; ")}),s.jsx("rect",{"data-plot-area":"",x:Q,y:Z,width:Le,height:Ze,fill:"var(--color-surface-panel)"}),b&&b.length>0&&s.jsx("g",{clipPath:`url(#${wo})`,children:s.jsx(Oo,{layers:b,frame:jn,pass:"background"})}),!se&&Yt.map((h,k)=>{const j=Ce(h);return s.jsxs(Mn.Fragment,{children:[s.jsx("line",{x1:Q,y1:j,x2:he,y2:j,stroke:"var(--color-border-subtle)",strokeWidth:1}),Fl.has(k)&&s.jsx("text",{x:Q-4,y:j,textAnchor:"end",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:l(h,Yt)})]},`py-${k}`)}),!se&&$n.map((h,k)=>Nl.has(k)?s.jsx("text",{x:he+4,y:Ie(h),textAnchor:"start",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:l(h,$n)},`sy-${k}`):null),!g&&!se&&qt.map((h,k)=>s.jsx("line",{x1:de(h),y1:Z,x2:de(h),y2:ne,stroke:"var(--color-border-subtle)",strokeWidth:1},`xg-${k}`)),!g&&!se&&Ol.map((h,k)=>s.jsx("text",{x:h.x,y:ne+14,textAnchor:h.anchor,fill:"var(--color-text-faint)",fontSize:11,children:h.text},`xl-${k}`)),nt&&s.jsx("text",{x:(Q+he)/2,y:me-Ve-5,textAnchor:"middle",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"x",children:Do(R,Le)}),bt&&(Wr?s.jsx("text",{x:Ur/2,y:Z+6,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:_n}):s.jsx("text",{x:pt/2,y:(Z+ne)/2,transform:`rotate(-90 ${pt/2} ${(Z+ne)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:Do(_n,Ze)})),ve&&s.jsx("text",{x:Xr,y:(Z+ne)/2,transform:`rotate(90 ${Xr} ${(Z+ne)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y2",children:Do(F,Ze)}),xe&&hb(Q,he,Z,ne,x).filter(h=>!Ql(h.x,h.y)).map(h=>s.jsx("circle",{cx:h.x,cy:h.y,r:1,fill:"var(--color-text-faint)",opacity:.35},h.key)),!se&&s.jsxs(s.Fragment,{children:[s.jsx("line",{x1:Q,y1:Z,x2:Q,y2:ne,stroke:"var(--color-border-strong)",strokeWidth:1}),s.jsx("line",{x1:Q,y1:ne,x2:he,y2:ne,stroke:"var(--color-border-strong)",strokeWidth:1}),Te&&s.jsx("line",{x1:he,y1:Z,x2:he,y2:ne,stroke:"var(--color-border-strong)",strokeWidth:1})]}),s.jsxs("g",{clipPath:`url(#${Jr})`,children:[lt.filter(h=>h.kind==="band").map(h=>s.jsx("path",{d:h.d,fill:h.color,fillOpacity:h.opacity,stroke:"none"},h.id)),lt.filter(h=>h.kind==="stroked").flatMap(h=>h.uncertainty.map((k,j)=>s.jsx("path",{d:k.d,"data-band-kind":k.kind,fill:h.color,fillOpacity:k.kind==="spread"?Sb:jb,stroke:k.kind==="bound"?h.color:"none",strokeOpacity:k.kind==="bound"?Mb:void 0,strokeWidth:k.kind==="bound"?1:void 0},`${h.id}-band-${j}`))),lt.filter(h=>h.kind==="stroked").flatMap(h=>h.segments.map((k,j)=>s.jsxs(Mn.Fragment,{children:[pe&&k.basis===void 0&&xs(k.d,ne)&&s.jsx("path",{d:xs(k.d,ne)??void 0,fill:h.color,fillOpacity:.12,stroke:"none"}),s.jsx("path",{d:k.d,"data-stream-status":k.status,"data-reckoning-basis":k.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:k.basis!==void 0?ws:void 0,strokeDasharray:k.basis!==void 0?ks:h.dashed?"4 3":void 0})]},`${h.id}-${j}`))),lt.filter(h=>h.kind==="stroked").flatMap(h=>h.modelled.map((k,j)=>s.jsx("path",{d:k.d,"data-reckoning-basis":k.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:ws,strokeDasharray:ks},`${h.id}-modelled-${j}`))),lt.map(h=>h.kind==="stroked"&&h.tail!==null?s.jsx(xl,{kind:"modelled",x:h.tail.cx,y:h.tail.cy},`${h.id}-tail`):null),lt.filter(h=>h.kind==="stroked").flatMap(h=>h.observed.map((k,j)=>s.jsx("circle",{cx:k.cx,cy:k.cy,r:Jx,fill:h.color,"data-observed-sample":""},`${h.id}-observed-${j}`))),lt.filter(h=>h.kind==="scatter").flatMap(h=>h.points.map((k,j)=>s.jsx("circle",{cx:k.cx,cy:k.cy,r:xb,fill:h.color},`${h.id}-${j}`)))]}),e.map(h=>{if(!h.headMark)return null;const k=h.axis==="primary"?Ce:Ie;let j=h.data.x.length-1;for(;j>=0&&!(Number.isFinite(h.data.x[j])&&Number.isFinite(h.data.y[j]));)j-=1;return j<0?null:s.jsx("circle",{cx:de(h.data.x[j]),cy:k(h.data.y[j]),r:Qx,fill:h.headMark==="dot"?h.color:"var(--color-surface-panel)",stroke:h.color,strokeWidth:h.headMark==="dot"?0:1.5,"data-head-mark":h.headMark},`${h.id}-head`)}),b&&b.length>0&&s.jsx("g",{clipPath:`url(#${wo})`,children:s.jsx(Oo,{layers:b,frame:jn,pass:"foreground"})}),wt.map(h=>s.jsxs(Mn.Fragment,{children:[s.jsx("line",{x1:Q,y1:h.y,x2:pe&&h.kind==="marker"?Q+24:he,y2:h.y,stroke:h.tone.line,strokeWidth:1,strokeDasharray:h.dashed?"4 3":void 0,"data-threshold-kind":h.kind,"data-threshold-passed":h.passed||void 0}),pe&&h.kind==="marker"&&h.label&&s.jsx("text",{x:Q+28,y:h.y+3.5,fill:h.tone.label,fontSize:10,children:h.label}),!(pe&&h.kind==="marker")&&h.label&&Rt.get(h.id)&&s.jsxs("text",{x:Rt.get(h.id)?.x,y:Rt.get(h.id)?.y,textAnchor:Rt.get(h.id)?.anchor,fill:h.tone.label,fontSize:10,children:[h.label,h.currency.held&&s.jsx(Yo,{size:10,kind:h.currency.mark??"held"})]})]},h.id)),s.jsx(hv,{clusters:ea,plotY0:Z,plotY1:ne}),Vt.map(h=>s.jsx($v,{x:h.x,y:h.y,size:ft,color:h.color,text:h.text},h.key)),K!=="none"&&e.map((h,k)=>{const j=J?Ae.positions[k]:void 0,O=j?me-Ve+2+j.row*Xe:Dl+k*Xe;if(!J&&O+13>ne)return null;const z=j?On+j.x:le?le.x0:Q+3,W=J?re-2*On:le?le.x1-le.x0:Le-6,T=on(h.label,W),G=Math.max(1,Math.floor((T-8)/6)),ae=h.label.length>G?`${h.label.slice(0,Math.max(1,G-1))}...`:h.label;return s.jsxs(Mn.Fragment,{children:[s.jsx("rect",{x:z,y:O,width:T,height:13,rx:2,fill:"color-mix(in srgb, var(--color-scrim) 55%, transparent)"}),s.jsx("text",{x:z+3,y:O+10,fill:h.color,fontSize:10,children:ae})]},h.id)}),b&&b.length>0&&yt&&s.jsx(Oo,{layers:b,frame:jn,pass:"caption"}),Tt!==null&&kt!==null&&s.jsx(tv,{x:de(kt),plot:{x0:Q,y0:Z,x1:he,y1:ne},heading:Tt.heading,rows:Tt.rows,avoid:Gr,traces:Zr})]}),na=He?s.jsx("div",{ref:$e,"data-plot-card":"",style:{position:"absolute",left:Re?.x0??0,top:Re?.y0??0,visibility:Re&&!Xl?"visible":"hidden",pointerEvents:"none",width:"max-content",padding:"var(--gap-line) var(--gap-related)",background:"var(--color-surface-panel)",border:"var(--border-width-hairline) solid var(--color-border-strong)",borderRadius:3},children:typeof D=="function"?D({width:Le-vs*2,height:Ze-vs*2,form:Be}):D}):null,oa=N?s.jsx("div",{"data-plot-notice":"",style:{position:"absolute",left:Q,top:Z,width:Le,height:Ze,pointerEvents:"none"},children:N}):null;return we?s.jsxs(s.Fragment,{children:[ta,na,oa,s.jsx(at,{id:`${Y}-crosshair-hint`,children:"Use the arrow keys to read the values at each sample"}),s.jsx(at,{role:"status","aria-live":"polite",children:P})]}):s.jsxs(s.Fragment,{children:[ta,na,oa]})}function $s(e,t,n,o=[]){if(t)return t;if(e.length===0&&o.length===0)return n==="log"?[1,10]:[0,1];let r=[...e.flatMap(Ab),...o.filter(Number.isFinite)];if(n==="log"&&(r=r.filter(c=>c>0)),r.length===0)return n==="log"?[1,10]:[0,1];let a=r[0],i=r[0];for(const c of r)c<a&&(a=c),c>i&&(i=c);const l=Math.max(Math.max(Math.abs(a),Math.abs(i))*Rb,Tb);if(n==="linear"||n===void 0){if(a>0&&a<(i-a)*vb&&(a=0),i===a){const c=Math.abs(a)>0?Math.abs(a)*.1:1;return[a-c,i+c]}if(i>a&&i-a<l){const c=(a+i)/2;return[c-l,c+l]}}return[a,i]}function Lb(e,t){if(e===0)return"0";const n=Math.abs(e);if(n>=1e6){const o=t?Fo(t,1e6,1):1;return`${(e/1e6).toFixed(o)}M`}if(n>=1e3){const o=t?Fo(t,1e3,1):1;return`${(e/1e3).toFixed(o)}k`}if(Number.isInteger(e))return String(e);if(n<.01){const o=Math.floor(Math.log10(n)),r=e/10**o;return Math.abs(r-1)<1e-9?`1e${o}`:`${r.toFixed(1)}e${o}`}return e.toFixed(t?Fo(t,1,2):2)}const Il=p.createContext(null);function Pb(e,t){const n=p.useContext(Il),o=n?.setFooter,r=n?.setDirty;p.useEffect(()=>(o?.(e),()=>o?.(null)),[o,e]),p.useEffect(()=>(r?.(t),()=>r?.(!1)),[r,t])}function qy(e){const{onSave:t,value:n,saved:o,saveLabel:r="Save",extra:a,disabled:i}=e,l=p.useRef(null);l.current===null&&(l.current={v:n});const c=!Nt(n,l.current.v)&&!Nt(n,o),d=p.useRef(t);d.current=t;const u=p.useMemo(()=>s.jsxs(s.Fragment,{children:[a,s.jsx(Go,{variant:"primary",type:"button",onClick:()=>d.current(),disabled:i,children:r})]}),[a,i,r]);Pb(u,c)}const Ll=p.createContext(null);let Ob=0;function Vy({children:e}){const[t,n]=p.useState([]),o=p.useCallback((i,l)=>{const c=`modal-${++Ob}`;return n(d=>[...d,{id:c,title:l?.title,titleAdornment:l?.titleAdornment,headerActions:l?.headerActions,"aria-label":l?.["aria-label"],width:l?.width,expanded:l?.expanded,content:i}]),c},[]),r=p.useCallback(i=>{n(l=>l.filter(c=>c.id!==i))},[]),a=p.useMemo(()=>({open:o,close:r}),[o,r]);return s.jsxs(Ll.Provider,{value:a,children:[e,t.map((i,l)=>s.jsx(Fb,{entry:i,isTop:l===t.length-1,onClose:()=>r(i.id)},i.id))]})}function Ky(){const e=p.useContext(Ll);if(!e)throw new Error("useModal must be used inside <ModalProvider>");return e}const _s='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function Fb({entry:e,isTop:t,onClose:n}){const o=p.useRef(null),[r,a]=p.useState(null),i=p.useRef(t);i.current=t,p.useEffect(()=>{const M=document.activeElement instanceof HTMLElement?document.activeElement:null;return()=>{if(M?.isConnected){document.documentElement.setAttribute(Ho,"");try{M.focus()}finally{document.documentElement.removeAttribute(Ho)}}}},[]);const l=p.useId(),c=p.useRef(!1),[d,u]=p.useState(null),[f,g]=p.useState(!1),[m,v]=p.useState(!1),x=p.useRef(null),b=p.useRef(f);b.current=f;const E=p.useRef(m);E.current=m;const $=p.useMemo(()=>({setFooter:u,setDirty:g}),[]),S=p.useCallback(()=>{if(b.current){v(!0);return}n()},[n]);return p.useEffect(()=>{function M(R){if(!(R.key!=="Escape"||!i.current)){if(E.current){R.stopPropagation(),v(!1);return}S()}}return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[S]),p.useEffect(()=>{m&&x.current?.focus()},[m]),p.useEffect(()=>{function M(R){const A=o.current;if(R.key!=="Tab"||!i.current||!A)return;const F=A.querySelectorAll(_s),y=F[0],D=F[F.length-1];if(F.length===0){R.preventDefault();return}if(R.shiftKey){document.activeElement===y&&(R.preventDefault(),D?.focus());return}document.activeElement===D&&(R.preventDefault(),y?.focus())}return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[]),p.useEffect(()=>{m||Array.from(o.current?.querySelectorAll(_s)??[]).find(M=>!M.matches('[role="img"]')&&!M.closest("[data-modal-adornment]"))?.focus()},[m]),s.jsx(s.Fragment,{children:Ps.createPortal(s.jsx(Nb,{ref:a,onMouseDown:M=>{c.current=M.target===M.currentTarget},onMouseUp:M=>{c.current&&M.target===M.currentTarget&&S(),c.current=!1},children:s.jsxs(Db,{ref:o,role:"dialog","aria-modal":"true","aria-labelledby":e.title?l:void 0,"aria-label":e.title?void 0:e["aria-label"],$width:e.width,$expanded:e.expanded,children:[s.jsxs(zb,{children:[e.title&&s.jsxs(Hb,{children:[s.jsx(Ub,{id:l,children:e.title}),e.titleAdornment&&s.jsx(Wb,{"data-modal-adornment":!0,children:e.titleAdornment})]}),s.jsxs(Bb,{children:[e.headerActions&&s.jsx("span",{"data-modal-adornment":!0,children:e.headerActions}),s.jsx(br,{onClick:S,"aria-label":"Close","data-tooltip":"",children:s.jsx(ri,{size:16})})]})]}),s.jsx(Xb,{children:s.jsx(Lc,{children:s.jsx(Il.Provider,{value:$,children:s.jsx(Lg.Provider,{value:r,children:e.content})})})}),d&&!m&&s.jsx(js,{children:d}),m&&s.jsxs(js,{role:"alertdialog","aria-label":"Discard unsaved changes?",children:[s.jsx(Gb,{children:"Discard unsaved changes?"}),s.jsx(Go,{variant:"ghost",type:"button",onClick:()=>v(!1),children:"Keep editing"}),s.jsx(Go,{variant:"primary",ref:x,type:"button",onClick:()=>{v(!1),n()},children:"Discard"})]})]})}),document.body)})}const Nb=w.div`
  position: fixed;
  inset: 0;
  background: color-mix(in srgb, var(--color-shadow) 72%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
`,Db=w.div`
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
`,zb=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--inset-modal-bar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,Bb=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  flex-shrink: 0;
`,Hb=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-width: 0;
`,Wb=w.span`
  display: inline-flex;
  align-items: center;
`,Ub=w.h2`
  margin: 0;
  ${Ir}
`,Xb=w(Lr)`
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
`,js=w.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-control-row);
  padding: var(--inset-modal-bar);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,Gb=w.span`
  margin-right: auto;
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
`;export{zy as $,Y1 as A,Yn as B,F1 as C,R1 as D,a1 as E,Sf as F,u1 as G,ay as H,br as I,g1 as J,Vy as K,_1 as L,D1 as M,B1 as N,L1 as O,Ny as P,z1 as Q,I1 as R,J1 as S,Q1 as T,ey as U,S1 as V,Lr as W,by as X,j1 as Y,qh as Z,H1 as _,K1 as a,ad as a$,fy as a0,yy as a1,at as a2,Nt as a3,r1 as a4,bx as a5,so as a6,Ky as a7,Pb as a8,qy as a9,M1 as aA,Xo as aB,iy as aC,ly as aD,v1 as aE,Yf as aF,x1 as aG,Yo as aH,cy as aI,dy as aJ,uy as aK,b1 as aL,py as aM,Il as aN,p1 as aO,k1 as aP,Py as aQ,h1 as aR,tv as aS,fe as aT,rd as aU,ii as aV,xl as aW,ff as aX,f1 as aY,ny as aZ,ty as a_,Gy as aa,xt as ab,ao as ac,gi as ad,od as ae,pp as af,Z1 as ag,q1 as ah,Sy as ai,By as aj,X1 as ak,Wp as al,Ta as am,It as an,T1 as ao,dg as ap,_r as aq,l1 as ar,Lc as as,O1 as at,zc as au,Fy as av,Iy as aw,d1 as ax,Zg as ay,Dy as az,V1 as b,eg as b$,fr as b0,Cr as b1,P1 as b2,Rg as b3,ai as b4,w1 as b5,vi as b6,fn as b7,ue as b8,lr as b9,If as bA,Hy as bB,Ga as bC,Lv as bD,Uy as bE,Ly as bF,cv as bG,_y as bH,ev as bI,Wy as bJ,Ns as bK,co as bL,uv as bM,Ty as bN,Li as bO,xi as bP,ki as bQ,s1 as bR,Nc as bS,ro as bT,cr as bU,Oy as bV,Cy as bW,Ji as bX,E0 as bY,yn as bZ,ng as b_,Wn as ba,Fe as bb,Wc as bc,Me as bd,_a as be,My as bf,De as bg,Cv as bh,qo as bi,Bt as bj,qn as bk,Vo as bl,ur as bm,$o as bn,hr as bo,Kc as bp,jt as bq,Ko as br,Bi as bs,Ic as bt,Lf as bu,Fs as bv,c1 as bw,ky as bx,kr as by,wy as bz,$1 as c,$r as c0,$y as c1,Yy as c2,Xy as c3,Gx as c4,Xt as c5,jy as c6,i1 as c7,id as c8,Ys as c9,Ay as ca,Yp as cb,Cp as cc,tf as cd,lf as ce,hy as cf,Of as cg,ba as ch,bn as ci,ld as cj,Ey as ck,xf as cl,cf as cm,jd as cn,ja as co,Wi as cp,Lg as cq,dd as cr,wr as cs,cd as ct,Ry as cu,y1 as d,Go as e,U1 as f,G1 as g,W1 as h,ri as i,gy as j,C1 as k,vy as l,Mf as m,my as n,Mg as o,xy as p,Ng as q,sy as r,ry as s,E1 as t,A1 as u,oy as v,N1 as w,m1 as x,Ef as y,Vh as z};
