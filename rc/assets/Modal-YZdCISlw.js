import{j as s}from"./ext-react-jsx-runtime-Cf8x2fCZ.js";import w,{css as I,createGlobalStyle as sc,keyframes as sr}from"./ext-styled-components-DAuodqsN.js";import{r as p,R as An}from"./ext-react-C0MU9AHG.js";import{h as Rs,l as ic}from"./logger-2_QM1wvD.js";import{dY as ze,fW as Et,em as St,f_ as Ts,eM as la,dI as lc,gj as un,gq as Wn,eh as Cs,ad as cc}from"./context-BdUsfTKm.js";import{aW as dc}from"./ksp-enum-names-C9UNJOaF.js";import{R as uc,d as Dn,F as hc,e as Is,ae as fc,a5 as pc}from"./use-command-DJTjoGnb.js";import{Q as gc,T as mc,H as je,l as Gt,U as ir,N as Un,V as vc,X as xc,B as lr,Y as cr,Z as bc,_ as yc,$ as wc,a0 as Ls,a1 as kc,a2 as $c,n as _c,p as ca,a3 as jc,a4 as Sc,a5 as Mc,a6 as Ec,a7 as Ac,J as Bt,v as Rc,e as Ps,K as Tc,x as Os,a8 as Cc,S as Fs,a9 as Ns,E as da,f as ua,s as _o,A as Rn,aa as ha,ab as Ic,ac as Lc,q as Pc}from"./contributionsRead-a7uzxmyz.js";import{r as Ds}from"./ext-react-dom-DVisZhm3.js";import"./use-transmissions-CYB58v_h.js";import"./provider-patches-I2nQxQZl.js";import{gridToPixels as Oc}from"./ext-ui-kit-grid-CYQFMmYG.js";const h1={colors:{text:{primary:"var(--color-text-primary)",muted:"var(--color-text-muted)",dim:"var(--color-text-dim)",faint:"var(--color-text-faint)",inverse:"var(--color-text-inverse)"},surface:{app:"var(--color-surface-app)",panel:"var(--color-surface-panel)",raised:"var(--color-surface-raised)",sunken:"var(--color-surface-sunken)"},border:{subtle:"var(--color-border-subtle)",strong:"var(--color-border-strong)"},accent:{fg:"var(--color-accent-fg)",bg:"var(--color-accent-bg)"},focus:"var(--color-focus)",palette:{go1:"var(--status-go-1)",go2:"var(--status-go-2)",go3:"var(--status-go-3)",go4:"var(--status-go-4)",nogo1:"var(--status-nogo-1)",nogo2:"var(--status-nogo-2)",nogo3:"var(--status-nogo-3)",warn1:"var(--status-warn-1)",warn2:"var(--status-warn-2)",warn3:"var(--status-warn-3)",warn4:"var(--status-warn-4)",info1:"var(--status-info-1)",onFill:"var(--status-on-fill)"},tag:{blueFg:"var(--color-tag-blue-fg)",blueBg:"var(--color-tag-blue-bg)",blueBorder:"var(--color-tag-blue-border)",purpleFg:"var(--color-tag-purple-fg)",purpleBg:"var(--color-tag-purple-bg)",purpleBorder:"var(--color-tag-purple-border)",yellowFg:"var(--color-tag-yellow-fg)",yellowBg:"var(--color-tag-yellow-bg)",yellowBorder:"var(--color-tag-yellow-border)",darkBrownBg:"var(--color-tag-dark-brown-bg)",darkBrownBorder:"var(--color-tag-dark-brown-border)",cyanFg:"var(--color-tag-cyan-fg)",orangeFg:"var(--color-tag-orange-fg)",redFg:"var(--color-tag-red-fg)"},marker:{prograde:"var(--color-marker-prograde)",normal:"var(--color-marker-normal)",radial:"var(--color-marker-radial)",maneuver:"var(--color-marker-maneuver)",target:"var(--color-marker-target)"},shadow:"var(--color-shadow)",scrim:"var(--color-scrim)",imagery:{ksc:"var(--color-imagery-ksc)",launchSite:"var(--color-imagery-launch-site)",contract:"var(--color-imagery-contract)",anomaly:"var(--color-imagery-anomaly)",other:"var(--color-imagery-other)"},highlight:"var(--color-highlight)",alarm:{set:"var(--color-alarm-set)",arm:"var(--color-alarm-arm)",fire:"var(--color-alarm-fire)",notice:"var(--color-alarm-notice)",offline:"var(--color-alarm-offline)",overlay:"var(--color-alarm-overlay)"},poll:{go:"var(--color-poll-go)",noGo:"var(--color-poll-no-go)",abort:"var(--color-poll-abort)",none:"var(--color-poll-none)"},diagram:{orbitBurn:"var(--color-diagram-orbit-burn)",orbitRetro:"var(--color-diagram-orbit-retro)",atmosphereOxygen:"var(--color-diagram-atmosphere-oxygen)",atmosphereInert:"var(--color-diagram-atmosphere-inert)",encounter:"var(--color-diagram-encounter)",flyby:"var(--color-diagram-flyby)",impact:"var(--color-diagram-impact)",depthAbove:"var(--color-diagram-depth-above)",depthLevel:"var(--color-diagram-depth-level)",depthBelow:"var(--color-diagram-depth-below)",dockingMisaligned:"var(--color-diagram-docking-misaligned)",signalLive:"var(--color-diagram-signal-live)",danger:"var(--color-diagram-danger)",power:"var(--color-diagram-power)"},data:["var(--color-data-1)","var(--color-data-2)","var(--color-data-3)","var(--color-data-4)","var(--color-data-5)","var(--color-data-6)","var(--color-data-7)","var(--color-data-8)","var(--color-data-9)","var(--color-data-10)","var(--color-data-11)","var(--color-data-12)","var(--color-data-13)","var(--color-data-14)","var(--color-data-15)","var(--color-data-16)","var(--color-data-17)","var(--color-data-18)","var(--color-data-19)","var(--color-data-20)","var(--color-data-21)","var(--color-data-22)","var(--color-data-23)","var(--color-data-24)"]},typography:{family:{mono:"var(--font-family-mono)"},size:{xs:"var(--font-size-xs)",sm:"var(--font-size-sm)",base:"var(--font-size-base)",lg:"var(--font-size-lg)"},microSize:"var(--font-size-2xs)",lineHeight:{flush:"var(--line-height-flush)",tight:"var(--line-height-tight)",body:"var(--line-height-body)",prose:"var(--line-height-prose)"},weight:{semibold:"var(--font-weight-semibold)",bold:"var(--font-weight-bold)"},iconSize:{control:"var(--icon-size-control)",standalone:"var(--icon-size-standalone)"}},radius:{regular:"var(--radius-regular)",floating:"var(--radius-floating)",displayFrame:"var(--radius-display-frame)",displayFrameAside:"var(--radius-display-frame-aside)",pill:"var(--radius-pill)",banner:"var(--radius-banner)"},space:{hair:"var(--space-hair)",2:"var(--space-2)",4:"var(--space-4)",6:"var(--space-6)",8:"var(--space-8)",10:"var(--space-10)",12:"var(--space-12)",16:"var(--space-16)",24:"var(--space-24)"},sizes:{controlHeight:"var(--control-height)",fab:"var(--fab-size)"},density:{related:{comfortable:"var(--gap-related-comfortable)",compact:"var(--gap-related-compact)",dense:"var(--gap-related-dense)",packed:"var(--gap-related-packed)"},section:{comfortable:"var(--gap-section-comfortable)",compact:"var(--gap-section-compact)"},panelGutter:"var(--gutter-panel)",screenGutter:"var(--gutter-screen)"},floating:{padding:"var(--inset-floating)"},borderWidth:{hairline:"var(--border-width-hairline)",strong:"var(--border-width-strong)"},motion:{standard:"var(--ease-standard)",emphasis:"var(--ease-emphasis)"}};function f1({children:e,layout:t="inline",...n}){return s.jsx(Nc,{$layout:t,...n,children:e})}const Fc={inline:I``,fill:I`
    width: 100%;
    height: 100%;
    flex: 1;
    min-height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    padding: var(--inset-empty-state);
  `},Nc=w.div`
  color: var(--color-text-muted);
  font-size: var(--font-size-compact);
  letter-spacing: calc(0.04em * var(--tracking-scale));

  ${({$layout:e})=>Fc[e]}
`,Fe={neutral:"var(--color-neutral-text)",info:"var(--color-info-text)",go:"var(--color-go-text)",caution:"var(--color-caution-text)",warn:"var(--color-warn-text)",nogo:"var(--color-nogo-text)",offline:"var(--color-offline-text)"},ue={neutral:"var(--color-neutral-mark)",info:"var(--color-info-mark)",go:"var(--color-go-mark)",caution:"var(--color-caution-mark)",warn:"var(--color-warn-mark)",nogo:"var(--color-nogo-mark)",offline:"var(--color-offline-mark)"},Xn={neutral:"var(--color-neutral-status)",info:"var(--color-info-status)",go:"var(--color-go-status)",caution:"var(--color-caution-status)",warn:"var(--color-warn-status)",nogo:"var(--color-nogo-status)",offline:"var(--color-offline-status)"},dr={neutral:"var(--color-neutral-on-status)",info:"var(--color-info-on-status)",go:"var(--color-go-on-status)",caution:"var(--color-caution-on-status)",warn:"var(--color-warn-on-status)",nogo:"var(--color-nogo-on-status)",offline:"var(--color-offline-on-status)"},mn={neutral:"neutral",info:"info",go:"nominal",caution:"caution",warn:"warning",nogo:"critical",offline:"offline"};function p1(e){return e==="neutral"?"var(--color-border-subtle)":ue[e]}function g1(e){const t=dr[e];return`
  background: ${Xn[e]};
  color: ${t};
  --color-neutral-text: ${t};
  --color-text-primary: ${t};
  --color-text-muted: ${t};
  --color-text-dim: ${t};
  --color-text-faint: ${t};
`}function Dc(){const e=mc();return{register:e.register,update:e.update,subscribe:e.subscribe,getActiveHandles:e.getSnapshot}}const ao=gc(Dc),m1=ao.Context;function zc({children:e}){return s.jsx(ao.Provider,{children:s.jsx(Bc,{children:e})})}function Bc({children:e}){const t=ao.useStore();return s.jsx(uc.Provider,{value:t,children:e})}const ur=ao.useStore,Hc=()=>()=>{},Wc=[],fa=()=>Wc;function Uc(){const e=ur();return p.useSyncExternalStore(e?e.subscribe:Hc,e?e.getActiveHandles:fa,e?e.getActiveHandles:fa)}const ln=new WeakMap,Ho=new WeakMap;function pa(e){for(const t of Ho.get(e)??[])t()}function Xc(e){return ln.set(e,(ln.get(e)??0)+1),pa(e),()=>{ln.set(e,(ln.get(e)??1)-1),pa(e)}}function zs(){const e=ur();return p.useSyncExternalStore(t=>{if(!e)return()=>{};const n=Ho.get(e)??new Set;return Ho.set(e,n),n.add(t),()=>n.delete(t)},()=>e!==null&&(ln.get(e)??0)>0,()=>!1)}const Dt={muted:"var(--color-text-muted)",faint:"var(--color-text-faint)"},Gc={color:Dt.faint,"--color-neutral-text":Dt.faint,"--color-text-primary":Dt.faint,"--color-text-muted":Dt.faint,"--color-text-dim":Dt.faint};function v1(){return Object.entries(Gc).map(([e,t])=>`${e}: ${t};`).join(`
`)}const Yc={regular:I`
    font-weight: 400;
  `,semibold:I`
    font-weight: var(--font-weight-semibold);
  `},qc={xs:I`
    font-size: var(--font-size-compact);
  `,sm:I`
    font-size: var(--font-size-value);
  `,base:I`
    font-size: var(--font-size-prose);
  `,lg:I`
    font-size: var(--font-size-figure);
  `};function Vc({tone:e="neutral",level:t,spaced:n=!1,size:o,weight:r,children:a,...i}){return s.jsx(Kc,{$color:e==="neutral"&&t!==void 0?Dt[t]:Fe[e],$spaced:n,$size:o,$weight:r,...i,children:a})}const Kc=w.span`
  font-variant-numeric: tabular-nums;
  color: ${({$color:e})=>e};
  ${({$size:e})=>e&&qc[e]}
  ${({$weight:e})=>e&&Yc[e]}
  ${({$spaced:e})=>e&&"margin-left: var(--gap-lead-figure);"}
`,ga=e=>je(e),Zc=e=>e.isFinite()&&e.greaterThan(ze("s",1))?je(ze("s",Math.round(e.in("s").valueOf())),{decimals:0}):je(e),ut={contact:{"in-contact":()=>"In contact","loss-in":e=>`LOS in ${ga(e)}`,"back-in":e=>`No contact, back in ${ga(e)}`,none:e=>e==="unpowered"?"No contact, no electric charge aboard":"No contact"},delay:{held:e=>`${Zc(e)} signal delay`,absent:()=>"no signal path"},arrival:{expected:"Expected to arrive","likely-lost":"Likely lost"},sends:{now:()=>"Sends now",held:(e,t)=>t===void 0?`Held until ${je(e)}`:`Held until ${je(e)}, arrives ${je(t)}`}};function Bs(e){const{contact:t}=e,n=t.kind==="loss-in"||t.kind==="back-in"?ut.contact[t.kind](t.seconds):t.kind==="none"?ut.contact.none(t.reason):ut.contact[t.kind](),o=e.signalDelay===void 0?ut.delay.absent():ut.delay.held(e.signalDelay),r=e.sends==="now"&&e.arrival==="expected"?ut.sends.now():e.sends==="held"&&e.heldUntilUt!==void 0?ut.sends.held(e.heldUntilUt,e.arrivesUt):ut.arrival[e.arrival];return`${n} · ${o}
${r}`}function Hs(e){if(e!==void 0)return e.arrival==="likely-lost"?"at-risk":e.sends==="held"?"held":void 0}function ht(e,t){return je({magnitude:e,unit:t})}function Qc(e,t){const{limit:n,actual:o,unit:r}=t;if(n==null||o==null)return null;switch(e){case St.LimitReached:{const a=Jc(t.quantity),i=`${ht(o,r)} of ${ht(n,r)}`;return t.facilityName?`the ${t.facilityName} holds ${i} ${a}`:`it holds ${i} ${a}`}case St.AlreadyAtMaximum:return`it is already at ${t.quantity||"level"} ${ht(o,r)} of ${ht(n,r)}`;case St.InsufficientFunds:return`it costs ${ht(Math.trunc(o),r)} and funds are ${ht(Math.trunc(n),r)}`;case St.InsufficientScience:return`it costs ${ht(o,r)} and science is ${ht(n,r)}`;default:return null}}function Jc(e){return e.replace(/([a-z0-9])([A-Z])/g,"$1 $2").toLowerCase()}function ma(e){return e&&Ts(e)?.sentence||null}function ed(e){const t=e?.trim().replace(/\.$/,"");return t||null}function Mt(e){return hr(e,"refused")}function jo(e){return hr(e,"unavailable")}function va(e){return hr(e,"likely to be refused")}function hr(e,t){const n=Et(e),o=(e.breach?Qc(e.errorCode,e.breach):null)??ed(e.detail)??ma(e.reason)??ma(e.errorCode)??e.reason??e.errorCode;return n?`${n} ${t}: ${o}.`:`${t.charAt(0).toUpperCase()}${t.slice(1)}: ${o}.`}function fr(e){const n=Et(e)||e.command||"The command";if(e.outcome==="refused"){const o=e.errorCode===void 0?"":td(Mt({errorCode:e.errorCode,reason:e.reason,command:e.command,args:e.args,label:e.label,breach:e.breach,detail:e.detail}));return o?`${n} was refused: ${o}`:`${n} was refused.`}if(e.outcome==="errored"){const o=e.error?.message?.trim().replace(/\.$/,"");return o?`${n} failed: ${o}.`:`${n} failed.`}return`${n} ran.`}function td(e){const t=e.indexOf(": ");return t===-1?e:e.slice(t+2)}function pr(e){return`${Et(e)||e.command||"The command"}: no reply. May have run.`}function nd(e){const t=e.inFlight.filter(n=>n.predictedPhase==="overdue"||n.predictedPhase==="lost");return{unconfirmed:t,hasUnconfirmed:t.length>0||(e.losses?.length??0)>0,hasFailure:(e.undelivered?.length??0)>0||(e.failures?.length??0)>0,dismiss:e.dismiss??(()=>{})}}function od(e,t){const n=e===void 0||e.phase==="in-flight"||e.phase==="idle"?null:e.requestId,o=r=>(r.dispatchedAt??0)+(r.oneWaySeconds??0);return t.filter(r=>r.id!==n&&(r.predictedPhase==="awaiting-reply"||r.predictedPhase==="due")).sort((r,a)=>o(r)-o(a))}function Ws(e,t,n,o){let r=e,a=!1;for(const i of od(t,n)){if(i.args===void 0){if(typeof i.commandedValue=="number"){r=i.commandedValue!==0,a=!0;continue}typeof r=="boolean"&&(r=!r,a=!0);continue}const l=Wo(i.args),c=l!==void 0?l:o?.(r,i.args);c!==void 0&&(a=!0,r=c)}return a?r:void 0}function rd(e,t,n,o=void 0,r){return e?"sent":n.some(a=>a.held===!0)?"held":Ws(o,t,n,r)===void 0?null:"modelled"}function ad(e,t,n,o=[],r){return t!=="modelled"?e:Ws(e,n,o,r)??e}function sd(e,t){return e===void 0||e.phase==="idle"?!1:e.phase==="in-flight"?!0:e.phase!=="confirmed"&&e.phase!=="found"?!1:t.some(n=>n.id===e.requestId)}function Wo(e){if(e===null||typeof e!="object")return;const t="state"in e?e.state:"enabled"in e?e.enabled:void 0;return typeof t=="boolean"?t:void 0}function Us(e,t){switch(t){case"held":return`${e} held until contact returns`;case"sent":return`${e} sent, not yet received`;case"modelled":return`${e} shown as predicted: the command should have reached the craft, and its reply is on its way back`;default:return null}}function id(e,t,n){if(t!=="held"&&t!=="modelled")return n;const o=Us(e,t)??"";return{kind:t,caption:n===null?o:`${n.caption}. ${o}`}}const ld=5e3;function So(e){try{return JSON.stringify(e)??""}catch{return null}}const gr="Not connected to the mod. Nothing can be sent",cd=4e3,dd=8e3,ud=500,hd="its state has not been read yet",Ht="SENT",Xs="Refused",Gs="No reply",Ys="Found";function qs(e,t){return e.gateFor?e.gateFor(t):e.gate}function so({command:e,toggle:t,unavailable:n,advise:o}){const r=e.handle,a=e.members?void 0:Dn(e),i=e.options.label,[l,c]=p.useState("idle"),[d,u]=p.useState(null),[f,g]=p.useState(null),[m,v]=p.useState(!1),[x,b]=p.useState(0),[E,$]=p.useState(!1),S=p.useRef(null),M=r.streamDown===!0,R=qs(r,a),A=r.gateStopsPress===!0,F=t?.unavailable??n??(A&&o?jo({errorCode:St.ModeUnavailable,detail:o,label:i,args:a}):null)??null,y=F===null&&t!==void 0&&(t.state===null||t.state===void 0)&&t.args(t.state)===void 0,D=F??(y?jo({errorCode:St.ModeUnavailable,detail:hd,label:i,args:a}):null),X=R?.blocked===!0&&A||F!==null,N=R?.blocked===!0&&!A&&D===null,L=p.useRef(!0),C=p.useRef(0);p.useEffect(()=>(L.current=!0,()=>{L.current=!1}),[]);const Y=r.founds,ee=p.useRef(null),pe=p.useRef(Y?.length??0);p.useEffect(()=>{const ne=Y?.length??0,_e=ne>pe.current;pe.current=ne;const J=Y?.[ne-1],Ee=ee.current;if(!_e||!J||Ee===null)return;const Ve=J.label!==void 0&&J.label!==""&&Ee.label!==void 0&&J.label!==Ee.label,ct=J.args!==void 0&&Ee.args!==void 0&&JSON.stringify(J.args)!==JSON.stringify(Ee.args);Ve||ct||(ee.current=null,g(J),u(null),c("found"))},[Y]),p.useEffect(()=>{if(l!=="armed")return;const ne=setTimeout(()=>c("idle"),cd);return()=>clearTimeout(ne)},[l]),p.useEffect(()=>{if(l!=="refused"&&l!=="lost"&&l!=="found")return;const ne=setTimeout(()=>{c("idle"),u(null),ee.current=null,g(null)},dd);return()=>clearTimeout(ne)},[l]);const K=p.useRef(null);p.useEffect(()=>{if(x===0)return;const ne=setTimeout(()=>v(!1),ud);return()=>clearTimeout(ne)},[x]);const xe=p.useCallback((ne=e)=>{const _e=ne.members?void 0:Dn(ne),J=ne.options.label,Ee=C.current+1;C.current=Ee,ee.current=null,S.current=null,c("idle"),u(null),v(!0),b(ve=>ve+1),$(!0);const Ve=(ve,be)=>{K.current?.seq===Ee&&(K.current=null),!(!L.current||C.current!==Ee)&&(u(be),c(ve),$(!1),ve!=="idle"&&v(!1))},ct=ve=>({errorCode:ve.errorCode,reason:ve.reason,command:ve.command,args:ve.args,label:ve.label??J,breach:ve.breach,detail:ve.detail}),nt=ne.options;let wt;if(ne.members){const ve=ne.members.map(be=>({...be,options:{...be.options,onRejected:qt=>{be.options.onRejected?.(qt);const Ke=la(qt);Ke.kind==="refused"&&be.options.onRefused?.(Mt({...ct(Ke),label:Ke.label??be.options.label}))}}}));wt=hc(ve,ne.set??{}).then(be=>be.failed>0?Promise.reject(be.firstError):void 0)}else nt.before?.(_e),wt=ne.handle.dangerouslySendWithoutInput(_e,J||nt.topic?{label:J,topic:nt.topic}:void 0);wt.then(ve=>{Ve("idle",null),nt.onConfirmed?.(ve)},ve=>{const be=la(ve);if(ne.members||(nt.onRejected?.(ve),be.kind==="refused"&&nt.onRefused?.(Mt(ct(be)))),be.kind==="lost"){ee.current={args:_e,label:J},Ve("lost",null);return}if(be.kind!=="refused"){Ve("idle",null);return}Ve("refused",ct(be))})},[e]),{hasUnconfirmed:ae,hasFailure:ye}=nd(r),q=r.status,ce=E&&q?.phase==="in-flight"&&q.accepted!==!0&&(S.current===null||S.current===q.requestId),we=m||ce;p.useEffect(()=>{E&&S.current===null&&q?.phase==="in-flight"&&(S.current=q.requestId),K.current!==null&&q?.phase==="in-flight"&&q.accepted===!0&&S.current===q.requestId&&(K.current=null)},[E,q]);const j=t?r.inFlight.filter(t.rows??(()=>!0)):[],P=t?rd(we,q,j,t.state,t.modelled):null,V=t?ad(t.state,P,q,j,t.modelled):void 0,ge=lc(),ke=p.useRef(void 0),se=p.useRef(void 0),[qe,Be]=p.useState(null),$e=q?.phase==="confirmed"?q.requestId:null;p.useEffect(()=>{if($e===null)return;const ne=setTimeout(()=>Be($e),ld);return()=>clearTimeout(ne)},[$e]);const We=p.useRef(null);t!==void 0&&P==="modelled"&&q!==void 0&&q.phase!=="idle"&&ke.current!==void 0&&V===ke.current&&(We.current=q.requestId);const U=t!==void 0&&$e!==null&&We.current===$e&&P!=="modelled"&&$e!==null&&$e!==qe&&ke.current!==void 0&&t.state===se.current?ke.current:V,me=(sd(q,r.inFlight)||q?.phase==="confirmed"&&ke.current!==void 0&&t?.state===se.current)&&ke.current!==void 0?ke.current:U,Ne=p.useRef(me);Ne.current=me;const et=p.useCallback(ne=>{if(M||X)return;if(t){const J=t.args(Ne.current);if(J===void 0)return;ke.current=Wo(J),se.current=t.state,ke.current!==void 0&&(Ne.current=ke.current),xe({...e,args:J});return}if(l==="refused"||l==="lost"||l==="found"){u(null),g(null),ee.current=null,c("idle");return}if(ne){if(we)return;if(l!=="armed"){Te.current=So(a),At.current=ge,c("armed");return}}const _e=So(a);_e!==null&&K.current?.key===_e||(xe(),K.current=_e===null?null:{key:_e,seq:C.current})},[l,we,M,X,xe,a,t,e,ge]),Te=p.useRef(null),At=p.useRef(ge);p.useEffect(()=>{l==="armed"&&(So(a)!==Te.current||ge!==At.current)&&c("idle")},[l,a,ge]);const Me=l==="refused"||l==="lost"||l==="found"?l:we?"sent":X?"blocked":l,tt=Me==="blocked"||D!==null?null:N&&R?va({...R,label:R.label??i,args:R.args??a}):o?va({errorCode:St.ModeUnavailable,detail:o,label:i,args:a}):null;return{phase:Me,isSent:Me==="sent",isArmed:Me==="armed",isRefused:Me==="refused",isLost:Me==="lost",isFound:Me==="found",isBlocked:Me==="blocked",isOffline:M&&Me!=="sent",isUnavailable:D!==null,isAdvised:tt!==null,adviceText:tt,command:e,refusalText:d?Mt(d):D!==null?D:Me==="blocked"&&R?jo({...R,label:R.label??i,args:R.args??a}):null,foundText:f?fr(f):null,lossText:Me==="lost"?pr({args:a,label:i}):null,pressWith:ne=>{M||(ke.current=Wo(Dn(ne)),se.current=t?.state,xe(ne))},toggleView:t?{shown:U,on:typeof U=="number"?U>0:U===!0,word:P==="sent"?t.sentWord??Ht:t.word(U),reserve:[...t.words,t.sentWord??Ht],confirmation:P,unavailable:D,marking:id(t.name,P,t.marking??null),sentence:Us(t.name,P)}:null,hasUnconfirmed:ae,hasFailure:ye,press:et}}function fd({command:e,unavailable:t,advise:n}){const o=so({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},unavailable:t,advise:n}),r=Ks(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return Vs(o,a,r,i=>{if(a)return;const l=e.toArgs(i);l!==void 0&&o.pressWith(Is(e.handle,l,e.options))},t??null)}function pd({command:e,unavailable:t,advise:n}){const o=so({command:e,unavailable:t,advise:n}),r=Ks(o),a=o.isBlocked||o.isUnavailable||o.isOffline||t!=null;return Vs(o,a,r,()=>{a||o.press(!1)},t??null)}function Vs(e,t,n,o,r){const a=e.command.handle,i=e.isBlocked&&!e.isUnavailable,l=e.isSent?Ht:e.isRefused?Xs:e.isLost?Gs:e.isFound?Ys:null,c=a.sendStatus,d=c===void 0?void 0:Bs(c),u=e.foundText??e.refusalText??(e.isLost?e.lossText:null),f=u??(e.isSent?"Sent, not yet received":e.isOffline?gr:r??([e.adviceText,d].filter(Boolean).join(`
`)||void 0));return{control:e,send:o,word:l,tip:f??void 0,inert:t,edge:{"data-command-edge":i?"blocked":e.isLost||e.isRefused||e.hasUnconfirmed||e.hasFailure?"warn":void 0,"data-command-phase":e.phase,"data-stream":e.isOffline?"down":void 0,"data-predicted":i?void 0:Hs(c)??(e.isAdvised?"at-risk":void 0),"aria-disabled":t?!0:void 0},announce:n?null:u??(e.isSent?"Sent, not yet received":null)}}function Ks(e){return zs()&&e.command.handle.railed===!0}const Zs=I`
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
`,gd=I`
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
`,Yt=I`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,kn=I`
  &:focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: -2px;
  }
`,md=I`
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
`,it=w.span`
  ${md}
`;function yt({children:e,"aria-label":t,visuallyHidden:n=!1,additionsOnly:o=!1,assertive:r=!1,as:a="span",className:i}){const c={role:n?void 0:r?"alert":"status","aria-live":r?"assertive":"polite","aria-atomic":o?"false":"true","aria-label":t,className:i,"data-live-region":""};return n?s.jsx(it,{as:a,...c,children:e}):p.createElement(a,c,e)}const Uo="data-restoring-focus",vd=120,xd=48,bd=600,yd=120,Mo=new Set,xa=e=>e.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();function $n(e){return Qs(e,"below")}function Qs(e,t){const[n,o]=p.useState(null),[r,a]=p.useState(!1),[i,l]=p.useState(!1),[c,d]=p.useState(!1),[u,f]=p.useState(!1),[g,m]=p.useState(!1),v=p.useRef(null),x=p.useRef(null),b=p.useRef(null),E=p.useRef(!1),$=p.useRef(!1),S=p.useRef(null),M=p.useRef(null),R=e!=null&&e!==""?e:null,A=n!==null&&(r||i||c||u||g),F=p.useCallback(()=>{S.current!==null&&clearTimeout(S.current),S.current=null,M.current!==null&&clearTimeout(M.current),M.current=null},[]),y=p.useCallback(()=>{F(),o(null),a(!1),l(!1),d(!1),f(!1),m(!1),E.current=!1},[F]);p.useEffect(()=>{const N=x.current;if(!A||N===null)return;const L={anchor:N,close:y};for(const C of Mo)if(C.anchor!==N&&(C.anchor.contains(N)&&C.close(),N.contains(C.anchor))){y();return}return Mo.add(L),()=>{Mo.delete(L)}},[A,y]),p.useEffect(()=>{if(!u)return;const N=()=>{const C=document.getSelection(),Y=C!==null&&!C.isCollapsed&&b.current?.contains(C.anchorNode)===!0;!E.current&&!Y&&f(!1)},L=()=>{E.current=!1,N()};return document.addEventListener("pointerup",L),document.addEventListener("selectionchange",N),()=>{document.removeEventListener("pointerup",L),document.removeEventListener("selectionchange",N)}},[u]),p.useEffect(()=>{if(!g)return;const N=L=>{const C=L.target;C instanceof Node&&(v.current?.contains(C)||b.current?.contains(C)||y())};return document.addEventListener("pointerdown",N,!0),()=>document.removeEventListener("pointerdown",N,!0)},[g,y]);const D=p.useCallback(()=>{F(),S.current=setTimeout(()=>{S.current=null,a(!1),d(!1)},yd)},[F]);if(p.useEffect(()=>F,[F]),p.useEffect(()=>{if(n!==null)return window.addEventListener("scroll",y,!0),window.addEventListener("resize",y),()=>{window.removeEventListener("scroll",y,!0),window.removeEventListener("resize",y)}},[n,y]),p.useEffect(()=>{if(!A||R===null)return;const N=L=>{L.key==="Escape"&&(L.stopPropagation(),y())};return document.addEventListener("keydown",N,!0),()=>document.removeEventListener("keydown",N,!0)},[A,R,y]),R===null)return{anchor:{},tip:null};const X=N=>{x.current=N;const L=N.getBoundingClientRect();o({top:L.bottom,left:L.left,above:t==="above"?L.top>=xd:window.innerHeight-L.bottom<vd,anchorTop:L.top})};return{anchor:{"data-tooltip":R,onPointerEnter:N=>{if(N.pointerType==="touch")return;F();const L=N.currentTarget;M.current=setTimeout(()=>{M.current=null,X(L),a(!0)},bd)},onPointerLeave:D,onPointerDown:N=>{$.current=!0,N.pointerType!=="touch"&&y()},onPointerUp:N=>{if($.current=!1,N.pointerType==="touch"){if(g){y();return}v.current=N.currentTarget,X(N.currentTarget),m(!0)}},onFocus:N=>{$.current||document.documentElement.hasAttribute(Uo)||(X(N.currentTarget),l(!0))},onBlur:()=>{l(!1),!r&&!c&&!g&&o(null)}},tip:A?Ds.createPortal(s.jsx(wd,{ref:b,at:n,text:R,onPress:()=>{E.current=!0,f(!0)},onPointerEnter:()=>{F(),d(!0)},onPointerLeave:D}),document.body):null}}const wd=p.forwardRef(function({at:t,text:n,onPress:o,onPointerEnter:r,onPointerLeave:a},i){const l=t.above?{bottom:window.innerHeight-t.anchorTop}:{top:t.top};return s.jsx($d,{ref:i,"aria-hidden":"true","data-tooltip-tip":"","data-above":t.above?"":void 0,onPointerEnter:r,onPointerLeave:a,onPointerDown:c=>{c.stopPropagation(),o()},onPointerUp:c=>c.stopPropagation(),onClick:c=>c.stopPropagation(),style:{...l,left:t.left,"--tip-left":`${t.left}px`},children:n})});function Lt(e,t){return(...n)=>{typeof e=="function"&&e(...n),t?.(...n)}}function Se({text:e,children:t,focusable:n=!1,announce:o=!0,placement:r="below"}){const{anchor:a,tip:i}=Qs(e,r);if(e==null||e==="")return s.jsx(s.Fragment,{children:t});const l=t.props,c=l["aria-label"],d=!o||typeof c=="string"&&xa(c).includes(xa(e));return s.jsxs(s.Fragment,{children:[p.cloneElement(t,{"data-tooltip":e,onPointerEnter:Lt(l.onPointerEnter,a.onPointerEnter),onPointerLeave:Lt(l.onPointerLeave,a.onPointerLeave),onPointerDown:Lt(l.onPointerDown,a.onPointerDown),onPointerUp:Lt(l.onPointerUp,a.onPointerUp),onFocus:Lt(l.onFocus,a.onFocus),onBlur:Lt(l.onBlur,a.onBlur),"aria-description":d?l["aria-description"]:e,tabIndex:n?l.tabIndex??0:l.tabIndex}),i,n&&s.jsx(kd,{})]})}const kd=sc`
  [data-tooltip][tabindex]:not(button, a, input, select, textarea, summary):focus-visible {
    outline: 2px solid var(--color-focus);
    outline-offset: 2px;
  }
`,$d=w.div`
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
`;function _d(e){return e==="neutral"?"go":e}const Gn=e=>I`
  background: ${Xn[e]};
  border-color: ${Xn[e]};
  color: ${dr[e]};
`,jd=e=>I`
  border-color: ${ue[e]};
  color: ${Fe[e]};
`,ba={default:I`
    background: var(--color-surface-raised);
    border-color: var(--color-border-strong);
    color: var(--color-text-primary);
  `,ghost:I`
    background: none;
    border-color: var(--color-border-strong);
    /* Clears 4.5:1 on the app background. */
    color: var(--color-text-muted);
  `},Sd=I`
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
`,Md=I`
  @media (pointer: coarse) {
    padding: 0;
  }
`;function Ed(e,t){return e==="text"?Sd:e==="primary"?Gn(t):t==="neutral"?ba[e]:I`
    ${ba[e]}
    ${jd(t)}
  `}const Ad=I`
  @media (hover: hover) {
    &:hover:not(:disabled):not([aria-disabled="true"]) {
      border-color: var(--color-text-faint);
      color: var(--color-text-primary);
    }
  }
`,Rd={sm:I`
    font-size: var(--font-size-caption);
    padding: var(--inset-control-small);
  `,md:I`
    font-size: var(--font-size-compact);
    padding: var(--inset-control);
  `},Td=I`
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
`,Js=w.button`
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

  ${({$size:e})=>Rd[e]}
  ${({$variant:e,$tone:t})=>Ed(e,t)}
  ${({$pressed:e,$tone:t})=>e?Gn(_d(t)):""}

  ${({$variant:e,$pressed:t})=>e==="primary"||e==="text"||t?"":Ad}
  ${Yt}
  &[data-held-button] {
    position: relative;
  }

  ${Td}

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

  ${({$variant:e})=>e==="text"?Md:""}
