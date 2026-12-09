const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/EditorialSwissView-Cu84j-Tt.js","assets/layers-CWSxt2gS.js","assets/EPKView-CEFX-Uh6.js","assets/sparkles-BDIJowR7.js","assets/download-mHls6Zx6.js","assets/disc-DnzCoUbF.js","assets/quote-BsgiJtce.js","assets/BackofficeView-CUji6jz_.js","assets/StatsView-BrJfOOhQ.js","assets/lock-DxjcMLjx.js","assets/code-D7dwmLVA.js","assets/BackofficeAuthGate-B3lAm9bx.js","assets/eye-C2uoztt3.js","assets/ShareModal-VBNr5_zf.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();function ad(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Pl={exports:{}},Lo={},Il={exports:{}},W={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var br=Symbol.for("react.element"),sd=Symbol.for("react.portal"),ld=Symbol.for("react.fragment"),cd=Symbol.for("react.strict_mode"),ud=Symbol.for("react.profiler"),dd=Symbol.for("react.provider"),pd=Symbol.for("react.context"),fd=Symbol.for("react.forward_ref"),md=Symbol.for("react.suspense"),hd=Symbol.for("react.memo"),gd=Symbol.for("react.lazy"),fs=Symbol.iterator;function vd(e){return e===null||typeof e!="object"?null:(e=fs&&e[fs]||e["@@iterator"],typeof e=="function"?e:null)}var Ol={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ml=Object.assign,Dl={};function Ln(e,t,n){this.props=e,this.context=t,this.refs=Dl,this.updater=n||Ol}Ln.prototype.isReactComponent={};Ln.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Ln.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Rl(){}Rl.prototype=Ln.prototype;function va(e,t,n){this.props=e,this.context=t,this.refs=Dl,this.updater=n||Ol}var ya=va.prototype=new Rl;ya.constructor=va;Ml(ya,Ln.prototype);ya.isPureReactComponent=!0;var ms=Array.isArray,Ul=Object.prototype.hasOwnProperty,xa={current:null},Al={key:!0,ref:!0,__self:!0,__source:!0};function Vl(e,t,n){var r,o={},i=null,a=null;if(t!=null)for(r in t.ref!==void 0&&(a=t.ref),t.key!==void 0&&(i=""+t.key),t)Ul.call(t,r)&&!Al.hasOwnProperty(r)&&(o[r]=t[r]);var c=arguments.length-2;if(c===1)o.children=n;else if(1<c){for(var l=Array(c),u=0;u<c;u++)l[u]=arguments[u+2];o.children=l}if(e&&e.defaultProps)for(r in c=e.defaultProps,c)o[r]===void 0&&(o[r]=c[r]);return{$$typeof:br,type:e,key:i,ref:a,props:o,_owner:xa.current}}function yd(e,t){return{$$typeof:br,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ka(e){return typeof e=="object"&&e!==null&&e.$$typeof===br}function xd(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var hs=/\/+/g;function Ko(e,t){return typeof e=="object"&&e!==null&&e.key!=null?xd(""+e.key):t.toString(36)}function Wr(e,t,n,r,o){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(i){case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case br:case sd:a=!0}}if(a)return a=e,o=o(a),e=r===""?"."+Ko(a,0):r,ms(o)?(n="",e!=null&&(n=e.replace(hs,"$&/")+"/"),Wr(o,t,n,"",function(u){return u})):o!=null&&(ka(o)&&(o=yd(o,n+(!o.key||a&&a.key===o.key?"":(""+o.key).replace(hs,"$&/")+"/")+e)),t.push(o)),1;if(a=0,r=r===""?".":r+":",ms(e))for(var c=0;c<e.length;c++){i=e[c];var l=r+Ko(i,c);a+=Wr(i,t,n,l,o)}else if(l=vd(e),typeof l=="function")for(e=l.call(e),c=0;!(i=e.next()).done;)i=i.value,l=r+Ko(i,c++),a+=Wr(i,t,n,l,o);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return a}function zr(e,t,n){if(e==null)return e;var r=[],o=0;return Wr(e,r,"","",function(i){return t.call(n,i,o++)}),r}function kd(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ze={current:null},Hr={transition:null},wd={ReactCurrentDispatcher:ze,ReactCurrentBatchConfig:Hr,ReactCurrentOwner:xa};function $l(){throw Error("act(...) is not supported in production builds of React.")}W.Children={map:zr,forEach:function(e,t,n){zr(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return zr(e,function(){t++}),t},toArray:function(e){return zr(e,function(t){return t})||[]},only:function(e){if(!ka(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};W.Component=Ln;W.Fragment=ld;W.Profiler=ud;W.PureComponent=va;W.StrictMode=cd;W.Suspense=md;W.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=wd;W.act=$l;W.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var r=Ml({},e.props),o=e.key,i=e.ref,a=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,a=xa.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var c=e.type.defaultProps;for(l in t)Ul.call(t,l)&&!Al.hasOwnProperty(l)&&(r[l]=t[l]===void 0&&c!==void 0?c[l]:t[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){c=Array(l);for(var u=0;u<l;u++)c[u]=arguments[u+2];r.children=c}return{$$typeof:br,type:e.type,key:o,ref:i,props:r,_owner:a}};W.createContext=function(e){return e={$$typeof:pd,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:dd,_context:e},e.Consumer=e};W.createElement=Vl;W.createFactory=function(e){var t=Vl.bind(null,e);return t.type=e,t};W.createRef=function(){return{current:null}};W.forwardRef=function(e){return{$$typeof:fd,render:e}};W.isValidElement=ka;W.lazy=function(e){return{$$typeof:gd,_payload:{_status:-1,_result:e},_init:kd}};W.memo=function(e,t){return{$$typeof:hd,type:e,compare:t===void 0?null:t}};W.startTransition=function(e){var t=Hr.transition;Hr.transition={};try{e()}finally{Hr.transition=t}};W.unstable_act=$l;W.useCallback=function(e,t){return ze.current.useCallback(e,t)};W.useContext=function(e){return ze.current.useContext(e)};W.useDebugValue=function(){};W.useDeferredValue=function(e){return ze.current.useDeferredValue(e)};W.useEffect=function(e,t){return ze.current.useEffect(e,t)};W.useId=function(){return ze.current.useId()};W.useImperativeHandle=function(e,t,n){return ze.current.useImperativeHandle(e,t,n)};W.useInsertionEffect=function(e,t){return ze.current.useInsertionEffect(e,t)};W.useLayoutEffect=function(e,t){return ze.current.useLayoutEffect(e,t)};W.useMemo=function(e,t){return ze.current.useMemo(e,t)};W.useReducer=function(e,t,n){return ze.current.useReducer(e,t,n)};W.useRef=function(e){return ze.current.useRef(e)};W.useState=function(e){return ze.current.useState(e)};W.useSyncExternalStore=function(e,t,n){return ze.current.useSyncExternalStore(e,t,n)};W.useTransition=function(){return ze.current.useTransition()};W.version="18.3.1";Il.exports=W;var b=Il.exports;const rr=ad(b);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sd=b,bd=Symbol.for("react.element"),Cd=Symbol.for("react.fragment"),Nd=Object.prototype.hasOwnProperty,Ed=Sd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,_d={key:!0,ref:!0,__self:!0,__source:!0};function ql(e,t,n){var r,o={},i=null,a=null;n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(a=t.ref);for(r in t)Nd.call(t,r)&&!_d.hasOwnProperty(r)&&(o[r]=t[r]);if(e&&e.defaultProps)for(r in t=e.defaultProps,t)o[r]===void 0&&(o[r]=t[r]);return{$$typeof:bd,type:e,key:i,ref:a,props:o,_owner:Ed.current}}Lo.Fragment=Cd;Lo.jsx=ql;Lo.jsxs=ql;Pl.exports=Lo;var s=Pl.exports,wi={},Fl={exports:{}},$e={},Bl={exports:{}},Ql={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(C,I){var j=C.length;C.push(I);e:for(;0<j;){var y=j-1>>>1,S=C[y];if(0<o(S,I))C[y]=I,C[j]=S,j=y;else break e}}function n(C){return C.length===0?null:C[0]}function r(C){if(C.length===0)return null;var I=C[0],j=C.pop();if(j!==I){C[0]=j;e:for(var y=0,S=C.length,O=S>>>1;y<O;){var R=2*(y+1)-1,X=C[R],$=R+1,J=C[$];if(0>o(X,j))$<S&&0>o(J,X)?(C[y]=J,C[$]=j,y=$):(C[y]=X,C[R]=j,y=R);else if($<S&&0>o(J,j))C[y]=J,C[$]=j,y=$;else break e}}return I}function o(C,I){var j=C.sortIndex-I.sortIndex;return j!==0?j:C.id-I.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var a=Date,c=a.now();e.unstable_now=function(){return a.now()-c}}var l=[],u=[],g=1,f=null,m=3,x=!1,w=!1,k=!1,U=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,d=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function h(C){for(var I=n(u);I!==null;){if(I.callback===null)r(u);else if(I.startTime<=C)r(u),I.sortIndex=I.expirationTime,t(l,I);else break;I=n(u)}}function v(C){if(k=!1,h(C),!w)if(n(l)!==null)w=!0,A(_);else{var I=n(u);I!==null&&F(v,I.startTime-C)}}function _(C,I){w=!1,k&&(k=!1,p(L),L=-1),x=!0;var j=m;try{for(h(I),f=n(l);f!==null&&(!(f.expirationTime>I)||C&&!K());){var y=f.callback;if(typeof y=="function"){f.callback=null,m=f.priorityLevel;var S=y(f.expirationTime<=I);I=e.unstable_now(),typeof S=="function"?f.callback=S:f===n(l)&&r(l),h(I)}else r(l);f=n(l)}if(f!==null)var O=!0;else{var R=n(u);R!==null&&F(v,R.startTime-I),O=!1}return O}finally{f=null,m=j,x=!1}}var P=!1,z=null,L=-1,q=5,D=-1;function K(){return!(e.unstable_now()-D<q)}function G(){if(z!==null){var C=e.unstable_now();D=C;var I=!0;try{I=z(!0,C)}finally{I?Q():(P=!1,z=null)}}else P=!1}var Q;if(typeof d=="function")Q=function(){d(G)};else if(typeof MessageChannel<"u"){var de=new MessageChannel,E=de.port2;de.port1.onmessage=G,Q=function(){E.postMessage(null)}}else Q=function(){U(G,0)};function A(C){z=C,P||(P=!0,Q())}function F(C,I){L=U(function(){C(e.unstable_now())},I)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(C){C.callback=null},e.unstable_continueExecution=function(){w||x||(w=!0,A(_))},e.unstable_forceFrameRate=function(C){0>C||125<C?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):q=0<C?Math.floor(1e3/C):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return n(l)},e.unstable_next=function(C){switch(m){case 1:case 2:case 3:var I=3;break;default:I=m}var j=m;m=I;try{return C()}finally{m=j}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(C,I){switch(C){case 1:case 2:case 3:case 4:case 5:break;default:C=3}var j=m;m=C;try{return I()}finally{m=j}},e.unstable_scheduleCallback=function(C,I,j){var y=e.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?y+j:y):j=y,C){case 1:var S=-1;break;case 2:S=250;break;case 5:S=1073741823;break;case 4:S=1e4;break;default:S=5e3}return S=j+S,C={id:g++,callback:I,priorityLevel:C,startTime:j,expirationTime:S,sortIndex:-1},j>y?(C.sortIndex=j,t(u,C),n(l)===null&&C===n(u)&&(k?(p(L),L=-1):k=!0,F(v,j-y))):(C.sortIndex=S,t(l,C),w||x||(w=!0,A(_))),C},e.unstable_shouldYield=K,e.unstable_wrapCallback=function(C){var I=m;return function(){var j=m;m=I;try{return C.apply(this,arguments)}finally{m=j}}}})(Ql);Bl.exports=Ql;var jd=Bl.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zd=b,Ve=jd;function N(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Wl=new Set,or={};function en(e,t){bn(e,t),bn(e+"Capture",t)}function bn(e,t){for(or[e]=t,e=0;e<t.length;e++)Wl.add(t[e])}var ht=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Si=Object.prototype.hasOwnProperty,Td=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,gs={},vs={};function Ld(e){return Si.call(vs,e)?!0:Si.call(gs,e)?!1:Td.test(e)?vs[e]=!0:(gs[e]=!0,!1)}function Pd(e,t,n,r){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Id(e,t,n,r){if(t===null||typeof t>"u"||Pd(e,t,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Te(e,t,n,r,o,i,a){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=r,this.attributeNamespace=o,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=a}var ke={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){ke[e]=new Te(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];ke[t]=new Te(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){ke[e]=new Te(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){ke[e]=new Te(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){ke[e]=new Te(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){ke[e]=new Te(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){ke[e]=new Te(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){ke[e]=new Te(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){ke[e]=new Te(e,5,!1,e.toLowerCase(),null,!1,!1)});var wa=/[\-:]([a-z])/g;function Sa(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(wa,Sa);ke[t]=new Te(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(wa,Sa);ke[t]=new Te(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(wa,Sa);ke[t]=new Te(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){ke[e]=new Te(e,1,!1,e.toLowerCase(),null,!1,!1)});ke.xlinkHref=new Te("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){ke[e]=new Te(e,1,!1,e.toLowerCase(),null,!0,!0)});function ba(e,t,n,r){var o=ke.hasOwnProperty(t)?ke[t]:null;(o!==null?o.type!==0:r||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Id(t,n,o,r)&&(n=null),r||o===null?Ld(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):o.mustUseProperty?e[o.propertyName]=n===null?o.type===3?!1:"":n:(t=o.attributeName,r=o.attributeNamespace,n===null?e.removeAttribute(t):(o=o.type,n=o===3||o===4&&n===!0?"":""+n,r?e.setAttributeNS(r,t,n):e.setAttribute(t,n))))}var xt=zd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Tr=Symbol.for("react.element"),on=Symbol.for("react.portal"),an=Symbol.for("react.fragment"),Ca=Symbol.for("react.strict_mode"),bi=Symbol.for("react.profiler"),Hl=Symbol.for("react.provider"),Gl=Symbol.for("react.context"),Na=Symbol.for("react.forward_ref"),Ci=Symbol.for("react.suspense"),Ni=Symbol.for("react.suspense_list"),Ea=Symbol.for("react.memo"),St=Symbol.for("react.lazy"),Kl=Symbol.for("react.offscreen"),ys=Symbol.iterator;function Mn(e){return e===null||typeof e!="object"?null:(e=ys&&e[ys]||e["@@iterator"],typeof e=="function"?e:null)}var ae=Object.assign,Xo;function Bn(e){if(Xo===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Xo=t&&t[1]||""}return`
`+Xo+e}var Yo=!1;function Zo(e,t){if(!e||Yo)return"";Yo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(u){var r=u}Reflect.construct(e,[],t)}else{try{t.call()}catch(u){r=u}e.call(t.prototype)}else{try{throw Error()}catch(u){r=u}e()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var o=u.stack.split(`
`),i=r.stack.split(`
`),a=o.length-1,c=i.length-1;1<=a&&0<=c&&o[a]!==i[c];)c--;for(;1<=a&&0<=c;a--,c--)if(o[a]!==i[c]){if(a!==1||c!==1)do if(a--,c--,0>c||o[a]!==i[c]){var l=`
`+o[a].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=a&&0<=c);break}}}finally{Yo=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Bn(e):""}function Od(e){switch(e.tag){case 5:return Bn(e.type);case 16:return Bn("Lazy");case 13:return Bn("Suspense");case 19:return Bn("SuspenseList");case 0:case 2:case 15:return e=Zo(e.type,!1),e;case 11:return e=Zo(e.type.render,!1),e;case 1:return e=Zo(e.type,!0),e;default:return""}}function Ei(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case an:return"Fragment";case on:return"Portal";case bi:return"Profiler";case Ca:return"StrictMode";case Ci:return"Suspense";case Ni:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case Gl:return(e.displayName||"Context")+".Consumer";case Hl:return(e._context.displayName||"Context")+".Provider";case Na:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ea:return t=e.displayName||null,t!==null?t:Ei(e.type)||"Memo";case St:t=e._payload,e=e._init;try{return Ei(e(t))}catch{}}return null}function Md(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ei(t);case 8:return t===Ca?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Rt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Xl(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Dd(e){var t=Xl(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),r=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var o=n.get,i=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(a){r=""+a,i.call(this,a)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(a){r=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Lr(e){e._valueTracker||(e._valueTracker=Dd(e))}function Yl(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Xl(e)?e.checked?"true":"false":e.value),e=r,e!==n?(t.setValue(e),!0):!1}function ao(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _i(e,t){var n=t.checked;return ae({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function xs(e,t){var n=t.defaultValue==null?"":t.defaultValue,r=t.checked!=null?t.checked:t.defaultChecked;n=Rt(t.value!=null?t.value:n),e._wrapperState={initialChecked:r,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function Zl(e,t){t=t.checked,t!=null&&ba(e,"checked",t,!1)}function ji(e,t){Zl(e,t);var n=Rt(t.value),r=t.type;if(n!=null)r==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(r==="submit"||r==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?zi(e,t.type,n):t.hasOwnProperty("defaultValue")&&zi(e,t.type,Rt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function ks(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var r=t.type;if(!(r!=="submit"&&r!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function zi(e,t,n){(t!=="number"||ao(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Qn=Array.isArray;function vn(e,t,n,r){if(e=e.options,t){t={};for(var o=0;o<n.length;o++)t["$"+n[o]]=!0;for(n=0;n<e.length;n++)o=t.hasOwnProperty("$"+e[n].value),e[n].selected!==o&&(e[n].selected=o),o&&r&&(e[n].defaultSelected=!0)}else{for(n=""+Rt(n),t=null,o=0;o<e.length;o++){if(e[o].value===n){e[o].selected=!0,r&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Ti(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(N(91));return ae({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function ws(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(N(92));if(Qn(n)){if(1<n.length)throw Error(N(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:Rt(n)}}function Jl(e,t){var n=Rt(t.value),r=Rt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),r!=null&&(e.defaultValue=""+r)}function Ss(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function ec(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Li(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?ec(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Pr,tc=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,r,o){MSApp.execUnsafeLocalFunction(function(){return e(t,n,r,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Pr=Pr||document.createElement("div"),Pr.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Pr.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function ir(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Gn={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Rd=["Webkit","ms","Moz","O"];Object.keys(Gn).forEach(function(e){Rd.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Gn[t]=Gn[e]})});function nc(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Gn.hasOwnProperty(e)&&Gn[e]?(""+t).trim():t+"px"}function rc(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var r=n.indexOf("--")===0,o=nc(n,t[n],r);n==="float"&&(n="cssFloat"),r?e.setProperty(n,o):e[n]=o}}var Ud=ae({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Pi(e,t){if(t){if(Ud[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(N(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(N(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(N(61))}if(t.style!=null&&typeof t.style!="object")throw Error(N(62))}}function Ii(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Oi=null;function _a(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Mi=null,yn=null,xn=null;function bs(e){if(e=Er(e)){if(typeof Mi!="function")throw Error(N(280));var t=e.stateNode;t&&(t=Do(t),Mi(e.stateNode,e.type,t))}}function oc(e){yn?xn?xn.push(e):xn=[e]:yn=e}function ic(){if(yn){var e=yn,t=xn;if(xn=yn=null,bs(e),t)for(e=0;e<t.length;e++)bs(t[e])}}function ac(e,t){return e(t)}function sc(){}var Jo=!1;function lc(e,t,n){if(Jo)return e(t,n);Jo=!0;try{return ac(e,t,n)}finally{Jo=!1,(yn!==null||xn!==null)&&(sc(),ic())}}function ar(e,t){var n=e.stateNode;if(n===null)return null;var r=Do(n);if(r===null)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(N(231,t,typeof n));return n}var Di=!1;if(ht)try{var Dn={};Object.defineProperty(Dn,"passive",{get:function(){Di=!0}}),window.addEventListener("test",Dn,Dn),window.removeEventListener("test",Dn,Dn)}catch{Di=!1}function Ad(e,t,n,r,o,i,a,c,l){var u=Array.prototype.slice.call(arguments,3);try{t.apply(n,u)}catch(g){this.onError(g)}}var Kn=!1,so=null,lo=!1,Ri=null,Vd={onError:function(e){Kn=!0,so=e}};function $d(e,t,n,r,o,i,a,c,l){Kn=!1,so=null,Ad.apply(Vd,arguments)}function qd(e,t,n,r,o,i,a,c,l){if($d.apply(this,arguments),Kn){if(Kn){var u=so;Kn=!1,so=null}else throw Error(N(198));lo||(lo=!0,Ri=u)}}function tn(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function cc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Cs(e){if(tn(e)!==e)throw Error(N(188))}function Fd(e){var t=e.alternate;if(!t){if(t=tn(e),t===null)throw Error(N(188));return t!==e?null:e}for(var n=e,r=t;;){var o=n.return;if(o===null)break;var i=o.alternate;if(i===null){if(r=o.return,r!==null){n=r;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===n)return Cs(o),e;if(i===r)return Cs(o),t;i=i.sibling}throw Error(N(188))}if(n.return!==r.return)n=o,r=i;else{for(var a=!1,c=o.child;c;){if(c===n){a=!0,n=o,r=i;break}if(c===r){a=!0,r=o,n=i;break}c=c.sibling}if(!a){for(c=i.child;c;){if(c===n){a=!0,n=i,r=o;break}if(c===r){a=!0,r=i,n=o;break}c=c.sibling}if(!a)throw Error(N(189))}}if(n.alternate!==r)throw Error(N(190))}if(n.tag!==3)throw Error(N(188));return n.stateNode.current===n?e:t}function uc(e){return e=Fd(e),e!==null?dc(e):null}function dc(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=dc(e);if(t!==null)return t;e=e.sibling}return null}var pc=Ve.unstable_scheduleCallback,Ns=Ve.unstable_cancelCallback,Bd=Ve.unstable_shouldYield,Qd=Ve.unstable_requestPaint,ce=Ve.unstable_now,Wd=Ve.unstable_getCurrentPriorityLevel,ja=Ve.unstable_ImmediatePriority,fc=Ve.unstable_UserBlockingPriority,co=Ve.unstable_NormalPriority,Hd=Ve.unstable_LowPriority,mc=Ve.unstable_IdlePriority,Po=null,at=null;function Gd(e){if(at&&typeof at.onCommitFiberRoot=="function")try{at.onCommitFiberRoot(Po,e,void 0,(e.current.flags&128)===128)}catch{}}var et=Math.clz32?Math.clz32:Yd,Kd=Math.log,Xd=Math.LN2;function Yd(e){return e>>>=0,e===0?32:31-(Kd(e)/Xd|0)|0}var Ir=64,Or=4194304;function Wn(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function uo(e,t){var n=e.pendingLanes;if(n===0)return 0;var r=0,o=e.suspendedLanes,i=e.pingedLanes,a=n&268435455;if(a!==0){var c=a&~o;c!==0?r=Wn(c):(i&=a,i!==0&&(r=Wn(i)))}else a=n&~o,a!==0?r=Wn(a):i!==0&&(r=Wn(i));if(r===0)return 0;if(t!==0&&t!==r&&!(t&o)&&(o=r&-r,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if(r&4&&(r|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=r;0<t;)n=31-et(t),o=1<<n,r|=e[n],t&=~o;return r}function Zd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var a=31-et(i),c=1<<a,l=o[a];l===-1?(!(c&n)||c&r)&&(o[a]=Zd(c,t)):l<=t&&(e.expiredLanes|=c),i&=~c}}function Ui(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function hc(){var e=Ir;return Ir<<=1,!(Ir&4194240)&&(Ir=64),e}function ei(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Cr(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-et(t),e[t]=n}function ep(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var r=e.eventTimes;for(e=e.expirationTimes;0<n;){var o=31-et(n),i=1<<o;t[o]=0,r[o]=-1,e[o]=-1,n&=~i}}function za(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-et(n),o=1<<r;o&t|e[r]&t&&(e[r]|=t),n&=~o}}var Y=0;function gc(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var vc,Ta,yc,xc,kc,Ai=!1,Mr=[],zt=null,Tt=null,Lt=null,sr=new Map,lr=new Map,Ct=[],tp="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Es(e,t){switch(e){case"focusin":case"focusout":zt=null;break;case"dragenter":case"dragleave":Tt=null;break;case"mouseover":case"mouseout":Lt=null;break;case"pointerover":case"pointerout":sr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":lr.delete(t.pointerId)}}function Rn(e,t,n,r,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[o]},t!==null&&(t=Er(t),t!==null&&Ta(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function np(e,t,n,r,o){switch(t){case"focusin":return zt=Rn(zt,e,t,n,r,o),!0;case"dragenter":return Tt=Rn(Tt,e,t,n,r,o),!0;case"mouseover":return Lt=Rn(Lt,e,t,n,r,o),!0;case"pointerover":var i=o.pointerId;return sr.set(i,Rn(sr.get(i)||null,e,t,n,r,o)),!0;case"gotpointercapture":return i=o.pointerId,lr.set(i,Rn(lr.get(i)||null,e,t,n,r,o)),!0}return!1}function wc(e){var t=Bt(e.target);if(t!==null){var n=tn(t);if(n!==null){if(t=n.tag,t===13){if(t=cc(n),t!==null){e.blockedOn=t,kc(e.priority,function(){yc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Gr(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=Vi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Oi=r,n.target.dispatchEvent(r),Oi=null}else return t=Er(n),t!==null&&Ta(t),e.blockedOn=n,!1;t.shift()}return!0}function _s(e,t,n){Gr(e)&&n.delete(t)}function rp(){Ai=!1,zt!==null&&Gr(zt)&&(zt=null),Tt!==null&&Gr(Tt)&&(Tt=null),Lt!==null&&Gr(Lt)&&(Lt=null),sr.forEach(_s),lr.forEach(_s)}function Un(e,t){e.blockedOn===t&&(e.blockedOn=null,Ai||(Ai=!0,Ve.unstable_scheduleCallback(Ve.unstable_NormalPriority,rp)))}function cr(e){function t(o){return Un(o,e)}if(0<Mr.length){Un(Mr[0],e);for(var n=1;n<Mr.length;n++){var r=Mr[n];r.blockedOn===e&&(r.blockedOn=null)}}for(zt!==null&&Un(zt,e),Tt!==null&&Un(Tt,e),Lt!==null&&Un(Lt,e),sr.forEach(t),lr.forEach(t),n=0;n<Ct.length;n++)r=Ct[n],r.blockedOn===e&&(r.blockedOn=null);for(;0<Ct.length&&(n=Ct[0],n.blockedOn===null);)wc(n),n.blockedOn===null&&Ct.shift()}var kn=xt.ReactCurrentBatchConfig,po=!0;function op(e,t,n,r){var o=Y,i=kn.transition;kn.transition=null;try{Y=1,La(e,t,n,r)}finally{Y=o,kn.transition=i}}function ip(e,t,n,r){var o=Y,i=kn.transition;kn.transition=null;try{Y=4,La(e,t,n,r)}finally{Y=o,kn.transition=i}}function La(e,t,n,r){if(po){var o=Vi(e,t,n,r);if(o===null)ui(e,t,r,fo,n),Es(e,r);else if(np(o,e,t,n,r))r.stopPropagation();else if(Es(e,r),t&4&&-1<tp.indexOf(e)){for(;o!==null;){var i=Er(o);if(i!==null&&vc(i),i=Vi(e,t,n,r),i===null&&ui(e,t,r,fo,n),i===o)break;o=i}o!==null&&r.stopPropagation()}else ui(e,t,r,null,n)}}var fo=null;function Vi(e,t,n,r){if(fo=null,e=_a(r),e=Bt(e),e!==null)if(t=tn(e),t===null)e=null;else if(n=t.tag,n===13){if(e=cc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return fo=e,null}function Sc(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Wd()){case ja:return 1;case fc:return 4;case co:case Hd:return 16;case mc:return 536870912;default:return 16}default:return 16}}var _t=null,Pa=null,Kr=null;function bc(){if(Kr)return Kr;var e,t=Pa,n=t.length,r,o="value"in _t?_t.value:_t.textContent,i=o.length;for(e=0;e<n&&t[e]===o[e];e++);var a=n-e;for(r=1;r<=a&&t[n-r]===o[i-r];r++);return Kr=o.slice(e,1<r?1-r:void 0)}function Xr(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Dr(){return!0}function js(){return!1}function qe(e){function t(n,r,o,i,a){this._reactName=n,this._targetInst=o,this.type=r,this.nativeEvent=i,this.target=a,this.currentTarget=null;for(var c in e)e.hasOwnProperty(c)&&(n=e[c],this[c]=n?n(i):i[c]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Dr:js,this.isPropagationStopped=js,this}return ae(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Dr)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Dr)},persist:function(){},isPersistent:Dr}),t}var Pn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ia=qe(Pn),Nr=ae({},Pn,{view:0,detail:0}),ap=qe(Nr),ti,ni,An,Io=ae({},Nr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Oa,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==An&&(An&&e.type==="mousemove"?(ti=e.screenX-An.screenX,ni=e.screenY-An.screenY):ni=ti=0,An=e),ti)},movementY:function(e){return"movementY"in e?e.movementY:ni}}),zs=qe(Io),sp=ae({},Io,{dataTransfer:0}),lp=qe(sp),cp=ae({},Nr,{relatedTarget:0}),ri=qe(cp),up=ae({},Pn,{animationName:0,elapsedTime:0,pseudoElement:0}),dp=qe(up),pp=ae({},Pn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),fp=qe(pp),mp=ae({},Pn,{data:0}),Ts=qe(mp),hp={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gp={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},vp={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function yp(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=vp[e])?!!t[e]:!1}function Oa(){return yp}var xp=ae({},Nr,{key:function(e){if(e.key){var t=hp[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Xr(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?gp[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Oa,charCode:function(e){return e.type==="keypress"?Xr(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Xr(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),kp=qe(xp),wp=ae({},Io,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ls=qe(wp),Sp=ae({},Nr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Oa}),bp=qe(Sp),Cp=ae({},Pn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Np=qe(Cp),Ep=ae({},Io,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),_p=qe(Ep),jp=[9,13,27,32],Ma=ht&&"CompositionEvent"in window,Xn=null;ht&&"documentMode"in document&&(Xn=document.documentMode);var zp=ht&&"TextEvent"in window&&!Xn,Cc=ht&&(!Ma||Xn&&8<Xn&&11>=Xn),Ps=" ",Is=!1;function Nc(e,t){switch(e){case"keyup":return jp.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ec(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var sn=!1;function Tp(e,t){switch(e){case"compositionend":return Ec(t);case"keypress":return t.which!==32?null:(Is=!0,Ps);case"textInput":return e=t.data,e===Ps&&Is?null:e;default:return null}}function Lp(e,t){if(sn)return e==="compositionend"||!Ma&&Nc(e,t)?(e=bc(),Kr=Pa=_t=null,sn=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Cc&&t.locale!=="ko"?null:t.data;default:return null}}var Pp={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Os(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Pp[e.type]:t==="textarea"}function _c(e,t,n,r){oc(r),t=mo(t,"onChange"),0<t.length&&(n=new Ia("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var Yn=null,ur=null;function Ip(e){Uc(e,0)}function Oo(e){var t=un(e);if(Yl(t))return e}function Op(e,t){if(e==="change")return t}var jc=!1;if(ht){var oi;if(ht){var ii="oninput"in document;if(!ii){var Ms=document.createElement("div");Ms.setAttribute("oninput","return;"),ii=typeof Ms.oninput=="function"}oi=ii}else oi=!1;jc=oi&&(!document.documentMode||9<document.documentMode)}function Ds(){Yn&&(Yn.detachEvent("onpropertychange",zc),ur=Yn=null)}function zc(e){if(e.propertyName==="value"&&Oo(ur)){var t=[];_c(t,ur,e,_a(e)),lc(Ip,t)}}function Mp(e,t,n){e==="focusin"?(Ds(),Yn=t,ur=n,Yn.attachEvent("onpropertychange",zc)):e==="focusout"&&Ds()}function Dp(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Oo(ur)}function Rp(e,t){if(e==="click")return Oo(t)}function Up(e,t){if(e==="input"||e==="change")return Oo(t)}function Ap(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var nt=typeof Object.is=="function"?Object.is:Ap;function dr(e,t){if(nt(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var o=n[r];if(!Si.call(t,o)||!nt(e[o],t[o]))return!1}return!0}function Rs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Us(e,t){var n=Rs(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Rs(n)}}function Tc(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Tc(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Lc(){for(var e=window,t=ao();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ao(e.document)}return t}function Da(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Vp(e){var t=Lc(),n=e.focusedElem,r=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&Tc(n.ownerDocument.documentElement,n)){if(r!==null&&Da(n)){if(t=r.start,e=r.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=n.textContent.length,i=Math.min(r.start,o);r=r.end===void 0?i:Math.min(r.end,o),!e.extend&&i>r&&(o=r,r=i,i=o),o=Us(n,i);var a=Us(n,r);o&&a&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==a.node||e.focusOffset!==a.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>r?(e.addRange(t),e.extend(a.node,a.offset)):(t.setEnd(a.node,a.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var $p=ht&&"documentMode"in document&&11>=document.documentMode,ln=null,$i=null,Zn=null,qi=!1;function As(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;qi||ln==null||ln!==ao(r)||(r=ln,"selectionStart"in r&&Da(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Zn&&dr(Zn,r)||(Zn=r,r=mo($i,"onSelect"),0<r.length&&(t=new Ia("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=ln)))}function Rr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var cn={animationend:Rr("Animation","AnimationEnd"),animationiteration:Rr("Animation","AnimationIteration"),animationstart:Rr("Animation","AnimationStart"),transitionend:Rr("Transition","TransitionEnd")},ai={},Pc={};ht&&(Pc=document.createElement("div").style,"AnimationEvent"in window||(delete cn.animationend.animation,delete cn.animationiteration.animation,delete cn.animationstart.animation),"TransitionEvent"in window||delete cn.transitionend.transition);function Mo(e){if(ai[e])return ai[e];if(!cn[e])return e;var t=cn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Pc)return ai[e]=t[n];return e}var Ic=Mo("animationend"),Oc=Mo("animationiteration"),Mc=Mo("animationstart"),Dc=Mo("transitionend"),Rc=new Map,Vs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function At(e,t){Rc.set(e,t),en(t,[e])}for(var si=0;si<Vs.length;si++){var li=Vs[si],qp=li.toLowerCase(),Fp=li[0].toUpperCase()+li.slice(1);At(qp,"on"+Fp)}At(Ic,"onAnimationEnd");At(Oc,"onAnimationIteration");At(Mc,"onAnimationStart");At("dblclick","onDoubleClick");At("focusin","onFocus");At("focusout","onBlur");At(Dc,"onTransitionEnd");bn("onMouseEnter",["mouseout","mouseover"]);bn("onMouseLeave",["mouseout","mouseover"]);bn("onPointerEnter",["pointerout","pointerover"]);bn("onPointerLeave",["pointerout","pointerover"]);en("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));en("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));en("onBeforeInput",["compositionend","keypress","textInput","paste"]);en("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));en("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));en("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Hn="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Bp=new Set("cancel close invalid load scroll toggle".split(" ").concat(Hn));function $s(e,t,n){var r=e.type||"unknown-event";e.currentTarget=n,qd(r,t,void 0,e),e.currentTarget=null}function Uc(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var r=e[n],o=r.event;r=r.listeners;e:{var i=void 0;if(t)for(var a=r.length-1;0<=a;a--){var c=r[a],l=c.instance,u=c.currentTarget;if(c=c.listener,l!==i&&o.isPropagationStopped())break e;$s(o,c,u),i=l}else for(a=0;a<r.length;a++){if(c=r[a],l=c.instance,u=c.currentTarget,c=c.listener,l!==i&&o.isPropagationStopped())break e;$s(o,c,u),i=l}}}if(lo)throw e=Ri,lo=!1,Ri=null,e}function te(e,t){var n=t[Hi];n===void 0&&(n=t[Hi]=new Set);var r=e+"__bubble";n.has(r)||(Ac(t,e,2,!1),n.add(r))}function ci(e,t,n){var r=0;t&&(r|=4),Ac(n,e,r,t)}var Ur="_reactListening"+Math.random().toString(36).slice(2);function pr(e){if(!e[Ur]){e[Ur]=!0,Wl.forEach(function(n){n!=="selectionchange"&&(Bp.has(n)||ci(n,!1,e),ci(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ur]||(t[Ur]=!0,ci("selectionchange",!1,t))}}function Ac(e,t,n,r){switch(Sc(t)){case 1:var o=op;break;case 4:o=ip;break;default:o=La}n=o.bind(null,t,n,e),o=void 0,!Di||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),r?o!==void 0?e.addEventListener(t,n,{capture:!0,passive:o}):e.addEventListener(t,n,!0):o!==void 0?e.addEventListener(t,n,{passive:o}):e.addEventListener(t,n,!1)}function ui(e,t,n,r,o){var i=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var a=r.tag;if(a===3||a===4){var c=r.stateNode.containerInfo;if(c===o||c.nodeType===8&&c.parentNode===o)break;if(a===4)for(a=r.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===o||l.nodeType===8&&l.parentNode===o))return;a=a.return}for(;c!==null;){if(a=Bt(c),a===null)return;if(l=a.tag,l===5||l===6){r=i=a;continue e}c=c.parentNode}}r=r.return}lc(function(){var u=i,g=_a(n),f=[];e:{var m=Rc.get(e);if(m!==void 0){var x=Ia,w=e;switch(e){case"keypress":if(Xr(n)===0)break e;case"keydown":case"keyup":x=kp;break;case"focusin":w="focus",x=ri;break;case"focusout":w="blur",x=ri;break;case"beforeblur":case"afterblur":x=ri;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":x=zs;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":x=lp;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":x=bp;break;case Ic:case Oc:case Mc:x=dp;break;case Dc:x=Np;break;case"scroll":x=ap;break;case"wheel":x=_p;break;case"copy":case"cut":case"paste":x=fp;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":x=Ls}var k=(t&4)!==0,U=!k&&e==="scroll",p=k?m!==null?m+"Capture":null:m;k=[];for(var d=u,h;d!==null;){h=d;var v=h.stateNode;if(h.tag===5&&v!==null&&(h=v,p!==null&&(v=ar(d,p),v!=null&&k.push(fr(d,v,h)))),U)break;d=d.return}0<k.length&&(m=new x(m,w,null,n,g),f.push({event:m,listeners:k}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",x=e==="mouseout"||e==="pointerout",m&&n!==Oi&&(w=n.relatedTarget||n.fromElement)&&(Bt(w)||w[gt]))break e;if((x||m)&&(m=g.window===g?g:(m=g.ownerDocument)?m.defaultView||m.parentWindow:window,x?(w=n.relatedTarget||n.toElement,x=u,w=w?Bt(w):null,w!==null&&(U=tn(w),w!==U||w.tag!==5&&w.tag!==6)&&(w=null)):(x=null,w=u),x!==w)){if(k=zs,v="onMouseLeave",p="onMouseEnter",d="mouse",(e==="pointerout"||e==="pointerover")&&(k=Ls,v="onPointerLeave",p="onPointerEnter",d="pointer"),U=x==null?m:un(x),h=w==null?m:un(w),m=new k(v,d+"leave",x,n,g),m.target=U,m.relatedTarget=h,v=null,Bt(g)===u&&(k=new k(p,d+"enter",w,n,g),k.target=h,k.relatedTarget=U,v=k),U=v,x&&w)t:{for(k=x,p=w,d=0,h=k;h;h=rn(h))d++;for(h=0,v=p;v;v=rn(v))h++;for(;0<d-h;)k=rn(k),d--;for(;0<h-d;)p=rn(p),h--;for(;d--;){if(k===p||p!==null&&k===p.alternate)break t;k=rn(k),p=rn(p)}k=null}else k=null;x!==null&&qs(f,m,x,k,!1),w!==null&&U!==null&&qs(f,U,w,k,!0)}}e:{if(m=u?un(u):window,x=m.nodeName&&m.nodeName.toLowerCase(),x==="select"||x==="input"&&m.type==="file")var _=Op;else if(Os(m))if(jc)_=Up;else{_=Dp;var P=Mp}else(x=m.nodeName)&&x.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(_=Rp);if(_&&(_=_(e,u))){_c(f,_,n,g);break e}P&&P(e,m,u),e==="focusout"&&(P=m._wrapperState)&&P.controlled&&m.type==="number"&&zi(m,"number",m.value)}switch(P=u?un(u):window,e){case"focusin":(Os(P)||P.contentEditable==="true")&&(ln=P,$i=u,Zn=null);break;case"focusout":Zn=$i=ln=null;break;case"mousedown":qi=!0;break;case"contextmenu":case"mouseup":case"dragend":qi=!1,As(f,n,g);break;case"selectionchange":if($p)break;case"keydown":case"keyup":As(f,n,g)}var z;if(Ma)e:{switch(e){case"compositionstart":var L="onCompositionStart";break e;case"compositionend":L="onCompositionEnd";break e;case"compositionupdate":L="onCompositionUpdate";break e}L=void 0}else sn?Nc(e,n)&&(L="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(L="onCompositionStart");L&&(Cc&&n.locale!=="ko"&&(sn||L!=="onCompositionStart"?L==="onCompositionEnd"&&sn&&(z=bc()):(_t=g,Pa="value"in _t?_t.value:_t.textContent,sn=!0)),P=mo(u,L),0<P.length&&(L=new Ts(L,e,null,n,g),f.push({event:L,listeners:P}),z?L.data=z:(z=Ec(n),z!==null&&(L.data=z)))),(z=zp?Tp(e,n):Lp(e,n))&&(u=mo(u,"onBeforeInput"),0<u.length&&(g=new Ts("onBeforeInput","beforeinput",null,n,g),f.push({event:g,listeners:u}),g.data=z))}Uc(f,t)})}function fr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function mo(e,t){for(var n=t+"Capture",r=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=ar(e,n),i!=null&&r.unshift(fr(e,i,o)),i=ar(e,t),i!=null&&r.push(fr(e,i,o))),e=e.return}return r}function rn(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function qs(e,t,n,r,o){for(var i=t._reactName,a=[];n!==null&&n!==r;){var c=n,l=c.alternate,u=c.stateNode;if(l!==null&&l===r)break;c.tag===5&&u!==null&&(c=u,o?(l=ar(n,i),l!=null&&a.unshift(fr(n,l,c))):o||(l=ar(n,i),l!=null&&a.push(fr(n,l,c)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var Qp=/\r\n?/g,Wp=/\u0000|\uFFFD/g;function Fs(e){return(typeof e=="string"?e:""+e).replace(Qp,`
`).replace(Wp,"")}function Ar(e,t,n){if(t=Fs(t),Fs(e)!==t&&n)throw Error(N(425))}function ho(){}var Fi=null,Bi=null;function Qi(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wi=typeof setTimeout=="function"?setTimeout:void 0,Hp=typeof clearTimeout=="function"?clearTimeout:void 0,Bs=typeof Promise=="function"?Promise:void 0,Gp=typeof queueMicrotask=="function"?queueMicrotask:typeof Bs<"u"?function(e){return Bs.resolve(null).then(e).catch(Kp)}:Wi;function Kp(e){setTimeout(function(){throw e})}function di(e,t){var n=t,r=0;do{var o=n.nextSibling;if(e.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(r===0){e.removeChild(o),cr(t);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=o}while(n);cr(t)}function Pt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Qs(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var In=Math.random().toString(36).slice(2),it="__reactFiber$"+In,mr="__reactProps$"+In,gt="__reactContainer$"+In,Hi="__reactEvents$"+In,Xp="__reactListeners$"+In,Yp="__reactHandles$"+In;function Bt(e){var t=e[it];if(t)return t;for(var n=e.parentNode;n;){if(t=n[gt]||n[it]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=Qs(e);e!==null;){if(n=e[it])return n;e=Qs(e)}return t}e=n,n=e.parentNode}return null}function Er(e){return e=e[it]||e[gt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function un(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(N(33))}function Do(e){return e[mr]||null}var Gi=[],dn=-1;function Vt(e){return{current:e}}function ne(e){0>dn||(e.current=Gi[dn],Gi[dn]=null,dn--)}function ee(e,t){dn++,Gi[dn]=e.current,e.current=t}var Ut={},Ne=Vt(Ut),Ie=Vt(!1),Kt=Ut;function Cn(e,t){var n=e.type.contextTypes;if(!n)return Ut;var r=e.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===t)return r.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in n)o[i]=t[i];return r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Oe(e){return e=e.childContextTypes,e!=null}function go(){ne(Ie),ne(Ne)}function Ws(e,t,n){if(Ne.current!==Ut)throw Error(N(168));ee(Ne,t),ee(Ie,n)}function Vc(e,t,n){var r=e.stateNode;if(t=t.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var o in r)if(!(o in t))throw Error(N(108,Md(e)||"Unknown",o));return ae({},n,r)}function vo(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ut,Kt=Ne.current,ee(Ne,e),ee(Ie,Ie.current),!0}function Hs(e,t,n){var r=e.stateNode;if(!r)throw Error(N(169));n?(e=Vc(e,t,Kt),r.__reactInternalMemoizedMergedChildContext=e,ne(Ie),ne(Ne),ee(Ne,e)):ne(Ie),ee(Ie,n)}var dt=null,Ro=!1,pi=!1;function $c(e){dt===null?dt=[e]:dt.push(e)}function Zp(e){Ro=!0,$c(e)}function $t(){if(!pi&&dt!==null){pi=!0;var e=0,t=Y;try{var n=dt;for(Y=1;e<n.length;e++){var r=n[e];do r=r(!0);while(r!==null)}dt=null,Ro=!1}catch(o){throw dt!==null&&(dt=dt.slice(e+1)),pc(ja,$t),o}finally{Y=t,pi=!1}}return null}var pn=[],fn=0,yo=null,xo=0,Be=[],Qe=0,Xt=null,pt=1,ft="";function qt(e,t){pn[fn++]=xo,pn[fn++]=yo,yo=e,xo=t}function qc(e,t,n){Be[Qe++]=pt,Be[Qe++]=ft,Be[Qe++]=Xt,Xt=e;var r=pt;e=ft;var o=32-et(r)-1;r&=~(1<<o),n+=1;var i=32-et(t)+o;if(30<i){var a=o-o%5;i=(r&(1<<a)-1).toString(32),r>>=a,o-=a,pt=1<<32-et(t)+o|n<<o|r,ft=i+e}else pt=1<<i|n<<o|r,ft=e}function Ra(e){e.return!==null&&(qt(e,1),qc(e,1,0))}function Ua(e){for(;e===yo;)yo=pn[--fn],pn[fn]=null,xo=pn[--fn],pn[fn]=null;for(;e===Xt;)Xt=Be[--Qe],Be[Qe]=null,ft=Be[--Qe],Be[Qe]=null,pt=Be[--Qe],Be[Qe]=null}var Ue=null,Re=null,re=!1,Je=null;function Fc(e,t){var n=We(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Gs(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ue=e,Re=Pt(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ue=e,Re=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Xt!==null?{id:pt,overflow:ft}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=We(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ue=e,Re=null,!0):!1;default:return!1}}function Ki(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Xi(e){if(re){var t=Re;if(t){var n=t;if(!Gs(e,t)){if(Ki(e))throw Error(N(418));t=Pt(n.nextSibling);var r=Ue;t&&Gs(e,t)?Fc(r,n):(e.flags=e.flags&-4097|2,re=!1,Ue=e)}}else{if(Ki(e))throw Error(N(418));e.flags=e.flags&-4097|2,re=!1,Ue=e}}}function Ks(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ue=e}function Vr(e){if(e!==Ue)return!1;if(!re)return Ks(e),re=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Qi(e.type,e.memoizedProps)),t&&(t=Re)){if(Ki(e))throw Bc(),Error(N(418));for(;t;)Fc(e,t),t=Pt(t.nextSibling)}if(Ks(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){Re=Pt(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}Re=null}}else Re=Ue?Pt(e.stateNode.nextSibling):null;return!0}function Bc(){for(var e=Re;e;)e=Pt(e.nextSibling)}function Nn(){Re=Ue=null,re=!1}function Aa(e){Je===null?Je=[e]:Je.push(e)}var Jp=xt.ReactCurrentBatchConfig;function Vn(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(N(309));var r=n.stateNode}if(!r)throw Error(N(147,e));var o=r,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(a){var c=o.refs;a===null?delete c[i]:c[i]=a},t._stringRef=i,t)}if(typeof e!="string")throw Error(N(284));if(!n._owner)throw Error(N(290,e))}return e}function $r(e,t){throw e=Object.prototype.toString.call(t),Error(N(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Xs(e){var t=e._init;return t(e._payload)}function Qc(e){function t(p,d){if(e){var h=p.deletions;h===null?(p.deletions=[d],p.flags|=16):h.push(d)}}function n(p,d){if(!e)return null;for(;d!==null;)t(p,d),d=d.sibling;return null}function r(p,d){for(p=new Map;d!==null;)d.key!==null?p.set(d.key,d):p.set(d.index,d),d=d.sibling;return p}function o(p,d){return p=Dt(p,d),p.index=0,p.sibling=null,p}function i(p,d,h){return p.index=h,e?(h=p.alternate,h!==null?(h=h.index,h<d?(p.flags|=2,d):h):(p.flags|=2,d)):(p.flags|=1048576,d)}function a(p){return e&&p.alternate===null&&(p.flags|=2),p}function c(p,d,h,v){return d===null||d.tag!==6?(d=xi(h,p.mode,v),d.return=p,d):(d=o(d,h),d.return=p,d)}function l(p,d,h,v){var _=h.type;return _===an?g(p,d,h.props.children,v,h.key):d!==null&&(d.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===St&&Xs(_)===d.type)?(v=o(d,h.props),v.ref=Vn(p,d,h),v.return=p,v):(v=ro(h.type,h.key,h.props,null,p.mode,v),v.ref=Vn(p,d,h),v.return=p,v)}function u(p,d,h,v){return d===null||d.tag!==4||d.stateNode.containerInfo!==h.containerInfo||d.stateNode.implementation!==h.implementation?(d=ki(h,p.mode,v),d.return=p,d):(d=o(d,h.children||[]),d.return=p,d)}function g(p,d,h,v,_){return d===null||d.tag!==7?(d=Gt(h,p.mode,v,_),d.return=p,d):(d=o(d,h),d.return=p,d)}function f(p,d,h){if(typeof d=="string"&&d!==""||typeof d=="number")return d=xi(""+d,p.mode,h),d.return=p,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Tr:return h=ro(d.type,d.key,d.props,null,p.mode,h),h.ref=Vn(p,null,d),h.return=p,h;case on:return d=ki(d,p.mode,h),d.return=p,d;case St:var v=d._init;return f(p,v(d._payload),h)}if(Qn(d)||Mn(d))return d=Gt(d,p.mode,h,null),d.return=p,d;$r(p,d)}return null}function m(p,d,h,v){var _=d!==null?d.key:null;if(typeof h=="string"&&h!==""||typeof h=="number")return _!==null?null:c(p,d,""+h,v);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Tr:return h.key===_?l(p,d,h,v):null;case on:return h.key===_?u(p,d,h,v):null;case St:return _=h._init,m(p,d,_(h._payload),v)}if(Qn(h)||Mn(h))return _!==null?null:g(p,d,h,v,null);$r(p,h)}return null}function x(p,d,h,v,_){if(typeof v=="string"&&v!==""||typeof v=="number")return p=p.get(h)||null,c(d,p,""+v,_);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Tr:return p=p.get(v.key===null?h:v.key)||null,l(d,p,v,_);case on:return p=p.get(v.key===null?h:v.key)||null,u(d,p,v,_);case St:var P=v._init;return x(p,d,h,P(v._payload),_)}if(Qn(v)||Mn(v))return p=p.get(h)||null,g(d,p,v,_,null);$r(d,v)}return null}function w(p,d,h,v){for(var _=null,P=null,z=d,L=d=0,q=null;z!==null&&L<h.length;L++){z.index>L?(q=z,z=null):q=z.sibling;var D=m(p,z,h[L],v);if(D===null){z===null&&(z=q);break}e&&z&&D.alternate===null&&t(p,z),d=i(D,d,L),P===null?_=D:P.sibling=D,P=D,z=q}if(L===h.length)return n(p,z),re&&qt(p,L),_;if(z===null){for(;L<h.length;L++)z=f(p,h[L],v),z!==null&&(d=i(z,d,L),P===null?_=z:P.sibling=z,P=z);return re&&qt(p,L),_}for(z=r(p,z);L<h.length;L++)q=x(z,p,L,h[L],v),q!==null&&(e&&q.alternate!==null&&z.delete(q.key===null?L:q.key),d=i(q,d,L),P===null?_=q:P.sibling=q,P=q);return e&&z.forEach(function(K){return t(p,K)}),re&&qt(p,L),_}function k(p,d,h,v){var _=Mn(h);if(typeof _!="function")throw Error(N(150));if(h=_.call(h),h==null)throw Error(N(151));for(var P=_=null,z=d,L=d=0,q=null,D=h.next();z!==null&&!D.done;L++,D=h.next()){z.index>L?(q=z,z=null):q=z.sibling;var K=m(p,z,D.value,v);if(K===null){z===null&&(z=q);break}e&&z&&K.alternate===null&&t(p,z),d=i(K,d,L),P===null?_=K:P.sibling=K,P=K,z=q}if(D.done)return n(p,z),re&&qt(p,L),_;if(z===null){for(;!D.done;L++,D=h.next())D=f(p,D.value,v),D!==null&&(d=i(D,d,L),P===null?_=D:P.sibling=D,P=D);return re&&qt(p,L),_}for(z=r(p,z);!D.done;L++,D=h.next())D=x(z,p,L,D.value,v),D!==null&&(e&&D.alternate!==null&&z.delete(D.key===null?L:D.key),d=i(D,d,L),P===null?_=D:P.sibling=D,P=D);return e&&z.forEach(function(G){return t(p,G)}),re&&qt(p,L),_}function U(p,d,h,v){if(typeof h=="object"&&h!==null&&h.type===an&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Tr:e:{for(var _=h.key,P=d;P!==null;){if(P.key===_){if(_=h.type,_===an){if(P.tag===7){n(p,P.sibling),d=o(P,h.props.children),d.return=p,p=d;break e}}else if(P.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===St&&Xs(_)===P.type){n(p,P.sibling),d=o(P,h.props),d.ref=Vn(p,P,h),d.return=p,p=d;break e}n(p,P);break}else t(p,P);P=P.sibling}h.type===an?(d=Gt(h.props.children,p.mode,v,h.key),d.return=p,p=d):(v=ro(h.type,h.key,h.props,null,p.mode,v),v.ref=Vn(p,d,h),v.return=p,p=v)}return a(p);case on:e:{for(P=h.key;d!==null;){if(d.key===P)if(d.tag===4&&d.stateNode.containerInfo===h.containerInfo&&d.stateNode.implementation===h.implementation){n(p,d.sibling),d=o(d,h.children||[]),d.return=p,p=d;break e}else{n(p,d);break}else t(p,d);d=d.sibling}d=ki(h,p.mode,v),d.return=p,p=d}return a(p);case St:return P=h._init,U(p,d,P(h._payload),v)}if(Qn(h))return w(p,d,h,v);if(Mn(h))return k(p,d,h,v);$r(p,h)}return typeof h=="string"&&h!==""||typeof h=="number"?(h=""+h,d!==null&&d.tag===6?(n(p,d.sibling),d=o(d,h),d.return=p,p=d):(n(p,d),d=xi(h,p.mode,v),d.return=p,p=d),a(p)):n(p,d)}return U}var En=Qc(!0),Wc=Qc(!1),ko=Vt(null),wo=null,mn=null,Va=null;function $a(){Va=mn=wo=null}function qa(e){var t=ko.current;ne(ko),e._currentValue=t}function Yi(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,r!==null&&(r.childLanes|=t)):r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function wn(e,t){wo=e,Va=mn=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Pe=!0),e.firstContext=null)}function Ge(e){var t=e._currentValue;if(Va!==e)if(e={context:e,memoizedValue:t,next:null},mn===null){if(wo===null)throw Error(N(308));mn=e,wo.dependencies={lanes:0,firstContext:e}}else mn=mn.next=e;return t}var Qt=null;function Fa(e){Qt===null?Qt=[e]:Qt.push(e)}function Hc(e,t,n,r){var o=t.interleaved;return o===null?(n.next=n,Fa(t)):(n.next=o.next,o.next=n),t.interleaved=n,vt(e,r)}function vt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var bt=!1;function Ba(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Gc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function mt(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function It(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,H&2){var o=r.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),r.pending=t,vt(e,n)}return o=r.interleaved,o===null?(t.next=t,Fa(r)):(t.next=o.next,o.next=t),r.interleaved=t,vt(e,n)}function Yr(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,za(e,n)}}function Ys(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var o=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?o=i=a:i=i.next=a,n=n.next}while(n!==null);i===null?o=i=t:i=i.next=t}else o=i=t;n={baseState:r.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:r.shared,effects:r.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function So(e,t,n,r){var o=e.updateQueue;bt=!1;var i=o.firstBaseUpdate,a=o.lastBaseUpdate,c=o.shared.pending;if(c!==null){o.shared.pending=null;var l=c,u=l.next;l.next=null,a===null?i=u:a.next=u,a=l;var g=e.alternate;g!==null&&(g=g.updateQueue,c=g.lastBaseUpdate,c!==a&&(c===null?g.firstBaseUpdate=u:c.next=u,g.lastBaseUpdate=l))}if(i!==null){var f=o.baseState;a=0,g=u=l=null,c=i;do{var m=c.lane,x=c.eventTime;if((r&m)===m){g!==null&&(g=g.next={eventTime:x,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});e:{var w=e,k=c;switch(m=t,x=n,k.tag){case 1:if(w=k.payload,typeof w=="function"){f=w.call(x,f,m);break e}f=w;break e;case 3:w.flags=w.flags&-65537|128;case 0:if(w=k.payload,m=typeof w=="function"?w.call(x,f,m):w,m==null)break e;f=ae({},f,m);break e;case 2:bt=!0}}c.callback!==null&&c.lane!==0&&(e.flags|=64,m=o.effects,m===null?o.effects=[c]:m.push(c))}else x={eventTime:x,lane:m,tag:c.tag,payload:c.payload,callback:c.callback,next:null},g===null?(u=g=x,l=f):g=g.next=x,a|=m;if(c=c.next,c===null){if(c=o.shared.pending,c===null)break;m=c,c=m.next,m.next=null,o.lastBaseUpdate=m,o.shared.pending=null}}while(!0);if(g===null&&(l=f),o.baseState=l,o.firstBaseUpdate=u,o.lastBaseUpdate=g,t=o.shared.interleaved,t!==null){o=t;do a|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);Zt|=a,e.lanes=a,e.memoizedState=f}}function Zs(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var r=e[t],o=r.callback;if(o!==null){if(r.callback=null,r=n,typeof o!="function")throw Error(N(191,o));o.call(r)}}}var _r={},st=Vt(_r),hr=Vt(_r),gr=Vt(_r);function Wt(e){if(e===_r)throw Error(N(174));return e}function Qa(e,t){switch(ee(gr,t),ee(hr,e),ee(st,_r),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Li(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Li(t,e)}ne(st),ee(st,t)}function _n(){ne(st),ne(hr),ne(gr)}function Kc(e){Wt(gr.current);var t=Wt(st.current),n=Li(t,e.type);t!==n&&(ee(hr,e),ee(st,n))}function Wa(e){hr.current===e&&(ne(st),ne(hr))}var oe=Vt(0);function bo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var fi=[];function Ha(){for(var e=0;e<fi.length;e++)fi[e]._workInProgressVersionPrimary=null;fi.length=0}var Zr=xt.ReactCurrentDispatcher,mi=xt.ReactCurrentBatchConfig,Yt=0,ie=null,pe=null,he=null,Co=!1,Jn=!1,vr=0,ef=0;function Se(){throw Error(N(321))}function Ga(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!nt(e[n],t[n]))return!1;return!0}function Ka(e,t,n,r,o,i){if(Yt=i,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Zr.current=e===null||e.memoizedState===null?of:af,e=n(r,o),Jn){i=0;do{if(Jn=!1,vr=0,25<=i)throw Error(N(301));i+=1,he=pe=null,t.updateQueue=null,Zr.current=sf,e=n(r,o)}while(Jn)}if(Zr.current=No,t=pe!==null&&pe.next!==null,Yt=0,he=pe=ie=null,Co=!1,t)throw Error(N(300));return e}function Xa(){var e=vr!==0;return vr=0,e}function ot(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return he===null?ie.memoizedState=he=e:he=he.next=e,he}function Ke(){if(pe===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=pe.next;var t=he===null?ie.memoizedState:he.next;if(t!==null)he=t,pe=e;else{if(e===null)throw Error(N(310));pe=e,e={memoizedState:pe.memoizedState,baseState:pe.baseState,baseQueue:pe.baseQueue,queue:pe.queue,next:null},he===null?ie.memoizedState=he=e:he=he.next=e}return he}function yr(e,t){return typeof t=="function"?t(e):t}function hi(e){var t=Ke(),n=t.queue;if(n===null)throw Error(N(311));n.lastRenderedReducer=e;var r=pe,o=r.baseQueue,i=n.pending;if(i!==null){if(o!==null){var a=o.next;o.next=i.next,i.next=a}r.baseQueue=o=i,n.pending=null}if(o!==null){i=o.next,r=r.baseState;var c=a=null,l=null,u=i;do{var g=u.lane;if((Yt&g)===g)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:e(r,u.action);else{var f={lane:g,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(c=l=f,a=r):l=l.next=f,ie.lanes|=g,Zt|=g}u=u.next}while(u!==null&&u!==i);l===null?a=r:l.next=c,nt(r,t.memoizedState)||(Pe=!0),t.memoizedState=r,t.baseState=a,t.baseQueue=l,n.lastRenderedState=r}if(e=n.interleaved,e!==null){o=e;do i=o.lane,ie.lanes|=i,Zt|=i,o=o.next;while(o!==e)}else o===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function gi(e){var t=Ke(),n=t.queue;if(n===null)throw Error(N(311));n.lastRenderedReducer=e;var r=n.dispatch,o=n.pending,i=t.memoizedState;if(o!==null){n.pending=null;var a=o=o.next;do i=e(i,a.action),a=a.next;while(a!==o);nt(i,t.memoizedState)||(Pe=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Xc(){}function Yc(e,t){var n=ie,r=Ke(),o=t(),i=!nt(r.memoizedState,o);if(i&&(r.memoizedState=o,Pe=!0),r=r.queue,Ya(eu.bind(null,n,r,e),[e]),r.getSnapshot!==t||i||he!==null&&he.memoizedState.tag&1){if(n.flags|=2048,xr(9,Jc.bind(null,n,r,o,t),void 0,null),ge===null)throw Error(N(349));Yt&30||Zc(n,t,o)}return o}function Zc(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=ie.updateQueue,t===null?(t={lastEffect:null,stores:null},ie.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Jc(e,t,n,r){t.value=n,t.getSnapshot=r,tu(t)&&nu(e)}function eu(e,t,n){return n(function(){tu(t)&&nu(e)})}function tu(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!nt(e,n)}catch{return!0}}function nu(e){var t=vt(e,1);t!==null&&tt(t,e,1,-1)}function Js(e){var t=ot();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:yr,lastRenderedState:e},t.queue=e,e=e.dispatch=rf.bind(null,ie,e),[t.memoizedState,e]}function xr(e,t,n,r){return e={tag:e,create:t,destroy:n,deps:r,next:null},t=ie.updateQueue,t===null?(t={lastEffect:null,stores:null},ie.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e)),e}function ru(){return Ke().memoizedState}function Jr(e,t,n,r){var o=ot();ie.flags|=e,o.memoizedState=xr(1|t,n,void 0,r===void 0?null:r)}function Uo(e,t,n,r){var o=Ke();r=r===void 0?null:r;var i=void 0;if(pe!==null){var a=pe.memoizedState;if(i=a.destroy,r!==null&&Ga(r,a.deps)){o.memoizedState=xr(t,n,i,r);return}}ie.flags|=e,o.memoizedState=xr(1|t,n,i,r)}function el(e,t){return Jr(8390656,8,e,t)}function Ya(e,t){return Uo(2048,8,e,t)}function ou(e,t){return Uo(4,2,e,t)}function iu(e,t){return Uo(4,4,e,t)}function au(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function su(e,t,n){return n=n!=null?n.concat([e]):null,Uo(4,4,au.bind(null,t,e),n)}function Za(){}function lu(e,t){var n=Ke();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ga(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function cu(e,t){var n=Ke();t=t===void 0?null:t;var r=n.memoizedState;return r!==null&&t!==null&&Ga(t,r[1])?r[0]:(e=e(),n.memoizedState=[e,t],e)}function uu(e,t,n){return Yt&21?(nt(n,t)||(n=hc(),ie.lanes|=n,Zt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Pe=!0),e.memoizedState=n)}function tf(e,t){var n=Y;Y=n!==0&&4>n?n:4,e(!0);var r=mi.transition;mi.transition={};try{e(!1),t()}finally{Y=n,mi.transition=r}}function du(){return Ke().memoizedState}function nf(e,t,n){var r=Mt(e);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},pu(e))fu(t,n);else if(n=Hc(e,t,n,r),n!==null){var o=je();tt(n,e,r,o),mu(n,t,r)}}function rf(e,t,n){var r=Mt(e),o={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(pu(e))fu(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var a=t.lastRenderedState,c=i(a,n);if(o.hasEagerState=!0,o.eagerState=c,nt(c,a)){var l=t.interleaved;l===null?(o.next=o,Fa(t)):(o.next=l.next,l.next=o),t.interleaved=o;return}}catch{}finally{}n=Hc(e,t,o,r),n!==null&&(o=je(),tt(n,e,r,o),mu(n,t,r))}}function pu(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function fu(e,t){Jn=Co=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function mu(e,t,n){if(n&4194240){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,za(e,n)}}var No={readContext:Ge,useCallback:Se,useContext:Se,useEffect:Se,useImperativeHandle:Se,useInsertionEffect:Se,useLayoutEffect:Se,useMemo:Se,useReducer:Se,useRef:Se,useState:Se,useDebugValue:Se,useDeferredValue:Se,useTransition:Se,useMutableSource:Se,useSyncExternalStore:Se,useId:Se,unstable_isNewReconciler:!1},of={readContext:Ge,useCallback:function(e,t){return ot().memoizedState=[e,t===void 0?null:t],e},useContext:Ge,useEffect:el,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Jr(4194308,4,au.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Jr(4194308,4,e,t)},useInsertionEffect:function(e,t){return Jr(4,2,e,t)},useMemo:function(e,t){var n=ot();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var r=ot();return t=n!==void 0?n(t):t,r.memoizedState=r.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},r.queue=e,e=e.dispatch=nf.bind(null,ie,e),[r.memoizedState,e]},useRef:function(e){var t=ot();return e={current:e},t.memoizedState=e},useState:Js,useDebugValue:Za,useDeferredValue:function(e){return ot().memoizedState=e},useTransition:function(){var e=Js(!1),t=e[0];return e=tf.bind(null,e[1]),ot().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var r=ie,o=ot();if(re){if(n===void 0)throw Error(N(407));n=n()}else{if(n=t(),ge===null)throw Error(N(349));Yt&30||Zc(r,t,n)}o.memoizedState=n;var i={value:n,getSnapshot:t};return o.queue=i,el(eu.bind(null,r,i,e),[e]),r.flags|=2048,xr(9,Jc.bind(null,r,i,n,t),void 0,null),n},useId:function(){var e=ot(),t=ge.identifierPrefix;if(re){var n=ft,r=pt;n=(r&~(1<<32-et(r)-1)).toString(32)+n,t=":"+t+"R"+n,n=vr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=ef++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},af={readContext:Ge,useCallback:lu,useContext:Ge,useEffect:Ya,useImperativeHandle:su,useInsertionEffect:ou,useLayoutEffect:iu,useMemo:cu,useReducer:hi,useRef:ru,useState:function(){return hi(yr)},useDebugValue:Za,useDeferredValue:function(e){var t=Ke();return uu(t,pe.memoizedState,e)},useTransition:function(){var e=hi(yr)[0],t=Ke().memoizedState;return[e,t]},useMutableSource:Xc,useSyncExternalStore:Yc,useId:du,unstable_isNewReconciler:!1},sf={readContext:Ge,useCallback:lu,useContext:Ge,useEffect:Ya,useImperativeHandle:su,useInsertionEffect:ou,useLayoutEffect:iu,useMemo:cu,useReducer:gi,useRef:ru,useState:function(){return gi(yr)},useDebugValue:Za,useDeferredValue:function(e){var t=Ke();return pe===null?t.memoizedState=e:uu(t,pe.memoizedState,e)},useTransition:function(){var e=gi(yr)[0],t=Ke().memoizedState;return[e,t]},useMutableSource:Xc,useSyncExternalStore:Yc,useId:du,unstable_isNewReconciler:!1};function Ye(e,t){if(e&&e.defaultProps){t=ae({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Zi(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:ae({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ao={isMounted:function(e){return(e=e._reactInternals)?tn(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var r=je(),o=Mt(e),i=mt(r,o);i.payload=t,n!=null&&(i.callback=n),t=It(e,i,o),t!==null&&(tt(t,e,o,r),Yr(t,e,o))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=je(),o=Mt(e),i=mt(r,o);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=It(e,i,o),t!==null&&(tt(t,e,o,r),Yr(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=je(),r=Mt(e),o=mt(n,r);o.tag=2,t!=null&&(o.callback=t),t=It(e,o,r),t!==null&&(tt(t,e,r,n),Yr(t,e,r))}};function tl(e,t,n,r,o,i,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,i,a):t.prototype&&t.prototype.isPureReactComponent?!dr(n,r)||!dr(o,i):!0}function hu(e,t,n){var r=!1,o=Ut,i=t.contextType;return typeof i=="object"&&i!==null?i=Ge(i):(o=Oe(t)?Kt:Ne.current,r=t.contextTypes,i=(r=r!=null)?Cn(e,o):Ut),t=new t(n,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Ao,e.stateNode=t,t._reactInternals=e,r&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function nl(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ao.enqueueReplaceState(t,t.state,null)}function Ji(e,t,n,r){var o=e.stateNode;o.props=n,o.state=e.memoizedState,o.refs={},Ba(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=Ge(i):(i=Oe(t)?Kt:Ne.current,o.context=Cn(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(Zi(e,t,i,n),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Ao.enqueueReplaceState(o,o.state,null),So(e,n,o,r),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function jn(e,t){try{var n="",r=t;do n+=Od(r),r=r.return;while(r);var o=n}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function vi(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function ea(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var lf=typeof WeakMap=="function"?WeakMap:Map;function gu(e,t,n){n=mt(-1,n),n.tag=3,n.payload={element:null};var r=t.value;return n.callback=function(){_o||(_o=!0,ua=r),ea(e,t)},n}function vu(e,t,n){n=mt(-1,n),n.tag=3;var r=e.type.getDerivedStateFromError;if(typeof r=="function"){var o=t.value;n.payload=function(){return r(o)},n.callback=function(){ea(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){ea(e,t),typeof r!="function"&&(Ot===null?Ot=new Set([this]):Ot.add(this));var a=t.stack;this.componentDidCatch(t.value,{componentStack:a!==null?a:""})}),n}function rl(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new lf;var o=new Set;r.set(t,o)}else o=r.get(t),o===void 0&&(o=new Set,r.set(t,o));o.has(n)||(o.add(n),e=Sf.bind(null,e,t,n),t.then(e,e))}function ol(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function il(e,t,n,r,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=mt(-1,1),t.tag=2,It(n,t,1))),n.lanes|=1),e)}var cf=xt.ReactCurrentOwner,Pe=!1;function _e(e,t,n,r){t.child=e===null?Wc(t,null,n,r):En(t,e.child,n,r)}function al(e,t,n,r,o){n=n.render;var i=t.ref;return wn(t,o),r=Ka(e,t,n,r,i,o),n=Xa(),e!==null&&!Pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,yt(e,t,o)):(re&&n&&Ra(t),t.flags|=1,_e(e,t,r,o),t.child)}function sl(e,t,n,r,o){if(e===null){var i=n.type;return typeof i=="function"&&!as(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=i,yu(e,t,i,r,o)):(e=ro(n.type,null,r,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&o)){var a=i.memoizedProps;if(n=n.compare,n=n!==null?n:dr,n(a,r)&&e.ref===t.ref)return yt(e,t,o)}return t.flags|=1,e=Dt(i,r),e.ref=t.ref,e.return=t,t.child=e}function yu(e,t,n,r,o){if(e!==null){var i=e.memoizedProps;if(dr(i,r)&&e.ref===t.ref)if(Pe=!1,t.pendingProps=r=i,(e.lanes&o)!==0)e.flags&131072&&(Pe=!0);else return t.lanes=e.lanes,yt(e,t,o)}return ta(e,t,n,r,o)}function xu(e,t,n){var r=t.pendingProps,o=r.children,i=e!==null?e.memoizedState:null;if(r.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},ee(gn,De),De|=n;else{if(!(n&1073741824))return e=i!==null?i.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,ee(gn,De),De|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,ee(gn,De),De|=r}else i!==null?(r=i.baseLanes|n,t.memoizedState=null):r=n,ee(gn,De),De|=r;return _e(e,t,o,n),t.child}function ku(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function ta(e,t,n,r,o){var i=Oe(n)?Kt:Ne.current;return i=Cn(t,i),wn(t,o),n=Ka(e,t,n,r,i,o),r=Xa(),e!==null&&!Pe?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,yt(e,t,o)):(re&&r&&Ra(t),t.flags|=1,_e(e,t,n,o),t.child)}function ll(e,t,n,r,o){if(Oe(n)){var i=!0;vo(t)}else i=!1;if(wn(t,o),t.stateNode===null)eo(e,t),hu(t,n,r),Ji(t,n,r,o),r=!0;else if(e===null){var a=t.stateNode,c=t.memoizedProps;a.props=c;var l=a.context,u=n.contextType;typeof u=="object"&&u!==null?u=Ge(u):(u=Oe(n)?Kt:Ne.current,u=Cn(t,u));var g=n.getDerivedStateFromProps,f=typeof g=="function"||typeof a.getSnapshotBeforeUpdate=="function";f||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(c!==r||l!==u)&&nl(t,a,r,u),bt=!1;var m=t.memoizedState;a.state=m,So(t,r,a,o),l=t.memoizedState,c!==r||m!==l||Ie.current||bt?(typeof g=="function"&&(Zi(t,n,g,r),l=t.memoizedState),(c=bt||tl(t,n,c,r,m,l,u))?(f||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(t.flags|=4194308)):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=u,r=c):(typeof a.componentDidMount=="function"&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Gc(e,t),c=t.memoizedProps,u=t.type===t.elementType?c:Ye(t.type,c),a.props=u,f=t.pendingProps,m=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=Ge(l):(l=Oe(n)?Kt:Ne.current,l=Cn(t,l));var x=n.getDerivedStateFromProps;(g=typeof x=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(c!==f||m!==l)&&nl(t,a,r,l),bt=!1,m=t.memoizedState,a.state=m,So(t,r,a,o);var w=t.memoizedState;c!==f||m!==w||Ie.current||bt?(typeof x=="function"&&(Zi(t,n,x,r),w=t.memoizedState),(u=bt||tl(t,n,u,r,m,w,l)||!1)?(g||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(r,w,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(r,w,l)),typeof a.componentDidUpdate=="function"&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof a.componentDidUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=w),a.props=r,a.state=w,a.context=l,r=u):(typeof a.componentDidUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||c===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),r=!1)}return na(e,t,n,r,i,o)}function na(e,t,n,r,o,i){ku(e,t);var a=(t.flags&128)!==0;if(!r&&!a)return o&&Hs(t,n,!1),yt(e,t,i);r=t.stateNode,cf.current=t;var c=a&&typeof n.getDerivedStateFromError!="function"?null:r.render();return t.flags|=1,e!==null&&a?(t.child=En(t,e.child,null,i),t.child=En(t,null,c,i)):_e(e,t,c,i),t.memoizedState=r.state,o&&Hs(t,n,!0),t.child}function wu(e){var t=e.stateNode;t.pendingContext?Ws(e,t.pendingContext,t.pendingContext!==t.context):t.context&&Ws(e,t.context,!1),Qa(e,t.containerInfo)}function cl(e,t,n,r,o){return Nn(),Aa(o),t.flags|=256,_e(e,t,n,r),t.child}var ra={dehydrated:null,treeContext:null,retryLane:0};function oa(e){return{baseLanes:e,cachePool:null,transitions:null}}function Su(e,t,n){var r=t.pendingProps,o=oe.current,i=!1,a=(t.flags&128)!==0,c;if((c=a)||(c=e!==null&&e.memoizedState===null?!1:(o&2)!==0),c?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),ee(oe,o&1),e===null)return Xi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(a=r.children,e=r.fallback,i?(r=t.mode,i=t.child,a={mode:"hidden",children:a},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=a):i=qo(a,r,0,null),e=Gt(e,r,n,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=oa(n),t.memoizedState=ra,e):Ja(t,a));if(o=e.memoizedState,o!==null&&(c=o.dehydrated,c!==null))return uf(e,t,a,r,c,o,n);if(i){i=r.fallback,a=t.mode,o=e.child,c=o.sibling;var l={mode:"hidden",children:r.children};return!(a&1)&&t.child!==o?(r=t.child,r.childLanes=0,r.pendingProps=l,t.deletions=null):(r=Dt(o,l),r.subtreeFlags=o.subtreeFlags&14680064),c!==null?i=Dt(c,i):(i=Gt(i,a,n,null),i.flags|=2),i.return=t,r.return=t,r.sibling=i,t.child=r,r=i,i=t.child,a=e.child.memoizedState,a=a===null?oa(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},i.memoizedState=a,i.childLanes=e.childLanes&~n,t.memoizedState=ra,r}return i=e.child,e=i.sibling,r=Dt(i,{mode:"visible",children:r.children}),!(t.mode&1)&&(r.lanes=n),r.return=t,r.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=r,t.memoizedState=null,r}function Ja(e,t){return t=qo({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function qr(e,t,n,r){return r!==null&&Aa(r),En(t,e.child,null,n),e=Ja(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function uf(e,t,n,r,o,i,a){if(n)return t.flags&256?(t.flags&=-257,r=vi(Error(N(422))),qr(e,t,a,r)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=r.fallback,o=t.mode,r=qo({mode:"visible",children:r.children},o,0,null),i=Gt(i,o,a,null),i.flags|=2,r.return=t,i.return=t,r.sibling=i,t.child=r,t.mode&1&&En(t,e.child,null,a),t.child.memoizedState=oa(a),t.memoizedState=ra,i);if(!(t.mode&1))return qr(e,t,a,null);if(o.data==="$!"){if(r=o.nextSibling&&o.nextSibling.dataset,r)var c=r.dgst;return r=c,i=Error(N(419)),r=vi(i,r,void 0),qr(e,t,a,r)}if(c=(a&e.childLanes)!==0,Pe||c){if(r=ge,r!==null){switch(a&-a){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(r.suspendedLanes|a)?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,vt(e,o),tt(r,e,o,-1))}return is(),r=vi(Error(N(421))),qr(e,t,a,r)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=bf.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,Re=Pt(o.nextSibling),Ue=t,re=!0,Je=null,e!==null&&(Be[Qe++]=pt,Be[Qe++]=ft,Be[Qe++]=Xt,pt=e.id,ft=e.overflow,Xt=t),t=Ja(t,r.children),t.flags|=4096,t)}function ul(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Yi(e.return,t,n)}function yi(e,t,n,r,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=o)}function bu(e,t,n){var r=t.pendingProps,o=r.revealOrder,i=r.tail;if(_e(e,t,r.children,n),r=oe.current,r&2)r=r&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ul(e,n,t);else if(e.tag===19)ul(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}r&=1}if(ee(oe,r),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(n=t.child,o=null;n!==null;)e=n.alternate,e!==null&&bo(e)===null&&(o=n),n=n.sibling;n=o,n===null?(o=t.child,t.child=null):(o=n.sibling,n.sibling=null),yi(t,!1,o,n,i);break;case"backwards":for(n=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&bo(e)===null){t.child=o;break}e=o.sibling,o.sibling=n,n=o,o=e}yi(t,!0,n,null,i);break;case"together":yi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function eo(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function yt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Zt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(N(153));if(t.child!==null){for(e=t.child,n=Dt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Dt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function df(e,t,n){switch(t.tag){case 3:wu(t),Nn();break;case 5:Kc(t);break;case 1:Oe(t.type)&&vo(t);break;case 4:Qa(t,t.stateNode.containerInfo);break;case 10:var r=t.type._context,o=t.memoizedProps.value;ee(ko,r._currentValue),r._currentValue=o;break;case 13:if(r=t.memoizedState,r!==null)return r.dehydrated!==null?(ee(oe,oe.current&1),t.flags|=128,null):n&t.child.childLanes?Su(e,t,n):(ee(oe,oe.current&1),e=yt(e,t,n),e!==null?e.sibling:null);ee(oe,oe.current&1);break;case 19:if(r=(n&t.childLanes)!==0,e.flags&128){if(r)return bu(e,t,n);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),ee(oe,oe.current),r)break;return null;case 22:case 23:return t.lanes=0,xu(e,t,n)}return yt(e,t,n)}var Cu,ia,Nu,Eu;Cu=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ia=function(){};Nu=function(e,t,n,r){var o=e.memoizedProps;if(o!==r){e=t.stateNode,Wt(st.current);var i=null;switch(n){case"input":o=_i(e,o),r=_i(e,r),i=[];break;case"select":o=ae({},o,{value:void 0}),r=ae({},r,{value:void 0}),i=[];break;case"textarea":o=Ti(e,o),r=Ti(e,r),i=[];break;default:typeof o.onClick!="function"&&typeof r.onClick=="function"&&(e.onclick=ho)}Pi(n,r);var a;n=null;for(u in o)if(!r.hasOwnProperty(u)&&o.hasOwnProperty(u)&&o[u]!=null)if(u==="style"){var c=o[u];for(a in c)c.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(or.hasOwnProperty(u)?i||(i=[]):(i=i||[]).push(u,null));for(u in r){var l=r[u];if(c=o!=null?o[u]:void 0,r.hasOwnProperty(u)&&l!==c&&(l!=null||c!=null))if(u==="style")if(c){for(a in c)!c.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&c[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(i||(i=[]),i.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,c=c?c.__html:void 0,l!=null&&c!==l&&(i=i||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(i=i||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(or.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&te("scroll",e),i||c===l||(i=[])):(i=i||[]).push(u,l))}n&&(i=i||[]).push("style",n);var u=i;(t.updateQueue=u)&&(t.flags|=4)}};Eu=function(e,t,n,r){n!==r&&(t.flags|=4)};function $n(e,t){if(!re)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function be(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags&14680064,r|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)n|=o.lanes|o.childLanes,r|=o.subtreeFlags,r|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function pf(e,t,n){var r=t.pendingProps;switch(Ua(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return be(t),null;case 1:return Oe(t.type)&&go(),be(t),null;case 3:return r=t.stateNode,_n(),ne(Ie),ne(Ne),Ha(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(Vr(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Je!==null&&(fa(Je),Je=null))),ia(e,t),be(t),null;case 5:Wa(t);var o=Wt(gr.current);if(n=t.type,e!==null&&t.stateNode!=null)Nu(e,t,n,r,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!r){if(t.stateNode===null)throw Error(N(166));return be(t),null}if(e=Wt(st.current),Vr(t)){r=t.stateNode,n=t.type;var i=t.memoizedProps;switch(r[it]=t,r[mr]=i,e=(t.mode&1)!==0,n){case"dialog":te("cancel",r),te("close",r);break;case"iframe":case"object":case"embed":te("load",r);break;case"video":case"audio":for(o=0;o<Hn.length;o++)te(Hn[o],r);break;case"source":te("error",r);break;case"img":case"image":case"link":te("error",r),te("load",r);break;case"details":te("toggle",r);break;case"input":xs(r,i),te("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},te("invalid",r);break;case"textarea":ws(r,i),te("invalid",r)}Pi(n,i),o=null;for(var a in i)if(i.hasOwnProperty(a)){var c=i[a];a==="children"?typeof c=="string"?r.textContent!==c&&(i.suppressHydrationWarning!==!0&&Ar(r.textContent,c,e),o=["children",c]):typeof c=="number"&&r.textContent!==""+c&&(i.suppressHydrationWarning!==!0&&Ar(r.textContent,c,e),o=["children",""+c]):or.hasOwnProperty(a)&&c!=null&&a==="onScroll"&&te("scroll",r)}switch(n){case"input":Lr(r),ks(r,i,!0);break;case"textarea":Lr(r),Ss(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=ho)}r=o,t.updateQueue=r,r!==null&&(t.flags|=4)}else{a=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=ec(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=a.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof r.is=="string"?e=a.createElement(n,{is:r.is}):(e=a.createElement(n),n==="select"&&(a=e,r.multiple?a.multiple=!0:r.size&&(a.size=r.size))):e=a.createElementNS(e,n),e[it]=t,e[mr]=r,Cu(e,t,!1,!1),t.stateNode=e;e:{switch(a=Ii(n,r),n){case"dialog":te("cancel",e),te("close",e),o=r;break;case"iframe":case"object":case"embed":te("load",e),o=r;break;case"video":case"audio":for(o=0;o<Hn.length;o++)te(Hn[o],e);o=r;break;case"source":te("error",e),o=r;break;case"img":case"image":case"link":te("error",e),te("load",e),o=r;break;case"details":te("toggle",e),o=r;break;case"input":xs(e,r),o=_i(e,r),te("invalid",e);break;case"option":o=r;break;case"select":e._wrapperState={wasMultiple:!!r.multiple},o=ae({},r,{value:void 0}),te("invalid",e);break;case"textarea":ws(e,r),o=Ti(e,r),te("invalid",e);break;default:o=r}Pi(n,o),c=o;for(i in c)if(c.hasOwnProperty(i)){var l=c[i];i==="style"?rc(e,l):i==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&tc(e,l)):i==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ir(e,l):typeof l=="number"&&ir(e,""+l):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(or.hasOwnProperty(i)?l!=null&&i==="onScroll"&&te("scroll",e):l!=null&&ba(e,i,l,a))}switch(n){case"input":Lr(e),ks(e,r,!1);break;case"textarea":Lr(e),Ss(e);break;case"option":r.value!=null&&e.setAttribute("value",""+Rt(r.value));break;case"select":e.multiple=!!r.multiple,i=r.value,i!=null?vn(e,!!r.multiple,i,!1):r.defaultValue!=null&&vn(e,!!r.multiple,r.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=ho)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return be(t),null;case 6:if(e&&t.stateNode!=null)Eu(e,t,e.memoizedProps,r);else{if(typeof r!="string"&&t.stateNode===null)throw Error(N(166));if(n=Wt(gr.current),Wt(st.current),Vr(t)){if(r=t.stateNode,n=t.memoizedProps,r[it]=t,(i=r.nodeValue!==n)&&(e=Ue,e!==null))switch(e.tag){case 3:Ar(r.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ar(r.nodeValue,n,(e.mode&1)!==0)}i&&(t.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[it]=t,t.stateNode=r}return be(t),null;case 13:if(ne(oe),r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(re&&Re!==null&&t.mode&1&&!(t.flags&128))Bc(),Nn(),t.flags|=98560,i=!1;else if(i=Vr(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(N(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(N(317));i[it]=t}else Nn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;be(t),i=!1}else Je!==null&&(fa(Je),Je=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(r=r!==null,r!==(e!==null&&e.memoizedState!==null)&&r&&(t.child.flags|=8192,t.mode&1&&(e===null||oe.current&1?fe===0&&(fe=3):is())),t.updateQueue!==null&&(t.flags|=4),be(t),null);case 4:return _n(),ia(e,t),e===null&&pr(t.stateNode.containerInfo),be(t),null;case 10:return qa(t.type._context),be(t),null;case 17:return Oe(t.type)&&go(),be(t),null;case 19:if(ne(oe),i=t.memoizedState,i===null)return be(t),null;if(r=(t.flags&128)!==0,a=i.rendering,a===null)if(r)$n(i,!1);else{if(fe!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=bo(e),a!==null){for(t.flags|=128,$n(i,!1),r=a.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),t.subtreeFlags=0,r=n,n=t.child;n!==null;)i=n,e=r,i.flags&=14680066,a=i.alternate,a===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=a.childLanes,i.lanes=a.lanes,i.child=a.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=a.memoizedProps,i.memoizedState=a.memoizedState,i.updateQueue=a.updateQueue,i.type=a.type,e=a.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return ee(oe,oe.current&1|2),t.child}e=e.sibling}i.tail!==null&&ce()>zn&&(t.flags|=128,r=!0,$n(i,!1),t.lanes=4194304)}else{if(!r)if(e=bo(a),e!==null){if(t.flags|=128,r=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),$n(i,!0),i.tail===null&&i.tailMode==="hidden"&&!a.alternate&&!re)return be(t),null}else 2*ce()-i.renderingStartTime>zn&&n!==1073741824&&(t.flags|=128,r=!0,$n(i,!1),t.lanes=4194304);i.isBackwards?(a.sibling=t.child,t.child=a):(n=i.last,n!==null?n.sibling=a:t.child=a,i.last=a)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=ce(),t.sibling=null,n=oe.current,ee(oe,r?n&1|2:n&1),t):(be(t),null);case 22:case 23:return os(),r=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==r&&(t.flags|=8192),r&&t.mode&1?De&1073741824&&(be(t),t.subtreeFlags&6&&(t.flags|=8192)):be(t),null;case 24:return null;case 25:return null}throw Error(N(156,t.tag))}function ff(e,t){switch(Ua(t),t.tag){case 1:return Oe(t.type)&&go(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return _n(),ne(Ie),ne(Ne),Ha(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Wa(t),null;case 13:if(ne(oe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(N(340));Nn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ne(oe),null;case 4:return _n(),null;case 10:return qa(t.type._context),null;case 22:case 23:return os(),null;case 24:return null;default:return null}}var Fr=!1,Ce=!1,mf=typeof WeakSet=="function"?WeakSet:Set,M=null;function hn(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){se(e,t,r)}else n.current=null}function aa(e,t,n){try{n()}catch(r){se(e,t,r)}}var dl=!1;function hf(e,t){if(Fi=po,e=Lc(),Da(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var o=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var a=0,c=-1,l=-1,u=0,g=0,f=e,m=null;t:for(;;){for(var x;f!==n||o!==0&&f.nodeType!==3||(c=a+o),f!==i||r!==0&&f.nodeType!==3||(l=a+r),f.nodeType===3&&(a+=f.nodeValue.length),(x=f.firstChild)!==null;)m=f,f=x;for(;;){if(f===e)break t;if(m===n&&++u===o&&(c=a),m===i&&++g===r&&(l=a),(x=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=x}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Bi={focusedElem:e,selectionRange:n},po=!1,M=t;M!==null;)if(t=M,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,M=e;else for(;M!==null;){t=M;try{var w=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(w!==null){var k=w.memoizedProps,U=w.memoizedState,p=t.stateNode,d=p.getSnapshotBeforeUpdate(t.elementType===t.type?k:Ye(t.type,k),U);p.__reactInternalSnapshotBeforeUpdate=d}break;case 3:var h=t.stateNode.containerInfo;h.nodeType===1?h.textContent="":h.nodeType===9&&h.documentElement&&h.removeChild(h.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(N(163))}}catch(v){se(t,t.return,v)}if(e=t.sibling,e!==null){e.return=t.return,M=e;break}M=t.return}return w=dl,dl=!1,w}function er(e,t,n){var r=t.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&aa(t,n,i)}o=o.next}while(o!==r)}}function Vo(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var r=n.create;n.destroy=r()}n=n.next}while(n!==t)}}function sa(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function _u(e){var t=e.alternate;t!==null&&(e.alternate=null,_u(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[it],delete t[mr],delete t[Hi],delete t[Xp],delete t[Yp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function ju(e){return e.tag===5||e.tag===3||e.tag===4}function pl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||ju(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function la(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=ho));else if(r!==4&&(e=e.child,e!==null))for(la(e,t,n),e=e.sibling;e!==null;)la(e,t,n),e=e.sibling}function ca(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(e=e.child,e!==null))for(ca(e,t,n),e=e.sibling;e!==null;)ca(e,t,n),e=e.sibling}var ye=null,Ze=!1;function wt(e,t,n){for(n=n.child;n!==null;)zu(e,t,n),n=n.sibling}function zu(e,t,n){if(at&&typeof at.onCommitFiberUnmount=="function")try{at.onCommitFiberUnmount(Po,n)}catch{}switch(n.tag){case 5:Ce||hn(n,t);case 6:var r=ye,o=Ze;ye=null,wt(e,t,n),ye=r,Ze=o,ye!==null&&(Ze?(e=ye,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):ye.removeChild(n.stateNode));break;case 18:ye!==null&&(Ze?(e=ye,n=n.stateNode,e.nodeType===8?di(e.parentNode,n):e.nodeType===1&&di(e,n),cr(e)):di(ye,n.stateNode));break;case 4:r=ye,o=Ze,ye=n.stateNode.containerInfo,Ze=!0,wt(e,t,n),ye=r,Ze=o;break;case 0:case 11:case 14:case 15:if(!Ce&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){o=r=r.next;do{var i=o,a=i.destroy;i=i.tag,a!==void 0&&(i&2||i&4)&&aa(n,t,a),o=o.next}while(o!==r)}wt(e,t,n);break;case 1:if(!Ce&&(hn(n,t),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(c){se(n,t,c)}wt(e,t,n);break;case 21:wt(e,t,n);break;case 22:n.mode&1?(Ce=(r=Ce)||n.memoizedState!==null,wt(e,t,n),Ce=r):wt(e,t,n);break;default:wt(e,t,n)}}function fl(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new mf),t.forEach(function(r){var o=Cf.bind(null,e,r);n.has(r)||(n.add(r),r.then(o,o))})}}function Xe(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var o=n[r];try{var i=e,a=t,c=a;e:for(;c!==null;){switch(c.tag){case 5:ye=c.stateNode,Ze=!1;break e;case 3:ye=c.stateNode.containerInfo,Ze=!0;break e;case 4:ye=c.stateNode.containerInfo,Ze=!0;break e}c=c.return}if(ye===null)throw Error(N(160));zu(i,a,o),ye=null,Ze=!1;var l=o.alternate;l!==null&&(l.return=null),o.return=null}catch(u){se(o,t,u)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Tu(t,e),t=t.sibling}function Tu(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Xe(t,e),rt(e),r&4){try{er(3,e,e.return),Vo(3,e)}catch(k){se(e,e.return,k)}try{er(5,e,e.return)}catch(k){se(e,e.return,k)}}break;case 1:Xe(t,e),rt(e),r&512&&n!==null&&hn(n,n.return);break;case 5:if(Xe(t,e),rt(e),r&512&&n!==null&&hn(n,n.return),e.flags&32){var o=e.stateNode;try{ir(o,"")}catch(k){se(e,e.return,k)}}if(r&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,a=n!==null?n.memoizedProps:i,c=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{c==="input"&&i.type==="radio"&&i.name!=null&&Zl(o,i),Ii(c,a);var u=Ii(c,i);for(a=0;a<l.length;a+=2){var g=l[a],f=l[a+1];g==="style"?rc(o,f):g==="dangerouslySetInnerHTML"?tc(o,f):g==="children"?ir(o,f):ba(o,g,f,u)}switch(c){case"input":ji(o,i);break;case"textarea":Jl(o,i);break;case"select":var m=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var x=i.value;x!=null?vn(o,!!i.multiple,x,!1):m!==!!i.multiple&&(i.defaultValue!=null?vn(o,!!i.multiple,i.defaultValue,!0):vn(o,!!i.multiple,i.multiple?[]:"",!1))}o[mr]=i}catch(k){se(e,e.return,k)}}break;case 6:if(Xe(t,e),rt(e),r&4){if(e.stateNode===null)throw Error(N(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(k){se(e,e.return,k)}}break;case 3:if(Xe(t,e),rt(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{cr(t.containerInfo)}catch(k){se(e,e.return,k)}break;case 4:Xe(t,e),rt(e);break;case 13:Xe(t,e),rt(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(ns=ce())),r&4&&fl(e);break;case 22:if(g=n!==null&&n.memoizedState!==null,e.mode&1?(Ce=(u=Ce)||g,Xe(t,e),Ce=u):Xe(t,e),rt(e),r&8192){if(u=e.memoizedState!==null,(e.stateNode.isHidden=u)&&!g&&e.mode&1)for(M=e,g=e.child;g!==null;){for(f=M=g;M!==null;){switch(m=M,x=m.child,m.tag){case 0:case 11:case 14:case 15:er(4,m,m.return);break;case 1:hn(m,m.return);var w=m.stateNode;if(typeof w.componentWillUnmount=="function"){r=m,n=m.return;try{t=r,w.props=t.memoizedProps,w.state=t.memoizedState,w.componentWillUnmount()}catch(k){se(r,n,k)}}break;case 5:hn(m,m.return);break;case 22:if(m.memoizedState!==null){hl(f);continue}}x!==null?(x.return=m,M=x):hl(f)}g=g.sibling}e:for(g=null,f=e;;){if(f.tag===5){if(g===null){g=f;try{o=f.stateNode,u?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(c=f.stateNode,l=f.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,c.style.display=nc("display",a))}catch(k){se(e,e.return,k)}}}else if(f.tag===6){if(g===null)try{f.stateNode.nodeValue=u?"":f.memoizedProps}catch(k){se(e,e.return,k)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===e)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===e)break e;for(;f.sibling===null;){if(f.return===null||f.return===e)break e;g===f&&(g=null),f=f.return}g===f&&(g=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Xe(t,e),rt(e),r&4&&fl(e);break;case 21:break;default:Xe(t,e),rt(e)}}function rt(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(ju(n)){var r=n;break e}n=n.return}throw Error(N(160))}switch(r.tag){case 5:var o=r.stateNode;r.flags&32&&(ir(o,""),r.flags&=-33);var i=pl(e);ca(e,i,o);break;case 3:case 4:var a=r.stateNode.containerInfo,c=pl(e);la(e,c,a);break;default:throw Error(N(161))}}catch(l){se(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function gf(e,t,n){M=e,Lu(e)}function Lu(e,t,n){for(var r=(e.mode&1)!==0;M!==null;){var o=M,i=o.child;if(o.tag===22&&r){var a=o.memoizedState!==null||Fr;if(!a){var c=o.alternate,l=c!==null&&c.memoizedState!==null||Ce;c=Fr;var u=Ce;if(Fr=a,(Ce=l)&&!u)for(M=o;M!==null;)a=M,l=a.child,a.tag===22&&a.memoizedState!==null?gl(o):l!==null?(l.return=a,M=l):gl(o);for(;i!==null;)M=i,Lu(i),i=i.sibling;M=o,Fr=c,Ce=u}ml(e)}else o.subtreeFlags&8772&&i!==null?(i.return=o,M=i):ml(e)}}function ml(e){for(;M!==null;){var t=M;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Ce||Vo(5,t);break;case 1:var r=t.stateNode;if(t.flags&4&&!Ce)if(n===null)r.componentDidMount();else{var o=t.elementType===t.type?n.memoizedProps:Ye(t.type,n.memoizedProps);r.componentDidUpdate(o,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&Zs(t,i,r);break;case 3:var a=t.updateQueue;if(a!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Zs(t,a,n)}break;case 5:var c=t.stateNode;if(n===null&&t.flags&4){n=c;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var u=t.alternate;if(u!==null){var g=u.memoizedState;if(g!==null){var f=g.dehydrated;f!==null&&cr(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(N(163))}Ce||t.flags&512&&sa(t)}catch(m){se(t,t.return,m)}}if(t===e){M=null;break}if(n=t.sibling,n!==null){n.return=t.return,M=n;break}M=t.return}}function hl(e){for(;M!==null;){var t=M;if(t===e){M=null;break}var n=t.sibling;if(n!==null){n.return=t.return,M=n;break}M=t.return}}function gl(e){for(;M!==null;){var t=M;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{Vo(4,t)}catch(l){se(t,n,l)}break;case 1:var r=t.stateNode;if(typeof r.componentDidMount=="function"){var o=t.return;try{r.componentDidMount()}catch(l){se(t,o,l)}}var i=t.return;try{sa(t)}catch(l){se(t,i,l)}break;case 5:var a=t.return;try{sa(t)}catch(l){se(t,a,l)}}}catch(l){se(t,t.return,l)}if(t===e){M=null;break}var c=t.sibling;if(c!==null){c.return=t.return,M=c;break}M=t.return}}var vf=Math.ceil,Eo=xt.ReactCurrentDispatcher,es=xt.ReactCurrentOwner,He=xt.ReactCurrentBatchConfig,H=0,ge=null,ue=null,xe=0,De=0,gn=Vt(0),fe=0,kr=null,Zt=0,$o=0,ts=0,tr=null,Le=null,ns=0,zn=1/0,ut=null,_o=!1,ua=null,Ot=null,Br=!1,jt=null,jo=0,nr=0,da=null,to=-1,no=0;function je(){return H&6?ce():to!==-1?to:to=ce()}function Mt(e){return e.mode&1?H&2&&xe!==0?xe&-xe:Jp.transition!==null?(no===0&&(no=hc()),no):(e=Y,e!==0||(e=window.event,e=e===void 0?16:Sc(e.type)),e):1}function tt(e,t,n,r){if(50<nr)throw nr=0,da=null,Error(N(185));Cr(e,n,r),(!(H&2)||e!==ge)&&(e===ge&&(!(H&2)&&($o|=n),fe===4&&Nt(e,xe)),Me(e,r),n===1&&H===0&&!(t.mode&1)&&(zn=ce()+500,Ro&&$t()))}function Me(e,t){var n=e.callbackNode;Jd(e,t);var r=uo(e,e===ge?xe:0);if(r===0)n!==null&&Ns(n),e.callbackNode=null,e.callbackPriority=0;else if(t=r&-r,e.callbackPriority!==t){if(n!=null&&Ns(n),t===1)e.tag===0?Zp(vl.bind(null,e)):$c(vl.bind(null,e)),Gp(function(){!(H&6)&&$t()}),n=null;else{switch(gc(r)){case 1:n=ja;break;case 4:n=fc;break;case 16:n=co;break;case 536870912:n=mc;break;default:n=co}n=Au(n,Pu.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function Pu(e,t){if(to=-1,no=0,H&6)throw Error(N(327));var n=e.callbackNode;if(Sn()&&e.callbackNode!==n)return null;var r=uo(e,e===ge?xe:0);if(r===0)return null;if(r&30||r&e.expiredLanes||t)t=zo(e,r);else{t=r;var o=H;H|=2;var i=Ou();(ge!==e||xe!==t)&&(ut=null,zn=ce()+500,Ht(e,t));do try{kf();break}catch(c){Iu(e,c)}while(!0);$a(),Eo.current=i,H=o,ue!==null?t=0:(ge=null,xe=0,t=fe)}if(t!==0){if(t===2&&(o=Ui(e),o!==0&&(r=o,t=pa(e,o))),t===1)throw n=kr,Ht(e,0),Nt(e,r),Me(e,ce()),n;if(t===6)Nt(e,r);else{if(o=e.current.alternate,!(r&30)&&!yf(o)&&(t=zo(e,r),t===2&&(i=Ui(e),i!==0&&(r=i,t=pa(e,i))),t===1))throw n=kr,Ht(e,0),Nt(e,r),Me(e,ce()),n;switch(e.finishedWork=o,e.finishedLanes=r,t){case 0:case 1:throw Error(N(345));case 2:Ft(e,Le,ut);break;case 3:if(Nt(e,r),(r&130023424)===r&&(t=ns+500-ce(),10<t)){if(uo(e,0)!==0)break;if(o=e.suspendedLanes,(o&r)!==r){je(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=Wi(Ft.bind(null,e,Le,ut),t);break}Ft(e,Le,ut);break;case 4:if(Nt(e,r),(r&4194240)===r)break;for(t=e.eventTimes,o=-1;0<r;){var a=31-et(r);i=1<<a,a=t[a],a>o&&(o=a),r&=~i}if(r=o,r=ce()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*vf(r/1960))-r,10<r){e.timeoutHandle=Wi(Ft.bind(null,e,Le,ut),r);break}Ft(e,Le,ut);break;case 5:Ft(e,Le,ut);break;default:throw Error(N(329))}}}return Me(e,ce()),e.callbackNode===n?Pu.bind(null,e):null}function pa(e,t){var n=tr;return e.current.memoizedState.isDehydrated&&(Ht(e,t).flags|=256),e=zo(e,t),e!==2&&(t=Le,Le=n,t!==null&&fa(t)),e}function fa(e){Le===null?Le=e:Le.push.apply(Le,e)}function yf(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var o=n[r],i=o.getSnapshot;o=o.value;try{if(!nt(i(),o))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Nt(e,t){for(t&=~ts,t&=~$o,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-et(t),r=1<<n;e[n]=-1,t&=~r}}function vl(e){if(H&6)throw Error(N(327));Sn();var t=uo(e,0);if(!(t&1))return Me(e,ce()),null;var n=zo(e,t);if(e.tag!==0&&n===2){var r=Ui(e);r!==0&&(t=r,n=pa(e,r))}if(n===1)throw n=kr,Ht(e,0),Nt(e,t),Me(e,ce()),n;if(n===6)throw Error(N(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Ft(e,Le,ut),Me(e,ce()),null}function rs(e,t){var n=H;H|=1;try{return e(t)}finally{H=n,H===0&&(zn=ce()+500,Ro&&$t())}}function Jt(e){jt!==null&&jt.tag===0&&!(H&6)&&Sn();var t=H;H|=1;var n=He.transition,r=Y;try{if(He.transition=null,Y=1,e)return e()}finally{Y=r,He.transition=n,H=t,!(H&6)&&$t()}}function os(){De=gn.current,ne(gn)}function Ht(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,Hp(n)),ue!==null)for(n=ue.return;n!==null;){var r=n;switch(Ua(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&go();break;case 3:_n(),ne(Ie),ne(Ne),Ha();break;case 5:Wa(r);break;case 4:_n();break;case 13:ne(oe);break;case 19:ne(oe);break;case 10:qa(r.type._context);break;case 22:case 23:os()}n=n.return}if(ge=e,ue=e=Dt(e.current,null),xe=De=t,fe=0,kr=null,ts=$o=Zt=0,Le=tr=null,Qt!==null){for(t=0;t<Qt.length;t++)if(n=Qt[t],r=n.interleaved,r!==null){n.interleaved=null;var o=r.next,i=n.pending;if(i!==null){var a=i.next;i.next=o,r.next=a}n.pending=r}Qt=null}return e}function Iu(e,t){do{var n=ue;try{if($a(),Zr.current=No,Co){for(var r=ie.memoizedState;r!==null;){var o=r.queue;o!==null&&(o.pending=null),r=r.next}Co=!1}if(Yt=0,he=pe=ie=null,Jn=!1,vr=0,es.current=null,n===null||n.return===null){fe=1,kr=t,ue=null;break}e:{var i=e,a=n.return,c=n,l=t;if(t=xe,c.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,g=c,f=g.tag;if(!(g.mode&1)&&(f===0||f===11||f===15)){var m=g.alternate;m?(g.updateQueue=m.updateQueue,g.memoizedState=m.memoizedState,g.lanes=m.lanes):(g.updateQueue=null,g.memoizedState=null)}var x=ol(a);if(x!==null){x.flags&=-257,il(x,a,c,i,t),x.mode&1&&rl(i,u,t),t=x,l=u;var w=t.updateQueue;if(w===null){var k=new Set;k.add(l),t.updateQueue=k}else w.add(l);break e}else{if(!(t&1)){rl(i,u,t),is();break e}l=Error(N(426))}}else if(re&&c.mode&1){var U=ol(a);if(U!==null){!(U.flags&65536)&&(U.flags|=256),il(U,a,c,i,t),Aa(jn(l,c));break e}}i=l=jn(l,c),fe!==4&&(fe=2),tr===null?tr=[i]:tr.push(i),i=a;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var p=gu(i,l,t);Ys(i,p);break e;case 1:c=l;var d=i.type,h=i.stateNode;if(!(i.flags&128)&&(typeof d.getDerivedStateFromError=="function"||h!==null&&typeof h.componentDidCatch=="function"&&(Ot===null||!Ot.has(h)))){i.flags|=65536,t&=-t,i.lanes|=t;var v=vu(i,c,t);Ys(i,v);break e}}i=i.return}while(i!==null)}Du(n)}catch(_){t=_,ue===n&&n!==null&&(ue=n=n.return);continue}break}while(!0)}function Ou(){var e=Eo.current;return Eo.current=No,e===null?No:e}function is(){(fe===0||fe===3||fe===2)&&(fe=4),ge===null||!(Zt&268435455)&&!($o&268435455)||Nt(ge,xe)}function zo(e,t){var n=H;H|=2;var r=Ou();(ge!==e||xe!==t)&&(ut=null,Ht(e,t));do try{xf();break}catch(o){Iu(e,o)}while(!0);if($a(),H=n,Eo.current=r,ue!==null)throw Error(N(261));return ge=null,xe=0,fe}function xf(){for(;ue!==null;)Mu(ue)}function kf(){for(;ue!==null&&!Bd();)Mu(ue)}function Mu(e){var t=Uu(e.alternate,e,De);e.memoizedProps=e.pendingProps,t===null?Du(e):ue=t,es.current=null}function Du(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=ff(n,t),n!==null){n.flags&=32767,ue=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{fe=6,ue=null;return}}else if(n=pf(n,t,De),n!==null){ue=n;return}if(t=t.sibling,t!==null){ue=t;return}ue=t=e}while(t!==null);fe===0&&(fe=5)}function Ft(e,t,n){var r=Y,o=He.transition;try{He.transition=null,Y=1,wf(e,t,n,r)}finally{He.transition=o,Y=r}return null}function wf(e,t,n,r){do Sn();while(jt!==null);if(H&6)throw Error(N(327));n=e.finishedWork;var o=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(N(177));e.callbackNode=null,e.callbackPriority=0;var i=n.lanes|n.childLanes;if(ep(e,i),e===ge&&(ue=ge=null,xe=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Br||(Br=!0,Au(co,function(){return Sn(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=He.transition,He.transition=null;var a=Y;Y=1;var c=H;H|=4,es.current=null,hf(e,n),Tu(n,e),Vp(Bi),po=!!Fi,Bi=Fi=null,e.current=n,gf(n),Qd(),H=c,Y=a,He.transition=i}else e.current=n;if(Br&&(Br=!1,jt=e,jo=o),i=e.pendingLanes,i===0&&(Ot=null),Gd(n.stateNode),Me(e,ce()),t!==null)for(r=e.onRecoverableError,n=0;n<t.length;n++)o=t[n],r(o.value,{componentStack:o.stack,digest:o.digest});if(_o)throw _o=!1,e=ua,ua=null,e;return jo&1&&e.tag!==0&&Sn(),i=e.pendingLanes,i&1?e===da?nr++:(nr=0,da=e):nr=0,$t(),null}function Sn(){if(jt!==null){var e=gc(jo),t=He.transition,n=Y;try{if(He.transition=null,Y=16>e?16:e,jt===null)var r=!1;else{if(e=jt,jt=null,jo=0,H&6)throw Error(N(331));var o=H;for(H|=4,M=e.current;M!==null;){var i=M,a=i.child;if(M.flags&16){var c=i.deletions;if(c!==null){for(var l=0;l<c.length;l++){var u=c[l];for(M=u;M!==null;){var g=M;switch(g.tag){case 0:case 11:case 15:er(8,g,i)}var f=g.child;if(f!==null)f.return=g,M=f;else for(;M!==null;){g=M;var m=g.sibling,x=g.return;if(_u(g),g===u){M=null;break}if(m!==null){m.return=x,M=m;break}M=x}}}var w=i.alternate;if(w!==null){var k=w.child;if(k!==null){w.child=null;do{var U=k.sibling;k.sibling=null,k=U}while(k!==null)}}M=i}}if(i.subtreeFlags&2064&&a!==null)a.return=i,M=a;else e:for(;M!==null;){if(i=M,i.flags&2048)switch(i.tag){case 0:case 11:case 15:er(9,i,i.return)}var p=i.sibling;if(p!==null){p.return=i.return,M=p;break e}M=i.return}}var d=e.current;for(M=d;M!==null;){a=M;var h=a.child;if(a.subtreeFlags&2064&&h!==null)h.return=a,M=h;else e:for(a=d;M!==null;){if(c=M,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:Vo(9,c)}}catch(_){se(c,c.return,_)}if(c===a){M=null;break e}var v=c.sibling;if(v!==null){v.return=c.return,M=v;break e}M=c.return}}if(H=o,$t(),at&&typeof at.onPostCommitFiberRoot=="function")try{at.onPostCommitFiberRoot(Po,e)}catch{}r=!0}return r}finally{Y=n,He.transition=t}}return!1}function yl(e,t,n){t=jn(n,t),t=gu(e,t,1),e=It(e,t,1),t=je(),e!==null&&(Cr(e,1,t),Me(e,t))}function se(e,t,n){if(e.tag===3)yl(e,e,n);else for(;t!==null;){if(t.tag===3){yl(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ot===null||!Ot.has(r))){e=jn(n,e),e=vu(t,e,1),t=It(t,e,1),e=je(),t!==null&&(Cr(t,1,e),Me(t,e));break}}t=t.return}}function Sf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),t=je(),e.pingedLanes|=e.suspendedLanes&n,ge===e&&(xe&n)===n&&(fe===4||fe===3&&(xe&130023424)===xe&&500>ce()-ns?Ht(e,0):ts|=n),Me(e,t)}function Ru(e,t){t===0&&(e.mode&1?(t=Or,Or<<=1,!(Or&130023424)&&(Or=4194304)):t=1);var n=je();e=vt(e,t),e!==null&&(Cr(e,t,n),Me(e,n))}function bf(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ru(e,n)}function Cf(e,t){var n=0;switch(e.tag){case 13:var r=e.stateNode,o=e.memoizedState;o!==null&&(n=o.retryLane);break;case 19:r=e.stateNode;break;default:throw Error(N(314))}r!==null&&r.delete(t),Ru(e,n)}var Uu;Uu=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||Ie.current)Pe=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return Pe=!1,df(e,t,n);Pe=!!(e.flags&131072)}else Pe=!1,re&&t.flags&1048576&&qc(t,xo,t.index);switch(t.lanes=0,t.tag){case 2:var r=t.type;eo(e,t),e=t.pendingProps;var o=Cn(t,Ne.current);wn(t,n),o=Ka(null,t,r,e,o,n);var i=Xa();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Oe(r)?(i=!0,vo(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Ba(t),o.updater=Ao,t.stateNode=o,o._reactInternals=t,Ji(t,r,e,n),t=na(null,t,r,!0,i,n)):(t.tag=0,re&&i&&Ra(t),_e(null,t,o,n),t=t.child),t;case 16:r=t.elementType;e:{switch(eo(e,t),e=t.pendingProps,o=r._init,r=o(r._payload),t.type=r,o=t.tag=Ef(r),e=Ye(r,e),o){case 0:t=ta(null,t,r,e,n);break e;case 1:t=ll(null,t,r,e,n);break e;case 11:t=al(null,t,r,e,n);break e;case 14:t=sl(null,t,r,Ye(r.type,e),n);break e}throw Error(N(306,r,""))}return t;case 0:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Ye(r,o),ta(e,t,r,o,n);case 1:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Ye(r,o),ll(e,t,r,o,n);case 3:e:{if(wu(t),e===null)throw Error(N(387));r=t.pendingProps,i=t.memoizedState,o=i.element,Gc(e,t),So(t,r,null,n);var a=t.memoizedState;if(r=a.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=jn(Error(N(423)),t),t=cl(e,t,r,n,o);break e}else if(r!==o){o=jn(Error(N(424)),t),t=cl(e,t,r,n,o);break e}else for(Re=Pt(t.stateNode.containerInfo.firstChild),Ue=t,re=!0,Je=null,n=Wc(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Nn(),r===o){t=yt(e,t,n);break e}_e(e,t,r,n)}t=t.child}return t;case 5:return Kc(t),e===null&&Xi(t),r=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,a=o.children,Qi(r,o)?a=null:i!==null&&Qi(r,i)&&(t.flags|=32),ku(e,t),_e(e,t,a,n),t.child;case 6:return e===null&&Xi(t),null;case 13:return Su(e,t,n);case 4:return Qa(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=En(t,null,r,n):_e(e,t,r,n),t.child;case 11:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Ye(r,o),al(e,t,r,o,n);case 7:return _e(e,t,t.pendingProps,n),t.child;case 8:return _e(e,t,t.pendingProps.children,n),t.child;case 12:return _e(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(r=t.type._context,o=t.pendingProps,i=t.memoizedProps,a=o.value,ee(ko,r._currentValue),r._currentValue=a,i!==null)if(nt(i.value,a)){if(i.children===o.children&&!Ie.current){t=yt(e,t,n);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var c=i.dependencies;if(c!==null){a=i.child;for(var l=c.firstContext;l!==null;){if(l.context===r){if(i.tag===1){l=mt(-1,n&-n),l.tag=2;var u=i.updateQueue;if(u!==null){u=u.shared;var g=u.pending;g===null?l.next=l:(l.next=g.next,g.next=l),u.pending=l}}i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),Yi(i.return,n,t),c.lanes|=n;break}l=l.next}}else if(i.tag===10)a=i.type===t.type?null:i.child;else if(i.tag===18){if(a=i.return,a===null)throw Error(N(341));a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Yi(a,n,t),a=i.sibling}else a=i.child;if(a!==null)a.return=i;else for(a=i;a!==null;){if(a===t){a=null;break}if(i=a.sibling,i!==null){i.return=a.return,a=i;break}a=a.return}i=a}_e(e,t,o.children,n),t=t.child}return t;case 9:return o=t.type,r=t.pendingProps.children,wn(t,n),o=Ge(o),r=r(o),t.flags|=1,_e(e,t,r,n),t.child;case 14:return r=t.type,o=Ye(r,t.pendingProps),o=Ye(r.type,o),sl(e,t,r,o,n);case 15:return yu(e,t,t.type,t.pendingProps,n);case 17:return r=t.type,o=t.pendingProps,o=t.elementType===r?o:Ye(r,o),eo(e,t),t.tag=1,Oe(r)?(e=!0,vo(t)):e=!1,wn(t,n),hu(t,r,o),Ji(t,r,o,n),na(null,t,r,!0,e,n);case 19:return bu(e,t,n);case 22:return xu(e,t,n)}throw Error(N(156,t.tag))};function Au(e,t){return pc(e,t)}function Nf(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function We(e,t,n,r){return new Nf(e,t,n,r)}function as(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ef(e){if(typeof e=="function")return as(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Na)return 11;if(e===Ea)return 14}return 2}function Dt(e,t){var n=e.alternate;return n===null?(n=We(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function ro(e,t,n,r,o,i){var a=2;if(r=e,typeof e=="function")as(e)&&(a=1);else if(typeof e=="string")a=5;else e:switch(e){case an:return Gt(n.children,o,i,t);case Ca:a=8,o|=8;break;case bi:return e=We(12,n,t,o|2),e.elementType=bi,e.lanes=i,e;case Ci:return e=We(13,n,t,o),e.elementType=Ci,e.lanes=i,e;case Ni:return e=We(19,n,t,o),e.elementType=Ni,e.lanes=i,e;case Kl:return qo(n,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Hl:a=10;break e;case Gl:a=9;break e;case Na:a=11;break e;case Ea:a=14;break e;case St:a=16,r=null;break e}throw Error(N(130,e==null?e:typeof e,""))}return t=We(a,n,t,o),t.elementType=e,t.type=r,t.lanes=i,t}function Gt(e,t,n,r){return e=We(7,e,r,t),e.lanes=n,e}function qo(e,t,n,r){return e=We(22,e,r,t),e.elementType=Kl,e.lanes=n,e.stateNode={isHidden:!1},e}function xi(e,t,n){return e=We(6,e,null,t),e.lanes=n,e}function ki(e,t,n){return t=We(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function _f(e,t,n,r,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=ei(0),this.expirationTimes=ei(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ei(0),this.identifierPrefix=r,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function ss(e,t,n,r,o,i,a,c,l){return e=new _f(e,t,n,c,l),t===1?(t=1,i===!0&&(t|=8)):t=0,i=We(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ba(i),e}function jf(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:on,key:r==null?null:""+r,children:e,containerInfo:t,implementation:n}}function Vu(e){if(!e)return Ut;e=e._reactInternals;e:{if(tn(e)!==e||e.tag!==1)throw Error(N(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Oe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(N(171))}if(e.tag===1){var n=e.type;if(Oe(n))return Vc(e,n,t)}return t}function $u(e,t,n,r,o,i,a,c,l){return e=ss(n,r,!0,e,o,i,a,c,l),e.context=Vu(null),n=e.current,r=je(),o=Mt(n),i=mt(r,o),i.callback=t??null,It(n,i,o),e.current.lanes=o,Cr(e,o,r),Me(e,r),e}function Fo(e,t,n,r){var o=t.current,i=je(),a=Mt(o);return n=Vu(n),t.context===null?t.context=n:t.pendingContext=n,t=mt(i,a),t.payload={element:e},r=r===void 0?null:r,r!==null&&(t.callback=r),e=It(o,t,a),e!==null&&(tt(e,o,a,i),Yr(e,o,a)),a}function To(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function xl(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ls(e,t){xl(e,t),(e=e.alternate)&&xl(e,t)}function zf(){return null}var qu=typeof reportError=="function"?reportError:function(e){console.error(e)};function cs(e){this._internalRoot=e}Bo.prototype.render=cs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(N(409));Fo(e,t,null,null)};Bo.prototype.unmount=cs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Jt(function(){Fo(null,e,null,null)}),t[gt]=null}};function Bo(e){this._internalRoot=e}Bo.prototype.unstable_scheduleHydration=function(e){if(e){var t=xc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ct.length&&t!==0&&t<Ct[n].priority;n++);Ct.splice(n,0,e),n===0&&wc(e)}};function us(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Qo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function kl(){}function Tf(e,t,n,r,o){if(o){if(typeof r=="function"){var i=r;r=function(){var u=To(a);i.call(u)}}var a=$u(t,r,e,0,null,!1,!1,"",kl);return e._reactRootContainer=a,e[gt]=a.current,pr(e.nodeType===8?e.parentNode:e),Jt(),a}for(;o=e.lastChild;)e.removeChild(o);if(typeof r=="function"){var c=r;r=function(){var u=To(l);c.call(u)}}var l=ss(e,0,!1,null,null,!1,!1,"",kl);return e._reactRootContainer=l,e[gt]=l.current,pr(e.nodeType===8?e.parentNode:e),Jt(function(){Fo(t,l,n,r)}),l}function Wo(e,t,n,r,o){var i=n._reactRootContainer;if(i){var a=i;if(typeof o=="function"){var c=o;o=function(){var l=To(a);c.call(l)}}Fo(t,a,e,o)}else a=Tf(n,t,e,o,r);return To(a)}vc=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=Wn(t.pendingLanes);n!==0&&(za(t,n|1),Me(t,ce()),!(H&6)&&(zn=ce()+500,$t()))}break;case 13:Jt(function(){var r=vt(e,1);if(r!==null){var o=je();tt(r,e,1,o)}}),ls(e,1)}};Ta=function(e){if(e.tag===13){var t=vt(e,134217728);if(t!==null){var n=je();tt(t,e,134217728,n)}ls(e,134217728)}};yc=function(e){if(e.tag===13){var t=Mt(e),n=vt(e,t);if(n!==null){var r=je();tt(n,e,t,r)}ls(e,t)}};xc=function(){return Y};kc=function(e,t){var n=Y;try{return Y=e,t()}finally{Y=n}};Mi=function(e,t,n){switch(t){case"input":if(ji(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var o=Do(r);if(!o)throw Error(N(90));Yl(r),ji(r,o)}}}break;case"textarea":Jl(e,n);break;case"select":t=n.value,t!=null&&vn(e,!!n.multiple,t,!1)}};ac=rs;sc=Jt;var Lf={usingClientEntryPoint:!1,Events:[Er,un,Do,oc,ic,rs]},qn={findFiberByHostInstance:Bt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Pf={bundleType:qn.bundleType,version:qn.version,rendererPackageName:qn.rendererPackageName,rendererConfig:qn.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:xt.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=uc(e),e===null?null:e.stateNode},findFiberByHostInstance:qn.findFiberByHostInstance||zf,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Qr=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Qr.isDisabled&&Qr.supportsFiber)try{Po=Qr.inject(Pf),at=Qr}catch{}}$e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Lf;$e.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!us(t))throw Error(N(200));return jf(e,t,null,n)};$e.createRoot=function(e,t){if(!us(e))throw Error(N(299));var n=!1,r="",o=qu;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=ss(e,1,!1,null,null,n,!1,r,o),e[gt]=t.current,pr(e.nodeType===8?e.parentNode:e),new cs(t)};$e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(N(188)):(e=Object.keys(e).join(","),Error(N(268,e)));return e=uc(t),e=e===null?null:e.stateNode,e};$e.flushSync=function(e){return Jt(e)};$e.hydrate=function(e,t,n){if(!Qo(t))throw Error(N(200));return Wo(null,e,t,!0,n)};$e.hydrateRoot=function(e,t,n){if(!us(e))throw Error(N(405));var r=n!=null&&n.hydratedSources||null,o=!1,i="",a=qu;if(n!=null&&(n.unstable_strictMode===!0&&(o=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),t=$u(t,null,e,1,n??null,o,!1,i,a),e[gt]=t.current,pr(e),r)for(e=0;e<r.length;e++)n=r[e],o=n._getVersion,o=o(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,o]:t.mutableSourceEagerHydrationData.push(n,o);return new Bo(t)};$e.render=function(e,t,n){if(!Qo(t))throw Error(N(200));return Wo(null,e,t,!1,n)};$e.unmountComponentAtNode=function(e){if(!Qo(e))throw Error(N(40));return e._reactRootContainer?(Jt(function(){Wo(null,null,e,!1,function(){e._reactRootContainer=null,e[gt]=null})}),!0):!1};$e.unstable_batchedUpdates=rs;$e.unstable_renderSubtreeIntoContainer=function(e,t,n,r){if(!Qo(n))throw Error(N(200));if(e==null||e._reactInternals===void 0)throw Error(N(38));return Wo(e,t,n,!1,r)};$e.version="18.3.1-next-f1338f8080-20240426";function Fu(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Fu)}catch(e){console.error(e)}}Fu(),Fl.exports=$e;var If=Fl.exports,wl=If;wi.createRoot=wl.createRoot,wi.hydrateRoot=wl.hydrateRoot;const Of="modulepreload",Mf=function(e){return"/canzoni/"+e},Sl={},nn=function(t,n,r){let o=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),c=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));o=Promise.allSettled(n.map(l=>{if(l=Mf(l),l in Sl)return;Sl[l]=!0;const u=l.endsWith(".css"),g=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${g}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":Of,u||(f.as="script"),f.crossOrigin="",f.href=l,c&&f.setAttribute("nonce",c),document.head.appendChild(f),u)return new Promise((m,x)=>{f.addEventListener("load",m),f.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(a){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=a,window.dispatchEvent(c),!c.defaultPrevented)throw a}return o.then(a=>{for(const c of a||[])c.status==="rejected"&&i(c.reason);return t().catch(i)})},Bu=b.createContext(void 0),Df=({children:e})=>{const[t,n]=b.useState("dark");b.useEffect(()=>{const i=document.documentElement;t==="dark"?(i.classList.add("dark"),i.classList.remove("light")):(i.classList.remove("dark"),i.classList.add("light"))},[t]);const r=b.useCallback(()=>{n(i=>i==="dark"?"light":"dark")},[]),o=b.useMemo(()=>({theme:t,toggleTheme:r,isDark:t==="dark"}),[t,r]);return s.jsx(Bu.Provider,{value:o,children:e})},Rf=()=>{const e=b.useContext(Bu);if(!e)throw new Error("useTheme must be used within ThemeProvider");return e},Uf=[{id:"una-vertigine",title:"UNA VERTIGINE",artist:"ALESSANDRO ROCCHI",year:"2026",releaseDate:"7 Dicembre 2026",genre:"Canzone d'Autore / Alternative R&B / Indie Rock",spotifyAlbumId:"6UkIYxnROSCoFEbM1VplWu",spotifyAlbumUri:"spotify:album:6UkIYxnROSCoFEbM1VplWu",spotifyAlbumUrl:"https://open.spotify.com/album/6UkIYxnROSCoFEbM1VplWu",spotifyArtistUrl:"https://open.spotify.com/artist/4ofkSpzwPAOaANkHl42aMs",coverUrl:"/images/albums/una-vertigine-cover.jpeg",canvasVideoSrc:"/video/una-vertigine.mp4",tagline:"Dieci racconti sospesi nel vuoto: l’istante esatto prima dell’impatto e il peso delle parole non dette.",synopsis:"«Una Vertigine» è il terzo album di Alessandro Rocchi: dieci brani viscerali in cui la scrittura d’autore incontra sonorità indie rock, alternative R&B, soul notturno e folk acustico.",tracks:[{id:"uv-track-7",number:1,title:"Dentro le persone",spotifyId:"7JsIK7hctDRRQUlNQvXXiL",spotifyUri:"spotify:track:7JsIK7hctDRRQUlNQvXXiL",spotifyUrl:"https://open.spotify.com/track/7JsIK7hctDRRQUlNQvXXiL",sunoId:"6d8603c5-0f4c-4532-92b1-717117e87578",sunoUrl:"https://suno.com/song/6d8603c5-0f4c-4532-92b1-717117e87578",duration:"3:04",durationSeconds:184,mood:"Indie Rock • Conflitto & Disarmo",storyQuote:"«Sotto un cielo senza pace, dietro un vetro illuminato, c’è qualcuno che sorride con il cuore disarmato.»",audioSrc:"/audio/dentro-le-persone.m4a",artworkUrl:"/images/artwork/dentro-le-persone.jpeg",colorDark:"#1e293b",colorLight:"#f1f5f9",highlight:!0,lyrics:`Qui finì male
Non ci sarà un vincitore
Puoi cambiare le parole
Non elimini il terrore
Non cercare una ragione
C’è una guerra nelle strade
Una dentro le persone

È incredibile
Come cambi espressione
Quando il mondo ti presenta
Il conto della tua rivoluzione
Fuori una volta
Taglia in due la notte
Dentro cerchi ancora un colpevole
Per le tue sconfitte

Sotto un cielo senza pace
Dietro un vetro illuminato
C’è qualcuno che sorride
Con il cuore disarmato

È invisibile
La linea che ti separa
Dagli slogan che cantavi
E dalla mano che ora spara
Mentre un van blindato
Illumina la notte
Ti fermi a riflettere sul fallimento
Delle tue tante lotte

Sotto un cielo senza pace
Dietro un vetro illuminato
C’è qualcuno che sorride
Con il cuore disarmato

Qui finirà male
Non ci sarà un vincitore
Se cambiare le parole
Non elimina il clamore
Non cercare una ragione
C’è una guerra nelle strade
Una dentro le persone

Dietro un vetro illuminato
Con il cuore disarmato
C’è qualcuno che sorride
Senza aver dimenticato
È incredibile
Come il tempo ci spogli
Di tutte le certezze
Del disprezzo che non cogli`},{id:"uv-track-8",number:2,title:"Se il buio ti mette paura",spotifyId:"4l6HO47bPdwZYxkfW99Vhy",spotifyUri:"spotify:track:4l6HO47bPdwZYxkfW99Vhy",spotifyUrl:"https://open.spotify.com/track/4l6HO47bPdwZYxkfW99Vhy",sunoId:"e393d846-a7a6-4baa-a258-62360b7967c7",sunoUrl:"https://suno.com/song/e393d846-a7a6-4baa-a258-62360b7967c7",duration:"3:49",durationSeconds:229,mood:"Alternative Pop • Notturno & Protezione",storyQuote:"«Tu guarda davanti, ti guido, non serve sapere perché: se il buio ti mette paura ci sono io prima di te.»",audioSrc:"/audio/se-il-buio-ti-mette-paura.m4a",artworkUrl:"/images/artwork/se-il-buio-ti-mette-paura.jpeg",colorDark:"#0f172a",colorLight:"#e2e8f0",highlight:!0,lyrics:`Non guardare giù
Guarda dove metto i piedi
La porta è aperta
Ti basta che mi credi
Ti tengo la torcia
Tu tienimi il mio passo
Se manca la strada
Non guardare in basso
Cammina piano nel buio
Non chiedermi dove si va
Se siamo arrivati fin qua
Qualcosa ci riporterà
Tu guarda davanti ti guido
Non serve sapere perché
Se il buio ti mette paura
Ci sono io prima di te
Cammina piano nel buio

Mi chiedi chi è stato
Ti dico nessuno
Ma copro col palmo
Quel nome sul muro
Scendi giù
Cammina piano nel buio
Non chiedermi dove si va
Se siamo arrivati fin qua
Qualcosa ci riporterà
Tu guarda davanti ti guido
Non serve sapere perché
Se il buio ti mette paura
Ci sono io prima di te
Cammina piano nel buio

Ti tengo la torcia
Tu tienimi il mio passo
Se manca la strada
Lo inventiamo dal basso
Mi chiedi quanto manca
Ti dico poco
Ho contato i gradini
Ho perso il conto
Scendi giù
Cammina piano nel buio
Non chiedermi dove si va
Se siamo arrivati fin qua
Qualcosa ci riporterà
Tu guarda davanti ti guido
Non serve sapere perché
Se il buio ti mette paura
Ci sono io prima di te
Cammina piano nel buio
Mi guardi e mi chiedi
Ma chi stai cercando
La chiave è sul tavolo
Io sto ancora aspettando
La porta è socchiusa
Di sopra c’è il giorno
Mi dici vieni
Ma io non mi volto
Scendi giù
Non c’è più nessuno

Cammina piano nel buio
Non chiedermi dove si va
Ho detto che so la strada
Ma non so tornare di là
Tu guarda davanti ti guido
Non serve sapere perché
Se il buio ti mette paura
Ci sono io prima di te
Cammina piano nel buio
Cammina piano nel buio`},{id:"uv-track-6",number:3,title:"Sono la cosa migliore che hai",spotifyId:"5QQ1endUiq0YtACgRWWuj1",spotifyUri:"spotify:track:5QQ1endUiq0YtACgRWWuj1",spotifyUrl:"https://open.spotify.com/track/5QQ1endUiq0YtACgRWWuj1",sunoId:"f82aa1fc-42f8-441c-9872-86f265f54ed4",sunoUrl:"https://suno.com/song/f82aa1fc-42f8-441c-9872-86f265f54ed4",duration:"3:25",durationSeconds:205,mood:"Indie Cantautorale • Lucidità & Rancore",storyQuote:"«Tu tieni la foto col filtro migliore, io quella sfocata, chissà chi ha ragione: sono io la cosa migliore che avrai.»",audioSrc:"/audio/sono-la-cosa-migliore-che-hai.m4a",canvasVideoSrc:"/video/sono-la-cosa-migliore-che-hai.mp4",artworkUrl:"/images/artwork/sono-la-cosa-migliore-che-hai.jpeg",colorDark:"#1e293b",colorLight:"#f1f5f9",highlight:!0,lyrics:`Spegni l’insegna del bar qui di fronte,
sulla cartolina non leggo più niente.
Ti vedo sorridere, lo trovo indecente:
quel posto sul mare che avevi in mente,
ci vado da solo, tanto è pieno di gente.
Respiro a scatti, conosco la frase
che stai per dirmi, ti manca il fiato.

Ma riesci a mentirmi, allora che vita
senza colore, che strano rumore
dal ventilatore: chiudi la porta,
due mandate, facciamo mattino,
farci del male.

Sono la cosa più importante che hai
e questa è la peggiore delle cose che fai,
e non ripetere di nuovo «lo sai»:
sono io la cosa migliore che avrai.

Domani dirai che esagero sempre,
che faccio tremila processi per niente.
Domani dirai che non so stare al mondo,
che prendo una cosa e ci giro un po’ intorno.
Ci dividiamo persino gli amici,
le cene saltate, le frasi infelici:
tu tieni la foto col filtro migliore,
io quella sfocata, chissà chi ha ragione.

E allora che vita senza colore,
tanto domani avremo un’altra versione:
racconta alle amiche che sono impazzito,
che sono la scheggia che ti ha ferito.

Sono la cosa più importante che hai
e questa è la peggiore delle cose che fai,
e non ripetere di nuovo «lo sai»:
sono io la cosa migliore che avrai,
e questa è la peggiore versione che dai.
Sono la cosa migliore che hai
e questa è la peggiore delle cose che fai,
e non ripetere di nuovo «lo sai»:
sono io la cosa migliore che avrai.

Perdonami adesso, domani vediamo:
ci scambiamo le colpe, le chiavi, il divano.
Tu cambi la storia e scegli il finale,
ti vedo sorridere, mi fa stare male.

Sono io la cosa migliore che avrai
e questa è la peggiore delle cose che fai,
e non ripetere di nuovo «lo sai»:
sono io la cosa migliore che hai.
Sono la cosa migliore che hai
e questa è la peggiore versione che dai,
e non ripetere di nuovo «lo sai»:
sono io la cosa migliore che avrai.
Sono la cosa più importante che hai
e questa è la peggiore delle cose che fai,
e non ripetere di nuovo «lo sai»:
sono io la cosa migliore che avrai.`},{id:"uv-track-4",number:4,title:"Sepolto nel tuo gelo",spotifyId:"3SuNNWHu9vklTc2H5h2fhF",spotifyUri:"spotify:track:3SuNNWHu9vklTc2H5h2fhF",spotifyUrl:"https://open.spotify.com/track/3SuNNWHu9vklTc2H5h2fhF",sunoId:"048418ee-bd18-4499-8e74-f1889435859a",sunoUrl:"https://suno.com/song/048418ee-bd18-4499-8e74-f1889435859a",duration:"3:03",durationSeconds:183,mood:"Indie Folk / Acoustic Ballad • Gelo & Brace",storyQuote:"«Su in cima alla montagna dove il freddo morde i denti, mi hai sepolto nel tuo gelo finché il sole è filtrato.»",audioSrc:"/audio/sepolto-nel-tuo-gelo.m4a",canvasVideoSrc:"/video/sepolto-nel-tuo-gelo.mp4",artworkUrl:"/images/artwork/sepolto-nel-tuo-gelo.jpeg",colorDark:"#1e293b",colorLight:"#f1f5f9",highlight:!0,lyrics:`Respiro il fondo del tuo profumo
come vapore che resta sul fiore.
Non ero il tipo da tenerti:
riprendilo, lascialo scivolare,
riprendilo, che il buio ti prenda.

Ti muovevi come argento sulla marea,
un bastimento che mi sfugge di mano.
Le tue dita scrivevano, poi più niente.
Ferma, ferma,
che la notte si avvicina.

Ferma, ferma,
che la notte si avvicina.
Su in cima alla montagna,
dove il freddo morde i denti,
mi hai sepolto nel tuo gelo
finché il sole è filtrato.
Giù in fondo alla vallata,
dove il canyon tiene il fiato,
era una scintilla per te,
ma adesso la brace dorme.

Mi amavi muta,
fuori portata,
un sermone che sfuma
perso nel salto.
Questa strada tracciata in linee fragili,
questa strada tracciata in linee fragili,
questa strada tracciata in linee fragili.

Su in cima alla montagna,
dove il freddo morde i denti,
mi hai sepolto nel tuo gelo
finché il sole è filtrato.
Giù in fondo alla vallata,
dove il canyon tiene il fiato,
era una scintilla per te,
ma adesso la brace dorme.`},{id:"uv-track-9",number:5,title:"Restare",spotifyId:"1J8eLeO226EEje2oAvUXct",spotifyUri:"spotify:track:1J8eLeO226EEje2oAvUXct",spotifyUrl:"https://open.spotify.com/track/1J8eLeO226EEje2oAvUXct",sunoId:"fe8f200d-b4b0-470d-ae8c-d82036215a27",sunoUrl:"https://suno.com/song/fe8f200d-b4b0-470d-ae8c-d82036215a27",duration:"3:58",durationSeconds:238,mood:"Indie Rock / Late-Night R&B • Respiro & Presenza",storyQuote:"«La vita è bella quando va piano, quando non devi arrivare lontano: restare, respirare, sentire tutto senza capire.»",audioSrc:"/audio/restare.m4a",artworkUrl:"/images/artwork/restare.jpeg",colorDark:"#1e293b",colorLight:"#f1f5f9",highlight:!0,lyrics:`Ci perdiamo dentro al tempo
senza chiederci perché,
l’aria non promette niente,
la respiriamo così com’è.

La vita è bella quando va piano,
quando non devi arrivare lontano,
quando non devi fuggire via,
quando sei tu la tua direzione.
Restare,
respirare,
sentire tutto senza capire.

Ci copriamo nella corrente
senza un posto dove andare,
con il mondo indifferente
che ci guarda attraversare.

Ci parliamo sottovoce
di quello che sappiamo già,
certe cose senza voce
hanno più sincerità.

La vita è bella quando va piano,
quando non devi arrivare lontano,
quando ti lasci portare via
senza sapere la direzione.
Restare,
respirare,
sapere tutto senza capire.

Fuggire,
fuggire.

Ci spogliamo di quello che nascondiamo,
le nostre fragili paure,
tutto il coraggio che non mostriamo,
le cose piccole e sicure.

La vita è bella quando va piano,
quando ti sfiora e ti prende la mano,
quando non devi fuggire via,
quando sei tu la tua direzione.
Restare,
respirare,
sentire tutto senza capire.

Fuggire,
fuggire.
La vita è bella quando va piano.
Fuggire,
fuggire.`},{id:"uv-track-10",number:6,title:"Tutto quello che cerchiamo",spotifyId:"2LhFkEkvNOUPfCGLJ6D62L",spotifyUri:"spotify:track:2LhFkEkvNOUPfCGLJ6D62L",spotifyUrl:"https://open.spotify.com/track/2LhFkEkvNOUPfCGLJ6D62L",sunoId:"cbeb60e4-2135-404b-94a0-7a3125c2e67e",sunoUrl:"https://suno.com/song/cbeb60e4-2135-404b-94a0-7a3125c2e67e",duration:"3:37",durationSeconds:217,mood:"Indie Soul / Mellow R&B • Esitazione & Equilibrio",storyQuote:"«Un piano perfetto per non fallire, basta non scegliere, basta sparire: tengo le porte a metà, per prudenza, chiamo equilibrio la mia assenza.»",audioSrc:"/audio/tutto-quello-che-cerchiamo.m4a",artworkUrl:"/images/artwork/tutto-quello-che-cerchiamo.jpeg",colorDark:"#334155",colorLight:"#f1f5f9",highlight:!0,lyrics:`Una piccola scatola sotto il letto,
ci tengo le cose che non ho ancora detto.
Ne prendo una a caso e la lascio parlare,
è un po’ la mia cura per non naufragare.

Ho una risposta per ogni domanda,
una frase gentile, una parola che conta.
E poi riattacco con un sorriso educato
come se niente mi avesse toccato.

C’è sempre una scusa che sembra sincera,
un «forse domani», un «vediamo stasera».
Teniamo le scelte sospese e chissà,
sperando che il tempo deciderà.

Un piano perfetto per non fallire,
basta non scegliere, basta sparire.
Tengo le porte a metà, per prudenza,
chiamo equilibrio la mia assenza.
Tutto quello che cerchiamo è niente
e ci mettiamo di lato:
si vede bene lo stesso.

Conservo i biglietti di treni mai presi,
le bozze dei messaggi, i buoni scaduti.
Ho detto «vediamo» per prendere tempo,
che è un modo elegante di dire non c’entro.

Ho sempre una frase per chi mi domanda,
è una frase gentile, la risposta che conta.
E poi riattacco con un sorriso educato
come se niente mi avesse toccato.

Ho un calendario con giorni da fare,
tre appuntamenti da disdire e rimandare.
Preparo battute per ogni occasione,
se ridono tutti, salvo la situazione.

Un piano perfetto per non fallire,
basta non scegliere, basta sparire.
Tengo le porte a metà, per prudenza,
chiamo equilibrio la mia assenza.

Tutto quello che cerchiamo è niente
se ci mettiamo di lato.
Tutto quello che cerchiamo è niente
e ci mettiamo di lato:
si vede bene lo stesso.

Forse rimando, forse perché se non mi muovo non perdo me.
Un piano perfetto per non fallire,
basta non scegliere, basta sparire.
Tengo le porte a metà, per prudenza,
ma non entra nessuno, nemmeno l’assenza.
Un piano perfetto, non fa una piega,
nessuno mi lascia se nessuno mi lega.
Non ho mai perso quello che non ho:
funziona benissimo.
E ci mettiamo di lato.

Tutto quello che cerchiamo è niente
e ci mettiamo di lato.`},{id:"uv-track-5",number:7,title:"Odio questa fase",spotifyId:"2ZzcO9dVXocimeCkRqs3u0",spotifyUri:"spotify:track:2ZzcO9dVXocimeCkRqs3u0",spotifyUrl:"https://open.spotify.com/track/2ZzcO9dVXocimeCkRqs3u0",sunoId:"8e6f71ad-d79c-4f3b-8f68-43b180bb5f2f",sunoUrl:"https://suno.com/song/8e6f71ad-d79c-4f3b-8f68-43b180bb5f2f",duration:"2:42",durationSeconds:162,mood:"Indie Rock / Alternative R&B • In Bilico",storyQuote:"«Odio questa fase, questo restare a metà: con un piede sulla porta, che freddo in città.»",audioSrc:"/audio/odio-questa-fase.m4a",canvasVideoSrc:"/video/odio-questa-fase.mp4",artworkUrl:"/images/artwork/odio-questa-fase.jpeg",colorDark:"#1e293b",colorLight:"#f1f5f9",highlight:!0,lyrics:`Odio questa fase,
questo restare a metà.
Posso richiamarti?
Non so cosa ti va.
Mi deludi sempre,
ho inseguito il brivido:
forse è ora di cambiare strada,
di smetterla col fisico.

Odio questa fase,
questo restare a metà,
tra le luci dei lampioni vago per la città.
Cosa prendi?
Qualcosa di caldo.
Rimani seduta,
restiamo più a lungo.
Cosa lasci
cadere per terra?
Un volo con schianto in Inghilterra.
Non abbiamo risolto,
mi chiedi cosa provo:
non so che dire,
ti lascio finire.

Odio questa fase,
questo restare a metà:
con un piede sulla porta ascolto le tue verità.
Tu non cambi niente,
punti tutto sul brivido:
forse è ora di cambiare strada,
di smetterla col fisico.

Odio questa fase,
questo restare a metà:
con un piede sulla porta, che freddo in città.
Cosa siamo?
Rispondimi onesta,
siediti più vicino,
non fuggire, resta.
Cosa abbiamo?
Bisogna ancora dirci le solite cose?
Meglio non sentirci,
non abbiamo risolto.
Mi chiedi cosa provo:
non so che dire,
ti lascio finire.

Le tazze sono vuote, fuori è ancora lunedì:
non abbiamo detto niente e siamo rimasti qui.

Odio questa fase,
questo restare a metà:
non so se chiamarti,
non so cosa ti va.`},{id:"uv-track-3",number:8,title:"Non mi puoi più chiamare",spotifyId:"1RNPT1m1u0gZGPGJs7TenV",spotifyUri:"spotify:track:1RNPT1m1u0gZGPGJs7TenV",spotifyUrl:"https://open.spotify.com/track/1RNPT1m1u0gZGPGJs7TenV",sunoId:"f0863900-8cb4-421b-b29e-99034515b996",sunoUrl:"https://suno.com/song/f0863900-8cb4-421b-b29e-99034515b996",duration:"3:43",durationSeconds:223,mood:"Indie Rock / Alternative R&B • Distacco & Verità",storyQuote:"«Sono a un passo dal dimenticarti, dalla voglia di ricominciare, a un passo da una vita in cui non mi puoi più chiamare.»",audioSrc:"/audio/non-mi-puoi-piu-chiamare.m4a",canvasVideoSrc:"/video/non-mi-puoi-piu-chiamare.mp4",artworkUrl:"/images/artwork/non-mi-puoi-piu-chiamare.jpeg",colorDark:"#0f172a",colorLight:"#e2e8f0",highlight:!0,lyrics:`Ci scambiamo profili, cuori e fotografie,
poi ognuno riprende con le proprie bugie.
Sappiamo chi ha vinto, chi ha perso e chi mente,
chi ha fatto discorsi per non dire niente.

Ti avvicini quando il mondo ti va storto,
poi ritorni alla tua vita e io mi scordo.
Quando prendi a respirare te ne vai,
come se non fosse successo mai.

È sincero:
siamo qui perché ti manco davvero?
Siamo qui perché sei stanco,
oppure è vero che ti manco?

Sono a un passo dal dimenticarti,
dalla voglia di ricominciare,
a un passo da una vita in cui
non mi puoi più chiamare.

Ma quando la notte ci chiede chi siamo,
e si spegne il tremore di fondo,
troviamo una voce dall'altra parte del mondo.

Un tizio alla radio oggi promette una svolta,
un esperto che spiega, una cosa alla volta.
La benzina aumenta a causa del vento
e dovrei dopotutto ritenermi contento.

Ti avvicini quando il mondo ti va storto,
poi riprendi la tua vita e io mi scordo.
Quando torni a respirare te ne vai,
come se non fosse successo mai.

È sincero:
sono un rifugio o qualcosa di vero?
Siamo qui perché sei stanco,
o siamo qui perché ti manco?

Sono a un passo dal dimenticarti,
dalla voglia di ricominciare,
a un passo da una vita in cui
non mi puoi più chiamare.

Ma quando la notte ci chiede chi siamo
e smettiamo di girarci in tondo,
troviamo una voce
dall'altra parte del mondo.

E se bastasse fermarsi,
lasciare da parte chi ha ragione?
Se ascoltarsi davvero
fosse la soluzione?

Sono a un passo dal dimenticarti,
dalla voglia di scappare,
a un passo da una vita in cui
non devo più aspettare.

Ma quando la notte ci chiede chi siamo
e si spegne il rumore di fondo,
cerchiamo una voce
dall'altra parte del mondo.

Ci mostriamo felici almeno in fotografia,
poi ognuno riprende con la propria bugia.`},{id:"uv-track-2",number:9,title:"Una vertigine",spotifyId:"6NLuJgJQ1mimJjdF03OrS8",spotifyUri:"spotify:track:6NLuJgJQ1mimJjdF03OrS8",spotifyUrl:"https://open.spotify.com/track/6NLuJgJQ1mimJjdF03OrS8",sunoId:"aae0a054-7827-405c-9629-e14d4d6fe224",sunoUrl:"https://suno.com/song/aae0a054-7827-405c-9629-e14d4d6fe224",duration:"3:42",durationSeconds:222,mood:"Late-Night Neo-Soul • Gravità Zero",storyQuote:"«Sei l'unico traffico che ho nella testa, e mi chiedo se è il caso di spingermi oltre, se farti vedere la faccia più onesta.»",audioSrc:"/audio/una-vertigine.m4a",canvasVideoSrc:"/video/una-vertigine.mp4",artworkUrl:"/images/artwork/una-vertigine.jpeg",colorDark:"#1e293b",colorLight:"#e2e8f0",highlight:!0,lyrics:`Sono come appena atterrato
sull'altra faccia della luna,
per poco non finivo stecchito,
non so se questo è ciò che chiamano fortuna.
Mi gira la testa a furia di fissarti
da questo lato della stanza,
non riesco a distrarmi, vorrei decifrarti:
sei un'interessante dissonanza.

Non so che piega prenderà stasera,
ma mi ci butto, se ti butti anche tu.
Cerco di leggere ogni tuo movimento
per fare la mossa che non ti aspetti più.

Dimmi lo senti, lo senti il boato?
La senti la scossa così come me?
Lo senti il contatto, il respiro bloccato?
Lo senti che trema così come me?
Sei l'unico traffico che ho nella testa
e mi chiedo se è il caso di spingermi oltre,
se farti vedere la faccia più onesta.

Se io ti mostrassi per un solo momento
esattamente tutto quello che sento,
spero che mi tiri su se tocco il fondale:
io non ti farei mai e poi mai del male,
io non ti lascerei cadere giù.

Non so che piega prenderà stasera,
ma mi ci butto, se ti butti anche tu.
Cerco di leggere ogni tuo movimento
per fare la mossa che non ti aspetti più.

Dimmi lo senti, lo senti il boato?
La senti la scossa così come me?
Lo senti il contatto, il respiro bloccato?
Lo senti che trema così come me?
Sei l'unico traffico che ho nella testa
e mi chiedo se è il caso di spingermi oltre,
se farti vedere la faccia più onesta.

Se io ti mostrassi per un solo momento...
E spero che mi salvi se affogo,
e spero che mi salvi se affogo,
io non ti lascerei cadere mai.

Sto finendo in coma, sei una vertigine,
una botta al cervello, una vertigine.
Sì, sei una vertigine.
Una vertigine.`},{id:"uv-track-1",number:10,title:"Dirti addio",spotifyId:"79S4ji8oV4EG7ZdqJyLKZa",spotifyUri:"spotify:track:79S4ji8oV4EG7ZdqJyLKZa",spotifyUrl:"https://open.spotify.com/track/79S4ji8oV4EG7ZdqJyLKZa",sunoId:"0eaa3423-2cbe-493a-8497-05806caa6656",sunoUrl:"https://suno.com/song/0eaa3423-2cbe-493a-8497-05806caa6656",duration:"3:27",durationSeconds:207,mood:"Indie Ballad • Assenza & Memoria",storyQuote:"«Non ho fatto in tempo a salutare, a dirti resta o almeno guarda indietro: sei scivolato via senza parlare, come una crepa che attraversa il vetro.»",audioSrc:"/audio/dirti-addio.m4a",canvasVideoSrc:"/video/dirti-addio.mp4",artworkUrl:"/images/artwork/dirti-addio.jpeg",colorDark:"#334155",colorLight:"#f1f5f9",highlight:!0,lyrics:`Con le mani strette contro il tempo,
disegnavamo case sul cemento,
un piano a lungo termine insperato
mentre agosto ci toglieva il fiato.

Ogni parola rimasta nella gola
pesa di più del traffico alle sei,
se avessi un’ora, solo un’altra notte,
non chiederei chi siamo o cosa sei.

Domani inventerò per ogni cosa un posto,
per non cercarti in quello che è rimasto.

Non ho fatto in tempo a salutare,
a dirti resta o almeno guarda indietro,
sei scivolato via senza parlare,
come una crepa che attraversa il vetro.
Nessun avviso,
nessuna ragione,
nemmeno un ciao alla stazione.
Dirti addio.
Dirti addio.

Le istantanee col bordo consumato
mentono bene sui pomeriggi spesi;
ci credevamo al riparo dall’inverno,
con tutti i nostri domani sottintesi.

Adesso questa stanza è una trincea,
le sedie sono tutte da spostare,
le chiavi, i libri, i conti da rifare,
mi muovo piano per dissimulare.

Non ho fatto in tempo a dirti addio,
eri già lontano mentre eri ancora mio.
Non una parola, non una ragione,
solo una porta chiusa in piena confusione.
E fuori tutto corre, tutto resta uguale,
sono diventato un posto da evitare.
Non ho fatto in tempo, non ti ho detto addio:
hai raccolto tutto, non ti ho detto addio.

Domani inventerò per ogni cosa un posto,
per non cercarti in quello che è rimasto.

Non ho fatto in tempo a salutare,
a dirti resta o almeno guarda indietro,
sei scivolato via senza parlare,
come una crepa che attraversa il vetro.
Nessun avviso,
nessuna ragione,
solo i tuoi passi oltre il portone.
Dirti addio.
Dirti addio.

Ieri c'era ancora il tuo sapore sulle dita,
il tuo disordine in mezzo alla mia vita.`}],credits:{lyricsAndMusic:"Alessandro Rocchi",production:"Alessandro Rocchi",mixAndMaster:"Studio Mastering 2026",artwork:"Alessandro Rocchi 2026",label:"Indipendente"},sunoAlbumId:"50dffe78-6afd-491f-a37b-cc279c59683f",sunoAlbumUrl:"https://suno.com/album/50dffe78-6afd-491f-a37b-cc279c59683f"},{id:"non-ce-vita-su-marte",title:"NON C'È VITA SU MARTE",artist:"ALESSANDRO ROCCHI",year:"2026",releaseDate:"3 Ottobre 2026",genre:"Indie Rock / Alternative Pop",spotifyAlbumId:"33cFCxvEf8Pv7wV6I2qxvq",spotifyAlbumUri:"spotify:album:33cFCxvEf8Pv7wV6I2qxvq",spotifyAlbumUrl:"https://open.spotify.com/album/33cFCxvEf8Pv7wV6I2qxvq",spotifyArtistUrl:"https://open.spotify.com/artist/4ofkSpzwPAOaANkHl42aMs",coverUrl:"https://i.scdn.co/image/ab67616d0000b273c0e02085128d6003e58aea55",tagline:"Un viaggio sonoro tra desolazione interiore e l'immensità rossa dello spazio.",synopsis:"«Non C'è Vita Su Marte» è un'opera concettuale viscerale e lucida, dove le chitarre avvolgenti e le atmosfere sintetiche si fondono con testi intimi e universali. Un viaggio che esplora l'assenza, la ricerca di senso nelle stanze vuote e la consapevolezza che forse il vuoto non è altrove nell'universo, ma dentro di noi.",tracks:[{id:"track-1",number:1,title:"Non C'è Vita Su Marte",spotifyId:"5hYKaOTMKS2prAv9ZeT0cp",spotifyUri:"spotify:track:5hYKaOTMKS2prAv9ZeT0cp",spotifyUrl:"https://open.spotify.com/track/5hYKaOTMKS2prAv9ZeT0cp",duration:"3:44",durationSeconds:224,audioSrc:"/audio/track-1.m4a",canvasVideoSrc:"/video/track-1.mp4",artworkUrl:"/images/artwork/track-1.jpeg",mood:"Cosmico • Evasione • Title Track",storyQuote:"«Certe domeniche sembrano infinite: le persone si perdono proprio quando si sono capite.»",colorDark:"#2c1520",colorLight:"#f8f9fa",highlight:!0,lyrics:`Le serenate non le ho mai cantate
Ho scritto a trent'anni due lettere d’amore
Ce le ho ancora qui, non le ho mai imbucate
Certe domeniche sembrano infinite
Le persone si perdono proprio quando si sono capite

So spiegarti perché il mondo gira male
Perché i cani abbaiano prima del temporale
E pure a Hormuz le navi sono in fila
E poi la borsa di Mosca è di nuovo in rovina

Ma quando mi chiedi se penso ancora a te
Ma quando mi chiedi se penso ancora a te
Parlo del tempo, di quanto costa il pane
Del governo e del senso delle cose lontane
Ho letto che stanotte cambia la corrente
E forse domattina nevica sul continente
Non hanno trovato vita su Marte
Eh pazienza, da qui si riparte

So come cambiano le regole del gioco
Come si spegne una fiamma col poco
So dirti quante stelle mancano all'appello
E perché esco sempre senza ombrello

Ma quando mi chiedi se penso ancora a te
Ma quando mi chiedi se penso ancora a te
Parlo del tempo, di quanto costa il pane
Del governo e del senso delle cose lontane
Ho letto che stanotte cambia la corrente
Il cielo tiene in serbo qualcosa per la gente
Non hanno trovato vita su Marte
Eh pazienza, da qui si riparte

Ma se mi chiedi soltanto: “Ti manco?”
Se mi chiedi soltanto: “Ti manco?”
Guardo per terra  dico solo che sono un po' stanco
Ho dormito poco e male...
Ho dormito poco e male.

Non c'è vita su Marte...
Eh pazienza.`,sunoId:"ea8c0e88-3ec9-4825-bf56-dd7bff382d54",sunoUrl:"https://suno.com/song/ea8c0e88-3ec9-4825-bf56-dd7bff382d54"},{id:"track-2",number:2,title:"Perché Sei Dovuto Andare Via",spotifyId:"4EdsJa4STDLBYxiyaPqYkz",spotifyUri:"spotify:track:4EdsJa4STDLBYxiyaPqYkz",spotifyUrl:"https://open.spotify.com/track/4EdsJa4STDLBYxiyaPqYkz",duration:"3:32",durationSeconds:212,audioSrc:"/audio/track-2.m4a",canvasVideoSrc:"/video/track-2.mp4",artworkUrl:"/images/artwork/track-2.jpeg",mood:"Malinconia • Nostalgia • Ricordo",storyQuote:"«Ho questa strana sensazione di averti perso prima ancora di poterti salutare.»",colorDark:"#862e9c",colorLight:"#faf5ff",lyrics:`Dimmi che non è vero, perché sei dovuto andare via?
Dimmi che non è vero, non riesco a lasciarti andare,
ho questa strana sensazione di averti perso
prima ancora di poterti salutare.

E anche se nel fondo del cuore so che eri soltanto un sogno resta qualcosa che non trova pace un filo tirato tra il buio e la luce ancora sospeso tra noi tra me e te.

Dimmi che non è vero, perché sei dovuto andare via?
Dimmi che non è vero, non riesco a lasciarti andare,
come se avessi preso la parte più fragile di me
e l'avessi portata via senza parlare.

Il dolore del distacco che arrivi in un istante o consumi piano conosce la strada per tornare si siede accanto a me senza fare rumore e nessun suono sa più raggiungermi nel punto esatto dove arrivavi tu.

Ora mi hai lasciato il silenzio,
quello che resta quando tutto se ne va.
E io lo chiamo ancora per nome,
come se potesse rispondermi.

Dimmi che non è vero, perché sei dovuto andare via?

Dimmi che non è vero, non riesco a lasciarti andare.

Non riesco a lasciarti andare...

tra me e te.`,sunoId:"64f4d2b2-21df-443f-9f84-68463a69f62a",sunoUrl:"https://suno.com/song/64f4d2b2-21df-443f-9f84-68463a69f62a"},{id:"track-3",number:3,title:"Rumore",spotifyId:"6CuVZoFr5oCCsbPQKrAO6u",spotifyUri:"spotify:track:6CuVZoFr5oCCsbPQKrAO6u",spotifyUrl:"https://open.spotify.com/track/6CuVZoFr5oCCsbPQKrAO6u",duration:"4:02",durationSeconds:242,audioSrc:"/audio/track-3.m4a",canvasVideoSrc:"/video/track-3.mp4",artworkUrl:"/images/artwork/track-3.jpeg",mood:"Distorsione • Caos Urbano • Elettrico",storyQuote:"«Ma quanto costa il silenzio quando sai da che parte stare?»",colorDark:"#d9480f",colorLight:"#fff9db",highlight:!0,lyrics:`Lo sento ancora… shhh… la televisione parla dal soffitto
vedo il torto vestirsi da giusto, non so più cosa ho capito
parole in bocca, ma chi le ha dette non sono io

e va… e va… e gira in tondo
apro la bocca ma mi resta tutto dentro
mmm… non lo so
se devo urlare o stare zitto

troppo forte… troppo forte… la luce accesa
stare zitto… non stare zitto… oppure lascia fare
respiro… non respiro… più, ora
rumore… rumore… rumore… nella testa
mmm-mm… troppo forte… troppo forte…
mmm-mm… e affogo nel silenzio

gente in coda
con gli occhi sul telefono
uno promette
come se fosse vero
c'è chi ha ragione
prima ancora di parlare
e chi ha già perso
ma non lo vuole raccontare

va… va… si spezza e poi sale
dico "non è affar mio" ma mi fa male
mmm… non lo so
se devo urlare o stare zitto

troppo forte… troppo forte… la luce accesa
stare zitto… non stare zitto… oppure lascia stare
respiro… non respiro… più, ora
rumore… rumore… rumore… nella testa
mmm-mm… troppo forte… troppo forte…
mmm-mm… e affogo nel silenzio

hmm… ho provato a ignorarlo
ma mi è rimasto addosso
ogni volta che ho detto
"non mi riguarda"
shhh… shhh… ho abbassato gli occhi
per non finire dentro la storia
ma quanto costa il silenzio
quando sai da che parte stare?

troppo forte… troppo forte… la luce accesa
mmm-mm… mmm-mm… quello che non dico
rumore… rumore… si spegne adesso
nella testa… nella testa…
ma non fuori da me`,sunoId:"74710361-258f-484a-92bd-00e8a58d6337",sunoUrl:"https://suno.com/song/74710361-258f-484a-92bd-00e8a58d6337"},{id:"track-4",number:4,title:"Non Sono Più Niente.",spotifyId:"1OQUiDCu92axKhF3vyWFrp",spotifyUri:"spotify:track:1OQUiDCu92axKhF3vyWFrp",spotifyUrl:"https://open.spotify.com/track/1OQUiDCu92axKhF3vyWFrp",duration:"3:17",durationSeconds:197,audioSrc:"/audio/track-4.m4a",canvasVideoSrc:"/video/track-4.mp4",artworkUrl:"/images/artwork/track-4.jpeg",mood:"Vulnerabilità • Nudità Emotiva • Rinascita",storyQuote:"«Ostento un rigore da asceta d’oriente, ma basta una tua sillaba e non sono più niente.»",colorDark:"#212529",colorLight:"#f1f3f5",lyrics:`Cede la strada quando incroci i miei passi,
sai bene con che scusa sotterrarmi di sassi.
Ostento un rigore da asceta d’oriente,
ma basta una tua sillaba e non sono più niente.

Iris,
mi ferisci l'orgoglio senza versare sangue,
dici che «è finita» e poi resti immobile fra le mie gambe.
Se perdo la tua carne resto solo coi cani,
e sono fragile, vedi,
se mi lasci le mani.

Manovri le parole col cinismo del boia,
trasformi ogni mia rabbia in una stupida noia.
Sei lucida e spietata mentre prendi la mira,
poi scegli quella frase così non si respira.

Conosci le mie crepe e le rendi più fragili,
mi vendi delle tregue tra silenzi difficili.
Accendi le parole come se fosse un gioco,
poi soffi sulle braci per spegnere il fuoco.

Iris,
Cede la strada quando incroci i miei passi,
sai bene con che scusa sotterrarmi di sassi.
Ostento un rigore da asceta d’oriente,
ma basta una tua sillaba e non sono più niente.

Iris,
mi ferisci l'orgoglio senza versare sangue,
dici che «è finita» e poi resti immobile fra le mie gambe.
Se perdo la tua carne resto solo coi cani,
e sono fragile, vedi,
se mi lasci le mani.

la voce che cerca il tuo nome non trova più niente,
trova il veleno che inghiotte ed è trasparente.
Mi pare un inganno, non ha senso la trama:
eri tu che di giorno mi aspettavi per strada.

Iris,
Cede la strada quando incroci i miei passi,
sai bene con che scusa sotterrarmi di sassi.
Ostento un rigore da asceta d’oriente,
ma basta una tua sillaba e non sono più niente.

Iris,
mi ferisci l'orgoglio senza versare sangue,
dici che «è finita» e poi resti qui fra le mie gambe.
Se perdo la tua carne resto solo coi cani,
e sono fragile, vedi,
se mi lasci le mani.`,sunoId:"534d1b19-754a-47ca-a81f-1ffcd0732d90",sunoUrl:"https://suno.com/song/534d1b19-754a-47ca-a81f-1ffcd0732d90"},{id:"track-5",number:5,title:"Quello Che Resta",spotifyId:"5sG3WSmB4Toom0fhIXfMk7",spotifyUri:"spotify:track:5sG3WSmB4Toom0fhIXfMk7",spotifyUrl:"https://open.spotify.com/track/5sG3WSmB4Toom0fhIXfMk7",duration:"2:16",durationSeconds:136,audioSrc:"/audio/track-5.m4a",canvasVideoSrc:"/video/track-5.mp4",artworkUrl:"/images/artwork/track-5.jpeg",mood:"Cenere • Verità • Riflesso",storyQuote:"«Non tutto quello che resta è ancora amore: ci sono eccezioni alle regole.»",colorDark:"#e8590c",colorLight:"#fff4e6",lyrics:`Smetti di cercare giustificazioni per qualcuno che era a suo agio nel provare a distruggerti.

di dare un senso alle contraddizioni  le persone mostrano chi sono,  nei silenzi del telefono.

La giornata parte col caffè la sigaretta l'algoritmo si inceppa mentre inizio a scrollare Ics.

non tutto quello che muore ha un funerale come con le persone ci sono,  eccezioni e regole.

non tutto quello che resta è ancora amore  ci sono eccezioni alle regole
nel cimitero delle buone intenzioni ci scambiamo opinioni sulla borsa, sul meteo e sulla pandemia

non tutto quello che resta è ancora amore  ci sono eccezioni alle regole

Smetti di cercare giustificazioni per qualcuno che era a suo agio nel provare a distruggerti.

di dare un senso alle contraddizioni  le persone mostrano chi sono,  nei silenzi del telefono.

La giornata parte col caffè la sigaretta l'algoritmo si inceppa mentre inizio a scrollare Ics.

non tutto quello che muore ha un funerale come con le persone ci sono,  eccezioni e regole.

non tutto quello che resta è ancora amore  ci sono eccezioni alle regole`,sunoId:"1db9888e-75ff-4550-b8fb-d6acfbcf1bf3",sunoUrl:"https://suno.com/song/1db9888e-75ff-4550-b8fb-d6acfbcf1bf3"},{id:"track-6",number:6,title:"Tu Sai Come Si Consola",spotifyId:"3x6Lo0bGdqv8NT8zVBiN13",spotifyUri:"spotify:track:3x6Lo0bGdqv8NT8zVBiN13",spotifyUrl:"https://open.spotify.com/track/3x6Lo0bGdqv8NT8zVBiN13",duration:"3:24",durationSeconds:204,audioSrc:"/audio/track-6.m4a",canvasVideoSrc:"/video/track-6.mp4",artworkUrl:"/images/artwork/track-6.jpeg",mood:"Empatia • Calore Umano • Notte",storyQuote:"«So piegare da solo le lenzuola, ma ti chiamo: tu sai come si consola.»",colorDark:"#5f3dc4",colorLight:"#f3f0ff",lyrics:`Oggi in fila all'ufficio postale
mancavano i giovani se ci pensi è banale
Domani magari cambiamo quartiere,
facciamo un mutuo o impariamo a cadere.

Non mi parlare del mare
non ci voglio andare più
ummh
Non c'è bisogno di stare
sotto il sole delle tre
non fa bene neanche a te

so piegare da solo le lenzuola
ma ti chiamo tu sai come si consola

le app dicono che piove
ma fuori c’è il sole.

Ci pensi mai a chi imbiancato i muri
a quelli che hanno piantato i fiori

Non mi parlare del mare
non ci voglio andare più
ummh
Non c'è bisogno di stare
sotto il sole delle tre
non fa bene neanche a te

ma ti chiamo tu sai come si consola
se so piegare da solo le lenzuola

Non mi parlare del mare
non ci voglio andare più
ummh
Non c'è bisogno di stare
sotto il sole delle tre
non fa bene neanche a te`,sunoId:"21faa5fc-8610-46eb-8ceb-cc7c18c738ad",sunoUrl:"https://suno.com/song/21faa5fc-8610-46eb-8ceb-cc7c18c738ad"},{id:"track-7",number:7,title:"Mi viene da ridere",spotifyId:"0KLroaS7ohfj4p1FXNIjGE",spotifyUri:"spotify:track:0KLroaS7ohfj4p1FXNIjGE",spotifyUrl:"https://open.spotify.com/track/0KLroaS7ohfj4p1FXNIjGE",duration:"3:59",durationSeconds:239,audioSrc:"/audio/track-7.m4a",canvasVideoSrc:"/video/track-7.mp4",artworkUrl:"/images/artwork/track-7.jpeg",mood:"Ironia Sottile • Disillusione • Groove",storyQuote:"«A consumare il pollice sulle mode, come un rosario quando hai perso la fede.»",colorDark:"#b02537",colorLight:"#ffe3e3",lyrics:`Troppa gente  troppi rumori troppi esperti  troppi dottori
sono finito dentro una rete che prometteva di farmi volare e invece mi tende a isolare

Ogni giorno sembra una guerra cento finestre sopra una terra
ogni like è un occhio che passa una scintilla una piccola tassa pagata al vuoto che ho dentro di me

Sono ancora qui,
a consumare il pollice sulle mode,
come un rosario quando hai perso la fede.
Scorro e non so
se sto cercando qualcuno
o qualcuno sta cercando me.

Ci sono mani dietro ogni scena,
che fanno e disfano la mia pena,
mettono un segno,
tracciano un muro,
questo è sicuro,
questo è futuro.

Mi viene da ridere,
ma non siete stanchi
di queste facce sempre sorridenti,
di queste parole poco trasparenti che sembrano vere soltanto da lontano

Per chi li accendo questi segnali?
Chi li raccoglie, chi li fa uguali?
Tra mille voci che chiedono amore
chi riconosce le grida di dolore

Al diavolo tutto,
riprendo la strada,
quella che porta lontano dalla gente.
La polvere addosso,
la notte davanti,
e il mondo alle spalle
che corre e non sente.

Mi viene da ridere,
ma non siete stanchi
di queste facce sempre sorridenti,
di queste parole poco trasparenti che sembrano vere soltanto da lontano

Per chi li accendo questi segnali?
Chi li raccoglie, chi li fa uguali?
Tra mille voci che chiedono amore
chi riconosce le grida di dolore`,sunoId:"3f318ec1-1c94-4ee7-9106-6d34cc86769e",sunoUrl:"https://suno.com/song/3f318ec1-1c94-4ee7-9106-6d34cc86769e"},{id:"track-8",number:8,title:"Non Respiro Più",spotifyId:"3fy36WoXXfVKPurP385I9x",spotifyUri:"spotify:track:3fy36WoXXfVKPurP385I9x",spotifyUrl:"https://open.spotify.com/track/3fy36WoXXfVKPurP385I9x",duration:"2:24",durationSeconds:144,audioSrc:"/audio/track-8.m4a",canvasVideoSrc:"/video/track-8.mp4",artworkUrl:"/images/artwork/track-8.jpeg",mood:"Apnea • Tensione • Chitarre Raw",storyQuote:"«Il mio nome è difficile da dire: non chiamarmi mentre mi vedi scomparire.»",colorDark:"#182030",colorLight:"#e7f5ff",highlight:!0,lyrics:`C’è tanto bianco  dove ti sporgi tu,
è la schiuma del mare ma è soprattutto il blu.
poi parli come fossi uno straniero e hai evitato ogni sguardo sul sentiero.
il tuo respiro sembra regolare, hai scattato una foto al tramonto sul mare.

Io non respiro più e lo so te ne accorgerai tra un po.
Io non respiro più  tra un minuto o due me ne andrò.
Che bella questa acqua scura pensavo mi facesse più paura.

il mio nome è difficile da dire non chiamarmi mentre mi vedi scomparire

C’è tanto bianco  dove ti sporgi tu,
è la schiuma del mare ma è soprattutto il blu.
poi parli come fossi uno straniero e hai evitato ogni sguardo sul sentiero.
il tuo respiro sembra regolare, hai scattato una foto al tramonto sul mare.

Io non respiro più e lo so te ne accorgerai tra un po.
Io non respiro più   tra un minuto o due me ne andrò.
Che bella questa acqua scura pensavo mi facesse più paura.

il mio nome è difficile da dire non  chiamarmi mentre mi vedi scomparire`,sunoId:"617bbec3-56ad-44cb-a177-ef931cfc7e6b",sunoUrl:"https://suno.com/song/617bbec3-56ad-44cb-a177-ef931cfc7e6b"},{id:"track-9",number:9,title:"Sognando di essere sveglio",spotifyId:"0Q3xkqPqWA6EAWECiAzomv",spotifyUri:"spotify:track:0Q3xkqPqWA6EAWECiAzomv",spotifyUrl:"https://open.spotify.com/track/0Q3xkqPqWA6EAWECiAzomv",duration:"2:39",durationSeconds:159,audioSrc:"/audio/track-9.m4a",canvasVideoSrc:"/video/track-9.mp4",artworkUrl:"/images/artwork/track-9.jpeg",mood:"Onirico • Psichedelia Spaziale • Lucidità",storyQuote:"«Se ogni confine è una riga tracciata da una mano che non l'ha mai attraversata.»",colorDark:"#364fc7",colorLight:"#edf2ff",lyrics:`Stanotte il mondo aveva il suono della televisione,
una frontiera che si sposta e cambia direzione.
Un uomo dava un nome nuovo a un pezzo di realtà,
mentre un bambino domandava: “Questa casa resterà?”

C'è una sirena in ogni porto, un prezzo in ogni bar,
c'è chi attraversa un continente e chi non può viaggiare.
E io rimango qui a contare le distanze che non so,
tra quello che succede al mondo e quello che ci faccio io.

Sogno di essere sveglio, sveglio nella mia testa

Percorrendo i sentieri dove le mie parole non hanno mai guidato

Solo in questo letto, ancora e ancora

Tra buio e luce, tra adesso e allora

Sognando di essere sveglio, sveglio nella mia mente

E dimmi se succede davvero
o se succede soltanto a chi resta sveglio,
se ogni confine è una riga tracciata
da una mano che non l'ha mai attraversata.

C'è qualcuno che spegne la luce
mentre qualcuno la cerca nel mare,
io continuo a sognare di essere sveglio
per avere il coraggio di guardare.

Sogno di essere sveglio, sveglio nella mia testa

Percorrendo i sentieri dove le mie parole non hanno mai guidato

Solo in questo letto, ancora e ancora

Tra buio e luce, tra adesso e allora

Sognando di essere sveglio, sveglio nella mia mente`,sunoId:"7eaa70c3-ed01-47ed-8fbf-d96102157a4e",sunoUrl:"https://suno.com/song/7eaa70c3-ed01-47ed-8fbf-d96102157a4e"},{id:"track-10",number:10,title:"Balla la polvere",spotifyId:"6lLQl5h2dqiDSswXUh4JX3",spotifyUri:"spotify:track:6lLQl5h2dqiDSswXUh4JX3",spotifyUrl:"https://open.spotify.com/track/6lLQl5h2dqiDSswXUh4JX3",duration:"3:49",durationSeconds:229,audioSrc:"/audio/track-10.m4a",canvasVideoSrc:"/video/track-10.mp4",artworkUrl:"/images/artwork/track-10.jpeg",mood:"Finale Epico • Danza Cosmica • Polvere Rossa",storyQuote:"«Siamo soltanto figure di creta sotto un soffitto di cielo incrinato.»",colorDark:"#9c174d",colorLight:"#fff0f6",highlight:!0,lyrics:`Lo specchio riflette da giorni
delle facce che non ho mai avuto,
questo perché dalla finestra
la luce è filtrata dai fiori di una magnolia.
Scivola piano l’ombra sui vetri,
disegna contorni che non so abitare,
mentre la stanza trattiene il respiro
e lascia soltanto il silenzio a parlare.

E balla la polvere, e danza la sorte,
e ti scopri a cercar tra i perduti
la pietà per un filo di spine,
la decenza per un morso di pane.
Chi è stato promosso, chi è stato impiccato,
chi cerca la decenza nascosta nel vino,
lasciando sul fondo del calice amaro
l’impronta sbiadita di un vecchio destino.

C'è un filo d’aria che smuove le tende,
odora di pioggia e di terra bagnata,
la primavera promette perdono
a questa memoria rimasta affamata.
Guardo le mani e non le riconosco,
hanno raccolto frammenti caduti,
in cerca di un senso che sfugge alla resa,
tra sguardi distratti e passaggi perduti.

E balla la polvere, e danza la sorte,
e ti scopri a cercar tra i perduti
la pietà per un filo di spine,
la decenza per un morso di pane.
Chi è stato promosso, chi è stato impiccato,
chi cerca la decenza nascosta nel vino,
lasciando sul fondo del calice amaro
l’impronta sbiadita di un vecchio destino.

E non c’è giudizio per chi resta indietro,
non c’è medaglia per chi ha camminato,
siamo soltanto figure di creta
sotto un soffitto di cielo incrinato.

La magnolia lascia cadere i suoi petali,
il riflesso ritorna a tacere.
Un sorso di vino,
la sorte che balla,
e la polvere smette di cadere.`,sunoId:"c24ba0bf-5502-464b-a110-ea8ec97cb2d7",sunoUrl:"https://suno.com/song/c24ba0bf-5502-464b-a110-ea8ec97cb2d7"}],credits:{lyricsAndMusic:"Alessandro Rocchi",production:"Alessandro Rocchi",mixAndMaster:"Mastering Analogico Spaziale",artwork:"Original Mars Cover Art 2026",label:"Indipendente"},sunoAlbumId:"e941c273-3558-4fa6-8768-d37a6a123f84",sunoAlbumUrl:"https://suno.com/album/e941c273-3558-4fa6-8768-d37a6a123f84"},{id:"le-cose-che-tornano-a-galla",title:"LE COSE CHE TORNANO A GALLA",artist:"ALESSANDRO ROCCHI",year:"2026",releaseDate:"18 Ottobre 2026",genre:"Italian Noir / Indie Soul / Canzone d'Autore",sunoAlbumId:"8eb6a2d8-e4ab-446a-9278-d98a0e30f4d9",sunoAlbumUrl:"https://suno.com/album/8eb6a2d8-e4ab-446a-9278-d98a0e30f4d9",coverUrl:"/images/albums/le-cose-che-tornano-a-galla-cover.jpeg",canvasVideoSrc:"/video-fette/15643001_3840_2160_25fps.mp4",tagline:"Frammenti di vita notturna, maree interiori e dolcezza amara tra neon e ricordi.",synopsis:"«Le Cose Che Tornano A Galla» è il secondo album ufficiale di Alessandro Rocchi pubblicato su Suno: un viaggio in 10 tracce dalle luci al neon di Shanghai fino alle rive silenziose della memoria, tra indie soul, atmosfere noir, Rhodes avvolgenti e scrittura d'autore.",tracks:[{id:"lctg-track-1",number:1,title:"Shanghai",spotifyId:"3E1F09Pu11iTGoLQTLefT3",spotifyUri:"spotify:track:3E1F09Pu11iTGoLQTLefT3",spotifyUrl:"https://open.spotify.com/track/3E1F09Pu11iTGoLQTLefT3",sunoId:"bc3fd5fb-062d-4ec8-9f97-2b4e9070c8ca",sunoUrl:"https://suno.com/song/bc3fd5fb-062d-4ec8-9f97-2b4e9070c8ca",duration:"3:12",durationSeconds:192,audioSrc:"/audio-fette/shanghai.m4a",canvasVideoSrc:"/video-fette/15643001_3840_2160_25fps.mp4",artworkUrl:"/images/artwork-fette/track-11.jpeg",mood:"Alternative Pop • Synth-Pop • Notte a Shanghai",storyQuote:"«Neon sopra Shanghai, che splendida bugia: l'oro sulle facciate, la ruggine che va via.»",colorDark:"#ca8a04",colorLight:"#fefce8",highlight:!0,lyrics:`[Verse 1]
Il canto dell'airone si porta appresso la notte
Shanghai resta sveglia dietro le sue porte
Rossetto su bicchieri, tumbler lasciati a metà
Un'orchestra di fantasmi suona per la città

[Verse 2]
Le mie promesse, bottiglie abbandonate
Parole troppo dolci, mattine cancellate
Mi brucia in gola quel che ho scelto di ingoiare
Nessuno da accusare, niente da salvare
Al paramaunt la musica è come un processo
Ogni passo una condanna, ogni bacio un compromesso

[Chorus]
Neon sopra Shanghai, che splendida bugia
L'oro sulle facciate, la ruggine che va
Il tempo si riprende quello che gli dai
Non chiedermi perdono, non ci credi quasi mai

[Verse 3]
Ridammi quella notte, non la giovinezza
Rideva forte quella per coprire la tristezza
Mi brucia in gola quel che ho scelto di ingoiare
Baciando senza voglia tanto ho smesso di capire
Nello specchio la mia bocca si piega in un ghigno storto
Conoscendo i miei errori, so dov'è il torto

[Verse 4]
Qui la pioggia batte forte e non domanda dove andare
Le vetrine non le faccio, non c'è niente da lavare
Lo senti? Non è dolore, è il silenzio dopo il danno
Non spiegarmi, non importa, non c'è niente da chiarire
Ho finito le parole che potevano servire

[Chorus]
Neon sopra Shanghai, che splendida bugia
L'oro sulle facciate, la ruggine che va via
Il tempo si riprende quello che gli dai
Non chiedermi perdono, non ci credi quasi mai
Ridammi quella notte, non la giovinezza
Rideva forte quella per coprire la tristezza
Ho smesso di capire
Non ci credi quasi mai`},{id:"lctg-track-2",number:2,title:"Io e Te",spotifyId:"3VC1Gs14Dr7yGZPqSwy2Oq",spotifyUri:"spotify:track:3VC1Gs14Dr7yGZPqSwy2Oq",spotifyUrl:"https://open.spotify.com/track/3VC1Gs14Dr7yGZPqSwy2Oq",sunoId:"2eeae66c-6a9d-4565-9fd9-6f0ffb0d3c48",sunoUrl:"https://suno.com/song/2eeae66c-6a9d-4565-9fd9-6f0ffb0d3c48",duration:"3:10",durationSeconds:190,audioSrc:"/audio-fette/io-e-te.m4a",artworkUrl:"/images/artwork-fette/io-e-te.jpeg",mood:"Indie Soul • Neo-Soul • Fuga Romantica",storyQuote:"«Possiamo perderci in mezzo al mondo, basta che non sia previsto un ritorno.»",colorDark:"#1e3a8a",colorLight:"#eff6ff",highlight:!0,lyrics:`[Verse 1]
Perché mi hai lasciato qui
Perché non mi ami più
Perché stanotte piango se non ci sei tu
Ti prego amore torna qui
Non stare lontano da me
Torna qui, torna qui
Non so stare senza  di te
Prendi la mano, stringimi un po'
Sali con me
Non so dove andrò

Andiamo al mare a piedi nudi
Sulla neve stretti e soli
Sotto la pioggia non perché
Nella tempesta vicino a te
Facciamo un giro lontano da qui
Dove la luna ci guarda così
Dalla Florida fino dal mattino
Poi in California col sole vicino

[Verse 2]
NoNon mi interessa dove si va
Se il tuo sorriso mi seguirà
Possiamo perderci in mezzo al mondo
Basta che non sia previsto un ritorno
Andiamo dove non piove mai
Oppure dove non smette lo sai
Non serve una mappa, non serve una scusa
Se resti con me la rotta è decisa
Prendi la mano, stringimi un po'
Sali con me
Non so dove andrà

[Chorus]
Andiamo al mare a piedi nudi
Sulla neve stretti e soli
Sotto la pioggia non perché
Nella tempesta vicino a te
Facciamo un giro lontano da qui
Dove la luna ci guarda così
Dalla Florida fino dal mattino
Poi in California col sole vicino

[Bridge]
Resta con me, non chiedermi perché
Voglio soltanto un po' di te
Sii tu la mia casa, il mio posto nel mondo
Se mi tieni vicino non temo il profondo

[Chorus]
Andiamo al mare, andiamo lassù
Dove la neve non cade più
Sotto la pioggia abbracciati così
Nel temporale, ma insieme qui
Facciamo un giro, non dirmi di no
Dove finisce la strada verrò
Dalla Florida fino al mattino
Poi in California, con te vicino

[Outro]
Con te vicino
Sii mio
Ti prego, sii mio
Amore
Torna qui`},{id:"fb-track-14",number:3,title:"Le cose che tornano a galla",spotifyId:"1chdqiCcawkV1RrAE0JyPo",spotifyUri:"spotify:track:1chdqiCcawkV1RrAE0JyPo",spotifyUrl:"https://open.spotify.com/track/1chdqiCcawkV1RrAE0JyPo",sunoId:"5acc3138-165e-414f-980d-fe0f244d9d7c",sunoUrl:"https://suno.com/song/5acc3138-165e-414f-980d-fe0f244d9d7c",duration:"3:57",durationSeconds:237,audioSrc:"/audio-fette/track-14.m4a",artworkUrl:"/images/artwork-fette/track-14.jpeg",mood:"Versione Estesa • Marea • Outro Atmosferico",storyQuote:"«Quello che lasci sul fondo prima o poi torna a galla: non aspettarti niente da chi si lascia affondare.»",colorDark:"#0a192f",colorLight:"#e0f2fe",highlight:!1,lyrics:`[Intro — atmosfera marina notturna, synth pad scuro e rarefatto, basso profondo, chitarra elettrica pulita con riverbero. Voce maschile bassa, intima, quasi parlata.]

[Verse 1 — voce bassa e narrativa, groove lento, basso morbido, percussioni minimali]

Le seppie stanno a parlare
col colore della pelle,
da morte quello che dicono
è di non aspettarti piu niente.

la sabbia si beve l'inchiostro
che scorre dalle ferite,
come il mare si prende chi affonda
senza restituirne le vite.

[Pre-Chorus — aumenta lentamente la tensione, entrano pad e armonie vocali leggere]

tu ora non fare domande,
non conservare le parole,
gìrale dentro la schiuma
finché non hanno più valore.

[Chorus — melodia ampia, memorabile, batteria morbida e profonda, chitarre riverberate]

Non aspettarti niente
da chi non sa più ascoltare,
ci sono  stelle che cadono
ma senza mai farsi vedere.

Non aspettarti niente
da chi si lascia affondare,
le cose  che tornano a galla
non le devi più cercare.
[Verse 2 — torna intimo, basso pulsante, chitarra arpeggiata]

Le ombre danzano stanche
sopra una tela di sale,
la risacca sposta i confini,
non sai più da che parte guardare.

La luna si specchia nell'onda,
si rompe, si lascia portare,
ma una cosa che torna alla riva
poi non è più quella di prima.

[Pre-Chorus — più intenso, voce leggermente più aperta]

E il vento non fa domande,
non distingue  bene dal male,
ma certe parole hanno un peso
che nessuno vuole  portare.

[Chorus — apertura melodica, più intensa del primo]

Non aspettarti niente
da chi non sa più ascoltare,
ci sono   stelle che cadono
ma senza mai farsi vedere.

Non aspettarti niente
da chi si lascia affondare,
le cose che tornano a galla
non le devi più cercare.

[Pre-Chorus — musica quasi sospesa, voce molto vicina]

ma se mi trovi nel buio
non mi devi chiamare per nome,
sono già sotto la superficie
non filtra nessuna luce

[Final Chorus — piena apertura, batteria più presente, cori lontani, crescendo]

Non aspettarti niente
da chi non sa più ascoltare,
alcune stelle del cielo che cadono. 
 non vogliono farsi vedere  .
 
Non aspettarti niente
da chi si lascia affondare,
le cose  che tornano a galla
le cose che   tornano a galla
[Outro — strumenti che si spengono lentamente, rimane il rumore del mare e una nota di chitarra]

le cose  che tornano a galla...
 non le devi più cercare.`},{id:"fb-track-4",number:4,title:"C'è posto qui con me",spotifyId:"4rG7cLI7zbVEhxKGVxLXrb",spotifyUri:"spotify:track:4rG7cLI7zbVEhxKGVxLXrb",spotifyUrl:"https://open.spotify.com/track/4rG7cLI7zbVEhxKGVxLXrb",sunoId:"ecf529a4-1563-4322-8aa3-5684bd6b52a7",sunoUrl:"https://suno.com/song/ecf529a4-1563-4322-8aa3-5684bd6b52a7",duration:"3:36",durationSeconds:216,audioSrc:"/audio-fette/track-4.m4a",canvasVideoSrc:"/video-fette/540x540__2_.mp4",artworkUrl:"/images/artwork-fette/track-4.jpeg",mood:"Rifugio • Confessione • Dolcezza",storyQuote:"«Mi hai lasciato a metà tra una parola e un'emozione.»",colorDark:"#1e3a8a",colorLight:"#eff6ff",highlight:!1,lyrics:`[Verse 1]
Sei arrivato dicendo che sapevi la via
Un po' di fumo, un po' di malinconia
Avevi una storia piegata nel cappotto
Io un biglietto in mano e niente di già scritto
Hai detto "Vieni, c'è posto qui con me"
Sono salito senza chiederti perché
La tua voce era calda, le mani sicure
Credevo di sapere cosa fossero le paure

[Chorus]
Eri il mio treno, la mia corsa e il mio motore
L'unico che volevo seguire nel rumore
Sentivo la tua voce attraversare le stazioni
Non pensavo di svegliarmi senza spiegazioni
Hai tirato la leva, cambiato la direzione
Mi hai lasciato a metà tra una parola e un'emozione
Ero già lontano prima ancora di capire
Che avevi scelto un'altra strada da seguire

[Verse 2]
Adesso ogni finestrino mi restituisce
Un paese diverso, una luce che finisce
I sedili sono freddi, la notte va piano
Continua a cercare la strada che avevi in mano
Sento il tuo nome nel ferro che stride
Nei treni che partono quando il giorno decide
Dicevi che insieme saremmo arrivati fin qui
Ma ogni chilometro porta più lontano da te

[Chorus]
Eri il mio treno, la mia corsa e il mio motore
L'unico che volevo seguire nel rumore
Sentivo la tua voce attraversare le stazioni
Non pensavo di svegliarmi senza spiegazioni
Hai tirato la leva, cambiato la direzione
Mi hai lasciato a metà tra una parola e un'emozione
Ero già lontano prima ancora di capire
Che avevi scelto un'altra linea da seguire

[Bridge]
La notte si allunga sui vetri

Nessuno che dica dove si va

Lascio il tuo nome tra i chilometri indietro

E tengo la rotta che il buio mi dà.

Stavolta scelgo io dove andare.

Stavolta scelgo io.

[Chorus]
Eri il mio treno, la mia corsa e il mio motore
Adesso imparo a viaggiare senza il tuo rumore
Ogni stazione ha una luce differente
Ogni silenzio sembra quasi permanente
Hai tirato la leva, cambiato la direzione
Ma mi porto ancora addosso la tua voce
Il treno va avanti, la notte diventa blu
E ogni chilometro mi allontana un po' di più

[Outro]
La notte si allunga sui vetri

Nessuno che dica dove si va

Lascio il tuo nome tra i chilometri indietro

E tengo la rotta che il buio mi dà.

Stavolta scelgo io dove andare.

Stavolta scelgo io.`},{id:"fb-track-8",number:5,title:"Pezzi di vetro",spotifyId:"5u6UYxLdXzIatcUgnMhJO2",spotifyUri:"spotify:track:5u6UYxLdXzIatcUgnMhJO2",spotifyUrl:"https://open.spotify.com/track/5u6UYxLdXzIatcUgnMhJO2",sunoId:"f6a7fb81-af61-4e84-9481-20c08dd9d8db",sunoUrl:"https://suno.com/song/f6a7fb81-af61-4e84-9481-20c08dd9d8db",duration:"2:52",durationSeconds:172,audioSrc:"/audio-fette/track-8.m4a",artworkUrl:"/images/artwork-fette/track-8.jpeg",mood:"Fragilità • Tagli • Riflessi",storyQuote:"«Cammino piano sui pezzi di vetro per non svegliare quello che ho lasciato indietro.»",colorDark:"#0f766e",colorLight:"#f0fdfa",highlight:!1,lyrics:`[Intro - Soft Acoustic Guitar, Melancholic]

[Verse 1]
Scatole chiuse dentro la testa
Tutto rimasto alla fine della festa
Promesse scritte sulla polvere del vetro
Guardiamo avanti ma lasciamo indietro
Un altro treno che rallenta e poi va via
E noi fermi a metà della via

[Verse 2]
Rimandi a domani quello che brucia in gola
Sotto la pioggia aspetti una parola
Ma il tempo non sente le nostre scuse
Mentre restiamo dietro porte chiuse
Un altro foglio che si accartoccia
E l'acqua scava l'ultima roccia

[Chorus - Powerful, Full Band]
Lasciamo troppe cose appese a un filo
Parole nel vento, sguardi di profilo
Troppe occasioni perse nel rumore
Pezzi di vetro al posto del cuore
Gridiamo "basta" ma stringiamo i pugni
Persi nei giorni, sempre più lunghi

[Bridge - Stripped Down, Intimate]
E se raccogliessimo i pezzi
Anche a costo di tagliarci le dita
A dire quel "no" che non abbiamo detto
A togliere il peso dal petto

[Guitar Solo - Emotional, Powerful]

[Final Chorus - Raw, Building]
Lasciamo troppe cose appese a un filo
Parole nel vento, sguardi di profilo
Troppe occasioni perse nel rumore
Pezzi di vetro al posto del cuore
Gridiamo "basta" ma stringiamo i pugni
Persi nei giorni... sempre più lunghi

[Outro - Spoken, Fading]
Troppe cose...
Lasciate andare.
Questa volta no.

[End]`},{id:"fb-track-1",number:6,title:"Quel salto nel vuoto",spotifyId:"64urErH1LALMRqWVNE2A9e",spotifyUri:"spotify:track:64urErH1LALMRqWVNE2A9e",spotifyUrl:"https://open.spotify.com/track/64urErH1LALMRqWVNE2A9e",sunoId:"8574aced-b2ad-4d6f-b483-7899a96baca7",sunoUrl:"https://suno.com/song/8574aced-b2ad-4d6f-b483-7899a96baca7",duration:"3:40",durationSeconds:220,audioSrc:"/audio-fette/track-1.m4a",canvasVideoSrc:"/video-fette/track-1.mp4",artworkUrl:"/images/artwork-fette/track-1.jpeg",mood:"Vertigine • Chitarre Calde • Title Track",storyQuote:"«Non c'è una meta, non serve una mappa: conta soltanto chi resta e chi scappa.»",colorDark:"#8c2d19",colorLight:"#fff4e6",highlight:!0,lyrics:`[Intro: chitarra fingerpicked, essenziale]

[Verse 1]
Scalda il motore e non fare domande,
questa città sembra troppo pesante.
Le insegne al neon sbiadiscono piano,
tienimi solo la mano.
Non c'è una meta, non serve una mappa,
conta soltanto chi resta e chi scappa.

[Pre-Chorus]
Dietro di noi le luci si spengono una a una,
davanti c'è soltanto un po' di luna.

[Chorus]
E poi lasciarci cadere
senza la fretta di dover risalire,
fino a toccare il fondo di questa notte
e riderci sopra con le ossa rotte.
Tra i lampioni che sfumano in fondo alla via,
lasciamo al buio la nostra follia.
[Bridge: solo voce e chitarra]
Se il mondo domani ci chiederà il conto,
avremo negli occhi quel salto nel vuoto.
Due ombre distanti che tagliano l'aria,
un punto fermo dentro la marea.

[Intro: chitarra fingerpicked, essenziale]

[Verse 1]
Scalda il motore e non fare domande,
questa città sembra troppo pesante.
Le insegne al neon sbiadiscono piano,
tienimi solo la mano.
Non c'è una meta, non serve una mappa,
conta soltanto chi resta e chi scappa.

[Pre-Chorus]
Dietro di noi le luci si spengono una a una,
davanti c'è soltanto un po' di luna.

[Chorus]
E poi lasciarci cadere
senza la fretta di dover risalire,
fino a toccare il fondo di questa notte
e riderci sopra con le ossa rotte.
Tra i lampioni che sfumano in fondo alla via,
lasciamo al buio la nostra follia.
[Bridge: solo voce e chitarra]
Se il mondo domani ci chiederà il conto,
avremo negli occhi quel salto nel vuoto.
Due ombre distanti che tagliano l'aria,
un punto fermo dentro la marea.`},{id:"fb-track-3",number:7,title:"Fette Biscottate e Marmellata",spotifyId:"6x0naP4Aar9zEXs15ifYTy",spotifyUri:"spotify:track:6x0naP4Aar9zEXs15ifYTy",spotifyUrl:"https://open.spotify.com/track/6x0naP4Aar9zEXs15ifYTy",sunoId:"75736260-2b33-46ee-9884-da9b464bf781",sunoUrl:"https://suno.com/song/75736260-2b33-46ee-9884-da9b464bf781",duration:"3:08",durationSeconds:188,audioSrc:"/audio-fette/track-3.m4a",canvasVideoSrc:"/video-fette/track-2.mp4",artworkUrl:"/images/artwork-fette/track-3.jpeg",mood:"Risveglio • Intimità • Dolcezza Amara",storyQuote:"«Sorrido quando serve, poi mi dimentico di togliermelo dal viso.»",colorDark:"#b45309",colorLight:"#fef3c7",highlight:!0,lyrics:`[Intro: Soft Rhodes, delicate acoustic guitar picking, tape hiss, intimate]

[Verse 1: Close mic, soft vocal, warm tone, minimal instrumentation]
Apro gli occhi è già lunedì
La casa fa quell'odore
che fanno le case quando sono vuote.
Dico “sto bene” prima ancora di capire
chi me lo chiede cosa vuol sentirsi dire.
Mi metto addosso la giornata,
fette biscottate e marmellata,
sorrido quando serve, poi mi dimentico di togliermelo dal viso

[Pre-Chorus: Subtle cello swell, airy synth pad, gentle build]
Ho imparato a stare al posto giusto,
a non disturbare mai,
ma quando torno a casa
non so più cosa mi appartiene.

[Chorus: Emotional vocal, warm bass, atmospheric indie-pop beat, wide stereo]
Chi sono quando nessuno mi guarda?
Quando non c’è niente da dimostrare?
Quando posso stare fermo senza dover sembrare qualcun altro?
Chi sono quando nessuno mi guarda?
Quando il silenzio smette di parlare?
Sono davvero io o quello che è rimasto dopo avervi accontentato?

[Instrumental Interlude: Melancholic piano melody, soft ambient soundscape, subtle sub-bass]

[Verse 2: Fingerstyle acoustic guitar, introspective, dry vocals]
Apro gli occhi, resto un po’ lì,
il cuore fa quel rumore,
che fanno le lancette delle ore,
Saluto il cane prima ancora di sapere,
se incontrerò qualcuno prima di salire
Sfilo di dosso la mia faccia,
quella che sorride e non si slaccia,
chiudo la porta e nello specchio si vede ancora il segno del sorriso

[Pre-Chorus: Layered backing harmonies, building tension, bowed strings]
Ho imparato a stare al posto giusto,
a non disturbare mai,
ma quando torno a casa
non so più cosa mi appartiene.

[Bridge: Full instrumentation, dynamic peak, driving rhythm, expressive vocals]
Chi sono quando nessuno mi guarda?
Quando non c’è niente da dimostrare?
Quando posso stare fermo senza dover sembrare qualcun altro?
Chi sono quando nessuno mi guarda?
Quando il silenzio smette di parlare?
Sono davvero io o quello che è rimasto dopo avervi accontentato?

[Sudden Drop: Everything cuts out]

[Outro: Whispered vocals, solo muted piano, field recording, room reverb]
Chi siamo quando nessuno ci guarda?
quando non c'è niente da dimostrare.
Quando stiamo svegli nel buio
e gli altri hanno smesso di aspettare.
Chi siamo nel silenzio della stanza?
Non lo so dire ma rimani qua.
Chiudi le finestre
e per una volta
non devi essere nessuno.

[Fade to silence: Sustained piano chord, room tone decay]
[End]`},{id:"fb-track-5",number:8,title:"Resta ancora un po'",spotifyId:"1TmnjRldnRgCIHVFzTaiDn",spotifyUri:"spotify:track:1TmnjRldnRgCIHVFzTaiDn",spotifyUrl:"https://open.spotify.com/track/1TmnjRldnRgCIHVFzTaiDn",sunoId:"d78ee85c-a8f1-436c-b07c-8325998ed169",sunoUrl:"https://suno.com/song/d78ee85c-a8f1-436c-b07c-8325998ed169",duration:"3:08",durationSeconds:188,audioSrc:"/audio-fette/track-5.m4a",canvasVideoSrc:"/video-fette/12267665-uhd_2160_3840_60fps.mp4",artworkUrl:"/images/artwork-fette/track-5.jpeg",mood:"Tensione Sospesa • Notte • Attesa",storyQuote:"«Mi racconti una cosa che non avevi mai detto, io rido nel punto sbagliato e tu fai lo stesso.»",colorDark:"#093e19",colorLight:"#c5e1c1",highlight:!1,lyrics:`[Intro: Pulsing analog bassline, harsh metallic hi-hats, cold synth pads]


Alba nel parcheggio, 
la notte è già finita
tu frughi nelle tasche, 
io ho perso la partita
la sigaretta passa dalle tue dita alle mie
 la torcia  punta le bottiglie di vaiss

[Build: Driving 16th-note synth, rising snare roll]
la radio informa che hanno chiuso l'uscita di fano
la ragazza nega  di aver vomitato sul prato
addosso abbiamo l'odore della macchina del fumo,
Le parole sulla lingua ma sono  senza voce

[Chorus: Hard punchy kick, screaming synth hook, detached vocals]
(Resta) ancora un po'
(Resta, resta, resta) ancora un po'
(E dove si va?)
(Resta)
Il cielo cambia colore sopra i tetti di Riccione.

[Drop: Brutal EBM bass drop, distorted percussion, vocal chops]

[Bridge: Dissonant noise sweep, frantic arpeggio]
E adesso dove si va?
Con gli occhi rossi e la riviera si sveglia
Dici che devi andare, ma non ti muovi di qua
hai già salutato due volte, forse tre
abbiamo preso quello che potevamo
e non sappiamo cosa farne.


Solo condensa sui vetri, sabbia nelle scarpe,
viale dante si accende e noi siamo ancora qui.
La prima marcia che gratta, la tangenziale deserta,
i primi forni che aprono, la serranda a metà,
abbiamo gli scontrini sparsi sul cruscotto

[Chorus: Peak intensity, dual distorted synths, heavy sidechain]
(Resta) ancora un po'
(Resta, resta, resta) ancora un po'
(E dove si va?)
(Resta)
la sigaretta passa dalle tue dita alle mie
[Breakdown: Silence, cold white noise, filtered whisper]
Mi racconti una cosa che non avevi mai detto
io rido nel punto sbagliato e tu fai lo stesso
Non guardare l'ora...
non guardare l'ora...

[Outro: Explosive beat return, frantic synth lead, abrupt hard cutoff]
(Resta) ancora un po'
(Resta, resta, resta) ancora un po'
(Nessuno va a casa)
(Resta) ancora un po'

(Resta, resta, resta)`},{id:"fb-track-7",number:9,title:"Restiamo a guardare",spotifyId:"7EW4Oj9QV6DM7OZVsLM64h",spotifyUri:"spotify:track:7EW4Oj9QV6DM7OZVsLM64h",spotifyUrl:"https://open.spotify.com/track/7EW4Oj9QV6DM7OZVsLM64h",sunoId:"5a22021d-01ff-4ad7-97cb-8a8415438cdf",sunoUrl:"https://suno.com/song/5a22021d-01ff-4ad7-97cb-8a8415438cdf",duration:"2:25",durationSeconds:145,audioSrc:"/audio-fette/track-7.m4a",artworkUrl:"/images/artwork-fette/track-7.jpeg",mood:"Cinematografico • Quiete • Sguardo",storyQuote:"«Lascia le scarpe vicino all’ingresso, dimmi che il mondo fa schifo lo stesso.»",colorDark:"#374151",colorLight:"#f3f4f6",highlight:!1,lyrics:`Scrivimi una canzone mentre,
sono in bagno e la televisione mente.
tu raccontami tutte le cose che
ti fanno felice, non so se si dice.

Lascia le scarpe vicino all’ingresso, dimmi che il mondo fa schifo lo stesso e fuori c’è un traffico che sembra una scusa
per fare tardi all’ora  di cena.

RITORNELLO

E noi restiamo a guardare
e se resti qui con me
proviamo a cambiare
ma se invece te ne vai
non so più a chi parlare

Si divertiranno quest'oggi i piccioni
con questo vento che risale sui muri
i piccioni potranno librarsi
con lo stile incantevole degli acquiloni

RITORNELLO

E noi restiamo a guardare
e se resti qui con me
proviamo a cambiare
ma se invece te ne vai
non so con chi parlare

BRIDGE
Le città si somigliano tutte proprio di notte
è una canzone straziante
che la radio diffonde
proprio in questo preciso istante

RITORNELLO

E noi restiamo a guardare
e se resti qui con me
proviamo a cambiare
ma se invece te ne vai
non so con chi parlare`},{id:"fb-track-6",number:10,title:"Tienimi giù",spotifyId:"0YZC1BOSYftqxCKRuGAvv0",spotifyUri:"spotify:track:0YZC1BOSYftqxCKRuGAvv0",spotifyUrl:"https://open.spotify.com/track/0YZC1BOSYftqxCKRuGAvv0",sunoId:"f35a078b-d8cd-41c9-8e4e-25f9d9999398",sunoUrl:"https://suno.com/song/f35a078b-d8cd-41c9-8e4e-25f9d9999398",duration:"2:49",durationSeconds:169,audioSrc:"/audio-fette/track-6.m4a",artworkUrl:"/images/artwork-fette/track-6.jpeg",mood:"Gravità • Battito • Radici",storyQuote:"«Ci feriamo con parole appena sotto la pelle, ma abbastanza a fondo per dover ricucire.»",colorDark:"#047857",colorLight:"#ecfdf5",highlight:!1,lyrics:`[Intro]
Ooh-ooh
Ooh-ooh
Yeah, yeah

[Verse 1]
Prendi la mia mano e tienimi giù
Tienimi giù, tienimi giù
[Intro]
Ooh-ooh
Ooh-ooh
Yeah, yeah
[Verse 2]
Tu con il mare chiuso dentro agli occhi,
anche le finestre hanno gli occhi e non si aprono più.
il conto delle colpe non l'hai piu aggiornato,
è tutto da rifare è tutto sbagliato.

ci feriamo con parole appena sotto la pelle,
ma abbastanza a fondo per disinfettare e  ricucire.
mi ripeti ancora aspetta che passa, 
certe crepe nelle storie si allargano e basta.

[Chorus]
Prendi la mia mano e tienimi giù
Tienimi giù, tienimi giù

quant'è che non ci tocchiamo più  
Non ci tocchiamo più, non ci tocchiamo più

Prendi la mia mano e tienimi giù
Tienimi giù, tienimi giù

[Intro]
Ooh-ooh
Ooh-ooh
Yeah, yeah

[Verse 3]
Tu con il mare chiuso dentro agli occhi, 
anche le finestre hanno gli occhi e non si aprono più. 
il conto delle colpe non l'hai piu aggiornato, 
è tutto da rifare è tutto sbagliato. 

ci feriamo con parole appena sotto la pelle,
ma abbastanza a fondo per  dover ricucire.

[Chorus]
Prendi la mia mano e tienimi giù
Tienimi giù, tienimi giù

quant'è che non ci tocchiamo più
Non ci tocchiamo più, non ci tocchiamo più

Prendi la mia mano e tienimi giù
Tienimi giù, tienimi giù`}],credits:{lyricsAndMusic:"Alessandro Rocchi",production:"Alessandro Rocchi",mixAndMaster:"Mastering Analogico & Sound Design d'Autore",artwork:"Suno / Alessandro Rocchi 2026",label:"Indipendente"},spotifyAlbumId:"3AqMqDA0Z1qekWfGEj788R",spotifyAlbumUri:"spotify:album:3AqMqDA0Z1qekWfGEj788R",spotifyAlbumUrl:"https://open.spotify.com/album/3AqMqDA0Z1qekWfGEj788R",spotifyArtistUrl:"https://open.spotify.com/artist/4ofkSpzwPAOaANkHl42aMs"}],Et=e=>{if(!e)return"";let t=e;if(t.includes("/audio/track-")&&t.endsWith(".wav")&&(t=t.replace(/\.wav$/,".m4a")),t.includes("imagesartwork-fette/Progetto_senza_titolo__6_.png")&&(t="/images/artwork-fette/track-11.jpeg"),t.startsWith("http://")||t.startsWith("https://")||t.startsWith("data:")||t.startsWith("blob:"))return t;const n="/canzoni/",r=n.endsWith("/")?n:`${n}/`;let o=t;if(r!=="/"&&(t.startsWith(r)||t.startsWith(n)))o=t;else{const i=t.startsWith("/")?t.slice(1):t,a=r.startsWith("/")?r.slice(1):r;a&&i.startsWith(a)?o=`/${i}`:o=`${r}${i}`}return o.includes("/audio-fette/")&&!o.includes("?v=")?o=`${o}?v=5`:o.includes("/audio/")&&!o.includes("?v=")&&(o=`${o}?v=2`),o},ma=e=>({...e,coverUrl:Et(e.coverUrl),canvasVideoSrc:e.canvasVideoSrc?Et(e.canvasVideoSrc):void 0,tracks:e.tracks.map(t=>({...t,audioSrc:Et(t.audioSrc),canvasVideoSrc:t.canvasVideoSrc?Et(t.canvasVideoSrc):void 0,artworkUrl:t.artworkUrl?Et(t.artworkUrl):void 0}))}),Tn=Uf.map(ma),oo=Tn[0];Tn[1]||Tn[0];const Qu="arocchi-canzoni-prod-2026",Wu="https://abacus.jasoncameron.dev",Hu="antigravity_analytics_v2",Af="antigravity_analytics_v1",Ho="antigravity_ga_measurement_id",wr="G-0V5SMDS418",ha="antigravity_exclude_my_plays",lt=()=>{if(typeof window>"u")return!1;try{const e=localStorage.getItem(ha);if(e==="true")return!0;if(e==="false")return!1;const t=localStorage.getItem("canzoni_admin_authenticated")==="true"||sessionStorage.getItem("canzoni_admin_authenticated")==="true",n=window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1";return t?(localStorage.setItem(ha,"true"),!0):n}catch{return!1}},Tm=e=>{if(!(typeof window>"u"))try{localStorage.setItem(ha,e?"true":"false");const t=Ku();window[`ga-disable-${t}`]=e,window[`ga-disable-${wr}`]=e}catch{}},Gu=e=>e.replace(/[^a-zA-Z0-9_-]/g,"_").slice(0,56),Ae=(e=new Date)=>{const t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${t}-${n}-${r}`},ds={"2026-10-30":{date:"2026-10-30",siteVisits:14,epkViews:2,shareOpens:1,lyricsOpens:3,totalPlays:13,totalStreams30s:7,totalCompletes:2,tracks:{"uv-track-1":{plays:3,streams30s:2,completes:1,lyricsOpens:1},"uv-track-2":{plays:3,streams30s:2,completes:1,lyricsOpens:1},"uv-track-3":{plays:2,streams30s:2,completes:0,lyricsOpens:1},"track-1":{plays:1,streams30s:0,completes:0,lyricsOpens:0},"fb-track-1":{plays:2,streams30s:1,completes:0,lyricsOpens:0},"fb-track-3":{plays:1,streams30s:0,completes:0,lyricsOpens:0},"fb-track-5":{plays:1,streams30s:0,completes:0,lyricsOpens:0}}},"2026-10-31":{date:"2026-10-31",siteVisits:11,epkViews:1,shareOpens:1,lyricsOpens:2,totalPlays:11,totalStreams30s:6,totalCompletes:1,tracks:{"uv-track-1":{plays:2,streams30s:2,completes:1,lyricsOpens:0},"uv-track-2":{plays:2,streams30s:1,completes:0,lyricsOpens:0},"uv-track-4":{plays:2,streams30s:1,completes:0,lyricsOpens:1},"uv-track-5":{plays:2,streams30s:2,completes:0,lyricsOpens:0},"track-2":{plays:1,streams30s:0,completes:0,lyricsOpens:0},"fb-track-8":{plays:1,streams30s:0,completes:0,lyricsOpens:1},"fb-track-3":{plays:1,streams30s:0,completes:0,lyricsOpens:0}}},"2026-11-01":{date:"2026-11-01",siteVisits:6,epkViews:1,shareOpens:0,lyricsOpens:1,totalPlays:7,totalStreams30s:4,totalCompletes:1,tracks:{"uv-track-1":{plays:1,streams30s:1,completes:1,lyricsOpens:0},"uv-track-2":{plays:1,streams30s:1,completes:0,lyricsOpens:0},"uv-track-3":{plays:1,streams30s:1,completes:0,lyricsOpens:0},"uv-track-4":{plays:1,streams30s:1,completes:0,lyricsOpens:0},"fb-track-1":{plays:1,streams30s:0,completes:0,lyricsOpens:1},"fb-track-5":{plays:1,streams30s:0,completes:0,lyricsOpens:0},"fb-track-7":{plays:1,streams30s:0,completes:0,lyricsOpens:0}}},"2026-11-02":{date:"2026-11-02",siteVisits:5,epkViews:0,shareOpens:0,lyricsOpens:1,totalPlays:5,totalStreams30s:2,totalCompletes:0,tracks:{"uv-track-1":{plays:2,streams30s:1,completes:0,lyricsOpens:1},"uv-track-2":{plays:1,streams30s:0,completes:0,lyricsOpens:0},"fb-track-8":{plays:1,streams30s:1,completes:0,lyricsOpens:0},"fb-track-7":{plays:1,streams30s:0,completes:0,lyricsOpens:0}}},"2026-11-03":{date:"2026-11-03",siteVisits:6,epkViews:1,shareOpens:1,lyricsOpens:1,totalPlays:3,totalStreams30s:2,totalCompletes:0,tracks:{"uv-track-6":{plays:1,streams30s:1,completes:0,lyricsOpens:1},"uv-track-5":{plays:1,streams30s:1,completes:0,lyricsOpens:0},"uv-track-4":{plays:1,streams30s:0,completes:0,lyricsOpens:0}}}},Vf=()=>({devices:{mobile:26,desktop:15,tablet:2},sources:{direct:24,search:7,social:9,music:3},timeSlots:{morning:9,afternoon:12,evening:14,night:4},interactions:{lyricsCopies:2,spotifyClicks:5,sunoClicks:3,modeCarousel:28,modeSleeve:9,modeEditorial:6}}),Sr=e=>({date:e,siteVisits:0,epkViews:0,shareOpens:0,lyricsOpens:0,totalPlays:0,totalStreams30s:0,totalCompletes:0,tracks:{}}),$f=()=>{const e={};for(const[t,n]of Object.entries(ds)){const r={};for(const[o,i]of Object.entries(n.tracks))r[o]={...i};e[t]={...n,tracks:r}}return e},ps=(e,t)=>{if(!t)return e;const n={...e.tracks||{}};for(const[r,o]of Object.entries(t.tracks||{})){const i=n[r]||{plays:0,streams30s:0,completes:0,lyricsOpens:0};n[r]={plays:Math.max(i.plays,o.plays||0),streams30s:Math.max(i.streams30s,o.streams30s||0),completes:Math.max(i.completes,o.completes||0),lyricsOpens:Math.max(i.lyricsOpens,o.lyricsOpens||0)}}return{date:e.date,siteVisits:Math.max(e.siteVisits||0,t.siteVisits||0),epkViews:Math.max(e.epkViews||0,t.epkViews||0),shareOpens:Math.max(e.shareOpens||0,t.shareOpens||0),lyricsOpens:Math.max(e.lyricsOpens||0,t.lyricsOpens||0),totalPlays:Math.max(e.totalPlays||0,t.totalPlays||0),totalStreams30s:Math.max(e.totalStreams30s||0,t.totalStreams30s||0),totalCompletes:Math.max(e.totalCompletes||0,t.totalCompletes||0),tracks:n}},qf=()=>{const e=$f(),t={};let n=0,r=0,o=0,i=0,a=0,c=0,l=0;for(const u of Object.values(e)){n+=u.siteVisits,r+=u.epkViews,o+=u.shareOpens,i+=u.lyricsOpens,a+=u.totalPlays,c+=u.totalStreams30s,l+=u.totalCompletes;for(const[g,f]of Object.entries(u.tracks)){const m=t[g]||{plays:0,streams30s:0,completes:0,lyricsOpens:0};m.plays+=f.plays,m.streams30s+=f.streams30s,m.completes+=f.completes,m.lyricsOpens+=f.lyricsOpens,t[g]=m}}return{siteVisits:n,epkViews:r,shareOpens:o,lyricsOpens:i,totalPlays:a,totalStreams30s:c,totalCompletes:l,tracks:t,daily:e,audience:Vf(),recentEvents:[],gaMeasurementId:typeof window<"u"&&localStorage.getItem(Ho)||wr,lastUpdated:new Date().toISOString()}},Go=()=>{var t,n,r,o,i,a,c,l,u,g,f,m,x,w,k,U,p,d,h,v,_,P,z,L,q,D,K,G,Q,de,E,A,F,C;const e=qf();try{const I=localStorage.getItem(Hu)||localStorage.getItem(Af);if(I){const j=JSON.parse(I),y={...e.daily};for(const[O,R]of Object.entries(j.daily||{})){const X=y[O]||Sr(O);y[O]=ps(X,R)}const S={...e.tracks};for(const[O,R]of Object.entries(j.tracks||{})){const X=S[O]||{plays:0,streams30s:0,completes:0,lyricsOpens:0},$=R;S[O]={plays:Math.max(X.plays,$.plays||0),streams30s:Math.max(X.streams30s,$.streams30s||0),completes:Math.max(X.completes,$.completes||0),lyricsOpens:Math.max(X.lyricsOpens,$.lyricsOpens||0)}}return{...e,...j,siteVisits:Math.max(e.siteVisits,j.siteVisits||0),epkViews:Math.max(e.epkViews,j.epkViews||0),shareOpens:Math.max(e.shareOpens,j.shareOpens||0),lyricsOpens:Math.max(e.lyricsOpens,j.lyricsOpens||0),totalPlays:Math.max(e.totalPlays,j.totalPlays||0),totalStreams30s:Math.max(e.totalStreams30s,j.totalStreams30s||0),totalCompletes:Math.max(e.totalCompletes,j.totalCompletes||0),tracks:S,daily:y,audience:{devices:{mobile:Math.max(e.audience.devices.mobile,((n=(t=j.audience)==null?void 0:t.devices)==null?void 0:n.mobile)||0),desktop:Math.max(e.audience.devices.desktop,((o=(r=j.audience)==null?void 0:r.devices)==null?void 0:o.desktop)||0),tablet:Math.max(e.audience.devices.tablet,((a=(i=j.audience)==null?void 0:i.devices)==null?void 0:a.tablet)||0)},sources:{direct:Math.max(e.audience.sources.direct,((l=(c=j.audience)==null?void 0:c.sources)==null?void 0:l.direct)||0),search:Math.max(e.audience.sources.search,((g=(u=j.audience)==null?void 0:u.sources)==null?void 0:g.search)||0),social:Math.max(e.audience.sources.social,((m=(f=j.audience)==null?void 0:f.sources)==null?void 0:m.social)||0),music:Math.max(e.audience.sources.music,((w=(x=j.audience)==null?void 0:x.sources)==null?void 0:w.music)||0)},timeSlots:{morning:Math.max(e.audience.timeSlots.morning,((U=(k=j.audience)==null?void 0:k.timeSlots)==null?void 0:U.morning)||0),afternoon:Math.max(e.audience.timeSlots.afternoon,((d=(p=j.audience)==null?void 0:p.timeSlots)==null?void 0:d.afternoon)||0),evening:Math.max(e.audience.timeSlots.evening,((v=(h=j.audience)==null?void 0:h.timeSlots)==null?void 0:v.evening)||0),night:Math.max(e.audience.timeSlots.night,((P=(_=j.audience)==null?void 0:_.timeSlots)==null?void 0:P.night)||0)},interactions:{lyricsCopies:Math.max(e.audience.interactions.lyricsCopies,((L=(z=j.audience)==null?void 0:z.interactions)==null?void 0:L.lyricsCopies)||0),spotifyClicks:Math.max(e.audience.interactions.spotifyClicks,((D=(q=j.audience)==null?void 0:q.interactions)==null?void 0:D.spotifyClicks)||0),sunoClicks:Math.max(e.audience.interactions.sunoClicks,((G=(K=j.audience)==null?void 0:K.interactions)==null?void 0:G.sunoClicks)||0),modeCarousel:Math.max(e.audience.interactions.modeCarousel,((de=(Q=j.audience)==null?void 0:Q.interactions)==null?void 0:de.modeCarousel)||0),modeSleeve:Math.max(e.audience.interactions.modeSleeve,((A=(E=j.audience)==null?void 0:E.interactions)==null?void 0:A.modeSleeve)||0),modeEditorial:Math.max(e.audience.interactions.modeEditorial,((C=(F=j.audience)==null?void 0:F.interactions)==null?void 0:C.modeEditorial)||0)}},gaMeasurementId:localStorage.getItem(Ho)||j.gaMeasurementId||wr}}}catch(I){console.warn("Could not read local analytics:",I)}return e},jr=e=>{try{localStorage.setItem(Hu,JSON.stringify(e))}catch(t){console.warn("Could not save local analytics:",t)}},Ku=()=>{try{return localStorage.getItem(Ho)||wr}catch{return wr}},Lm=e=>{const t=e.trim().toUpperCase();try{localStorage.setItem(Ho,t);const n=Go();n.gaMeasurementId=t,jr(n)}catch{}t.startsWith("G-")&&Xu(t)},Xu=e=>{if(typeof window>"u")return;const t=(e||Ku()).trim();if(!t||!t.startsWith("G-")||window.__gaInitializedId===t)return;if(window.__gaInitializedId=t,window.dataLayer=window.dataLayer||[],window.gtag=function(){window.dataLayer.push(arguments)},window.gtag("js",new Date),window.gtag("config",t,{page_title:document.title,page_location:window.location.href}),!document.querySelector('script[src*="googletagmanager.com/gtag/js"]')){const r=document.createElement("script");r.async=!0,r.src=`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(t)}`,document.head.appendChild(r)}},ct=(e,t={})=>{if(typeof window<"u"&&typeof window.gtag=="function")try{window.gtag("event",e,t)}catch{}},Z=async e=>{try{const t=await fetch(`${Wu}/hit/${Qu}/${Gu(e)}`,{method:"GET",cache:"no-store"});if(t.ok){const n=await t.json();if(typeof(n==null?void 0:n.value)=="number")return n.value}}catch{}return null},ve=async e=>{try{const t=await fetch(`${Wu}/get/${Qu}/${Gu(e)}`,{method:"GET",cache:"no-store"});if(t.status===404)return 0;if(t.ok){const n=await t.json();if(typeof(n==null?void 0:n.value)=="number")return n.value}}catch{}return null};async function bl(e,t,n,r){const o=[];for(let i=0;i<e.length;i+=t){const a=e.slice(i,i+t),c=await Promise.all(a.map(r));o.push(...c),i+t<e.length&&await new Promise(l=>setTimeout(l,n))}return o}const Ff=()=>{if(typeof navigator>"u")return"desktop";const e=navigator.userAgent||"";return/iPad|Tablet|PlayBook|Silk/i.test(e)||e.includes("Macintosh")&&navigator.maxTouchPoints>1?"tablet":/Mobi|Android|iPhone|iPod/i.test(e)?"mobile":"desktop"},Bf=()=>{if(typeof document>"u")return"direct";const e=(document.referrer||"").toLowerCase(),t=(window.location.search||"").toLowerCase();return e.includes("google.")||e.includes("bing.")||e.includes("duckduckgo.")||e.includes("yahoo.")||e.includes("ecosia.")?"search":e.includes("instagram.")||e.includes("facebook.")||e.includes("fb.")||e.includes("t.co")||e.includes("twitter.")||e.includes("x.com")||e.includes("whatsapp.")||e.includes("tiktok.")||e.includes("threads.")||e.includes("linkedin.")||t.includes("fbclid")||t.includes("igshid")||t.includes("utm_source=ig")||t.includes("utm_source=social")?"social":e.includes("suno.")||e.includes("spotify.")||e.includes("apple.")?"music":"direct"},Yu=(e=new Date)=>{const t=e.getHours();return t>=6&&t<12?"morning":t>=12&&t<18?"afternoon":t>=18&&t<24?"evening":"night"},kt=(e,t,n,r)=>{const o=Go(),i=new Date,a=i.toISOString(),c=Ae(i),l=o.daily[c]||Sr(c);if(e==="site_visit"&&(o.siteVisits+=1,l.siteVisits+=1),e==="epk_view"&&(o.epkViews+=1,l.epkViews+=1),e==="share_open"&&(o.shareOpens+=1,l.shareOpens+=1),e==="lyrics_open"&&(o.lyricsOpens+=1,l.lyricsOpens+=1),e==="lyrics_copy"&&(o.audience.interactions.lyricsCopies+=1),e==="outbound_spotify"&&(o.audience.interactions.spotifyClicks+=1),e==="outbound_suno"&&(o.audience.interactions.sunoClicks+=1),e==="track_play"){o.totalPlays+=1,l.totalPlays+=1;const g=Yu(i);o.audience.timeSlots[g]=(o.audience.timeSlots[g]||0)+1}if(e==="track_stream_30s"&&(o.totalStreams30s+=1,l.totalStreams30s+=1),e==="track_complete"&&(o.totalCompletes+=1,l.totalCompletes+=1),t!=null&&t.id){const g=o.tracks[t.id]||{plays:0,streams30s:0,completes:0,lyricsOpens:0},f=l.tracks[t.id]||{plays:0,streams30s:0,completes:0,lyricsOpens:0};e==="track_play"&&(g.plays+=1,f.plays+=1),e==="track_stream_30s"&&(g.streams30s+=1,f.streams30s+=1),e==="track_complete"&&(g.completes+=1,f.completes+=1),e==="lyrics_open"&&(g.lyricsOpens+=1,f.lyricsOpens+=1),o.tracks[t.id]=g,l.tracks[t.id]=f}o.daily[c]=l;const u={id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,timestamp:a,type:e,trackId:t==null?void 0:t.id,trackTitle:t==null?void 0:t.title,albumTitle:n,meta:r};return o.recentEvents=[u,...o.recentEvents||[]].slice(0,250),o.lastUpdated=a,jr(o),o},Qf=()=>{if(typeof window>"u"||lt()||sessionStorage.getItem("antigravity_visited_session")==="1")return;sessionStorage.setItem("antigravity_visited_session","1");const e=Ae(),t=Ff(),n=Bf();Xu();const r=kt("site_visit",void 0,void 0,`${t} • ${n}`);r.audience.devices[t]=(r.audience.devices[t]||0)+1,r.audience.sources[n]=(r.audience.sources[n]||0)+1,jr(r),Z("site_visits"),Z(`d_${e}_visits`),Z(`dev_${t}`),Z(`src_${n}`),ct("page_view",{page_title:"Player 3D",device_category:t,traffic_source:n})},Cl=()=>{if(lt())return;const e=Ae();kt("epk_view"),Z("epk_views"),Z(`d_${e}_epk`),ct("epk_view",{page_title:"EPK & Biografia"})},Wf=()=>{if(lt())return;const e=Ae();kt("share_open"),Z("share_opens"),Z(`d_${e}_share`),ct("share_open")},Hf=(e,t)=>{if(lt())return;const n=Ae();kt("lyrics_open",e,t),Z("lyrics_opens"),Z(`lyrics_${e.id}`),Z(`d_${n}_lyrics`),ct("lyrics_open",{track_id:e.id,track_title:e.title,album_title:t||""})},Gf=(e,t)=>{lt()||(kt("lyrics_copy",e,t),Z("lyrics_copies"),ct("lyrics_copy",{track_id:e.id,track_title:e.title,album_title:t||""}))},Kf=(e,t)=>{lt()||(kt("outbound_spotify",void 0,t),Z("outbound_spotify"),ct("outbound_click",{platform:e,item_title:t||""}))},Xf=e=>{if(lt())return;const t=Go();e==="carousel"&&(t.audience.interactions.modeCarousel+=1),e==="sleeve"&&(t.audience.interactions.modeSleeve+=1),e==="editorial"&&(t.audience.interactions.modeEditorial+=1),jr(t),Z(`mode_${e}`),ct("display_mode_change",{mode:e})},Yf=(e,t)=>{if(!(e!=null&&e.id)||lt())return;const n=new Date,r=Ae(n),o=Yu(n);kt("track_play",e,t),Z("total_plays"),Z(`play_${e.id}`),Z(`d_${r}_plays`),Z(`d_${r}_p_${e.id}`),Z(`slot_${o}`),ct("song_play",{track_id:e.id,track_title:e.title,album_title:t||"",time_slot:o})},Zf=(e,t)=>{if(!(e!=null&&e.id)||lt())return;const n=Ae();kt("track_stream_30s",e,t),Z("total_streams_30s"),Z(`stream30_${e.id}`),Z(`d_${n}_s30`),Z(`d_${n}_s30_${e.id}`),ct("song_stream_30s",{track_id:e.id,track_title:e.title,album_title:t||""})},Jf=(e,t)=>{if(!(e!=null&&e.id)||lt())return;const n=Ae();kt("track_complete",e,t),Z("total_completes"),Z(`complete_${e.id}`),Z(`d_${n}_comp`),Z(`d_${n}_c_${e.id}`),ct("song_complete",{track_id:e.id,track_title:e.title,album_title:t||""})},Pm=(e,t)=>{const n=[],r=new Date(`${e}T00:00:00`),o=new Date(`${t}T00:00:00`);if(isNaN(r.getTime())||isNaN(o.getTime())||r>o)return[Ae()];const i=new Date(r);let a=0;for(;i<=o&&a<62;)n.push(Ae(i)),i.setDate(i.getDate()+1),a+=1;return n},Im=(e,t)=>t.map(n=>{const r=e.daily[n],o=ds[n]||Sr(n);return ps(o,r)}),Om=async e=>{var j;const t=Go(),[n,r,o,i,a,c,l]=await Promise.all([ve("site_visits"),ve("epk_views"),ve("share_opens"),ve("lyrics_opens"),ve("total_plays"),ve("total_streams_30s"),ve("total_completes")]),u=new Date,g=new Date(u);g.setDate(u.getDate()-1);const f=[Ae(g),Ae(u)],m=await bl(f,2,120,async y=>{const[S,O,R,X,$,J]=await Promise.all([ve(`d_${y}_visits`),ve(`d_${y}_plays`),ve(`d_${y}_s30`),ve(`d_${y}_comp`),ve(`d_${y}_lyrics`),ve(`d_${y}_epk`)]);return{dk:y,v:S,p:O,s30:R,c:X,l:$,epk:J}}),x={...t.daily};for(const y of m){const S=x[y.dk]||ds[y.dk]||Sr(y.dk);x[y.dk]=ps(S,{date:y.dk,siteVisits:y.v??S.siteVisits,totalPlays:y.p??S.totalPlays,totalStreams30s:y.s30??S.totalStreams30s,totalCompletes:y.c??S.totalCompletes,lyricsOpens:y.l??S.lyricsOpens,epkViews:y.epk??S.epkViews})}const w=[];e.forEach(y=>{y.tracks.forEach(S=>w.push(S))});const k=await bl(w,4,180,async y=>{const[S,O,R,X]=await Promise.all([ve(`play_${y.id}`),ve(`stream30_${y.id}`),ve(`complete_${y.id}`),ve(`lyrics_${y.id}`)]),$=t.tracks[y.id]||{plays:0,streams30s:0,completes:0,lyricsOpens:0};return[y.id,{plays:Math.max(S??0,$.plays),streams30s:Math.max(O??0,$.streams30s),completes:Math.max(R??0,$.completes),lyricsOpens:Math.max(X??0,$.lyricsOpens||0)}]}),U={...t.tracks};let p=0,d=0,h=0,v=0;for(const[y,S]of k)U[y]=S,p+=S.plays,d+=S.streams30s,h+=S.completes,v+=S.lyricsOpens;const _=Math.max(n??0,t.siteVisits),P=Math.max(a??0,t.totalPlays,p),z=Math.max(c??0,t.totalStreams30s,d),L=Math.max(l??0,t.totalCompletes,h),q=Math.max(i??0,t.lyricsOpens,v),D=Math.max(r??0,t.epkViews),K=Math.max(o??0,t.shareOpens),G=Ae(u),Q=x[G]||Sr(G);let de=0,E=0,A=0,F=0,C=0;for(const[y,S]of Object.entries(x))y!==G&&(de+=S.siteVisits||0,E+=S.totalPlays||0,A+=S.totalStreams30s||0,F+=S.totalCompletes||0,C+=S.lyricsOpens||0);Q.siteVisits=Math.max(Q.siteVisits,_-de),Q.totalPlays=Math.max(Q.totalPlays,P-E),Q.totalStreams30s=Math.max(Q.totalStreams30s,z-A),Q.totalCompletes=Math.max(Q.totalCompletes,L-F),Q.lyricsOpens=Math.max(Q.lyricsOpens,q-C);for(const[y,S]of Object.entries(U)){let O=0,R=0,X=0,$=0;for(const[B,me]of Object.entries(x)){if(B===G)continue;const Ee=(j=me.tracks)==null?void 0:j[y];Ee&&(O+=Ee.plays||0,R+=Ee.streams30s||0,X+=Ee.completes||0,$+=Ee.lyricsOpens||0)}const J=Q.tracks[y]||{plays:0,streams30s:0,completes:0,lyricsOpens:0},we=Math.max(J.plays,S.plays-O),Fe=Math.max(J.streams30s,S.streams30s-R),V=Math.max(J.completes,S.completes-X),T=Math.max(J.lyricsOpens,S.lyricsOpens-$);(we>0||Fe>0||V>0||T>0)&&(Q.tracks[y]={plays:we,streams30s:Fe,completes:V,lyricsOpens:T})}x[G]=Q;const I={...t,siteVisits:_,epkViews:D,shareOpens:K,lyricsOpens:q,totalPlays:P,totalStreams30s:z,totalCompletes:L,tracks:U,daily:x,lastUpdated:new Date().toISOString()};return jr(I),I},Zu=b.createContext(void 0),Ju=b.createContext(0),em=({children:e,albums:t})=>{const n=t&&t.length>0?t:Tn,[r,o]=b.useState(()=>{var F,C;const E=typeof window<"u"&&window.__INITIAL_SEO_ROUTE__||null;if(E!=null&&E.trackId)for(const I of n){const j=(F=I.tracks)==null?void 0:F.find(y=>y.id===E.trackId);if(j)return j}if(E!=null&&E.albumId){const I=n.find(j=>j.id===E.albumId);if((C=I==null?void 0:I.tracks)!=null&&C.length)return I.tracks[0]}const A=n[0]||oo;return A.tracks&&A.tracks.length>0?A.tracks[0]:{}}),[i,a]=b.useState(!1),[c,l]=b.useState(0),[u,g]=b.useState(()=>(r==null?void 0:r.durationSeconds)||210),[f,m]=b.useState(.85),[x,w]=b.useState(!1),k=b.useRef(null),U=b.useRef(r),p=b.useRef(n),d=b.useRef(""),h=b.useRef(""),v=b.useRef(1),_=b.useRef(()=>{});b.useEffect(()=>{U.current=r},[r]),b.useEffect(()=>{p.current=n},[n]);const P=E=>{if(!E)return"";const A=p.current.find(F=>F.tracks.some(C=>C.id===E));return(A==null?void 0:A.title)||""};b.useEffect(()=>{var S;const E=new Audio;E.preload="metadata",E.volume=f,(S=U.current)!=null&&S.audioSrc&&(E.src=Et(U.current.audioSrc)),k.current=E;const A=()=>{l(E.currentTime);const O=U.current;if(O!=null&&O.id&&E.currentTime>=30){const R=`${O.id}#${v.current}`;h.current!==R&&(h.current=R,Zf(O,P(O.id)))}},F=()=>{E.duration&&!isNaN(E.duration)&&g(E.duration)},C=()=>{const O=U.current;O!=null&&O.id&&Jf(O,P(O.id)),_.current&&_.current()},I=()=>{a(!0);const O=U.current;if(O!=null&&O.id){const R=`${O.id}#${v.current}`;d.current!==R&&(d.current=R,Yf(O,P(O.id)))}},j=()=>a(!1),y=O=>{var X;console.warn("NativeAudio error on source:",E.src,O);const R=U.current;if(E.src&&E.src.includes("audio-fette")&&!E.src.includes("raw.githubusercontent.com")&&!E.src.includes("cdn1.suno.ai")){const $=(X=E.src.split("/").pop())==null?void 0:X.split("?")[0];if($){console.info("Retrying with GitHub raw fallback:",$),E.src=`https://raw.githubusercontent.com/alta-mente/canzoni/main/public/audio-fette/${$}`,E.currentTime=0,E.play().then(()=>a(!0)).catch(()=>a(!1));return}}if(R!=null&&R.sunoId&&!E.src.includes("cdn1.suno.ai")){console.info("Retrying with Suno CDN fallback:",R.sunoId),E.src=`https://cdn1.suno.ai/${R.sunoId}.mp4`,E.currentTime=0,E.play().then(()=>a(!0)).catch(()=>a(!1));return}a(!1)};return E.addEventListener("timeupdate",A),E.addEventListener("loadedmetadata",F),E.addEventListener("ended",C),E.addEventListener("play",I),E.addEventListener("pause",j),E.addEventListener("error",y),()=>{E.pause(),E.removeEventListener("timeupdate",A),E.removeEventListener("loadedmetadata",F),E.removeEventListener("ended",C),E.removeEventListener("play",I),E.removeEventListener("pause",j),E.removeEventListener("error",y)}},[]);const z=b.useCallback(E=>{v.current+=1,o(E),U.current=E,l(0),E.durationSeconds&&g(E.durationSeconds);const A=k.current;A&&(A.src=Et(E.audioSrc),A.currentTime=0,A.play().then(()=>{a(!0)}).catch(F=>{console.warn("Audio play error:",F)}))},[]),L=b.useCallback(()=>{const E=k.current;if(E)if(i&&!E.paused)E.pause();else{const A=Et(r.audioSrc);(!E.src||E.src===""||E.src===window.location.href)&&(E.src=A),E.play().then(()=>{a(!0)}).catch(F=>{console.warn("Playback error:",F)})}},[i,r]),q=b.useCallback(E=>{const A=k.current;A&&(A.currentTime=E,l(E))},[]),D=b.useCallback(E=>{m(E),k.current&&(k.current.volume=E)},[]),K=b.useCallback(()=>{w(E=>{const A=!E;return k.current&&(k.current.muted=A),A})},[]),G=b.useCallback(()=>{const E=n.find(C=>C.tracks.some(I=>I.id===r.id))||n[0]||oo,F=(E.tracks.findIndex(C=>C.id===r.id)+1)%E.tracks.length;z(E.tracks[F])},[n,r,z]);b.useEffect(()=>{_.current=G},[G]);const Q=b.useCallback(()=>{const E=n.find(C=>C.tracks.some(I=>I.id===r.id))||n[0]||oo,F=(E.tracks.findIndex(C=>C.id===r.id)-1+E.tracks.length)%E.tracks.length;z(E.tracks[F])},[n,r,z]),de=b.useMemo(()=>({currentTrack:r,isPlaying:i,duration:u,volume:f,isMuted:x,playTrack:z,togglePlay:L,seek:q,setVolume:D,toggleMute:K,nextTrack:G,prevTrack:Q}),[r,i,u,f,x,z,L,q,D,K,G,Q]);return s.jsx(Zu.Provider,{value:de,children:s.jsx(Ju.Provider,{value:c,children:e})})},ed=()=>{const e=b.useContext(Zu);if(!e)throw new Error("useAudio must be used within NativeAudioProvider");return e},tm=()=>b.useContext(Ju);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nm=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),td=(...e)=>e.filter((t,n,r)=>!!t&&r.indexOf(t)===n).join(" ");/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var rm={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=b.forwardRef(({color:e="currentColor",size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:o="",children:i,iconNode:a,...c},l)=>b.createElement("svg",{ref:l,...rm,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:td("lucide",o),...c},[...a.map(([u,g])=>b.createElement(u,g)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const le=(e,t)=>{const n=b.forwardRef(({className:r,...o},i)=>b.createElement(om,{ref:i,iconNode:t,className:td(`lucide-${nm(e)}`,r),...o}));return n.displayName=`${e}`,n};/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nl=le("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const El=le("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _l=le("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const im=le("Clapperboard",[["path",{d:"M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z",key:"1tn4o7"}],["path",{d:"m6.2 5.3 3.1 3.9",key:"iuk76l"}],["path",{d:"m12.4 3.4 3.1 4",key:"6hsd6n"}],["path",{d:"M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z",key:"ltgou9"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jl=le("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=le("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zl=le("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tl=le("Library",[["path",{d:"m16 6 4 14",key:"ji33uf"}],["path",{d:"M12 6v14",key:"1n7gus"}],["path",{d:"M8 8v12",key:"1gg7y9"}],["path",{d:"M4 4v16",key:"6qkkli"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=le("ListMusic",[["path",{d:"M21 15V6",key:"h1cx4g"}],["path",{d:"M18.5 18a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",key:"8saifv"}],["path",{d:"M12 12H3",key:"18klou"}],["path",{d:"M16 6H3",key:"1wxfjs"}],["path",{d:"M12 18H3",key:"11ftsu"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lm=le("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nd=le("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=le("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=le("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const um=le("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fn=le("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dm=le("SkipBack",[["polygon",{points:"19 20 9 12 19 4 19 20",key:"o2sva"}],["line",{x1:"5",x2:"5",y1:"19",y2:"5",key:"1ocqjk"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pm=le("SkipForward",[["polygon",{points:"5 4 15 12 5 20 5 4",key:"16p6eg"}],["line",{x1:"19",x2:"19",y1:"5",y2:"19",key:"futhcm"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fm=le("SlidersVertical",[["line",{x1:"4",x2:"4",y1:"21",y2:"14",key:"1p332r"}],["line",{x1:"4",x2:"4",y1:"10",y2:"3",key:"gb41h5"}],["line",{x1:"12",x2:"12",y1:"21",y2:"12",key:"hf2csr"}],["line",{x1:"12",x2:"12",y1:"8",y2:"3",key:"1kfi7u"}],["line",{x1:"20",x2:"20",y1:"21",y2:"16",key:"1lhrwl"}],["line",{x1:"20",x2:"20",y1:"12",y2:"3",key:"16vvfq"}],["line",{x1:"2",x2:"6",y1:"14",y2:"14",key:"1uebub"}],["line",{x1:"10",x2:"14",y1:"8",y2:"8",key:"1yglbp"}],["line",{x1:"18",x2:"22",y1:"16",y2:"16",key:"1jxqpz"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mm=le("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ga=le("Volume2",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=le("VolumeX",[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]]);/**
 * @license lucide-react v0.453.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const io=le("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),gm=rr.memo(({currentIndex:e,onSelectTrack:t,onPrevTrack:n,onNextTrack:r,displayMode:o,album:i=oo})=>{const{isPlaying:a,togglePlay:c}=ed(),l=i.tracks.length,u=i.tracks[e]||i.tracks[0],g=i.tracks[(e-1+l)%l],f=i.tracks[(e+1)%l],[m,x]=b.useState(u),[w,k]=b.useState("idle"),U=b.useRef(u.id),p=b.useRef(null),d=b.useRef(null),h=b.useRef(0),v=b.useRef(null),_=b.useRef(0),[P,z]=b.useState(0),[L,q]=b.useState(!1),D=b.useRef(!1),K=()=>{n?n():t((e-1+l)%l)},G=()=>{r?r():t((e+1)%l)},Q=S=>{p.current=S.touches[0].clientX,d.current=S.touches[0].clientY,h.current=Date.now(),q(!0),z(0),D.current=!1},de=S=>{if(p.current===null||d.current===null)return;const O=S.touches[0].clientX-p.current,R=S.touches[0].clientY-d.current;if(Math.abs(R)>Math.abs(O)*1.3&&Math.abs(O)<15)return;const X=Math.sign(O)*Math.min(Math.abs(O),140);z(X),Math.abs(O)>12&&(D.current=!0)},E=S=>{if(p.current===null){q(!1),z(0);return}const O=S.changedTouches[0].clientX-p.current,R=S.changedTouches[0].clientY-(d.current??0),X=Date.now()-h.current;q(!1),z(0);const $=Math.abs(O)>Math.abs(R)*.9,J=X<350&&Math.abs(O)>30,we=Math.abs(O)>50;$&&(J||we)&&(D.current=!0,O<0?G():K()),p.current=null,d.current=null,setTimeout(()=>{D.current=!1},150)},A=()=>{q(!1),z(0),p.current=null,d.current=null,setTimeout(()=>{D.current=!1},150)},F=S=>{S.button===0&&(v.current=S.clientX,q(!0),z(0),D.current=!1)},C=S=>{if(v.current===null)return;const O=S.clientX-v.current,R=Math.sign(O)*Math.min(Math.abs(O),150);z(R),Math.abs(O)>10&&(D.current=!0)},I=()=>{if(v.current===null)return;const S=P;v.current=null,q(!1),z(0),Math.abs(S)>65&&(D.current=!0,S<0?G():K()),setTimeout(()=>{D.current=!1},140)},j=S=>{const O=Date.now();if(O-_.current<420)return;const R=Math.abs(S.deltaX)>Math.abs(S.deltaY)?S.deltaX:S.deltaY;Math.abs(R)<18||(_.current=O,R>0?G():K())};b.useEffect(()=>{if(o!=="sleeve"){x(u),k("idle"),U.current=u.id;return}if(U.current===u.id){x(u);return}U.current=u.id,k("retracting");const S=setTimeout(()=>{x(u),k("extracting")},300),O=setTimeout(()=>{k("idle")},820);return()=>{clearTimeout(S),clearTimeout(O)}},[o,u]);const y=(S,O)=>{const R=O&&a;return s.jsxs("div",{className:"relative w-full h-full rounded-full bg-[#0c0c11] border-4 border-[#22222c] overflow-hidden select-none",style:{boxShadow:O?"0 35px 100px rgba(0, 0, 0, 0.75), 0 0 60px rgba(0, 0, 0, 0.4)":"0 20px 50px rgba(0, 0, 0, 0.45)"},children:[s.jsxs("div",{className:`absolute inset-0 rounded-full overflow-hidden ${R?"animate-spin-slow":""}`,children:[s.jsx("img",{src:S.artworkUrl||i.coverUrl,alt:S.title,loading:O?"eager":"lazy",decoding:"async",className:"w-full h-full object-cover scale-105 pointer-events-none transition-transform duration-700"}),s.jsx("div",{className:"absolute inset-0 bg-black/20 pointer-events-none"}),s.jsx("div",{className:"absolute inset-4 sm:inset-6 rounded-full border border-white/[0.09] pointer-events-none"}),s.jsx("div",{className:"absolute inset-8 sm:inset-12 rounded-full border border-white/[0.08] pointer-events-none"}),s.jsx("div",{className:"absolute inset-12 sm:inset-18 rounded-full border border-white/[0.07] pointer-events-none"}),s.jsx("div",{className:"absolute inset-16 sm:inset-24 rounded-full border border-white/[0.06] pointer-events-none"}),s.jsx("div",{className:"absolute inset-20 sm:inset-30 rounded-full border border-white/[0.05] pointer-events-none"}),s.jsx("div",{className:"absolute inset-0 pointer-events-none",style:{background:"conic-gradient(from 45deg at 50% 50%, rgba(255,255,255,0.22) 0deg, transparent 60deg, rgba(255,255,255,0.18) 180deg, transparent 240deg, rgba(255,255,255,0.22) 360deg)"}}),s.jsxs("div",{className:"absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34%] h-[34%] rounded-full border-2 border-white/25 shadow-[0_0_30px_rgba(0,0,0,0.85)] z-10 overflow-hidden select-none",style:{backgroundColor:S.colorDark||"#0a0a0f"},children:[s.jsxs("div",{className:"absolute top-0 inset-x-0 bottom-1/2 flex flex-col items-center justify-end pb-1.5 sm:pb-2 px-1 text-center pointer-events-none",children:[s.jsx("span",{className:"text-[6px] sm:text-[8px] font-mono tracking-widest text-white/60 uppercase leading-tight",children:i.artist}),s.jsx("span",{className:"text-[8px] sm:text-[10px] md:text-[11px] font-bold tracking-tight uppercase line-clamp-1 px-1 text-white leading-tight mt-0.5",children:S.title})]}),s.jsx("div",{className:"absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#05060a] border border-white/70 shadow-sm pointer-events-none z-20 flex items-center justify-center",children:s.jsx("div",{className:"w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-white/20"})}),s.jsx("div",{className:"absolute top-1/2 inset-x-0 bottom-0 flex flex-col items-center justify-start pt-1.5 sm:pt-2 px-1 text-center pointer-events-none",children:s.jsxs("span",{className:"text-[6px] sm:text-[8px] font-mono text-white/60 tracking-wider uppercase leading-tight",children:[i.year," • TRK ",String(S.number).padStart(2,"0")]})})]})]}),O&&s.jsx("div",{className:"absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-200",children:s.jsx("div",{className:"w-18 h-18 sm:w-20 sm:h-20 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center shadow-2xl border border-white/25",children:a?s.jsx(nd,{className:"w-8 h-8 sm:w-9 sm:h-9 fill-current"}):s.jsx(rd,{className:"w-8 h-8 sm:w-9 sm:h-9 fill-current translate-x-0.5"})})})]})};return o==="sleeve"?s.jsxs("div",{onTouchStart:Q,onTouchMove:de,onTouchEnd:E,onTouchCancel:A,onMouseDown:F,onMouseMove:C,onMouseUp:I,onMouseLeave:I,onWheel:j,className:`relative w-full max-w-6xl mx-auto flex items-center justify-center py-2 select-none px-4 sm:px-8 md:px-12 touch-pan-y ${L?"cursor-grabbing":"cursor-grab"}`,children:[s.jsx("button",{onClick:K,title:`Traccia precedente: ${g.title}`,"aria-label":"Traccia precedente",className:"absolute left-1 sm:left-3 md:left-6 lg:left-8 z-30 p-2 sm:p-3 text-white/35 hover:text-white transition-all duration-300 hover:scale-125 active:scale-95 group focus:outline-none",children:s.jsx(El,{strokeWidth:1.2,className:"w-8 h-8 sm:w-11 md:w-12 sm:h-11 md:h-12 transition-transform duration-300 group-hover:-translate-x-1.5 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"})}),s.jsxs("div",{className:`relative flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${a?"-translate-x-10 sm:-translate-x-16 md:-translate-x-20":"-translate-x-4 sm:-translate-x-8"}`,style:{transform:L?`translateX(${P}px)`:void 0,transition:L?"none":void 0},children:[s.jsxs("div",{onClick:()=>{D.current||c()},className:`relative w-60 sm:w-76 md:w-[360px] aspect-square rounded-[4px] overflow-hidden shadow-[0_35px_80px_-15px_rgba(0,0,0,0.85),0_0_40px_rgba(0,0,0,0.35)] z-20 border border-white/20 cursor-pointer group transition-all duration-500 ease-[cubic-bezier(0.3,0.7,0.2,1)] ${w==="retracting"?"scale-[0.96] -rotate-[0.6deg] brightness-90":w==="extracting"?"scale-[1.01] rotate-[0.4deg] brightness-100":"hover:scale-[1.01]"}`,children:[s.jsx("img",{src:m.artworkUrl||i.coverUrl,alt:m.title,draggable:!1,className:"w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"}),s.jsx("div",{className:"absolute inset-5 sm:inset-7 rounded-full border border-white/[0.09] pointer-events-none"}),s.jsx("div",{className:"absolute inset-7 sm:inset-10 rounded-full border border-black/25 pointer-events-none"}),s.jsx("div",{className:"absolute inset-0 bg-radial from-transparent via-transparent to-black/35 pointer-events-none"}),s.jsx("div",{className:"absolute inset-0 bg-gradient-to-tr from-black/45 via-transparent to-white/[0.12] pointer-events-none"}),s.jsx("div",{className:"absolute top-0 left-0 bottom-0 w-6 bg-gradient-to-r from-black/60 via-black/30 to-transparent border-r border-white/10 pointer-events-none flex items-center justify-center overflow-hidden",children:s.jsxs("span",{className:"text-[6px] sm:text-[7px] font-mono tracking-[0.28em] uppercase -rotate-90 whitespace-nowrap text-white/55 select-none",children:[i.artist," • ",i.title," • LP-",i.year]})}),s.jsx("div",{className:"absolute top-0 right-0 bottom-0 w-8 bg-gradient-to-l from-black/70 via-black/25 to-transparent pointer-events-none"}),s.jsx("div",{className:"absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-16 rounded-l-full bg-black/60 border-l border-y border-white/15 pointer-events-none"}),s.jsxs("div",{className:"absolute bottom-3.5 left-8 right-4 flex items-end justify-between font-mono text-xs text-white/90 drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] pointer-events-none",children:[s.jsxs("div",{className:"text-left min-w-0",children:[s.jsx("span",{className:"block font-bold tracking-wider text-[10px] sm:text-xs truncate",children:m.title}),s.jsxs("span",{className:"text-[8px] sm:text-[9px] text-white/70 block uppercase truncate",children:[i.artist," • ",i.title]})]}),s.jsx("div",{className:"flex items-end gap-[2px] h-3.5 px-1.5 py-0.5 rounded bg-black/45 backdrop-blur-sm border border-white/15 shrink-0",children:[0,1,2,3].map(S=>s.jsx("span",{className:`w-[2px] rounded-full bg-amber-400 transition-all duration-300 ${a?"animate-pulse":"h-1 opacity-40"}`,style:{height:a?`${[75,100,55,90][S]}%`:"25%",animationDelay:`${S*120}ms`}},S))})]})]}),s.jsx("div",{onClick:()=>{D.current||c()},className:`relative w-[235px] sm:w-[310px] md:w-[348px] aspect-square cursor-pointer transition-all -ml-28 sm:-ml-36 md:-ml-40 z-10 ${w==="retracting"?"-translate-x-28 sm:-translate-x-40 md:-translate-x-48 scale-95 opacity-60 duration-300 ease-in":w==="extracting"?"translate-x-16 sm:translate-x-28 md:translate-x-32 scale-100 opacity-100 duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]":`${a?"translate-x-20 sm:translate-x-32 md:translate-x-36":"translate-x-12 sm:translate-x-20 md:translate-x-24 hover:translate-x-24 sm:hover:translate-x-28"} scale-100 opacity-100 duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)]`}`,children:y(m,!0)})]}),s.jsx("button",{onClick:G,title:`Traccia successiva: ${f.title}`,"aria-label":"Traccia successiva",className:"absolute right-1 sm:right-3 md:right-6 lg:right-8 z-30 p-2 sm:p-3 text-white/35 hover:text-white transition-all duration-300 hover:scale-125 active:scale-95 group focus:outline-none",children:s.jsx(_l,{strokeWidth:1.2,className:"w-8 h-8 sm:w-11 md:w-12 sm:h-11 md:h-12 transition-transform duration-300 group-hover:translate-x-1.5 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"})})]}):s.jsxs("div",{onTouchStart:Q,onTouchMove:de,onTouchEnd:E,onTouchCancel:A,onMouseDown:F,onMouseMove:C,onMouseUp:I,onMouseLeave:I,onWheel:j,className:`relative w-full h-[250px] sm:h-[320px] md:h-[385px] lg:h-[420px] flex items-center justify-center overflow-visible select-none touch-pan-y ${L?"cursor-grabbing":"cursor-grab"}`,children:[s.jsx("button",{onClick:K,title:`Traccia precedente: ${g.title}`,"aria-label":"Traccia precedente",className:"absolute left-1 sm:left-3 md:left-6 z-40 p-2 sm:p-3 text-white/40 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]",children:s.jsx(El,{strokeWidth:1.4,className:"w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 transition-transform duration-300 group-hover:-translate-x-1"})}),i.tracks.map((S,O)=>{let R=O-e;if(R>l/2&&(R-=l),R<-l/2&&(R+=l),Math.abs(R)>2)return null;const X=R===0,$=L?P:0;let J=`translateX(${$}px) scale(1)`,we=1,Fe=30;return R===0?(J=`translateX(${$}px) scale(1)`,we=1,Fe=30):R===-1?(J=`translateX(calc(clamp(-440px, -46vw, -150px) + ${$*.75}px)) scale(0.68)`,we=.65,Fe=15):R===1?(J=`translateX(calc(clamp(150px, 46vw, 440px) + ${$*.75}px)) scale(0.68)`,we=.65,Fe=15):R===-2?(J=`translateX(calc(clamp(-720px, -80vw, -340px) + ${$*.4}px)) scale(0.45)`,we=0,Fe=5):R===2&&(J=`translateX(calc(clamp(340px, 80vw, 720px) + ${$*.4}px)) scale(0.45)`,we=0,Fe=5),s.jsx("div",{onClick:()=>{D.current||(X?c():t(O))},className:`absolute cursor-pointer ease-[cubic-bezier(0.2,0.8,0.2,1)] ${L?"transition-none":"transition-all duration-700"} ${Math.abs(R)>1?"pointer-events-none":""}`,style:{transform:J,opacity:we,zIndex:Fe,width:"clamp(200px, min(58vw, 41vh), 400px)",height:"clamp(200px, min(58vw, 41vh), 400px)"},children:y(S,X)},S.id)}),s.jsx("button",{onClick:G,title:`Traccia successiva: ${f.title}`,"aria-label":"Traccia successiva",className:"absolute right-1 sm:right-3 md:right-6 z-40 p-2 sm:p-3 text-white/40 hover:text-white transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]",children:s.jsx(_l,{strokeWidth:1.4,className:"w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 transition-transform duration-300 group-hover:translate-x-1"})})]})}),vm=({tracks:e,currentIndex:t,isPlaying:n,onSelectTrack:r,onClose:o,album:i,isLightMode:a})=>{var f;const c=Math.ceil(e.length/2),l=e.slice(0,c),u=e.slice(c),g=(m,x)=>{m.stopPropagation(),r(x),o()};return s.jsxs("div",{onClick:m=>m.stopPropagation(),className:"relative w-[min(94vw,520px)] aspect-square rounded-[4px] p-3.5 sm:p-6 flex flex-col justify-between select-none shadow-[0_40px_100px_rgba(0,0,0,0.9),0_0_50px_rgba(0,0,0,0.5)] border border-white/20 overflow-hidden text-white",style:{backgroundColor:"#0c0d12",backgroundImage:"radial-gradient(circle at 50% 50%, rgba(255,255,255,0.04) 0%, transparent 80%)"},children:[s.jsx("div",{className:"absolute inset-4 sm:inset-6 rounded-full border border-white/[0.06] pointer-events-none"}),s.jsx("div",{className:"absolute inset-8 sm:inset-10 rounded-full border border-black/30 pointer-events-none"}),s.jsx("div",{className:"absolute inset-0 bg-radial from-transparent via-transparent to-black/40 pointer-events-none"}),s.jsx("div",{className:"absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-white/[0.08] pointer-events-none"}),s.jsx("div",{className:"absolute top-0 left-0 bottom-0 w-5 bg-gradient-to-r from-black/70 via-black/30 to-transparent border-r border-white/10 pointer-events-none flex items-center justify-center overflow-hidden",children:s.jsxs("span",{className:"text-[6px] sm:text-[7px] font-mono tracking-[0.25em] uppercase -rotate-90 text-white/40 whitespace-nowrap",children:[i.artist," • ",i.title," • STEREO LP"]})}),s.jsxs("div",{className:"relative z-10 pl-2 sm:pl-3 flex items-start justify-between border-b border-white/10 pb-2 sm:pb-2.5 shrink-0",children:[s.jsxs("div",{children:[s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("span",{className:"text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.28em] text-white/90 font-bold",children:"LATO A / LATO B • 33⅓ GIRI"}),s.jsx("span",{className:"text-[8px] sm:text-[9px] font-mono opacity-40",children:"•"}),s.jsx("span",{className:"text-[8px] sm:text-[9px] font-mono opacity-60 uppercase",children:i.year})]}),s.jsxs("h2",{className:"text-sm sm:text-base md:text-lg font-black font-sans tracking-tight uppercase mt-0.5 text-white truncate max-w-[260px] sm:max-w-[360px]",children:[i.artist," — ",i.title]})]}),s.jsxs("button",{onClick:o,type:"button",title:"Gira copertina sul fronte (ESC)",className:"group flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-mono text-[9px] sm:text-[10px] font-bold tracking-wider uppercase transition-all duration-200 hover:scale-105 active:scale-95 shadow-md shrink-0 cursor-pointer",children:[s.jsx(cm,{className:"w-3 h-3 group-hover:-rotate-90 transition-transform duration-300 text-white"}),s.jsx("span",{className:"hidden xs:inline",children:"Fronte"}),s.jsx(io,{className:"w-3 h-3 xs:hidden"})]})]}),s.jsxs("div",{className:"relative z-10 pl-2 sm:pl-3 my-auto grid grid-cols-2 gap-2 sm:gap-4 py-1.5 overflow-hidden",children:[s.jsxs("div",{className:"space-y-1",children:[s.jsxs("div",{className:"flex items-center gap-1.5 pb-1 border-b border-white/10",children:[s.jsx("span",{className:"w-2 h-2 rounded-full bg-white/80 shrink-0"}),s.jsx("span",{className:"font-mono text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-white/90",children:"LATO A"})]}),s.jsx("div",{className:"space-y-0.5",children:l.map((m,x)=>{const w=x,k=w===t;return s.jsxs("button",{onClick:U=>g(U,w),type:"button",className:`w-full text-left p-1 sm:p-1.5 rounded-md transition-all duration-150 flex items-center justify-between group focus:outline-none cursor-pointer ${k?"bg-white/20 text-white border border-white/40 shadow-sm font-semibold":"hover:bg-white/10 text-white/80 hover:text-white"}`,children:[s.jsxs("div",{className:"flex items-center gap-1.5 min-w-0 pr-1 truncate",children:[s.jsxs("span",{className:`font-mono text-[8px] sm:text-[9px] font-bold shrink-0 ${k?"text-white":"opacity-40"}`,children:["A",x+1]}),s.jsx("span",{className:"font-sans text-[9px] sm:text-[11px] font-bold truncate leading-tight",children:m.title})]}),s.jsx("div",{className:"flex items-center gap-1 shrink-0",children:k&&n?s.jsx(ga,{className:"w-3 h-3 text-white animate-pulse"}):s.jsx("span",{className:"font-mono text-[7px] sm:text-[8px] opacity-40 group-hover:opacity-80",children:m.duration})})]},m.id)})})]}),s.jsxs("div",{className:"space-y-1",children:[s.jsxs("div",{className:"flex items-center gap-1.5 pb-1 border-b border-white/10",children:[s.jsx("span",{className:"w-2 h-2 rounded-full bg-white/80 shrink-0"}),s.jsx("span",{className:"font-mono text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-white/90",children:"LATO B"})]}),s.jsx("div",{className:"space-y-0.5",children:u.map((m,x)=>{const w=x+c,k=w===t;return s.jsxs("button",{onClick:U=>g(U,w),type:"button",className:`w-full text-left p-1 sm:p-1.5 rounded-md transition-all duration-150 flex items-center justify-between group focus:outline-none cursor-pointer ${k?"bg-white/20 text-white border border-white/40 shadow-sm font-semibold":"hover:bg-white/10 text-white/80 hover:text-white"}`,children:[s.jsxs("div",{className:"flex items-center gap-1.5 min-w-0 pr-1 truncate",children:[s.jsxs("span",{className:`font-mono text-[8px] sm:text-[9px] font-bold shrink-0 ${k?"text-white":"opacity-40"}`,children:["B",x+1]}),s.jsx("span",{className:"font-sans text-[9px] sm:text-[11px] font-bold truncate leading-tight",children:m.title})]}),s.jsx("div",{className:"flex items-center gap-1 shrink-0",children:k&&n?s.jsx(ga,{className:"w-3 h-3 text-white animate-pulse"}):s.jsx("span",{className:"font-mono text-[7px] sm:text-[8px] opacity-40 group-hover:opacity-80",children:m.duration})})]},m.id)})})]})]}),s.jsxs("div",{className:"relative z-10 pl-2 sm:pl-3 pt-1.5 border-t border-white/10 flex items-end justify-between text-[7px] sm:text-[8px] font-mono text-white/50 shrink-0",children:[s.jsxs("div",{className:"space-y-0.5 leading-tight max-w-[240px] sm:max-w-[340px]",children:[s.jsxs("div",{children:["PRODUZIONE: ",((f=i.credits)==null?void 0:f.production)||"Alessandro Rocchi"]}),s.jsxs("div",{children:["TESTI & MUSICA: ",i.artist," • WEAGENCY RECORDS"]}),s.jsx("div",{className:"opacity-40 uppercase",children:"GIRATO A 33 GIRI / MINUTO • STEREO HI-FI"})]}),s.jsxs("div",{className:"flex flex-col items-center shrink-0",children:[s.jsxs("div",{className:"h-4 sm:h-5 w-14 sm:w-18 bg-white/90 p-0.5 rounded-[1px] flex items-center justify-between",children:[s.jsx("div",{className:"w-0.5 h-full bg-black"}),s.jsx("div",{className:"w-1 h-full bg-black"}),s.jsx("div",{className:"w-0.5 h-full bg-black"}),s.jsx("div",{className:"w-1.5 h-full bg-black"}),s.jsx("div",{className:"w-0.5 h-full bg-black"}),s.jsx("div",{className:"w-0.5 h-full bg-black"}),s.jsx("div",{className:"w-1 h-full bg-black"}),s.jsx("div",{className:"w-0.5 h-full bg-black"}),s.jsx("div",{className:"w-1 h-full bg-black"}),s.jsx("div",{className:"w-0.5 h-full bg-black"})]}),s.jsx("span",{className:"text-[6px] tracking-widest text-white/60 mt-0.5 font-mono",children:"8 032541 992014"})]})]})]})};function od(e){const t=e.replace("#","").trim(),n=t.length===3?t.split("").map(a=>a+a).join(""):t.padEnd(6,"0").slice(0,6),r=parseInt(n.slice(0,2),16)/255,o=parseInt(n.slice(2,4),16)/255,i=parseInt(n.slice(4,6),16)/255;return .2126*r+.7152*o+.0722*i}const Ll=["#f2d312","#d8ccb0","#2c8c84","#e7c2c3","#ee4f4d","#24262b","#d65f2a","#2c388e","#d61f5b","#b6995c","#c5141d","#3d6b8e","#8a9a5b","#e08a2e","#6a3d9a","#7fb7be","#e9e2d0","#c1440e","#f0a6ca","#2a9d8f","#9c6644","#577590","#f3722c","#a7c957","#e63946","#ffb703"];function ym(e,t){const n=t%3===1?e.colorLight:e.colorDark;return n&&n.startsWith("#")&&od(n)>=.07?n:Ll[t%Ll.length]}const xm=rr.memo(({albums:e,currentAlbumId:t,activeTrackId:n,isPlaying:r,isLightMode:o,onSelectAlbumAndTrack:i})=>{const[a,c]=b.useState(null),l=b.useMemo(()=>{const g=[];let f=0;return e.forEach((m,x)=>{m.tracks.forEach((w,k)=>{const U=ym(w,f),p=od(U),d=(f*37+13)%11/10,h=(f*53+7)%17/8-1,v=Math.round(70+d*10),_=Number((h*.82).toFixed(2));g.push({album:m,albumIndex:x,track:w,trackIndex:k,globalIndex:f,spineColor:U,isDarkSpine:p<.52,heightPx:v,tiltDeg:_}),f++})}),g},[e]),u=a!==null?l[a]:null;return s.jsxs("div",{className:"relative w-full max-w-3xl mx-auto flex flex-col items-center select-none z-30 mb-1.5 sm:mb-2",children:[u&&s.jsxs("div",{className:"pointer-events-none mb-2 px-3 py-1.5 rounded-xl bg-[#17181c]/95 text-white border border-white/15 shadow-[0_14px_30px_rgba(0,0,0,0.65)] backdrop-blur-md flex items-center gap-2.5 animate-in fade-in zoom-in-95 duration-150 z-50",children:[s.jsx("img",{src:u.track.artworkUrl||u.album.coverUrl,alt:u.track.title,className:"w-7 h-7 rounded-[3px] object-cover border border-white/20 shrink-0"}),s.jsxs("div",{className:"flex flex-col leading-tight text-left",children:[s.jsx("span",{className:"text-[11px] font-sans font-semibold text-white tracking-tight",children:u.track.title}),s.jsxs("span",{className:"text-[9px] font-mono text-white/60 uppercase tracking-wider",children:[u.album.title," • TRK ",String(u.track.number).padStart(2,"0")," • ",u.track.duration]})]})]}),!u&&s.jsxs("div",{className:`text-[8px] sm:text-[9px] font-mono uppercase tracking-[0.22em] mb-1 transition-opacity duration-300 ${o?"text-[#17181c]/55":"text-white/45"}`,children:["Estrai un disco dallo scaffale (",l.length," vinili)"]}),s.jsxs("div",{className:"relative w-full flex flex-col items-center",children:[s.jsx("div",{className:"max-w-full overflow-x-auto no-scrollbar px-3 pt-7 pb-0.5 flex items-end justify-center gap-[1.5px] sm:gap-[2px]",children:l.map((g,f)=>{const m=g.track.id===n&&g.album.id===t,x=a===f,w=f>0&&l[f-1].album.id!==g.album.id,k=g.isDarkSpine?"#f6f3ec":"#17181c",U=m?-22:x?-11:0;return s.jsxs(rr.Fragment,{children:[w&&s.jsx("div",{className:`w-[3px] sm:w-[4px] h-10 sm:h-12 mx-0.5 sm:mx-1 rounded-t-sm self-end shrink-0 ${o?"bg-black/20":"bg-white/20"}`,title:`Album: ${g.album.title}`}),s.jsxs("button",{type:"button","aria-label":`${g.track.title} di ${g.album.artist} (${g.album.title})`,onMouseEnter:()=>c(f),onMouseLeave:()=>c(p=>p===f?null:p),onFocus:()=>c(f),onBlur:()=>c(p=>p===f?null:p),onClick:()=>i(g.album,g.trackIndex),style:{height:`${g.heightPx}px`,backgroundColor:g.spineColor,color:k,transformOrigin:"bottom center",transform:`translateY(${U}px) rotate(${m?0:g.tiltDeg}deg)`,filter:m?"brightness(1.06)":void 0,boxShadow:m?"inset 1.5px 0 0 rgba(255,255,255,0.45), inset -2px 0 3px rgba(0,0,0,0.45), 0 -6px 18px rgba(251,191,36,0.35)":"inset 1.5px 0 0 rgba(255,255,255,0.28), inset -1.8px 0 2.5px rgba(0,0,0,0.42)"},className:`group relative w-[15px] sm:w-[18px] md:w-[19px] rounded-t-[2.5px] shrink-0 flex flex-col items-center justify-between py-1.5 overflow-hidden cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] focus:outline-none ${m?"ring-1 ring-amber-400 z-20":"hover:z-10"}`,children:[s.jsx("div",{className:"w-full flex items-center justify-center shrink-0",children:m?s.jsx("span",{className:`w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,1)] ${r?"animate-ping":""}`}):s.jsx("span",{className:"text-[4.5px] font-mono opacity-60 leading-none",style:{color:k},children:String(g.track.number).padStart(2,"0")})}),s.jsx("div",{className:"flex-1 w-full flex items-center justify-center overflow-hidden my-0.5",style:{writingMode:"vertical-rl",transform:"rotate(180deg)"},children:s.jsx("span",{className:"text-[6.2px] sm:text-[6.8px] font-sans font-extrabold uppercase tracking-tight whitespace-nowrap truncate max-h-full leading-none",style:{color:k},children:g.track.title})}),s.jsx("div",{className:"w-2.5 h-2.5 rounded-full border flex items-center justify-center shrink-0 opacity-80",style:{borderColor:k},children:s.jsx("div",{className:"w-0.5 h-0.5 rounded-full",style:{backgroundColor:k}})})]})]},`${g.album.id}-${g.track.id}`)})}),s.jsx("div",{className:`w-full max-w-[560px] h-[5px] rounded-full transition-colors ${o?"bg-gradient-to-r from-transparent via-black/25 to-transparent shadow-[0_3px_10px_rgba(0,0,0,0.25)]":"bg-gradient-to-r from-transparent via-white/25 to-transparent shadow-[0_4px_14px_rgba(0,0,0,0.85)]"}`})]})]})}),km=b.lazy(()=>nn(()=>import("./EditorialSwissView-Cu84j-Tt.js"),__vite__mapDeps([0,1])).then(e=>({default:e.EditorialSwissView}))),id=e=>{const t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${n<10?"0":""}${n}`},wm=rr.memo(({duration:e,trackDurationLabel:t,isLightMode:n,onSeek:r})=>{const o=tm(),i=e>0?o/e*100:0,a=c=>{const l=c.currentTarget.getBoundingClientRect(),u=Math.max(0,Math.min(1,(c.clientX-l.left)/l.width));r(u*e)};return s.jsxs("div",{className:"flex-1 flex items-center space-x-1.5 sm:space-x-3 min-w-0",children:[s.jsx("span",{className:"text-[10px] sm:text-[11px] font-mono opacity-70 w-7 sm:w-9 text-right tabular-nums shrink-0",children:id(o)}),s.jsx("div",{onClick:a,className:"flex-1 h-6 flex items-center cursor-pointer group relative",title:"Scorri brano",children:s.jsx("div",{className:`w-full h-1.5 group-hover:h-2 rounded-full transition-all duration-150 relative overflow-hidden ${n?"bg-black/15":"bg-white/20"}`,children:s.jsx("div",{className:`h-full rounded-full transition-all duration-100 ${n?"bg-gray-950":"bg-white"}`,style:{width:`${i}%`}})})}),s.jsx("span",{className:"text-[10px] sm:text-[11px] font-mono opacity-70 w-7 sm:w-9 text-left tabular-nums shrink-0",children:t})]})}),Sm=({onOpenShare:e,onOpenEPK:t,onOpenBackoffice:n,albums:r,initialAlbumId:o})=>{const i=r&&r.length>0?r:Tn,[a,c]=b.useState(o&&i.some(T=>T.id===o)?o:i[0].id),l=i.find(T=>T.id===a)||i[0],{currentTrack:u,isPlaying:g,playTrack:f,togglePlay:m,duration:x,seek:w,isMuted:k,toggleMute:U}=ed(),{isDark:p,toggleTheme:d}=Rf(),[h,v]=b.useState(()=>{if(u){const T=l.tracks.findIndex(B=>B.id===u.id);if(T!==-1)return T}return 0}),[_,P]=b.useState(()=>{if(typeof window<"u"){const T=localStorage.getItem("canzoni_display_mode");if(T==="carousel"||T==="sleeve"||T==="editorial")return T}return"carousel"}),z=b.useCallback(T=>{P(T),Xf(T);try{localStorage.setItem("canzoni_display_mode",T)}catch{}},[]),[L,q]=b.useState(!0),[D,K]=b.useState(!1),[G,Q]=b.useState(!1),[de,E]=b.useState(()=>{try{return localStorage.getItem("canzoni_spine_shelf")!=="false"}catch{return!0}}),[A,F]=b.useState(()=>{const T=typeof window<"u"&&window.__INITIAL_SEO_ROUTE__||null;return!!(T!=null&&T.openLyrics)}),[C,I]=b.useState(!1),j=b.useRef(null),y=l.tracks[h]||l.tracks[0],S=y.canvasVideoSrc||l.canvasVideoSrc,O=b.useCallback(()=>{E(T=>{const B=!T;try{localStorage.setItem("canzoni_spine_shelf",String(B))}catch{}return B})},[]),R=b.useCallback(T=>{v(T),f(l.tracks[T])},[l.tracks,f]),X=b.useCallback((T,B)=>{c(T.id),v(B),f(T.tracks[B]||T.tracks[0])},[f]),$=b.useCallback(()=>{const T=(h-1+l.tracks.length)%l.tracks.length;R(T)},[h,l.tracks.length,R]),J=b.useCallback(()=>{const T=(h+1)%l.tracks.length;R(T)},[h,l.tracks.length,R]),we=b.useCallback(T=>{c(T.id),v(0),f(T.tracks[0])},[f]);b.useEffect(()=>{A&&(y!=null&&y.lyrics)&&Hf(y,l.title)},[A,y,l.title]);const Fe=b.useCallback(()=>{y.lyrics&&(navigator.clipboard.writeText(y.lyrics),Gf(y,l.title),I(!0),setTimeout(()=>I(!1),2e3))},[y,l.title]);b.useEffect(()=>{if(!u)return;const T=i.find(B=>B.tracks.some(me=>me.id===u.id));if(T){T.id!==a&&c(T.id);const B=T.tracks.findIndex(me=>me.id===u.id);B!==-1&&B!==h&&v(B)}},[u,a,h,i]),b.useEffect(()=>{const T=B=>{if(B.key==="Escape"){if(A){F(!1);return}if(D){K(!1);return}if(G){Q(!1);return}}B.key==="ArrowLeft"&&$(),B.key==="ArrowRight"&&J(),B.key===" "&&B.target===document.body&&(B.preventDefault(),m())};return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[$,J,m,A,D,G]),b.useEffect(()=>{j.current&&(j.current.muted=!0,j.current.play().catch(T=>{console.warn("Canvas video play prevented:",T)}))},[S,L]);const V=!p;return _==="editorial"?s.jsxs(b.Suspense,{fallback:s.jsx("div",{className:"w-screen h-screen bg-[#030407]"}),children:[s.jsx(km,{albums:i,currentAlbum:l,activeTrack:y,currentIndex:h,isPlaying:g,duration:x,isMuted:k,onSelectTrack:R,onSelectAlbum:we,onTogglePlay:m,onToggleMute:U,onSeek:w,onPrev:$,onNext:J,onOpenLyrics:()=>F(!0),onOpenEPK:t,onOpenShare:e,onOpenBackoffice:n,onSwitchDisplayMode:z,displayMode:_,formatTime:id}),A&&y.lyrics&&s.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200",onClick:()=>F(!1),children:s.jsxs("div",{onClick:T=>T.stopPropagation(),className:"relative w-full max-w-lg max-h-[85vh] flex flex-col rounded-3xl p-6 sm:p-8 shadow-2xl border backdrop-blur-2xl animate-in zoom-in-95 duration-200 bg-white/95 text-gray-900 border-black/10",children:[s.jsxs("div",{className:"flex items-center justify-between pb-4 border-b border-black/10 mb-4",children:[s.jsxs("div",{children:[s.jsxs("span",{className:"text-[10px] font-mono uppercase tracking-widest text-[#d94436] font-bold block",children:["Libretto del Disco • Traccia ",String(y.number).padStart(2,"0")]}),s.jsx("h3",{className:"text-xl font-bold font-mono mt-0.5 text-black",children:y.title})]}),s.jsxs("div",{className:"flex items-center gap-2",children:[s.jsx("button",{onClick:Fe,className:`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-[11px] font-bold transition-all shadow-sm ${C?"bg-emerald-500 text-black":"bg-black/5 hover:bg-black/10 text-gray-800"}`,title:"Copia testo negli appunti",children:C?s.jsxs(s.Fragment,{children:[s.jsx(Nl,{className:"w-3.5 h-3.5"}),s.jsx("span",{children:"COPIATO!"})]}):s.jsxs(s.Fragment,{children:[s.jsx(jl,{className:"w-3.5 h-3.5"}),s.jsx("span",{className:"hidden sm:inline",children:"COPIA TESTO"})]})}),s.jsxs("button",{onClick:()=>{F(!1),e()},className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-[11px] font-bold transition-all shadow-sm bg-black/5 hover:bg-black/10 text-gray-800",title:"Condividi questo brano o testo",children:[s.jsx(Fn,{className:"w-3.5 h-3.5"}),s.jsx("span",{className:"hidden sm:inline",children:"CONDIVIDI"})]}),s.jsx("button",{onClick:()=>F(!1),className:"p-2 rounded-xl hover:bg-black/5 opacity-70 hover:opacity-100 transition-opacity",title:"Chiudi (ESC)",children:s.jsx(io,{className:"w-5 h-5"})})]})]}),s.jsx("div",{className:"flex-1 overflow-y-auto pr-3 space-y-6 font-sans text-sm sm:text-base leading-relaxed text-black/85 select-text",children:y.lyrics.split(/\n\s*\n/).map((T,B)=>s.jsx("p",{className:"space-y-1.5 font-normal leading-relaxed",children:T.split(`
`).map((me,Ee)=>s.jsx("span",{className:"block",children:me},Ee))},B))}),s.jsxs("div",{className:"pt-3 mt-3 border-t border-black/10 flex items-center justify-between text-[10px] font-mono opacity-60",children:[s.jsxs("span",{children:[y.lyrics.split(`
`).filter(Boolean).length," VERSI"]}),s.jsxs("span",{children:["TESTO & MUSICA: ",l.artist]})]})]})})]}):s.jsxs("div",{className:"relative w-full h-[100dvh] max-h-[100dvh] overflow-hidden flex flex-col justify-between px-3 sm:px-12 md:px-16 pt-2 pb-1 sm:py-5 select-none",style:{color:V?"#111827":"#ffffff"},children:[s.jsx("div",{className:"absolute inset-0 transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] -z-30",style:{background:V?`radial-gradient(ellipse at 50% 45%, ${y.colorLight} 0%, #e2e8f0 70%, #cbd5e1 100%)`:`radial-gradient(ellipse at 50% 45%, ${y.colorDark}cc 0%, #11131c 60%, #08090d 100%)`}}),s.jsx("div",{className:"absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75vw] max-w-[1000px] h-[70vh] max-h-[700px] rounded-full blur-[120px] pointer-events-none -z-20 transition-all duration-1000 opacity-60",style:{backgroundColor:V?y.colorLight:y.colorDark}}),L&&S&&s.jsxs("div",{className:"absolute inset-0 pointer-events-none -z-10 overflow-hidden",children:[s.jsx("video",{ref:j,src:S,autoPlay:!0,loop:!0,muted:!0,playsInline:!0,onError:T=>{var me;const B=T.currentTarget;if(B.src&&B.src.includes("video-fette")&&!B.src.includes("raw.githubusercontent.com")){const Ee=(me=B.src.split("/").pop())==null?void 0:me.split("?")[0];Ee&&(B.src=`https://raw.githubusercontent.com/alta-mente/canzoni/main/public/video-fette/${Ee}`,B.load(),B.play().catch(()=>{}))}},className:`w-full h-full object-cover transition-opacity duration-1000 ${V?"opacity-30 mix-blend-multiply":"opacity-65 mix-blend-normal"}`},S),s.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/45"}),s.jsx("div",{className:"absolute inset-0 bg-radial from-transparent via-transparent to-black/40"})]}),s.jsxs("header",{className:"relative z-50 w-full border-b border-white/10 sm:border-white/15 pb-2 md:pb-0",children:[s.jsxs("div",{className:"w-full flex items-center md:items-end justify-between gap-2 sm:gap-3",children:[s.jsxs("div",{className:"flex items-center md:items-end gap-2.5 sm:gap-4 flex-1 min-w-0",children:[s.jsxs("div",{className:"flex flex-col pr-1 pb-0.5 md:pb-2.5 select-none shrink-0",children:[s.jsx("span",{className:"text-[8px] sm:text-[9px] font-mono tracking-[0.22em] uppercase text-amber-400 font-bold leading-none",children:"CANZONI"}),s.jsx("span",{className:"text-xs sm:text-sm font-mono font-black tracking-wider uppercase opacity-95 leading-tight mt-0.5 whitespace-nowrap",children:"ALESSANDRO ROCCHI"})]}),i.length>1&&s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"hidden md:block h-6 w-px bg-white/15 mb-2 sm:mb-2.5 shrink-0"}),s.jsx("nav",{"aria-label":"Selezione Album",className:"hidden md:flex items-end gap-1.5 mb-[-1px] min-w-0 overflow-x-auto no-scrollbar",children:i.map((T,B)=>{const me=T.id===l.id,Ee=T.spotifyAlbumUrl;return s.jsxs("div",{role:"button",tabIndex:0,onClick:()=>{me||we(T)},onKeyDown:On=>{(On.key==="Enter"||On.key===" ")&&!me&&(On.preventDefault(),we(T))},className:`group relative flex items-center gap-2 sm:gap-2.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-t-lg sm:rounded-t-xl transition-all duration-200 text-left border-t border-x cursor-pointer select-none ${me?V?"bg-white/85 backdrop-blur-xl text-gray-950 border-black/15 border-b-transparent shadow-sm z-10":"bg-white/15 backdrop-blur-xl text-white border-white/25 border-b-transparent shadow-md z-10":V?"bg-black/[0.02] hover:bg-black/[0.06] text-gray-600 hover:text-gray-900 border-black/10 border-b-black/10":"bg-white/[0.03] hover:bg-white/[0.08] text-white/50 hover:text-white/80 border-white/10 border-b-white/15"}`,title:`Ascolta ${T.title}`,children:[s.jsx("span",{className:`font-mono text-[10px] sm:text-xs font-black shrink-0 ${me?"text-amber-400":"opacity-40 group-hover:opacity-75"}`,children:B+1}),s.jsx("div",{className:"relative w-4 h-4 sm:w-5 sm:h-5 rounded-[2px] overflow-hidden shrink-0 opacity-85 group-hover:opacity-100 transition-opacity border border-white/20 shadow-sm",children:s.jsx("img",{src:T.coverUrl,alt:T.title,className:"w-full h-full object-cover"})}),s.jsxs("div",{className:"flex flex-col min-w-0 leading-tight",children:[s.jsxs("div",{className:"flex items-center gap-1.5",children:[s.jsx("span",{className:"text-[10px] sm:text-xs font-mono font-bold tracking-tight uppercase whitespace-nowrap",children:T.title}),me&&s.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)] animate-pulse shrink-0"})]}),s.jsxs("div",{className:"flex items-center gap-1.5 text-[9px] sm:text-[10px] font-mono tracking-wider mt-0.5",children:[s.jsx("span",{className:"opacity-50",children:T.year}),s.jsx("span",{className:"opacity-40",children:"•"}),s.jsxs("span",{className:"opacity-50",children:[T.tracks.length," tracce"]}),Ee&&s.jsxs(s.Fragment,{children:[s.jsx("span",{className:"opacity-40",children:"•"}),s.jsxs("a",{href:Ee,target:"_blank",rel:"noopener noreferrer",onClick:On=>{On.stopPropagation(),Kf("spotify",T.title)},className:"inline-flex items-center gap-1 text-[#1DB954] hover:text-[#1ed760] font-semibold transition-colors cursor-pointer group/spot shrink-0",title:`Apri ${T.title} su Spotify`,children:[s.jsx("svg",{className:"w-2.5 h-2.5 fill-[#1DB954] group-hover/spot:fill-[#1ed760] shrink-0",viewBox:"0 0 24 24",children:s.jsx("path",{d:"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"})}),s.jsx("span",{className:"underline underline-offset-2 decoration-[#1DB954]/40 group-hover/spot:decoration-[#1ed760]",children:"Spotify"}),s.jsx(am,{className:"w-2 h-2 opacity-70 group-hover/spot:opacity-100"})]})]})]})]})]},T.id)})})]})]}),s.jsxs("div",{className:"relative flex items-center gap-1.5 sm:gap-2.5 shrink-0 pb-0.5 md:pb-2",children:[s.jsxs("div",{className:`hidden sm:flex items-center p-0.5 rounded-full border backdrop-blur-xl text-[9px] font-mono uppercase tracking-wider ${V?"bg-black/5 border-black/15 text-gray-800":"bg-white/5 border-white/15 text-white/80"}`,children:[s.jsx("button",{type:"button",onClick:()=>z("carousel"),className:`px-2.5 py-1 rounded-full font-bold transition-all ${_==="carousel"?V?"bg-[#17181c] text-white shadow-sm":"bg-white text-[#17181c] shadow-sm":"opacity-65 hover:opacity-100"}`,title:"Vista Carosello 3D con puntina",children:"Dischi"}),s.jsx("button",{type:"button",onClick:()=>z("sleeve"),className:`px-2.5 py-1 rounded-full font-bold transition-all ${_==="sleeve"?V?"bg-[#17181c] text-white shadow-sm":"bg-white text-[#17181c] shadow-sm":"opacity-65 hover:opacity-100"}`,title:"Estrai il vinile dalla custodia con puntina",children:"Custodia"})]}),l.spotifyAlbumUrl&&s.jsxs("a",{href:l.spotifyAlbumUrl,target:"_blank",rel:"noopener noreferrer",className:"md:hidden h-7 sm:h-8 px-2.5 rounded-full flex items-center gap-1 text-[10px] font-mono font-bold bg-[#1DB954]/15 hover:bg-[#1DB954]/25 text-[#1ed760] border border-[#1DB954]/30 transition-all shadow-sm",title:"Apri su Spotify",children:[s.jsx("svg",{className:"w-3 h-3 fill-current",viewBox:"0 0 24 24",children:s.jsx("path",{d:"M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"})}),s.jsx("span",{className:"hidden xs:inline",children:"SPOTIFY"})]}),s.jsxs("button",{onClick:t,className:`h-7 sm:h-9 px-2.5 sm:px-3.5 rounded-full transition-all duration-200 flex items-center gap-1.5 text-xs font-mono font-bold tracking-wider backdrop-blur-xl border ${V?"bg-amber-500/10 hover:bg-amber-500/20 text-amber-950 border-amber-600/30 shadow-sm":"bg-amber-400/10 hover:bg-amber-400/20 text-amber-300 border-amber-400/30 hover:border-amber-400/60 shadow-[0_0_15px_rgba(245,158,11,0.15)]"}`,title:"Cartella Stampa / Electronic Press Kit (EPK)",children:[s.jsx(zl,{className:"w-3.5 h-3.5 text-amber-400"}),s.jsx("span",{className:"text-[10px] sm:text-xs",children:"EPK"})]}),s.jsx("button",{onClick:()=>Q(T=>!T),"aria-expanded":G,"aria-label":"Opzioni visualizzazione e strumenti",className:`w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-200 backdrop-blur-xl border ${G?V?"bg-black text-white border-black shadow-md":"bg-white text-black border-white shadow-[0_0_15px_rgba(255,255,255,0.4)]":V?"bg-black/5 hover:bg-black/10 border-black/10 text-gray-800":"bg-white/5 hover:bg-white/15 border-white/10 text-white/80"}`,title:"Personalizza interfaccia e strumenti",children:s.jsx(um,{className:`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform duration-300 ${G?"rotate-90":""}`})}),G&&s.jsxs(s.Fragment,{children:[s.jsx("div",{className:"fixed inset-0 z-40 bg-black/25 backdrop-blur-[2px]",onClick:()=>Q(!1)}),s.jsxs("div",{className:`absolute right-0 top-[calc(100%+10px)] w-64 rounded-2xl p-3 shadow-2xl backdrop-blur-2xl border transition-all z-50 animate-in fade-in slide-in-from-top-2 duration-200 ${V?"bg-white/95 border-black/10 text-gray-900 shadow-black/20":"bg-[#0f1017]/95 border-white/15 text-white shadow-black/80"}`,children:[s.jsxs("div",{className:"flex items-center justify-between px-2 pb-2 mb-2 border-b border-white/10",children:[s.jsx("span",{className:"text-[10px] font-mono uppercase tracking-widest opacity-60 font-semibold",children:"Personalizzazione"}),s.jsx("button",{onClick:()=>Q(!1),className:"p-1 rounded-lg hover:bg-white/10 opacity-50 hover:opacity-100 transition-opacity",title:"Chiudi",children:s.jsx(io,{className:"w-3.5 h-3.5"})})]}),s.jsxs("div",{className:"space-y-1 text-xs",children:[s.jsxs("div",{className:"p-2 rounded-xl bg-black/20 space-y-1.5",children:[s.jsx("div",{className:"flex items-center justify-between text-[10px] font-mono uppercase tracking-wider opacity-60 font-semibold px-1",children:s.jsx("span",{children:"Stile Interfaccia"})}),s.jsxs("div",{className:"grid grid-cols-2 gap-1",children:[s.jsx("button",{onClick:()=>{z("sleeve"),Q(!1)},className:`py-1.5 px-2 rounded-lg text-[10px] font-mono font-bold transition-all text-center ${_==="sleeve"?"bg-white text-black shadow-md":"text-white/70 hover:text-white hover:bg-white/10"}`,children:"Custodia"}),s.jsx("button",{onClick:()=>{z("carousel"),Q(!1)},className:`py-1.5 px-2 rounded-lg text-[10px] font-mono font-bold transition-all text-center ${_==="carousel"?"bg-white text-black shadow-md":"text-white/70 hover:text-white hover:bg-white/10"}`,children:"Carosello 3D"})]})]}),s.jsxs("button",{onClick:O,className:`w-full px-2.5 py-2 rounded-xl flex items-center justify-between transition-all ${V?"hover:bg-black/5 text-gray-800":"hover:bg-white/10 text-white"}`,children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx(Tl,{className:"w-4 h-4 text-emerald-400"}),s.jsx("span",{children:"Scaffale Coste Vinili"})]}),s.jsx("span",{className:`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md font-bold ${de?"bg-emerald-500/20 text-emerald-300 border border-emerald-500/30":"bg-white/10 opacity-50"}`,children:de?"ON":"OFF"})]}),S&&s.jsxs("button",{onClick:()=>q(T=>!T),className:`w-full px-2.5 py-2 rounded-xl flex items-center justify-between transition-all ${V?"hover:bg-black/5 text-gray-800":"hover:bg-white/10 text-white"}`,children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx(im,{className:"w-4 h-4 text-rose-400"}),s.jsx("span",{children:"Sfondo Video Canvas"})]}),s.jsx("span",{className:`text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md font-bold ${L?"bg-rose-500/20 text-rose-300 border border-rose-500/30":"bg-white/10 opacity-50"}`,children:L?"ON":"OFF"})]}),s.jsxs("button",{onClick:d,className:`w-full px-2.5 py-2 rounded-xl flex items-center justify-between transition-all ${V?"hover:bg-black/5 text-gray-800":"hover:bg-white/10 text-white"}`,children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[p?s.jsx(mm,{className:"w-4 h-4 text-amber-300"}):s.jsx(lm,{className:"w-4 h-4 text-indigo-400"}),s.jsx("span",{children:"Tema Visivo"})]}),s.jsx("span",{className:"text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-white/10 opacity-80",children:p?"Scuro":"Chiaro"})]}),y.lyrics&&s.jsxs("button",{onClick:()=>{Q(!1),F(!0)},className:`w-full px-2.5 py-2 rounded-xl flex items-center justify-between transition-all ${V?"hover:bg-black/5 text-gray-800":"hover:bg-white/10 text-white"}`,children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx(zl,{className:"w-4 h-4 text-purple-400"}),s.jsx("span",{children:"Testo del Brano"})]}),s.jsx("span",{className:"text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-purple-500/20 text-purple-300 font-bold",children:"Lyrics"})]}),s.jsx("div",{className:"my-1.5 border-t border-white/10"}),s.jsxs("button",{onClick:()=>{Q(!1),e()},className:`w-full px-2.5 py-2 rounded-xl flex items-center justify-between transition-all ${V?"hover:bg-black/5 text-gray-900":"hover:bg-white/10 text-white"}`,children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx(Fn,{className:"w-4 h-4 text-emerald-400"}),s.jsx("span",{className:"font-medium",children:"Condividi Album / Brano"})]}),s.jsx("span",{className:"text-[10px] font-mono opacity-50",children:"↗"})]}),n&&s.jsxs("button",{onClick:()=>{Q(!1),n()},className:`w-full px-2.5 py-2 rounded-xl flex items-center justify-between transition-all ${V?"hover:bg-black/5 text-gray-900":"hover:bg-white/10 text-white"}`,children:[s.jsxs("div",{className:"flex items-center gap-2.5",children:[s.jsx(fm,{className:"w-4 h-4 text-amber-400"}),s.jsx("span",{className:"font-medium",children:"Studio Backoffice"})]}),s.jsx("span",{className:"text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-400/20 text-amber-300 font-bold",children:"Gestione"})]})]})]})]})]})]}),i.length>1&&s.jsx("div",{className:"flex md:hidden items-center p-0.5 rounded-lg bg-black/40 dark:bg-black/60 border border-white/10 backdrop-blur-xl w-full mt-1.5",children:i.map(T=>{const B=T.id===l.id;return s.jsxs("button",{type:"button",onClick:()=>{B||we(T)},className:`flex-1 flex items-center justify-center gap-1.5 py-1 px-1.5 rounded-md text-[9px] font-mono font-bold uppercase tracking-wider transition-all duration-200 min-w-0 ${B?"bg-white text-black shadow-sm font-black":V?"text-gray-700 hover:text-black hover:bg-black/5":"text-white/60 hover:text-white hover:bg-white/5"}`,children:[s.jsx("div",{className:"w-3 h-3 rounded-[2px] overflow-hidden shrink-0 border border-black/20",children:s.jsx("img",{src:T.coverUrl,alt:"",className:"w-full h-full object-cover"})}),s.jsx("span",{className:"truncate",children:T.title})]},T.id)})})]}),s.jsxs("div",{className:"relative z-10 flex flex-col items-start gap-1 pt-1 sm:pt-3 max-w-3xl shrink-0 w-full",children:[s.jsxs("div",{className:"space-y-0.5 w-full",children:[s.jsxs("div",{className:"hidden sm:flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] font-mono",children:[s.jsxs("span",{className:"font-bold uppercase tracking-widest text-white/90",children:["TRK ",String(y.number).padStart(2,"0"),"/",l.tracks.length]}),s.jsx("span",{className:"opacity-40",children:"•"}),s.jsx("span",{className:"opacity-70",children:y.duration}),s.jsx("span",{className:"opacity-40",children:"•"}),s.jsx("span",{className:"uppercase tracking-wider opacity-60",children:l.title})]}),s.jsx("h1",{className:"font-sans font-black text-xl sm:text-3xl md:text-5xl lg:text-6xl uppercase tracking-tight leading-tight drop-shadow-md truncate max-w-full",children:y.title})]}),(y.storyQuote||y.lyrics)&&s.jsxs("div",{className:"flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-0.5 max-w-xl",children:[y.storyQuote&&s.jsx("p",{className:"text-[11px] sm:text-xs md:text-sm font-sans italic leading-snug opacity-80 drop-shadow-sm line-clamp-1 sm:line-clamp-2",children:y.storyQuote}),y.lyrics&&s.jsxs("button",{type:"button",onClick:()=>F(!0),className:`group inline-flex items-center gap-1 text-[11px] sm:text-xs font-mono uppercase tracking-wider underline underline-offset-4 transition-all cursor-pointer select-none shrink-0 ${V?"text-neutral-900 hover:text-amber-600 decoration-neutral-400 hover:decoration-amber-600":"text-amber-400 hover:text-amber-300 decoration-amber-400/50 hover:decoration-amber-300"}`,title:"Leggi il testo completo del brano",children:[s.jsx("span",{children:"Testo"}),s.jsx("span",{className:"inline-block transition-transform duration-200 group-hover:translate-x-0.5",children:"→"})]}),s.jsxs("button",{type:"button",onClick:e,className:`group inline-flex items-center gap-1 text-[11px] sm:text-xs font-mono uppercase tracking-wider underline underline-offset-4 transition-all cursor-pointer select-none shrink-0 ${V?"text-neutral-600 hover:text-neutral-950 decoration-neutral-300 hover:decoration-neutral-900":"text-white/70 hover:text-white decoration-white/30 hover:decoration-white"}`,title:`Condividi «${y.title}»`,children:[s.jsx(Fn,{className:"w-3 h-3 opacity-80"}),s.jsx("span",{children:"Condividi"})]})]})]}),s.jsx("div",{className:"relative z-10 flex-1 min-h-0 flex items-center justify-center my-auto w-full",style:{perspective:"1600px"},children:s.jsxs("div",{className:"relative w-full h-full flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",style:{transformStyle:"preserve-3d",transform:D?"rotateY(180deg)":"rotateY(0deg)"},children:[s.jsx("div",{style:{backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden"},className:`w-full h-full flex items-center justify-center transition-opacity duration-300 ${D?"pointer-events-none invisible opacity-0":"pointer-events-auto visible opacity-100"}`,children:s.jsx(gm,{currentIndex:h,onSelectTrack:R,onPrevTrack:$,onNextTrack:J,displayMode:_,album:l})}),s.jsx("div",{style:{backfaceVisibility:"hidden",WebkitBackfaceVisibility:"hidden",transform:"rotateY(180deg)"},className:`absolute inset-0 flex items-center justify-center z-30 transition-opacity duration-300 ${D?"pointer-events-auto visible opacity-100":"pointer-events-none invisible opacity-0"}`,children:s.jsx(vm,{tracks:l.tracks,currentIndex:h,isPlaying:g,onSelectTrack:R,onClose:()=>K(!1),album:l,isLightMode:V})})]})}),s.jsxs("div",{className:"relative z-20 flex flex-col items-center pb-[max(0.35rem,env(safe-area-inset-bottom))] px-2 sm:px-4 w-full shrink-0",children:[de&&!D&&s.jsx(xm,{albums:i,currentAlbumId:l.id,activeTrackId:y.id,isPlaying:g,isLightMode:V,onSelectAlbumAndTrack:X}),s.jsxs("div",{className:"relative w-full max-w-2xl flex flex-col items-center",children:[s.jsxs("div",{className:`w-full px-2.5 sm:px-6 py-2 sm:py-3 rounded-full backdrop-blur-2xl transition-all shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-center gap-1.5 sm:gap-4 relative z-40 ${V?"bg-white/85 border border-black/10 text-gray-900 shadow-black/10":"bg-[#0d0e14]/85 border border-white/15 text-white"}`,children:[s.jsxs("div",{className:"flex items-center space-x-0.5 sm:space-x-1 shrink-0",children:[s.jsx("button",{onClick:$,title:"Traccia precedente","aria-label":"Traccia precedente",className:`p-1.5 sm:p-2 rounded-full transition-all duration-200 hover:scale-110 active:scale-90 ${V?"hover:bg-black/10 text-gray-800":"hover:bg-white/15 text-white/80"}`,children:s.jsx(dm,{className:"w-4 h-4 sm:w-5 sm:h-5 fill-current"})}),s.jsx("button",{onClick:m,title:g?"Pausa":"Riproduci","aria-label":g?"Pausa":"Riproduci",className:`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 transition-all shadow-lg ${V?"bg-gray-900 text-white hover:bg-black":"bg-white text-black hover:bg-white/90"}`,children:g?s.jsx(nd,{className:"w-4 h-4 sm:w-5 sm:h-5 fill-current"}):s.jsx(rd,{className:"w-4 h-4 sm:w-5 sm:h-5 fill-current translate-x-0.5"})}),s.jsx("button",{onClick:J,title:"Traccia successiva","aria-label":"Traccia successiva",className:`p-1.5 sm:p-2 rounded-full transition-all duration-200 hover:scale-110 active:scale-90 ${V?"hover:bg-black/10 text-gray-800":"hover:bg-white/15 text-white/80"}`,children:s.jsx(pm,{className:"w-4 h-4 sm:w-5 sm:h-5 fill-current"})})]}),s.jsx(wm,{duration:x,trackDurationLabel:y.duration,isLightMode:V,onSeek:w}),s.jsx("div",{className:`h-5 w-px shrink-0 hidden xs:block ${V?"bg-black/15":"bg-white/15"}`}),s.jsxs("div",{className:"flex items-center space-x-1 sm:space-x-1.5 shrink-0",children:[s.jsxs("button",{onClick:()=>K(T=>!T),title:D?"Torna al vinile":"Gira la custodia (Tracklist sul retro)",className:`font-mono text-[9px] sm:text-[11px] px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-full font-bold tracking-wider flex items-center space-x-1 sm:space-x-1.5 transition-all duration-300 ${D?"bg-white text-black shadow-md shadow-white/30 scale-105 font-black":V?"bg-black/10 hover:bg-black/15 text-gray-900":"bg-white/10 hover:bg-white/20 text-white/90 border border-white/10"}`,children:[s.jsx(sm,{className:"w-3 h-3 sm:w-3.5 sm:h-3.5"}),s.jsxs("span",{children:[String(y.number).padStart(2,"0")," / ",String(l.tracks.length).padStart(2,"0")]})]}),s.jsx("button",{onClick:O,title:de?"Nascondi scaffale coste vinili":"Mostra scaffale coste vinili (26 dischi)","aria-label":"Mostra o nascondi scaffale coste vinili",className:`hidden sm:flex p-1.5 sm:p-2 rounded-full transition-all ${de?V?"bg-black/10 text-gray-950":"bg-white/15 text-amber-300":V?"text-gray-500 hover:bg-black/10":"text-white/45 hover:text-white hover:bg-white/10"}`,children:s.jsx(Tl,{className:"w-4 h-4"})}),s.jsx("button",{onClick:e,title:`Condividi «${y.title}»`,"aria-label":`Condividi ${y.title}`,className:`p-1.5 sm:p-2 rounded-full transition-all ${V?"text-gray-800 hover:bg-black/10":"text-white/80 hover:text-white hover:bg-white/15"}`,children:s.jsx(Fn,{className:"w-4 h-4"})}),s.jsx("button",{onClick:U,title:k?"Riattiva audio":"Disattiva audio",className:`p-1.5 sm:p-2 rounded-full transition-all ${V?"text-gray-800 hover:bg-black/10":"text-white/80 hover:bg-white/15"}`,children:k?s.jsx(hm,{className:"w-4 h-4"}):s.jsx(ga,{className:"w-4 h-4"})})]})]}),s.jsxs("div",{className:"pt-1 pb-0.5 text-center text-[9px] sm:text-[11px] font-mono opacity-50 hover:opacity-90 transition-opacity shrink-0",children:[s.jsxs("span",{children:["© ",new Date().getFullYear()," Alessandro Rocchi • weagency "]}),s.jsx("a",{href:"https://altamente.it",target:"_blank",rel:"noopener noreferrer",className:"underline underline-offset-2 hover:text-amber-400 transition-colors",children:"altamente.it"})]})]}),A&&y.lyrics&&s.jsx("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200",onClick:()=>F(!1),children:s.jsxs("div",{role:"dialog","aria-label":`Testi di ${y.title}`,onClick:T=>T.stopPropagation(),className:`relative w-full max-w-xl max-h-[88vh] sm:max-h-[82vh] flex flex-col rounded-3xl shadow-2xl border backdrop-blur-2xl animate-in zoom-in-95 duration-200 overflow-hidden select-text ${V?"bg-white/95 text-gray-900 border-black/10 shadow-black/25":"bg-[#0e1017]/95 text-gray-100 border-white/15 shadow-black/90"}`,children:[s.jsxs("div",{className:`flex items-center justify-between px-5 sm:px-7 py-4 border-b shrink-0 ${V?"border-black/10":"border-white/10"}`,children:[s.jsxs("div",{className:"min-w-0 pr-3",children:[s.jsxs("span",{className:"text-[10px] font-mono uppercase tracking-widest text-amber-500 font-bold block",children:["Libretto del Disco • Traccia ",String(y.number).padStart(2,"0"),"/",l.tracks.length]}),s.jsx("h3",{className:"text-lg sm:text-2xl font-bold font-sans tracking-tight truncate mt-0.5",children:y.title})]}),s.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[s.jsx("button",{type:"button",onClick:Fe,className:`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-xs font-bold transition-all border shadow-sm ${C?"bg-emerald-500 text-black border-emerald-400":V?"bg-black/5 hover:bg-black/10 text-gray-800 border-black/10":"bg-white/10 hover:bg-white/20 text-white border-white/15"}`,title:"Copia testo negli appunti",children:C?s.jsxs(s.Fragment,{children:[s.jsx(Nl,{className:"w-3.5 h-3.5 stroke-[3]"}),s.jsx("span",{children:"COPIATO!"})]}):s.jsxs(s.Fragment,{children:[s.jsx(jl,{className:"w-3.5 h-3.5"}),s.jsx("span",{className:"hidden sm:inline",children:"COPIA TESTO"})]})}),s.jsxs("button",{type:"button",onClick:()=>{F(!1),e()},className:`flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] font-bold transition-all border ${V?"bg-black/5 hover:bg-black/10 text-gray-900 border-black/10":"bg-white/10 hover:bg-white/20 text-white border-white/15"}`,title:"Condividi questo brano o testo",children:[s.jsx(Fn,{className:"w-3.5 h-3.5"}),s.jsx("span",{className:"hidden sm:inline",children:"CONDIVIDI"})]}),s.jsx("button",{type:"button",onClick:()=>F(!1),className:`w-9 h-9 rounded-full flex items-center justify-center transition-all ${V?"bg-black/5 hover:bg-black/10 text-gray-700":"bg-white/10 hover:bg-white/20 text-white"}`,title:"Chiudi (ESC)","aria-label":"Chiudi testo",children:s.jsx(io,{className:"w-4 h-4 stroke-[2.5]"})})]})]}),s.jsx("div",{className:"flex-1 overflow-y-auto px-5 sm:px-8 py-5 sm:py-6 space-y-6 font-sans text-sm sm:text-base leading-relaxed tracking-wide select-text opacity-95",children:y.lyrics.split(/\n\s*\n/).map((T,B)=>s.jsx("p",{className:"space-y-1.5 font-normal leading-relaxed",children:T.split(`
`).map((me,Ee)=>s.jsx("span",{className:"block",children:me},Ee))},B))}),s.jsxs("div",{className:`px-5 sm:px-7 py-3 border-t flex items-center justify-between text-[11px] font-mono opacity-60 shrink-0 ${V?"border-black/10":"border-white/10"}`,children:[s.jsxs("span",{children:[y.lyrics.split(`
`).filter(Boolean).length," VERSI"]}),s.jsxs("span",{className:"uppercase",children:["TESTO & MUSICA: ",l.artist]})]})]})})]})]})},bm=b.lazy(()=>nn(()=>import("./EPKView-CEFX-Uh6.js"),__vite__mapDeps([2,3,4,5,6])).then(e=>({default:e.EPKView}))),Cm=b.lazy(()=>nn(()=>import("./BackofficeView-CUji6jz_.js"),__vite__mapDeps([7,8,3,4,9,1,5,10])).then(e=>({default:e.BackofficeView}))),Nm=b.lazy(()=>nn(()=>import("./BackofficeAuthGate-B3lAm9bx.js"),__vite__mapDeps([11,3,9,12])).then(e=>({default:e.BackofficeAuthGate}))),Em=b.lazy(()=>nn(()=>import("./ShareModal-VBNr5_zf.js"),__vite__mapDeps([13,6,10,1,12])).then(e=>({default:e.ShareModal}))),_m=b.lazy(()=>nn(()=>import("./WidgetEmbedView-emy6u3yX.js"),[]).then(e=>({default:e.WidgetEmbedView}))),jm=b.lazy(()=>nn(()=>import("./StatsView-BrJfOOhQ.js").then(e=>e.b),__vite__mapDeps([8,3,4,9,1])).then(e=>({default:e.StatsView}))),zm=()=>{const e=typeof window<"u"&&window.__INITIAL_SEO_ROUTE__||null,t=typeof window<"u"&&(/\/(stats|statistiche)\/?$/i.test(window.location.pathname)||window.location.hash.toLowerCase().startsWith("#stats")||window.location.hash.toLowerCase().startsWith("#statistiche")),[n,r]=b.useState((e==null?void 0:e.view)==="stats"||t?"stats":(e==null?void 0:e.view)==="epk"?"epk":"player"),[o,i]=b.useState(!1),[a,c]=b.useState((e==null?void 0:e.albumId)||null),[l,u]=b.useState(()=>{try{localStorage.removeItem("antigravity_discography_custom"),localStorage.removeItem("antigravity_discography_v2"),localStorage.removeItem("antigravity_discography_v3"),localStorage.removeItem("antigravity_discography_v4"),localStorage.removeItem("antigravity_discography_v5"),localStorage.removeItem("antigravity_discography_v6"),localStorage.removeItem("antigravity_discography_v7"),localStorage.removeItem("antigravity_discography_v8"),localStorage.removeItem("antigravity_discography_v9"),localStorage.removeItem("antigravity_discography_v10"),localStorage.removeItem("antigravity_discography_v11"),localStorage.removeItem("antigravity_discography_v12");const f=localStorage.getItem("antigravity_discography_v13");if(f){const m=JSON.parse(f);if(Array.isArray(m)&&m.length>0)return m.map(ma)}}catch(f){console.warn("Could not parse localStorage discography:",f)}return Tn});b.useEffect(()=>{fetch(`/api/albums?t=${Date.now()}`,{cache:"no-store"}).then(f=>{const m=f.headers.get("content-type")||"";return f.ok&&m.includes("application/json")?f.json():null}).then(f=>{f&&Array.isArray(f)&&f.length>0&&(localStorage.getItem("antigravity_discography_v13")||u(f.map(ma)))}).catch(f=>{console.warn("Using bundled DISCOGRAPHY (API fetch skipped or offline):",f)})},[]),b.useEffect(()=>{Qf();const f=()=>{const m=window.location.hash.toLowerCase();["#epk","#bio","#discografia","#media-kit","#comunicati","#live","#contatti"].some(w=>m.startsWith(w))?(r("epk"),Cl()):m.startsWith("#stats")||m.startsWith("#statistiche")?r("stats"):m.startsWith("#admin")||m.startsWith("#backoffice")?r("admin"):m.startsWith("#widget")||m.startsWith("#embed")?r("widget"):(m==="#player"||m==="")&&m==="#player"&&r("player")};return f(),window.addEventListener("hashchange",f),()=>window.removeEventListener("hashchange",f)},[]),b.useEffect(()=>(n==="widget"?(document.documentElement.style.overflow="hidden",document.body.style.overflow="hidden",document.body.style.backgroundColor="transparent",document.documentElement.style.backgroundColor="transparent",document.body.classList.remove("bg-[#030407]"),document.body.classList.add("bg-transparent")):n==="player"?(document.documentElement.style.overflow="hidden",document.body.style.overflow="hidden",document.body.style.backgroundColor="",document.documentElement.style.backgroundColor="",document.body.classList.remove("bg-transparent"),document.body.classList.add("bg-[#030407]")):(document.documentElement.style.overflow="auto",document.body.style.overflow="auto",document.body.style.backgroundColor="",document.documentElement.style.backgroundColor="",document.body.classList.remove("bg-transparent"),document.body.classList.add("bg-[#030407]")),()=>{document.documentElement.style.overflow="",document.body.style.overflow="",document.body.style.backgroundColor="",document.documentElement.style.backgroundColor="",document.body.classList.remove("bg-transparent"),document.body.classList.add("bg-[#030407]")}),[n]);const g=f=>{r(f),f==="epk"?window.location.hash="epk":f==="admin"?window.location.hash="admin":f==="stats"?window.location.hash="stats":window.location.hash&&history.pushState("",document.title,window.location.pathname+window.location.search),window.scrollTo({top:0,behavior:"smooth"})};return n==="widget"?s.jsx(b.Suspense,{fallback:null,children:s.jsx(_m,{albums:l})}):s.jsx(Df,{children:s.jsxs(em,{albums:l,children:[s.jsx(b.Suspense,{fallback:s.jsx("div",{className:"min-h-screen bg-[#030407]"}),children:n==="stats"?s.jsx(jm,{albums:l,onBackToPlayer:()=>g("player"),onOpenBackoffice:()=>g("admin")}):n==="epk"?s.jsx(bm,{albums:l,onBackToPlayer:()=>g("player"),onSelectAlbumAndPlay:f=>{c(f.id),g("player")}}):n==="admin"?s.jsx(Nm,{onBackToPlayer:()=>g("player"),children:f=>s.jsx(Cm,{albums:l,onAlbumsUpdated:m=>u(m),onBackToPlayer:()=>g("player"),onLogout:f,onOpenWidgetGenerator:()=>i(!0)})}):s.jsx(Sm,{albums:l,initialAlbumId:a,onOpenShare:()=>{Wf(),i(!0)},onOpenEPK:()=>{Cl(),g("epk")},onOpenBackoffice:()=>g("admin")})}),o&&s.jsx(b.Suspense,{fallback:null,children:s.jsx(Em,{isOpen:o,onClose:()=>i(!1),albums:l})})]})})};wi.createRoot(document.getElementById("root")).render(s.jsx(rr.StrictMode,{children:s.jsx(zm,{})}));export{oo as A,tm as B,Nl as C,Tn as D,am as E,zl as F,um as G,lm as M,nd as P,cm as R,mm as S,hm as V,io as X,ed as a,b,le as c,jl as d,rd as e,fm as f,Ku as g,Om as h,lt as i,s as j,Fn as k,Go as l,Kf as m,ma as n,_l as o,dm as p,pm as q,Et as r,Lm as s,Hf as t,Rf as u,ga as v,Ae as w,Pm as x,Im as y,Tm as z};