`,mr=w.button`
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
  ${Yt}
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
`;function ei(e){let t="";return p.Children.forEach(e,n=>{if(typeof n=="string"||typeof n=="number"){t+=String(n);return}p.isValidElement(n)&&(t+=ei(n.props.children))}),t.replace(/\s+/g," ").trim()}function ti({label:e,children:t,disabledReason:n}){return Cd({label:e,children:t,disabledReason:n})}function Cd({label:e,children:t,disabledReason:n}){const o=e!==void 0&&e!==""&&e!==ei(t)?e:null;return n!==void 0&&n!==""?o===null?n:`${o}: ${n}`:o}function ni(e,t){return e===!0&&t!==void 0&&t!==""}function oi(e){e.preventDefault(),e.stopPropagation()}function ri(e,t,n){return t===null||e.props["data-tooltip"]!==void 0?e:s.jsx(Se,{text:t,announce:n,children:e})}const x1=p.forwardRef(function(t,n){if(t.command)return s.jsx(Id,{...t,command:t.command,ref:n});const{command:o,unavailable:r,...a}=t;return s.jsx(ai,{...a,ref:n})}),Id=p.forwardRef(function({command:t,unavailable:n,onClick:o,...r},a){const i=pd({command:t,unavailable:n});return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:i.tip,children:s.jsx(ai,{...r,...i.edge,ref:a,word:i.word,onClick:l=>{i.inert||(i.send(),o?.(l))}})}),s.jsx(yt,{visuallyHidden:!0,children:i.announce})]})}),ai=p.forwardRef(function({label:t,icon:n,type:o,word:r,...a},i){return s.jsx(Ld,{ref:i,type:o??"button","aria-label":t,...a,children:s.jsx(si,{label:t,icon:n,word:r})})}),Ld=w.button`
  ${gd}
`;function si({label:e,icon:t,word:n}){const o=p.useRef(null),r=p.useRef(null),[a,i]=p.useState(!0);return p.useLayoutEffect(()=>{const l=o.current,c=r.current;if(!l||!c)return;const d=()=>{i(c.scrollWidth<=l.clientWidth)};if(d(),typeof ResizeObserver>"u")return;const u=new ResizeObserver(d);return u.observe(l),u.observe(c),()=>u.disconnect()},[]),s.jsxs(Pd,{ref:o,children:[s.jsx(Od,{ref:r,"aria-hidden":"true",children:e}),a?s.jsx(Fd,{"aria-hidden":"true",$hidden:!!n,children:e}):s.jsx(Dd,{"aria-hidden":"true","data-fit-label-icon":"",children:t}),a&&n?s.jsx(Nd,{"aria-hidden":"true",children:n}):null]})}const Pd=w.span`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  /* Shrinks to what the parent allows, so an overlong label is detected rather than overflowing its cell. */
  min-width: 0;
  width: 100%;
`,Od=w.span`
  position: absolute;
  left: 0;
  top: 0;
  visibility: hidden;
  pointer-events: none;
  white-space: nowrap;
`,Fd=w.span`
  /* nowrap, so a label that does not fit overflows and the measurement stays honest. */
  white-space: nowrap;
  ${({$hidden:e})=>e?"visibility: hidden;":""}
`,Nd=w.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  white-space: nowrap;
  pointer-events: none;
  font-size: var(--font-size-caption);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Dd=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
`;/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ii=(...e)=>e.filter((t,n,o)=>!!t&&t.trim()!==""&&o.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zd=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bd=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,o)=>o?o.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ya=e=>{const t=Bd(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Eo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hd=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},Wd=p.createContext({}),Ud=()=>p.useContext(Wd),Xd=p.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:o,className:r="",children:a,iconNode:i,...l},c)=>{const{size:d=24,strokeWidth:u=2,absoluteStrokeWidth:f=!1,color:g="currentColor",className:m=""}=Ud()??{},v=o??f?Number(n??u)*24/Number(t??d):n??u;return p.createElement("svg",{ref:c,...Eo,width:t??d??Eo.width,height:t??d??Eo.height,stroke:e??g,strokeWidth:v,className:ii("lucide",m,r),...!a&&!Hd(l)&&{"aria-hidden":"true"},...l},[...i.map(([x,b])=>p.createElement(x,b)),...Array.isArray(a)?a:[a]])});/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const B=(e,t)=>{const n=p.forwardRef(({className:o,...r},a)=>p.createElement(Xd,{ref:a,iconNode:t,className:ii(`lucide-${zd(ya(e))}`,`lucide-${e}`,o),...r}));return n.displayName=ya(e),n};/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gd=[["path",{d:"M12 17V3",key:"1cwfxf"}],["path",{d:"m6 11 6 6 6-6",key:"12ii2o"}],["path",{d:"M19 21H5",key:"150jfl"}]],Yd=B("arrow-down-to-line",Gd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qd=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],Vd=B("arrow-down",qd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kd=[["path",{d:"M8 3 4 7l4 4",key:"9rb6wj"}],["path",{d:"M4 7h16",key:"6tx8e3"}],["path",{d:"m16 21 4-4-4-4",key:"siv7j2"}],["path",{d:"M20 17H4",key:"h6l3hr"}]],Zd=B("arrow-left-right",Kd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qd=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],Jd=B("arrow-left",Qd);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eu=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],tu=B("arrow-right",eu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nu=[["path",{d:"M5 3h14",key:"7usisc"}],["path",{d:"m18 13-6-6-6 6",key:"1kf1n9"}],["path",{d:"M12 7v14",key:"1akyts"}]],ou=B("arrow-up-to-line",nu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ru=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],au=B("arrow-up",ru);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const su=[["path",{d:"M10.268 21a2 2 0 0 0 3.464 0",key:"vwvbt9"}],["path",{d:"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",key:"11g9vi"}]],iu=B("bell",su);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lu=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],cu=B("check",lu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const du=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],uu=B("chevron-down",du);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hu=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],fu=B("chevron-left",hu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pu=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],gu=B("chevron-right",pu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mu=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],vu=B("chevron-up",mu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xu=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M12 3v18",key:"108xh3"}]],bu=B("columns-2",xu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yu=[["rect",{width:"14",height:"8",x:"5",y:"2",rx:"2",key:"wc9tft"}],["rect",{width:"20",height:"8",x:"2",y:"14",rx:"2",key:"w68u3i"}],["path",{d:"M6 18h2",key:"rwmk9e"}],["path",{d:"M12 18h6",key:"aqd8w3"}]],wu=B("computer",yu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ku=[["path",{d:"M20 4v7a4 4 0 0 1-4 4H4",key:"6o5b7l"}],["path",{d:"m9 10-5 5 5 5",key:"1kshq7"}]],$u=B("corner-down-left",ku);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _u=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],ju=B("database",_u);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Su=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}]],Mu=B("ellipsis",Su);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eu=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],Au=B("file-text",Eu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ru=[["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"19",cy:"5",r:"1",key:"w8mnmm"}],["circle",{cx:"5",cy:"5",r:"1",key:"lttvr7"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"19",cy:"12",r:"1",key:"1wjl8i"}],["circle",{cx:"5",cy:"12",r:"1",key:"1pcz8c"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}],["circle",{cx:"19",cy:"19",r:"1",key:"shf9b7"}],["circle",{cx:"5",cy:"19",r:"1",key:"bfqh0e"}]],Tu=B("grip",Ru);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cu=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Iu=B("heart",Cu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lu=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}],["path",{d:"M12 7v5l4 2",key:"1fdv2h"}]],Pu=B("history",Lu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ou=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"r6nss1"}]],Fu=B("house",Ou);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nu=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]],Du=B("info",Nu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zu=[["path",{d:"M21 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2Z",key:"jg2n2t"}],["path",{d:"M6 15v-2",key:"gd6mvg"}],["path",{d:"M12 15V9",key:"8c7uyn"}],["circle",{cx:"12",cy:"6",r:"3",key:"1gm2ql"}]],Bu=B("joystick",zu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hu=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Wu=B("layers",Hu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uu=[["path",{d:"M16.8 11.2c.8-.9 1.2-2 1.2-3.2a6 6 0 0 0-9.3-5",key:"1fkcox"}],["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M6.3 6.3a4.67 4.67 0 0 0 1.2 5.2c.7.7 1.3 1.5 1.5 2.5",key:"10m8kw"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Xu=B("lightbulb-off",Uu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gu=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],Yu=B("lightbulb",Gu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qu=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Vu=B("lock",qu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ku=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],Zu=B("maximize",Ku);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qu=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Ju=B("menu",Qu);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eh=[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]],th=B("microscope",eh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nh=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3",key:"hohbtr"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3",key:"5jw1f3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3",key:"198tvr"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3",key:"ph8mxp"}]],oh=B("minimize",nh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rh=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]],ah=B("pause",rh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sh=[["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",key:"1a8usu"}],["path",{d:"m15 5 4 4",key:"1mk7zo"}]],ih=B("pencil",sh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lh=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]],ch=B("play",lh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dh=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],uh=B("plus",dh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hh=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478",key:"1fwjs5"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134",key:"ehdyv1"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134",key:"1q22gi"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478",key:"r2q7qm"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],fh=B("radio",hh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ph=[["rect",{width:"20",height:"12",x:"2",y:"6",rx:"2",key:"9lu3g6"}]],gh=B("rectangle-horizontal",ph);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mh=[["rect",{width:"12",height:"20",x:"6",y:"2",rx:"2",key:"1oxtiu"}]],vh=B("rectangle-vertical",mh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xh=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09",key:"u4xsad"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z",key:"676m9"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05",key:"92ym6u"}]],bh=B("rocket",xh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yh=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],wh=B("rotate-ccw",yh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]],$h=B("rotate-cw",kh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _h=[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]],jh=B("route",_h);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 12h18",key:"1i2n21"}]],Mh=B("rows-2",Sh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=[["path",{d:"M4 10a7.31 7.31 0 0 0 10 10Z",key:"1fzpp3"}],["path",{d:"m9 15 3-3",key:"88sc13"}],["path",{d:"M17 13a6 6 0 0 0-6-6",key:"15cc6u"}],["path",{d:"M21 13A10 10 0 0 0 11 3",key:"11nf8s"}]],Ah=B("satellite-dish",Eh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rh=[["path",{d:"m13.5 6.5-3.148-3.148a1.205 1.205 0 0 0-1.704 0L6.352 5.648a1.205 1.205 0 0 0 0 1.704L9.5 10.5",key:"dzhfyz"}],["path",{d:"M16.5 7.5 19 5",key:"1ltcjm"}],["path",{d:"m17.5 10.5 3.148 3.148a1.205 1.205 0 0 1 0 1.704l-2.296 2.296a1.205 1.205 0 0 1-1.704 0L13.5 14.5",key:"nfoymv"}],["path",{d:"M9 21a6 6 0 0 0-6-6",key:"1iajcf"}],["path",{d:"M9.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l4.296-4.296a1.205 1.205 0 0 0 0-1.704l-2.296-2.296a1.205 1.205 0 0 0-1.704 0z",key:"nv9zqy"}]],Th=B("satellite",Rh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ch=[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]],Ih=B("save",Ch);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lh=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",key:"1i5ecw"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Ph=B("settings",Lh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Oh=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}]],Fh=B("square",Oh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nh=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Dh=B("star",Nh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]],Bh=B("trash-2",zh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]],Wh=B("undo-2",Hh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uh=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],Xh=B("volume-2",Uh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],Yh=B("volume-x",Gh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=[["path",{d:"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z",key:"1ngwbx"}]],Vh=B("wrench",qh);/**
 * @license lucide-react v1.14.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Zh=B("x",Kh),Qh="var(--icon-size-control)",Jh={strokeWidth:1.8,"aria-hidden":!0};function H(e,t){const n=p.forwardRef(({label:o,size:r=Qh,style:a,...i},l)=>{const c=typeof r=="number"?{size:r,style:a}:{style:{width:r,height:r,...a}},d=o?{role:"img","aria-label":o,"aria-hidden":!1}:{};return s.jsx(e,{...Jh,...t,...d,...i,...c,ref:l})});return n.displayName=e.displayName??e.name,n}const b1=H(Tu),y1=H(jh),w1=H(bh),k1=H(Mu),$1=H(Bu),_1=H(Pu),j1=H(Fu),S1=H(Du),M1=H(Vu),E1=H(fh),A1=H(Xh),R1=H(Yh),T1=H(iu),C1=H(Wu),I1=H(Ph),L1=H(Th),P1=H(Ah),O1=H(Zu),F1=H(oh),N1=H(ju),D1=H(wu),z1=H(Au),B1=H(uh,{strokeWidth:2.4}),li=H(Zh),H1=H(ih),W1=H(Ih),U1=H(Bh),X1=H(cu),ef=H(Dh),G1=H(Iu),Y1=H(Ju),tf=H(th),q1=H(ch),V1=H(ah),K1=H(Fh),Z1=H(vu),Q1=H(uu),J1=H(fu),ey=H(gu),ty=H(Jd),ny=H(Zd),oy=H(au),ry=H(tu),ay=H(Vd),sy=H(ou),iy=H(Yd),ly=H(Wh),cy=H($h),dy=H(wh),uy=H(bu),hy=H(gh),fy=H(Mh),py=H(vh),ci=H($u),nf=B("space-helmet",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M10.5 8h3a3.5 3.5 0 0 1 0 7h-3a3.5 3.5 0 0 1 0-7z",key:"visor"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),of=B("space-helmet-visor-up",[["path",{d:"M4 11a8 8 0 0 1 16 0v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z",key:"shell"}],["path",{d:"M8 7.5C9.5 5 14.5 5 16 7.5",key:"visor"}],["circle",{cx:"12",cy:"12.5",r:"2",fill:"currentColor",key:"face"}],["path",{d:"M8 19v2h8v-2",key:"neck"}]]),gy=H(nf),my=H(of),vy=H(Vh),xy=H(Yu),by=H(Xu),vr="max(0.075em, 1.25px)",fe={current:{shape:"ring",glyph:"○",color:"var(--color-elsewhere-mark)",cssVar:"--color-elsewhere-mark",fallback:"rgb(170 156 255)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:5},held:{shape:"square",glyph:"■",color:"var(--color-warn-mark)",cssVar:"--color-warn-mark",fallback:"rgb(217 161 59)",domSize:"max(0.3em, 4px)",hollowDomSize:"max(calc(0.3em + 2px), 6px)",canvasRadius:4},modelled:{shape:"triangle",glyph:"▲",color:"var(--color-modelled-mark)",cssVar:"--color-modelled-mark",fallback:"rgb(138 180 248)",domSize:"max(calc(0.3em + 1px), 5px)",hollowDomSize:"max(calc(0.3em + 3px), 7px)",canvasRadius:5}},Xo=fe.held.domSize,Go=fe.modelled.domSize,rf=I`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Xo} + 0.14em);
  }
`,af=I`
  &::after {
    content: "";
    display: inline-block;
    width: calc(${Go} + 0.14em);
  }
`;function sf(e){return I`
    &::after {
      content: "";
      display: inline-block;
      width: calc(${fe[e].hollowDomSize} + 0.14em);
    }
  `}function di(e,t=!1){return t?sf(e):e==="current"?null:e==="modelled"?af:rf}const lf=w.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Xo};
  height: ${Xo};
  background: ${fe.held.color};
`,cf=w.span`
  position: absolute;
  right: 0;
  top: 0;
  width: ${Go};
  height: ${Go};
  clip-path: polygon(50% 0, 100% 100%, 0 100%);
  background: ${fe.modelled.color};
`,xr=e=>I`
  position: absolute;
  right: 0;
  top: 0;
  width: ${fe[e].hollowDomSize};
  height: ${fe[e].hollowDomSize};
`,df=w.span`
  ${xr("current")}
  border: ${vr} solid ${fe.current.color};
  border-radius: var(--radius-circle);
`,uf=w.span`
  ${xr("held")}
  border: ${vr} solid ${fe.held.color};
`,hf=w.span`
  ${xr("modelled")}
  --stroke: ${vr};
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
`,ff={current:df,held:uf,modelled:hf};function ui({kind:e,elsewhere:t=!1}){if(e==="current"&&!t)return null;const n=t?ff[e]:e==="modelled"?cf:lf;return s.jsx(n,{"aria-hidden":"true","data-held-mark":"","data-reckoning-mark":e,"data-elsewhere":t?"":void 0})}const pf=w.span`
  position: relative;
  white-space: nowrap;
  ${({$kind:e,$elsewhere:t})=>di(e??"held",t)}
`;function Yo({caption:e,kind:t="held",elsewhere:n=!1,children:o,...r}){const{anchor:a,tip:i}=$n(e);return s.jsxs(pf,{$kind:t,$elsewhere:n,...r,...a,children:[o,s.jsx(ui,{kind:t,elsewhere:n}),e!==null&&s.jsxs(it,{"data-unit-currency":"",children:[", ",e]}),i]})}const gf=w(Yo)`
  position: static;

  &::after {
    content: none;
  }

  & > [data-held-mark] {
    top: 3px;
    right: 3px;
  }
`,hi=p.forwardRef(function({variant:t="default",tone:n,size:o="md",pressed:r,predictedOutcome:a,disabledReason:i,marked:l,type:c="button",...d},u){const f=ni(d.disabled,i),g=ti({label:d["aria-label"],children:d.children,disabledReason:f?i:void 0}),{disabled:m,onClick:v,children:x,...b}=d;return ri(s.jsx(Js,{ref:u,$variant:t,$tone:n??(t==="primary"?"go":"neutral"),$size:o,$pressed:r===!0,"aria-pressed":r,"data-predicted":a,"data-held-button":l?"":void 0,...b,disabled:f?void 0:m,...f?{"aria-disabled":!0}:{},onClick:f?oi:v,type:c,children:l?s.jsx(gf,{kind:l.kind,caption:l.caption,children:x}):x}),g,f)}),mf=w.span`
  display: inline-grid;
  justify-items: center;
`,vf=w.span`
  grid-area: 1 / 1;
`,xf=w.span`
  grid-area: 1 / 1;
  visibility: hidden;

  &::before {
    content: attr(data-word);
  }
`;function bf({shown:e,reserve:t}){return s.jsxs(mf,{children:[[...new Set(t)].map(n=>s.jsx(xf,{"data-word":n,"aria-hidden":"true"},n)),s.jsx(vf,{children:e})]})}function _n(e){return"press"in e&&typeof e.press=="function"}function yf(e){return"kind"in e?e:Is(e,void 0)}function wf(e){const{command:t,unavailable:n,advise:o,...r}=e;return _n(t)?s.jsx(br,{...r,control:t}):s.jsx(fi,{...r,command:t,unavailable:n,advise:o})}function kf(e){const{command:t,unavailable:n,advise:o,...r}=e;return _n(t)?s.jsx(br,{...r,glyph:!0,control:t}):s.jsx(fi,{...r,glyph:!0,command:t,unavailable:n,advise:o})}function fi({command:e,unavailable:t,advise:n,...o}){const r=so({command:yf(e),unavailable:t,advise:n});return s.jsx(br,{...o,control:r})}function br({control:e,glyph:t=!1,children:n,confirmLabel:o,refusedLabel:r=Xs,lostLabel:a=Gs,foundLabel:i=Ys,confirmAriaLabel:l,sentAriaLabel:c,blockedAriaLabel:d,pressed:u,variant:f="default",tone:g="neutral",icon:m,confirmIcon:v,onPressReady:x,size:b="md",confirmTone:E="go",tip:$,"aria-label":S,...M}){const{phase:R,isSent:A,isArmed:F,isRefused:y,isLost:D,isFound:X,isBlocked:N,isUnavailable:L,isAdvised:C,adviceText:Y,isOffline:ee,refusalText:pe,foundText:K,lossText:xe,hasUnconfirmed:ae,hasFailure:ye,press:q,command:ce}=e,we=ce.handle,j=ce.members?void 0:Dn(ce),P=ce.options.label,V=o!==void 0,ge=P?`${P} sent, not yet received`:"Sent, not yet received";p.useEffect(()=>{if(x)return x(()=>q(V)),()=>x(null)},[x,q,V]);const se=t?A?s.jsx(ci,{"aria-hidden":"true"}):F?v??m??n:n:A?Ht:y?r:D?a:X?i:F?o:n,qe=m!==void 0&&typeof se=="string",$e=qe?s.jsx(si,{label:se,icon:F?v??m:m}):!t&&!qe&&typeof se=="string"&&se!==n?s.jsx(Sf,{children:se}):se,We=[o,Ht,r,a,i],He=!t&&m===void 0&&typeof n=="string"&&We.every(J=>J===void 0||typeof J=="string"),U=We.filter(J=>J!==void 0).reduce((J,Ee)=>Ee.length>J.length?Ee:J,Ht),me=zs()&&we.railed===!0?null:y?pe:D?xe:X?K:A?ge:null,Ne=u===!0||F||y,et=jf({restTone:f==="primary"?g:"neutral",filled:Ne,isRefused:y,isFound:X,isArmed:F,confirmTone:E,tone:g}),Te=N&&!L,At=Te?t?"blocked":void 0:D||t&&(y||ae||ye)?"warn":void 0,Me=t?Af:Ef,tt=we.sendStatus,ne=[$,Y,tt===void 0?null:Bs(tt)].filter(Boolean).join(`
`),_e=ee?[$,gr].filter(Boolean).join(`
`):ne||void 0;return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:K??pe??xe??(A?ge:_e),children:s.jsx(Me,{type:"button","data-command-edge":At,$tone:et,$variant:f,$fit:qe,$size:b,$pressed:Ne,$armed:F,$blocked:Te,"aria-pressed":u,"aria-disabled":N||ee||void 0,"data-unconfirmed":ae?"true":void 0,"data-failed":ye?"true":void 0,"data-command-phase":R,"data-stream":ee?"down":void 0,"data-predicted":Te?void 0:Hs(tt)??(C?"at-risk":void 0),"data-gate":Te?"blocked":C?"advised":qs(we,j)?.undetermined?"undetermined":void 0,"aria-label":(y?pe??void 0:D?xe??void 0:X?K??S:N?d??S:A?c??ge:F?l:S)??(qe?se:void 0),onClick:()=>q(o!==void 0),"data-rest-label":He?n:void 0,"data-armed-label":He?U:void 0,...M,children:He?s.jsx(Mf,{children:$e}):$e})}),s.jsx(yt,{visuallyHidden:!0,children:me})]})}function yy(e){const{command:t,...n}=e;return _n(t)?s.jsx(yr,{...n,control:t}):s.jsx(pi,{...n,command:t})}function $f(e){const{command:t,...n}=e;return _n(t)?s.jsx(yr,{...n,glyph:!0,control:t}):s.jsx(pi,{...n,glyph:!0,command:t})}function pi({command:e,state:t,name:n,unavailable:o,advise:r,children:a,sentWord:i,rows:l,modelled:c,marking:d,glyph:u,...f}){const g=v=>typeof a=="function"?a(v):typeof a=="string"?a:"",m=so({command:{kind:"bound",handle:e.handle,args:void 0,options:e.options},toggle:{state:t,name:n??"",word:g,words:[...new Set([g(!0),g(!1)])],sentWord:i,rows:l,modelled:c,marking:d,unavailable:o,args:v=>v==null?void 0:e.toArgs(!(typeof v=="number"?v>0:v))},advise:r});return s.jsx(yr,{...f,glyph:u,control:m})}function _f(e,t){const{isOffline:n,isRefused:o,isLost:r,isBlocked:a,isUnavailable:i,isAdvised:l,adviceText:c,refusalText:d,lossText:u,toggleView:f,hasUnconfirmed:g,hasFailure:m}=e,v=f?.sentence??null,x=f?.confirmation==="held"||f?.confirmation==="modelled",b=n?gr:a&&!i||o?d:r?u:((x?null:v)??[t,c].filter(Boolean).join(`
`))||void 0,S=a&&!i?"blocked":o||r||g||m?"warn":void 0,M=(f?.unavailable??null)!==null||a,R=f?.unavailable??(a?d:null);return{markCarriesIt:x,toggleTip:b,edge:S,predicted:l?"at-risk":void 0,stream:n?"down":void 0,cannotPress:M,cannotPressReason:R}}function yr({control:e,glyph:t=!1,tone:n="go",size:o="md",icon:r,tip:a,"aria-label":i,...l}){const{phase:c,isOffline:d,isAdvised:u,toggleView:f,press:g}=e;if(!f)return null;const{marking:m,sentence:v}=f,{markCarriesIt:x,toggleTip:b,edge:E,cannotPress:$,cannotPressReason:S}=_f(e,a);return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:b,children:t?s.jsx(mr,{type:"button","aria-pressed":f.on,"aria-disabled":$||void 0,"aria-label":i,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":E,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...l,children:f.confirmation==="sent"?s.jsx(ci,{"aria-hidden":"true"}):r}):s.jsx(hi,{type:"button",size:o,tone:f.on?n:void 0,pressed:f.on,"aria-pressed":f.on,disabled:$||void 0,disabledReason:S??void 0,marked:m,"aria-label":i,"data-command-phase":c,"data-stream":d?"down":void 0,"data-command-edge":E,"data-predicted":u?"at-risk":void 0,onClick:()=>g(!1),...l,children:r!==void 0&&f.confirmation!=="sent"?r:s.jsx(bf,{shown:f.word,reserve:f.reserve})})}),s.jsx(yt,{visuallyHidden:!0,children:x?"":v??""})]})}function jf(e){return e.filled?e.isRefused?"warn":e.isFound?"neutral":e.isArmed?e.confirmTone:e.tone:e.restTone}const gi=sr`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.65; }
`,Sf=w.span`
  display: block;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`,Mf=w.span`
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
`,Ef=w(Js)`
  letter-spacing: calc(0.04em * var(--tracking-scale));

  /* Shrinks below its word so the word can be measured and give way to the icon. */
  ${({$fit:e})=>e?"min-width: 0;":""}

  ${({$armed:e})=>e&&I`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${gi} 1s var(--ease-emphasis) infinite;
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
`,Af=w(mr)`
  ${({$armed:e})=>e&&I`
      @media (prefers-reduced-motion: no-preference) {
        animation: ${gi} 1s var(--ease-emphasis) infinite;
      }
    `}
  ${({$blocked:e})=>e&&I`
      opacity: 0.5;
      cursor: help;
    `}
`,qo=p.forwardRef(function(t,n){return t.command!==void 0?s.jsx(wf,{...t}):s.jsx(hi,{ref:n,...t})}),wy=w.button`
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
  ${Yt}
  &:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
`,mi=p.forwardRef(function(t,n){const o=p.useId();if(t.command!==void 0){const{command:$}=t;if("kind"in $&&$.kind==="value"?!0:_n($)&&$.toggleView!==null){const{children:M,...R}=t;return s.jsx($f,{...R,icon:M})}return s.jsx(kf,{...t})}const{pressed:r,disabledReason:a,mark:i,shortcut:l,command:c,...d}=t,u=ni(d.disabled,a),f=ti({label:d["aria-label"],children:d.children,disabledReason:u?a:void 0}),g=f!==null&&l!==void 0&&!u?`${f} (${l})`:f,m=g!==null&&i&&!u?`${g}: ${i.label}`:g,{disabled:v,onClick:x,children:b,...E}=d;return ri(s.jsxs(mr,{ref:n,"aria-pressed":r,...E,disabled:u?void 0:v,...u?{"aria-disabled":!0}:{},...i?{"aria-describedby":o}:{},onClick:u?oi:x,children:[b,i?s.jsxs(s.Fragment,{children:[s.jsx(Rf,{"data-kind":i.kind,"aria-hidden":"true"}),s.jsx(Tf,{id:o,children:i.label})]}):null]}),m,u)}),wr=p.forwardRef(function(t,n){return s.jsx(mi,{ref:n,...t})}),ky=mi,Rf=w.span`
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
`,Tf=w.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,$y=w.div`
  display: flex;
  flex-direction: column;
  gap: ${({$boxed:e})=>e?"var(--gap-form-field-boxed)":"var(--gap-form-field)"};
  ${({$boxed:e})=>e?`
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid var(--color-border-subtle);
  border-radius: var(--radius-regular);
  padding: var(--inset-form-box);
`:""}
`,Cf=w.div`
  display: flex;
  flex-direction: column;
  gap: var(--gap-field-label);
`,_y=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-field-label-inline);
`,If=w.label`
  font-size: var(--font-size-caption);
  font-weight: var(--font-weight-bold);
  letter-spacing: calc(0.1em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,jy=w.span`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
`,Sy=w.div`
  display: flex;
  gap: var(--gap-control-row);
  align-items: center;
`,kr=I`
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

  ${Yt}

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
`,Lf=w.input`
  ${kr}
  width: 100%;
  ${Zs}
  &[data-command-phase] {
    /* Room for the word of a command inside the field, at its end. */
    padding-inline-end: 8ch;
  }
`,My=p.forwardRef(function(t,n){if(t.command)return s.jsx(Ff,{...t,command:t.command,forwardedRef:n});const{fit:o,...r}=t;return s.jsx(vi,{ref:n,$fit:o===!0,...r})}),vi=w.select`
  ${kr}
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
  ${Zs}
  &[data-command-phase] {
    /* Room for the word inside the field, past the chevron. */
    padding-inline-end: calc(var(--inset-field-select-end) + 8ch);
  }

  @media (pointer: coarse) {
    padding-inline-end: var(--inset-field-select-end);
  }
`,Pf=w.span`
  position: absolute;
  inset-block: 0;
  inset-inline-end: var(--inset-field-select-end);
  display: flex;
  align-items: center;
  pointer-events: none;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
  letter-spacing: calc(0.08em * var(--tracking-scale));
`,Of=w.div`
  position: relative;
  width: 100%;
`;function Ff({command:e,value:t,unavailable:n,forwardedRef:o,children:r,...a}){const i=fd({command:e,unavailable:n}),[l,c]=p.useState(null),d=i.control.isSent;return p.useEffect(()=>{d||c(null)},[d]),s.jsx(Se,{text:i.tip,children:s.jsxs(Of,{children:[s.jsx(vi,{...a,ref:o,value:l??t,...i.edge,onChange:u=>{i.inert||(c(u.target.value),i.send(u.target.value))},children:r}),s.jsx(Pf,{"aria-hidden":"true",children:i.word}),s.jsx(yt,{visuallyHidden:!0,children:i.announce})]})})}const Ey=w.textarea`
  ${kr}
  width: 100%;
  resize: vertical;
`;function Nf(e){if(e===void 0)return null;const{value:t}=ir(e.magnitude,e.unit);return t===Un?null:t}function xi(e,t){const n=Nf(t);return n===null?e:`${e}, as of ${n}`}const $r="modelled to SCET";function Df(e){if(!(e==null||e.state!=="observed")&&e.value!==void 0&&e.reckoning.status==="available"&&e.reckoning.beyondReceived)return e.reckoning.modelled}function wa(e){return Wn(e.value)||un(e.value)?{shown:e.value,held:!1,mark:null,isStatic:Wn(e.value),isDeterministic:un(e.value),caption:null}:{shown:e.value,held:e.value!==void 0,mark:e.value!==void 0?"held":null,isStatic:!1,isDeterministic:!1,caption:e.value===void 0?null:xi(Gt(e.grade),e.asOfUt)}}function io(e,t={}){if(typeof e!="object"||e===null||!("state"in e))return{shown:e,held:!1,mark:null,isStatic:Wn(e),isDeterministic:un(e),caption:null,band:null};const n=e.reckoning.status==="available"?e.reckoning.band??null:null;if(t.drawsReckoning&&e.reckoning.status==="available"&&(e.state==="observed"||e.state==="held")&&!un(e.value)){const o=e.reckoning.modelled;if(e.state==="held"){const a=wa(e),i=e.value===void 0,l=a.held||i,c=a.caption??(i?"":null);return{...a,shown:o,held:l,mark:l?"modelled":null,caption:c===null?null:c===""?"modelled":`${c}, modelled`,band:n}}const r=e.reckoning.beyondReceived;return{shown:o,held:r,mark:r?"modelled":null,isStatic:!1,isDeterministic:!1,caption:r?$r:null,band:n}}return e.state==="observed"?{shown:e.value,held:!1,mark:null,isStatic:Wn(e.value),isDeterministic:un(e.value),caption:null,band:n}:e.state==="held"?{...wa(e),band:n}:{shown:null,held:!1,mark:null,isStatic:!1,isDeterministic:!1,caption:null,band:null}}function bi(e){return{"data-figure":e.shown==null?void 0:e.isStatic?"static":e.isDeterministic?"deterministic":"","data-held":e.held?"":void 0,"data-reckoned":e.held?e.mark??"held":void 0}}function zf(e,t=!1){if(e==null)return null;if(e.state==="observed")return t||e.reckoning.status==="available"&&e.reckoning.beyondReceived?{kind:"modelled",caption:$r}:null;if(e.state==="held"){const n=xi(Gt(e.grade),e.asOfUt);return t||e.reckoning.status==="available"?{kind:"modelled",caption:`${n}, modelled`}:{kind:"held",caption:n}}return null}function Ay(e){return e===void 0?null:typeof e!="string"?zf(e):{kind:"held",caption:Gt(e)}}function _r(e){if(e!==void 0)return typeof e=="string"?e:e.state==="held"?e.grade??"held":void 0}function Ry(e,t){const n=_r(t);return n===void 0?e:{state:"held",value:e,grade:n,asOfUt:typeof t=="object"?t.asOfUt:void 0,reckoning:{status:"none"}}}function yi(e){return/^(?:T[+−-]|[−-])/.exec(e)?.[0]??""}function wi({words:e,children:t}){return s.jsxs(s.Fragment,{children:[s.jsx("span",{"aria-hidden":"true",children:t}),s.jsx(it,{"data-unit-word":"",children:e})]})}function jr(e){return{readsAsOne:(t,n)=>e(t)===e(n)}}function Ty(e={}){return jr(t=>je(t,e))}const Bf=.01;function Cy({wraps:e=!1}={}){const t=n=>e?n-Math.floor(n):Math.min(1,Math.max(0,n));return{readsAsOne(n,o){const r=Math.abs(t(n)-t(o));return(e?Math.min(r,1-r):r)<=Bf}}}function ki(e,t,n){const o=Array.isArray(t)?t:[t];return e==null?o.length>0:o.some(r=>!n.readsAsOne(e,r))}function Sr({value:e,clock:t=!1,precise:n=!1}){const o=typeof e=="number"?void 0:e,r=b=>typeof b=="number"?b:b.magnitude,a=b=>xc(r(b),{ms:n,sign:t}),i=o!=null&&"state"in o?o:void 0,l=Df(i);if(i?.value!==void 0&&l!==void 0)return ki(i.value,l,jr(a))?s.jsx(Yo,{"data-held":"",kind:"modelled",caption:`${$r}, last received ${a(i.value)}`,children:a(l)}):s.jsx(s.Fragment,{children:a(i.value)});const c=io(o,{drawsReckoning:!0}),{shown:d,held:u,mark:f,caption:g}=c,m=typeof e=="number"?e:d;if(m==null)return Un;const v=a(m),x=bi({...c,shown:m});if(!u){const b=vc(r(m)),E=s.jsx("span",{"data-figure":x["data-figure"],children:v});return b===void 0?E:s.jsx(Se,{text:b,announce:!1,children:s.jsx("span",{children:s.jsx(wi,{words:`${yi(v)}${b}`,children:E})})})}return s.jsx(Yo,{...x,kind:f??"held",caption:g,children:v})}const ka={left:!1,right:!1};function Hf(e){const[t,n]=p.useState(ka),o=p.useRef(ka);return p.useEffect(()=>{if(!e)return;const r=()=>{const l=e.scrollLeft>1,c=e.scrollLeft+e.clientWidth<e.scrollWidth-1;o.current.left===l&&o.current.right===c||(o.current={left:l,right:c},n(o.current))};r(),e.addEventListener("scroll",r,{passive:!0});const a=typeof ResizeObserver>"u"?null:new ResizeObserver(r);a?.observe(e);for(const l of Array.from(e.children))a?.observe(l);const i=new MutationObserver(()=>{for(const l of Array.from(e.children))a?.observe(l);r()});return i.observe(e,{childList:!0}),()=>{e.removeEventListener("scroll",r),a?.disconnect(),i.disconnect()}},[e]),t}const $a=w.div`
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
`;function lo(e){const t=p.useRef(null),[n,o]=p.useState(e),[r,a]=p.useState(null);return p.useEffect(()=>{t.current!==r&&a(t.current)}),p.useEffect(()=>{if(!r||typeof ResizeObserver>"u")return;const i=new ResizeObserver(l=>{for(const c of l)c.contentRect.width>0&&c.contentRect.height>0&&o({w:Math.floor(c.contentRect.width),h:Math.floor(c.contentRect.height)})});return i.observe(r),()=>i.disconnect()},[r]),{ref:t,size:n}}const Wf='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function $i(e){const t=e.closest("[data-panel-rail-frame], [data-command-list]");if(!t)return;const n=[...t.querySelectorAll("[data-dismiss]")],o=n.indexOf(e),r=n[o+1]??n[o-1];if(r&&r!==e){r.focus();return}const a=t.closest("[data-panel-rail-frame]"),i=a?a.parentElement?.querySelector("[data-panel-body]"):t.closest("[data-panel-body]");if(!i)return;const l=[...i.querySelectorAll(Wf)].find(c=>c!==e);if(l){l.focus();return}i.hasAttribute("tabindex")||i.setAttribute("tabindex","-1"),i.focus()}const vn=700;function Mr(e){const t=e.trim().split(/\s+/).filter(Boolean);return((t.length>1?t[t.length-1]:t[0]??"").replace(/[^a-zA-Z0-9]/g,"")||e).slice(0,4).toUpperCase()}const co={"in-transit":1/6,"awaiting-reply":1/2,due:2/3,overdue:2/3,lost:2/3};function _i(e){const t=e.reachEtaSeconds;if(e.hold&&t!==null&&t>0)return Uf(e.hold);const n=ji(e);if(t===null||n===null)return co[e.predictedPhase];const o=n-t,r=e.replyEtaSeconds===null?1/3:2/3;return Math.max(0,Math.min(r,o/(3*n)))}function _a(e){const t=ji(e);return t===null?0:Math.max(0,(1-_i(e))*3*t)}function Uf(e){return Math.max(0,Math.min(1,e.outbound))/3}function ji(e){const t=e.reachEtaSeconds,n=e.replyEtaSeconds;return t!==null&&n!==null&&n>t?n-t:n===null&&e.oneWaySeconds!=null&&e.oneWaySeconds>0?e.oneWaySeconds:null}function Si(e){return Xf(e).map(t=>({id:t.id,label:t.label||t.command,etaSeconds:t.predictedPhase==="in-transit"?t.reachEtaSeconds:t.replyEtaSeconds,phase:t.predictedPhase,progress:t.settling==="confirmed"?1:_i(t),glyph:t.glyph??Mr(t.label||t.command),...t.held?{held:!0}:{},...t.settling?{settling:t.settling,settleSeconds:t.settleSeconds??0}:{},...t.direction==="telemetry"?{flow:"inbound"}:{}}))}function Xf(e){return e.some(t=>t.dispatchedAt!==void 0)?e.map((t,n)=>({item:t,index:n})).sort((t,n)=>(t.item.dispatchedAt??Number.NEGATIVE_INFINITY)-(n.item.dispatchedAt??Number.NEGATIVE_INFINITY)||t.index-n.index).map(({item:t})=>t):e}function Iy({oneWaySeconds:e,canQueue:t,alwaysBadge:n=!1}){return e===null||fc(e)!=="shown"?"none":n||pc({oneWaySeconds:ze("s",e)})==="live"?"badge":t?"strip":"none"}const Gf={"in-transit":"↑","awaiting-reply":"↓",due:"↓",overdue:"!",lost:"?"},Yf={"in-transit":"in transit","awaiting-reply":"awaiting reply",due:"due",overdue:"overdue",lost:"unconfirmed"};function xn(e){return e.waiting?"waiting for a path":Yf[e.phase]}function qf(e){return e.flow==="inbound"&&e.phase==="in-transit"?"↓":Gf[e.phase]}const uo=new Set(["overdue","lost"]),Vf=180,Kf=96;function Mi(e){return je(ze("s",Math.max(0,e)))}function Zf(e){let t=null;for(const n of e)n.etaSeconds!==null&&(t===null||n.etaSeconds<t)&&(t=n.etaSeconds);return t}const Qf=1;function Er(e){const t=dc(),n=p.useRef(t);n.current=t;const[o,r]=p.useState(e),a=p.useRef({eta:e,ut:Ao(t)}),i=p.useRef(e);return p.useEffect(()=>{const l=a.current.eta;(l===null!=(e===null)||l!==null&&e!==null&&Math.abs(e-l)>=Qf)&&(a.current={eta:e,ut:Ao(n.current)},i.current=e,r(e))},[e]),p.useEffect(()=>{const l=setInterval(()=>{const{eta:c,ut:d}=a.current;if(c===null)return;const u=Ao(n.current);if(u===void 0)return;if(d===void 0){a.current={eta:c,ut:u};return}if(u<d){const g=i.current??c;a.current={eta:g,ut:u};return}const f=Math.max(0,c-(u-d));i.current=f,r(f)},1e3);return()=>clearInterval(l)},[]),o}function Ao(e){const t=e?.utNowEstimate();return t!==void 0&&Number.isFinite(t)?t:void 0}function Jf({items:e,mode:t,density:n="auto",orientation:o="column","aria-label":r="In-flight commands",variant:a="inline",onDismiss:i}){const{ref:l,size:c}=lo({w:320,h:0}),d=a==="rail"||a==="expanded"?e:e.filter(f=>!f.settling);if(a==="rail")return d.length===0?null:s.jsx(ep,{items:d,"aria-label":r});if(a==="expanded")return d.length===0?null:s.jsx(up,{items:d,"aria-label":r,onDismiss:i});const u=n!=="auto"?n:c.w>=Vf?"full":c.w>=Kf?"compact":"badge";return d.length===0?null:u==="badge"?s.jsx(tp,{ref:l,items:d,mode:t,"aria-label":r}):s.jsx(Ti,{ref:l,role:"list","aria-label":r,"data-mode":t,"data-density":u,$row:o==="row",children:d.map(f=>s.jsx(np,{item:f,$compact:u==="compact"},f.id))})}const xt=8,Ei=1/3;function ep({items:e,"aria-label":t}){const n=e.filter(o=>!o.settling);return s.jsx(op,{role:"img","aria-label":`${t}: ${n.length} in flight`,children:e.map(o=>{const r=Math.max(0,Math.min(1,o.progress??co[o.phase]));return s.jsx(Ri,{...o.settling?{"data-role":"settling","data-settling":o.settling}:{"data-role":"glow","data-phase":o.phase,...o.held?{"data-held":""}:{}},$settling:o.settling,style:{"--dot-colour":Ai(o),"--dot-progress":r,"--settle-seconds":o.settleSeconds??0}},o.id)})})}const tp=function({ref:t,items:n,mode:o,"aria-label":r}){const a=Er(Zf(n)),i=n.some(c=>uo.has(c.phase)),l=a===null?`${n.length} in flight`:`${n.length} in flight, next in ${Mi(a)}`;return s.jsx(Se,{text:n.map(c=>c.label).join(`
`),focusable:!0,children:s.jsx(Ti,{ref:t,role:"group","aria-label":`${r}: ${l}`,"data-mode":o,"data-density":"badge",$row:!1,children:s.jsxs(Ci,{$phase:i?"overdue":"in-transit",children:[s.jsx(Ii,{"aria-hidden":"true",$pulse:!i,children:"↑"}),s.jsxs(Li,{children:[n.length,a!==null&&s.jsxs(s.Fragment,{children:[" · ",s.jsx(Sr,{value:Math.max(0,a)})]})]})]})})})};function np({item:e,$compact:t}){const n=Er(e.etaSeconds),o=uo.has(e.phase),r=n===null?`${e.label}, ${xn(e)}`:`${e.label}, ${Mi(n)}`;return s.jsxs(Ci,{$phase:e.phase,role:"listitem",...t?{"aria-label":r,title:r}:{},children:[s.jsx(Ii,{"aria-hidden":"true",$pulse:!o,$inherit:o,children:qf(e)}),!t&&s.jsx(bp,{children:e.label}),s.jsx(Li,{children:n===null?xn(e):s.jsx(Sr,{value:Math.max(0,n)})})]})}const Yn=sr`
  from { opacity: 1; }
  to { opacity: 0; }
`,op=w.div`
  position: relative;
  display: block;
  width: 100%;
  height: 16px;
  /* Clips the part of each dot above the strip, whatever box holds it. */
  overflow: hidden;
`,rp=14;function ap(e,t,n){const o=Math.min(rp,(n-xt)/Math.max(1,t)),r=Math.ceil(e/2)*(e%2===1?1:-1),a=n/2+r*o;return Math.max(0,Math.min(n-xt,a-xt/2))}function ja({items:e,height:t}){return s.jsx(lp,{role:"group","aria-label":"Commands on the rail",style:{height:t},children:e.map((n,o)=>{const r=Math.max(0,Math.min(1,n.progress??co[n.phase]));return s.jsx(Se,{text:n.settling?null:`${n.label}, ${xn(n)}`,announce:!1,focusable:!n.settling,children:s.jsx(Ri,{...n.settling?{"data-role":"settling","data-settling":n.settling,"aria-hidden":!0}:{role:"img","aria-label":`${n.label}, ${xn(n)}`,"data-role":"glow","data-phase":n.phase,...n.held?{"data-held":""}:{}},"data-lane":o,$settling:n.settling,$lane:!0,style:{"--dot-colour":Ai(n),"--dot-progress":r,"--settle-seconds":n.settleSeconds??0,"--lane-top":`${ap(o,e.length,t)}px`}})},n.id)})})}function Ai(e){return e.settling==="confirmed"?"var(--color-accent-fg)":e.held||e.settling==="failed"||uo.has(e.phase)?ue.warn:"var(--color-accent-fg)"}const sp=e=>e==="confirmed"?I`
        transition: left var(--settle-time) var(--ease-linear);
        animation: ${Yn} ${vn}ms var(--ease-standard) var(--settle-time) forwards;
      `:e==="failed"?I`
          animation: ${Yn} ${vn}ms var(--ease-standard) forwards;
        `:null,ip=sr`
  from { top: ${-xt*(1-Ei)}px; }
  to { top: var(--lane-top); }
`,lp=w.div`
  position: relative;
  width: 100%;
  overflow: hidden;
`,Ri=w.span`
  position: absolute;
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  top: ${-xt*(1-Ei)}px;
  /* The dot's own width is kept inside the strip, so it is whole at both ends. */
  left: calc((100% - ${xt}px) * var(--dot-progress));
  width: ${xt}px;
  height: ${xt}px;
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
    ${({$settling:e})=>sp(e)}
    ${({$lane:e,$settling:t})=>e&&!t&&I`
        animation: ${ip} var(--duration-base) var(--ease-entrance);
      `}
  }
`,cp=54,hn=5,dp=3,Ar=cp-8-hn,qn=60,Sa={"in-transit":"var(--color-accent-fg)","awaiting-reply":"var(--color-accent-fg)",due:"var(--color-accent-fg)",overdue:ue.warn,lost:ue.warn};function up({items:e,"aria-label":t,onDismiss:n}){const[o,r]=p.useState(null),a=Hf(o),i=a.left||a.right;return s.jsxs(fp,{"data-command-list":"",children:[s.jsx(pp,{ref:r,role:"list","aria-label":t,...i?{tabIndex:0,"data-scrolls":""}:{},children:e.map(l=>s.jsx(hp,{item:l,onDismiss:n},l.id))}),s.jsx($a,{$position:"left",$visible:a.left}),s.jsx($a,{$position:"right",$visible:a.right})]})}function hp({item:e,onDismiss:t}){const n=e.glyph??Mr(e.label),o=e.settling==="confirmed"?Sa["awaiting-reply"]:e.held||e.settling==="failed"?ue.warn:Sa[e.phase],r=Math.max(0,Math.min(1,(e.progress??co[e.phase])*1.5)),a=uo.has(e.phase)&&!!t&&!e.settling,i=`${e.label}, ${xn(e)}`;return s.jsxs(gp,{role:"listitem","aria-label":i,...e.settling?{"data-settling":e.settling,"aria-hidden":!0}:{"data-phase":e.phase,...e.held?{"data-held":""}:{}},$settling:e.settling,style:{color:o,"--settle-seconds":e.settleSeconds??0},children:[s.jsx(Se,{text:a?`Dismiss ${e.label}`:i,announce:!1,children:s.jsxs(mp,{as:a?"button":"div",...a?{type:"button","data-dismiss":"",onClick:l=>{$i(l.currentTarget),t?.(e.id)},"aria-label":`Dismiss ${e.label}`}:{"aria-hidden":!0},children:[s.jsx("span",{className:"glyph","aria-hidden":"true",children:n}),a&&s.jsx("span",{className:"dismiss","aria-hidden":"true",children:"✕"})]})}),s.jsx(vp,{children:s.jsx("span",{className:"fill",style:{"--fill-ratio":r}})})]})}const fp=w.div.attrs({role:"group"})`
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
    ${Ar}px + ${hn}px + (var(--queue-tile-inset) * 2)
  );
  border-radius: var(--queue-panel-radius);
  background: color-mix(in srgb, var(--color-surface-raised) 68%, transparent);
  backdrop-filter: blur(6px);
  overflow: hidden;
  /* Holds the overflow glows over the row's edges. */
  position: relative;
`,pp=w.div`
  display: flex;
  flex-direction: row;
  /* Centred on the cross axis so both margins match; the main axis fills from the start, so a short queue reads as started. */
  align-items: center;
  justify-content: flex-start;
  gap: ${dp}px;
  width: 100%;
  height: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  /* Native scrollbar hidden: the edge glows show scroll state. */
  scrollbar-width: none;
  &::-webkit-scrollbar {
    display: none;
  }

  ${kn}
`,gp=w.div`
  /* The settle time arrives as a bare count of seconds. */
  --settle-time: calc(var(--settle-seconds, 0) * 1000ms);
  display: flex;
  flex: 0 0 auto;
  flex-direction: row;
  min-width: 0;
  min-height: 0;

  @media (prefers-reduced-motion: no-preference) {
    ${({$settling:e})=>e==="confirmed"?I`
            animation: ${Yn} ${vn}ms var(--ease-standard)
              var(--settle-time) forwards;
            .fill {
              transition:
                height var(--settle-time) var(--ease-linear),
                width var(--settle-time) var(--ease-linear);
            }
          `:e==="failed"?I`
              animation: ${Yn} ${vn}ms var(--ease-standard) forwards;
            `:null}
  }

  @container (min-width: ${qn}px) {
    flex-direction: column;
  }
`,mp=w.div`
  --s: ${Ar}px;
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

  @container (min-width: ${qn}px) {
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
`,vp=w.div`
  --s: ${Ar}px;
  position: relative;
  flex: 0 0 ${hn}px;
  width: ${hn}px;
  height: var(--s);
  overflow: hidden;
  background: var(--color-surface-panel);
  border: var(--border-width-hairline) solid currentColor;
  border-radius: 0 var(--radius-regular) var(--radius-regular) 0;

  @container (min-width: ${qn}px) {
    width: var(--s);
    height: ${hn}px;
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
  @container (min-width: ${qn}px) {
    .fill {
      top: 0;
      bottom: 0;
      left: 0;
      right: auto;
      width: calc(var(--fill-ratio, 0) * 100%);
      height: auto;
    }
  }
`,Ti=w.div`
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
`,xp={"in-transit":I`
    color: var(--color-text-primary);
  `,"awaiting-reply":I`
    color: var(--color-text-muted);
  `,due:I`
    color: var(--color-text-muted);
  `,overdue:I`
    color: ${Fe.warn};
  `,lost:I`
    color: ${Fe.warn};
  `},Ci=w.div`
  display: flex;
  align-items: baseline;
  gap: var(--gap-command-row);

  ${({$phase:e})=>xp[e]}
`,Ii=w.span`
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
`,bp=w.span`
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Li=w.span`
  flex: 0 0 auto;
`,yp="Awaiting first signal";function Ly({expectedIn:e}){const t=e??0,n=Number.isFinite(t)&&t>0;return s.jsxs(s.Fragment,{children:[yp,n&&Rs()&&s.jsx(wp,{total:t})]})}function wp({total:e}){return s.jsx(kp,{seconds:Er(e)??0})}function kp({seconds:e}){return e>0?s.jsxs(s.Fragment,{children:[" ",s.jsx(Vc,{level:"muted",children:s.jsx(Sr,{value:Math.ceil(e)})})]}):null}const Rr=e=>I`
  --fit-box: ${e};
`,$p=e=>I`
  --fit-mask: ${e};
`;function Pi(e){return e==="go"||e==="info"?"caution":e}function Vn({tone:e,size:t="md",live:n=!1,report:o,held:r,children:a,...i}){const l=_r(r),c=l===void 0?e:Pi(e),d=c===void 0||c==="neutral"?void 0:c,u=o?.label??(typeof a=="string"?a:"");lr(o?{id:o.id,severity:d??"go",label:u}:null);const f=n?{role:"status","aria-live":"polite"}:{},g=l===void 0?null:Gt(l),m=Reflect.get(i,"data-tooltip")!==void 0,{anchor:v,tip:x}=$n(m?null:g);return s.jsxs(s.Fragment,{children:[s.jsxs(Mp,{$severity:d,$size:t,...f,...v,...i,children:[a,g!==null&&s.jsxs(s.Fragment,{children:[s.jsx(Ep,{"aria-hidden":"true","data-held-mark":""}),s.jsxs(it,{"data-unit-currency":"",children:[", ",g]})]})]}),x]})}const _p=I`
  background: var(--color-surface-raised);
  border-color: var(--color-border-subtle);
  color: var(--color-text-muted);
`,jp={go:I`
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
  `},Sp={sm:I`
    font-size: var(--font-size-caption);
    padding: var(--inset-chip);
  `,md:I`
    font-size: var(--font-size-compact);
    padding: var(--inset-chip-roomy);
  `},Mp=w.span`
  display: inline-block;
  position: relative;
  /* Sized by its own text, never stretched to a taller flex sibling. */
  align-self: center;
  ${Rr("badge")}
  border: var(--border-width-hairline) solid;
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.08em * var(--tracking-scale));
  text-transform: uppercase;
  white-space: nowrap;

  border-radius: var(--radius-pill);

  ${({$size:e})=>Sp[e]}
  ${({$severity:e})=>e===void 0?_p:jp[e]}
`,Ep=w.span`
  position: absolute;
  top: 0;
  right: 0;
  width: ${fe.held.domSize};
  height: ${fe.held.domSize};
  transform: translate(45%, -45%);
  background: ${fe.held.color};
  box-shadow: 0 0 0 1px var(--color-surface-panel);
  pointer-events: none;
`,Ap={},Rp={byKey:new Map,unaddressed:void 0,separate:!1};function Ma(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals}function Tp(e,t){if(e.separate!==t.separate||!Ma(e.unaddressed,t.unaddressed)||e.byKey.size!==t.byKey.size)return!1;for(const[n,o]of e.byKey)if(!Ma(o,t.byKey.get(n)))return!1;return!0}function Cp(e,t,n,o){const r=new Map;e!==void 0&&r.set(cr(e),n);for(const[a,i]of Object.entries(t??{}))i!==void 0&&r.set(wc(a),i);return{byKey:r,unaddressed:e===void 0&&t===void 0?n:void 0,separate:o}}function Ip(e,t){return e===void 0||t===void 0?e===t:e.format===t.format&&e.as===t.as&&e.decimals===t.decimals&&e.durationUnits===t.durationUnits}function Lp(e,t){return e!==void 0&&e.reading===t.reading&&e.unit===t.unit&&e.position?.base===t.position?.base&&e.position?.rung===t.position?.rung}function Pp(){const e=new Set,t=new Set;return{family:e,subscribe(n){return t.add(n),()=>{t.delete(n)}},sweep(n){const o=[...e].sort((a,i)=>a.depth-i.depth);let r=!1;for(const a of o)a.resettle(n)&&(r=!0);if(r)for(const a of t)a()}}}function Op(e){const t=new Map,n=new Map,o=new Set,r=e?.root??Pp();let a=Rp;const i=c=>{let d;for(const u of c){const f=u.position;f!==void 0&&(d===void 0||f.base>d.base)&&(d=f)}return d?.rung},l={root:r,depth:e===void 0?0:e.depth+1,hold(c,d,u){const f=t.get(c);if(u===void 0)f!==void 0&&(f.delete(d),f.size===0&&t.delete(c));else{if(Lp(f?.get(d),u))return;f===void 0?t.set(c,new Map([[d,u]])):f.set(d,u)}e===void 0?r.sweep(c):e.hold(c,d,u)},settled:c=>n.get(c),readsAsOneFigure:c=>o.has(c),setPolicy(c){if(!Tp(a,c)){a=c;for(const d of t.keys())r.sweep(d)}},resettle(c){const d=[...t.get(c)?.values()??[]],u=e?.settled(c),f=a.byKey.get(c)??a.unaddressed??Ap,g=f.format??u?.format??i(d),m=f.as??u?.as,v=a.separate?$c(d,{format:g,as:m}):void 0,x=f.decimals??(a.separate?v:u?.decimals),b=f.decimals!==void 0?void 0:a.separate?v===void 0?void 0:kc(v):u?.durationUnits,E=g===void 0&&m===void 0&&x===void 0&&b===void 0?void 0:{...g!==void 0&&{format:g},...m!==void 0&&{as:m},...x!==void 0&&{decimals:x},...b!==void 0&&{durationUnits:b}},$=a.separate&&Ls(d,{format:g,as:m,decimals:x,durationUnits:b}),S=$!==o.has(c);return $?o.add(c):o.delete(c),Ip(n.get(c),E)?S:(E===void 0?n.delete(c):n.set(c,E),!0)},attach(){r.family.add(l);for(const c of t.keys())r.sweep(c)},detach(){r.family.delete(l)}};return r.family.add(l),l}const Tr={root:{family:new Set,subscribe:()=>()=>{},sweep:()=>{}},depth:0,hold:()=>{},settled:()=>{},readsAsOneFigure:()=>!1,setPolicy:()=>{},resettle:()=>!1,attach:()=>{},detach:()=>{}},bn=p.createContext(Tr);function Fp(){return p.useContext(bn)!==Tr}function Py({children:e,of:t,pins:n,format:o,as:r,decimals:a,separate:i=!1}){const l=p.useContext(bn),[c]=p.useState(()=>Op(l===Tr?void 0:l));return p.useLayoutEffect(()=>(c.attach(),()=>c.detach()),[c]),p.useLayoutEffect(()=>{c.setPolicy(Cp(t,n,{format:o,as:r,decimals:a},i))},[c,t,n,o,r,a,i]),s.jsx(bn.Provider,{value:c,children:e})}function Np(e,t={}){const n=p.useContext(bn),o=p.useId(),r=Cs(e),a=e?.unit,l=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||r===null?void 0:cr(a),c=l===void 0||r===null||a===void 0||bc(a)===void 0?void 0:yc(r,a),d=c?.base,u=c?.rung;return p.useLayoutEffect(()=>{if(!(l===void 0||r===null||a===void 0))return n.hold(l,o,{reading:r,unit:a,...d!==void 0&&u!==void 0&&{position:{base:d,rung:u}}}),()=>n.hold(l,o,void 0)},[n,o,l,r,a,d,u]),p.useSyncExternalStore(n.root.subscribe,()=>l===void 0?void 0:n.settled(l),()=>{})}function Oy(e,t={}){const n=p.useContext(bn),r=t.format!==void 0||t.as!==void 0||t.scale!==void 0&&t.scale!=="auto"||Cs(e)===null||e===null||e===void 0?void 0:cr(e.unit);return p.useSyncExternalStore(n.root.subscribe,()=>r===void 0?!1:n.readsAsOneFigure(r),()=>!1)}const Dp=Ac,zp={sci:tf,rep:ef},Oi=w.span`
  /* Relative to the parent's font size with a floor; attached symbols keep full size, and icons take 0.9em so a thin stroke stays legible. */
  font-size: ${({$attached:e,$icon:t})=>e?"1em":t?"0.9em":"max(0.72em, 10px)"};
  /* No margin: the number-unit gap is a thin space character in the markup, so it survives copying. */
  /* "m/s" and "kg/m³" must never wrap mid-symbol. */
  white-space: nowrap;
  /* A unit must survive an uppercasing parent: m and M are metre and mega. */
  text-transform: none;
  /* A glyph centres on the digits beside it rather than sitting on their baseline; the offset is in em so it holds at every size. */
  ${({$icon:e})=>e?"display: inline-flex; align-items: center; vertical-align: -0.12em;":""}
`,Bp=w.span`
  white-space: nowrap;
  ${({$mark:e,$elsewhere:t})=>e!==null?I`
          position: relative;
          ${di(e,t)}
        `:""}
`,Hp=w.span`
  color: var(--color-text-muted);
  white-space: nowrap;
`,Wp=w(it)`
  user-select: none;
`,Fi=w(it)`
  user-select: none;
`,Up=" ";function Xp(e,t,n,o){if(t===void 0)return null;const r=g=>ir(g.magnitude,g.unit,{...n,format:o}).value,a=(g,m)=>r(m.minus(g)),i=Ls([t.lo,t.hi],{...n,format:o});if(!ki(e,[t.lo,t.hi],jr(r)))return null;const l=a(t.lo,t.value),c=a(t.value,t.hi),d=g=>/^[-+\u2212]?[0.,\s]*$/.test(g);if(!i&&d(l)&&d(c))return null;const u=r(t.value)===r(e),f={...n,format:o};return{oneFigure:i,plusMinus:!i&&u&&l===c?c:null,lo:r(t.lo),hi:r(t.hi),loSaid:ca(t.lo,f),hiSaid:ca(t.hi,f),kind:t.kind}}function Gp(e,t){const n=t===null?null:`with bands at ${t.loSaid} and ${t.hiSaid}`;return e===null?n:n===null?e:`${e}, ${n}`}function Ro({token:e,className:t,spaced:n}){const o=jc(e,Sc(e));if(o==="")return null;const r=Mc(o),a=Ec(o),i=zp[a?.head??o],l=Dp.has(o),c=r!==void 0;return s.jsxs(s.Fragment,{children:[n&&!l?Up:null,s.jsx(Se,{text:r,announce:!1,children:s.jsxs(Oi,{$attached:l,$icon:i!==void 0,className:t,"data-unit":e,children:[i?s.jsxs(s.Fragment,{children:[s.jsx(i,{size:"1em"}),a&&s.jsxs("span",{"aria-hidden":"true",children:["/",a.rest]})]}):c?s.jsx("span",{"aria-hidden":"true",children:o}):o,c&&s.jsxs(Fi,{"data-unit-word":"",children:[" ",r]})]})})]})}function Ea({value:e,children:t,className:n,hideUnitInGroup:o,reckoned:r,marked:a,elsewhere:i,...l}){const c=io(e,{drawsReckoning:r}),d=a!=null&&!c.held&&c.shown!=null?{...c,held:!0,mark:a.kind,caption:a.caption}:c,{shown:u,held:f,mark:g,band:m}=d,v=i!=null&&i!==""&&u!=null,x=g??(v?"current":null),b=v?[d.caption,i].filter(Boolean).join("; "):d.caption,E=Np(u,l),$=Fp(),S=o===!0&&$,M=E===void 0?l:{...E,...l},R=ir(u?.magnitude,u?.unit,M),A=u==null||m===null||!f?null:Xp(u,cc(m,u.unit),M,R.rung),F=u==null?void 0:_c(u),y=Gp(b,A),{anchor:D,tip:X}=$n(F===void 0?y:y===null?F:`${F}, ${y}`);if(e!==void 0||t===void 0){const N=s.jsxs(s.Fragment,{children:[R.value,!S&&s.jsx(Ro,{token:R.symbol,spaced:!0})]});return s.jsxs(Bp,{className:n,$mark:x,$elsewhere:v,...bi(d),...D,children:[F===void 0?N:s.jsx(wi,{words:`${yi(R.value)}${F}`,children:N}),A!==null&&s.jsxs(Hp,{"data-unit-band":"",children:[A.oneFigure?s.jsxs(s.Fragment,{children:[" (",s.jsx("span",{"aria-hidden":"true",children:"~"}),s.jsx(Fi,{"data-unit-word":"",children:"approximately "}),A.lo]}):A.plusMinus===null?` (${A.lo} to ${A.hi}`:` ± ${A.plusMinus}`,!S&&s.jsx(Ro,{token:R.symbol,spaced:!0}),A.plusMinus===null?")":null]}),x!==null&&s.jsx(ui,{kind:x,elsewhere:v}),b!==null&&s.jsxs(Wp,{"data-unit-currency":"",children:[", ",b]}),X]})}return typeof t!="string"?s.jsx(Oi,{$attached:!1,$icon:!1,className:n,children:t}):s.jsx(Ro,{token:t,className:n,spaced:!1})}const Yp={between:"space-between",start:"flex-start",center:"center",end:"flex-end"},qp={center:"center",start:"flex-start",baseline:"baseline"},Vp=p.forwardRef(function({justify:t="between",align:n="center",gap:o,wrap:r=!1,children:a,...i},l){return s.jsx(Kp,{ref:l,$justify:t,$align:n,$gap:o,$wrap:r,...i,children:a})}),Kp=w.div`
  display: flex;
  align-items: ${({$align:e})=>qp[e]};
  justify-content: ${({$justify:e})=>Yp[e]};
  gap: ${({$gap:e})=>e?Bt[e]:"var(--gap-related)"};
  ${({$wrap:e})=>e?"flex-wrap: wrap;":""}
  min-width: 0;
`;function Kn(e){const t=_r(e.held);return t===void 0?{label:e.label,tone:e.tone,title:e.title}:{label:e.label,tone:Pi(e.tone),title:e.title??`${e.label}: ${Gt(t)}`,held:t}}const Zp=.72,Qp=.76;function Vo({size:e,kind:t="held",figureSize:n}){return s.jsx("tspan",{dy:n===void 0?-e*.55:-(n*Zp-e*Qp),fontSize:e,fill:fe[t].color,"data-held-mark":"","data-reckoning-mark":t,children:fe[t].glyph})}function Fy({end:e,x1:t,y1:n,x2:o,y2:r}){return s.jsx("line",{"data-bound":e,x1:t,y1:n,x2:o,y2:r,stroke:"var(--color-text-primary)",strokeWidth:2,opacity:.62,pointerEvents:"none"})}function Ni(e,t){return t===null?e:`${e}, ${t}`}function Jp(e){return e===null?{}:{"data-currency-in-name":""}}function Ny({x:e,y:t,size:n,children:o}){return s.jsx("text",{x:e,y:t,textAnchor:"middle",fontSize:n,fill:"var(--color-text-muted)",children:o})}function Aa(e,t){return t?.state!=="held"?e:{...t,value:e}}function vt(e){return e.kind==="continuous"?"ribbon":"dot"}function eg(e){return e.delivery==="acked"}function tg(e){return e.direction==="command"?"outbound":"inbound"}function Di(e){return e.direction==="command"?"--color-accent-fg":"--color-info-mark"}function ho(e){return`${e.direction}/${e.kind}/${e.delivery}`}const ng={"command/event/acked":"in-flight-row","command/discrete/acked":"in-flight-row","command/continuous/acked":"continuous-strip","telemetry/continuous/fire-and-forget":"continuous-strip","telemetry/event/fire-and-forget":"in-flight-row","telemetry/discrete/fire-and-forget":"in-flight-row"};function Cr(e){return ng[ho(e)]??null}const Ra=new Set;function zi(e,t){const n=ho(e);if(Ra.has(n))return;Ra.add(n);const o=`Delay rail entry "${t}" is tagged ${n}, and no renderer draws that combination, so it will not appear on the rail. Declare a renderer for it in ui-kit's railTags.ts, or correct the entry's tags.`;Rs()?ic.error(o):console.error(o)}const Bi=16,Wt=Bi/2,Ko=5.5,og=2,rg=e=>Number.isFinite(e)?e<0?0:e>1?1:e:0;function Ir(e,t,n){return t>0?Math.min(e.length-1,t)/t*n:0}function ag(e,t,n){const o=Math.min(e.length,t);return Math.min(Math.max(1,Math.ceil(n/og)),Math.max(2,Math.round(o)))}function sg(e,t,n){if(e.length===0)return"";const o=Ir(e,t,n);if(!(o>0))return`M0.00,${Wt.toFixed(2)}`;const r=ag(e,t,o),a=o/n*(t/r),i=e.length-1,l=[];for(let c=0;c<=r;c++){const d=Math.min(c/r*o,o),u=Math.max(0,Math.round((c-.5)*a)),f=Math.min(i,Math.round((c+.5)*a));let g=0;for(let v=u;v<=Math.max(u,f);v++)g=Math.max(g,rg(e[i-Math.min(v,i)]));const m=(c%2===0?-1:1)*g*Ko;l.push(`${d.toFixed(2)},${(Wt+m).toFixed(2)}`)}return`M${l.join(" L")}`}const ig=.25;function lg(e,t,n){const o=Ir(e,t,n);if(!(o>0))return"";const r=e.length-1,a=Math.max(1,Math.min(Math.round(Math.min(e.length,t)),Math.ceil(o/ig))),i=o/n*(t/a),l=[],c=[];for(let d=0;d<a;d++){const u=Math.max(0,Math.round(d*i)),f=Math.min(r,Math.max(u,Math.round((d+1)*i)-1));let g=0,m=0;for(let $=u;$<=f;$++){const S=e[r-$];S&&(Number.isFinite(S.lo)&&(g=Math.min(g,Math.max(-1,S.lo))),Number.isFinite(S.hi)&&(m=Math.max(m,Math.min(1,S.hi))))}const v=d/a*o,x=(d+1)/a*o,b=(Wt-m*Ko).toFixed(2),E=(Wt-g*Ko).toFixed(2);l.push(`${v.toFixed(2)},${b}`,`${x.toFixed(2)},${b}`),c.unshift(`${x.toFixed(2)},${E}`,`${v.toFixed(2)},${E}`)}return`M${l.join(" L")} L${c.join(" L")} Z`}const Lr=.05;function yn(e){return typeof e=="number"&&Number.isFinite(e)&&e>0}const Ta=.02,Ca=1.5,cg=.25,Zn=["--color-data-1","--color-data-2","--color-data-3","--color-data-4"],fo=100,cn=30,dg=1.5,Pe=2,ug=4,st=cn-Pe-ug,Qe=(e,t,n)=>n+(t<=0?0:Math.min(1,e/t))*(fo-n*2),nn=e=>Pe+(1-Math.max(0,Math.min(1,e)))*st,Hi=e=>e==="inline"?dg:0;function Dy(e="inline"){const t=Hi(e);return(fo-t*2)/3}function Wi({tags:e,who:t}){return zi(e,t),s.jsx("g",{"data-rail-unrepresented":ho(e),"data-rail-entry":t})}function jt(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function Ia(e,t){if(e.length===0||e[0].age>=t)return e;const n=e.findIndex(c=>c.age>=t);if(n===-1)return[];const o=e[n-1],r=e[n],a=r.age-o.age||1,i=(t-o.age)/a,l=o.value+i*(r.value-o.value);return[{age:t,value:l},...e.slice(n)]}function La(e,t){if(e.length===0||e[e.length-1].age<=t)return e;const o=e.findIndex(d=>d.age>t),r=e.slice(0,o),a=e[o],i=r[r.length-1];if(!i)return[{age:t,value:a.value}];const l=a.age-i.age||1,c=(t-i.age)/l;return[...r,{age:t,value:i.value+c*(a.value-i.value)}]}const hg=.25;function fn(e,t){if(e.length===0)return null;const n=e[0],o=e[e.length-1];if(t<=n.age)return n.value;if(t>o.age)return null;if(t===o.age)return o.value;for(let r=1;r<e.length;r++){const a=e[r];if(t<=a.age){const i=e[r-1],l=(t-i.age)/(a.age-i.age||1);return i.value+l*(a.value-i.value)}}return o.value}function fg(e,t,n){const o=t.length>0&&t[t.length-1].age>=n-cg,r=e.map(l=>{if(fn(t,l.age)===null)return!1;let c=Number.POSITIVE_INFINITY,d=Number.NEGATIVE_INFINITY;const u=v=>{v!==null&&(c=Math.min(c,v),d=Math.max(d,v))},f=l.age-Ca,g=l.age+Ca;let m=fn(t,g);if(m===null){if(!o)return!1;m=t[t.length-1].value}u(fn(t,f)),u(m);for(const v of t)v.age>f&&v.age<g&&u(v.value);return l.value<c-Ta||l.value>d+Ta}),a=[];let i=0;for(let l=1;l<=r.length;l++)l<r.length&&r[l]===r[i]||(a.push({from:i,to:Math.min(l,r.length-1),off:r[i]}),i=l);return a}function pg({stream:e,span:t,index:n,padX:o,oneT:r,twoT:a}){const l=`var(${Zn[n%Zn.length]})`,c=p.useId(),d=`cds-ramp-${c}-${n}`,u=`cds-fill-${c}-${n}`,f=`cds-tail-${c}-${n}`,g=Cr(e.tags);if(g!=="continuous-strip")return g===null?s.jsx(Wi,{tags:e.tags,who:e.id}):null;const m=eg(e.tags),v=m?e.inTransit:La(e.inTransit,r),x=v.map(C=>({x:Qe(C.age,t,o),y:nn(C.value)}));if(x.length===0)return null;const E=(m?[]:La(Ia(e.inTransit,r),r*(1+hg))).map(C=>({x:Qe(C.age,t,o),y:nn(C.value)})),$=E.length>1&&E[E.length-1].x>E[0].x,S=`${jt(x)} L${x[x.length-1].x.toFixed(2)},${(Pe+st).toFixed(2)} L${x[0].x.toFixed(2)},${(Pe+st).toFixed(2)} Z`,M=m?Ia(e.echo,a):[],R=M.map(C=>({x:Qe(C.age,t,o),y:nn(C.value)})),A=M.map(C=>({x:Qe(C.age,t,o),y:nn(fn(e.inTransit,C.age)??C.value)})),F=fg(M,e.inTransit,t),y=v[v.length-1].age,D=fn(M,y),X=M.filter(C=>C.age>y),N=(D===null||X.length===0?X:[{age:y,value:D},...X]).map(C=>({x:Qe(C.age,t,o),y:nn(C.value)})),L=N.length>1?`${jt(N)} L${N[N.length-1].x.toFixed(2)},${(Pe+st).toFixed(2)} L${N[0].x.toFixed(2)},${(Pe+st).toFixed(2)} Z`:null;return s.jsxs("g",{"data-stream-group":e.id,"data-return-leg":m,children:[s.jsxs("defs",{children:[s.jsxs("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:x[0].x,y1:"0",x2:Math.max(x[x.length-1].x,x[0].x+1),y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.10"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0.40"})]}),s.jsxs("linearGradient",{id:u,x1:"0",y1:"0",x2:"0",y2:"1",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.22"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0"})]}),$&&s.jsxs("linearGradient",{id:f,gradientUnits:"userSpaceOnUse",x1:E[0].x,y1:"0",x2:E[E.length-1].x,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:l,stopOpacity:"0.40"}),s.jsx("stop",{offset:"1",stopColor:l,stopOpacity:"0"})]})]}),s.jsx("path",{"data-role":"area",d:S,fill:`url(#${u})`,stroke:"none"}),L&&s.jsx("path",{"data-role":"echo-area",d:L,fill:`url(#${u})`,stroke:"none"}),s.jsx("path",{"data-role":"commanded","data-stream":e.id,d:jt(x),fill:"none",stroke:`url(#${d})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),$&&s.jsx("path",{"data-role":"commanded-tail","data-stream":e.id,d:jt(E),fill:"none",stroke:`url(#${f})`,strokeWidth:"0.8",strokeLinejoin:"round",strokeLinecap:"round"}),F.map(C=>C.off?s.jsxs(p.Fragment,{children:[s.jsx("path",{"data-role":"deviation-actual","data-stream":e.id,"data-deviation":"true",d:jt(R.slice(C.from,C.to+1)),fill:"none",stroke:"var(--color-warn-mark)",strokeWidth:"1",strokeLinecap:"round"}),s.jsx("path",{"data-role":"deviation-expected","data-stream":e.id,d:jt(A.slice(C.from,C.to+1)),fill:"none",stroke:l,strokeWidth:"0.8",strokeDasharray:"2 1.5"})]},C.from):C.to>C.from&&s.jsx("path",{"data-role":"echo","data-stream":e.id,d:jt(R.slice(C.from,C.to+1)),fill:"none",stroke:l,strokeWidth:"0.8",strokeLinecap:"round"},C.from))]})}function gg({ribbon:e,padX:t}){const n=`cds-ribbon-fade-${p.useId()}`,o=e.tags,r=Cr(o);if(r!=="continuous-strip")return r===null?s.jsx(Wi,{tags:o,who:e.id}):null;const a=(fo-t*2)/3,i=e.wave,l=i??e.amplitudes,c=e.spanSamples??l.length,d=i!==void 0?lg(i,c,a):"",u=i!==void 0?d:sg(e.amplitudes,c,a);if(u===""&&!(i!==void 0&&i.length>0))return null;const f=Math.max(Ir(i??e.amplitudes,c,a),1),g=`var(${Di(o)})`,m=tg(o)==="outbound",v=m?0:2*a;return s.jsxs("g",{"data-ribbon-group":e.id,"data-ribbon-zone":v===0?"outgoing":"confirmed",transform:`translate(${t+v} ${Pe}) scale(1 ${st/Bi})`,children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:n,gradientUnits:"userSpaceOnUse",x1:m?0:f,y1:"0",x2:m?f:0,y2:"0",children:[s.jsx("stop",{offset:"0",stopColor:g,stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:g,stopOpacity:"0.1"})]})}),i!==void 0?s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-role":"ribbon-axis",x1:"0",x2:f,y1:Wt,y2:Wt,stroke:`url(#${n})`,strokeWidth:"1",vectorEffect:"non-scaling-stroke"}),d!==""&&s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d,fill:`url(#${n})`,stroke:"none"})]}):s.jsx("path",{"data-role":"ribbon","data-ribbon":e.id,d:u,fill:"none",stroke:`url(#${n})`,strokeWidth:"1",strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke"})]})}function mg({streams:e,ribbons:t=[],"aria-label":n="Controls in flight",variant:o="inline",delayReading:r}){const a=[...e,...t].find(l=>l.oneWaySeconds!==null),i=a?.oneWaySeconds??null;return!a||!yn(i)?null:s.jsx(Ui,{oneWay:i,streams:e,ribbons:t,ariaLabel:n,variant:o,delayReading:r})}function Ui({oneWay:e,streams:t=[],ribbons:n=[],ariaLabel:o="Controls in flight",variant:r,delayReading:a}){const i=`cds-divfade-${p.useId()}`,l=a?.state==="held",c=l?io(a??null).caption:null,{anchor:d,tip:u}=$n(c),f=e>=Lr;if(!f&&n.length===0)return null;const g=3*e,m=e,v=2*e,x=Hi(r),b=Qe(m,g,x),E=Qe(v,g,x),$=t.every(S=>S.inTransit.length===0&&S.echo.length===0)&&n.every(S=>S.amplitudes.length===0);return s.jsxs(vg,{"data-oneway":e,"data-variant":r,$variant:r,...d,children:[s.jsxs(xg,{$variant:r,$quiet:$,role:"img","aria-label":Ni(o,c),...Jp(c),viewBox:`0 0 ${fo} ${cn}`,preserveAspectRatio:"none",children:[s.jsx("defs",{children:s.jsxs("linearGradient",{id:i,gradientUnits:"userSpaceOnUse",x1:"0",y1:Pe,x2:"0",y2:Pe+st,children:[s.jsx("stop",{offset:"0",stopColor:"var(--color-border-subtle)",stopOpacity:"0.9"}),s.jsx("stop",{offset:"1",stopColor:"var(--color-border-subtle)",stopOpacity:"0"})]})}),(f?t:[]).map((S,M)=>s.jsx(pg,{stream:S,span:g,index:M,padX:x,oneT:m,twoT:v},S.id)),n.map(S=>s.jsx(gg,{ribbon:S,padX:x},S.id)),s.jsx("line",{"data-divider":"t",x1:b,x2:b,y1:Pe,y2:Pe+st,stroke:`url(#${i})`,strokeWidth:"0.4"}),s.jsx("line",{"data-divider":"2t",x1:E,x2:E,y1:Pe,y2:Pe+st,stroke:`url(#${i})`,strokeWidth:"0.4"}),r==="inline"&&s.jsxs("g",{"data-role":"hover-labels",children:[s.jsxs("text",{x:b,y:Pe-.4,textAnchor:"middle",fontSize:"2",children:[je(ze("s",e),{decimals:1}),l&&s.jsx(Vo,{size:1.2})]}),s.jsxs("text",{x:E,y:Pe-.4,textAnchor:"middle",fontSize:"2",children:[je(ze("s",2*e),{decimals:1}),l&&s.jsx(Vo,{size:1.2})]}),s.jsx("text",{x:Qe(e/2,g,x),y:cn-.6,textAnchor:"middle",fontSize:"2",children:"outgoing"}),s.jsx("text",{x:Qe(1.5*e,g,x),y:cn-.6,textAnchor:"middle",fontSize:"2",children:"echo"}),s.jsx("text",{x:Qe(2.5*e,g,x),y:cn-.6,textAnchor:"middle",fontSize:"2",children:"confirmed"})]})]}),r==="expanded"&&s.jsxs(s.Fragment,{children:[s.jsxs(bg,{"aria-hidden":"true",children:[s.jsxs("span",{children:["outgoing ",s.jsx("b",{children:"0"})]}),s.jsxs("span",{children:["echo"," ",s.jsx("b",{children:s.jsx(Ea,{value:Aa(ze("s",e),a),decimals:1})})]}),s.jsxs("span",{children:["confirmed"," ",s.jsx("b",{children:s.jsx(Ea,{value:Aa(ze("s",2*e),a),decimals:1})})]})]}),s.jsxs(yg,{"aria-hidden":"true",children:[(f?t:[]).map((S,M)=>s.jsxs("span",{children:[s.jsx("i",{style:{background:`var(${Zn[M%Zn.length]})`}}),S.label]},S.id)),n.map(S=>s.jsxs("span",{"data-role":"legend-ribbon",children:[s.jsx("i",{style:{background:`var(${Di(S.tags)})`}}),S.label]},S.id)),f&&t.length>0&&s.jsxs("span",{"data-role":"legend-deviation",children:[s.jsx("i",{style:{background:"var(--color-warn-mark)"}}),"off-command"]})]})]}),u]})}const vg=w.div`
  flex: 0 0 auto;
  width: 100%;
  ${({$variant:e})=>e==="expanded"&&"display: flex; flex-direction: column; gap: var(--gap-delay-stream);"}
`,xg=w.svg`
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
`,bg=w.div`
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
`,yg=w.div`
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
`;function Pa({handle:e,handles:t,"aria-label":n,mode:o,density:r,orientation:a,variant:i="inline"}){const l=t??(e?[e]:[]),c=l.length===1?l[0]:null,d=c?Cr(c.tags):null;if(c&&d===null)return s.jsx(wg,{tags:c.tags,who:c["aria-label"]});if(c&&d!=="in-flight-row"){const m=c,v=m.effectiveDelaySeconds;return yn(v)?s.jsx(mg,{streams:m.streams??[],ribbons:m.ribbons??[],delayReading:m.delayReading,"aria-label":n??m["aria-label"],variant:i}):null}const u=Si(l.flatMap(m=>m.inFlight)),g=l.some(m=>m.dismiss)?m=>l.find(v=>v.inFlight.some(x=>x.id===m))?.dismiss?.(m):void 0;return s.jsx(Jf,{items:u,"aria-label":n,mode:o,density:r,orientation:a,variant:i,onDismiss:g})}function wg({tags:e,who:t}){return zi(e,t??"unnamed handle"),s.jsx("span",{hidden:!0,"data-rail-unrepresented":ho(e)})}function Zo(e){const n=Et(e)||e.command||"The command",o=e.code===void 0?void 0:Ts(e.code);return o?.kind==="fault"?`${n}: failed, ${o.sentence}.`:`${n}: failed, with no verdict from the game.`}function Qo(e){return`${Et(e)||e.command||"The command"}: never sent. Safe to re-send.`}function Xi(e){return`${Et(e)||e.command||"The command"}: ${e.warning}`}const kg={refused:"Refused commands",lost:"Commands with no reply",undelivered:"Commands that were never sent",found:"Unconfirmed commands that answered",failed:"Commands that failed",warned:"Commands likely to be lost"},$g={refused:"refusal",lost:"unconfirmed command",undelivered:"unsent command",found:"found command",failed:"failed command",warned:"warned command"};function _g(e,t){return e.kind==="refused"?Mt(e.entries[t]):e.kind==="found"?fr(e.entries[t]):e.kind==="failed"?Zo(e.entries[t]):e.kind==="warned"?Xi(e.entries[t]):e.kind==="undelivered"?Qo(e.entries[t]):pr(e.entries[t])}function jg(e){return e.entries.map((t,n)=>{const o=Et(t);return{id:t.id,subject:o||t.command||"",sentence:_g(e,n),dismissLabel:`Dismiss ${o||$g[e.kind]}`,tags:t.tags}})}function Pt(e){const{kind:t,onDismiss:n,live:o=!0}=e,r=e["aria-label"]??kg[t],a=t==="found"?"info":"warn";if(!o&&e.entries.length===0)return null;const i=jg(e).map(l=>s.jsxs(Eg,{role:o?void 0:"listitem",$tone:a,children:[vt(l.tags)==="ribbon"?s.jsx(Rg,{$tone:a,children:l.subject}):s.jsx(Ag,{"aria-hidden":"true",$tone:a,children:Mr(l.subject)}),s.jsx(Tg,{children:l.sentence}),n&&s.jsx(wr,{type:"button","data-dismiss":"",onClick:c=>{$i(c.currentTarget),n(l.id)},"aria-label":l.dismissLabel,children:"✕"})]},l.id));return o?s.jsx(Mg,{forwardedAs:"div","aria-label":r,"data-command-list":"",additionsOnly:!0,children:i}):s.jsx(Sg,{role:"list","aria-label":r,"data-command-list":"",children:i})}const Gi=I`
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  gap: var(--gap-message-stack);
  /* Matches the queue container's inset, so the boxes line up with the tiles above. */
  margin: var(--outset-command-strip);
`,Sg=w.div`
  ${Gi}
`,Mg=w(yt)`
  ${Gi}
  &:empty {
    margin: 0;
  }
`,Eg=w.div`
  display: flex;
  align-items: flex-start;
  gap: var(--gap-glyph-box);
  padding: var(--inset-surface);
  border: var(--border-width-hairline) solid ${({$tone:e})=>ue[e]};
  border-radius: var(--radius-regular);
  background: ${({$tone:e})=>`color-mix(in srgb, ${ue[e]} 18%, var(--color-surface-raised))`};
  color: var(--color-text-primary);
  text-align: left;
`,Ag=w.span`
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
`,Rg=w.span`
  flex: 0 0 auto;
  align-self: center;
  font-size: var(--font-size-compact);
  font-weight: var(--font-weight-bold);
  color: ${({$tone:e})=>Fe[e]};
`,Tg=w.span`
  flex: 1 1 auto;
  min-width: 0;
  font-size: var(--font-size-compact);
  line-height: var(--line-height-body);
  /* Wraps, never truncates: the numbers are at the end of the sentence. */
  overflow-wrap: anywhere;
`;function zt(e,t){if(e===t)return!0;if(e===null||t===null)return e===t;if(Array.isArray(e)||Array.isArray(t))return!Array.isArray(e)||!Array.isArray(t)||e.length!==t.length?!1:e.every((n,o)=>zt(n,t[o]));if(e instanceof Date||t instanceof Date)return e instanceof Date&&t instanceof Date&&Object.is(e.getTime(),t.getTime());if(e instanceof Set||t instanceof Set){if(!(e instanceof Set)||!(t instanceof Set)||e.size!==t.size)return!1;const n=[...t];return[...e].every(o=>{const r=n.findIndex(a=>zt(o,a));return r===-1?!1:(n.splice(r,1),!0)})}if(e instanceof Map||t instanceof Map){if(!(e instanceof Map)||!(t instanceof Map)||e.size!==t.size)return!1;for(const[n,o]of e)if(!t.has(n)||!zt(o,t.get(n)))return!1;return!0}if(typeof e=="object"&&typeof t=="object"){const n=e,o=t,r=new Set;for(const a of Object.keys(n))n[a]!==void 0&&r.add(a);for(const a of Object.keys(o))o[a]!==void 0&&r.add(a);for(const a of r)if(!zt(n[a],o[a]))return!1;return!0}return!1}function po(e,t,n,o){const[r,a]=p.useState(o),i=p.useRef(t);i.current=t;const l=p.useRef(n);l.current=n;const c=p.useRef(r);return c.current=r,p.useEffect(()=>{if(!e)return;let d=c.current;const u=()=>{const v=i.current(e);l.current(d,v)||(d=v,a(v))};u(),e.addEventListener("scroll",u,{passive:!0});const f=new ResizeObserver(u);f.observe(e);for(const v of Array.from(e.children))f.observe(v);let g;const m=new MutationObserver(v=>{if(v.some(x=>x.type==="childList")){for(const x of Array.from(e.children))f.observe(x);u();return}g===void 0&&(g=requestAnimationFrame(()=>{g=void 0,u()}))});return m.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["style"]}),()=>{e.removeEventListener("scroll",u),f.disconnect(),m.disconnect(),g!==void 0&&cancelAnimationFrame(g)}},[e]),r}function Cg(e){return e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth}function Yi(e){return po(e,Cg,Object.is,!1)?0:void 0}function Ig({label:e,selected:t,count:n,onToggle:o}){return s.jsxs(Lg,{type:"button",$selected:t,onClick:o,"aria-pressed":t,children:[s.jsx("span",{children:e}),n!==void 0&&s.jsx(Pg,{children:n})]})}const Lg=w.button`
  ${Rr("chip")}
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

  ${Yt}

  @media (pointer: coarse) {
    min-height: var(--touch-target);
  }
`,Pg=w.span`
  font-variant-numeric: tabular-nums;
  font-size: var(--font-size-caption);
  opacity: 0.75;
`;function Og({value:e,onChange:t,clearLabel:n="Clear search",className:o,...r}){const a=p.useRef(null);return s.jsxs(Fg,{className:o,children:[s.jsx(Ng,{...r,ref:a,type:"search",value:e,onChange:i=>t(i.target.value)}),e!==""&&s.jsx(Dg,{children:s.jsx(wr,{type:"button","aria-label":n,onClick:()=>{t(""),a.current?.focus()},children:s.jsx(li,{size:"var(--icon-size-control)"})})})]})}const Fg=w.div`
  position: relative;
  display: flex;
  align-items: center;
`,Ng=w(Lf)`
  && {
    padding-right: var(--inset-field-clearable-end);
  }
`,Dg=w.span`
  position: absolute;
  right: 0;
  display: inline-flex;
`;function zy({segment:e="filters",label:t="Search",placeholder:n="Filter..."}={}){const o=Rc(e),r=[...new Set(o)],[a,i]=p.useState(()=>new Set),[l,c]=p.useState(""),d=p.useId(),u=v=>{i(x=>{const b=new Set(x);return b.has(v)?b.delete(v):b.add(v),b})},f=[...a,l].filter(v=>v.length>0).map(v=>v.toLowerCase()),g=s.jsxs(Ps,{gap:"related-packed",children:[s.jsxs(Cf,{children:[s.jsx(If,{htmlFor:d,children:t}),s.jsx(Og,{id:d,value:l,placeholder:n,onChange:c})]}),r.length>0&&s.jsx(Vp,{justify:"start",gap:"related-packed",wrap:!0,role:"group","aria-label":"Filters",children:r.map(v=>s.jsx(Ig,{label:v,selected:a.has(v),onToggle:()=>u(v)},v))})]}),m={matches:v=>{const x=v.toLowerCase();return f.every(b=>x.includes(b))},active:f.length>0};return qi.set(m,g),m}const qi=new WeakMap;function Vi(e){return qi.get(e)??null}function By({filter:e,children:t,fill:n=!1}){return s.jsxs(Ps,{gap:"related-dense",fill:n,children:[Vi(e),t]})}const zg=p.createContext(null),Bg={accent:"var(--color-accent-fg)",warn:"var(--color-warn-mark)"},Hg=24,Wg=96;function Ug({children:e,padded:t,caption:n,footer:o,strip:r,shape:a="rounded",edgeCue:i,...l}){const c=a==="circle",d=!c||i===void 0?[]:[i].flat(),u=!c&&r!==void 0&&r!==null&&r!==!1;return s.jsxs(Xg,{$padded:t&&!u,$stacked:u,$circle:c,$cued:d.length>0,"data-shape":c?"circle":void 0,...l,children:[u?s.jsxs(s.Fragment,{children:[s.jsx(Zg,{$padded:t,children:e}),s.jsx(Qg,{"data-framed-display-strip":"",children:r})]}):c&&i!==void 0?s.jsx(Gg,{children:e}):e,d.length>0&&s.jsx(Kg,{cues:d}),n!=null&&s.jsx(Zi,{children:n}),o!=null&&s.jsx(Jg,{children:o})]})}const Xg=w.div`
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
`,Gg=w.div`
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
`,Ue=12,Oa=1,Yg=3,Ki=1,qg=100*Ki/200,Fa=e=>e*Math.PI/180;function Vg(e,t=qg){const n=Math.min(Math.max(e.span??90,1),359),o=Math.min(Math.max(Number.isFinite(e.grow)?e.grow:0,0),1),r=50,i=50+(Oa+(Yg-Oa)*o)*t,l=Fa(e.angle-n/2),c=Fa(e.angle+n/2),d=(f,g)=>`${(50+f*Math.cos(g)).toFixed(3)} ${(50-f*Math.sin(g)).toFixed(3)}`,u=n>180?1:0;return`M${d(r,l)}A${r} ${r} 0 ${u} 0 ${d(r,c)}L${d(i,c)}A${i} ${i} 0 ${u} 1 ${d(i,l)}Z`}function Kg({cues:e}){const{ref:t,size:n}=lo({w:100+2*Ue,h:100+2*Ue}),o=(100+2*Ue)/Math.max(n.w,1),r=Ki*o;return s.jsx("div",{ref:t,"aria-hidden":"true",style:{position:"absolute",left:`${-Ue}%`,top:`${-Ue}%`,width:`${100+2*Ue}%`,height:`${100+2*Ue}%`,pointerEvents:"none"},children:s.jsx("svg",{"aria-hidden":"true","data-edge-cues":"",viewBox:`${-Ue} ${-Ue} ${100+2*Ue} ${100+2*Ue}`,style:{display:"block",width:"100%",height:"100%",overflow:"visible"},children:e.map(a=>s.jsx("path",{"data-edge-cue":"",d:Vg(a,r),fill:Bg[a.tone]},`${a.angle}-${a.tone}`))})})}const Zg=w.div`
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
`,Qg=w.div`
  flex: 3 1 0;
  display: flex;
  min-height: ${Hg}px;
  max-height: ${Wg}px;
  min-width: 0;
  overflow: hidden;
`,Zi=w.div`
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
`,Jg=w(Zi)`
  top: auto;
  bottom: var(--offset-frame-footer-bottom);
  left: var(--offset-frame-footer-left);
`,Na={width:160,height:72},e0=2.5,t0=420;function Hy({width:e,height:t,plotHasData:n}){return!n&&e>=Na.width&&t>=Na.height?"center":e>=t0&&e>=t*e0?"beside":"inline"}const n0={overlay:I`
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
  `};function o0({placement:e,role:t="status",children:n,...o}){return s.jsx(r0,{$placement:e,role:t,...o,children:n})}const r0=w.div`
  font-size: var(--font-size-compact);
  color: var(--color-text-faint);
  /* No surface token is translucent, so this scrim stays a raw value. */
  background: color-mix(in srgb, var(--color-scrim) 70%, transparent);
  padding: var(--inset-notice-pill);
  border-radius: ${Tc.regular};
  pointer-events: none;

  ${({$placement:e})=>n0[e]}
`,Qn=8;function Qi(e){const t=[{cols:1,rows:e}];for(let n=2;n<=e;n++){const o=Math.ceil(e/n);o<(t.at(-1)?.rows??e)&&t.push({cols:n,rows:o})}return t}function Ji(e){return e===0?"0px":`(${e}px + var(--gap-related))`}const el=(e,t)=>`calc(${e} * ${t} + ${(e-1)*Qn}px)`,a0=(e,t,n)=>`calc(${e} * (${t} + ${n+Qn}px) + ${(e-1)*Qn}px)`;function s0(e,t,n,o,r){const a=Ji(n),i=Qi(e).slice(1).map(({cols:c,rows:d})=>`
  @container grid-squares-width (width >= ${el(c,t)}) {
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
`}function i0(e,t,n,o){const r=Qi(e),a=o!==void 0;return r.slice(1).map(({cols:i,rows:l},c)=>`
  @container grid-squares (aspect-ratio >= ${(.88*i/r[c].rows).toFixed(2)}) and ((width >= ${el(i,t)}) or (height < ${a0(a?l:r[c].rows,o??t,n)})) {
    --cols: ${i};
    --rows: ${l};
  }`).join("")}function l0(e,t){const n=`
  & > * > * {
    --grid-square-heading: ${e===0?"0px":`calc${Ji(e)}`};
  }`;return e===0||t===void 0?n:`${n}
  @container (width < ${t}px) or (height < ${t+e+Qn}px) {
    & > * > * {
      --grid-square-heading: 0px;
    }
    & > * [data-grid-square-heading] {
      display: none;
    }
  }`}function Da({unconfirmed:e,failed:t,answered:n,tiny:o}){const r=[{count:e,word:o?"no reply":"unconfirmed"},{count:t,word:"failed"},{count:n,word:"answered"}].filter(i=>i.count>0);if(o)return r.map(i=>`${i.count} ${i.word}`).join(", ");const a=i=>i===1?"command":"commands";if(r.length>1){const i=r[r.length-1];return`${r.map(l=>`${l.count} ${l.word}`).join(", ")} ${a(i.count)}`}return t>0?`${t} ${a(t)} failed`:e>0?`${e} ${a(e)} unconfirmed`:n>0?`${n} unconfirmed ${a(n)} answered`:""}function c0(e){const t=new Set;return e.map(n=>{const o=n.inFlight.filter(r=>t.has(r.id)?!1:(t.add(r.id),!0));return o.length===n.inFlight.length?n:{...n,inFlight:o}})}function on(e){const t=new Set;return e.filter(n=>t.has(n.id)?!1:(t.add(n.id),!0))}function d0(e){const t=new Map;for(const n of e)for(const o of n.warnings??[]){const r=`${o.command}\0${o.label}\0${o.warning}`;t.has(r)||t.set(r,{...o,id:r,tags:n.tags})}return[...t.values()]}const u0=360,h0=.7;function f0(e){const n=e?.closest("[data-panel-body]")?.clientHeight??0;return n<=0||n>=u0?null:Math.floor(n*h0)}const za=new Map,p0=new Set(["overdue","lost"]);function g0(e){const t=new Set,n=new Set;for(const o of e){for(const r of o.refusals??[])t.add(r.id);for(const r of o.failures??[])t.add(r.id);for(const r of o.undelivered??[])t.add(r.id);for(const r of o.founds??[])(r.outcome==="ran"?n:t).add(r.id)}return{failed:t,ran:n}}function m0(e){const t=new Map;for(const d of e)for(const u of d.inFlight)u.settling||t.set(u.id,{handleId:d.id,row:u});const{failed:n,ran:o}=g0(e),[r,a]=p.useState({last:za,settling:za}),i=[...r.last].filter(([d])=>!t.has(d));if(i.length>0||t.size!==r.last.size||[...t].some(([d,u])=>r.last.get(d)?.row!==u.row)){const d=i.map(([u,f])=>{const g=n.has(u)||p0.has(f.row.predictedPhase)&&!o.has(u)?"failed":"confirmed",m=g==="confirmed"?_a(f.row):0;return[u,{...f,row:{...f.row,settling:g,settleSeconds:m}}]});a({last:t,settling:d.length===0?r.settling:new Map([...r.settling,...d])})}const c=p.useRef(new Map);return p.useEffect(()=>{const d=c.current;for(const[u,f]of r.settling){if(d.has(u))continue;const g=setTimeout(()=>{d.delete(u),a(m=>{const v=new Map(m.settling);return v.delete(u),{...m,settling:v}})},(f.row.settleSeconds??0)*1e3+vn);d.set(u,g)}},[r.settling]),p.useEffect(()=>{const d=c.current;return()=>{for(const u of d.values())clearTimeout(u)}},[]),r.settling.size===0?e:e.map(d=>{const u=[...r.settling.values()].filter(f=>f.handleId===d.id&&!t.has(f.row.id)).map(f=>f.row.settling==="confirmed"&&n.has(f.row.id)?{...f.row,settling:"failed",settleSeconds:0}:f.row.settling==="failed"&&o.has(f.row.id)?{...f.row,settling:"confirmed",settleSeconds:_a(f.row)}:f.row);return u.length===0?d:{...d,inFlight:[...d.inFlight,...u]}})}function v0(e){if(vt(e.tags)==="ribbon"){const t=e.effectiveDelaySeconds,n=e.ribbons?.length??0,o=e.streams?.length??0;return yn(t)?n>0||(t??0)>=Lr&&o>0:!1}return e.inFlight.length>0}function tl({tiny:e}={}){const t=Uc(),n=ur();p.useEffect(()=>n?Xc(n):void 0,[n]);const o=c0(m0(t)).filter(v0),r=d0(t),a=on(t.flatMap(j=>(j.refusals??[]).map(P=>({...P,tags:j.tags})))),i=on(t.flatMap(j=>(j.losses??[]).map(P=>({...P,tags:j.tags})))),l=on(t.flatMap(j=>(j.founds??[]).map(P=>({...P,tags:j.tags})))),c=on(t.flatMap(j=>(j.undelivered??[]).map(P=>({...P,tags:j.tags})))),d=on(t.flatMap(j=>(j.failures??[]).map(P=>({...P,tags:j.tags})))),u=a.length+c.length+d.length,f=o.length>0||u>0||i.length>0||l.length>0||r.length>0,[g,m]=p.useState(!1),[v,x]=p.useState(!1),[b,E]=p.useState(!1),$=g||v&&!b;p.useEffect(()=>{f||(m(!1),x(!1),E(!1))},[f]);const S=p.useId(),M=p.useRef(null),[R,A]=p.useState(null);p.useLayoutEffect(()=>{if(!$){A(null);return}const j=()=>A(f0(M.current));j();const P=M.current?.closest("[data-panel-body]");if(!P||typeof ResizeObserver>"u")return;const V=new ResizeObserver(j);return V.observe(P),()=>V.disconnect()},[$]);const F=$&&R!==null,y=[...o.filter(j=>vt(j.tags)==="ribbon"),...o.filter(j=>vt(j.tags)!=="ribbon")],D=o.some(j=>vt(j.tags)==="ribbon"),X=y.filter(j=>vt(j.tags)!=="ribbon"),N=o.find(j=>yn(j.effectiveDelaySeconds))?.effectiveDelaySeconds??null,L=$&&!D&&yn(N)&&N>=Lr,C=Si(o.filter(j=>vt(j.tags)!=="ribbon").flatMap(j=>j.inFlight)),ee=t.some(j=>j.dismiss&&(j.refusals?.length??0)>0)?j=>{for(const P of t)P.refusals?.some(V=>V.id===j)&&P.dismiss?.(j)}:void 0,K=t.some(j=>j.dismiss&&(j.losses?.length??0)>0)?j=>t.find(P=>P.losses?.some(V=>V.id===j))?.dismiss?.(j):void 0,ae=t.some(j=>j.dismiss&&(j.undelivered?.length??0)>0)?j=>t.find(P=>P.undelivered?.some(V=>V.id===j))?.dismiss?.(j):void 0,q=t.some(j=>j.dismiss&&(j.failures?.length??0)>0)?j=>{for(const P of t)P.failures?.some(V=>V.id===j)&&P.dismiss?.(j)}:void 0,we=t.some(j=>j.dismiss&&(j.founds?.length??0)>0)?j=>{for(const P of t)P.founds?.some(V=>V.id===j)&&P.dismiss?.(j)}:void 0;return s.jsxs(x0,{ref:M,"data-panel-rail-frame":"","data-overlays":F||void 0,style:F?{"--panel-rail-overlay-height":`${R}px`}:void 0,$tiny:e,$hasContent:f,onMouseEnter:()=>{E(!1),x(!0)},onMouseLeave:()=>x(!1),children:[t.length>0&&s.jsxs(yt,{visuallyHidden:!0,additionsOnly:!0,children:[a.map(j=>s.jsxs("span",{children:[Mt(j)," "]},`refusal:${j.id}`)),i.map(j=>s.jsxs("span",{children:[pr(j)," "]},`loss:${j.id}`)),c.map(j=>s.jsxs("span",{children:[Qo(j)," "]},`undelivered:${j.id}`)),d.map(j=>s.jsxs("span",{children:[Zo(j)," "]},`failure:${j.id}`)),l.map(j=>s.jsxs("span",{children:[fr(j)," "]},`found:${j.id}`)),r.map(j=>s.jsx("span",{children:Xi(j)},`warning:${j.id}`))]}),f?s.jsxs(y0,{"data-panel-rail":"","data-grown":$,"data-pinned":g,"data-suppress-hover":b,onKeyDown:j=>{j.key==="Escape"&&g&&(j.stopPropagation(),m(!1),E(!0))},children:[$&&C.length>0&&!D&&!L&&s.jsx(Ba,{children:s.jsx(ja,{items:C,height:$0})}),s.jsx(Se,{text:!$&&u>0?[...a.map(Mt),...c.map(Qo),...d.map(Zo)].join(" "):!$&&C.length>0?`In flight: ${C.filter(j=>!j.settling).map(j=>j.label).join(", ")}`:null,children:s.jsx(w0,{type:"button","aria-expanded":g,"aria-controls":S,"aria-label":"Signal-delay detail",onClick:()=>{m(j=>{const P=!j;return P||E(!0),P})},children:s.jsx(M0,{"aria-hidden":"true",hidden:!$,children:"▲"})})}),s.jsxs(_0,{id:S,"data-panel-rail-detail":"",children:[L&&N!==null&&s.jsx(Ui,{oneWay:N,variant:"expanded",ariaLabel:"Delay detail"}),y.filter(j=>!$||vt(j.tags)==="ribbon").map(j=>s.jsx(Pa,{handle:j,variant:$?"expanded":"rail","aria-label":j["aria-label"]??($?"Delay detail":void 0)},j.id)),$&&X.length>0&&s.jsx(Pa,{handles:X,variant:"expanded","aria-label":"Commands in flight"},"queue"),!$&&(u>0||i.length>0||l.length>0||r.length>0)&&s.jsxs(j0,{children:[(u>0||i.length>0)&&s.jsx(Ha,{children:Da({unconfirmed:i.length,failed:u,answered:l.length,tiny:e===!0})}),r.length>0&&s.jsx(Ha,{children:r.length===1?"1 warning":`${r.length} warnings`}),l.length>0&&u===0&&i.length===0&&s.jsx(S0,{children:Da({unconfirmed:0,failed:0,answered:l.length,tiny:e===!0})})]})]}),$&&C.length>0&&(D||L)&&s.jsx(Ba,{"data-over-graph":"true",children:s.jsx(ja,{items:C,height:k0})})]}):null,$&&r.length>0&&s.jsx(Pt,{kind:"warned",entries:r,live:!1}),$&&a.length>0&&s.jsx(Pt,{kind:"refused",entries:a,onDismiss:ee,live:!1}),$&&i.length>0&&s.jsx(Pt,{kind:"lost",entries:i,onDismiss:K,live:!1}),$&&c.length>0&&s.jsx(Pt,{kind:"undelivered",entries:c,onDismiss:ae,live:!1}),$&&d.length>0&&s.jsx(Pt,{kind:"failed",entries:d,onDismiss:q,live:!1}),$&&l.length>0&&s.jsx(Pt,{kind:"found",entries:l,onDismiss:we,live:!1})]})}const x0=w.div`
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
`,b0=I`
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
`,y0=w.div`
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
    ${b0}
  }
`,w0=w.button`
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

  ${kn}

  &[aria-expanded="true"] {
    pointer-events: none;
  }

`,k0=86,$0=40,Ba=w.div`
  pointer-events: none;

  &[data-over-graph="true"] {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
  }
`,_0=w.div`
  display: contents;
`,Ha=w.span`
  color: ${Fe.warn};
`,j0=w.span`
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
`,S0=w.span`
  color: var(--color-info-text);
`,M0=w.span`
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
`,nl=p.createContext(null);function Wy({badges:e,children:t}){return s.jsx(nl.Provider,{value:e,children:t})}function E0(){return p.useContext(nl)}function Jo({severity:e,count:t=1,label:n,hidden:o}){const r=t>1;return s.jsx(A0,{"data-panel-status-dot":"","data-severity":e,hidden:o,role:"img","aria-label":n??(r?`${t} ${mn[e]}`:mn[e]),$mark:ue[e],$digits:r?String(t).length:1,children:r&&s.jsx(R0,{$fill:Xn[e],$ink:dr[e],children:s.jsx(T0,{"aria-hidden":"true",children:s.jsx("text",{x:"50%",y:"50%",dy:"0.365em",textAnchor:"middle",children:t})})})})}const Wa="8px",A0=w.span`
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
`,R0=w.span`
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
`,T0=w.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  fill: currentColor;
`,C0=()=>()=>{},Ua=()=>Cc;function ol(){const e=Os();return p.useSyncExternalStore(e?e.subscribe:C0,e?e.getBreakdown:Ua,e?e.getBreakdown:Ua)}const I0=()=>()=>{},Xa=()=>null;function L0(){const e=Os();return p.useSyncExternalStore(e?e.subscribe:I0,e?e.getSummary:Xa,e?e.getSummary:Xa)}const Pr=I`
  font-size: var(--font-size-value);
  font-weight: var(--font-weight-semibold);
  letter-spacing: calc(0.15em * var(--tracking-scale));
  text-transform: uppercase;
  color: var(--color-text-dim);
`,P0=12;function O0(e,t){if(!e||typeof document>"u")return 0;const n=e.cloneNode(!0);n.textContent=t,n.style.position="fixed",n.style.visibility="hidden",n.style.pointerEvents="none",n.style.left="-99999px",n.style.top="-99999px",n.style.width="max-content",n.style.maxWidth="none",document.body.appendChild(n);const o=n.getBoundingClientRect().width;return document.body.removeChild(n),o}function F0(e,t,n){if(t<=0||n.length===0||n[0]<=0)return 0;for(let o=0;o<n.length;o++){const r=o<e?t-P0:t;if(n[o]<=r)return o}return n.length-1}function N0(e,t,n){const[o,r]=p.useState(0),a=p.useRef(o);a.current=o;const i=[t,...n].join(`
`),l=p.useCallback(()=>{const c=e.current,d=i.split(`
`);if(!c||d.length<2){a.current!==0&&(a.current=0,r(0));return}const u=d.map(g=>O0(c,g)),f=F0(a.current,c.clientWidth,u);f!==a.current&&(a.current=f,r(f))},[e,i]);return p.useLayoutEffect(()=>{l()},[l]),p.useEffect(()=>{const c=e.current;if(!c||typeof ResizeObserver>"u")return;const d=new ResizeObserver(()=>l());return d.observe(c),()=>d.disconnect()},[e,l]),{index:o,compacted:o>0}}const D0=24;function z0(e,t,n,o,r=!0){if(t<=0||n<=0)return e;const a=o!==void 0&&o>0&&o!==n;return e&&!a&&r?!(t>n+D0):n>t}function To(e,t={},n,o){const r=e?.parentNode;if(!e||!r)return 0;const a=e.cloneNode(!0);n!==void 0&&(a.textContent=n),Object.assign(a.style,{position:"absolute",visibility:"hidden",pointerEvents:"none",top:"0",left:"0",width:"max-content",minWidth:"0",maxWidth:"none",...t}),a.setAttribute("aria-hidden","true"),o?.(a),r.insertBefore(a,e.nextSibling);const i=a.getBoundingClientRect().width;return r.removeChild(a),i}const B0={flexDirection:"row",flexWrap:"nowrap",padding:"0",border:"0"},rl='[data-panel-status-dot][data-severity="neutral"]';function H0(e){e.querySelector(rl)?.removeAttribute("hidden")}function ft(e){return Number.parseFloat(e)||0}function W0(e,t,n,o,r){const[a,i]=p.useState(!1),[l,c]=p.useState(!0),d=p.useRef(a);d.current=a;const u=p.useRef(void 0),f=p.useRef(void 0),g=p.useRef(!1),m=p.useRef(o);m.current=o;const v=p.useCallback(()=>{const b=e.current;if(!b)return;const E=getComputedStyle(b),$=b.getBoundingClientRect().width-ft(E.paddingLeft)-ft(E.paddingRight),S=To(t.current,{},m.current),M=To(n.current,B0),R=n.current?.closest("[data-panel-aside-expand]")?.parentElement,A=R?getComputedStyle(R):null,F=S===0||M===0?S+M:S+ft(E.columnGap)+ft(A?.paddingLeft??"")+ft(A?.paddingRight??"")+M,y=r?.current??null;if(y?.querySelector(rl)&&$>0){const L=To(y,{display:"inline-flex"},void 0,H0);L>0&&c(S===0||S+ft(E.columnGap)+ft(A?.paddingLeft??"")+ft(A?.paddingRight??"")+L<=$)}const D=d.current,X=$>0&&f.current!==void 0&&$<f.current;D&&X&&(g.current=!0);const N=z0(D,$,F,u.current,g.current);N!==D&&(g.current=N&&X),$>0&&(f.current=$),F>0&&(u.current=F),N!==d.current&&(d.current=N,i(N))},[e,t,n,r]),x=p.useRef({title:null,aside:null,observer:null});return p.useLayoutEffect(()=>{const b=t.current,E=n.current,$=x.current;if($.observer===null||$.title!==b||$.aside!==E){$.observer?.disconnect(),$.title=b,$.aside=E,$.observer=typeof MutationObserver>"u"?null:new MutationObserver(()=>v());for(const M of[b,E])M&&$.observer?.observe(M,{subtree:!0,childList:!0,characterData:!0,attributes:!0});const S=r?.current;S&&$.observer?.observe(S,{subtree:!0,childList:!0,characterData:!0}),v();return}$.observer.takeRecords().length>0&&v()}),p.useEffect(()=>{const b=x.current;return()=>{b.observer?.disconnect(),b.observer=null}},[]),p.useEffect(()=>{const b=e.current;if(!b||typeof ResizeObserver>"u")return;const E=new ResizeObserver(()=>v());return E.observe(b),n.current&&E.observe(n.current),()=>E.disconnect()},[e,n,v]),{collapsed:a,neutralDotFits:l}}const al=p.createContext("full"),U0=al.Provider;function Uy(){return p.useContext(al)}const go=p.createContext(null);function sl({children:e}){const[t,n]=p.useState(null),o=p.useMemo(()=>({scroller:t,registerScroller:n}),[t]);return s.jsx(go.Provider,{value:o,children:e})}function X0({children:e}){return s.jsx(sl,{children:e})}const il=`
  & > [${Ns}] {
    flex: 1 1 auto;
    min-height: var(--size-section-fill-floor);
  }
`,Jn=w.div`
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
  ${({$hoverTitle:e})=>e?kn:""}
  /* A hand-composed panel can put sections straight in here, so this box owns the leftover height. */
  ${il}
`,G0=w.h3`
  margin: 0;
  /* No top inset: PanelHeader__Row carries it, so the header pays for it once. */
  padding: var(--inset-panel-header);
  ${Pr}
  /* Flush, so the all-caps glyphs centre on the box the row aligns the aside against. */
  line-height: var(--line-height-flush);
  /* One line always: a wrapped title would push the aside down. */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,ll=p.forwardRef(function({compact:t,children:n,...o},r){const a=p.useRef(null),i=typeof n=="string"?n:"",l=t===void 0||i===""?Y0:typeof t=="string"?[t]:t,{index:c,compacted:d}=N0(a,i,l);return s.jsx(Se,{text:d?i:void 0,children:s.jsx(G0,{...o,ref:u=>{if(a.current=u,typeof r=="function"){r(u);return}r&&(r.current=u)},"aria-label":d?i:void 0,children:c===0?n:l[c-1]})})}),Y0=[],q0=w.div`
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
`,V0=w.div`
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
`,K0=w.span`
  display: flex;
  flex: 0 0 0;
  width: 0;
  overflow: hidden;
  visibility: hidden;
  & > *::before {
    content: "\\00a0";
  }
`,Z0=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  /* Never grows or wraps: an aside that stops fitting collapses to the dots. */
  justify-content: flex-end;
  flex-shrink: 0;
  /* Mirrors PanelTitle's inset so the badges line up with the title. */
  padding: var(--inset-panel-header);
`,Q0=w.details`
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
    ${Yt}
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
`,J0=120,cl=p.createContext([]);function dl(e){const t=e.map(n=>n.labels.length===0?`${n.count} ${mn[n.severity]}`:`${mn[n.severity]}: ${n.labels.join(", ")}`);return t.length===0?null:t.join(`
`)}function ul({title:e,compactTitle:t,aside:n,toolbar:o,...r}){const a=ol(),i=p.useRef(null),l=p.useRef(null),c=p.useRef(null),d=p.useRef(null),u=p.useRef(null),{collapsed:f,neutralDotFits:g}=W0(i,l,c,typeof e=="string"?e:void 0,u),[m,v]=p.useState(!1),[x,b]=p.useState(!1),E=p.useRef(null),$=p.useCallback(()=>{E.current!==null&&clearTimeout(E.current),E.current=null},[]);p.useEffect(()=>{f||(v(!1),b(!1))},[f]),p.useEffect(()=>$,[$]);const S=f&&(m||x);p.useEffect(()=>{if(!S)return;const y=X=>{X.key==="Escape"&&d.current?.contains(document.activeElement)&&(X.stopPropagation(),$(),b(!1),v(!1),u.current?.focus())},D=X=>{d.current?.contains(X.target)||($(),b(!1),v(!1))};return document.addEventListener("keydown",y,!0),document.addEventListener("pointerdown",D,!0),()=>{document.removeEventListener("keydown",y,!0),document.removeEventListener("pointerdown",D,!0)}},[S,$]);const M=p.useContext(cl),R=f&&[dl(a),...M].filter(Boolean).join(`
`)||null,{anchor:A,tip:F}=$n(S?null:R);return s.jsxs(q0,{ref:i,"data-panel-header":"",...r,children:[s.jsxs(V0,{children:[e!==void 0&&s.jsx(ll,{ref:l,compact:t,children:e}),s.jsx(K0,{"aria-hidden":"true",children:s.jsx(Vn,{children:null})})]}),n!==void 0&&s.jsx(Z0,{children:s.jsxs(Q0,{ref:d,"data-panel-aside-expand":"","data-hovering":f&&x?"":void 0,$collapsed:f,open:f?m:!0,onToggle:y=>{f&&(v(y.currentTarget.open),y.currentTarget.open||b(!1))},onPointerEnter:y=>{!f||y.pointerType==="touch"||($(),b(!0))},onPointerLeave:y=>{y.pointerType!=="touch"&&($(),E.current=setTimeout(()=>{E.current=null,b(!1)},J0))},children:[s.jsxs("summary",{ref:u,"data-tooltip":A["data-tooltip"],onPointerDown:A.onPointerDown,onPointerUp:A.onPointerUp,onFocus:A.onFocus,onBlur:A.onBlur,"aria-description":R??void 0,"aria-label":a.length===0&&M.length===0?"Panel status and controls":`${[...a.map(y=>`${y.count} ${mn[y.severity]}`),...M].join(", ")}. Panel status and controls`,children:[a.map(y=>s.jsx(Jo,{severity:y.severity,count:y.count},y.severity)),M.length>0?s.jsx(Jo,{severity:"neutral",count:M.length,label:M.join(", "),hidden:!g}):null,s.jsx("span",{"data-panel-aside-chevron":"","aria-hidden":"true"})]}),F,s.jsx(U0,{value:f?"collapsed":"full",children:s.jsx("div",{"data-panel-aside-full":"",ref:c,children:n})})]})}),o!==void 0&&s.jsx(hl,{children:o})]})}const hl=w.div`
  ${Rr("panel-toolbar")}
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
`,fl="44px",Ga="32px",pl=`scroll-padding-block: ${fl};`,em=w.div`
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
  ${pl}
  ${kn}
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
  ${({$loneFrame:e})=>e?`@container (width < ${tm}) {
           --panel-body-gutter: var(--inset-tiny);
           --panel-body-bottom: var(--inset-tiny);
         }`:""}
  /* The title row is out of flow entirely (see PanelHoverTop), so the body
     takes the same thin inset a lone framed drawing gets under a narrow
     container, unconditionally: a hoverTitle panel is always that narrow. */
  ${({$hoverTitle:e})=>e?`--panel-body-gutter: var(--inset-tiny);
         --panel-body-bottom: var(--inset-tiny);`:""}
  ${il}
  /* A lone drawing is the whole body, so nothing squeezes it and it keeps giving room back. */
  ${({$loneFrame:e})=>e?`& > [${Ns}] {
           min-height: 0;
         }`:""}
`,tm="25rem";function gl({children:e,fitToSize:t,loneFrame:n,hoverTitle:o,...r}){const i=p.useContext(go)?.registerScroller,[l,c]=p.useState(null),d=p.useCallback(f=>{i?.(f),c(f)},[i]),u=Yi(l);return s.jsx(em,{ref:d,tabIndex:u,"data-panel-body":"",$fitToSize:t,$loneFrame:n,"data-panel-lone-frame":n?"":void 0,$hoverTitle:o,...r,children:e})}const nm="13rem",om=w.div`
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
  & > [${Ic}] {
    grid-column: 1 / -1;
  }
  /* A grid opened only to carry the augment slot, with nothing bound, takes no gap above it: a filling section reaches the body's bottom inset. */
  &:empty {
    display: none;
  }
`;function rm({children:e,hoverTitle:t}){const n=p.useRef(null),o=p.useRef(null),r=im(n,o);return s.jsx(am,{ref:n,$fits:r,"data-panel-fit-body":"",children:s.jsx(sm,{ref:o,$fits:r,$hoverTitle:t,"data-panel-fit-shifted":r&&t?"":void 0,children:e})})}const am=w.div`
  flex: 1;
  min-height: 0;
  /* Takes back the body's gap above and its bottom inset, so the box is all the room a tiny tile has and centring is measured against it. Reads the body's own custom property rather than the raw token, so a stepped-down bottom inset (loneFrame, hoverTitle) is taken back by exactly as much. */
  margin-top: calc(-1 * var(--gap-related));
  margin-bottom: calc(-1 * var(--panel-body-bottom));
  display: flex;
  flex-direction: column;
  /* Never clips: the body owns the real boundary. */
  ${({$fits:e})=>e?"justify-content: center;":"justify-content: flex-start;"}
`,sm=w.div`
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
`;function im(e,t){const[n,o]=p.useState(!0);return p.useLayoutEffect(()=>{const r=e.current,a=t.current;if(!r||!a)return;const i=()=>{o(cm(lm(a),r.clientHeight))};if(i(),typeof ResizeObserver>"u")return;const l=new ResizeObserver(i),c=()=>{l.observe(r),l.observe(a);for(const u of Array.from(a.children))l.observe(u)};c();const d=new MutationObserver(()=>{c(),i()});return d.observe(a,{childList:!0}),()=>{l.disconnect(),d.disconnect()}},[e,t]),n}function lm(e){const t=Array.from(e.children,n=>n.getBoundingClientRect());return t.length===0?e.scrollHeight:Math.max(...t.map(n=>n.bottom))-Math.min(...t.map(n=>n.top))}function cm(e,t){return e<=t}const dm=w.div`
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
`,um=w.div`
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding-inline: var(--bleed-inline);
  ${pl}
  ${kn}
  /* The glow indicators show scroll state, so the native bar is hidden. */
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar {
    width: 0;
    height: 0;
    display: none;
  }
`,eo=w.div`
  position: absolute;
  /* Flush with the scroller's edges: the body's inset is inside the scroller, so nothing pads this. */
  left: 0;
  right: 0;
  ${({$position:e})=>e==="top"?"top: 0;":"bottom: 0;"}
  /* The box both layers fade within; each sets its own reach in its gradient stops. */
  height: ${fl};
  /* The audit reads the mask depth from the gradient stops, not from this height. */
  ${$p("panel-scroll-glow")}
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
      black ${Ga},
      black calc(100% - ${Ga}),
      transparent
    );
  }
  /* Widget-internal stacking, off the app-global z ladder so it never lifts over dashboard chrome. */
  z-index: 1;

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`,Or=p.forwardRef(function({children:t,framed:n,maxHeight:o,...r},a){const i=p.useRef(null),[l,c]=p.useState(null),d=p.useCallback(g=>{i.current=g,c(g)},[]);p.useImperativeHandle(a,()=>i.current);const u=po(l,Nr,Dr,Fr),f=Yi(l);return s.jsxs(dm,{...r,$framed:n,$maxHeight:o,children:[s.jsx(um,{ref:d,tabIndex:f,"data-scroll-area-inner":"",children:t}),s.jsx(eo,{$position:"top",$visible:u.top}),s.jsx(eo,{$position:"bottom",$visible:u.bottom})]})});function hm(e){const t=Number.parseFloat(e);if(Number.isFinite(t)){if(e.endsWith("px"))return t;if(e.endsWith("rem")){const n=typeof document>"u"?16:Number.parseFloat(getComputedStyle(document.documentElement).fontSize||"16");return t*(Number.isFinite(n)?n:16)}}}const Ya="14rem",fm=5,pm="45%",gm=`min(${Oc(1,fm).pxH}px, ${pm})`;function qa(e,t){return e==="start"?`minmax(0, ${t}) minmax(0, 1fr)`:`minmax(0, 1fr) minmax(0, ${t})`}const mm=w.div`
  flex: 1;
  min-height: 0;
  min-width: 0;
  display: grid;
  gap: 0;
  /* Every track is minmax(0, ...), or a sidebar with its own ScrollArea floors at its content and is clipped instead of scrolling. */
  ${({$axis:e,$side:t,$size:n})=>e==="inline"?`grid-template-columns: ${qa(t,n)};
         grid-template-rows: minmax(0, 1fr);`:`grid-template-columns: minmax(0, 1fr);
         grid-template-rows: ${qa(t,n)};`}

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
`;function vm({side:e="end",size:t,placement:n="auto",railBand:o,children:r,...a}){const{ref:i,size:l}=lo({w:1,h:1}),c=hm(t??Ya),d=l.w<=1||c===void 0||l.w>=c*2,u=n==="below"?"block":(n==="beside"||l.w>=l.h)&&d?"inline":"block",f=t??(u==="inline"?Ya:gm);return s.jsx(mm,{ref:i,"data-panel-split":u,$axis:u,$side:e,$size:f,$railBand:o,...a,children:r})}const xm=w(Or)`
  /* Longhands, because jsdom drops a shorthand made of var() calls. */
  & > [data-scroll-area-inner] {
    padding-top: var(--inset-panel-top);
    padding-right: var(--gutter-panel);
    padding-bottom: var(--inset-panel-bottom);
    padding-left: var(--gutter-panel);
  }
`,bm=w.div`
  display: flex;
  flex-direction: column;
  /* Grid items floor at min-content, which would let the ScrollArea grow the track instead of scrolling. */
  min-width: 0;
  min-height: 0;
`;function ml({children:e,...t}){return s.jsx(bm,{"data-panel-sidebar":"",...t,children:s.jsx(xm,{children:e})})}const Fr={top:!1,bottom:!1};function Nr(e){return{top:e.scrollTop>1,bottom:e.scrollTop+e.clientHeight<e.scrollHeight-1}}function Dr(e,t){return e.top===t.top&&e.bottom===t.bottom}const ym=w.div`
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
`;function vl({children:e,railBandAbove:t,...n}){const o=p.useContext(go),r=o?.scroller??null;p.useEffect(()=>{},[o]);const a=po(r,Nr,Dr,Fr);return s.jsxs(ym,{...n,children:[e,s.jsx(eo,{$position:"top",$visible:a.top&&!t}),s.jsx(eo,{$position:"bottom",$visible:a.bottom})]})}function wm(e,t){if(e===void 0||e.length===0)return t??[];if(t===null||t.length===0)return e;const n=new Set(e.map(o=>o.id));return[...e,...t.filter(o=>!n.has(o.id))]}const Xy=["sections","actions"],Tn=Object.freeze({});function km({summary:e}){const t=p.useRef(e.severity),[n,o]=p.useState(0);p.useEffect(()=>{t.current!==e.severity&&(t.current=e.severity,o(a=>a+1))},[e.severity]);const r=dl(ol());return s.jsx($m,{$pulse:n,children:s.jsx(Se,{text:r,focusable:!0,children:s.jsx(Vn,{tone:e.severity,size:"sm",children:e.label})})})}const $m=w.span`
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
`,xl=w.div`
  flex-shrink: 0;
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  padding: var(--inset-panel-footer);
  background: var(--color-surface-panel);
`,_m=w.div`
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
`;function jm({children:e}){const t=p.useContext(go),n=po(t?.scroller??null,Nr,Dr,Fr);return s.jsx(_m,{"data-panel-sticky-top":"","data-panel-glow-top":n.top?"":void 0,children:e})}function Sm({render:e}){const{ref:t,size:n}=lo({w:0,h:0});return s.jsx(Mm,{ref:t,"data-panel-trend":"",children:n.w>0&&n.h>0&&e(n)})}const Mm=w.div`
  flex: 0 0 var(--size-panel-trend);
  height: var(--size-panel-trend);
  min-width: 0;
  overflow: hidden;
`,Em=w.div`
  flex: 1 1 100%;
  min-width: 0;
`,Am=w(ul)`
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
`,Rm=w.div`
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
`,Tm=w(it)`
  margin: 0;
  ${Pr}
  font-size: var(--font-size-caption);
  line-height: var(--line-height-flush);
  max-width: 100%;
  text-overflow: ellipsis;
  ${Jn}:hover &,
  ${Jn}:focus & {
    position: static;
    width: auto;
    height: auto;
    clip: auto;
    background: var(--color-surface-raised);
    border: var(--border-width-hairline) solid var(--color-border-strong);
    border-radius: var(--radius-pill);
    padding: var(--inset-chip);
  }
`;function to(e){return e.held===void 0?e.label:`${e.label}: ${Gt(e.held)}`}function Cm(e){let t=null;for(const n of e){const o=Kn(n),{tone:r}=o;r===void 0||r==="neutral"||(t===null||ha(r)>ha(t.severity))&&(t={severity:r,label:to(o)})}return t}function Va({badges:e}){return s.jsx(s.Fragment,{children:e.map(t=>s.jsx(Im,{entry:t},t.id))})}function Im({entry:e}){const t=Kn(e),{tone:n}=t;return lr(n===void 0||n==="neutral"?null:{id:e.id,severity:n,label:to(t)}),null}function Lm({summary:e,announcement:t}){return s.jsxs(s.Fragment,{children:[s.jsx(Se,{text:e.label,focusable:!0,children:s.jsx(Pm,{children:s.jsx(Jo,{severity:e.severity})})}),s.jsx(yt,{visuallyHidden:!0,assertive:!0,children:t})]})}const Pm=w.span`
  display: inline-flex;
  align-items: center;
  padding: var(--inset-chip);
`,Om=w.div`
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: var(--gap-panel-aside);
  pointer-events: auto;
`;function Fm(e){return e.hoverTitle?s.jsx(Nm,{...e}):s.jsx(bl,{...e,hoverTitleId:void 0})}function Nm(e){const t=p.useId();return s.jsx(bl,{...e,hoverTitleId:t})}function bl({panelTitle:e,compactTitle:t,panelAside:n,panelBadges:o,panelStatus:r,panelToolbar:a,panelFilter:i,panelFooter:l,panelTrend:c,inactive:d,fitToSize:u,hoverTitle:f,hoverTitleId:g,panelSidebar:m,sidebarSide:v,sidebarSize:x,sidebarPlacement:b,sections:E,sectionMinWidth:$=nm,children:S,...M}){const R=E0(),A=da("actions"),F=da("sections"),y=wm(o,R),D=y.map(Kn).filter(U=>U.tone===void 0||U.tone==="neutral").map(U=>to(U)).join("\0"),X=p.useMemo(()=>D===""?[]:D.split("\0"),[D]),N=y.length===0?null:y.map(U=>{const oe=Kn(U),{label:me,tone:Ne,title:et}=oe;return s.jsx(Se,{text:et,focusable:!0,children:s.jsx(Vn,{tone:Ne,held:oe.held,report:Ne===void 0||Ne==="neutral"?void 0:{id:U.id,label:to(oe)},children:me})},U.id)}),L=i===void 0?a:s.jsxs(s.Fragment,{children:[a,s.jsx(Em,{children:Vi(i)})]}),C=r??null,Y=C!==null&&C!=="none"&&C!=="live"?C:null;lr(Y?{id:"stream",severity:_o(Y),label:ua(Y)??""}:null);const ee=L0(),pe=ee!==null&&y.some(U=>U.id===ee.id),K=Y===null?null:ua(Y),xe=pe?null:ee!==null?s.jsx(km,{summary:ee}):Y===null||K===null?null:s.jsx(Se,{text:`Telemetry stream: ${K}`,focusable:!0,children:s.jsx(Vn,{tone:_o(Y),size:"sm",children:K})}),ae=ee?.label??K,ye=ae===null||ae===""?"":typeof e=="string"?`${e}: ${ae}`:`Status: ${ae}`,q=n===void 0&&xe===null&&N===null&&!A?void 0:s.jsxs(s.Fragment,{children:[n,A&&s.jsx(Rn,{segment:"actions",props:Tn}),N,xe]}),ce=ee??Cm(y)??(Y===null||K===null?null:{severity:_o(Y),label:K}),we=ce?.severity!=="nogo"?void 0:typeof e=="string"?`${e}: ${ce.label}`:`Status: ${ce.label}`,j=n===void 0&&ce===null&&!A?y.length===0?void 0:s.jsx(Va,{badges:y}):s.jsxs(s.Fragment,{children:[n,A&&s.jsx(Rn,{segment:"actions",props:Tn}),s.jsx(Va,{badges:y}),ce!==null&&s.jsx(Lm,{summary:ce,announcement:we})]}),P=d!==void 0,V=P?[]:p.Children.toArray(E),ge=V.length>0,ke=S===void 0&&!F&&!u&&V.length===1&&Dm(V[0]),se=[];for(const U of V){const oe=!u&&p.isValidElement(U)&&U.props.fill===!0,me=se.at(-1);!oe&&me!==void 0&&!me.fill?me.nodes.push(U):se.push({fill:oe,nodes:[U]})}ge&&!se.some(U=>!U.fill)&&se.push({fill:!1,nodes:[]});const qe=se.reduce((U,oe,me)=>oe.fill?U:me,-1),Be=U=>Math.max(1,U.filter(oe=>!(p.isValidElement(oe)&&oe.props.full===!0)).length),$e=[];for(const U of se){const oe=$e.length;if(U.fill){$e.push(U.nodes[0]);continue}$e.push(s.jsxs(om,{$min:$,$columns:Be(U.nodes),children:[U.nodes,oe===qe&&s.jsx(Rn,{segment:"sections",props:Tn})]},`sections-${oe}`))}const We=P?s.jsx(Lc,{reason:d}):ge?s.jsxs(s.Fragment,{children:[S,$e]}):S,He=s.jsxs(gl,{fitToSize:u,loneFrame:ke,hoverTitle:f,children:[s.jsxs(jm,{children:[s.jsx(tl,{tiny:f}),!f&&s.jsx(cl.Provider,{value:X,children:s.jsx(Am,{title:e,compactTitle:t,aside:q,toolbar:L})})]}),u?s.jsx(rm,{hoverTitle:f,children:We}):We,!ge&&!P&&s.jsx(Rn,{segment:"sections",props:Tn})]});return s.jsx(X0,{children:s.jsxs(Jn,{$railTravels:!0,$hoverTitle:f,...f?{tabIndex:0,role:"group","aria-labelledby":g,"data-tiny-panel":""}:{},...M,children:[s.jsx(vl,{railBandAbove:!0,children:m===void 0||P?He:s.jsxs(vm,{side:v,size:x,placement:b,railBand:!0,children:[He,s.jsx(ml,{children:m})]})}),!P&&c!==void 0&&s.jsx(Sm,{render:c}),!P&&l!==void 0&&s.jsx(xl,{children:l}),f&&s.jsxs(Rm,{"data-panel-hover-title":"",children:[s.jsx(Tm,{as:"h3",id:g,children:e}),j!==void 0&&s.jsx(Om,{children:j})]}),s.jsx(yt,{visuallyHidden:!0,children:f&&we!==void 0?"":ye})]})})}function Dm(e){if(!p.isValidElement(e)||e.type!==Fs||e.props.fill!==!0)return!1;let t=e.props.children;for(;;){const n=p.Children.toArray(t).filter(r=>!(p.isValidElement(r)&&r.type===o0));if(n.length!==1)return!1;const[o]=n;if(!p.isValidElement(o))return!1;if(o.type===Ug)return!0;if(o.type!==p.Fragment&&typeof o.type!="string")return!1;t=o.props.children}}const Gy=Object.assign(Fm,{Context:sl,Delay:tl,Container:Jn,Header:ul,Toolbar:hl,Footer:xl,Title:ll,Glow:vl,Body:gl,Section:Fs,Sidebar:ml}),zm={center:"center",start:"start",baseline:"baseline",stretch:"stretch"};function Yy({cols:e,minColWidth:t,fit:n=!1,gap:o="related-dense",rowGap:r,align:a="center",squares:i=!1,squareHeadingPx:l=0,squareHeadingMinPx:c,minRowHeight:d,children:u,...f}){const{justify:g="stretch",...m}=f;if(i){const v=p.Children.toArray(u).length,x=t??"120px",b=s.jsx(Um,{$count:v,$min:x,$headingPx:l,$gap:Bt[o],$rowMin:d,children:s.jsx(Xm,{$count:v,$min:x,$headingPx:l,$gap:Bt[o],$rowMin:d,$headingMin:c,"data-grid-squares":"",children:u})});return s.jsx(Hm,{$rowMin:d,...m,children:d===void 0?b:s.jsx(Wm,{children:b})})}return s.jsx(Bm,{$cols:e,$minColWidth:t,$fit:n,$gap:o,$rowGap:r,$align:a,$justify:g,...m,children:u})}const Bm=w.div`
  display: grid;
  align-items: ${({$align:e})=>zm[e]};
  justify-items: ${({$justify:e})=>e};
  gap: ${({$gap:e,$rowGap:t})=>t?`${Bt[t]} ${Bt[e]}`:Bt[e]};
  grid-template-columns: ${({$cols:e,$minColWidth:t,$fit:n})=>e||(t?`repeat(${n?"auto-fit":"auto-fill"}, minmax(min(${t}, 100%), 1fr))`:"1fr")};
`,Hm=w.div`
  container: grid-squares-width / inline-size;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  ${({$rowMin:e})=>e&&`
  flex-basis: 0;
  min-height: ${e};
`}
`,Wm=w(Or)`
  & > [data-scroll-area-inner] {
    display: flex;
    flex-direction: column;
  }
`,Um=w.div`
  container: grid-squares / size;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  ${({$count:e,$min:t,$headingPx:n,$gap:o,$rowMin:r})=>s0(e,t,n,o,r)}
`,Xm=w.div`
  --cols: 1;
  --rows: ${({$count:e})=>e};
  display: grid;
  flex: 1 1 0;
  min-height: 0;
  grid-template-columns: repeat(var(--cols), minmax(0, 1fr));
  grid-template-rows: repeat(var(--rows), minmax(0, 1fr));
  gap: ${({$gap:e})=>e};
  ${({$count:e,$min:t,$headingPx:n,$rowMin:o})=>i0(e,t,n,o)}
  & > * {
    container-type: size;
    min-width: 0;
    min-height: 0;
  }
  ${({$headingPx:e,$headingMin:t})=>l0(e,t)}
`,Gm={telemetry:{bg:"var(--color-go-status)",fg:"var(--color-accent-fg)",border:"var(--color-go-status)"},control:{bg:"var(--color-tag-dark-brown-bg)",fg:"var(--color-tag-yellow-fg)",border:"var(--color-tag-dark-brown-border)"},system:{bg:"var(--color-tag-blue-bg)",fg:"var(--color-tag-blue-fg)",border:"var(--color-tag-blue-border)"},kos:{bg:"var(--color-tag-purple-bg)",fg:"var(--color-tag-purple-fg)",border:"var(--color-tag-blue-border)"}},Ym={bg:"var(--color-surface-panel)",fg:"var(--color-text-dim)",border:"var(--color-border-subtle)"};function qm(e){return Gm[e]??Ym}function qy({label:e,symbol:t,name:n=!1,...o}){const r=qm(e);return s.jsxs(Vm,{$bg:r.bg,$fg:r.fg,$border:r.border,$symbol:t!==void 0,$name:n,...o,children:[t!==void 0&&s.jsx(Km,{$name:n,"aria-hidden":"true",children:s.jsx(Zm,{children:t})}),t!==void 0?s.jsx(Qm,{$name:n,children:e}):e]})}const Vm=w.span`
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
`,Km=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  ${({$name:e})=>e?I`padding: 0 var(--gap-glyph);`:I`padding: var(--inset-chip);`}
  background: currentColor;
`,Zm=w.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3em;
  font-weight: 800;
  line-height: var(--line-height-flush);
  color: var(--color-surface-panel);
`,Qm=w.span`
  ${({$name:e})=>e?I`padding: 0 var(--gap-glyph) 0 var(--gap-glyph-tray);`:I`padding: var(--inset-chip);`}
`,yl=p.createContext(void 0);function Vy({marks:e,children:t}){return s.jsx(yl.Provider,{value:e,children:t})}function Jm(){return p.useContext(yl)}const wl=.89,zr=.45;function kl({kind:e,x:t,y:n,scale:o=1,ghost:r=!1}){const a=fe[e],i=a.canvasRadius*o,l={fill:a.color,opacity:r?zr:void 0,"data-reckoning-mark":e,"aria-hidden":!0};if(e==="held"){const d=i*wl;return s.jsx("rect",{x:t-d,y:n-d,width:2*d,height:2*d,...l})}const c=`${t},${n-i} ${t+i},${n+i*.8} ${t-i},${n+i*.8}`;return s.jsx("polygon",{points:c,...l})}function $l(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Ka(e,t,n,o,r,{ghost:a=!1,scale:i=1}={}){const l=fe[n],c=l.canvasRadius*i;if(t.save(),t.globalAlpha=a?zr:1,t.fillStyle=$l(e,l.cssVar,l.fallback),t.beginPath(),n==="held"){const d=c*wl;t.rect(o-d,r-d,2*d,2*d)}else t.moveTo(o,r-c),t.lineTo(o+c,r+c*.8),t.lineTo(o-c,r+c*.8),t.closePath();t.fill(),t.restore()}function Ky(e,t,{held:n,modelled:o},r={}){n!==void 0&&o!==void 0&&(t.save(),t.globalAlpha=zr,t.strokeStyle=$l(e,fe.modelled.cssVar,fe.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(o.x,o.y),t.stroke(),t.restore()),n!==void 0&&Ka(e,t,"held",n.x,n.y,{...r,ghost:o!==void 0}),o!==void 0&&Ka(e,t,"modelled",o.x,o.y,r)}const no=14,Ye=4,Ge=6,ev=6,Za=12,Oe=6,pn=8,Cn=4.5,er=4,tv=12,nv=190,ov=80;function dn(e,t){return t<1?"":e.length<=t?e:`${e.slice(0,Math.max(1,t-1))}…`}function rv(e,t,n,o){const r=o??e,a=r.x1-r.x0,i=e.y1-e.y0,l=a>=nv&&i>=ov,c=l||o!==void 0,d=l||o?n:n.filter(A=>!A.detail),u=a-Oe*2-Ye*2-pn-er,f=o!==void 0,g=Math.floor(u/Ge),m=A=>dn(A.value??Un,g-(A.currency?A.currency.length+2:0)),v=A=>{const F=A.value??Un;if(f)return dn(A.label,g);if(l)return`${A.label} ${F}`;const y=Math.floor((u-F.length*Ge)/Ge)-1-(A.modelled?2:0),D=dn(A.label,Math.min(y,tv));if(D!=="")return`${D} ${F}`;const X=Math.floor(u/Ge)-(A.modelled?2:0);return dn(F,X)},x=A=>(l||f)&&A.currency?A.currency:"",b=A=>x(A)?ev+x(A).length*Ge+(A.modelled?Za:0):A.modelled?Za:0,E=l?0:pn+er,$=Math.floor((a-Oe*2-Ye*2)/Ge),S=Math.max(...d.map(A=>f?E+Math.max(v(A).length*Ge,m(A).length*Ge+b(A)):E+v(A).length*Ge+b(A)),c?Math.min(t.length,$)*Ge:0),M=c?1:0,R=(d.length*(f?2:1)+M)*no+Ye*2;return{full:l,named:c,headingChars:$,stacked:f,rows:d,text:v,valueText:m,currencyText:x,cardW:f?a:Math.min(S+Ye*2,a-Oe*2),cardH:R,headRows:M,fits:R<=i-Oe*2}}function av(e,t,n,o,r){const a=(i,l)=>i>=t&&i<=t+o&&l>=n&&l<=n+r;for(let i=1;i<e.cx.length;i++){const[l,c,d,u]=[e.cx[i-1],e.cy[i-1],e.cx[i],e.cy[i]];if(![l,c,d,u].every(Number.isFinite))continue;const f=Math.max(1,Math.ceil(Math.hypot(d-l,u-c)/no));for(let g=0;g<=f;g++)if(a(l+(d-l)*g/f,c+(u-c)*g/f))return!0}return!1}function Br({x:e,plot:t,heading:n,rows:o,column:r,avoid:a=[],traces:i=[]}){const l=rv(t,n,o,r),{rows:c,cardW:d,cardH:u,fits:f}=l,g=t.y0+Oe,m=c.flatMap(y=>y.y===void 0||y.y===null?[]:[y.y]),v=(y,D)=>m.every(X=>e+Cn<y||e-Cn>y+d||X+Cn<D||X-Cn>D+u),x=t.x1-e-Oe,b=x>=d||x>=e-t.x0,E=y=>Math.max(t.x0+Oe,Math.min(t.x1-Oe-d,y)),$=b?[e+Oe,e-Oe-d]:[e-Oe-d,e+Oe],S=[g,t.y1-Oe-u].flatMap(y=>$.map(D=>({cardX:E(D),cardY:y}))),M=(y,D)=>i.every(X=>!av(X,y,D,d,u)),R=(y,D)=>a.every(X=>y+d<X.x0||y>X.x1||D+u<X.y0||D>X.y1),A=S.find(y=>v(y.cardX,y.cardY)&&M(y.cardX,y.cardY)&&R(y.cardX,y.cardY))??S.find(y=>v(y.cardX,y.cardY)&&R(y.cardX,y.cardY))??S.find(y=>v(y.cardX,y.cardY)&&M(y.cardX,y.cardY))??S.find(y=>v(y.cardX,y.cardY)),F=f?r?{cardX:r.x0,cardY:r.y0+Oe}:A:void 0;return{layout:l,place:F}}function Zy(e){return Br(e).place!==void 0}function sv(e){const{layout:t,place:n}=Br(e);if(n!==void 0)return{x0:n.cardX,y0:n.cardY,x1:n.cardX+t.cardW,y1:n.cardY+t.cardH}}function iv({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:i}){const{layout:l,place:c}=Br({x:e,plot:t,heading:n,rows:o,column:r,avoid:a,traces:i}),{full:d,named:u,headingChars:f,stacked:g,rows:m,text:v,valueText:x,currencyText:b,cardW:E,cardH:$,headRows:S}=l,M=c!==void 0,R=c?.cardX??0,A=c?.cardY??0,F=y=>y+Ye+(d?0:pn+er);return s.jsxs("g",{pointerEvents:"none","data-plot-crosshair":"",children:[s.jsx("line",{x1:e,y1:t.y0,x2:e,y2:t.y1,stroke:"var(--color-text-primary)",strokeWidth:1,opacity:.7}),m.map(y=>y.y===void 0||y.y===null?null:s.jsx("circle",{cx:e,cy:y.y,r:3.5,fill:y.color,stroke:"var(--color-text-primary)",strokeWidth:1},y.id)),M&&s.jsxs("g",{"data-plot-crosshair-card":"",children:[s.jsx("rect",{x:R,y:A,width:E,height:$,rx:3,fill:"var(--color-surface-panel)",stroke:"var(--color-border-strong)"}),u&&s.jsx("text",{x:R+Ye,y:A+Ye+10,fill:"var(--color-text-muted)",fontSize:10,children:dn(n,f)}),m.map((y,D)=>{const X=g?2:1,N=A+Ye+(D*X+S)*no+10,L=N+(g?no:0);return s.jsxs("g",{"data-plot-crosshair-row":y.id,children:[!d&&s.jsx("rect",{x:R+Ye,y:N-8,width:pn,height:pn,fill:y.color,"data-plot-crosshair-swatch":""}),s.jsx("text",{x:F(R),y:N,fill:y.value===null||g?"var(--color-text-faint)":y.color,fontSize:10,style:{whiteSpace:"pre"},children:v(y)}),g&&s.jsx("text",{x:F(R),y:L,fill:y.value===null?"var(--color-text-faint)":y.color,fontSize:10,style:{whiteSpace:"pre"},children:x(y)}),y.modelled&&s.jsx(kl,{kind:"modelled",x:R+E-Ye-b(y).length*Ge-(b(y)?8:4),y:L-3}),b(y)&&s.jsx("text",{x:R+E-Ye,y:L,textAnchor:"end",fill:"var(--color-text-faint)",fontSize:10,children:b(y)})]},y.id)})]})]})}const Qa=720,lv=110,cv=200,Ja=56,dv=20,uv=112,hv=260,fv=.4,pv=300;function gv({width:e,height:t,contentWidth:n,legendHeight:o=0,cardHeight:r=0}){const a=Math.max(uv,Math.ceil(n));if((t>e||e<Qa)&&t>=cv)return{placement:"below"};if(e<Qa||t<lv||a>Math.min(hv,e*fv)||e-a<pv)return{placement:"overlay"};const l=t>=Ja+o+r;return!l&&t<Ja+dv+r?{placement:"overlay"}:{placement:"beside",columnWidth:a,legendBelow:!l}}const mv={combination:"computed from several readings of the same moment","kepler-propagation":"propagated forward on two-body motion","linear-dead-reckoning":"carried forward at the last observed velocity","live-run":"flown forward from the latest readings with the controls as they are","powered-integration":"integrated forward through the burn","rate-integration":"integrated forward at the last observed rate"};function vv(e){return mv[e]}const es=4;function xv({clusters:e,plotY0:t,plotY1:n}){return s.jsx(s.Fragment,{children:e.map(o=>{const r=Math.min(o.from,o.lines[0]-es),a=Math.max(o.to,o.lines[o.lines.length-1]+es);return s.jsx(Se,{text:o.name,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":o.name,"data-chart-mark":"",children:[s.jsx("title",{}),s.jsx("rect",{x:r,y:t,width:a-r,height:n-t,fill:"transparent"}),o.lines.map((i,l)=>s.jsx("line",{x1:i,y1:t,x2:i,y2:n,stroke:"var(--color-text-muted)",strokeWidth:1},l)),s.jsx("text",{x:o.from,y:n-4,fill:"var(--color-text-primary)",stroke:"var(--color-surface-panel)",strokeWidth:3,paintOrder:"stroke",fontSize:10,children:o.label})]})},o.id)})})}const Ot=4,In=3,tr=6;function bv(e,t){return e.x0<t.x1&&e.x1>t.x0&&e.y0<t.y1&&e.y1>t.y0}function yv(e,t){const n=(o,r)=>o>=t.x0&&o<=t.x1&&r>=t.y0&&r<=t.y1;if(e.cx.length===1)return Number.isFinite(e.cx[0])&&n(e.cx[0],e.cy[0]);for(let o=1;o<e.cx.length;o++){const[r,a,i,l]=[e.cx[o-1],e.cy[o-1],e.cx[o],e.cy[o]];if(![r,a,i,l].every(Number.isFinite))continue;const c=Math.max(1,Math.ceil(Math.hypot(i-r,l-a)/tr));for(let d=0;d<=c;d++)if(n(r+(i-r)*d/c,a+(l-a)*d/c))return!0}return!1}function wv({plot:e,card:t,traces:n,obstacles:o}){if(t.width<=0||t.height<=0||t.width>e.x1-e.x0-Ot*2||t.height>e.y1-e.y0-Ot*2)return;const r=e.x0+Ot,a=e.x1-Ot-t.width,i=e.y0+Ot,l=e.y1-Ot-t.height;return[{x:a,y:i},{x:r,y:l},{x:a,y:l},{x:r,y:i}].find(d=>{const u={x0:d.x-In,y0:d.y-In,x1:d.x+t.width+In,y1:d.y+t.height+In};return!n.some(f=>yv(f,u))&&!o.some(f=>bv(u,f))})}function kv(e){const t=[],n=[];let o=!0;for(let r=e.y0;r<=e.y1+tr;r+=tr){const a=Math.min(r,e.y1);t.push(o?e.x0:e.x1,o?e.x1:e.x0),n.push(a,a),o=!o}return{cx:t,cy:n}}const $v=6,nr=3;function ts(e,t){const n=e.map(c=>c.mark.label).join(", "),o=n.length*$v,r=e[0].px,a=e[e.length-1].px,i=r+nr,l=i+o<=t?i:a-nr-o;return{id:e.map(c=>c.mark.id).join(" "),lines:e.map(c=>c.px),label:n,name:e.map(c=>c.mark.name).join("; "),from:l,to:l+o}}function _v(e,t,n,o){const r=Math.min(...n),a=Math.max(...n),i=e.filter(c=>c.x>=r&&c.x<=a).map(c=>({mark:c,px:t(c.x)})).sort((c,d)=>c.px-d.px),l=[];for(const c of i){let d=[c],u=ts(d,o),f=l[l.length-1];for(;f&&u.from<f.cluster.to+nr;)l.pop(),d=[...f.run,...d],u=ts(d,o),f=l[l.length-1];l.push({run:d,cluster:u})}return l.map(c=>c.cluster)}function jv(e,t){return e?.includes(t)??!1}function ns(e,t){const{reckoned:n,spans:o}=e.data;return n?.some(r=>t>=r.from&&t<=r.to)?"modelled":o?.some(r=>t>=r.from&&t<=r.to&&r.status==="recorded")?"recorded":"measured"}function Sv(e){const{x:t,y:n,y2:o}=e.data;let r=!0;for(let i=0;i<t.length;i++)if(!Number.isFinite(t[i])||i>0&&t[i]<t[i-1]){r=!1;break}if(r)return e;const a=t.map((i,l)=>l).filter(i=>Number.isFinite(t[i])).sort((i,l)=>t[i]-t[l]||i-l);return{...e,data:{x:a.map(i=>t[i]),y:a.map(i=>n[i]),...o?{y2:a.map(i=>o[i])}:{}}}}function Mv(e,t,n){const o=e.data.x,r=e.data.y,a=Math.min(o.length,r.length);if(a===0||t<o[0]||t>o[a-1])return null;let i=0,l=a-1;for(;i<l;){const v=i+l>>1;o[v]<t?i=v+1:l=v}const c=i,d=Math.max(0,c-1);if(o[c]!==t&&c>0&&jv(e.data.breaks,c))return null;const u=t-o[d]<=o[c]-t?d:c;if(n!==void 0&&Math.abs(o[u]-t)>n)return null;const f=o[c]-o[d];if(e.readBetween&&f>0&&o[c]!==t){const v=r[d]+(r[c]-r[d])*(t-o[d])/f;return Number.isFinite(v)?{index:u,x:t,y:v,currency:ns(e,u)}:null}const g=r[u];if(!Number.isFinite(g))return null;const m=e.data.y2?.[u];return{index:u,x:o[u],y:g,...m!==void 0&&Number.isFinite(m)?{y2:m}:{},currency:ns(e,u)}}function Ev(e){const t=new Set;for(const n of e)if(!((n.type??"line")==="band"&&!n.data.y2))for(const o of n.data.x)Number.isFinite(o)&&t.add(o);return[...t].sort((n,o)=>n-o)}function os(e,t,n){if(e.length===0)return null;if(t===null)return e[e.length-1];let o=0,r=e.length-1;for(;o<r;){const i=o+r>>1;e[i]<t?o=i+1:r=i}let a=o+n;return e[o]!==t&&n>0&&(a-=1),e[Math.max(0,Math.min(e.length-1,a))]}function Av({x:e,y:t,size:n,color:o,text:r}){const a=n/2,i=`M 0 ${-a} L ${a} ${a*.8} L ${-a} ${a*.8} Z`,l=`M -0.9 ${-a*.42} H 0.9 V ${a*.2} H -0.9 Z`,c=`M -0.9 ${a*.4} H 0.9 V ${a*.64} H -0.9 Z`;return s.jsx(Se,{text:r,focusable:!0,children:s.jsxs("g",{role:"img","aria-label":r,"data-limit-crossing":"",transform:`translate(${e} ${t})`,children:[s.jsx("title",{}),s.jsx("circle",{r:12,fill:"transparent"}),s.jsx("path",{d:`${i} ${l} ${c}`,fillRule:"evenodd",fill:"var(--color-warn-mark)"}),s.jsx("path",{d:i,fill:"none",stroke:o,strokeWidth:1.5,strokeLinejoin:"round"})]})})}function _l(e,t,n){return n==="above"?e>=t:e<=t}function Rv({y:e,cx:t,cy:n,limit:o,limitY:r,bad:a,breaks:i=[],step:l=!1,minGapPx:c}){const d=(b,E,$)=>{if(!E)return{index:b,x:t[b],y:n[b],entered:!1};if($===null)return{index:b,x:t[b],y:r,entered:!0};const S=n[b]-n[$],M=S===0?1:(r-n[$])/S;return{index:b,x:t[$]+(t[b]-t[$])*M,y:r,entered:!0}},u=new Set(i),f=[];let g=null,m=!1,v=!1,x=Number.NEGATIVE_INFINITY;for(let b=0;b<e.length;b++){if(!Number.isFinite(e[b])){g=null;continue}const E=_l(e[b],o,a);if(E&&!v){const $=d(b,m,l||u.has(b)?null:g),S=f[f.length-1];S!==void 0&&$.x-x<c?S.spells++:f.push({...$,spells:1}),x=$.x}v=E,m=!0,g=b}return f}const Tv=1;function Cv(e,t,n,o,r){const a=n.to;if(a<1||a>=e.length)return!1;const i=o(e[a-1]),l=o(e[a]),c=r(t[a-1]),d=r(t[a]);return l>i?n.t.some((u,f)=>{const g=o(u),m=c+(d-c)*(g-i)/(l-i);return Math.abs(r(n.v[f])-m)>Tv}):!1}function Co(e,t,n,o){const r=t-e;if(r===0){const a=(n+o)/2;return()=>a}return a=>n+(a-e)/r*(o-n)}function or(e,t,n=5){if(e===t)return Array.from({length:n},()=>e);const r=(t-e)/(n-1),a=10**Math.floor(Math.log10(r)),l=([1,2,2.5,5,10].find(g=>g*a>=r)??10)*a,c=Math.ceil(e/l)*l,d=[];for(let g=0;d.length<n;g++){const m=c+g*l;if(m>t+l*.01)break;d.push(m)}if(d.length>=2)return d;const u=Math.floor(e/l)*l,f=Math.ceil(t/l)*l;return f>u?[u,f]:[u,u+l]}function jl(e,t){const n=Math.floor(e/1e3);if(t>=36e5){const a=Math.floor(n/3600),i=Math.floor(n%3600/60),l=n%60;return`${a}:${String(i).padStart(2,"0")}:${String(l).padStart(2,"0")}`}const o=Math.floor(n/60),r=n%60;return`${o}:${String(r).padStart(2,"0")}`}function rs(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let i=!1;for(let l=0;l<e.length;l++){if(!mo(e[l],t[l])){i=!1;continue}const c=n(e[l]).toFixed(2),d=o(t[l]).toFixed(2),u=!i||r.includes(l);a.push(`${u?"M":"L"}${c},${d}`),i=!0,u&&Sl(e,t,l,r)&&a.push(`L${c},${d}`)}return a.join(" ")}function mo(e,t){return Number.isFinite(e)&&Number.isFinite(t)}function Sl(e,t,n,o){return n+1>=e.length||o.includes(n+1)||!mo(e[n+1],t[n+1])}function Iv(e,t,n,o,r=[]){if(e.length===0)return"";const a=[];let i=null;for(let l=0;l<e.length;l++){if(!mo(e[l],t[l])){i=null;continue}const c=n(e[l]).toFixed(2),d=o(t[l]).toFixed(2);if(i===null||r.includes(l)){a.push(`M${c},${d}`),Sl(e,t,l,r)&&a.push(`L${c},${d}`),i=d;continue}a.push(`H${c}`),d!==i&&a.push(`V${d}`),i=d}return a.join(" ")}function Lv(e,t,n,o,r,a=[],i=[],l=[]){if(e.length===0)return[];if(i.length===0&&l.length===0)return[{d:r(e,t,n,o,a)}];function c(x,b){const E=new Array(e.length);for(const $ of x){const S=Math.min(e.length-1,$.to);for(let M=Math.max(0,$.from);M<=S;M++)E[M]=b($)}return E}const d=c(i,x=>x.status),u=c(l,x=>x.basis),f=new Set(a),g=[];let m=0;const v=(x,b)=>{const E=x>0&&!f.has(x)?x-1:x,$=R=>R.slice(E,b+1),S=[];for(const R of a)R>E&&R<=b&&S.push(R-E);const M=r($(e),$(t),n,o,S);M!==""&&g.push({status:d[x],basis:u[x],d:M})};for(let x=1;x<=e.length;x++)(x===e.length||d[x]!==d[m]||u[x]!==u[m])&&(v(m,x-1),m=x);return g}function rr(e,t,n,o,r,a=[]){if(e.length===0)return"";const i=Math.min(e.length,t.length,n.length),l=[[]];for(let d=0;d<i;d++)a.includes(d)&&l[l.length-1].length>0&&l.push([]),mo(e[d],t[d])&&Number.isFinite(n[d])&&l[l.length-1].push(d);const c=[];for(const d of l)if(d.length!==0){d.forEach((u,f)=>{const g=o(e[u]).toFixed(2),m=r(n[u]).toFixed(2);c.push(`${f===0?"M":"L"}${g},${m}`)});for(let u=d.length-1;u>=0;u--){const f=d[u],g=o(e[f]).toFixed(2),m=r(t[f]).toFixed(2);c.push(`L${g},${m}`)}c.push("Z")}return c.join(" ")}function Pv(e,t,n,o){const r=[];for(const a of t){const{bandLo:i,bandHi:l,bandKind:c}=a;if(!i||!l||c===void 0)continue;const d=[];for(let f=a.from;f<=a.to&&f<e.length;f++)d.push(e[f]);const u=rr(d,i,l,n,o);u!==""&&r.push({d:u,kind:c})}return r}function as(e,t,n,o){if(e===t){const d=(n+o)/2;return()=>d}const r=e>0?e:1e-9,a=t>r?t:r*10,i=Math.log10(r),c=Math.log10(a)-i;if(c===0){const d=(n+o)/2;return()=>d}return d=>{const u=d>0?d:r;return n+(Math.log10(u)-i)/c*(o-n)}}function Ov(e,t,n=5){if(!(e>0)||!(t>0)||t<=e)return or(e,t,n);const o=Math.log10(e),r=Math.log10(t);if(r-o<1)return or(e,t,n);const i=Math.ceil(o),l=Math.floor(r),c=Math.max(1,Math.ceil((l-i+1)/n)),d=[];for(let u=i;u<=l;u+=c)d.push(10**u);return d.length>0?d:[e,t]}const Io=.86,ss=[[0,-1.15],[1.05,.8],[-1.05,.8]],is=.3,De={cssVar:"--color-accent-fg",color:"var(--color-accent-fg)",fallback:"rgb(0 255 136)",lost:{cssVar:"--color-nogo-mark",color:"var(--color-nogo-mark)",fallback:"rgb(255 77 77)"},squareHalf:Io,triangle:ss,outlineWidth:is,keylineWidth:.2,reach:Math.max(Math.hypot(Io,Io),...ss.map(([e,t])=>Math.hypot(e,t)))+is/2},Fv={"aria-hidden":!0};function Ml(e,t,n,o){const r=De.squareHalf;return(e==="modelled"?De.triangle:[[-r,-r],[r,-r],[r,r],[-r,r]]).map(([i,l])=>[t+i*o,n+l*o])}const El=[{ring:"light",color:"rgb(250 250 250)",widths:2},{ring:"dark",color:"rgb(5 5 5)",widths:1}];function Al(e,t,n){const o=e==="current"?0:De.outlineWidth;return t*(o+2*n*De.keylineWidth)}function Nv({x:e,y:t,r:n,state:o="current",keyline:r=!1}){const a=o==="current"?"":Ml(o,0,0,n).map(([i,l])=>`${i},${l}`).join(" ");return s.jsxs("g",{"data-vessel-mark":o,transform:`translate(${e} ${t})`,...Fv,children:[r&&El.map(({ring:i,color:l,widths:c})=>{const d={"data-vessel-keyline":i,fill:"none",stroke:l,strokeWidth:Al(o,n,c),strokeLinejoin:"round"};return o==="current"?s.jsx("circle",{r:n,...d},i):s.jsx("polygon",{points:a,...d},i)}),o==="current"?s.jsx("circle",{r:n,fill:De.color}):s.jsx("polygon",{points:a,fill:o==="lost"?"none":fe[o].color,stroke:o==="lost"?De.lost.color:De.color,strokeWidth:n*De.outlineWidth,strokeLinejoin:"round"})]})}function zn(e,t,n){return getComputedStyle(e).getPropertyValue(t).trim()||n}function Rl(e,t,n,o,r){if(e.beginPath(),t==="current"){e.arc(n,o,r,0,Math.PI*2);return}Ml(t,n,o,r).forEach(([a,i],l)=>{l===0?e.moveTo(a,i):e.lineTo(a,i)}),e.closePath()}function Dv(e,t,n,o,r){e.save(),e.lineJoin="round";for(const{color:a,widths:i}of El)Rl(e,t,n,o,r),e.strokeStyle=a,e.lineWidth=Al(t,r,i),e.stroke();e.restore()}function zv(e,t,n,o,r,a=4,{keyline:i=!1}={}){i&&Dv(t,n,o,r,a);const l=zn(e,De.cssVar,De.fallback);if(t.save(),Rl(t,n,o,r,a),n==="current")t.fillStyle=l,t.fill();else{if(n!=="lost"){const c=fe[n];t.fillStyle=zn(e,c.cssVar,c.fallback),t.fill()}t.strokeStyle=n==="lost"?zn(e,De.lost.cssVar,De.lost.fallback):l,t.lineWidth=a*De.outlineWidth,t.lineJoin="round",t.stroke()}t.restore()}function Qy(e,t,n,o=4,r={}){const{held:a,modelled:i}=n;a!==void 0&&i!==void 0&&(t.save(),t.globalAlpha=.45,t.strokeStyle=zn(e,fe.modelled.cssVar,fe.modelled.fallback),t.lineWidth=1,t.setLineDash([2,3]),t.beginPath(),t.moveTo(a.x,a.y),t.lineTo(i.x,i.y),t.stroke(),t.restore());for(const l of["lost","held","current","modelled"]){const c=n[l];c!==void 0&&zv(e,t,l,c.x,c.y,o,r)}}const Ut=56;function Tl(e,t,n,o){const r=Math.max(0,Math.min(t-1,Math.floor(n))),a=Math.max(0,Math.min(t-1,Math.floor(o))),i=Math.min(t-1,r+1),l=Math.min(t-1,a+1),c=Math.max(0,Math.min(1,n-r)),d=Math.max(0,Math.min(1,o-a)),u=e[a*t+r]+(e[a*t+i]-e[a*t+r])*c,f=e[l*t+r]+(e[l*t+i]-e[l*t+r])*c;return u+(f-u)*d}const ls=400,Bv=16,Hv=8,cs=.06,Wv=3.3,Uv=.6,Xv=60,Gv=40,ds=[6,12],us=[48,96],Ln=2;function Lo(e,t,n){const o=Math.max(0,Math.min(1,(n-e)/(t-e)));return o*o*(3-2*o)}function hs(e,t){const n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function fs(e,t){const n=t/e,o=e<=t?.07:.09,r=Wv**Math.exp(-((e-t)**2)/(2*o**2*t**2));return n**5*Math.exp(-1.25*n**4)*r}function Cl(e,t,n){if(!(e>0)||!(t>0)||!(n>0)||!Number.isFinite(e+t+n))return[];const o=Math.sqrt(n*2*Math.PI/ls),r=fs(o,o),a=[];for(let i=-Ln;i<=Bv*Ln;i++){const l=ls/2**(i/Ln),c=l/e,d=Lo(ds[0],ds[1],c)*(1-Lo(us[0],us[1],c))*(1-Lo(t,2*t,l));if(d<=.001)continue;const u=2*Math.PI/l,f=Math.sqrt(n*u),g=Math.sqrt(Math.min(1,fs(f,o)/r)),m=(f>=o?cs:cs*g)/Math.sqrt(Ln),v=(Xv+(hs(i,1)-.5)*2*Gv)*Math.PI/180;a.push({kx:u*Math.sin(v),ky:u*Math.cos(v),k:u,amplitude:m/u,omega:f,phase:hs(i,2)*2*Math.PI,weight:d})}return a.slice(0,Hv)}function Yv(e,t,n,o){let r=0;for(const a of e)r+=a.weight*a.amplitude*Math.cos(a.kx*t+a.ky*n-a.omega*o+a.phase);return r}const Bn=Il(-.25,.3,.92),qv=2.6,Vv=Il(Bn[0],Bn[1],Bn[2]+1),Kv=.8,Zv=3,Qv=.95,Jv=.35,ex=235,tx=.5,nx=.35;function Il(e,t,n){const o=Math.hypot(e,t,n);return[e/o,t/o,n/o]}function ox(e,t,n,o){const{east0:r,north0:a,dx:i,dy:l,seconds:c,colour:d,waves:u,isSea:f}=o,[g,m,v]=Bn,[x,b,E]=Vv,$=u.length,S=new Float64Array($*t),M=new Float64Array($*t),R=new Float64Array($*n),A=new Float64Array($*n);for(let L=0;L<$;L++){const C=u[L];for(let Y=0;Y<t;Y++){const ee=C.kx*(r+(Y+.5)*i);S[L*t+Y]=Math.cos(ee),M[L*t+Y]=Math.sin(ee)}for(let Y=0;Y<n;Y++){const ee=C.ky*(a-(Y+.5)*l)-C.omega*c+C.phase;R[L*n+Y]=Math.cos(ee),A[L*n+Y]=Math.sin(ee)}}const F=new Float64Array($),y=new Float64Array($),D=u.map(L=>L.kx*L.weight*L.amplitude),X=u.map(L=>L.ky*L.weight*L.amplitude),N=u.map(L=>Uv*L.k*L.weight*L.amplitude);for(let L=0;L<n;L++)for(let C=0;C<t;C++){const Y=(L*t+C)*4;if(f&&!f(C,L)){e[Y+3]=0;continue}let ee=0,pe=0,K=1;for(let P=0;P<$;P++){const V=S[P*t+C],ge=M[P*t+C],ke=R[P*n+L],se=A[P*n+L];F[P]=V*ke-ge*se,y[P]=ge*ke+V*se}for(let P=0;P<$;P++){const V=$>1?1+Kv*F[(P+Zv)%$]:1;ee-=D[P]*F[P]*V,pe-=X[P]*F[P]*V,K-=N[P]*y[P]*V}const xe=1/Math.sqrt(ee*ee+pe*pe+K*K),ae=(ee*g+pe*m+K*v)*xe-v,ye=1+qv*ae;let q=0;const ce=(ee*x+pe*b+K*E)*xe;if(ce>Qv){let P=ce;for(let V=0;V<7;V++)P*=P;q=255*Jv*P}const we=Math.max(0,ye-1)*nx,j=Math.min(1,ye)*tx;e[Y]=d.r*j+(255-d.r*j)*we+q,e[Y+1]=d.g*j+(255-d.g*j)*we+q,e[Y+2]=d.b*j+(255-d.b*j)*we+q,e[Y+3]=ex}}function ps(e){const t=n=>{const o=n/255;return o<=.04045?o/12.92:((o+.055)/1.055)**2.4};return .2126*t(e.r)+.7152*t(e.g)+.0722*t(e.b)}function rx(e,t){const n=ps(t),o=Math.max(e.r,e.g,e.b,1),r=c=>({r:Math.min(255,e.r*c),g:Math.min(255,e.g*c),b:Math.min(255,e.b*c)});let a=0,i=255/o;for(let c=0;c<32;c++){const d=(a+i)/2;ps(r(d))<n?a=d:i=d}const l=r((a+i)/2);return{r:Math.round(l.r),g:Math.round(l.g),b:Math.round(l.b)}}const ax=192,sx=30,ix="--color-info-mark",lx=.42;function cx(e,t){const n=e.view==="plan",o=t.scaleX,r=t.scaleYPrimary,a=1/(o(1)-o(0)),i=1/(r(1)-r(0)),l=E=>(E-o(0))*a,c=E=>(E-r(0))*i,d=Math.min(o(e.bounds.x0),o(e.bounds.x1)),u=Math.max(o(e.bounds.x0),o(e.bounds.x1)),f=Math.min(r(e.bounds.y0),r(e.bounds.y1)),g=Math.max(r(e.bounds.y0),r(e.bounds.y1)),m=n?d:Math.max(t.plotX0,d),v=n?u:Math.min(t.plotX1,u),x=n?f:Math.max(t.plotY0,f),b=n?g:Math.min(t.plotY1,g);return n&&(u<t.plotX0||d>t.plotX1||g<t.plotY0||f>t.plotY1)||!(v-m>=1&&b-x>=1)||!Number.isFinite(a+i)?null:{left:m,top:x,width:v-m,height:b-x,x0:l(m),x1:l(v),y0:c(b),y1:c(x)}}function gs(e,t){if(!t)return null;e.fillStyle=t;const n=/^#([0-9a-f]{6})$/i.exec(String(e.fillStyle));if(!n)return null;const o=Number.parseInt(n[1],16);return{r:o>>16&255,g:o>>8&255,b:o&255}}function dx(e,t,n){const o=gs(t,getComputedStyle(e).getPropertyValue(ix).trim());if(!o)return null;const r=n?gs(t,n):null;return r?rx(r,o):o}function ux(e,t,n,o,r,a){const i=Ut,l=(n.x1-n.x0)/i,c=(n.y1-n.y0)/i,d=t.sea,u=o.scaleYPrimary(t.bounds.y0)<o.scaleYPrimary(t.bounds.y1),f=d&&d.size>1&&d.heights.length>=d.size*d.size?(m,v)=>{const x=u?v:i-1-v;return Tl(d.heights,d.size,m/(i-1)*(d.size-1),x/(i-1)*(d.size-1))<0}:void 0,g=e.createImageData(i,i);ox(g.data,i,i,{east0:t.origin.east+n.x0,north0:t.origin.north+n.y1,dx:l,dy:c,seconds:r,colour:a,waves:Cl(Math.max(l,c),n.x1-n.x0,t.gravity),isSea:f}),e.putImageData(g,0,0)}function hx(e,t,n,o,r){const{width:a,height:i}=e.canvas,l=fx(t,n,a),c=l.length>1?(l[l.length-1]-l[0])/(l.length-1):n.x1-n.x0,d=Cl(c,n.x1-n.x0,t.gravity),u=(t.bearingDeg??90)*Math.PI/180,f=v=>(v-n.x0)/(n.x1-n.x0)*a,g=v=>(n.y1-v)/(n.y1-n.y0)*i;e.clearRect(0,0,a,i),e.beginPath(),l.forEach((v,x)=>{const b=Yv(d,t.origin.east+v*Math.sin(u),t.origin.north+v*Math.cos(u),o);x===0?e.moveTo(f(v),g(b)):e.lineTo(f(v),g(b))});const m=`${r.r}, ${r.g}, ${r.b}`;e.strokeStyle=`rgba(${m}, 0.9)`,e.lineWidth=1,e.stroke(),e.lineTo(f(l[l.length-1]),i),e.lineTo(f(l[0]),i),e.closePath(),e.fillStyle=`rgba(${m}, ${lx})`,e.fill()}function fx(e,t,n){const o=(e.samples??[]).filter(r=>r>t.x0&&r<t.x1);return e.samples&&e.samples.length>1?[t.x0,...o,t.x1]:Array.from({length:n+1},(r,a)=>t.x0+a/n*(t.x1-t.x0))}function px({layer:e,frame:t}){const n=cx(e,t),o=p.useRef(null),r=p.useRef(null);r.current=n?{layer:e,at:n,frame:t}:null;const a=n?e.view==="plan"?Ut:Math.max(1,Math.min(ax,Math.round(n.width))):0,i=n?e.view==="plan"?Ut:Math.max(1,Math.round(n.height*a/n.width)):0,l=e.tint;return p.useEffect(()=>{const c=o.current,d=c?.getContext("2d")??null;if(!c||!d||a===0||i===0)return;const u=dx(c,d,l);if(!u)return;const f=()=>{const $=r.current;if(!$)return;const S=Date.now()/1e3;$.layer.view==="plan"?ux(d,$.layer,$.at,$.frame,S,u):hx(d,$.layer,$.at,S,u)};if(f(),typeof window.matchMedia!="function"||window.matchMedia("(prefers-reduced-motion: reduce)").matches||typeof requestAnimationFrame!="function")return;let m=!0;const v=typeof IntersectionObserver=="function"?new IntersectionObserver($=>{m=$.some(S=>S.isIntersecting)}):null;v?.observe(c);let x=Number.NEGATIVE_INFINITY,b=0;const E=$=>{b=requestAnimationFrame(E),!(!m||document.hidden||$-x<1e3/sx)&&(x=$,f())};return b=requestAnimationFrame(E),()=>{cancelAnimationFrame(b),v?.disconnect()}},[a,i,l]),n?s.jsx("g",{"aria-hidden":"true","data-plot-layer":e.id,"data-plot-layer-kind":"water",children:s.jsx("foreignObject",{x:n.left,y:n.top,width:n.width,height:n.height,children:s.jsx("canvas",{ref:o,width:a,height:i,style:{display:"block",width:"100%",height:"100%",imageRendering:e.view==="plan"?"pixelated":"auto"}})})}):null}const gx={faint:.45,normal:.85,bright:1},mx=1.5,vx=5,xx=.9,rn=7,an=6,Po=10,Xt=9,pt=12,bx=6.2,Oo=4,yx=9,wx=13,kx=.1,gn={paintOrder:"stroke",strokeWidth:3,strokeLinejoin:"round"},Fo=5,$x=.5,_x=.5;function bt(e){return ue[e.tone??"neutral"]}function wn(e){return Fe[e.tone??"neutral"]}function Je(e){return gx[e.emphasis??"normal"]}function lt(e,t){return t.axis==="secondary"?e.scaleYSecondary:e.scaleYPrimary}function jx(e){const t=e.axis==="secondary"?"secondary":"primary";switch(e.kind){case"series":return{xs:e.points.map(n=>n.x),ys:e.points.map(n=>n.y),axis:t};case"region":return{xs:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.x),ys:[...e.boundary,...e.boundaryHigh??[]].map(n=>n.y),axis:t};case"rule":return e.along==="y"?{xs:[],ys:[e.value],axis:t}:{xs:[e.value],ys:[],axis:t};case"marker":case"annotation":return{xs:[e.at.x],ys:[e.at.y],axis:t};default:return{xs:[],ys:[],axis:t}}}const Hr=5.8,Ft=11,ms=4;function Sx(e,t){const n=t.text.length*Hr,{frame:o}=t,r=t.anchorX+t.gap,a=r+n<=o.plotX1-4?"start":"end",i=a==="start"?r:t.anchorX-t.gap,l=a==="start"?i:i-n,c=l+n,d=f=>e.some(g=>l<g.x1&&c>g.x0&&f-Ft<g.y1&&f+2>g.y0);let u=t.anchorY+3;for(let f=0;f<ms&&d(u);f++)u+=Ft;if(d(u)){u=t.anchorY+3;for(let f=0;f<ms&&d(u);f++)u-=Ft}return u=Math.min(Math.max(u,o.plotY0+Ft),o.plotY1-Ft),e.push({x0:l,x1:c,y0:u-Ft,y1:u+2}),{x:i,y:u,anchor:a}}function Mx(e){return e.map((t,n)=>`${n===0?"M":"L"}${t.x.toFixed(2)},${t.y.toFixed(2)}`).join(" ")}function Ex(e){if(e.length===0)return"";const t=[`M${e[0].x.toFixed(2)},${e[0].y.toFixed(2)}`];for(let n=1;n<e.length;n++)t.push(`H${e[n].x.toFixed(2)}`,`V${e[n].y.toFixed(2)}`);return t.join(" ")}function Ll(e,t,n){if(e.length===0)return[];const o=e[0],r=e[e.length-1],a=[...e];if(t==="right"||t==="left"){const i=t==="right"?n.plotX1:n.plotX0;a.push({x:i,y:r.y},{x:i,y:o.y})}else{const i=t==="above"?n.plotY0:n.plotY1;a.push({x:r.x,y:i},{x:o.x,y:i})}return a}function Ax(e,t){const n=[];for(const o of e){if(o.kind==="relief"||o.kind==="water"){const i=lt(t,o),{x0:l,y0:c,x1:d,y1:u}=o.bounds;n.push([{x:t.scaleX(l),y:i(c)},{x:t.scaleX(d),y:i(c)},{x:t.scaleX(d),y:i(u)},{x:t.scaleX(l),y:i(u)}]);continue}if(o.kind!=="region"||o.hatched)continue;const r=lt(t,o),a=o.boundary.map(i=>({x:t.scaleX(i.x),y:r(i.y)}));if(!(a.length<2))if(o.side==="between"){if(!o.boundaryHigh)continue;n.push([...a,...o.boundaryHigh.map(i=>({x:t.scaleX(i.x),y:r(i.y)})).reverse()])}else n.push(Ll(a,o.side,t))}return(o,r)=>n.some(a=>{let i=!1;for(let l=0,c=a.length-1;l<a.length;c=l++){const d=a[l],u=a[c];d.y>r!=u.y>r&&o<(u.x-d.x)*(r-d.y)/(u.y-d.y)+d.x&&(i=!i)}return i})}function Rx({layer:e,frame:t}){if(e.stops.length===0)return null;const n=lt(t,e),o=e.along==="y"?t.plotY1-t.plotY0:t.plotX1-t.plotX0;if(o<=0)return null;const r=e.along==="y"?t.plotY0:t.plotX0,a=e.along==="y"?n:t.scaleX,i=e.maxOpacity??_x,l=e.tint??bt(e),c=e.blur!==void 0?Math.ceil(e.blur*3):0,d=`plot-field-${e.id}-${t.uid}`,u=`plot-field-blur-${e.id}-${t.uid}`,f=e.along==="y"?t.plotY1:t.plotX1,g=e.stops.map(m=>({offset:(a(m.at)-r)/o*100,intensity:Math.max(0,Math.min(1,m.intensity))})).sort((m,v)=>m.offset-v.offset);return s.jsxs(s.Fragment,{children:[s.jsxs("defs",{children:[s.jsx("linearGradient",{id:d,gradientUnits:"userSpaceOnUse",x1:t.plotX0,y1:t.plotY0,x2:e.along==="x"?f:t.plotX0,y2:e.along==="y"?f:t.plotY0,children:g.map((m,v)=>s.jsx("stop",{offset:`${m.offset.toFixed(2)}%`,stopColor:l,stopOpacity:i*m.intensity},v))}),e.blur!==void 0&&s.jsx("filter",{id:u,children:s.jsx("feGaussianBlur",{stdDeviation:e.blur})})]}),s.jsx("rect",{"data-plot-layer":e.id,"data-plot-layer-kind":"field",x:t.plotX0-c,y:t.plotY0-c,width:t.plotX1-t.plotX0+2*c,height:t.plotY1-t.plotY0+2*c,fill:`url(#${d})`,filter:e.blur!==void 0?`url(#${u})`:void 0})]})}const Tx=6,Nt=[[0,[26,32,40]],[.35,[36,52,56]],[.6,[58,70,66]],[.8,[90,90,74]],[1,[132,130,116]]];function Cx(e){const t=Math.max(0,Math.min(1,e));for(let n=1;n<Nt.length;n++)if(t<=Nt[n][0]){const[o,r]=Nt[n-1],[a,i]=Nt[n],l=a>o?(t-o)/(a-o):0;return[Math.round(r[0]+(i[0]-r[0])*l),Math.round(r[1]+(i[1]-r[1])*l),Math.round(r[2]+(i[2]-r[2])*l)]}return Nt[Nt.length-1][1]}const Ix=[150,156,160],Lx=[200,80,70];function Px(e,t){if(t===3)return Ix;if(t!==1&&t!==2)return e;const n=.3*e[0]+.59*e[1]+.11*e[2],o=(a,i,l)=>a+(l-a)*i,r=e.map(a=>o(o(a,.5,n),.06,235));return t===1?r:r.map((a,i)=>o(a,.3,Lx[i]))}function Ox(e,t){const n=2*(t-1),o=(e%n+n)%n;return o<t?o:n-o}function Fx(e,t,n,o,r,a,i){const l=e[a*n+i],c=r?Ox(l,o):l,[d,u,f]=Px(Cx(c/(o-1)),t[a*n+i]),g=i>0?e[a*n+i-1]:l,m=a>0?e[(a-1)*n+i]:l,v=g!==l||m!==l?.5:1;return`rgb(${Math.round(d*v)}, ${Math.round(u*v)}, ${Math.round(f*v)})`}function Nx(e,t){const{bounds:n}=e,o=lt(t,e),r=t.scaleX(n.x0),a=t.scaleX(n.x1),i=o(n.y0),l=o(n.y1),c=Math.abs(a-r)/Ut,d=Math.abs(l-i)/Ut;return!(c>0)||!(d>0)?null:{left:Math.min(r,a),top:Math.min(i,l),cellW:c,cellH:d,flipRows:i<l}}function Dx(e,t){const{size:n,values:o}=e;if(!t||n<2||o.length<n*n)return null;const{left:r,top:a,cellW:i,cellH:l,flipRows:c}=t;let d=Number.POSITIVE_INFINITY,u=Number.NEGATIVE_INFINITY;for(let M=0;M<n*n;M++){const R=o[M];if(!Number.isFinite(R))return null;R<d&&(d=R),R>u&&(u=R)}const f=u-d,g=e.bandMetres!=null&&e.bandMetres>0?e.bandMetres:null,m=e.veil,v=Math.max(2,e.bands??Tx),x=Ut,b=new Int16Array(x*x),E=new Uint8Array(x*x),$=m!=null&&m.length>=n*n;for(let M=0;M<x;M++)for(let R=0;R<x;R++){const A=R/(x-1)*(n-1),F=M/(x-1)*(n-1);$&&(E[M*x+R]=m[Math.round(F)*n+Math.round(A)]??0);const y=Tl(o,n,A,F);if(g!=null){b[M*x+R]=Math.floor(y/g);continue}const D=f>0?(y-d)/f:.5;b[M*x+R]=Math.max(0,Math.min(v-1,Math.floor(D*v)))}const S=[];for(let M=0;M<x;M++){const R=c?M:x-1-M;let A=0,F="";for(let y=0;y<=x;y++){const D=y<x?Fx(b,E,x,v,g!=null,M,y):"";if(y===0){F=D;continue}D===F&&y<x||(S.push(s.jsx("rect",{x:r+A*i,y:a+R*l,width:(y-A)*i+.5,height:l+.5,fill:F},`${M}-${A}`)),A=y,F=D)}}return S}function zx({layer:e,frame:t}){const n=Nx(e,t),{values:o,size:r,veil:a,bandMetres:i,bands:l}=e,{left:c,top:d,cellW:u,cellH:f,flipRows:g}=n??{},m=p.useMemo(()=>Dx(e,n),[o,r,a,i,l,c,d,u,f,g]);return m?s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"relief",shapeRendering:"crispEdges",opacity:Je(e),"aria-hidden":"true",children:m}):null}function Bx({layer:e,frame:t}){const n=p.useId(),o=lt(t,e),r=d=>({x:t.scaleX(d.x),y:o(d.y)}),a=e.boundary.map(r);if(a.length<2)return null;const i=e.side==="between"?[...a,...(e.boundaryHigh??[]).map(r).reverse()]:Ll(a,e.side,t);if(e.side==="between"&&!e.boundaryHigh)return null;const l=e.side==="right"?t.plotX1-4:e.side==="left"?t.plotX0+11:a[a.length-1].x,c=(t.plotY0+t.plotY1)/2;return s.jsxs(s.Fragment,{children:[e.hatched&&s.jsx("defs",{children:s.jsx("pattern",{id:n,width:Fo,height:Fo,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)",children:s.jsx("line",{x1:0,y1:0,x2:0,y2:Fo,stroke:bt(e),strokeWidth:1,strokeOpacity:e.opacity??$x})})}),s.jsx("polygon",{"data-plot-layer":e.id,"data-plot-layer-kind":"region","data-hatched":e.hatched?"":void 0,points:i.map(d=>`${d.x.toFixed(2)},${d.y.toFixed(2)}`).join(" "),fill:e.hatched?`url(#${n})`:bt(e),fillOpacity:e.hatched?void 0:e.opacity??kx}),t.labels&&e.label&&s.jsx("text",{x:l,y:c,transform:`rotate(-90 ${l} ${c})`,textAnchor:"middle",fontSize:yx,letterSpacing:"0.14em",fill:"var(--color-text-muted)",stroke:"var(--color-surface-raised)",...gn,children:e.label})]})}function Hx({layer:e,frame:t}){const n=lt(t,e),o=e.points.map(a=>({x:t.scaleX(a.x),y:n(a.y)}));if(o.length===0)return null;const r=mx*(e.weight??1);if(e.style==="scatter"){const a=e.radius===void 0?r:Math.abs(t.scaleX(e.radius)-t.scaleX(0));return s.jsx("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",fill:bt(e),opacity:Je(e),children:o.map((i,l)=>s.jsx("circle",{cx:i.x,cy:i.y,r:a},l))})}return s.jsx("path",{"data-plot-layer":e.id,"data-plot-layer-kind":"series",d:e.style==="step"?Ex(o):Mx(o),fill:"none",stroke:bt(e),strokeOpacity:Je(e),strokeWidth:r,strokeLinecap:"round",strokeLinejoin:"round",strokeDasharray:e.dashed?"5 3.5":void 0})}function Wx({layer:e,frame:t}){const n=lt(t,e),o=e.dashed??!0,r=bt(e),a=e.along==="y",i=a?n(e.value):t.scaleX(e.value);return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"rule",x1:a?t.plotX0:i,x2:a?t.plotX1:i,y1:a?i:t.plotY0,y2:a?i:t.plotY1,stroke:r,strokeOpacity:Je(e),strokeWidth:1,strokeDasharray:o?"4 3":void 0}),t.labels&&e.label&&s.jsx("text",{x:a?t.plotX1-4:i+3,y:a?i-3:t.plotY0+10,textAnchor:a?"end":"start",fill:wn(e),fontSize:Xt,children:e.label})]})}function Ux({layer:e,frame:t,placed:n}){const o=lt(t,e),r=t.scaleX(e.at.x),a=o(e.at.y),i=e.across??"x",l=bt(e),c=t.labels&&e.label?Sx(n,{anchorX:r,anchorY:a,gap:rn+3,text:e.label,frame:t}):null;return s.jsxs(s.Fragment,{children:[s.jsx("line",{"data-plot-layer":e.id,"data-plot-layer-kind":"annotation",x1:i==="x"?r-rn:r,x2:i==="x"?r+rn:r,y1:i==="x"?a:a-rn,y2:i==="x"?a:a+rn,stroke:l,strokeOpacity:Je(e),strokeWidth:1.75,strokeLinecap:"round"}),c&&e.label&&s.jsx("text",{x:c.x,y:c.y,textAnchor:c.anchor,fontSize:Xt,letterSpacing:"0.05em",fill:wn(e),fillOpacity:Je(e),children:e.label})]})}function Xx({layer:e,frame:t}){const n=lt(t,e),o=t.scaleX(e.at.x),r=n(e.at.y)+(e.offsetPx??0),a=vx*(e.scale??1),i=bt(e),l=e.shape??"dot",c={"data-plot-layer":e.id,"data-plot-layer-kind":"marker",opacity:Je(e)},d=l==="none"?null:l==="vessel"?s.jsx("g",{...c,children:s.jsx(Nv,{state:e.markState??"current",x:o,y:r,r:a*xx,keyline:!0})}):l==="dot"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:i,stroke:"var(--color-surface-raised)",strokeWidth:1.5}):l==="ring"?s.jsx("circle",{...c,cx:o,cy:r,r:a,fill:"none",stroke:i,strokeWidth:1.5}):l==="cross"?s.jsx("path",{...c,d:`M${o-a},${r} L${o+a},${r} M${o},${r-a} L${o},${r+a}`,stroke:i,strokeWidth:1.5,strokeLinecap:"round"}):l==="chevron-up"||l==="chevron-down"?s.jsx("polyline",{...c,points:l==="chevron-up"?`${o-a},${r+a*.5} ${o},${r-a*.5} ${o+a},${r+a*.5}`:`${o-a},${r-a*.5} ${o},${r+a*.5} ${o+a},${r-a*.5}`,fill:"none",stroke:i,strokeWidth:1.25,strokeLinecap:"round",strokeLinejoin:"round"}):null,u=(e.label?.length??0)*Hr/2+3,f=l==="none"?Math.min(Math.max(o,t.plotX0+u),t.plotX1-u):o+a+3,g=l==="none"?Math.min(Math.max(r+3,t.plotY0+Xt+3),t.plotY1-4):r+3;return s.jsxs(s.Fragment,{children:[d,t.labels&&e.label&&s.jsx("text",{x:f,y:g,textAnchor:l==="none"?"middle":void 0,fontSize:Xt,fill:wn(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...gn,children:e.label})]})}function Gx({layer:e,frame:t,row:n,edges:o}){const r=e.caption?2:1;if(e.anchor==="left-edge"||e.anchor==="right-edge"){const v=e.anchor==="left-edge"?t.plotX0+an+n*pt:t.plotX1-an-n*pt,x=t.plotY1-34;return s.jsx("text",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",x:v,y:x,transform:`rotate(-90 ${v} ${x})`,fontSize:Xt,letterSpacing:"0.14em",fill:wn(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...gn,children:e.text})}const a=e.anchor.startsWith("top"),i=e.anchor.endsWith("right"),l=v=>an+(v?wx:0),c=i?t.plotX1-l(o.right):t.plotX0+l(o.left),d=n*(r*pt+2),u=a?t.plotY0+an+Po+d:t.plotY1-an-d,f=u-pt,g=Math.max(e.text.length*bx,(e.caption?.length??0)*Hr)+2*Oo,m=(a?u:u-(e.caption?pt:0))-Po-1;return s.jsxs("g",{"data-plot-layer":e.id,"data-plot-layer-kind":"caption",textAnchor:i?"end":"start",children:[s.jsx("rect",{x:i?c-g+Oo:c-Oo,y:m,width:g,height:r*pt+1,rx:3,fill:"var(--color-surface-raised)",fillOpacity:.8}),e.caption&&s.jsx("text",{x:c,y:a?u:f,fontSize:Xt,letterSpacing:"0.05em",fill:"var(--color-text-faint)",stroke:"var(--color-surface-raised)",...gn,children:e.caption}),s.jsx("text",{x:c,y:e.caption&&a?u+pt:u,fontSize:Po,fontWeight:700,fill:wn(e),fillOpacity:Je(e),stroke:"var(--color-surface-raised)",...gn,children:e.text})]})}const vs={relief:-1,field:0,region:1,water:1.5,series:2,rule:3,annotation:4,marker:5,caption:6},Yx={relief:"background",water:"background",field:"background",region:"background",series:"foreground",rule:"foreground",annotation:"foreground",marker:"foreground",caption:"caption"};function No({layers:e,frame:t,pass:n}){const o=e.map((l,c)=>({layer:l,index:c})).filter(({layer:l})=>Yx[l.kind]===n).sort((l,c)=>vs[l.layer.kind]-vs[c.layer.kind]||(l.layer.z??0)-(c.layer.z??0)||l.index-c.index),r=new Map,a=[],i={left:e.some(l=>l.kind==="caption"&&l.anchor==="left-edge"||l.kind==="region"&&l.side==="left"&&!!l.label),right:e.some(l=>l.kind==="caption"&&l.anchor==="right-edge"||l.kind==="region"&&l.side==="right"&&!!l.label)};return s.jsx(s.Fragment,{children:o.map(({layer:l,index:c})=>{const d=`${l.id}-${c}`;switch(l.kind){case"relief":return s.jsx(zx,{layer:l,frame:t},d);case"water":return s.jsx(px,{layer:l,frame:t},d);case"field":return s.jsx(Rx,{layer:l,frame:t},d);case"region":return s.jsx(Bx,{layer:l,frame:t},d);case"series":return s.jsx(Hx,{layer:l,frame:t},d);case"rule":return s.jsx(Wx,{layer:l,frame:t},d);case"annotation":return s.jsx(Ux,{layer:l,frame:t,placed:a},d);case"marker":return s.jsx(Xx,{layer:l,frame:t},d);case"caption":{const u=r.get(l.anchor)??0;return r.set(l.anchor,u+1),s.jsx(Gx,{layer:l,frame:t,row:u,edges:i},d)}default:return null}})})}function qx(e){return e.map(t=>t.description).filter(t=>typeof t=="string"&&t.length>0)}const xs=11,Pn=3,On=4,bs=(e,t)=>e.x0<t.x1&&t.x0<e.x1&&e.y0<t.y1&&t.y0<e.y1;function Vx(e,t,n,o,r){let a=0,i=1;const l=n-e,c=o-t,d=[[-l,e-r.x0],[l,r.x1-e],[-c,t-r.y0],[c,r.y1-t]];for(const[u,f]of d){if(u===0&&f<0)return!1;if(u!==0){const g=f/u;u<0?a=Math.max(a,g):i=Math.min(i,g)}}return a<=i}function Kx(e,t){for(let n=1;n<e.cx.length;n++){const o=[e.cx[n-1],e.cy[n-1],e.cx[n],e.cy[n]];if(o.every(Number.isFinite)&&Vx(o[0],o[1],o[2],o[3],t))return!0}return!1}function Zx({labels:e,plot:t,obstacles:n,traces:o}){const r=[],a=new Map;for(const i of e){const l={y0:i.lineY-Pn-xs,y1:i.lineY-Pn},c={y0:i.lineY+Pn,y1:i.lineY+Pn+xs},d={x0:t.x1-On-i.width,x1:t.x1-On},u={x0:t.x0+On,x1:t.x0+On+i.width},f=[{...d,...l,anchor:"end"},{...d,...c,anchor:"end"},{...u,...l,anchor:"start"},{...u,...c,anchor:"start"}];let g=null;for(const m of f){if(!(m.x0>=t.x0&&m.x1<=t.x1&&m.y0>=t.y0&&m.y1<=t.y1)||r.some(b=>bs(m,b)))continue;const x=2*n.filter(b=>bs(m,b)).length+o.filter(b=>Kx(b,m)).length;(g===null||x<g.cost)&&(g={spot:m,cost:x})}if(g===null){a.set(i.id,null);continue}r.push(g.spot),a.set(i.id,{x:g.spot.anchor==="end"?g.spot.x1:g.spot.x0,y:g.spot.y1-2,anchor:g.spot.anchor})}return a}function Qx(e,t,n,o="linear"){const r=n&&nb(t,n)?0:t;if(n&&o==="log")return je(ze(e,r),{decimals:ar(e,r).decimals});if(!n)return je(ze(e,r),{decimals:0});const a=Jx(e,n)?e:void 0;return je(ze(e,r),{decimals:ob(e,r,n,a),...a?{format:a}:{}})}function Jx(e,t){const n=t.map(o=>je(ze(e,o),{decimals:Hn}));return n.some((o,r)=>r>0&&o===n[r-1])}function eb(e,t){const n=new Set(t.map(o=>Qx(e,o,t).replace(/^[\d.,\s-]+/,"")));return n.size===1?[...n][0]:void 0}function tb(e,t,n){const o=eb(t,n);if(o===void 0)return e;const r=Pc({magnitude:0,unit:t},{format:t}).symbol,a=` (${r})`;return r!==""&&e.endsWith(a)?`${e.slice(0,-a.length)} (${o})`:e}function nb(e,t){const n=t.length>1?Math.abs(t[1]-t[0]):0;return n>0&&Math.abs(e)<n*1e-6}const Hn=3;function Pl(e){return{figure:Number.parseFloat(e.replace(/[^\d.-]/g,"")),unit:e.replace(/[\d.,\s-]/g,"")}}function ar(e,t,n){const o=a=>Pl(je(ze(e,t),{decimals:a,...n?{format:n}:{}})),r=o(Hn);for(let a=0;a<Hn;a++)if(o(a).figure===r.figure)return{decimals:a,unit:r.unit};return{decimals:Hn,unit:r.unit}}function ob(e,t,n,o){const r=ar(e,t,o);let a=r.decimals;for(const i of n){const l=ar(e,i,o);l.unit===r.unit&&(a=Math.max(a,l.decimals))}return a}function Jy(e){const t=Pl(je(e,{decimals:3})),n=Math.abs(t.figure),o=Number.isFinite(n)&&n>0?Math.max(0,2-Math.floor(Math.log10(n))):0;return je(e,{decimals:o})}function Do(e,t,n){for(let o=n;o<6;o++){const r=e.map(a=>(a/t).toFixed(o));if(r.every((a,i)=>i===0||a!==r[i-1]))return o}return 6}const rb=4,Fn=2,ab=2.5;function sb(e,t){if(e.length===0)return!1;const n=e[e.length-1]-t;return n===0?!0:e.length===1?!1:Math.sign(e[0]-t)!==Math.sign(n)}function ib(e,t){return e==="marker"?{line:"var(--color-text-primary)",label:"var(--color-text-primary)"}:t?e==="limit"?{line:"var(--color-warn-mark)",label:"var(--color-warn-text)"}:{line:"var(--color-go-mark)",label:"var(--color-go-text)"}:{line:"var(--color-text-faint)",label:"var(--color-text-faint)"}}const lb=(e,t)=>jl(e-t[0],t[1]-t[0]),ew=(e,t)=>jl((e-t[0])*1e3,(t[1]-t[0])*1e3),zo={top:10,bottom:28,left:50};function Ol(e,t,n){const o=(a,i,l)=>Math.max(a,Math.min(l,i)),r=o(30,Math.round(e*.18),zo.left);return{top:zo.top,right:n?r:o(14,Math.round(e*.07),20),bottom:t<150?20:zo.bottom,left:r}}const ys=e=>e.length*6.5+6,cb=4,db=.4,ub=26,mt=14,hb=3,fb=6,pb=160,Xe=16,Nn=4,gb=6,sn=(e,t)=>Math.min(e.length*6+8,t);function mb(e,t){const n=[];let o=0,r=0;for(const a of e)r>0&&r+a>t&&(o+=1,r=0),n.push({row:o,x:r}),r+=a+gb;return{rows:e.length===0?0:o+1,positions:n}}const ws=4,vb=.03;function Bo(e,t){const n=Math.max(0,Math.floor(t/6));if(e.length<=n)return e;const o=e.lastIndexOf(" (");if(o>0&&e.length-o+4<=n){const r=n-(e.length-o)-3;return`${e.slice(0,r)}...${e.slice(o)}`}return n<4?"":`${e.slice(0,n-3)}...`}function ks(e,t){const n=e.split(/(?=M)/).filter(r=>r.length>0),o=[];for(const r of n){const a=[...r.matchAll(/[ML](-?[\d.]+),(-?[\d.]+)/g)];if(a.length<2)continue;const i=a[0],l=a[a.length-1];o.push(`${r.trim()} L${l[1]},${t} L${i[1]},${t} Z`)}return o.length>0?o.join(" "):null}function xb(e,t,n,o,r=1){const a=[],i=ub*Math.max(.5,Math.min(2,r));for(let l=e+i/2;l<t;l+=i)for(let c=n+i/2;c<o;c+=i)a.push({key:`sg-${Math.round(l)}-${Math.round(c)}`,x:l,y:c});return a}const bb=120,yb=90,wb=70,kb=35,$b=.02,_b=.6,jb=2,Sb=12,$s=8,Mb=2,gt=14,oo=6,ro=12,Eb=16,Ab=12,Rb=200,_s=10,Tb=.2,js=.6,Ss="5 3",Cb=.15,Ib=.25,Lb=.45,Pb="the value is inside the shaded region";function Ob(e){const t=[...e.data.y];(e.type??"line")==="band"&&e.data.y2&&t.push(...e.data.y2);for(const n of e.data.reckoned??[])n.bandLo&&n.bandHi&&t.push(...n.bandLo,...n.bandHi);e.data.spread&&t.push(...e.data.spread.lo,...e.data.spread.hi);for(const n of e.data.bridges??[])t.push(...n.v);return t.filter(Number.isFinite)}const Fb=1e-5,Nb=1e-9;function Db({series:e,thresholds:t,yTickFormat:n}){const o=a=>a*oo,r=[];for(const a of e)r.push(o(a.label.length)+8);for(const a of t){if(a.kind==="marker"&&!a.label)continue;const i=a.label??n(a.value);r.push(o(i.length)+ro+8)}return Math.max(0,...r)+Sb}function zb({width:e,height:t,hasSecondary:n,series:o,thresholds:r}){const a=r.filter(u=>u.label);if(o.length===0||a.length===0)return!1;const i=Math.max(...o.map(u=>u.label.length*6+8)),l=Math.max(...a.map(u=>(u.label?.length??0)*oo+ro)),c=Ol(e,t,n),d=e-c.left-c.right-mt-Eb;return i+l+Ab>d}function tw({series:e,xDomain:t,yDomainPrimary:n,yDomainSecondary:o,yTickValues:r,yGutter:a,xTickFormat:i=lb,yTickFormat:l=Bb,yScalePrimary:c="linear",yScaleSecondary:d="linear",thresholds:u,legend:f="overlay",hideXAxis:g=!1,density:m="chart",spatial:v=!1,gridScale:x=1,layers:b,"aria-label":E,crosshair:$=!1,xKind:S="time",xReadFormat:M,xAxisLabel:R,yAxisLabel:A,ySecondaryAxisLabel:F,yTickUnit:y,card:D,cardForms:X=1,plotNotice:N,width:L,height:C}){const Y=p.useId(),ee=Jm(),pe=m==="compact",K=pe?"none":f,xe=v,ae=xe||pe,ye=$&&!ae&&e.some(h=>h.data.x.length>0),[q,ce]=p.useState(null),[we,j]=p.useState(!1),[P,V]=p.useState(""),[ge,ke]=p.useState(null),[se,qe]=p.useState(null),Be=se?.w===L&&se.h===C?se.form:0,[$e,We]=p.useState(null),He=D!=null,U=$e?.form===Be?$e:null;p.useLayoutEffect(()=>{if(!ge){We(null);return}const h=()=>We(_=>{const O={w:ge.offsetWidth,h:ge.offsetHeight,form:Be};return _?.w===O.w&&_?.h===O.h&&_?.form===O.form?_:O});h();const k=new ResizeObserver(h);return k.observe(ge),()=>k.disconnect()},[ge,Be]);const oe=L,me=C,Ne=e.filter(h=>h.axis==="primary"&&h.data.x.length>0),et=e.filter(h=>h.axis==="secondary"&&h.data.x.length>0),Te=et.length>0,At=K!=="none"&&e.length>0||(u??[]).some(h=>h.label),Me=Db({series:e,thresholds:u??[],yTickFormat:l}),tt=He&&U!==null&&U.w+$s<=Math.max(112,Math.ceil(Me)),ne=ae||!At?{placement:"overlay"}:gv({width:oe,height:me,contentWidth:Me,legendHeight:K==="none"?0:e.length*Xe+6,cardHeight:tt&&U!==null?U.h:0}),_e=ne.placement==="overlay"&&!ae&&K!=="none"&&me>=Rb&&zb({width:oe,height:me,hasSecondary:Te,series:e,thresholds:u??[]})?{placement:"below"}:ne,J=K!=="none"&&(_e.placement==="below"||_e.placement==="beside"&&_e.legendBelow),Ee=J?mb(e.map(h=>sn(h.label,oe-2*Nn)),oe-2*Nn):{rows:0,positions:[]},Ve=Ee.rows===0?0:Ee.rows*Xe+4,ct=oe>=pb,nt=!ae&&!g&&!!R,wt=!ae&&ct&&!!A,ve=!ae&&ct&&Te&&!!F,be=xe?0:1,qt=ae?{top:be,right:be,bottom:be,left:be}:Ol(oe,me,Te),Ke={...qt,bottom:qt.bottom+(nt?mt:0)+Ve},Z=Ke.top,te=me-Ke.bottom,Ze=te-Z,jn=p.useMemo(()=>{const h={primary:[],secondary:[]};for(const k of b??[]){const _=jx(k);h[_.axis].push(..._.ys)}return h},[b]),Rt=p.useMemo(()=>Ms(Ne,n,c,jn.primary),[Ne,n,c,jn]),Tt=p.useMemo(()=>Ms(et,o,d,jn.secondary),[et,o,d,jn]),Ce=c==="log"?as(Rt[0],Rt[1],te,Z):Co(Rt[0],Rt[1],te,Z),Ie=d==="log"?as(Tt[0],Tt[1],te,Z):Co(Tt[0],Tt[1],te,Z),Wr=Math.max(2,Math.min(7,Math.round(Ze/kb))),vo=(h,k,_,O,z=!1)=>{const W=Math.min(h,k),T=Math.max(h,k),G=(T-W)*1e-6||1e-6,re=rt=>rt>=W-G&&rt<=T+G,le=rt=>O==="log"?Ov(W,T,rt):or(W,T,rt),Re=z?Math.max(2,Math.ceil(_*_b)):2,ot=z?_+1:_;let tn;for(let rt=_;rt<=64;rt*=2){const at=le(rt).filter(re);if(at.length<2)continue;if(at.length<Re){tn??=at;continue}if(at.length<=ot)return at;if(z){const sa=Math.ceil((at.length-1)/_);return at.filter((ia,ac)=>ac%sa===0)}const oc=(at.length-1)/(_-1),rc=Array.from({length:_},(sa,ia)=>at[Math.round(ia*oc)]);return Array.from(new Set(rc))}return tn??[W,T]},Vt=r?[...r]:vo(Rt[0],Rt[1],Wr,c==="log"?"log":"linear",c!=="log"),Sn=Te?vo(Tt[0],Tt[1],Wr,d==="log"?"log":"linear",d!=="log"):[],Ur=(h,k)=>h.length===0?k:Math.max(k,Math.min(Math.round(oe*db),Math.max(...h.map(_=>ys(l(_,h))))+cb)),Mn=wt?y&&c!=="log"?tb(A,y,Vt):A:"",Xr=Mn.length<=hb,Gr=Xr?Math.max(mt,Mn.length*fb+4):mt,xo=ae?Ke:{left:Math.max(Ur(Vt,Ke.left)+(wt?Gr:0),a??0),right:(Te?Ur(Sn,Ke.right):Ke.right)+(ve?mt:0)},Q=xo.left,bo=_e.placement==="beside"?_e.columnWidth:0,he=oe-xo.right-bo,Le=he-Q,Yr=oe-bo-mt/2,kt=Le>=bb&&Ze>=yb,ie=bo>0?{x0:he+(Te?xo.right:0)+$s,y0:Z,x1:oe-Mb,y1:te}:void 0,qr=K==="none"||ie||J?[]:e.map((h,k)=>({x0:Q+3,y0:Z+6+k*Xe,x1:Q+3+sn(h.label,Le-6),y1:Z+6+k*Xe+13})),de=Co(t[0],t[1],Q,he),Dl=Math.max(2,Math.min(8,Math.round(Le/wb))),Kt=vo(t[0],t[1],Dl,"linear"),zl=p.useMemo(()=>{const h=[],k=Kt.length-1;if(k<0)return h;const _=ys,O=6,z=T=>{const G=Kt[T],re=i(G,t,Kt),le=de(G),Re=_(re),ot=T===0?"start":T===k?"end":"middle",tn=ot==="start"?le:ot==="end"?le-Re:le-Re/2;return{x:le,text:re,anchor:ot,leftEdge:tn,rightEdge:tn+Re}},W=z(0);if(h.push({x:W.x,text:W.text,anchor:W.anchor}),k>=1){const T=z(k);if(T.leftEdge>=W.rightEdge+O){let G=W.rightEdge;for(let re=1;re<k;re++){const le=z(re);le.leftEdge>=G+O&&le.rightEdge<=T.leftEdge-O&&(h.push({x:le.x,text:le.text,anchor:le.anchor}),G=le.rightEdge)}h.push({x:T.x,text:T.text,anchor:T.anchor})}}return h},[Kt,t,de,i]),Vr=(h,k,_)=>{const O=new Set,z=h.length;if(z===0||(O.add(0),z===1))return O;const W=16,T=k(h[0]),G=k(h[z-1]);if(Math.abs(G-T)<W)return O;if(!_){const le=Math.abs(k(h[1])-T),Re=Math.max(1,Math.ceil(W/Math.max(le,1e-6)));for(let ot=Re;ot<z;ot+=Re)O.add(ot);return O}let re=T;for(let le=1;le<z-1;le++){const Re=k(h[le]);Math.abs(Re-re)>=W&&Math.abs(G-Re)>=W&&(O.add(le),re=Re)}return O.add(z-1),O},Bl=Vr(Vt,Ce,c==="log"),Hl=Vr(Sn,Ie,d==="log"),dt=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>{const k=h.axis==="primary"?Ce:Ie,_=h.type??"line";if(_==="band")return h.data.y2?{id:h.id,kind:"band",color:h.color,opacity:h.fillOpacity??Tb,d:rr(h.data.x,h.data.y,h.data.y2,de,k,h.data.breaks)}:{id:h.id,kind:"noop"};if(_==="scatter"){const T=h.data.x.map((G,re)=>({cx:de(G),cy:k(h.data.y[re])}));return{id:h.id,kind:"scatter",color:h.color,points:T}}const O=_==="step"?Iv:rs,z=(h.data.bridges??[]).filter(T=>Cv(h.data.x,h.data.y,T,de,k)),W=[...new Set([...h.data.breaks??[],...z.map(T=>T.to)])].sort((T,G)=>T-G);return{id:h.id,kind:"stroked",color:h.color,dashed:h.dashed??!1,uncertainty:[...h.data.spread?[{d:rr(h.data.x,[...h.data.spread.lo],[...h.data.spread.hi],de,k),kind:"spread"}].filter(T=>T.d!==""):[],...Pv(h.data.x,h.data.reckoned??[],de,k)],segments:Lv(h.data.x,h.data.y,de,k,O,W,h.data.spans,h.data.reckoned),modelled:z.map(T=>({basis:T.basis,d:rs([h.data.x[T.to-1],...T.t,h.data.x[T.to]],[h.data.y[T.to-1],...T.v,h.data.y[T.to]],de,k)})),tail:h.data.x.length>0&&(h.data.reckoned??[]).some(T=>T.to>=h.data.x.length-1)?{cx:de(h.data.x[h.data.x.length-1]),cy:k(h.data.y[h.data.y.length-1])}:null,observed:[...new Set(z.flatMap(T=>[T.to-1,T.to]))].map(T=>({cx:de(h.data.x[T]),cy:k(h.data.y[T])}))}}),[e,de,Ce,Ie]),$t=p.useMemo(()=>u?u.map(h=>{const k=h.axis??"primary",_=e.filter(z=>z.axis===k&&z.type!=="band"&&!z.dashed),O=h.kind==="limit"?_.some(z=>{const W=z.data.y.filter(T=>Number.isFinite(T));return W.length>0&&_l(W[W.length-1],h.value,h.bad)}):h.kind==="target"&&_.some(z=>sb(z.data.y,h.value));return{id:h.id,label:h.label,spokenLabel:h.spokenLabel,value:h.value,kind:h.kind,passed:O,currency:io(h.reading,{drawsReckoning:!0}),tone:ib(h.kind,O),dashed:h.kind!=="marker",y:k==="primary"?Ce(h.value):Ie(h.value)}}):[],[u,e,Ce,Ie]),Zt=p.useMemo(()=>{const h=(k,_,O)=>Math.max(k,Math.min(O,_));return(u??[]).flatMap(k=>{if(k.kind!=="limit"||!Number.isFinite(k.value))return[];const _=k.axis??"primary",O=_==="primary"?Ce:Ie,z=O(k.value),W=k.bad==="above"?-1:1,T=k.label||`the limit at ${l(k.value)}`;return e.filter(G=>G.axis===_&&G.data.x.length>0&&(G.type??"line")!=="band"&&!G.dashed).flatMap(G=>Rv({y:G.data.y,cx:G.data.x.map(de),cy:G.data.y.map(O),limit:k.value,limitY:z,bad:k.bad,breaks:G.data.breaks,step:G.type==="step"||G.type==="scatter",minGapPx:gt}).slice(kt?0:-1).map(re=>{const le=l(G.data.y[re.index]),Re=i(G.data.x[re.index],t);return{key:`${k.id}-${G.id}-${re.index}`,color:G.color,x:h(Q+gt/2+1,re.x-_s*(re.entered?1:-1),he-gt/2-1),y:h(Z+gt/2+1,re.y+W*_s,te-gt/2-1),text:re.entered?re.spells>1?`${G.label} went past ${T} ${re.spells} times from ${Re}, first reading ${le}`:`${G.label} went past ${T} at ${Re}, reading ${le}`:`${G.label} was already past ${T} when this window began at ${Re}, reading ${le}`}}))})},[u,e,de,Ce,Ie,i,l,t,Q,he,Z,te,kt]),Ae=(()=>{if(!He||U===null||ae)return;if(ie&&tt){const z={x0:ie.x0,y0:te-U.h,x1:ie.x0+U.w,y1:te},W=Z+(K==="none"||J?0:e.length*Xe+6);return z.x1<=ie.x1&&z.y0>=W?z:void 0}const h=gt/2,k=[...e.filter(z=>(z.type??"line")!=="band").flatMap(z=>{const W=z.axis==="primary"?Ce:Ie,T=z.data.x.map(de),G=z.data.y.map(W);return z.type==="scatter"?T.map((re,le)=>({cx:[re],cy:[G[le]]})):[{cx:T,cy:G}]}),...$t.map(z=>({cx:[Q,he],cy:[z.y,z.y]}))],_=[...Zt.map(z=>({x0:z.x-h,y0:z.y-h,x1:z.x+h,y1:z.y+h})),...K==="none"||ie||J?[]:e.map((z,W)=>({x0:Q+3,y0:Z+6+W*16,x1:Q+3+Math.min(z.label.length*6+8,Le-6),y1:Z+6+W*16+13}))],O=wv({plot:{x0:Q,y0:Z,x1:he,y1:te},card:{width:U.w,height:U.h},traces:k,obstacles:_});return O?{x0:O.x,y0:O.y,x1:O.x+U.w,y1:O.y+U.h}:void 0})(),Ct=p.useMemo(()=>{if(!kt)return new Map;const h=gt/2;return Zx({labels:$t.filter(k=>k.label).map(k=>({id:k.id,width:(k.label?.length??0)*oo+(k.currency.held?ro:0),lineY:k.y})),plot:ie??{x0:Q,y0:Z,x1:he,y1:te},obstacles:[...Ae?[Ae]:[],...Zt.map(k=>({x0:k.x-h,y0:k.y-h,x1:k.x+h,y1:k.y+h})),...K==="none"||J?[]:e.map((k,_)=>({x0:ie?ie.x0:Q+3,y0:Z+6+_*Xe,x1:(ie?ie.x0:Q+3)+sn(k.label,ie?ie.x1-ie.x0:Le-6),y1:Z+6+_*Xe+13}))],traces:(ie?[]:e).filter(k=>(k.type??"line")!=="band").map(k=>({cx:k.data.x.map(de),cy:k.data.y.map(k.axis==="primary"?Ce:Ie)}))})},[kt,Ae,ie,$t,Zt,K,J,e,de,Ce,Ie,Q,he,Z,te,Le]),Wl=(()=>{const h=Z+6;if(K==="none"||J||e.length===0)return h;const k=ie?ie.x0:Q+3,_=k+Math.max(...e.map(W=>sn(W.label,ie?ie.x1-ie.x0:Le-6))),O=$t.flatMap(W=>{const T=Ct.get(W.id);if(!W.label||!T)return[];const G=W.label.length*oo+(W.currency.held?ro:0),re=T.anchor==="end"?T.x-G:T.x;return[{x0:re,y0:T.y-9,x1:re+G,y1:T.y+2}]});Ae&&O.push(Ae);const z=e.length*Xe-3;for(let W=h;W+z<=te;W+=Xe){const T={x0:k,y0:W,x1:_,y1:W+z};if(!O.some(G=>T.x0<G.x1&&G.x0<T.x1&&T.y0<G.y1&&G.y0<T.y1))return W}return h})(),Ul=e.flatMap(h=>{const k=dt.find(T=>T.id===h.id),_=k?.kind==="stroked"?k.modelled.map(T=>T.basis):[],O=h.data.reckoned??[];if(O.length===0&&_.length===0)return[];const W=[...new Set([...O.map(T=>T.basis),..._])].map(T=>`${h.label}: part of this trace is reckoned, ${vv(T)}, not measured`);return O.some(T=>T.bandLo&&T.bandHi)&&W.push(`${h.label}: ${Pb}`),W}),Xl=$t.flatMap(h=>{const k=h.spokenLabel??h.label??h.id,_=[];return h.passed&&h.kind==="limit"&&_.push(`${k}: limit passed`),h.passed&&h.kind==="target"&&_.push(`${k}: target reached`),h.currency.held&&_.push(Ni(k,h.currency.caption)),h.label&&!Ct.get(h.id)&&_.length===0&&_.push(h.spokenLabel??h.label),_}),yo=[...Ul,...Xl],Gl=[E??"Telemetry line chart",...qx(b??[]),...yo].join("; "),wo=p.useMemo(()=>e.filter(h=>h.data.x.length>0).map(h=>S==="value"?Sv(h):h),[e,S]),ko=p.useMemo(()=>ye?Ev(wo):[],[ye,wo]),Qt=Math.min(t[0],t[1]),Jt=Math.max(t[0],t[1]),Yl=S==="value"?(Jt-Qt)*vb:void 0;function Kr(h){const k=wo.map(_=>{const O=Mv(_,h,Yl),z=_.format??l,W=_.axis==="primary"?Ce:Ie,T=(_.type??"line")==="band";return O===null?{id:_.id,label:_.label,color:_.color,value:null}:{id:_.id,label:_.label,color:_.color,value:T&&O.y2!==void 0?`${z(O.y)} to ${z(O.y2)}`:z(O.y),currency:O.currency==="measured"?void 0:O.currency,modelled:O.currency==="modelled",y:T?void 0:W(O.y)}});if(kt)for(const _ of $t)_.kind!=="marker"&&k.push({id:`threshold-${_.id}`,label:_.kind,color:_.tone.label,value:_.label??l(_.value),detail:!0,currency:_.currency.held?_.currency.mark==="modelled"?"modelled":"held":void 0,modelled:_.currency.held&&_.currency.mark==="modelled"});return{heading:(M??i)(h,t),rows:k}}function Zr(h){const{heading:k,rows:_}=Kr(h);return[k,..._.map(O=>`${O.label} ${O.value??"no sample"}${O.currency?`, ${O.currency}`:""}`)].join("; ")}const Qr=e.filter(h=>(h.type??"line")!=="band").map(h=>({cx:h.data.x.map(de),cy:h.data.y.map(h.axis==="primary"?Ce:Ie)})),Jr=Ae?[...Qr,kv(Ae)]:Qr,ea=He&&!ae&&U!==null&&U.w>0&&U.h>0&&!Ae&&Be<X-1;p.useLayoutEffect(()=>{ea&&qe({w:L,h:C,form:Be+1})},[ea,L,C,Be]);const ql=h=>{let k=h,_=Number.POSITIVE_INFINITY;for(const O of ko)O<Qt||O>Jt||Math.abs(O-h)<_&&(_=Math.abs(O-h),k=O);return k},_t=ye&&q!==null&&q.at>=Qt&&q.at<=Jt?ql(q.at):null,It=_t===null?null:Kr(_t),en=It!==null&&_t!==null?sv({x:de(_t),plot:{x0:Q,y0:Z,x1:he,y1:te},heading:It.heading,rows:It.rows,avoid:qr,traces:Jr}):void 0,Vl=Ae!==void 0&&en!==void 0&&en.x0<Ae.x1&&en.x1>Ae.x0&&en.y0<Ae.y1&&en.y1>Ae.y0;function Kl(h){const k=h.currentTarget.getBoundingClientRect(),_=h.clientX-k.left;return _<Q||_>he?null:t[0]+(_-Q)/(he-Q)*(t[1]-t[0])}function Zl(h){const k=Kl(h);if(k===null){ce(_=>_?.source==="pointer"?null:_);return}ce({at:k,source:"pointer"})}function Ql(h){const k=ko.filter(W=>W>=Qt&&W<=Jt),_={ArrowLeft:h.shiftKey?-10:-1,ArrowRight:h.shiftKey?10:1,Home:-k.length,End:k.length};if(h.key==="Escape"){if(q===null)return;h.preventDefault(),ce(null),V("");return}const O=_[h.key];if(O===void 0)return;h.preventDefault();const z=os(k,_t,O);z!==null&&(ce({at:z,source:"keys"}),V(Zr(z)))}function Jl(h){try{j(h.currentTarget.matches(":focus-visible"))}catch{j(!0)}if(q!==null)return;const k=os(ko.filter(_=>_>=Qt&&_<=Jt),null,0);k!==null&&(ce({at:k,source:"keys"}),V(Zr(k)))}function ec(){j(!1),ce(h=>h?.source==="keys"?null:h),V("")}const tc=ye?{tabIndex:0,onPointerMove:Zl,onPointerLeave:()=>ce(h=>h?.source==="pointer"?null:h),onKeyDown:Ql,onFocus:Jl,onBlur:ec}:{},En={scaleX:de,scaleYPrimary:Ce,scaleYSecondary:Ie,plotX0:Q,plotX1:he,plotY0:Z,plotY1:te,uid:Y,labels:kt},nc=xe&&b?Ax(b,En):()=>!1,$o=`plot-layer-clip-${Y}`,ta=`plot-trace-clip-${Y}`,na=ee&&!xe?_v(ee,de,t,he):[];if(Le<=0||Ze<=0)return s.jsx("svg",{width:Math.max(0,oe),height:Math.max(0,me),role:"img","aria-label":"Chart too small to render",style:{display:"block"},children:s.jsx("title",{children:"Chart too small to render"})});const oa=s.jsxs("svg",{width:oe,height:me,role:Zt.length>0||na.length>0||ye?"group":"img","aria-label":Gl,"aria-describedby":ye?`${Y}-crosshair-hint`:void 0,...tc,style:{fontFamily:"var(--font-family-mono)",overflow:"visible",display:"block",...ye?{touchAction:"pan-y",outline:we?"2px solid var(--color-focus)":"none",outlineOffset:2}:{}},children:[s.jsxs("defs",{children:[s.jsx("clipPath",{id:$o,children:s.jsx("rect",{x:Q,y:Z,width:Le,height:Ze})}),s.jsx("clipPath",{id:ta,children:s.jsx("rect",{x:Q-Fn,y:Z-Fn,width:Le+2*Fn,height:Ze+2*Fn})})]}),yo.length>0&&s.jsx("title",{children:yo.join("; ")}),s.jsx("rect",{"data-plot-area":"",x:Q,y:Z,width:Le,height:Ze,fill:"var(--color-surface-panel)"}),b&&b.length>0&&s.jsx("g",{clipPath:`url(#${$o})`,children:s.jsx(No,{layers:b,frame:En,pass:"background"})}),!ae&&Vt.map((h,k)=>{const _=Ce(h);return s.jsxs(An.Fragment,{children:[s.jsx("line",{x1:Q,y1:_,x2:he,y2:_,stroke:"var(--color-border-subtle)",strokeWidth:1}),Bl.has(k)&&s.jsx("text",{x:Q-4,y:_,textAnchor:"end",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:l(h,Vt)})]},`py-${k}`)}),!ae&&Sn.map((h,k)=>Hl.has(k)?s.jsx("text",{x:he+4,y:Ie(h),textAnchor:"start",dominantBaseline:"middle",fill:"var(--color-text-faint)",fontSize:11,children:l(h,Sn)},`sy-${k}`):null),!g&&!ae&&Kt.map((h,k)=>s.jsx("line",{x1:de(h),y1:Z,x2:de(h),y2:te,stroke:"var(--color-border-subtle)",strokeWidth:1},`xg-${k}`)),!g&&!ae&&zl.map((h,k)=>s.jsx("text",{x:h.x,y:te+14,textAnchor:h.anchor,fill:"var(--color-text-faint)",fontSize:11,children:h.text},`xl-${k}`)),nt&&s.jsx("text",{x:(Q+he)/2,y:me-Ve-5,textAnchor:"middle",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"x",children:Bo(R,Le)}),wt&&(Xr?s.jsx("text",{x:Gr/2,y:Z+6,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:Mn}):s.jsx("text",{x:mt/2,y:(Z+te)/2,transform:`rotate(-90 ${mt/2} ${(Z+te)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y",children:Bo(Mn,Ze)})),ve&&s.jsx("text",{x:Yr,y:(Z+te)/2,transform:`rotate(90 ${Yr} ${(Z+te)/2})`,textAnchor:"middle",dominantBaseline:"central",fill:"var(--color-text-muted)",fontSize:10,"data-axis-title":"y2",children:Bo(F,Ze)}),xe&&xb(Q,he,Z,te,x).filter(h=>!nc(h.x,h.y)).map(h=>s.jsx("circle",{cx:h.x,cy:h.y,r:1,fill:"var(--color-text-faint)",opacity:.35},h.key)),!ae&&s.jsxs(s.Fragment,{children:[s.jsx("line",{x1:Q,y1:Z,x2:Q,y2:te,stroke:"var(--color-border-strong)",strokeWidth:1}),s.jsx("line",{x1:Q,y1:te,x2:he,y2:te,stroke:"var(--color-border-strong)",strokeWidth:1}),Te&&s.jsx("line",{x1:he,y1:Z,x2:he,y2:te,stroke:"var(--color-border-strong)",strokeWidth:1})]}),s.jsxs("g",{clipPath:`url(#${ta})`,children:[dt.filter(h=>h.kind==="band").map(h=>s.jsx("path",{d:h.d,fill:h.color,fillOpacity:h.opacity,stroke:"none"},h.id)),dt.filter(h=>h.kind==="stroked").flatMap(h=>h.uncertainty.map((k,_)=>s.jsx("path",{d:k.d,"data-band-kind":k.kind,fill:h.color,fillOpacity:k.kind==="spread"?Ib:Cb,stroke:k.kind==="bound"?h.color:"none",strokeOpacity:k.kind==="bound"?Lb:void 0,strokeWidth:k.kind==="bound"?1:void 0},`${h.id}-band-${_}`))),dt.filter(h=>h.kind==="stroked").flatMap(h=>h.segments.map((k,_)=>s.jsxs(An.Fragment,{children:[pe&&k.basis===void 0&&ks(k.d,te)&&s.jsx("path",{d:ks(k.d,te)??void 0,fill:h.color,fillOpacity:.12,stroke:"none"}),s.jsx("path",{d:k.d,"data-stream-status":k.status,"data-reckoning-basis":k.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:k.basis!==void 0?js:void 0,strokeDasharray:k.basis!==void 0?Ss:h.dashed?"4 3":void 0})]},`${h.id}-${_}`))),dt.filter(h=>h.kind==="stroked").flatMap(h=>h.modelled.map((k,_)=>s.jsx("path",{d:k.d,"data-reckoning-basis":k.basis,stroke:h.color,strokeWidth:1.5,fill:"none",strokeLinejoin:"round",strokeLinecap:"round",strokeOpacity:js,strokeDasharray:Ss},`${h.id}-modelled-${_}`))),dt.map(h=>h.kind==="stroked"&&h.tail!==null?s.jsx(kl,{kind:"modelled",x:h.tail.cx,y:h.tail.cy},`${h.id}-tail`):null),dt.filter(h=>h.kind==="stroked").flatMap(h=>h.observed.map((k,_)=>s.jsx("circle",{cx:k.cx,cy:k.cy,r:ab,fill:h.color,"data-observed-sample":""},`${h.id}-observed-${_}`))),dt.filter(h=>h.kind==="scatter").flatMap(h=>h.points.map((k,_)=>s.jsx("circle",{cx:k.cx,cy:k.cy,r:jb,fill:h.color},`${h.id}-${_}`)))]}),e.map(h=>{if(!h.headMark)return null;const k=h.axis==="primary"?Ce:Ie;let _=h.data.x.length-1;for(;_>=0&&!(Number.isFinite(h.data.x[_])&&Number.isFinite(h.data.y[_]));)_-=1;return _<0?null:s.jsx("circle",{cx:de(h.data.x[_]),cy:k(h.data.y[_]),r:rb,fill:h.headMark==="dot"?h.color:"var(--color-surface-panel)",stroke:h.color,strokeWidth:h.headMark==="dot"?0:1.5,"data-head-mark":h.headMark},`${h.id}-head`)}),b&&b.length>0&&s.jsx("g",{clipPath:`url(#${$o})`,children:s.jsx(No,{layers:b,frame:En,pass:"foreground"})}),$t.map(h=>s.jsxs(An.Fragment,{children:[s.jsx("line",{x1:Q,y1:h.y,x2:pe&&h.kind==="marker"?Q+24:he,y2:h.y,stroke:h.tone.line,strokeWidth:1,strokeDasharray:h.dashed?"4 3":void 0,"data-threshold-kind":h.kind,"data-threshold-passed":h.passed||void 0}),pe&&h.kind==="marker"&&h.label&&s.jsx("text",{x:Q+28,y:h.y+3.5,fill:h.tone.label,fontSize:10,children:h.label}),!(pe&&h.kind==="marker")&&h.label&&Ct.get(h.id)&&s.jsxs("text",{x:Ct.get(h.id)?.x,y:Ct.get(h.id)?.y,textAnchor:Ct.get(h.id)?.anchor,fill:h.tone.label,fontSize:10,children:[h.label,h.currency.held&&s.jsx(Vo,{size:10,kind:h.currency.mark??"held"})]})]},h.id)),s.jsx(xv,{clusters:na,plotY0:Z,plotY1:te}),Zt.map(h=>s.jsx(Av,{x:h.x,y:h.y,size:gt,color:h.color,text:h.text},h.key)),K!=="none"&&e.map((h,k)=>{const _=J?Ee.positions[k]:void 0,O=_?me-Ve+2+_.row*Xe:Wl+k*Xe;if(!J&&O+13>te)return null;const z=_?Nn+_.x:ie?ie.x0:Q+3,W=J?oe-2*Nn:ie?ie.x1-ie.x0:Le-6,T=sn(h.label,W),G=Math.max(1,Math.floor((T-8)/6)),re=h.label.length>G?`${h.label.slice(0,Math.max(1,G-1))}...`:h.label;return s.jsxs(An.Fragment,{children:[s.jsx("rect",{x:z,y:O,width:T,height:13,rx:2,fill:"color-mix(in srgb, var(--color-scrim) 55%, transparent)"}),s.jsx("text",{x:z+3,y:O+10,fill:h.color,fontSize:10,children:re})]},h.id)}),b&&b.length>0&&kt&&s.jsx(No,{layers:b,frame:En,pass:"caption"}),It!==null&&_t!==null&&s.jsx(iv,{x:de(_t),plot:{x0:Q,y0:Z,x1:he,y1:te},heading:It.heading,rows:It.rows,avoid:qr,traces:Jr})]}),ra=He?s.jsx("div",{ref:ke,"data-plot-card":"",style:{position:"absolute",left:Ae?.x0??0,top:Ae?.y0??0,visibility:Ae&&!Vl?"visible":"hidden",pointerEvents:"none",width:"max-content",padding:"var(--gap-line) var(--gap-related)",background:"var(--color-surface-panel)",border:"var(--border-width-hairline) solid var(--color-border-strong)",borderRadius:3},children:typeof D=="function"?D({width:Le-ws*2,height:Ze-ws*2,form:Be}):D}):null,aa=N?s.jsx("div",{"data-plot-notice":"",style:{position:"absolute",left:Q,top:Z,width:Le,height:Ze,pointerEvents:"none"},children:N}):null;return ye?s.jsxs(s.Fragment,{children:[oa,ra,aa,s.jsx(it,{id:`${Y}-crosshair-hint`,children:"Use the arrow keys to read the values at each sample"}),s.jsx(it,{role:"status","aria-live":"polite",children:P})]}):s.jsxs(s.Fragment,{children:[oa,ra,aa]})}function Ms(e,t,n,o=[]){if(t)return t;if(e.length===0&&o.length===0)return n==="log"?[1,10]:[0,1];let r=[...e.flatMap(Ob),...o.filter(Number.isFinite)];if(n==="log"&&(r=r.filter(c=>c>0)),r.length===0)return n==="log"?[1,10]:[0,1];let a=r[0],i=r[0];for(const c of r)c<a&&(a=c),c>i&&(i=c);const l=Math.max(Math.max(Math.abs(a),Math.abs(i))*Fb,Nb);if(n==="linear"||n===void 0){if(a>0&&a<(i-a)*$b&&(a=0),i===a){const c=Math.abs(a)>0?Math.abs(a)*.1:1;return[a-c,i+c]}if(i>a&&i-a<l){const c=(a+i)/2;return[c-l,c+l]}}return[a,i]}function Bb(e,t){if(e===0)return"0";const n=Math.abs(e);if(n>=1e6){const o=t?Do(t,1e6,1):1;return`${(e/1e6).toFixed(o)}M`}if(n>=1e3){const o=t?Do(t,1e3,1):1;return`${(e/1e3).toFixed(o)}k`}if(Number.isInteger(e))return String(e);if(n<.01){const o=Math.floor(Math.log10(n)),r=e/10**o;return Math.abs(r-1)<1e-9?`1e${o}`:`${r.toFixed(1)}e${o}`}return e.toFixed(t?Do(t,1,2):2)}const Fl=p.createContext(null);function Hb(e,t){const n=p.useContext(Fl),o=n?.setFooter,r=n?.setDirty;p.useEffect(()=>(o?.(e),()=>o?.(null)),[o,e]),p.useEffect(()=>(r?.(t),()=>r?.(!1)),[r,t])}function nw(e){const{onSave:t,value:n,saved:o,saveLabel:r="Save",extra:a,disabled:i}=e,l=p.useRef(null);l.current===null&&(l.current={v:n});const c=!zt(n,l.current.v)&&!zt(n,o),d=p.useRef(t);d.current=t;const u=p.useMemo(()=>s.jsxs(s.Fragment,{children:[a,s.jsx(qo,{variant:"primary",type:"button",onClick:()=>d.current(),disabled:i,children:r})]}),[a,i,r]);Hb(u,c)}const Nl=p.createContext(null);let Wb=0;function ow({children:e}){const[t,n]=p.useState([]),o=p.useCallback((i,l)=>{const c=`modal-${++Wb}`;return n(d=>[...d,{id:c,title:l?.title,titleAdornment:l?.titleAdornment,headerActions:l?.headerActions,"aria-label":l?.["aria-label"],width:l?.width,expanded:l?.expanded,content:i}]),c},[]),r=p.useCallback(i=>{n(l=>l.filter(c=>c.id!==i))},[]),a=p.useMemo(()=>({open:o,close:r}),[o,r]);return s.jsxs(Nl.Provider,{value:a,children:[e,t.map((i,l)=>s.jsx(Ub,{entry:i,isTop:l===t.length-1,onClose:()=>r(i.id)},i.id))]})}function rw(){const e=p.useContext(Nl);if(!e)throw new Error("useModal must be used inside <ModalProvider>");return e}const Es='button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';function Ub({entry:e,isTop:t,onClose:n}){const o=p.useRef(null),[r,a]=p.useState(null),i=p.useRef(t);i.current=t,p.useEffect(()=>{const M=document.activeElement instanceof HTMLElement?document.activeElement:null;return()=>{if(M?.isConnected){document.documentElement.setAttribute(Uo,"");try{M.focus()}finally{document.documentElement.removeAttribute(Uo)}}}},[]);const l=p.useId(),c=p.useRef(!1),[d,u]=p.useState(null),[f,g]=p.useState(!1),[m,v]=p.useState(!1),x=p.useRef(null),b=p.useRef(f);b.current=f;const E=p.useRef(m);E.current=m;const $=p.useMemo(()=>({setFooter:u,setDirty:g}),[]),S=p.useCallback(()=>{if(b.current){v(!0);return}n()},[n]);return p.useEffect(()=>{function M(R){if(!(R.key!=="Escape"||!i.current)){if(E.current){R.stopPropagation(),v(!1);return}S()}}return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[S]),p.useEffect(()=>{m&&x.current?.focus()},[m]),p.useEffect(()=>{function M(R){const A=o.current;if(R.key!=="Tab"||!i.current||!A)return;const F=A.querySelectorAll(Es),y=F[0],D=F[F.length-1];if(F.length===0){R.preventDefault();return}if(R.shiftKey){document.activeElement===y&&(R.preventDefault(),D?.focus());return}document.activeElement===D&&(R.preventDefault(),y?.focus())}return document.addEventListener("keydown",M),()=>document.removeEventListener("keydown",M)},[]),p.useEffect(()=>{m||Array.from(o.current?.querySelectorAll(Es)??[]).find(M=>!M.matches('[role="img"]')&&!M.closest("[data-modal-adornment]"))?.focus()},[m]),s.jsx(s.Fragment,{children:Ds.createPortal(s.jsx(Xb,{ref:a,onMouseDown:M=>{c.current=M.target===M.currentTarget},onMouseUp:M=>{c.current&&M.target===M.currentTarget&&S(),c.current=!1},children:s.jsxs(Gb,{ref:o,role:"dialog","aria-modal":"true","aria-labelledby":e.title?l:void 0,"aria-label":e.title?void 0:e["aria-label"],$width:e.width,$expanded:e.expanded,children:[s.jsxs(Yb,{children:[e.title&&s.jsxs(Vb,{children:[s.jsx(Zb,{id:l,children:e.title}),e.titleAdornment&&s.jsx(Kb,{"data-modal-adornment":!0,children:e.titleAdornment})]}),s.jsxs(qb,{children:[e.headerActions&&s.jsx("span",{"data-modal-adornment":!0,children:e.headerActions}),s.jsx(wr,{onClick:S,"aria-label":"Close","data-tooltip":"",children:s.jsx(li,{size:16})})]})]}),s.jsx(Qb,{children:s.jsx(zc,{children:s.jsx(Fl.Provider,{value:$,children:s.jsx(zg.Provider,{value:r,children:e.content})})})}),d&&!m&&s.jsx(As,{children:d}),m&&s.jsxs(As,{role:"alertdialog","aria-label":"Discard unsaved changes?",children:[s.jsx(Jb,{children:"Discard unsaved changes?"}),s.jsx(qo,{variant:"ghost",type:"button",onClick:()=>v(!1),children:"Keep editing"}),s.jsx(qo,{variant:"primary",ref:x,type:"button",onClick:()=>{v(!1),n()},children:"Discard"})]})]})}),document.body)})}const Xb=w.div`
  position: fixed;
  inset: 0;
  background: color-mix(in srgb, var(--color-shadow) 72%, transparent);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: var(--z-modal);
`,Gb=w.div`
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
`,Yb=w.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--inset-modal-bar);
  border-bottom: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,qb=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  flex-shrink: 0;
`,Vb=w.div`
  display: flex;
  align-items: center;
  gap: var(--gap-related);
  min-width: 0;
`,Kb=w.span`
  display: inline-flex;
  align-items: center;
`,Zb=w.h2`
  margin: 0;
  ${Pr}
`,Qb=w(Or)`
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
`,As=w.div`
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--gap-control-row);
  padding: var(--inset-modal-bar);
  border-top: var(--border-width-hairline) solid var(--color-border-subtle);
  flex-shrink: 0;
`,Jb=w.span`
  margin-right: auto;
  font-size: var(--font-size-compact);
  color: var(--color-text-primary);
`;export{qy as $,ty as A,Vn as B,X1 as C,N1 as D,f1 as E,Cf as F,b1 as G,fy as H,wr as I,$1 as J,ow as K,C1 as L,Y1 as M,V1 as N,H1 as O,Gy as P,q1 as Q,B1 as R,iy as S,sy as T,ly as U,L1 as V,Or as W,My as X,I1 as Y,ef as Z,K1 as _,ry as a,ud as a$,wy as a0,Ey as a1,it as a2,zt as a3,h1 as a4,jx as a5,lo as a6,rw as a7,Hb as a8,nw as a9,P1 as aA,Yo as aB,gy as aC,my as aD,j1 as aE,Jf as aF,S1 as aG,Vo as aH,vy as aI,xy as aJ,by as aK,M1 as aL,ky as aM,Fl as aN,k1 as aO,R1 as aP,Wy as aQ,y1 as aR,iv as aS,fe as aT,dd as aU,ui as aV,kl as aW,bf as aX,w1 as aY,dy as aZ,cy as a_,ew as aa,yt as ab,io as ac,bi as ad,cd as ae,yp as af,ay as ag,ny as ah,Ly as ai,Vy as aj,J1 as ak,Vp as al,Pa as am,Pt as an,D1 as ao,mg as ap,Sr as aq,m1 as ar,zc as as,U1 as at,Gc as au,Xy as av,By as aw,x1 as ax,o0 as ay,Yy as az,oy as b,sg as b$,gr as b0,Lr as b1,W1 as b2,Og as b3,ci as b4,A1 as b5,wi as b6,mn as b7,ue as b8,dr as b9,Df as bA,Ky as bB,Ka as bC,zv as bD,Qy as bE,Hy as bF,gv as bG,Cy as bH,sv as bI,Zy as bJ,Hs as bK,ho as bL,vv as bM,Dy as bN,Ni as bO,ki as bP,Si as bQ,p1 as bR,Uc as bS,so as bT,ur as bU,Uy as bV,zy as bW,ol as bX,L0 as bY,$n as bZ,lg as b_,Xn as ba,Fe as bb,Vc as bc,Se as bd,Ea as be,Py as bf,De as bg,Nv as bh,Ko as bi,Wt as bj,Kn as bk,Zo as bl,fr as bm,jo as bn,pr as bo,nd as bp,Mt as bq,Qo as br,Xi as bs,Dc as bt,zf as bu,Bs as bv,v1 as bw,Ry as bx,_r as by,Ay as bz,T1 as c,jr as c0,Ty as c1,tw as c2,Jy as c3,Qx as c4,Yt as c5,Iy as c6,g1 as c7,fd as c8,Zs as c9,Fy as ca,Jp as cb,Np as cc,lf as cd,pf as ce,yy as cf,Hf as cg,$a as ch,kn as ci,pd as cj,Oy as ck,_f as cl,gf as cm,Td as cn,Aa as co,Yi as cp,zg as cq,md as cr,$r as cs,gd as ct,Ny as cu,E1 as d,qo as e,Q1 as f,ey as g,Z1 as h,li as i,$y as j,z1 as k,jy as l,If as m,_y as n,Ig as o,Sy as p,Ug as q,py as r,hy as s,O1 as t,F1 as u,uy as v,G1 as w,_1 as x,Lf as y,tf as z};
