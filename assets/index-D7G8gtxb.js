var X2=Object.defineProperty;var Y2=(s,e,t)=>e in s?X2(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var bp=(s,e,t)=>Y2(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function q2(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var xd={exports:{}},Mo={},_d={exports:{}},Dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rp;function $2(){if(Rp)return Dt;Rp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),f=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),v=Symbol.iterator;function y(z){return z===null||typeof z!="object"?null:(z=v&&z[v]||z["@@iterator"],typeof z=="function"?z:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function x(z,j,we){this.props=z,this.context=j,this.refs=w,this.updater=we||g}x.prototype.isReactComponent={},x.prototype.setState=function(z,j){if(typeof z!="object"&&typeof z!="function"&&z!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,z,j,"setState")},x.prototype.forceUpdate=function(z){this.updater.enqueueForceUpdate(this,z,"forceUpdate")};function _(){}_.prototype=x.prototype;function L(z,j,we){this.props=z,this.context=j,this.refs=w,this.updater=we||g}var A=L.prototype=new _;A.constructor=L,E(A,x.prototype),A.isPureReactComponent=!0;var T=Array.isArray,W=Object.prototype.hasOwnProperty,I={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function N(z,j,we){var X,ie={},ge=null,re=null;if(j!=null)for(X in j.ref!==void 0&&(re=j.ref),j.key!==void 0&&(ge=""+j.key),j)W.call(j,X)&&!k.hasOwnProperty(X)&&(ie[X]=j[X]);var $=arguments.length-2;if($===1)ie.children=we;else if(1<$){for(var fe=Array($),ue=0;ue<$;ue++)fe[ue]=arguments[ue+2];ie.children=fe}if(z&&z.defaultProps)for(X in $=z.defaultProps,$)ie[X]===void 0&&(ie[X]=$[X]);return{$$typeof:s,type:z,key:ge,ref:re,props:ie,_owner:I.current}}function b(z,j){return{$$typeof:s,type:z.type,key:j,ref:z.ref,props:z.props,_owner:z._owner}}function R(z){return typeof z=="object"&&z!==null&&z.$$typeof===s}function F(z){var j={"=":"=0",":":"=2"};return"$"+z.replace(/[=:]/g,function(we){return j[we]})}var V=/\/+/g;function H(z,j){return typeof z=="object"&&z!==null&&z.key!=null?F(""+z.key):j.toString(36)}function J(z,j,we,X,ie){var ge=typeof z;(ge==="undefined"||ge==="boolean")&&(z=null);var re=!1;if(z===null)re=!0;else switch(ge){case"string":case"number":re=!0;break;case"object":switch(z.$$typeof){case s:case e:re=!0}}if(re)return re=z,ie=ie(re),z=X===""?"."+H(re,0):X,T(ie)?(we="",z!=null&&(we=z.replace(V,"$&/")+"/"),J(ie,j,we,"",function(ue){return ue})):ie!=null&&(R(ie)&&(ie=b(ie,we+(!ie.key||re&&re.key===ie.key?"":(""+ie.key).replace(V,"$&/")+"/")+z)),j.push(ie)),1;if(re=0,X=X===""?".":X+":",T(z))for(var $=0;$<z.length;$++){ge=z[$];var fe=X+H(ge,$);re+=J(ge,j,we,fe,ie)}else if(fe=y(z),typeof fe=="function")for(z=fe.call(z),$=0;!(ge=z.next()).done;)ge=ge.value,fe=X+H(ge,$++),re+=J(ge,j,we,fe,ie);else if(ge==="object")throw j=String(z),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(z).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.");return re}function ae(z,j,we){if(z==null)return z;var X=[],ie=0;return J(z,X,"","",function(ge){return j.call(we,ge,ie++)}),X}function ne(z){if(z._status===-1){var j=z._result;j=j(),j.then(function(we){(z._status===0||z._status===-1)&&(z._status=1,z._result=we)},function(we){(z._status===0||z._status===-1)&&(z._status=2,z._result=we)}),z._status===-1&&(z._status=0,z._result=j)}if(z._status===1)return z._result.default;throw z._result}var ce={current:null},B={transition:null},de={ReactCurrentDispatcher:ce,ReactCurrentBatchConfig:B,ReactCurrentOwner:I};function q(){throw Error("act(...) is not supported in production builds of React.")}return Dt.Children={map:ae,forEach:function(z,j,we){ae(z,function(){j.apply(this,arguments)},we)},count:function(z){var j=0;return ae(z,function(){j++}),j},toArray:function(z){return ae(z,function(j){return j})||[]},only:function(z){if(!R(z))throw Error("React.Children.only expected to receive a single React element child.");return z}},Dt.Component=x,Dt.Fragment=t,Dt.Profiler=a,Dt.PureComponent=L,Dt.StrictMode=r,Dt.Suspense=f,Dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,Dt.act=q,Dt.cloneElement=function(z,j,we){if(z==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+z+".");var X=E({},z.props),ie=z.key,ge=z.ref,re=z._owner;if(j!=null){if(j.ref!==void 0&&(ge=j.ref,re=I.current),j.key!==void 0&&(ie=""+j.key),z.type&&z.type.defaultProps)var $=z.type.defaultProps;for(fe in j)W.call(j,fe)&&!k.hasOwnProperty(fe)&&(X[fe]=j[fe]===void 0&&$!==void 0?$[fe]:j[fe])}var fe=arguments.length-2;if(fe===1)X.children=we;else if(1<fe){$=Array(fe);for(var ue=0;ue<fe;ue++)$[ue]=arguments[ue+2];X.children=$}return{$$typeof:s,type:z.type,key:ie,ref:ge,props:X,_owner:re}},Dt.createContext=function(z){return z={$$typeof:c,_currentValue:z,_currentValue2:z,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},z.Provider={$$typeof:l,_context:z},z.Consumer=z},Dt.createElement=N,Dt.createFactory=function(z){var j=N.bind(null,z);return j.type=z,j},Dt.createRef=function(){return{current:null}},Dt.forwardRef=function(z){return{$$typeof:d,render:z}},Dt.isValidElement=R,Dt.lazy=function(z){return{$$typeof:p,_payload:{_status:-1,_result:z},_init:ne}},Dt.memo=function(z,j){return{$$typeof:m,type:z,compare:j===void 0?null:j}},Dt.startTransition=function(z){var j=B.transition;B.transition={};try{z()}finally{B.transition=j}},Dt.unstable_act=q,Dt.useCallback=function(z,j){return ce.current.useCallback(z,j)},Dt.useContext=function(z){return ce.current.useContext(z)},Dt.useDebugValue=function(){},Dt.useDeferredValue=function(z){return ce.current.useDeferredValue(z)},Dt.useEffect=function(z,j){return ce.current.useEffect(z,j)},Dt.useId=function(){return ce.current.useId()},Dt.useImperativeHandle=function(z,j,we){return ce.current.useImperativeHandle(z,j,we)},Dt.useInsertionEffect=function(z,j){return ce.current.useInsertionEffect(z,j)},Dt.useLayoutEffect=function(z,j){return ce.current.useLayoutEffect(z,j)},Dt.useMemo=function(z,j){return ce.current.useMemo(z,j)},Dt.useReducer=function(z,j,we){return ce.current.useReducer(z,j,we)},Dt.useRef=function(z){return ce.current.useRef(z)},Dt.useState=function(z){return ce.current.useState(z)},Dt.useSyncExternalStore=function(z,j,we){return ce.current.useSyncExternalStore(z,j,we)},Dt.useTransition=function(){return ce.current.useTransition()},Dt.version="18.3.1",Dt}var Pp;function Yf(){return Pp||(Pp=1,_d.exports=$2()),_d.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lp;function K2(){if(Lp)return Mo;Lp=1;var s=Yf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(d,f,m){var p,v={},y=null,g=null;m!==void 0&&(y=""+m),f.key!==void 0&&(y=""+f.key),f.ref!==void 0&&(g=f.ref);for(p in f)r.call(f,p)&&!l.hasOwnProperty(p)&&(v[p]=f[p]);if(d&&d.defaultProps)for(p in f=d.defaultProps,f)v[p]===void 0&&(v[p]=f[p]);return{$$typeof:e,type:d,key:y,ref:g,props:v,_owner:a.current}}return Mo.Fragment=t,Mo.jsx=c,Mo.jsxs=c,Mo}var Dp;function J2(){return Dp||(Dp=1,xd.exports=K2()),xd.exports}var O=J2(),S=Yf();const i1=q2(S);var Xl={},yd={exports:{}},ai={},Md={exports:{}},Sd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ip;function Q2(){return Ip||(Ip=1,(function(s){function e(B,de){var q=B.length;B.push(de);e:for(;0<q;){var z=q-1>>>1,j=B[z];if(0<a(j,de))B[z]=de,B[q]=j,q=z;else break e}}function t(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var de=B[0],q=B.pop();if(q!==de){B[0]=q;e:for(var z=0,j=B.length,we=j>>>1;z<we;){var X=2*(z+1)-1,ie=B[X],ge=X+1,re=B[ge];if(0>a(ie,q))ge<j&&0>a(re,ie)?(B[z]=re,B[ge]=q,z=ge):(B[z]=ie,B[X]=q,z=X);else if(ge<j&&0>a(re,q))B[z]=re,B[ge]=q,z=ge;else break e}}return de}function a(B,de){var q=B.sortIndex-de.sortIndex;return q!==0?q:B.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,d=c.now();s.unstable_now=function(){return c.now()-d}}var f=[],m=[],p=1,v=null,y=3,g=!1,E=!1,w=!1,x=typeof setTimeout=="function"?setTimeout:null,_=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function A(B){for(var de=t(m);de!==null;){if(de.callback===null)r(m);else if(de.startTime<=B)r(m),de.sortIndex=de.expirationTime,e(f,de);else break;de=t(m)}}function T(B){if(w=!1,A(B),!E)if(t(f)!==null)E=!0,ne(W);else{var de=t(m);de!==null&&ce(T,de.startTime-B)}}function W(B,de){E=!1,w&&(w=!1,_(N),N=-1),g=!0;var q=y;try{for(A(de),v=t(f);v!==null&&(!(v.expirationTime>de)||B&&!F());){var z=v.callback;if(typeof z=="function"){v.callback=null,y=v.priorityLevel;var j=z(v.expirationTime<=de);de=s.unstable_now(),typeof j=="function"?v.callback=j:v===t(f)&&r(f),A(de)}else r(f);v=t(f)}if(v!==null)var we=!0;else{var X=t(m);X!==null&&ce(T,X.startTime-de),we=!1}return we}finally{v=null,y=q,g=!1}}var I=!1,k=null,N=-1,b=5,R=-1;function F(){return!(s.unstable_now()-R<b)}function V(){if(k!==null){var B=s.unstable_now();R=B;var de=!0;try{de=k(!0,B)}finally{de?H():(I=!1,k=null)}}else I=!1}var H;if(typeof L=="function")H=function(){L(V)};else if(typeof MessageChannel<"u"){var J=new MessageChannel,ae=J.port2;J.port1.onmessage=V,H=function(){ae.postMessage(null)}}else H=function(){x(V,0)};function ne(B){k=B,I||(I=!0,H())}function ce(B,de){N=x(function(){B(s.unstable_now())},de)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(B){B.callback=null},s.unstable_continueExecution=function(){E||g||(E=!0,ne(W))},s.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<B?Math.floor(1e3/B):5},s.unstable_getCurrentPriorityLevel=function(){return y},s.unstable_getFirstCallbackNode=function(){return t(f)},s.unstable_next=function(B){switch(y){case 1:case 2:case 3:var de=3;break;default:de=y}var q=y;y=de;try{return B()}finally{y=q}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(B,de){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var q=y;y=B;try{return de()}finally{y=q}},s.unstable_scheduleCallback=function(B,de,q){var z=s.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?z+q:z):q=z,B){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=q+j,B={id:p++,callback:de,priorityLevel:B,startTime:q,expirationTime:j,sortIndex:-1},q>z?(B.sortIndex=q,e(m,B),t(f)===null&&B===t(m)&&(w?(_(N),N=-1):w=!0,ce(T,q-z))):(B.sortIndex=j,e(f,B),E||g||(E=!0,ne(W))),B},s.unstable_shouldYield=F,s.unstable_wrapCallback=function(B){var de=y;return function(){var q=y;y=de;try{return B.apply(this,arguments)}finally{y=q}}}})(Sd)),Sd}var Np;function ev(){return Np||(Np=1,Md.exports=Q2()),Md.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up;function tv(){if(Up)return ai;Up=1;var s=Yf(),e=ev();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),f=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},v={};function y(n){return f.call(v,n)?!0:f.call(p,n)?!1:m.test(n)?v[n]=!0:(p[n]=!0,!1)}function g(n,i,o,u){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,u){if(i===null||typeof i>"u"||g(n,i,o,u))return!0;if(u)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,u,h,M,P){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=h,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=M,this.removeEmptyString=P}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var _=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(_,L);x[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(_,L);x[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(_,L);x[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function A(n,i,o,u){var h=x.hasOwnProperty(i)?x[i]:null;(h!==null?h.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,h,u)&&(o=null),u||h===null?y(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):h.mustUseProperty?n[h.propertyName]=o===null?h.type===3?!1:"":o:(i=h.attributeName,u=h.attributeNamespace,o===null?n.removeAttribute(i):(h=h.type,o=h===3||h===4&&o===!0?"":""+o,u?n.setAttributeNS(u,i,o):n.setAttribute(i,o))))}var T=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,W=Symbol.for("react.element"),I=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),N=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),F=Symbol.for("react.context"),V=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),J=Symbol.for("react.suspense_list"),ae=Symbol.for("react.memo"),ne=Symbol.for("react.lazy"),ce=Symbol.for("react.offscreen"),B=Symbol.iterator;function de(n){return n===null||typeof n!="object"?null:(n=B&&n[B]||n["@@iterator"],typeof n=="function"?n:null)}var q=Object.assign,z;function j(n){if(z===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);z=i&&i[1]||""}return`
`+z+n}var we=!1;function X(n,i){if(!n||we)return"";we=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(Se){var u=Se}Reflect.construct(n,[],i)}else{try{i.call()}catch(Se){u=Se}n.call(i.prototype)}else{try{throw Error()}catch(Se){u=Se}n()}}catch(Se){if(Se&&u&&typeof Se.stack=="string"){for(var h=Se.stack.split(`
`),M=u.stack.split(`
`),P=h.length-1,G=M.length-1;1<=P&&0<=G&&h[P]!==M[G];)G--;for(;1<=P&&0<=G;P--,G--)if(h[P]!==M[G]){if(P!==1||G!==1)do if(P--,G--,0>G||h[P]!==M[G]){var K=`
`+h[P].replace(" at new "," at ");return n.displayName&&K.includes("<anonymous>")&&(K=K.replace("<anonymous>",n.displayName)),K}while(1<=P&&0<=G);break}}}finally{we=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?j(n):""}function ie(n){switch(n.tag){case 5:return j(n.type);case 16:return j("Lazy");case 13:return j("Suspense");case 19:return j("SuspenseList");case 0:case 2:case 15:return n=X(n.type,!1),n;case 11:return n=X(n.type.render,!1),n;case 1:return n=X(n.type,!0),n;default:return""}}function ge(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case I:return"Portal";case b:return"Profiler";case N:return"StrictMode";case H:return"Suspense";case J:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case R:return(n._context.displayName||"Context")+".Provider";case V:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case ae:return i=n.displayName||null,i!==null?i:ge(n.type)||"Memo";case ne:i=n._payload,n=n._init;try{return ge(n(i))}catch{}}return null}function re(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(i);case 8:return i===N?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function $(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function fe(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ue(n){var i=fe(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var h=o.get,M=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(P){u=""+P,M.call(this,P)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return u},setValue:function(P){u=""+P},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Le(n){n._valueTracker||(n._valueTracker=ue(n))}function Pe(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),u="";return n&&(u=fe(n)?n.checked?"true":"false":n.value),n=u,n!==o?(i.setValue(n),!0):!1}function Oe(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Y(n,i){var o=i.checked;return q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function it(n,i){var o=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;o=$(i.value!=null?i.value:o),n._wrapperState={initialChecked:u,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ze(n,i){i=i.checked,i!=null&&A(n,"checked",i,!1)}function Ie(n,i){Ze(n,i);var o=$(i.value),u=i.type;if(o!=null)u==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?De(n,i.type,o):i.hasOwnProperty("defaultValue")&&De(n,i.type,$(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function ye(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function De(n,i,o){(i!=="number"||Oe(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Ce=Array.isArray;function U(n,i,o,u){if(n=n.options,i){i={};for(var h=0;h<o.length;h++)i["$"+o[h]]=!0;for(o=0;o<n.length;o++)h=i.hasOwnProperty("$"+n[o].value),n[o].selected!==h&&(n[o].selected=h),h&&u&&(n[o].defaultSelected=!0)}else{for(o=""+$(o),i=null,h=0;h<n.length;h++){if(n[h].value===o){n[h].selected=!0,u&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function C(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return q({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ee(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Ce(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:$(o)}}function he(n,i){var o=$(i.value),u=$(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),u!=null&&(n.defaultValue=""+u)}function le(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ue(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Te,Ee=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,u,h){MSApp.execUnsafeLocalFunction(function(){return n(i,o,u,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Te=Te||document.createElement("div"),Te.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Te.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Ye(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var be={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},je=["Webkit","ms","Moz","O"];Object.keys(be).forEach(function(n){je.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),be[i]=be[n]})});function tt(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||be.hasOwnProperty(n)&&be[n]?(""+i).trim():i+"px"}function Je(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var u=o.indexOf("--")===0,h=tt(o,i[o],u);o==="float"&&(o="cssFloat"),u?n.setProperty(o,h):n[o]=h}}var Ge=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ot(n,i){if(i){if(Ge[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function rt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yt=null;function Q(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Be=null,ve=null,Ae=null;function Xe(n){if(n=so(n)){if(typeof Be!="function")throw Error(t(280));var i=n.stateNode;i&&(i=ll(i),Be(n.stateNode,n.type,i))}}function qe(n){ve?Ae?Ae.push(n):Ae=[n]:ve=n}function nt(){if(ve){var n=ve,i=Ae;if(Ae=ve=null,Xe(n),i)for(n=0;n<i.length;n++)Xe(i[n])}}function zt(n,i){return n(i)}function Zt(){}var st=!1;function Bt(n,i,o){if(st)return n(i,o);st=!0;try{return zt(n,i,o)}finally{st=!1,(ve!==null||Ae!==null)&&(Zt(),nt())}}function At(n,i){var o=n.stateNode;if(o===null)return null;var u=ll(o);if(u===null)return null;o=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var ui=!1;if(d)try{var hn={};Object.defineProperty(hn,"passive",{get:function(){ui=!0}}),window.addEventListener("test",hn,hn),window.removeEventListener("test",hn,hn)}catch{ui=!1}function Zn(n,i,o,u,h,M,P,G,K){var Se=Array.prototype.slice.call(arguments,3);try{i.apply(o,Se)}catch(Fe){this.onError(Fe)}}var jn=!1,Qn=null,_i=!1,vn=null,Xi={onError:function(n){jn=!0,Qn=n}};function di(n,i,o,u,h,M,P,G,K){jn=!1,Qn=null,Zn.apply(Xi,arguments)}function yi(n,i,o,u,h,M,P,G,K){if(di.apply(this,arguments),jn){if(jn){var Se=Qn;jn=!1,Qn=null}else throw Error(t(198));_i||(_i=!0,vn=Se)}}function Kt(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function Yi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Mi(n){if(Kt(n)!==n)throw Error(t(188))}function cn(n){var i=n.alternate;if(!i){if(i=Kt(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,u=i;;){var h=o.return;if(h===null)break;var M=h.alternate;if(M===null){if(u=h.return,u!==null){o=u;continue}break}if(h.child===M.child){for(M=h.child;M;){if(M===o)return Mi(h),n;if(M===u)return Mi(h),i;M=M.sibling}throw Error(t(188))}if(o.return!==u.return)o=h,u=M;else{for(var P=!1,G=h.child;G;){if(G===o){P=!0,o=h,u=M;break}if(G===u){P=!0,u=h,o=M;break}G=G.sibling}if(!P){for(G=M.child;G;){if(G===o){P=!0,o=M,u=h;break}if(G===u){P=!0,u=M,o=h;break}G=G.sibling}if(!P)throw Error(t(189))}}if(o.alternate!==u)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function D(n){return n=cn(n),n!==null?se(n):null}function se(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=se(n);if(i!==null)return i;n=n.sibling}return null}var _e=e.unstable_scheduleCallback,Me=e.unstable_cancelCallback,oe=e.unstable_shouldYield,Ve=e.unstable_requestPaint,ke=e.unstable_now,ut=e.unstable_getCurrentPriorityLevel,lt=e.unstable_ImmediatePriority,Mt=e.unstable_UserBlockingPriority,Et=e.unstable_NormalPriority,dt=e.unstable_LowPriority,It=e.unstable_IdlePriority,Nt=null,Ct=null;function jt(n){if(Ct&&typeof Ct.onCommitFiberRoot=="function")try{Ct.onCommitFiberRoot(Nt,n,void 0,(n.current.flags&128)===128)}catch{}}var St=Math.clz32?Math.clz32:Ot,ht=Math.log,Qt=Math.LN2;function Ot(n){return n>>>=0,n===0?32:31-(ht(n)/Qt|0)|0}var Re=64,gt=4194304;function vt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Lt(n,i){var o=n.pendingLanes;if(o===0)return 0;var u=0,h=n.suspendedLanes,M=n.pingedLanes,P=o&268435455;if(P!==0){var G=P&~h;G!==0?u=vt(G):(M&=P,M!==0&&(u=vt(M)))}else P=o&~h,P!==0?u=vt(P):M!==0&&(u=vt(M));if(u===0)return 0;if(i!==0&&i!==u&&(i&h)===0&&(h=u&-u,M=i&-i,h>=M||h===16&&(M&4194240)!==0))return i;if((u&4)!==0&&(u|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)o=31-St(i),h=1<<o,u|=n[o],i&=~h;return u}function pt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bt(n,i){for(var o=n.suspendedLanes,u=n.pingedLanes,h=n.expirationTimes,M=n.pendingLanes;0<M;){var P=31-St(M),G=1<<P,K=h[P];K===-1?((G&o)===0||(G&u)!==0)&&(h[P]=pt(G,i)):K<=i&&(n.expiredLanes|=G),M&=~G}}function kt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Jt(){var n=Re;return Re<<=1,(Re&4194240)===0&&(Re=64),n}function Tt(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Yt(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-St(i),n[i]=o}function ei(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<o;){var h=31-St(o),M=1<<h;i[h]=0,u[h]=-1,n[h]=-1,o&=~M}}function qi(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var u=31-St(o),h=1<<u;h&i|n[u]&i&&(n[u]|=i),o&=~h}}var Ut=0;function Dr(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ga,$i,Us,Fs,Wa,zs=!1,Os=[],Ki=null,Fi=null,Nn=null,ss=new Map,as=new Map,Ji=[],Wc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Yo(n,i){switch(n){case"focusin":case"focusout":Ki=null;break;case"dragenter":case"dragleave":Fi=null;break;case"mouseover":case"mouseout":Nn=null;break;case"pointerover":case"pointerout":ss.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":as.delete(i.pointerId)}}function os(n,i,o,u,h,M){return n===null||n.nativeEvent!==M?(n={blockedOn:i,domEventName:o,eventSystemFlags:u,nativeEvent:M,targetContainers:[h]},i!==null&&(i=so(i),i!==null&&$i(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function Zc(n,i,o,u,h){switch(i){case"focusin":return Ki=os(Ki,n,i,o,u,h),!0;case"dragenter":return Fi=os(Fi,n,i,o,u,h),!0;case"mouseover":return Nn=os(Nn,n,i,o,u,h),!0;case"pointerover":var M=h.pointerId;return ss.set(M,os(ss.get(M)||null,n,i,o,u,h)),!0;case"gotpointercapture":return M=h.pointerId,as.set(M,os(as.get(M)||null,n,i,o,u,h)),!0}return!1}function qo(n){var i=ds(n.target);if(i!==null){var o=Kt(i);if(o!==null){if(i=o.tag,i===13){if(i=Yi(o),i!==null){n.blockedOn=i,Wa(n.priority,function(){Us(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ls(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Xa(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var u=new o.constructor(o.type,o);yt=u,o.target.dispatchEvent(u),yt=null}else return i=so(o),i!==null&&$i(i),n.blockedOn=o,!1;i.shift()}return!0}function cs(n,i,o){ls(n)&&o.delete(i)}function Za(){zs=!1,Ki!==null&&ls(Ki)&&(Ki=null),Fi!==null&&ls(Fi)&&(Fi=null),Nn!==null&&ls(Nn)&&(Nn=null),ss.forEach(cs),as.forEach(cs)}function Si(n,i){n.blockedOn===i&&(n.blockedOn=null,zs||(zs=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Za)))}function Ft(n){function i(h){return Si(h,n)}if(0<Os.length){Si(Os[0],n);for(var o=1;o<Os.length;o++){var u=Os[o];u.blockedOn===n&&(u.blockedOn=null)}}for(Ki!==null&&Si(Ki,n),Fi!==null&&Si(Fi,n),Nn!==null&&Si(Nn,n),ss.forEach(i),as.forEach(i),o=0;o<Ji.length;o++)u=Ji[o],u.blockedOn===n&&(u.blockedOn=null);for(;0<Ji.length&&(o=Ji[0],o.blockedOn===null);)qo(o),o.blockedOn===null&&Ji.shift()}var nn=T.ReactCurrentBatchConfig,Ei=!0;function us(n,i,o,u){var h=Ut,M=nn.transition;nn.transition=null;try{Ut=1,ja(n,i,o,u)}finally{Ut=h,nn.transition=M}}function ks(n,i,o,u){var h=Ut,M=nn.transition;nn.transition=null;try{Ut=4,ja(n,i,o,u)}finally{Ut=h,nn.transition=M}}function ja(n,i,o,u){if(Ei){var h=Xa(n,i,o,u);if(h===null)lu(n,i,u,Bs,o),Yo(n,u);else if(Zc(h,n,i,o,u))u.stopPropagation();else if(Yo(n,u),i&4&&-1<Wc.indexOf(n)){for(;h!==null;){var M=so(h);if(M!==null&&Ga(M),M=Xa(n,i,o,u),M===null&&lu(n,i,u,Bs,o),M===h)break;h=M}h!==null&&u.stopPropagation()}else lu(n,i,u,null,o)}}var Bs=null;function Xa(n,i,o,u){if(Bs=null,n=Q(u),n=ds(n),n!==null)if(i=Kt(n),i===null)n=null;else if(o=i.tag,o===13){if(n=Yi(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Bs=n,null}function $o(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ut()){case lt:return 1;case Mt:return 4;case Et:case dt:return 16;case It:return 536870912;default:return 16}default:return 16}}var Qi=null,jc=null,Ko=null;function mh(){if(Ko)return Ko;var n,i=jc,o=i.length,u,h="value"in Qi?Qi.value:Qi.textContent,M=h.length;for(n=0;n<o&&i[n]===h[n];n++);var P=o-n;for(u=1;u<=P&&i[o-u]===h[M-u];u++);return Ko=h.slice(n,1<u?1-u:void 0)}function Jo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Qo(){return!0}function gh(){return!1}function fi(n){function i(o,u,h,M,P){this._reactName=o,this._targetInst=h,this.type=u,this.nativeEvent=M,this.target=P,this.currentTarget=null;for(var G in n)n.hasOwnProperty(G)&&(o=n[G],this[G]=o?o(M):M[G]);return this.isDefaultPrevented=(M.defaultPrevented!=null?M.defaultPrevented:M.returnValue===!1)?Qo:gh,this.isPropagationStopped=gh,this}return q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Qo)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Qo)},persist:function(){},isPersistent:Qo}),i}var Vs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Xc=fi(Vs),Ya=q({},Vs,{view:0,detail:0}),yg=fi(Ya),Yc,qc,qa,el=q({},Ya,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==qa&&(qa&&n.type==="mousemove"?(Yc=n.screenX-qa.screenX,qc=n.screenY-qa.screenY):qc=Yc=0,qa=n),Yc)},movementY:function(n){return"movementY"in n?n.movementY:qc}}),vh=fi(el),Mg=q({},el,{dataTransfer:0}),Sg=fi(Mg),Eg=q({},Ya,{relatedTarget:0}),$c=fi(Eg),wg=q({},Vs,{animationName:0,elapsedTime:0,pseudoElement:0}),Tg=fi(wg),Ag=q({},Vs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Cg=fi(Ag),bg=q({},Vs,{data:0}),xh=fi(bg),Rg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Pg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Dg(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Lg[n])?!!i[n]:!1}function Kc(){return Dg}var Ig=q({},Ya,{key:function(n){if(n.key){var i=Rg[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Jo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Pg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kc,charCode:function(n){return n.type==="keypress"?Jo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Jo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Ng=fi(Ig),Ug=q({},el,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_h=fi(Ug),Fg=q({},Ya,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kc}),zg=fi(Fg),Og=q({},Vs,{propertyName:0,elapsedTime:0,pseudoElement:0}),kg=fi(Og),Bg=q({},el,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Vg=fi(Bg),Hg=[9,13,27,32],Jc=d&&"CompositionEvent"in window,$a=null;d&&"documentMode"in document&&($a=document.documentMode);var Gg=d&&"TextEvent"in window&&!$a,yh=d&&(!Jc||$a&&8<$a&&11>=$a),Mh=" ",Sh=!1;function Eh(n,i){switch(n){case"keyup":return Hg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Hs=!1;function Wg(n,i){switch(n){case"compositionend":return wh(i);case"keypress":return i.which!==32?null:(Sh=!0,Mh);case"textInput":return n=i.data,n===Mh&&Sh?null:n;default:return null}}function Zg(n,i){if(Hs)return n==="compositionend"||!Jc&&Eh(n,i)?(n=mh(),Ko=jc=Qi=null,Hs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return yh&&i.locale!=="ko"?null:i.data;default:return null}}var jg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Th(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!jg[n.type]:i==="textarea"}function Ah(n,i,o,u){qe(u),i=sl(i,"onChange"),0<i.length&&(o=new Xc("onChange","change",null,o,u),n.push({event:o,listeners:i}))}var Ka=null,Ja=null;function Xg(n){Wh(n,0)}function tl(n){var i=Xs(n);if(Pe(i))return n}function Yg(n,i){if(n==="change")return i}var Ch=!1;if(d){var Qc;if(d){var eu="oninput"in document;if(!eu){var bh=document.createElement("div");bh.setAttribute("oninput","return;"),eu=typeof bh.oninput=="function"}Qc=eu}else Qc=!1;Ch=Qc&&(!document.documentMode||9<document.documentMode)}function Rh(){Ka&&(Ka.detachEvent("onpropertychange",Ph),Ja=Ka=null)}function Ph(n){if(n.propertyName==="value"&&tl(Ja)){var i=[];Ah(i,Ja,n,Q(n)),Bt(Xg,i)}}function qg(n,i,o){n==="focusin"?(Rh(),Ka=i,Ja=o,Ka.attachEvent("onpropertychange",Ph)):n==="focusout"&&Rh()}function $g(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return tl(Ja)}function Kg(n,i){if(n==="click")return tl(i)}function Jg(n,i){if(n==="input"||n==="change")return tl(i)}function Qg(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var zi=typeof Object.is=="function"?Object.is:Qg;function Qa(n,i){if(zi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),u=Object.keys(i);if(o.length!==u.length)return!1;for(u=0;u<o.length;u++){var h=o[u];if(!f.call(i,h)||!zi(n[h],i[h]))return!1}return!0}function Lh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Dh(n,i){var o=Lh(n);n=0;for(var u;o;){if(o.nodeType===3){if(u=n+o.textContent.length,n<=i&&u>=i)return{node:o,offset:i-n};n=u}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Lh(o)}}function Ih(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Ih(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Nh(){for(var n=window,i=Oe();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=Oe(n.document)}return i}function tu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function e2(n){var i=Nh(),o=n.focusedElem,u=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Ih(o.ownerDocument.documentElement,o)){if(u!==null&&tu(o)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=o.textContent.length,M=Math.min(u.start,h);u=u.end===void 0?M:Math.min(u.end,h),!n.extend&&M>u&&(h=u,u=M,M=h),h=Dh(o,M);var P=Dh(o,u);h&&P&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==P.node||n.focusOffset!==P.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),M>u?(n.addRange(i),n.extend(P.node,P.offset)):(i.setEnd(P.node,P.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var t2=d&&"documentMode"in document&&11>=document.documentMode,Gs=null,nu=null,eo=null,iu=!1;function Uh(n,i,o){var u=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;iu||Gs==null||Gs!==Oe(u)||(u=Gs,"selectionStart"in u&&tu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),eo&&Qa(eo,u)||(eo=u,u=sl(nu,"onSelect"),0<u.length&&(i=new Xc("onSelect","select",null,i,o),n.push({event:i,listeners:u}),i.target=Gs)))}function nl(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var Ws={animationend:nl("Animation","AnimationEnd"),animationiteration:nl("Animation","AnimationIteration"),animationstart:nl("Animation","AnimationStart"),transitionend:nl("Transition","TransitionEnd")},ru={},Fh={};d&&(Fh=document.createElement("div").style,"AnimationEvent"in window||(delete Ws.animationend.animation,delete Ws.animationiteration.animation,delete Ws.animationstart.animation),"TransitionEvent"in window||delete Ws.transitionend.transition);function il(n){if(ru[n])return ru[n];if(!Ws[n])return n;var i=Ws[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in Fh)return ru[n]=i[o];return n}var zh=il("animationend"),Oh=il("animationiteration"),kh=il("animationstart"),Bh=il("transitionend"),Vh=new Map,Hh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ir(n,i){Vh.set(n,i),l(i,[n])}for(var su=0;su<Hh.length;su++){var au=Hh[su],n2=au.toLowerCase(),i2=au[0].toUpperCase()+au.slice(1);Ir(n2,"on"+i2)}Ir(zh,"onAnimationEnd"),Ir(Oh,"onAnimationIteration"),Ir(kh,"onAnimationStart"),Ir("dblclick","onDoubleClick"),Ir("focusin","onFocus"),Ir("focusout","onBlur"),Ir(Bh,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var to="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),r2=new Set("cancel close invalid load scroll toggle".split(" ").concat(to));function Gh(n,i,o){var u=n.type||"unknown-event";n.currentTarget=o,yi(u,i,void 0,n),n.currentTarget=null}function Wh(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var u=n[o],h=u.event;u=u.listeners;e:{var M=void 0;if(i)for(var P=u.length-1;0<=P;P--){var G=u[P],K=G.instance,Se=G.currentTarget;if(G=G.listener,K!==M&&h.isPropagationStopped())break e;Gh(h,G,Se),M=K}else for(P=0;P<u.length;P++){if(G=u[P],K=G.instance,Se=G.currentTarget,G=G.listener,K!==M&&h.isPropagationStopped())break e;Gh(h,G,Se),M=K}}}if(_i)throw n=vn,_i=!1,vn=null,n}function rn(n,i){var o=i[pu];o===void 0&&(o=i[pu]=new Set);var u=n+"__bubble";o.has(u)||(Zh(i,n,2,!1),o.add(u))}function ou(n,i,o){var u=0;i&&(u|=4),Zh(o,n,u,i)}var rl="_reactListening"+Math.random().toString(36).slice(2);function no(n){if(!n[rl]){n[rl]=!0,r.forEach(function(o){o!=="selectionchange"&&(r2.has(o)||ou(o,!1,n),ou(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[rl]||(i[rl]=!0,ou("selectionchange",!1,i))}}function Zh(n,i,o,u){switch($o(i)){case 1:var h=us;break;case 4:h=ks;break;default:h=ja}o=h.bind(null,i,o,n),h=void 0,!ui||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),u?h!==void 0?n.addEventListener(i,o,{capture:!0,passive:h}):n.addEventListener(i,o,!0):h!==void 0?n.addEventListener(i,o,{passive:h}):n.addEventListener(i,o,!1)}function lu(n,i,o,u,h){var M=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var P=u.tag;if(P===3||P===4){var G=u.stateNode.containerInfo;if(G===h||G.nodeType===8&&G.parentNode===h)break;if(P===4)for(P=u.return;P!==null;){var K=P.tag;if((K===3||K===4)&&(K=P.stateNode.containerInfo,K===h||K.nodeType===8&&K.parentNode===h))return;P=P.return}for(;G!==null;){if(P=ds(G),P===null)return;if(K=P.tag,K===5||K===6){u=M=P;continue e}G=G.parentNode}}u=u.return}Bt(function(){var Se=M,Fe=Q(o),ze=[];e:{var Ne=Vh.get(n);if(Ne!==void 0){var et=Xc,ct=n;switch(n){case"keypress":if(Jo(o)===0)break e;case"keydown":case"keyup":et=Ng;break;case"focusin":ct="focus",et=$c;break;case"focusout":ct="blur",et=$c;break;case"beforeblur":case"afterblur":et=$c;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=vh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=Sg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=zg;break;case zh:case Oh:case kh:et=Tg;break;case Bh:et=kg;break;case"scroll":et=yg;break;case"wheel":et=Vg;break;case"copy":case"cut":case"paste":et=Cg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=_h}var ft=(i&4)!==0,xn=!ft&&n==="scroll",me=ft?Ne!==null?Ne+"Capture":null:Ne;ft=[];for(var te=Se,xe;te!==null;){xe=te;var He=xe.stateNode;if(xe.tag===5&&He!==null&&(xe=He,me!==null&&(He=At(te,me),He!=null&&ft.push(io(te,He,xe)))),xn)break;te=te.return}0<ft.length&&(Ne=new et(Ne,ct,null,o,Fe),ze.push({event:Ne,listeners:ft}))}}if((i&7)===0){e:{if(Ne=n==="mouseover"||n==="pointerover",et=n==="mouseout"||n==="pointerout",Ne&&o!==yt&&(ct=o.relatedTarget||o.fromElement)&&(ds(ct)||ct[or]))break e;if((et||Ne)&&(Ne=Fe.window===Fe?Fe:(Ne=Fe.ownerDocument)?Ne.defaultView||Ne.parentWindow:window,et?(ct=o.relatedTarget||o.toElement,et=Se,ct=ct?ds(ct):null,ct!==null&&(xn=Kt(ct),ct!==xn||ct.tag!==5&&ct.tag!==6)&&(ct=null)):(et=null,ct=Se),et!==ct)){if(ft=vh,He="onMouseLeave",me="onMouseEnter",te="mouse",(n==="pointerout"||n==="pointerover")&&(ft=_h,He="onPointerLeave",me="onPointerEnter",te="pointer"),xn=et==null?Ne:Xs(et),xe=ct==null?Ne:Xs(ct),Ne=new ft(He,te+"leave",et,o,Fe),Ne.target=xn,Ne.relatedTarget=xe,He=null,ds(Fe)===Se&&(ft=new ft(me,te+"enter",ct,o,Fe),ft.target=xe,ft.relatedTarget=xn,He=ft),xn=He,et&&ct)t:{for(ft=et,me=ct,te=0,xe=ft;xe;xe=Zs(xe))te++;for(xe=0,He=me;He;He=Zs(He))xe++;for(;0<te-xe;)ft=Zs(ft),te--;for(;0<xe-te;)me=Zs(me),xe--;for(;te--;){if(ft===me||me!==null&&ft===me.alternate)break t;ft=Zs(ft),me=Zs(me)}ft=null}else ft=null;et!==null&&jh(ze,Ne,et,ft,!1),ct!==null&&xn!==null&&jh(ze,xn,ct,ft,!0)}}e:{if(Ne=Se?Xs(Se):window,et=Ne.nodeName&&Ne.nodeName.toLowerCase(),et==="select"||et==="input"&&Ne.type==="file")var mt=Yg;else if(Th(Ne))if(Ch)mt=Jg;else{mt=$g;var xt=qg}else(et=Ne.nodeName)&&et.toLowerCase()==="input"&&(Ne.type==="checkbox"||Ne.type==="radio")&&(mt=Kg);if(mt&&(mt=mt(n,Se))){Ah(ze,mt,o,Fe);break e}xt&&xt(n,Ne,Se),n==="focusout"&&(xt=Ne._wrapperState)&&xt.controlled&&Ne.type==="number"&&De(Ne,"number",Ne.value)}switch(xt=Se?Xs(Se):window,n){case"focusin":(Th(xt)||xt.contentEditable==="true")&&(Gs=xt,nu=Se,eo=null);break;case"focusout":eo=nu=Gs=null;break;case"mousedown":iu=!0;break;case"contextmenu":case"mouseup":case"dragend":iu=!1,Uh(ze,o,Fe);break;case"selectionchange":if(t2)break;case"keydown":case"keyup":Uh(ze,o,Fe)}var _t;if(Jc)e:{switch(n){case"compositionstart":var wt="onCompositionStart";break e;case"compositionend":wt="onCompositionEnd";break e;case"compositionupdate":wt="onCompositionUpdate";break e}wt=void 0}else Hs?Eh(n,o)&&(wt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(wt="onCompositionStart");wt&&(yh&&o.locale!=="ko"&&(Hs||wt!=="onCompositionStart"?wt==="onCompositionEnd"&&Hs&&(_t=mh()):(Qi=Fe,jc="value"in Qi?Qi.value:Qi.textContent,Hs=!0)),xt=sl(Se,wt),0<xt.length&&(wt=new xh(wt,n,null,o,Fe),ze.push({event:wt,listeners:xt}),_t?wt.data=_t:(_t=wh(o),_t!==null&&(wt.data=_t)))),(_t=Gg?Wg(n,o):Zg(n,o))&&(Se=sl(Se,"onBeforeInput"),0<Se.length&&(Fe=new xh("onBeforeInput","beforeinput",null,o,Fe),ze.push({event:Fe,listeners:Se}),Fe.data=_t))}Wh(ze,i)})}function io(n,i,o){return{instance:n,listener:i,currentTarget:o}}function sl(n,i){for(var o=i+"Capture",u=[];n!==null;){var h=n,M=h.stateNode;h.tag===5&&M!==null&&(h=M,M=At(n,o),M!=null&&u.unshift(io(n,M,h)),M=At(n,i),M!=null&&u.push(io(n,M,h))),n=n.return}return u}function Zs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function jh(n,i,o,u,h){for(var M=i._reactName,P=[];o!==null&&o!==u;){var G=o,K=G.alternate,Se=G.stateNode;if(K!==null&&K===u)break;G.tag===5&&Se!==null&&(G=Se,h?(K=At(o,M),K!=null&&P.unshift(io(o,K,G))):h||(K=At(o,M),K!=null&&P.push(io(o,K,G)))),o=o.return}P.length!==0&&n.push({event:i,listeners:P})}var s2=/\r\n?/g,a2=/\u0000|\uFFFD/g;function Xh(n){return(typeof n=="string"?n:""+n).replace(s2,`
`).replace(a2,"")}function al(n,i,o){if(i=Xh(i),Xh(n)!==i&&o)throw Error(t(425))}function ol(){}var cu=null,uu=null;function du(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var fu=typeof setTimeout=="function"?setTimeout:void 0,o2=typeof clearTimeout=="function"?clearTimeout:void 0,Yh=typeof Promise=="function"?Promise:void 0,l2=typeof queueMicrotask=="function"?queueMicrotask:typeof Yh<"u"?function(n){return Yh.resolve(null).then(n).catch(c2)}:fu;function c2(n){setTimeout(function(){throw n})}function hu(n,i){var o=i,u=0;do{var h=o.nextSibling;if(n.removeChild(o),h&&h.nodeType===8)if(o=h.data,o==="/$"){if(u===0){n.removeChild(h),Ft(i);return}u--}else o!=="$"&&o!=="$?"&&o!=="$!"||u++;o=h}while(o);Ft(i)}function Nr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function qh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var js=Math.random().toString(36).slice(2),er="__reactFiber$"+js,ro="__reactProps$"+js,or="__reactContainer$"+js,pu="__reactEvents$"+js,u2="__reactListeners$"+js,d2="__reactHandles$"+js;function ds(n){var i=n[er];if(i)return i;for(var o=n.parentNode;o;){if(i=o[or]||o[er]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=qh(n);n!==null;){if(o=n[er])return o;n=qh(n)}return i}n=o,o=n.parentNode}return null}function so(n){return n=n[er]||n[or],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Xs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function ll(n){return n[ro]||null}var mu=[],Ys=-1;function Ur(n){return{current:n}}function sn(n){0>Ys||(n.current=mu[Ys],mu[Ys]=null,Ys--)}function en(n,i){Ys++,mu[Ys]=n.current,n.current=i}var Fr={},On=Ur(Fr),ti=Ur(!1),fs=Fr;function qs(n,i){var o=n.type.contextTypes;if(!o)return Fr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var h={},M;for(M in o)h[M]=i[M];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function ni(n){return n=n.childContextTypes,n!=null}function cl(){sn(ti),sn(On)}function $h(n,i,o){if(On.current!==Fr)throw Error(t(168));en(On,i),en(ti,o)}function Kh(n,i,o){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return o;u=u.getChildContext();for(var h in u)if(!(h in i))throw Error(t(108,re(n)||"Unknown",h));return q({},o,u)}function ul(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Fr,fs=On.current,en(On,n),en(ti,ti.current),!0}function Jh(n,i,o){var u=n.stateNode;if(!u)throw Error(t(169));o?(n=Kh(n,i,fs),u.__reactInternalMemoizedMergedChildContext=n,sn(ti),sn(On),en(On,n)):sn(ti),en(ti,o)}var lr=null,dl=!1,gu=!1;function Qh(n){lr===null?lr=[n]:lr.push(n)}function f2(n){dl=!0,Qh(n)}function zr(){if(!gu&&lr!==null){gu=!0;var n=0,i=Ut;try{var o=lr;for(Ut=1;n<o.length;n++){var u=o[n];do u=u(!0);while(u!==null)}lr=null,dl=!1}catch(h){throw lr!==null&&(lr=lr.slice(n+1)),_e(lt,zr),h}finally{Ut=i,gu=!1}}return null}var $s=[],Ks=0,fl=null,hl=0,wi=[],Ti=0,hs=null,cr=1,ur="";function ps(n,i){$s[Ks++]=hl,$s[Ks++]=fl,fl=n,hl=i}function e0(n,i,o){wi[Ti++]=cr,wi[Ti++]=ur,wi[Ti++]=hs,hs=n;var u=cr;n=ur;var h=32-St(u)-1;u&=~(1<<h),o+=1;var M=32-St(i)+h;if(30<M){var P=h-h%5;M=(u&(1<<P)-1).toString(32),u>>=P,h-=P,cr=1<<32-St(i)+h|o<<h|u,ur=M+n}else cr=1<<M|o<<h|u,ur=n}function vu(n){n.return!==null&&(ps(n,1),e0(n,1,0))}function xu(n){for(;n===fl;)fl=$s[--Ks],$s[Ks]=null,hl=$s[--Ks],$s[Ks]=null;for(;n===hs;)hs=wi[--Ti],wi[Ti]=null,ur=wi[--Ti],wi[Ti]=null,cr=wi[--Ti],wi[Ti]=null}var hi=null,pi=null,on=!1,Oi=null;function t0(n,i){var o=Ri(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function n0(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,hi=n,pi=Nr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,hi=n,pi=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=hs!==null?{id:cr,overflow:ur}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Ri(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,hi=n,pi=null,!0):!1;default:return!1}}function _u(n){return(n.mode&1)!==0&&(n.flags&128)===0}function yu(n){if(on){var i=pi;if(i){var o=i;if(!n0(n,i)){if(_u(n))throw Error(t(418));i=Nr(o.nextSibling);var u=hi;i&&n0(n,i)?t0(u,o):(n.flags=n.flags&-4097|2,on=!1,hi=n)}}else{if(_u(n))throw Error(t(418));n.flags=n.flags&-4097|2,on=!1,hi=n}}}function i0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;hi=n}function pl(n){if(n!==hi)return!1;if(!on)return i0(n),on=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!du(n.type,n.memoizedProps)),i&&(i=pi)){if(_u(n))throw r0(),Error(t(418));for(;i;)t0(n,i),i=Nr(i.nextSibling)}if(i0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){pi=Nr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}pi=null}}else pi=hi?Nr(n.stateNode.nextSibling):null;return!0}function r0(){for(var n=pi;n;)n=Nr(n.nextSibling)}function Js(){pi=hi=null,on=!1}function Mu(n){Oi===null?Oi=[n]:Oi.push(n)}var h2=T.ReactCurrentBatchConfig;function ao(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var u=o.stateNode}if(!u)throw Error(t(147,n));var h=u,M=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===M?i.ref:(i=function(P){var G=h.refs;P===null?delete G[M]:G[M]=P},i._stringRef=M,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function ml(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function s0(n){var i=n._init;return i(n._payload)}function a0(n){function i(me,te){if(n){var xe=me.deletions;xe===null?(me.deletions=[te],me.flags|=16):xe.push(te)}}function o(me,te){if(!n)return null;for(;te!==null;)i(me,te),te=te.sibling;return null}function u(me,te){for(me=new Map;te!==null;)te.key!==null?me.set(te.key,te):me.set(te.index,te),te=te.sibling;return me}function h(me,te){return me=Zr(me,te),me.index=0,me.sibling=null,me}function M(me,te,xe){return me.index=xe,n?(xe=me.alternate,xe!==null?(xe=xe.index,xe<te?(me.flags|=2,te):xe):(me.flags|=2,te)):(me.flags|=1048576,te)}function P(me){return n&&me.alternate===null&&(me.flags|=2),me}function G(me,te,xe,He){return te===null||te.tag!==6?(te=fd(xe,me.mode,He),te.return=me,te):(te=h(te,xe),te.return=me,te)}function K(me,te,xe,He){var mt=xe.type;return mt===k?Fe(me,te,xe.props.children,He,xe.key):te!==null&&(te.elementType===mt||typeof mt=="object"&&mt!==null&&mt.$$typeof===ne&&s0(mt)===te.type)?(He=h(te,xe.props),He.ref=ao(me,te,xe),He.return=me,He):(He=kl(xe.type,xe.key,xe.props,null,me.mode,He),He.ref=ao(me,te,xe),He.return=me,He)}function Se(me,te,xe,He){return te===null||te.tag!==4||te.stateNode.containerInfo!==xe.containerInfo||te.stateNode.implementation!==xe.implementation?(te=hd(xe,me.mode,He),te.return=me,te):(te=h(te,xe.children||[]),te.return=me,te)}function Fe(me,te,xe,He,mt){return te===null||te.tag!==7?(te=Ss(xe,me.mode,He,mt),te.return=me,te):(te=h(te,xe),te.return=me,te)}function ze(me,te,xe){if(typeof te=="string"&&te!==""||typeof te=="number")return te=fd(""+te,me.mode,xe),te.return=me,te;if(typeof te=="object"&&te!==null){switch(te.$$typeof){case W:return xe=kl(te.type,te.key,te.props,null,me.mode,xe),xe.ref=ao(me,null,te),xe.return=me,xe;case I:return te=hd(te,me.mode,xe),te.return=me,te;case ne:var He=te._init;return ze(me,He(te._payload),xe)}if(Ce(te)||de(te))return te=Ss(te,me.mode,xe,null),te.return=me,te;ml(me,te)}return null}function Ne(me,te,xe,He){var mt=te!==null?te.key:null;if(typeof xe=="string"&&xe!==""||typeof xe=="number")return mt!==null?null:G(me,te,""+xe,He);if(typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case W:return xe.key===mt?K(me,te,xe,He):null;case I:return xe.key===mt?Se(me,te,xe,He):null;case ne:return mt=xe._init,Ne(me,te,mt(xe._payload),He)}if(Ce(xe)||de(xe))return mt!==null?null:Fe(me,te,xe,He,null);ml(me,xe)}return null}function et(me,te,xe,He,mt){if(typeof He=="string"&&He!==""||typeof He=="number")return me=me.get(xe)||null,G(te,me,""+He,mt);if(typeof He=="object"&&He!==null){switch(He.$$typeof){case W:return me=me.get(He.key===null?xe:He.key)||null,K(te,me,He,mt);case I:return me=me.get(He.key===null?xe:He.key)||null,Se(te,me,He,mt);case ne:var xt=He._init;return et(me,te,xe,xt(He._payload),mt)}if(Ce(He)||de(He))return me=me.get(xe)||null,Fe(te,me,He,mt,null);ml(te,He)}return null}function ct(me,te,xe,He){for(var mt=null,xt=null,_t=te,wt=te=0,Ln=null;_t!==null&&wt<xe.length;wt++){_t.index>wt?(Ln=_t,_t=null):Ln=_t.sibling;var Wt=Ne(me,_t,xe[wt],He);if(Wt===null){_t===null&&(_t=Ln);break}n&&_t&&Wt.alternate===null&&i(me,_t),te=M(Wt,te,wt),xt===null?mt=Wt:xt.sibling=Wt,xt=Wt,_t=Ln}if(wt===xe.length)return o(me,_t),on&&ps(me,wt),mt;if(_t===null){for(;wt<xe.length;wt++)_t=ze(me,xe[wt],He),_t!==null&&(te=M(_t,te,wt),xt===null?mt=_t:xt.sibling=_t,xt=_t);return on&&ps(me,wt),mt}for(_t=u(me,_t);wt<xe.length;wt++)Ln=et(_t,me,wt,xe[wt],He),Ln!==null&&(n&&Ln.alternate!==null&&_t.delete(Ln.key===null?wt:Ln.key),te=M(Ln,te,wt),xt===null?mt=Ln:xt.sibling=Ln,xt=Ln);return n&&_t.forEach(function(jr){return i(me,jr)}),on&&ps(me,wt),mt}function ft(me,te,xe,He){var mt=de(xe);if(typeof mt!="function")throw Error(t(150));if(xe=mt.call(xe),xe==null)throw Error(t(151));for(var xt=mt=null,_t=te,wt=te=0,Ln=null,Wt=xe.next();_t!==null&&!Wt.done;wt++,Wt=xe.next()){_t.index>wt?(Ln=_t,_t=null):Ln=_t.sibling;var jr=Ne(me,_t,Wt.value,He);if(jr===null){_t===null&&(_t=Ln);break}n&&_t&&jr.alternate===null&&i(me,_t),te=M(jr,te,wt),xt===null?mt=jr:xt.sibling=jr,xt=jr,_t=Ln}if(Wt.done)return o(me,_t),on&&ps(me,wt),mt;if(_t===null){for(;!Wt.done;wt++,Wt=xe.next())Wt=ze(me,Wt.value,He),Wt!==null&&(te=M(Wt,te,wt),xt===null?mt=Wt:xt.sibling=Wt,xt=Wt);return on&&ps(me,wt),mt}for(_t=u(me,_t);!Wt.done;wt++,Wt=xe.next())Wt=et(_t,me,wt,Wt.value,He),Wt!==null&&(n&&Wt.alternate!==null&&_t.delete(Wt.key===null?wt:Wt.key),te=M(Wt,te,wt),xt===null?mt=Wt:xt.sibling=Wt,xt=Wt);return n&&_t.forEach(function(j2){return i(me,j2)}),on&&ps(me,wt),mt}function xn(me,te,xe,He){if(typeof xe=="object"&&xe!==null&&xe.type===k&&xe.key===null&&(xe=xe.props.children),typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case W:e:{for(var mt=xe.key,xt=te;xt!==null;){if(xt.key===mt){if(mt=xe.type,mt===k){if(xt.tag===7){o(me,xt.sibling),te=h(xt,xe.props.children),te.return=me,me=te;break e}}else if(xt.elementType===mt||typeof mt=="object"&&mt!==null&&mt.$$typeof===ne&&s0(mt)===xt.type){o(me,xt.sibling),te=h(xt,xe.props),te.ref=ao(me,xt,xe),te.return=me,me=te;break e}o(me,xt);break}else i(me,xt);xt=xt.sibling}xe.type===k?(te=Ss(xe.props.children,me.mode,He,xe.key),te.return=me,me=te):(He=kl(xe.type,xe.key,xe.props,null,me.mode,He),He.ref=ao(me,te,xe),He.return=me,me=He)}return P(me);case I:e:{for(xt=xe.key;te!==null;){if(te.key===xt)if(te.tag===4&&te.stateNode.containerInfo===xe.containerInfo&&te.stateNode.implementation===xe.implementation){o(me,te.sibling),te=h(te,xe.children||[]),te.return=me,me=te;break e}else{o(me,te);break}else i(me,te);te=te.sibling}te=hd(xe,me.mode,He),te.return=me,me=te}return P(me);case ne:return xt=xe._init,xn(me,te,xt(xe._payload),He)}if(Ce(xe))return ct(me,te,xe,He);if(de(xe))return ft(me,te,xe,He);ml(me,xe)}return typeof xe=="string"&&xe!==""||typeof xe=="number"?(xe=""+xe,te!==null&&te.tag===6?(o(me,te.sibling),te=h(te,xe),te.return=me,me=te):(o(me,te),te=fd(xe,me.mode,He),te.return=me,me=te),P(me)):o(me,te)}return xn}var Qs=a0(!0),o0=a0(!1),gl=Ur(null),vl=null,ea=null,Su=null;function Eu(){Su=ea=vl=null}function wu(n){var i=gl.current;sn(gl),n._currentValue=i}function Tu(n,i,o){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===o)break;n=n.return}}function ta(n,i){vl=n,Su=ea=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(ii=!0),n.firstContext=null)}function Ai(n){var i=n._currentValue;if(Su!==n)if(n={context:n,memoizedValue:i,next:null},ea===null){if(vl===null)throw Error(t(308));ea=n,vl.dependencies={lanes:0,firstContext:n}}else ea=ea.next=n;return i}var ms=null;function Au(n){ms===null?ms=[n]:ms.push(n)}function l0(n,i,o,u){var h=i.interleaved;return h===null?(o.next=o,Au(i)):(o.next=h.next,h.next=o),i.interleaved=o,dr(n,u)}function dr(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var Or=!1;function Cu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function c0(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function fr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function kr(n,i,o){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Ht&2)!==0){var h=u.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),u.pending=i,dr(n,o)}return h=u.interleaved,h===null?(i.next=i,Au(u)):(i.next=h.next,h.next=i),u.interleaved=i,dr(n,o)}function xl(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,qi(n,o)}}function u0(n,i){var o=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,o===u)){var h=null,M=null;if(o=o.firstBaseUpdate,o!==null){do{var P={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};M===null?h=M=P:M=M.next=P,o=o.next}while(o!==null);M===null?h=M=i:M=M.next=i}else h=M=i;o={baseState:u.baseState,firstBaseUpdate:h,lastBaseUpdate:M,shared:u.shared,effects:u.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function _l(n,i,o,u){var h=n.updateQueue;Or=!1;var M=h.firstBaseUpdate,P=h.lastBaseUpdate,G=h.shared.pending;if(G!==null){h.shared.pending=null;var K=G,Se=K.next;K.next=null,P===null?M=Se:P.next=Se,P=K;var Fe=n.alternate;Fe!==null&&(Fe=Fe.updateQueue,G=Fe.lastBaseUpdate,G!==P&&(G===null?Fe.firstBaseUpdate=Se:G.next=Se,Fe.lastBaseUpdate=K))}if(M!==null){var ze=h.baseState;P=0,Fe=Se=K=null,G=M;do{var Ne=G.lane,et=G.eventTime;if((u&Ne)===Ne){Fe!==null&&(Fe=Fe.next={eventTime:et,lane:0,tag:G.tag,payload:G.payload,callback:G.callback,next:null});e:{var ct=n,ft=G;switch(Ne=i,et=o,ft.tag){case 1:if(ct=ft.payload,typeof ct=="function"){ze=ct.call(et,ze,Ne);break e}ze=ct;break e;case 3:ct.flags=ct.flags&-65537|128;case 0:if(ct=ft.payload,Ne=typeof ct=="function"?ct.call(et,ze,Ne):ct,Ne==null)break e;ze=q({},ze,Ne);break e;case 2:Or=!0}}G.callback!==null&&G.lane!==0&&(n.flags|=64,Ne=h.effects,Ne===null?h.effects=[G]:Ne.push(G))}else et={eventTime:et,lane:Ne,tag:G.tag,payload:G.payload,callback:G.callback,next:null},Fe===null?(Se=Fe=et,K=ze):Fe=Fe.next=et,P|=Ne;if(G=G.next,G===null){if(G=h.shared.pending,G===null)break;Ne=G,G=Ne.next,Ne.next=null,h.lastBaseUpdate=Ne,h.shared.pending=null}}while(!0);if(Fe===null&&(K=ze),h.baseState=K,h.firstBaseUpdate=Se,h.lastBaseUpdate=Fe,i=h.shared.interleaved,i!==null){h=i;do P|=h.lane,h=h.next;while(h!==i)}else M===null&&(h.shared.lanes=0);xs|=P,n.lanes=P,n.memoizedState=ze}}function d0(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],h=u.callback;if(h!==null){if(u.callback=null,u=o,typeof h!="function")throw Error(t(191,h));h.call(u)}}}var oo={},tr=Ur(oo),lo=Ur(oo),co=Ur(oo);function gs(n){if(n===oo)throw Error(t(174));return n}function bu(n,i){switch(en(co,i),en(lo,n),en(tr,oo),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ue(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ue(i,n)}sn(tr),en(tr,i)}function na(){sn(tr),sn(lo),sn(co)}function f0(n){gs(co.current);var i=gs(tr.current),o=Ue(i,n.type);i!==o&&(en(lo,n),en(tr,o))}function Ru(n){lo.current===n&&(sn(tr),sn(lo))}var un=Ur(0);function yl(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Pu=[];function Lu(){for(var n=0;n<Pu.length;n++)Pu[n]._workInProgressVersionPrimary=null;Pu.length=0}var Ml=T.ReactCurrentDispatcher,Du=T.ReactCurrentBatchConfig,vs=0,dn=null,wn=null,Rn=null,Sl=!1,uo=!1,fo=0,p2=0;function kn(){throw Error(t(321))}function Iu(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!zi(n[o],i[o]))return!1;return!0}function Nu(n,i,o,u,h,M){if(vs=M,dn=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Ml.current=n===null||n.memoizedState===null?x2:_2,n=o(u,h),uo){M=0;do{if(uo=!1,fo=0,25<=M)throw Error(t(301));M+=1,Rn=wn=null,i.updateQueue=null,Ml.current=y2,n=o(u,h)}while(uo)}if(Ml.current=Tl,i=wn!==null&&wn.next!==null,vs=0,Rn=wn=dn=null,Sl=!1,i)throw Error(t(300));return n}function Uu(){var n=fo!==0;return fo=0,n}function nr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rn===null?dn.memoizedState=Rn=n:Rn=Rn.next=n,Rn}function Ci(){if(wn===null){var n=dn.alternate;n=n!==null?n.memoizedState:null}else n=wn.next;var i=Rn===null?dn.memoizedState:Rn.next;if(i!==null)Rn=i,wn=n;else{if(n===null)throw Error(t(310));wn=n,n={memoizedState:wn.memoizedState,baseState:wn.baseState,baseQueue:wn.baseQueue,queue:wn.queue,next:null},Rn===null?dn.memoizedState=Rn=n:Rn=Rn.next=n}return Rn}function ho(n,i){return typeof i=="function"?i(n):i}function Fu(n){var i=Ci(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=wn,h=u.baseQueue,M=o.pending;if(M!==null){if(h!==null){var P=h.next;h.next=M.next,M.next=P}u.baseQueue=h=M,o.pending=null}if(h!==null){M=h.next,u=u.baseState;var G=P=null,K=null,Se=M;do{var Fe=Se.lane;if((vs&Fe)===Fe)K!==null&&(K=K.next={lane:0,action:Se.action,hasEagerState:Se.hasEagerState,eagerState:Se.eagerState,next:null}),u=Se.hasEagerState?Se.eagerState:n(u,Se.action);else{var ze={lane:Fe,action:Se.action,hasEagerState:Se.hasEagerState,eagerState:Se.eagerState,next:null};K===null?(G=K=ze,P=u):K=K.next=ze,dn.lanes|=Fe,xs|=Fe}Se=Se.next}while(Se!==null&&Se!==M);K===null?P=u:K.next=G,zi(u,i.memoizedState)||(ii=!0),i.memoizedState=u,i.baseState=P,i.baseQueue=K,o.lastRenderedState=u}if(n=o.interleaved,n!==null){h=n;do M=h.lane,dn.lanes|=M,xs|=M,h=h.next;while(h!==n)}else h===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function zu(n){var i=Ci(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=o.dispatch,h=o.pending,M=i.memoizedState;if(h!==null){o.pending=null;var P=h=h.next;do M=n(M,P.action),P=P.next;while(P!==h);zi(M,i.memoizedState)||(ii=!0),i.memoizedState=M,i.baseQueue===null&&(i.baseState=M),o.lastRenderedState=M}return[M,u]}function h0(){}function p0(n,i){var o=dn,u=Ci(),h=i(),M=!zi(u.memoizedState,h);if(M&&(u.memoizedState=h,ii=!0),u=u.queue,Ou(v0.bind(null,o,u,n),[n]),u.getSnapshot!==i||M||Rn!==null&&Rn.memoizedState.tag&1){if(o.flags|=2048,po(9,g0.bind(null,o,u,h,i),void 0,null),Pn===null)throw Error(t(349));(vs&30)!==0||m0(o,i,h)}return h}function m0(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=dn.updateQueue,i===null?(i={lastEffect:null,stores:null},dn.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function g0(n,i,o,u){i.value=o,i.getSnapshot=u,x0(i)&&_0(n)}function v0(n,i,o){return o(function(){x0(i)&&_0(n)})}function x0(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!zi(n,o)}catch{return!0}}function _0(n){var i=dr(n,1);i!==null&&Hi(i,n,1,-1)}function y0(n){var i=nr();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ho,lastRenderedState:n},i.queue=n,n=n.dispatch=v2.bind(null,dn,n),[i.memoizedState,n]}function po(n,i,o,u){return n={tag:n,create:i,destroy:o,deps:u,next:null},i=dn.updateQueue,i===null?(i={lastEffect:null,stores:null},dn.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(u=o.next,o.next=n,n.next=u,i.lastEffect=n)),n}function M0(){return Ci().memoizedState}function El(n,i,o,u){var h=nr();dn.flags|=n,h.memoizedState=po(1|i,o,void 0,u===void 0?null:u)}function wl(n,i,o,u){var h=Ci();u=u===void 0?null:u;var M=void 0;if(wn!==null){var P=wn.memoizedState;if(M=P.destroy,u!==null&&Iu(u,P.deps)){h.memoizedState=po(i,o,M,u);return}}dn.flags|=n,h.memoizedState=po(1|i,o,M,u)}function S0(n,i){return El(8390656,8,n,i)}function Ou(n,i){return wl(2048,8,n,i)}function E0(n,i){return wl(4,2,n,i)}function w0(n,i){return wl(4,4,n,i)}function T0(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function A0(n,i,o){return o=o!=null?o.concat([n]):null,wl(4,4,T0.bind(null,i,n),o)}function ku(){}function C0(n,i){var o=Ci();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&Iu(i,u[1])?u[0]:(o.memoizedState=[n,i],n)}function b0(n,i){var o=Ci();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&Iu(i,u[1])?u[0]:(n=n(),o.memoizedState=[n,i],n)}function R0(n,i,o){return(vs&21)===0?(n.baseState&&(n.baseState=!1,ii=!0),n.memoizedState=o):(zi(o,i)||(o=Jt(),dn.lanes|=o,xs|=o,n.baseState=!0),i)}function m2(n,i){var o=Ut;Ut=o!==0&&4>o?o:4,n(!0);var u=Du.transition;Du.transition={};try{n(!1),i()}finally{Ut=o,Du.transition=u}}function P0(){return Ci().memoizedState}function g2(n,i,o){var u=Gr(n);if(o={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null},L0(n))D0(i,o);else if(o=l0(n,i,o,u),o!==null){var h=Yn();Hi(o,n,u,h),I0(o,i,u)}}function v2(n,i,o){var u=Gr(n),h={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null};if(L0(n))D0(i,h);else{var M=n.alternate;if(n.lanes===0&&(M===null||M.lanes===0)&&(M=i.lastRenderedReducer,M!==null))try{var P=i.lastRenderedState,G=M(P,o);if(h.hasEagerState=!0,h.eagerState=G,zi(G,P)){var K=i.interleaved;K===null?(h.next=h,Au(i)):(h.next=K.next,K.next=h),i.interleaved=h;return}}catch{}finally{}o=l0(n,i,h,u),o!==null&&(h=Yn(),Hi(o,n,u,h),I0(o,i,u))}}function L0(n){var i=n.alternate;return n===dn||i!==null&&i===dn}function D0(n,i){uo=Sl=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function I0(n,i,o){if((o&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,qi(n,o)}}var Tl={readContext:Ai,useCallback:kn,useContext:kn,useEffect:kn,useImperativeHandle:kn,useInsertionEffect:kn,useLayoutEffect:kn,useMemo:kn,useReducer:kn,useRef:kn,useState:kn,useDebugValue:kn,useDeferredValue:kn,useTransition:kn,useMutableSource:kn,useSyncExternalStore:kn,useId:kn,unstable_isNewReconciler:!1},x2={readContext:Ai,useCallback:function(n,i){return nr().memoizedState=[n,i===void 0?null:i],n},useContext:Ai,useEffect:S0,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,El(4194308,4,T0.bind(null,i,n),o)},useLayoutEffect:function(n,i){return El(4194308,4,n,i)},useInsertionEffect:function(n,i){return El(4,2,n,i)},useMemo:function(n,i){var o=nr();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var u=nr();return i=o!==void 0?o(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=g2.bind(null,dn,n),[u.memoizedState,n]},useRef:function(n){var i=nr();return n={current:n},i.memoizedState=n},useState:y0,useDebugValue:ku,useDeferredValue:function(n){return nr().memoizedState=n},useTransition:function(){var n=y0(!1),i=n[0];return n=m2.bind(null,n[1]),nr().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var u=dn,h=nr();if(on){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),Pn===null)throw Error(t(349));(vs&30)!==0||m0(u,i,o)}h.memoizedState=o;var M={value:o,getSnapshot:i};return h.queue=M,S0(v0.bind(null,u,M,n),[n]),u.flags|=2048,po(9,g0.bind(null,u,M,o,i),void 0,null),o},useId:function(){var n=nr(),i=Pn.identifierPrefix;if(on){var o=ur,u=cr;o=(u&~(1<<32-St(u)-1)).toString(32)+o,i=":"+i+"R"+o,o=fo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=p2++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},_2={readContext:Ai,useCallback:C0,useContext:Ai,useEffect:Ou,useImperativeHandle:A0,useInsertionEffect:E0,useLayoutEffect:w0,useMemo:b0,useReducer:Fu,useRef:M0,useState:function(){return Fu(ho)},useDebugValue:ku,useDeferredValue:function(n){var i=Ci();return R0(i,wn.memoizedState,n)},useTransition:function(){var n=Fu(ho)[0],i=Ci().memoizedState;return[n,i]},useMutableSource:h0,useSyncExternalStore:p0,useId:P0,unstable_isNewReconciler:!1},y2={readContext:Ai,useCallback:C0,useContext:Ai,useEffect:Ou,useImperativeHandle:A0,useInsertionEffect:E0,useLayoutEffect:w0,useMemo:b0,useReducer:zu,useRef:M0,useState:function(){return zu(ho)},useDebugValue:ku,useDeferredValue:function(n){var i=Ci();return wn===null?i.memoizedState=n:R0(i,wn.memoizedState,n)},useTransition:function(){var n=zu(ho)[0],i=Ci().memoizedState;return[n,i]},useMutableSource:h0,useSyncExternalStore:p0,useId:P0,unstable_isNewReconciler:!1};function ki(n,i){if(n&&n.defaultProps){i=q({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function Bu(n,i,o,u){i=n.memoizedState,o=o(u,i),o=o==null?i:q({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Al={isMounted:function(n){return(n=n._reactInternals)?Kt(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var u=Yn(),h=Gr(n),M=fr(u,h);M.payload=i,o!=null&&(M.callback=o),i=kr(n,M,h),i!==null&&(Hi(i,n,h,u),xl(i,n,h))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var u=Yn(),h=Gr(n),M=fr(u,h);M.tag=1,M.payload=i,o!=null&&(M.callback=o),i=kr(n,M,h),i!==null&&(Hi(i,n,h,u),xl(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Yn(),u=Gr(n),h=fr(o,u);h.tag=2,i!=null&&(h.callback=i),i=kr(n,h,u),i!==null&&(Hi(i,n,u,o),xl(i,n,u))}};function N0(n,i,o,u,h,M,P){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,M,P):i.prototype&&i.prototype.isPureReactComponent?!Qa(o,u)||!Qa(h,M):!0}function U0(n,i,o){var u=!1,h=Fr,M=i.contextType;return typeof M=="object"&&M!==null?M=Ai(M):(h=ni(i)?fs:On.current,u=i.contextTypes,M=(u=u!=null)?qs(n,h):Fr),i=new i(o,M),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Al,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=M),i}function F0(n,i,o,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,u),i.state!==n&&Al.enqueueReplaceState(i,i.state,null)}function Vu(n,i,o,u){var h=n.stateNode;h.props=o,h.state=n.memoizedState,h.refs={},Cu(n);var M=i.contextType;typeof M=="object"&&M!==null?h.context=Ai(M):(M=ni(i)?fs:On.current,h.context=qs(n,M)),h.state=n.memoizedState,M=i.getDerivedStateFromProps,typeof M=="function"&&(Bu(n,i,M,o),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&Al.enqueueReplaceState(h,h.state,null),_l(n,o,h,u),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function ia(n,i){try{var o="",u=i;do o+=ie(u),u=u.return;while(u);var h=o}catch(M){h=`
Error generating stack: `+M.message+`
`+M.stack}return{value:n,source:i,stack:h,digest:null}}function Hu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Gu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var M2=typeof WeakMap=="function"?WeakMap:Map;function z0(n,i,o){o=fr(-1,o),o.tag=3,o.payload={element:null};var u=i.value;return o.callback=function(){Il||(Il=!0,rd=u),Gu(n,i)},o}function O0(n,i,o){o=fr(-1,o),o.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var h=i.value;o.payload=function(){return u(h)},o.callback=function(){Gu(n,i)}}var M=n.stateNode;return M!==null&&typeof M.componentDidCatch=="function"&&(o.callback=function(){Gu(n,i),typeof u!="function"&&(Vr===null?Vr=new Set([this]):Vr.add(this));var P=i.stack;this.componentDidCatch(i.value,{componentStack:P!==null?P:""})}),o}function k0(n,i,o){var u=n.pingCache;if(u===null){u=n.pingCache=new M2;var h=new Set;u.set(i,h)}else h=u.get(i),h===void 0&&(h=new Set,u.set(i,h));h.has(o)||(h.add(o),n=U2.bind(null,n,i,o),i.then(n,n))}function B0(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function V0(n,i,o,u,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=fr(-1,1),i.tag=2,kr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var S2=T.ReactCurrentOwner,ii=!1;function Xn(n,i,o,u){i.child=n===null?o0(i,null,o,u):Qs(i,n.child,o,u)}function H0(n,i,o,u,h){o=o.render;var M=i.ref;return ta(i,h),u=Nu(n,i,o,u,M,h),o=Uu(),n!==null&&!ii?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,hr(n,i,h)):(on&&o&&vu(i),i.flags|=1,Xn(n,i,u,h),i.child)}function G0(n,i,o,u,h){if(n===null){var M=o.type;return typeof M=="function"&&!dd(M)&&M.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=M,W0(n,i,M,u,h)):(n=kl(o.type,null,u,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(M=n.child,(n.lanes&h)===0){var P=M.memoizedProps;if(o=o.compare,o=o!==null?o:Qa,o(P,u)&&n.ref===i.ref)return hr(n,i,h)}return i.flags|=1,n=Zr(M,u),n.ref=i.ref,n.return=i,i.child=n}function W0(n,i,o,u,h){if(n!==null){var M=n.memoizedProps;if(Qa(M,u)&&n.ref===i.ref)if(ii=!1,i.pendingProps=u=M,(n.lanes&h)!==0)(n.flags&131072)!==0&&(ii=!0);else return i.lanes=n.lanes,hr(n,i,h)}return Wu(n,i,o,u,h)}function Z0(n,i,o){var u=i.pendingProps,h=u.children,M=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},en(sa,mi),mi|=o;else{if((o&1073741824)===0)return n=M!==null?M.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,en(sa,mi),mi|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=M!==null?M.baseLanes:o,en(sa,mi),mi|=u}else M!==null?(u=M.baseLanes|o,i.memoizedState=null):u=o,en(sa,mi),mi|=u;return Xn(n,i,h,o),i.child}function j0(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Wu(n,i,o,u,h){var M=ni(o)?fs:On.current;return M=qs(i,M),ta(i,h),o=Nu(n,i,o,u,M,h),u=Uu(),n!==null&&!ii?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,hr(n,i,h)):(on&&u&&vu(i),i.flags|=1,Xn(n,i,o,h),i.child)}function X0(n,i,o,u,h){if(ni(o)){var M=!0;ul(i)}else M=!1;if(ta(i,h),i.stateNode===null)bl(n,i),U0(i,o,u),Vu(i,o,u,h),u=!0;else if(n===null){var P=i.stateNode,G=i.memoizedProps;P.props=G;var K=P.context,Se=o.contextType;typeof Se=="object"&&Se!==null?Se=Ai(Se):(Se=ni(o)?fs:On.current,Se=qs(i,Se));var Fe=o.getDerivedStateFromProps,ze=typeof Fe=="function"||typeof P.getSnapshotBeforeUpdate=="function";ze||typeof P.UNSAFE_componentWillReceiveProps!="function"&&typeof P.componentWillReceiveProps!="function"||(G!==u||K!==Se)&&F0(i,P,u,Se),Or=!1;var Ne=i.memoizedState;P.state=Ne,_l(i,u,P,h),K=i.memoizedState,G!==u||Ne!==K||ti.current||Or?(typeof Fe=="function"&&(Bu(i,o,Fe,u),K=i.memoizedState),(G=Or||N0(i,o,G,u,Ne,K,Se))?(ze||typeof P.UNSAFE_componentWillMount!="function"&&typeof P.componentWillMount!="function"||(typeof P.componentWillMount=="function"&&P.componentWillMount(),typeof P.UNSAFE_componentWillMount=="function"&&P.UNSAFE_componentWillMount()),typeof P.componentDidMount=="function"&&(i.flags|=4194308)):(typeof P.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=K),P.props=u,P.state=K,P.context=Se,u=G):(typeof P.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{P=i.stateNode,c0(n,i),G=i.memoizedProps,Se=i.type===i.elementType?G:ki(i.type,G),P.props=Se,ze=i.pendingProps,Ne=P.context,K=o.contextType,typeof K=="object"&&K!==null?K=Ai(K):(K=ni(o)?fs:On.current,K=qs(i,K));var et=o.getDerivedStateFromProps;(Fe=typeof et=="function"||typeof P.getSnapshotBeforeUpdate=="function")||typeof P.UNSAFE_componentWillReceiveProps!="function"&&typeof P.componentWillReceiveProps!="function"||(G!==ze||Ne!==K)&&F0(i,P,u,K),Or=!1,Ne=i.memoizedState,P.state=Ne,_l(i,u,P,h);var ct=i.memoizedState;G!==ze||Ne!==ct||ti.current||Or?(typeof et=="function"&&(Bu(i,o,et,u),ct=i.memoizedState),(Se=Or||N0(i,o,Se,u,Ne,ct,K)||!1)?(Fe||typeof P.UNSAFE_componentWillUpdate!="function"&&typeof P.componentWillUpdate!="function"||(typeof P.componentWillUpdate=="function"&&P.componentWillUpdate(u,ct,K),typeof P.UNSAFE_componentWillUpdate=="function"&&P.UNSAFE_componentWillUpdate(u,ct,K)),typeof P.componentDidUpdate=="function"&&(i.flags|=4),typeof P.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof P.componentDidUpdate!="function"||G===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=4),typeof P.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=ct),P.props=u,P.state=ct,P.context=K,u=Se):(typeof P.componentDidUpdate!="function"||G===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=4),typeof P.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=1024),u=!1)}return Zu(n,i,o,u,M,h)}function Zu(n,i,o,u,h,M){j0(n,i);var P=(i.flags&128)!==0;if(!u&&!P)return h&&Jh(i,o,!1),hr(n,i,M);u=i.stateNode,S2.current=i;var G=P&&typeof o.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&P?(i.child=Qs(i,n.child,null,M),i.child=Qs(i,null,G,M)):Xn(n,i,G,M),i.memoizedState=u.state,h&&Jh(i,o,!0),i.child}function Y0(n){var i=n.stateNode;i.pendingContext?$h(n,i.pendingContext,i.pendingContext!==i.context):i.context&&$h(n,i.context,!1),bu(n,i.containerInfo)}function q0(n,i,o,u,h){return Js(),Mu(h),i.flags|=256,Xn(n,i,o,u),i.child}var ju={dehydrated:null,treeContext:null,retryLane:0};function Xu(n){return{baseLanes:n,cachePool:null,transitions:null}}function $0(n,i,o){var u=i.pendingProps,h=un.current,M=!1,P=(i.flags&128)!==0,G;if((G=P)||(G=n!==null&&n.memoizedState===null?!1:(h&2)!==0),G?(M=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),en(un,h&1),n===null)return yu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(P=u.children,n=u.fallback,M?(u=i.mode,M=i.child,P={mode:"hidden",children:P},(u&1)===0&&M!==null?(M.childLanes=0,M.pendingProps=P):M=Bl(P,u,0,null),n=Ss(n,u,o,null),M.return=i,n.return=i,M.sibling=n,i.child=M,i.child.memoizedState=Xu(o),i.memoizedState=ju,n):Yu(i,P));if(h=n.memoizedState,h!==null&&(G=h.dehydrated,G!==null))return E2(n,i,P,u,G,h,o);if(M){M=u.fallback,P=i.mode,h=n.child,G=h.sibling;var K={mode:"hidden",children:u.children};return(P&1)===0&&i.child!==h?(u=i.child,u.childLanes=0,u.pendingProps=K,i.deletions=null):(u=Zr(h,K),u.subtreeFlags=h.subtreeFlags&14680064),G!==null?M=Zr(G,M):(M=Ss(M,P,o,null),M.flags|=2),M.return=i,u.return=i,u.sibling=M,i.child=u,u=M,M=i.child,P=n.child.memoizedState,P=P===null?Xu(o):{baseLanes:P.baseLanes|o,cachePool:null,transitions:P.transitions},M.memoizedState=P,M.childLanes=n.childLanes&~o,i.memoizedState=ju,u}return M=n.child,n=M.sibling,u=Zr(M,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=o),u.return=i,u.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=u,i.memoizedState=null,u}function Yu(n,i){return i=Bl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Cl(n,i,o,u){return u!==null&&Mu(u),Qs(i,n.child,null,o),n=Yu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function E2(n,i,o,u,h,M,P){if(o)return i.flags&256?(i.flags&=-257,u=Hu(Error(t(422))),Cl(n,i,P,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(M=u.fallback,h=i.mode,u=Bl({mode:"visible",children:u.children},h,0,null),M=Ss(M,h,P,null),M.flags|=2,u.return=i,M.return=i,u.sibling=M,i.child=u,(i.mode&1)!==0&&Qs(i,n.child,null,P),i.child.memoizedState=Xu(P),i.memoizedState=ju,M);if((i.mode&1)===0)return Cl(n,i,P,null);if(h.data==="$!"){if(u=h.nextSibling&&h.nextSibling.dataset,u)var G=u.dgst;return u=G,M=Error(t(419)),u=Hu(M,u,void 0),Cl(n,i,P,u)}if(G=(P&n.childLanes)!==0,ii||G){if(u=Pn,u!==null){switch(P&-P){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(u.suspendedLanes|P))!==0?0:h,h!==0&&h!==M.retryLane&&(M.retryLane=h,dr(n,h),Hi(u,n,h,-1))}return ud(),u=Hu(Error(t(421))),Cl(n,i,P,u)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=F2.bind(null,n),h._reactRetry=i,null):(n=M.treeContext,pi=Nr(h.nextSibling),hi=i,on=!0,Oi=null,n!==null&&(wi[Ti++]=cr,wi[Ti++]=ur,wi[Ti++]=hs,cr=n.id,ur=n.overflow,hs=i),i=Yu(i,u.children),i.flags|=4096,i)}function K0(n,i,o){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Tu(n.return,i,o)}function qu(n,i,o,u,h){var M=n.memoizedState;M===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:o,tailMode:h}:(M.isBackwards=i,M.rendering=null,M.renderingStartTime=0,M.last=u,M.tail=o,M.tailMode=h)}function J0(n,i,o){var u=i.pendingProps,h=u.revealOrder,M=u.tail;if(Xn(n,i,u.children,o),u=un.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&K0(n,o,i);else if(n.tag===19)K0(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(en(un,u),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(o=i.child,h=null;o!==null;)n=o.alternate,n!==null&&yl(n)===null&&(h=o),o=o.sibling;o=h,o===null?(h=i.child,i.child=null):(h=o.sibling,o.sibling=null),qu(i,!1,h,o,M);break;case"backwards":for(o=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&yl(n)===null){i.child=h;break}n=h.sibling,h.sibling=o,o=h,h=n}qu(i,!0,o,null,M);break;case"together":qu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function bl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function hr(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),xs|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=Zr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=Zr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function w2(n,i,o){switch(i.tag){case 3:Y0(i),Js();break;case 5:f0(i);break;case 1:ni(i.type)&&ul(i);break;case 4:bu(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,h=i.memoizedProps.value;en(gl,u._currentValue),u._currentValue=h;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(en(un,un.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?$0(n,i,o):(en(un,un.current&1),n=hr(n,i,o),n!==null?n.sibling:null);en(un,un.current&1);break;case 19:if(u=(o&i.childLanes)!==0,(n.flags&128)!==0){if(u)return J0(n,i,o);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),en(un,un.current),u)break;return null;case 22:case 23:return i.lanes=0,Z0(n,i,o)}return hr(n,i,o)}var Q0,$u,ep,tp;Q0=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},$u=function(){},ep=function(n,i,o,u){var h=n.memoizedProps;if(h!==u){n=i.stateNode,gs(tr.current);var M=null;switch(o){case"input":h=Y(n,h),u=Y(n,u),M=[];break;case"select":h=q({},h,{value:void 0}),u=q({},u,{value:void 0}),M=[];break;case"textarea":h=C(n,h),u=C(n,u),M=[];break;default:typeof h.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=ol)}ot(o,u);var P;o=null;for(Se in h)if(!u.hasOwnProperty(Se)&&h.hasOwnProperty(Se)&&h[Se]!=null)if(Se==="style"){var G=h[Se];for(P in G)G.hasOwnProperty(P)&&(o||(o={}),o[P]="")}else Se!=="dangerouslySetInnerHTML"&&Se!=="children"&&Se!=="suppressContentEditableWarning"&&Se!=="suppressHydrationWarning"&&Se!=="autoFocus"&&(a.hasOwnProperty(Se)?M||(M=[]):(M=M||[]).push(Se,null));for(Se in u){var K=u[Se];if(G=h!=null?h[Se]:void 0,u.hasOwnProperty(Se)&&K!==G&&(K!=null||G!=null))if(Se==="style")if(G){for(P in G)!G.hasOwnProperty(P)||K&&K.hasOwnProperty(P)||(o||(o={}),o[P]="");for(P in K)K.hasOwnProperty(P)&&G[P]!==K[P]&&(o||(o={}),o[P]=K[P])}else o||(M||(M=[]),M.push(Se,o)),o=K;else Se==="dangerouslySetInnerHTML"?(K=K?K.__html:void 0,G=G?G.__html:void 0,K!=null&&G!==K&&(M=M||[]).push(Se,K)):Se==="children"?typeof K!="string"&&typeof K!="number"||(M=M||[]).push(Se,""+K):Se!=="suppressContentEditableWarning"&&Se!=="suppressHydrationWarning"&&(a.hasOwnProperty(Se)?(K!=null&&Se==="onScroll"&&rn("scroll",n),M||G===K||(M=[])):(M=M||[]).push(Se,K))}o&&(M=M||[]).push("style",o);var Se=M;(i.updateQueue=Se)&&(i.flags|=4)}},tp=function(n,i,o,u){o!==u&&(i.flags|=4)};function mo(n,i){if(!on)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var u=null;o!==null;)o.alternate!==null&&(u=o),o=o.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Bn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,u=0;if(i)for(var h=n.child;h!==null;)o|=h.lanes|h.childLanes,u|=h.subtreeFlags&14680064,u|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)o|=h.lanes|h.childLanes,u|=h.subtreeFlags,u|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=u,n.childLanes=o,i}function T2(n,i,o){var u=i.pendingProps;switch(xu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bn(i),null;case 1:return ni(i.type)&&cl(),Bn(i),null;case 3:return u=i.stateNode,na(),sn(ti),sn(On),Lu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(pl(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Oi!==null&&(od(Oi),Oi=null))),$u(n,i),Bn(i),null;case 5:Ru(i);var h=gs(co.current);if(o=i.type,n!==null&&i.stateNode!=null)ep(n,i,o,u,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return Bn(i),null}if(n=gs(tr.current),pl(i)){u=i.stateNode,o=i.type;var M=i.memoizedProps;switch(u[er]=i,u[ro]=M,n=(i.mode&1)!==0,o){case"dialog":rn("cancel",u),rn("close",u);break;case"iframe":case"object":case"embed":rn("load",u);break;case"video":case"audio":for(h=0;h<to.length;h++)rn(to[h],u);break;case"source":rn("error",u);break;case"img":case"image":case"link":rn("error",u),rn("load",u);break;case"details":rn("toggle",u);break;case"input":it(u,M),rn("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!M.multiple},rn("invalid",u);break;case"textarea":ee(u,M),rn("invalid",u)}ot(o,M),h=null;for(var P in M)if(M.hasOwnProperty(P)){var G=M[P];P==="children"?typeof G=="string"?u.textContent!==G&&(M.suppressHydrationWarning!==!0&&al(u.textContent,G,n),h=["children",G]):typeof G=="number"&&u.textContent!==""+G&&(M.suppressHydrationWarning!==!0&&al(u.textContent,G,n),h=["children",""+G]):a.hasOwnProperty(P)&&G!=null&&P==="onScroll"&&rn("scroll",u)}switch(o){case"input":Le(u),ye(u,M,!0);break;case"textarea":Le(u),le(u);break;case"select":case"option":break;default:typeof M.onClick=="function"&&(u.onclick=ol)}u=h,i.updateQueue=u,u!==null&&(i.flags|=4)}else{P=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=P.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=P.createElement(o,{is:u.is}):(n=P.createElement(o),o==="select"&&(P=n,u.multiple?P.multiple=!0:u.size&&(P.size=u.size))):n=P.createElementNS(n,o),n[er]=i,n[ro]=u,Q0(n,i,!1,!1),i.stateNode=n;e:{switch(P=rt(o,u),o){case"dialog":rn("cancel",n),rn("close",n),h=u;break;case"iframe":case"object":case"embed":rn("load",n),h=u;break;case"video":case"audio":for(h=0;h<to.length;h++)rn(to[h],n);h=u;break;case"source":rn("error",n),h=u;break;case"img":case"image":case"link":rn("error",n),rn("load",n),h=u;break;case"details":rn("toggle",n),h=u;break;case"input":it(n,u),h=Y(n,u),rn("invalid",n);break;case"option":h=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},h=q({},u,{value:void 0}),rn("invalid",n);break;case"textarea":ee(n,u),h=C(n,u),rn("invalid",n);break;default:h=u}ot(o,h),G=h;for(M in G)if(G.hasOwnProperty(M)){var K=G[M];M==="style"?Je(n,K):M==="dangerouslySetInnerHTML"?(K=K?K.__html:void 0,K!=null&&Ee(n,K)):M==="children"?typeof K=="string"?(o!=="textarea"||K!=="")&&Ye(n,K):typeof K=="number"&&Ye(n,""+K):M!=="suppressContentEditableWarning"&&M!=="suppressHydrationWarning"&&M!=="autoFocus"&&(a.hasOwnProperty(M)?K!=null&&M==="onScroll"&&rn("scroll",n):K!=null&&A(n,M,K,P))}switch(o){case"input":Le(n),ye(n,u,!1);break;case"textarea":Le(n),le(n);break;case"option":u.value!=null&&n.setAttribute("value",""+$(u.value));break;case"select":n.multiple=!!u.multiple,M=u.value,M!=null?U(n,!!u.multiple,M,!1):u.defaultValue!=null&&U(n,!!u.multiple,u.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=ol)}switch(o){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Bn(i),null;case 6:if(n&&i.stateNode!=null)tp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(o=gs(co.current),gs(tr.current),pl(i)){if(u=i.stateNode,o=i.memoizedProps,u[er]=i,(M=u.nodeValue!==o)&&(n=hi,n!==null))switch(n.tag){case 3:al(u.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&al(u.nodeValue,o,(n.mode&1)!==0)}M&&(i.flags|=4)}else u=(o.nodeType===9?o:o.ownerDocument).createTextNode(u),u[er]=i,i.stateNode=u}return Bn(i),null;case 13:if(sn(un),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(on&&pi!==null&&(i.mode&1)!==0&&(i.flags&128)===0)r0(),Js(),i.flags|=98560,M=!1;else if(M=pl(i),u!==null&&u.dehydrated!==null){if(n===null){if(!M)throw Error(t(318));if(M=i.memoizedState,M=M!==null?M.dehydrated:null,!M)throw Error(t(317));M[er]=i}else Js(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Bn(i),M=!1}else Oi!==null&&(od(Oi),Oi=null),M=!0;if(!M)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(un.current&1)!==0?Tn===0&&(Tn=3):ud())),i.updateQueue!==null&&(i.flags|=4),Bn(i),null);case 4:return na(),$u(n,i),n===null&&no(i.stateNode.containerInfo),Bn(i),null;case 10:return wu(i.type._context),Bn(i),null;case 17:return ni(i.type)&&cl(),Bn(i),null;case 19:if(sn(un),M=i.memoizedState,M===null)return Bn(i),null;if(u=(i.flags&128)!==0,P=M.rendering,P===null)if(u)mo(M,!1);else{if(Tn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(P=yl(n),P!==null){for(i.flags|=128,mo(M,!1),u=P.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=o,o=i.child;o!==null;)M=o,n=u,M.flags&=14680066,P=M.alternate,P===null?(M.childLanes=0,M.lanes=n,M.child=null,M.subtreeFlags=0,M.memoizedProps=null,M.memoizedState=null,M.updateQueue=null,M.dependencies=null,M.stateNode=null):(M.childLanes=P.childLanes,M.lanes=P.lanes,M.child=P.child,M.subtreeFlags=0,M.deletions=null,M.memoizedProps=P.memoizedProps,M.memoizedState=P.memoizedState,M.updateQueue=P.updateQueue,M.type=P.type,n=P.dependencies,M.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return en(un,un.current&1|2),i.child}n=n.sibling}M.tail!==null&&ke()>aa&&(i.flags|=128,u=!0,mo(M,!1),i.lanes=4194304)}else{if(!u)if(n=yl(P),n!==null){if(i.flags|=128,u=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),mo(M,!0),M.tail===null&&M.tailMode==="hidden"&&!P.alternate&&!on)return Bn(i),null}else 2*ke()-M.renderingStartTime>aa&&o!==1073741824&&(i.flags|=128,u=!0,mo(M,!1),i.lanes=4194304);M.isBackwards?(P.sibling=i.child,i.child=P):(o=M.last,o!==null?o.sibling=P:i.child=P,M.last=P)}return M.tail!==null?(i=M.tail,M.rendering=i,M.tail=i.sibling,M.renderingStartTime=ke(),i.sibling=null,o=un.current,en(un,u?o&1|2:o&1),i):(Bn(i),null);case 22:case 23:return cd(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(mi&1073741824)!==0&&(Bn(i),i.subtreeFlags&6&&(i.flags|=8192)):Bn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function A2(n,i){switch(xu(i),i.tag){case 1:return ni(i.type)&&cl(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return na(),sn(ti),sn(On),Lu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Ru(i),null;case 13:if(sn(un),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Js()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return sn(un),null;case 4:return na(),null;case 10:return wu(i.type._context),null;case 22:case 23:return cd(),null;case 24:return null;default:return null}}var Rl=!1,Vn=!1,C2=typeof WeakSet=="function"?WeakSet:Set,at=null;function ra(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(u){pn(n,i,u)}else o.current=null}function Ku(n,i,o){try{o()}catch(u){pn(n,i,u)}}var np=!1;function b2(n,i){if(cu=Ei,n=Nh(),tu(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var h=u.anchorOffset,M=u.focusNode;u=u.focusOffset;try{o.nodeType,M.nodeType}catch{o=null;break e}var P=0,G=-1,K=-1,Se=0,Fe=0,ze=n,Ne=null;t:for(;;){for(var et;ze!==o||h!==0&&ze.nodeType!==3||(G=P+h),ze!==M||u!==0&&ze.nodeType!==3||(K=P+u),ze.nodeType===3&&(P+=ze.nodeValue.length),(et=ze.firstChild)!==null;)Ne=ze,ze=et;for(;;){if(ze===n)break t;if(Ne===o&&++Se===h&&(G=P),Ne===M&&++Fe===u&&(K=P),(et=ze.nextSibling)!==null)break;ze=Ne,Ne=ze.parentNode}ze=et}o=G===-1||K===-1?null:{start:G,end:K}}else o=null}o=o||{start:0,end:0}}else o=null;for(uu={focusedElem:n,selectionRange:o},Ei=!1,at=i;at!==null;)if(i=at,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,at=n;else for(;at!==null;){i=at;try{var ct=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ct!==null){var ft=ct.memoizedProps,xn=ct.memoizedState,me=i.stateNode,te=me.getSnapshotBeforeUpdate(i.elementType===i.type?ft:ki(i.type,ft),xn);me.__reactInternalSnapshotBeforeUpdate=te}break;case 3:var xe=i.stateNode.containerInfo;xe.nodeType===1?xe.textContent="":xe.nodeType===9&&xe.documentElement&&xe.removeChild(xe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(He){pn(i,i.return,He)}if(n=i.sibling,n!==null){n.return=i.return,at=n;break}at=i.return}return ct=np,np=!1,ct}function go(n,i,o){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var h=u=u.next;do{if((h.tag&n)===n){var M=h.destroy;h.destroy=void 0,M!==void 0&&Ku(i,o,M)}h=h.next}while(h!==u)}}function Pl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var u=o.create;o.destroy=u()}o=o.next}while(o!==i)}}function Ju(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function ip(n){var i=n.alternate;i!==null&&(n.alternate=null,ip(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[er],delete i[ro],delete i[pu],delete i[u2],delete i[d2])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function rp(n){return n.tag===5||n.tag===3||n.tag===4}function sp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||rp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Qu(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=ol));else if(u!==4&&(n=n.child,n!==null))for(Qu(n,i,o),n=n.sibling;n!==null;)Qu(n,i,o),n=n.sibling}function ed(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(ed(n,i,o),n=n.sibling;n!==null;)ed(n,i,o),n=n.sibling}var Un=null,Bi=!1;function Br(n,i,o){for(o=o.child;o!==null;)ap(n,i,o),o=o.sibling}function ap(n,i,o){if(Ct&&typeof Ct.onCommitFiberUnmount=="function")try{Ct.onCommitFiberUnmount(Nt,o)}catch{}switch(o.tag){case 5:Vn||ra(o,i);case 6:var u=Un,h=Bi;Un=null,Br(n,i,o),Un=u,Bi=h,Un!==null&&(Bi?(n=Un,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):Un.removeChild(o.stateNode));break;case 18:Un!==null&&(Bi?(n=Un,o=o.stateNode,n.nodeType===8?hu(n.parentNode,o):n.nodeType===1&&hu(n,o),Ft(n)):hu(Un,o.stateNode));break;case 4:u=Un,h=Bi,Un=o.stateNode.containerInfo,Bi=!0,Br(n,i,o),Un=u,Bi=h;break;case 0:case 11:case 14:case 15:if(!Vn&&(u=o.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){h=u=u.next;do{var M=h,P=M.destroy;M=M.tag,P!==void 0&&((M&2)!==0||(M&4)!==0)&&Ku(o,i,P),h=h.next}while(h!==u)}Br(n,i,o);break;case 1:if(!Vn&&(ra(o,i),u=o.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=o.memoizedProps,u.state=o.memoizedState,u.componentWillUnmount()}catch(G){pn(o,i,G)}Br(n,i,o);break;case 21:Br(n,i,o);break;case 22:o.mode&1?(Vn=(u=Vn)||o.memoizedState!==null,Br(n,i,o),Vn=u):Br(n,i,o);break;default:Br(n,i,o)}}function op(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new C2),i.forEach(function(u){var h=z2.bind(null,n,u);o.has(u)||(o.add(u),u.then(h,h))})}}function Vi(n,i){var o=i.deletions;if(o!==null)for(var u=0;u<o.length;u++){var h=o[u];try{var M=n,P=i,G=P;e:for(;G!==null;){switch(G.tag){case 5:Un=G.stateNode,Bi=!1;break e;case 3:Un=G.stateNode.containerInfo,Bi=!0;break e;case 4:Un=G.stateNode.containerInfo,Bi=!0;break e}G=G.return}if(Un===null)throw Error(t(160));ap(M,P,h),Un=null,Bi=!1;var K=h.alternate;K!==null&&(K.return=null),h.return=null}catch(Se){pn(h,i,Se)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)lp(i,n),i=i.sibling}function lp(n,i){var o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Vi(i,n),ir(n),u&4){try{go(3,n,n.return),Pl(3,n)}catch(ft){pn(n,n.return,ft)}try{go(5,n,n.return)}catch(ft){pn(n,n.return,ft)}}break;case 1:Vi(i,n),ir(n),u&512&&o!==null&&ra(o,o.return);break;case 5:if(Vi(i,n),ir(n),u&512&&o!==null&&ra(o,o.return),n.flags&32){var h=n.stateNode;try{Ye(h,"")}catch(ft){pn(n,n.return,ft)}}if(u&4&&(h=n.stateNode,h!=null)){var M=n.memoizedProps,P=o!==null?o.memoizedProps:M,G=n.type,K=n.updateQueue;if(n.updateQueue=null,K!==null)try{G==="input"&&M.type==="radio"&&M.name!=null&&Ze(h,M),rt(G,P);var Se=rt(G,M);for(P=0;P<K.length;P+=2){var Fe=K[P],ze=K[P+1];Fe==="style"?Je(h,ze):Fe==="dangerouslySetInnerHTML"?Ee(h,ze):Fe==="children"?Ye(h,ze):A(h,Fe,ze,Se)}switch(G){case"input":Ie(h,M);break;case"textarea":he(h,M);break;case"select":var Ne=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!M.multiple;var et=M.value;et!=null?U(h,!!M.multiple,et,!1):Ne!==!!M.multiple&&(M.defaultValue!=null?U(h,!!M.multiple,M.defaultValue,!0):U(h,!!M.multiple,M.multiple?[]:"",!1))}h[ro]=M}catch(ft){pn(n,n.return,ft)}}break;case 6:if(Vi(i,n),ir(n),u&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,M=n.memoizedProps;try{h.nodeValue=M}catch(ft){pn(n,n.return,ft)}}break;case 3:if(Vi(i,n),ir(n),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Ft(i.containerInfo)}catch(ft){pn(n,n.return,ft)}break;case 4:Vi(i,n),ir(n);break;case 13:Vi(i,n),ir(n),h=n.child,h.flags&8192&&(M=h.memoizedState!==null,h.stateNode.isHidden=M,!M||h.alternate!==null&&h.alternate.memoizedState!==null||(id=ke())),u&4&&op(n);break;case 22:if(Fe=o!==null&&o.memoizedState!==null,n.mode&1?(Vn=(Se=Vn)||Fe,Vi(i,n),Vn=Se):Vi(i,n),ir(n),u&8192){if(Se=n.memoizedState!==null,(n.stateNode.isHidden=Se)&&!Fe&&(n.mode&1)!==0)for(at=n,Fe=n.child;Fe!==null;){for(ze=at=Fe;at!==null;){switch(Ne=at,et=Ne.child,Ne.tag){case 0:case 11:case 14:case 15:go(4,Ne,Ne.return);break;case 1:ra(Ne,Ne.return);var ct=Ne.stateNode;if(typeof ct.componentWillUnmount=="function"){u=Ne,o=Ne.return;try{i=u,ct.props=i.memoizedProps,ct.state=i.memoizedState,ct.componentWillUnmount()}catch(ft){pn(u,o,ft)}}break;case 5:ra(Ne,Ne.return);break;case 22:if(Ne.memoizedState!==null){dp(ze);continue}}et!==null?(et.return=Ne,at=et):dp(ze)}Fe=Fe.sibling}e:for(Fe=null,ze=n;;){if(ze.tag===5){if(Fe===null){Fe=ze;try{h=ze.stateNode,Se?(M=h.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none"):(G=ze.stateNode,K=ze.memoizedProps.style,P=K!=null&&K.hasOwnProperty("display")?K.display:null,G.style.display=tt("display",P))}catch(ft){pn(n,n.return,ft)}}}else if(ze.tag===6){if(Fe===null)try{ze.stateNode.nodeValue=Se?"":ze.memoizedProps}catch(ft){pn(n,n.return,ft)}}else if((ze.tag!==22&&ze.tag!==23||ze.memoizedState===null||ze===n)&&ze.child!==null){ze.child.return=ze,ze=ze.child;continue}if(ze===n)break e;for(;ze.sibling===null;){if(ze.return===null||ze.return===n)break e;Fe===ze&&(Fe=null),ze=ze.return}Fe===ze&&(Fe=null),ze.sibling.return=ze.return,ze=ze.sibling}}break;case 19:Vi(i,n),ir(n),u&4&&op(n);break;case 21:break;default:Vi(i,n),ir(n)}}function ir(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(rp(o)){var u=o;break e}o=o.return}throw Error(t(160))}switch(u.tag){case 5:var h=u.stateNode;u.flags&32&&(Ye(h,""),u.flags&=-33);var M=sp(n);ed(n,M,h);break;case 3:case 4:var P=u.stateNode.containerInfo,G=sp(n);Qu(n,G,P);break;default:throw Error(t(161))}}catch(K){pn(n,n.return,K)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function R2(n,i,o){at=n,cp(n)}function cp(n,i,o){for(var u=(n.mode&1)!==0;at!==null;){var h=at,M=h.child;if(h.tag===22&&u){var P=h.memoizedState!==null||Rl;if(!P){var G=h.alternate,K=G!==null&&G.memoizedState!==null||Vn;G=Rl;var Se=Vn;if(Rl=P,(Vn=K)&&!Se)for(at=h;at!==null;)P=at,K=P.child,P.tag===22&&P.memoizedState!==null?fp(h):K!==null?(K.return=P,at=K):fp(h);for(;M!==null;)at=M,cp(M),M=M.sibling;at=h,Rl=G,Vn=Se}up(n)}else(h.subtreeFlags&8772)!==0&&M!==null?(M.return=h,at=M):up(n)}}function up(n){for(;at!==null;){var i=at;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Vn||Pl(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!Vn)if(o===null)u.componentDidMount();else{var h=i.elementType===i.type?o.memoizedProps:ki(i.type,o.memoizedProps);u.componentDidUpdate(h,o.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var M=i.updateQueue;M!==null&&d0(i,M,u);break;case 3:var P=i.updateQueue;if(P!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}d0(i,P,o)}break;case 5:var G=i.stateNode;if(o===null&&i.flags&4){o=G;var K=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":K.autoFocus&&o.focus();break;case"img":K.src&&(o.src=K.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var Se=i.alternate;if(Se!==null){var Fe=Se.memoizedState;if(Fe!==null){var ze=Fe.dehydrated;ze!==null&&Ft(ze)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Vn||i.flags&512&&Ju(i)}catch(Ne){pn(i,i.return,Ne)}}if(i===n){at=null;break}if(o=i.sibling,o!==null){o.return=i.return,at=o;break}at=i.return}}function dp(n){for(;at!==null;){var i=at;if(i===n){at=null;break}var o=i.sibling;if(o!==null){o.return=i.return,at=o;break}at=i.return}}function fp(n){for(;at!==null;){var i=at;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Pl(4,i)}catch(K){pn(i,o,K)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var h=i.return;try{u.componentDidMount()}catch(K){pn(i,h,K)}}var M=i.return;try{Ju(i)}catch(K){pn(i,M,K)}break;case 5:var P=i.return;try{Ju(i)}catch(K){pn(i,P,K)}}}catch(K){pn(i,i.return,K)}if(i===n){at=null;break}var G=i.sibling;if(G!==null){G.return=i.return,at=G;break}at=i.return}}var P2=Math.ceil,Ll=T.ReactCurrentDispatcher,td=T.ReactCurrentOwner,bi=T.ReactCurrentBatchConfig,Ht=0,Pn=null,Mn=null,Fn=0,mi=0,sa=Ur(0),Tn=0,vo=null,xs=0,Dl=0,nd=0,xo=null,ri=null,id=0,aa=1/0,pr=null,Il=!1,rd=null,Vr=null,Nl=!1,Hr=null,Ul=0,_o=0,sd=null,Fl=-1,zl=0;function Yn(){return(Ht&6)!==0?ke():Fl!==-1?Fl:Fl=ke()}function Gr(n){return(n.mode&1)===0?1:(Ht&2)!==0&&Fn!==0?Fn&-Fn:h2.transition!==null?(zl===0&&(zl=Jt()),zl):(n=Ut,n!==0||(n=window.event,n=n===void 0?16:$o(n.type)),n)}function Hi(n,i,o,u){if(50<_o)throw _o=0,sd=null,Error(t(185));Yt(n,o,u),((Ht&2)===0||n!==Pn)&&(n===Pn&&((Ht&2)===0&&(Dl|=o),Tn===4&&Wr(n,Fn)),si(n,u),o===1&&Ht===0&&(i.mode&1)===0&&(aa=ke()+500,dl&&zr()))}function si(n,i){var o=n.callbackNode;bt(n,i);var u=Lt(n,n===Pn?Fn:0);if(u===0)o!==null&&Me(o),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(o!=null&&Me(o),i===1)n.tag===0?f2(pp.bind(null,n)):Qh(pp.bind(null,n)),l2(function(){(Ht&6)===0&&zr()}),o=null;else{switch(Dr(u)){case 1:o=lt;break;case 4:o=Mt;break;case 16:o=Et;break;case 536870912:o=It;break;default:o=Et}o=Sp(o,hp.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function hp(n,i){if(Fl=-1,zl=0,(Ht&6)!==0)throw Error(t(327));var o=n.callbackNode;if(oa()&&n.callbackNode!==o)return null;var u=Lt(n,n===Pn?Fn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=Ol(n,u);else{i=u;var h=Ht;Ht|=2;var M=gp();(Pn!==n||Fn!==i)&&(pr=null,aa=ke()+500,ys(n,i));do try{I2();break}catch(G){mp(n,G)}while(!0);Eu(),Ll.current=M,Ht=h,Mn!==null?i=0:(Pn=null,Fn=0,i=Tn)}if(i!==0){if(i===2&&(h=kt(n),h!==0&&(u=h,i=ad(n,h))),i===1)throw o=vo,ys(n,0),Wr(n,u),si(n,ke()),o;if(i===6)Wr(n,u);else{if(h=n.current.alternate,(u&30)===0&&!L2(h)&&(i=Ol(n,u),i===2&&(M=kt(n),M!==0&&(u=M,i=ad(n,M))),i===1))throw o=vo,ys(n,0),Wr(n,u),si(n,ke()),o;switch(n.finishedWork=h,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Ms(n,ri,pr);break;case 3:if(Wr(n,u),(u&130023424)===u&&(i=id+500-ke(),10<i)){if(Lt(n,0)!==0)break;if(h=n.suspendedLanes,(h&u)!==u){Yn(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=fu(Ms.bind(null,n,ri,pr),i);break}Ms(n,ri,pr);break;case 4:if(Wr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,h=-1;0<u;){var P=31-St(u);M=1<<P,P=i[P],P>h&&(h=P),u&=~M}if(u=h,u=ke()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*P2(u/1960))-u,10<u){n.timeoutHandle=fu(Ms.bind(null,n,ri,pr),u);break}Ms(n,ri,pr);break;case 5:Ms(n,ri,pr);break;default:throw Error(t(329))}}}return si(n,ke()),n.callbackNode===o?hp.bind(null,n):null}function ad(n,i){var o=xo;return n.current.memoizedState.isDehydrated&&(ys(n,i).flags|=256),n=Ol(n,i),n!==2&&(i=ri,ri=o,i!==null&&od(i)),n}function od(n){ri===null?ri=n:ri.push.apply(ri,n)}function L2(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var u=0;u<o.length;u++){var h=o[u],M=h.getSnapshot;h=h.value;try{if(!zi(M(),h))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Wr(n,i){for(i&=~nd,i&=~Dl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-St(i),u=1<<o;n[o]=-1,i&=~u}}function pp(n){if((Ht&6)!==0)throw Error(t(327));oa();var i=Lt(n,0);if((i&1)===0)return si(n,ke()),null;var o=Ol(n,i);if(n.tag!==0&&o===2){var u=kt(n);u!==0&&(i=u,o=ad(n,u))}if(o===1)throw o=vo,ys(n,0),Wr(n,i),si(n,ke()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Ms(n,ri,pr),si(n,ke()),null}function ld(n,i){var o=Ht;Ht|=1;try{return n(i)}finally{Ht=o,Ht===0&&(aa=ke()+500,dl&&zr())}}function _s(n){Hr!==null&&Hr.tag===0&&(Ht&6)===0&&oa();var i=Ht;Ht|=1;var o=bi.transition,u=Ut;try{if(bi.transition=null,Ut=1,n)return n()}finally{Ut=u,bi.transition=o,Ht=i,(Ht&6)===0&&zr()}}function cd(){mi=sa.current,sn(sa)}function ys(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,o2(o)),Mn!==null)for(o=Mn.return;o!==null;){var u=o;switch(xu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&cl();break;case 3:na(),sn(ti),sn(On),Lu();break;case 5:Ru(u);break;case 4:na();break;case 13:sn(un);break;case 19:sn(un);break;case 10:wu(u.type._context);break;case 22:case 23:cd()}o=o.return}if(Pn=n,Mn=n=Zr(n.current,null),Fn=mi=i,Tn=0,vo=null,nd=Dl=xs=0,ri=xo=null,ms!==null){for(i=0;i<ms.length;i++)if(o=ms[i],u=o.interleaved,u!==null){o.interleaved=null;var h=u.next,M=o.pending;if(M!==null){var P=M.next;M.next=h,u.next=P}o.pending=u}ms=null}return n}function mp(n,i){do{var o=Mn;try{if(Eu(),Ml.current=Tl,Sl){for(var u=dn.memoizedState;u!==null;){var h=u.queue;h!==null&&(h.pending=null),u=u.next}Sl=!1}if(vs=0,Rn=wn=dn=null,uo=!1,fo=0,td.current=null,o===null||o.return===null){Tn=1,vo=i,Mn=null;break}e:{var M=n,P=o.return,G=o,K=i;if(i=Fn,G.flags|=32768,K!==null&&typeof K=="object"&&typeof K.then=="function"){var Se=K,Fe=G,ze=Fe.tag;if((Fe.mode&1)===0&&(ze===0||ze===11||ze===15)){var Ne=Fe.alternate;Ne?(Fe.updateQueue=Ne.updateQueue,Fe.memoizedState=Ne.memoizedState,Fe.lanes=Ne.lanes):(Fe.updateQueue=null,Fe.memoizedState=null)}var et=B0(P);if(et!==null){et.flags&=-257,V0(et,P,G,M,i),et.mode&1&&k0(M,Se,i),i=et,K=Se;var ct=i.updateQueue;if(ct===null){var ft=new Set;ft.add(K),i.updateQueue=ft}else ct.add(K);break e}else{if((i&1)===0){k0(M,Se,i),ud();break e}K=Error(t(426))}}else if(on&&G.mode&1){var xn=B0(P);if(xn!==null){(xn.flags&65536)===0&&(xn.flags|=256),V0(xn,P,G,M,i),Mu(ia(K,G));break e}}M=K=ia(K,G),Tn!==4&&(Tn=2),xo===null?xo=[M]:xo.push(M),M=P;do{switch(M.tag){case 3:M.flags|=65536,i&=-i,M.lanes|=i;var me=z0(M,K,i);u0(M,me);break e;case 1:G=K;var te=M.type,xe=M.stateNode;if((M.flags&128)===0&&(typeof te.getDerivedStateFromError=="function"||xe!==null&&typeof xe.componentDidCatch=="function"&&(Vr===null||!Vr.has(xe)))){M.flags|=65536,i&=-i,M.lanes|=i;var He=O0(M,G,i);u0(M,He);break e}}M=M.return}while(M!==null)}xp(o)}catch(mt){i=mt,Mn===o&&o!==null&&(Mn=o=o.return);continue}break}while(!0)}function gp(){var n=Ll.current;return Ll.current=Tl,n===null?Tl:n}function ud(){(Tn===0||Tn===3||Tn===2)&&(Tn=4),Pn===null||(xs&268435455)===0&&(Dl&268435455)===0||Wr(Pn,Fn)}function Ol(n,i){var o=Ht;Ht|=2;var u=gp();(Pn!==n||Fn!==i)&&(pr=null,ys(n,i));do try{D2();break}catch(h){mp(n,h)}while(!0);if(Eu(),Ht=o,Ll.current=u,Mn!==null)throw Error(t(261));return Pn=null,Fn=0,Tn}function D2(){for(;Mn!==null;)vp(Mn)}function I2(){for(;Mn!==null&&!oe();)vp(Mn)}function vp(n){var i=Mp(n.alternate,n,mi);n.memoizedProps=n.pendingProps,i===null?xp(n):Mn=i,td.current=null}function xp(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=T2(o,i,mi),o!==null){Mn=o;return}}else{if(o=A2(o,i),o!==null){o.flags&=32767,Mn=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Tn=6,Mn=null;return}}if(i=i.sibling,i!==null){Mn=i;return}Mn=i=n}while(i!==null);Tn===0&&(Tn=5)}function Ms(n,i,o){var u=Ut,h=bi.transition;try{bi.transition=null,Ut=1,N2(n,i,o,u)}finally{bi.transition=h,Ut=u}return null}function N2(n,i,o,u){do oa();while(Hr!==null);if((Ht&6)!==0)throw Error(t(327));o=n.finishedWork;var h=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var M=o.lanes|o.childLanes;if(ei(n,M),n===Pn&&(Mn=Pn=null,Fn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Nl||(Nl=!0,Sp(Et,function(){return oa(),null})),M=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||M){M=bi.transition,bi.transition=null;var P=Ut;Ut=1;var G=Ht;Ht|=4,td.current=null,b2(n,o),lp(o,n),e2(uu),Ei=!!cu,uu=cu=null,n.current=o,R2(o),Ve(),Ht=G,Ut=P,bi.transition=M}else n.current=o;if(Nl&&(Nl=!1,Hr=n,Ul=h),M=n.pendingLanes,M===0&&(Vr=null),jt(o.stateNode),si(n,ke()),i!==null)for(u=n.onRecoverableError,o=0;o<i.length;o++)h=i[o],u(h.value,{componentStack:h.stack,digest:h.digest});if(Il)throw Il=!1,n=rd,rd=null,n;return(Ul&1)!==0&&n.tag!==0&&oa(),M=n.pendingLanes,(M&1)!==0?n===sd?_o++:(_o=0,sd=n):_o=0,zr(),null}function oa(){if(Hr!==null){var n=Dr(Ul),i=bi.transition,o=Ut;try{if(bi.transition=null,Ut=16>n?16:n,Hr===null)var u=!1;else{if(n=Hr,Hr=null,Ul=0,(Ht&6)!==0)throw Error(t(331));var h=Ht;for(Ht|=4,at=n.current;at!==null;){var M=at,P=M.child;if((at.flags&16)!==0){var G=M.deletions;if(G!==null){for(var K=0;K<G.length;K++){var Se=G[K];for(at=Se;at!==null;){var Fe=at;switch(Fe.tag){case 0:case 11:case 15:go(8,Fe,M)}var ze=Fe.child;if(ze!==null)ze.return=Fe,at=ze;else for(;at!==null;){Fe=at;var Ne=Fe.sibling,et=Fe.return;if(ip(Fe),Fe===Se){at=null;break}if(Ne!==null){Ne.return=et,at=Ne;break}at=et}}}var ct=M.alternate;if(ct!==null){var ft=ct.child;if(ft!==null){ct.child=null;do{var xn=ft.sibling;ft.sibling=null,ft=xn}while(ft!==null)}}at=M}}if((M.subtreeFlags&2064)!==0&&P!==null)P.return=M,at=P;else e:for(;at!==null;){if(M=at,(M.flags&2048)!==0)switch(M.tag){case 0:case 11:case 15:go(9,M,M.return)}var me=M.sibling;if(me!==null){me.return=M.return,at=me;break e}at=M.return}}var te=n.current;for(at=te;at!==null;){P=at;var xe=P.child;if((P.subtreeFlags&2064)!==0&&xe!==null)xe.return=P,at=xe;else e:for(P=te;at!==null;){if(G=at,(G.flags&2048)!==0)try{switch(G.tag){case 0:case 11:case 15:Pl(9,G)}}catch(mt){pn(G,G.return,mt)}if(G===P){at=null;break e}var He=G.sibling;if(He!==null){He.return=G.return,at=He;break e}at=G.return}}if(Ht=h,zr(),Ct&&typeof Ct.onPostCommitFiberRoot=="function")try{Ct.onPostCommitFiberRoot(Nt,n)}catch{}u=!0}return u}finally{Ut=o,bi.transition=i}}return!1}function _p(n,i,o){i=ia(o,i),i=z0(n,i,1),n=kr(n,i,1),i=Yn(),n!==null&&(Yt(n,1,i),si(n,i))}function pn(n,i,o){if(n.tag===3)_p(n,n,o);else for(;i!==null;){if(i.tag===3){_p(i,n,o);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Vr===null||!Vr.has(u))){n=ia(o,n),n=O0(i,n,1),i=kr(i,n,1),n=Yn(),i!==null&&(Yt(i,1,n),si(i,n));break}}i=i.return}}function U2(n,i,o){var u=n.pingCache;u!==null&&u.delete(i),i=Yn(),n.pingedLanes|=n.suspendedLanes&o,Pn===n&&(Fn&o)===o&&(Tn===4||Tn===3&&(Fn&130023424)===Fn&&500>ke()-id?ys(n,0):nd|=o),si(n,i)}function yp(n,i){i===0&&((n.mode&1)===0?i=1:(i=gt,gt<<=1,(gt&130023424)===0&&(gt=4194304)));var o=Yn();n=dr(n,i),n!==null&&(Yt(n,i,o),si(n,o))}function F2(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),yp(n,o)}function z2(n,i){var o=0;switch(n.tag){case 13:var u=n.stateNode,h=n.memoizedState;h!==null&&(o=h.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),yp(n,o)}var Mp;Mp=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||ti.current)ii=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return ii=!1,w2(n,i,o);ii=(n.flags&131072)!==0}else ii=!1,on&&(i.flags&1048576)!==0&&e0(i,hl,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;bl(n,i),n=i.pendingProps;var h=qs(i,On.current);ta(i,o),h=Nu(null,i,u,n,h,o);var M=Uu();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,ni(u)?(M=!0,ul(i)):M=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,Cu(i),h.updater=Al,i.stateNode=h,h._reactInternals=i,Vu(i,u,n,o),i=Zu(null,i,u,!0,M,o)):(i.tag=0,on&&M&&vu(i),Xn(null,i,h,o),i=i.child),i;case 16:u=i.elementType;e:{switch(bl(n,i),n=i.pendingProps,h=u._init,u=h(u._payload),i.type=u,h=i.tag=k2(u),n=ki(u,n),h){case 0:i=Wu(null,i,u,n,o);break e;case 1:i=X0(null,i,u,n,o);break e;case 11:i=H0(null,i,u,n,o);break e;case 14:i=G0(null,i,u,ki(u.type,n),o);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,h=i.pendingProps,h=i.elementType===u?h:ki(u,h),Wu(n,i,u,h,o);case 1:return u=i.type,h=i.pendingProps,h=i.elementType===u?h:ki(u,h),X0(n,i,u,h,o);case 3:e:{if(Y0(i),n===null)throw Error(t(387));u=i.pendingProps,M=i.memoizedState,h=M.element,c0(n,i),_l(i,u,null,o);var P=i.memoizedState;if(u=P.element,M.isDehydrated)if(M={element:u,isDehydrated:!1,cache:P.cache,pendingSuspenseBoundaries:P.pendingSuspenseBoundaries,transitions:P.transitions},i.updateQueue.baseState=M,i.memoizedState=M,i.flags&256){h=ia(Error(t(423)),i),i=q0(n,i,u,o,h);break e}else if(u!==h){h=ia(Error(t(424)),i),i=q0(n,i,u,o,h);break e}else for(pi=Nr(i.stateNode.containerInfo.firstChild),hi=i,on=!0,Oi=null,o=o0(i,null,u,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Js(),u===h){i=hr(n,i,o);break e}Xn(n,i,u,o)}i=i.child}return i;case 5:return f0(i),n===null&&yu(i),u=i.type,h=i.pendingProps,M=n!==null?n.memoizedProps:null,P=h.children,du(u,h)?P=null:M!==null&&du(u,M)&&(i.flags|=32),j0(n,i),Xn(n,i,P,o),i.child;case 6:return n===null&&yu(i),null;case 13:return $0(n,i,o);case 4:return bu(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Qs(i,null,u,o):Xn(n,i,u,o),i.child;case 11:return u=i.type,h=i.pendingProps,h=i.elementType===u?h:ki(u,h),H0(n,i,u,h,o);case 7:return Xn(n,i,i.pendingProps,o),i.child;case 8:return Xn(n,i,i.pendingProps.children,o),i.child;case 12:return Xn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(u=i.type._context,h=i.pendingProps,M=i.memoizedProps,P=h.value,en(gl,u._currentValue),u._currentValue=P,M!==null)if(zi(M.value,P)){if(M.children===h.children&&!ti.current){i=hr(n,i,o);break e}}else for(M=i.child,M!==null&&(M.return=i);M!==null;){var G=M.dependencies;if(G!==null){P=M.child;for(var K=G.firstContext;K!==null;){if(K.context===u){if(M.tag===1){K=fr(-1,o&-o),K.tag=2;var Se=M.updateQueue;if(Se!==null){Se=Se.shared;var Fe=Se.pending;Fe===null?K.next=K:(K.next=Fe.next,Fe.next=K),Se.pending=K}}M.lanes|=o,K=M.alternate,K!==null&&(K.lanes|=o),Tu(M.return,o,i),G.lanes|=o;break}K=K.next}}else if(M.tag===10)P=M.type===i.type?null:M.child;else if(M.tag===18){if(P=M.return,P===null)throw Error(t(341));P.lanes|=o,G=P.alternate,G!==null&&(G.lanes|=o),Tu(P,o,i),P=M.sibling}else P=M.child;if(P!==null)P.return=M;else for(P=M;P!==null;){if(P===i){P=null;break}if(M=P.sibling,M!==null){M.return=P.return,P=M;break}P=P.return}M=P}Xn(n,i,h.children,o),i=i.child}return i;case 9:return h=i.type,u=i.pendingProps.children,ta(i,o),h=Ai(h),u=u(h),i.flags|=1,Xn(n,i,u,o),i.child;case 14:return u=i.type,h=ki(u,i.pendingProps),h=ki(u.type,h),G0(n,i,u,h,o);case 15:return W0(n,i,i.type,i.pendingProps,o);case 17:return u=i.type,h=i.pendingProps,h=i.elementType===u?h:ki(u,h),bl(n,i),i.tag=1,ni(u)?(n=!0,ul(i)):n=!1,ta(i,o),U0(i,u,h),Vu(i,u,h,o),Zu(null,i,u,!0,n,o);case 19:return J0(n,i,o);case 22:return Z0(n,i,o)}throw Error(t(156,i.tag))};function Sp(n,i){return _e(n,i)}function O2(n,i,o,u){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ri(n,i,o,u){return new O2(n,i,o,u)}function dd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function k2(n){if(typeof n=="function")return dd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===V)return 11;if(n===ae)return 14}return 2}function Zr(n,i){var o=n.alternate;return o===null?(o=Ri(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function kl(n,i,o,u,h,M){var P=2;if(u=n,typeof n=="function")dd(n)&&(P=1);else if(typeof n=="string")P=5;else e:switch(n){case k:return Ss(o.children,h,M,i);case N:P=8,h|=8;break;case b:return n=Ri(12,o,i,h|2),n.elementType=b,n.lanes=M,n;case H:return n=Ri(13,o,i,h),n.elementType=H,n.lanes=M,n;case J:return n=Ri(19,o,i,h),n.elementType=J,n.lanes=M,n;case ce:return Bl(o,h,M,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case R:P=10;break e;case F:P=9;break e;case V:P=11;break e;case ae:P=14;break e;case ne:P=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Ri(P,o,i,h),i.elementType=n,i.type=u,i.lanes=M,i}function Ss(n,i,o,u){return n=Ri(7,n,u,i),n.lanes=o,n}function Bl(n,i,o,u){return n=Ri(22,n,u,i),n.elementType=ce,n.lanes=o,n.stateNode={isHidden:!1},n}function fd(n,i,o){return n=Ri(6,n,null,i),n.lanes=o,n}function hd(n,i,o){return i=Ri(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function B2(n,i,o,u,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Tt(0),this.expirationTimes=Tt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tt(0),this.identifierPrefix=u,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function pd(n,i,o,u,h,M,P,G,K){return n=new B2(n,i,o,G,K),i===1?(i=1,M===!0&&(i|=8)):i=0,M=Ri(3,null,null,i),n.current=M,M.stateNode=n,M.memoizedState={element:u,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cu(M),n}function V2(n,i,o){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:u==null?null:""+u,children:n,containerInfo:i,implementation:o}}function Ep(n){if(!n)return Fr;n=n._reactInternals;e:{if(Kt(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(ni(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(ni(o))return Kh(n,o,i)}return i}function wp(n,i,o,u,h,M,P,G,K){return n=pd(o,u,!0,n,h,M,P,G,K),n.context=Ep(null),o=n.current,u=Yn(),h=Gr(o),M=fr(u,h),M.callback=i??null,kr(o,M,h),n.current.lanes=h,Yt(n,h,u),si(n,u),n}function Vl(n,i,o,u){var h=i.current,M=Yn(),P=Gr(h);return o=Ep(o),i.context===null?i.context=o:i.pendingContext=o,i=fr(M,P),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=kr(h,i,P),n!==null&&(Hi(n,h,P,M),xl(n,h,P)),P}function Hl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Tp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function md(n,i){Tp(n,i),(n=n.alternate)&&Tp(n,i)}function H2(){return null}var Ap=typeof reportError=="function"?reportError:function(n){console.error(n)};function gd(n){this._internalRoot=n}Gl.prototype.render=gd.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Vl(n,i,null,null)},Gl.prototype.unmount=gd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;_s(function(){Vl(null,n,null,null)}),i[or]=null}};function Gl(n){this._internalRoot=n}Gl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Fs();n={blockedOn:null,target:n,priority:i};for(var o=0;o<Ji.length&&i!==0&&i<Ji[o].priority;o++);Ji.splice(o,0,n),o===0&&qo(n)}};function vd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Wl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Cp(){}function G2(n,i,o,u,h){if(h){if(typeof u=="function"){var M=u;u=function(){var Se=Hl(P);M.call(Se)}}var P=wp(i,u,n,0,null,!1,!1,"",Cp);return n._reactRootContainer=P,n[or]=P.current,no(n.nodeType===8?n.parentNode:n),_s(),P}for(;h=n.lastChild;)n.removeChild(h);if(typeof u=="function"){var G=u;u=function(){var Se=Hl(K);G.call(Se)}}var K=pd(n,0,!1,null,null,!1,!1,"",Cp);return n._reactRootContainer=K,n[or]=K.current,no(n.nodeType===8?n.parentNode:n),_s(function(){Vl(i,K,o,u)}),K}function Zl(n,i,o,u,h){var M=o._reactRootContainer;if(M){var P=M;if(typeof h=="function"){var G=h;h=function(){var K=Hl(P);G.call(K)}}Vl(i,P,n,h)}else P=G2(o,i,n,h,u);return Hl(P)}Ga=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=vt(i.pendingLanes);o!==0&&(qi(i,o|1),si(i,ke()),(Ht&6)===0&&(aa=ke()+500,zr()))}break;case 13:_s(function(){var u=dr(n,1);if(u!==null){var h=Yn();Hi(u,n,1,h)}}),md(n,1)}},$i=function(n){if(n.tag===13){var i=dr(n,134217728);if(i!==null){var o=Yn();Hi(i,n,134217728,o)}md(n,134217728)}},Us=function(n){if(n.tag===13){var i=Gr(n),o=dr(n,i);if(o!==null){var u=Yn();Hi(o,n,i,u)}md(n,i)}},Fs=function(){return Ut},Wa=function(n,i){var o=Ut;try{return Ut=n,i()}finally{Ut=o}},Be=function(n,i,o){switch(i){case"input":if(Ie(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var u=o[i];if(u!==n&&u.form===n.form){var h=ll(u);if(!h)throw Error(t(90));Pe(u),Ie(u,h)}}}break;case"textarea":he(n,o);break;case"select":i=o.value,i!=null&&U(n,!!o.multiple,i,!1)}},zt=ld,Zt=_s;var W2={usingClientEntryPoint:!1,Events:[so,Xs,ll,qe,nt,ld]},yo={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Z2={bundleType:yo.bundleType,version:yo.version,rendererPackageName:yo.rendererPackageName,rendererConfig:yo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=D(n),n===null?null:n.stateNode},findFiberByHostInstance:yo.findFiberByHostInstance||H2,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var jl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!jl.isDisabled&&jl.supportsFiber)try{Nt=jl.inject(Z2),Ct=jl}catch{}}return ai.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=W2,ai.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!vd(i))throw Error(t(200));return V2(n,i,null,o)},ai.createRoot=function(n,i){if(!vd(n))throw Error(t(299));var o=!1,u="",h=Ap;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=pd(n,1,!1,null,null,o,!1,u,h),n[or]=i.current,no(n.nodeType===8?n.parentNode:n),new gd(i)},ai.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=D(i),n=n===null?null:n.stateNode,n},ai.flushSync=function(n){return _s(n)},ai.hydrate=function(n,i,o){if(!Wl(i))throw Error(t(200));return Zl(null,n,i,!0,o)},ai.hydrateRoot=function(n,i,o){if(!vd(n))throw Error(t(405));var u=o!=null&&o.hydratedSources||null,h=!1,M="",P=Ap;if(o!=null&&(o.unstable_strictMode===!0&&(h=!0),o.identifierPrefix!==void 0&&(M=o.identifierPrefix),o.onRecoverableError!==void 0&&(P=o.onRecoverableError)),i=wp(i,null,n,1,o??null,h,!1,M,P),n[or]=i.current,no(n),u)for(n=0;n<u.length;n++)o=u[n],h=o._getVersion,h=h(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,h]:i.mutableSourceEagerHydrationData.push(o,h);return new Gl(i)},ai.render=function(n,i,o){if(!Wl(i))throw Error(t(200));return Zl(null,n,i,!1,o)},ai.unmountComponentAtNode=function(n){if(!Wl(n))throw Error(t(40));return n._reactRootContainer?(_s(function(){Zl(null,null,n,!1,function(){n._reactRootContainer=null,n[or]=null})}),!0):!1},ai.unstable_batchedUpdates=ld,ai.unstable_renderSubtreeIntoContainer=function(n,i,o,u){if(!Wl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Zl(n,i,o,!1,u)},ai.version="18.3.1-next-f1338f8080-20240426",ai}var Fp;function nv(){if(Fp)return yd.exports;Fp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),yd.exports=tv(),yd.exports}var zp;function iv(){if(zp)return Xl;zp=1;var s=nv();return Xl.createRoot=s.createRoot,Xl.hydrateRoot=s.hydrateRoot,Xl}var rv=iv();const sv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z",opacity:"0.2"}),S.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L60.63,81.29l17,17A8,8,0,0,1,72,112H24a8,8,0,0,1-8-8V56A8,8,0,0,1,29.66,50.3L49.31,70,60.25,60A96,96,0,0,1,224,128Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M222,128a94,94,0,0,1-92.74,94H128a93.43,93.43,0,0,1-64.5-25.65,6,6,0,1,1,8.24-8.72A82,82,0,1,0,70,70l-.19.19L39.44,98H72a6,6,0,0,1,0,12H24a6,6,0,0,1-6-6V56a6,6,0,0,1,12,0V90.34L61.63,61.4A94,94,0,0,1,222,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M220,128a92,92,0,0,1-90.77,92H128a91.47,91.47,0,0,1-63.13-25.1,4,4,0,1,1,5.5-5.82A84,84,0,1,0,68.6,68.57l-.13.12L34.3,100H72a4,4,0,0,1,0,8H24a4,4,0,0,1-4-4V56a4,4,0,0,1,8,0V94.89l35-32A92,92,0,0,1,220,128Z"}))]]),av=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,128l-72,72V56Z",opacity:"0.2"}),S.createElement("path",{d:"M221.66,122.34l-72-72A8,8,0,0,0,136,56v64H40a8,8,0,0,0,0,16h96v64a8,8,0,0,0,13.66,5.66l72-72A8,8,0,0,0,221.66,122.34ZM152,180.69V75.31L204.69,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M218.83,130.83l-72,72a4,4,0,0,1-5.66-5.66L206.34,132H40a4,4,0,0,1,0-8H206.34L141.17,58.83a4,4,0,0,1,5.66-5.66l72,72A4,4,0,0,1,218.83,130.83Z"}))]]),ov=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,112H56l72-72Z",opacity:"0.2"}),S.createElement("path",{d:"M205.66,106.34l-72-72a8,8,0,0,0-11.32,0l-72,72A8,8,0,0,0,56,120h64v96a8,8,0,0,0,16,0V120h64a8,8,0,0,0,5.66-13.66ZM75.31,104,128,51.31,180.69,104Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M207.39,115.06A8,8,0,0,1,200,120H136v96a8,8,0,0,1-16,0V120H56a8,8,0,0,1-5.66-13.66l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,207.39,115.06Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M204.24,116.24a6,6,0,0,1-8.48,0L134,54.49V216a6,6,0,0,1-12,0V54.49L60.24,116.24a6,6,0,0,1-8.48-8.48l72-72a6,6,0,0,1,8.48,0l72,72A6,6,0,0,1,204.24,116.24Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M202.83,114.83a4,4,0,0,1-5.66,0L132,49.66V216a4,4,0,0,1-8,0V49.66L58.83,114.83a4,4,0,0,1-5.66-5.66l72-72a4,4,0,0,1,5.66,0l72,72A4,4,0,0,1,202.83,114.83Z"}))]]),lv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M87.51,64.49a12,12,0,0,1,0-17l32-32a12,12,0,0,1,17,0l32,32a12,12,0,0,1-17,17L140,53V96a12,12,0,0,1-24,0V53L104.49,64.49A12,12,0,0,1,87.51,64.49Zm64,127L140,203V160a12,12,0,0,0-24,0v43l-11.51-11.52a12,12,0,0,0-17,17l32,32a12,12,0,0,0,17,0l32-32a12,12,0,0,0-17-17Zm89-72-32-32a12,12,0,0,0-17,17L203,116H160a12,12,0,0,0,0,24h43l-11.52,11.51a12,12,0,0,0,17,17l32-32A12,12,0,0,0,240.49,119.51ZM53,140H96a12,12,0,0,0,0-24H53l11.52-11.51a12,12,0,1,0-17-17l-32,32a12,12,0,0,0,0,17l32,32a12,12,0,1,0,17-17Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232,128,128,232,24,128,128,24Z",opacity:"0.2"}),S.createElement("path",{d:"M90.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L136,43.31V96a8,8,0,0,1-16,0V43.31L101.66,61.66A8,8,0,0,1,90.34,61.66Zm64,132.68L136,212.69V160a8,8,0,0,0-16,0v52.69l-18.34-18.35a8,8,0,0,0-11.32,11.32l32,32a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm83.32-72-32-32a8,8,0,0,0-11.32,11.32L212.69,120H160a8,8,0,0,0,0,16h52.69l-18.35,18.34a8,8,0,0,0,11.32,11.32l32-32A8,8,0,0,0,237.66,122.34ZM43.31,136H96a8,8,0,0,0,0-16H43.31l18.35-18.34A8,8,0,0,0,50.34,90.34l-32,32a8,8,0,0,0,0,11.32l32,32a8,8,0,0,0,11.32-11.32Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M96,136H64v24a8,8,0,0,1-13.66,5.66l-32-32a8,8,0,0,1,0-11.32l32-32A8,8,0,0,1,64,96v24H96a8,8,0,0,1,0,16Zm0-72h24V96a8,8,0,0,0,16,0V64h24a8,8,0,0,0,5.66-13.66l-32-32a8,8,0,0,0-11.32,0l-32,32A8,8,0,0,0,96,64Zm141.66,58.34-32-32A8,8,0,0,0,192,96v24H160a8,8,0,0,0,0,16h32v24a8,8,0,0,0,13.66,5.66l32-32A8,8,0,0,0,237.66,122.34ZM160,192H136V160a8,8,0,0,0-16,0v32H96a8,8,0,0,0-5.66,13.66l32,32a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,160,192Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M91.76,60.24a6,6,0,0,1,0-8.48l32-32a6,6,0,0,1,8.48,0l32,32a6,6,0,1,1-8.48,8.48L134,38.49V96a6,6,0,0,1-12,0V38.49L100.24,60.24A6,6,0,0,1,91.76,60.24Zm64,135.52L134,217.51V160a6,6,0,0,0-12,0v57.51l-21.76-21.75a6,6,0,0,0-8.48,8.48l32,32a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Zm80.48-72-32-32a6,6,0,0,0-8.48,8.48L217.51,122H160a6,6,0,0,0,0,12h57.51l-21.75,21.76a6,6,0,1,0,8.48,8.48l32-32A6,6,0,0,0,236.24,123.76ZM38.49,134H96a6,6,0,0,0,0-12H38.49l21.75-21.76a6,6,0,0,0-8.48-8.48l-32,32a6,6,0,0,0,0,8.48l32,32a6,6,0,0,0,8.48-8.48Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M90.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L136,43.31V96a8,8,0,0,1-16,0V43.31L101.66,61.66A8,8,0,0,1,90.34,61.66Zm64,132.68L136,212.69V160a8,8,0,0,0-16,0v52.69l-18.34-18.35a8,8,0,0,0-11.32,11.32l32,32a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm83.32-72-32-32a8,8,0,0,0-11.32,11.32L212.69,120H160a8,8,0,0,0,0,16h52.69l-18.35,18.34a8,8,0,0,0,11.32,11.32l32-32A8,8,0,0,0,237.66,122.34ZM43.31,136H96a8,8,0,0,0,0-16H43.31l18.35-18.34A8,8,0,0,0,50.34,90.34l-32,32a8,8,0,0,0,0,11.32l32,32a8,8,0,0,0,11.32-11.32Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M93.17,58.83a4,4,0,0,1,0-5.66l32-32a4,4,0,0,1,5.66,0l32,32a4,4,0,0,1-5.66,5.66L132,33.66V96a4,4,0,0,1-8,0V33.66L98.83,58.83A4,4,0,0,1,93.17,58.83Zm64,138.34L132,222.34V160a4,4,0,0,0-8,0v62.34L98.83,197.17a4,4,0,0,0-5.66,5.66l32,32a4,4,0,0,0,5.66,0l32-32a4,4,0,0,0-5.66-5.66Zm77.66-72-32-32a4,4,0,0,0-5.66,5.66L222.34,124H160a4,4,0,0,0,0,8h62.34l-25.17,25.17a4,4,0,0,0,5.66,5.66l32-32A4,4,0,0,0,234.83,125.17ZM33.66,132H96a4,4,0,0,0,0-8H33.66L58.83,98.83a4,4,0,0,0-5.66-5.66l-32,32a4,4,0,0,0,0,5.66l32,32a4,4,0,1,0,5.66-5.66Z"}))]]),cv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M235.79,48c-4.27-5.48-12.4-12-26.88-12-17.86,0-40.5,11.7-60.57,31.3-3,2.89-5.74,5.85-8.34,8.84V56a12,12,0,0,0-24,0V76.14c-2.6-3-5.38-6-8.34-8.84C87.59,47.7,65,36,47.09,36c-14.48,0-22.61,6.54-26.88,12C7,65,12,93.91,19.28,122.66c5.75,22.64,17.8,33,28.88,37.69A48.12,48.12,0,0,0,92,228a47.87,47.87,0,0,0,36-16.28A48,48,0,0,0,212,180a48.51,48.51,0,0,0-4.14-19.65c11.08-4.67,23.13-15,28.88-37.69C244,93.91,249,65,235.79,48ZM92,204a24,24,0,0,1-24-24,24.36,24.36,0,0,1,21.31-24.07,12,12,0,0,0-2.64-23.86A47.63,47.63,0,0,0,65.17,140c-8.19-.29-18-4.92-22.63-23.24-7.41-29.18-8.55-47.35-3.39-54C39.74,62,41.3,60,47.09,60,58.3,60,75.91,69.83,90.9,84.47c15.25,14.9,25.1,31.86,25.1,43.2V180A24,24,0,0,1,92,204Zm121.45-87.25C208.81,135.07,199,139.7,190.82,140a47.54,47.54,0,0,0-21.51-7.92,12,12,0,1,0-2.64,23.86A24.36,24.36,0,0,1,188,180a24,24,0,1,1-48,0V127.67c0-11.34,9.85-28.3,25.1-43.2C180.09,69.83,197.7,60,208.91,60c5.79,0,7.35,2,7.94,2.76C222,69.4,220.87,87.57,213.46,116.75Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M225.12,119.71c-7.86,30.94-29.31,32.71-37.36,32.23h-1A36,36,0,1,1,128,180a36,36,0,1,1-58.72-28.06h-1c-8,.48-29.5-1.29-37.36-32.23C22.79,87.84,15.78,48,47.07,48S128,95.8,128,127.67C128,95.8,177.64,48,208.93,48S233.21,87.84,225.12,119.71Z",opacity:"0.2"}),S.createElement("path",{d:"M232.7,50.48C229,45.7,221.84,40,209,40c-16.85,0-38.46,11.28-57.81,30.16A140.07,140.07,0,0,0,136,87.53V56a8,8,0,0,0-16,0V87.53a140.07,140.07,0,0,0-15.15-17.37C85.49,51.28,63.88,40,47,40,34.16,40,27,45.7,23.3,50.48c-6.82,8.77-12.18,24.08-.21,71.2,6.05,23.83,19.51,33,30.63,36.42A44,44,0,0,0,128,205.27a44,44,0,0,0,74.28-47.17c11.12-3.4,24.57-12.59,30.63-36.42C239.63,95.24,244.85,66.1,232.7,50.48ZM92,208A28.12,28.12,0,0,1,88.86,152a8,8,0,1,0-1.76-15.9A43.64,43.64,0,0,0,66.36,144c-8.43.09-22-3.57-27.76-26.26C35.72,106.39,27,71.86,35.94,60.3,37.37,58.46,40.09,56,47,56c27.27,0,73,44.88,73,71.67V180A28,28,0,0,1,92,208ZM217.4,117.74c-5.77,22.69-19.33,26.34-27.77,26.26a43.6,43.6,0,0,0-20.74-7.95,8,8,0,1,0-1.76,15.9A28.11,28.11,0,1,1,136,180V127.67C136,100.88,181.69,56,209,56c6.95,0,9.66,2.46,11.1,4.3C229.05,71.86,220.28,106.39,217.4,117.74Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,100.17a108.42,108.42,0,0,0-8-12.64V56a8,8,0,0,1,16,0V87.53A108.42,108.42,0,0,0,128,100.17ZM232.7,50.48C229,45.7,221.84,40,209,40c-16.85,0-38.46,11.28-57.81,30.16A140.07,140.07,0,0,0,136,87.53V180a8,8,0,0,1-16,0V87.53a140.07,140.07,0,0,0-15.15-17.37C85.49,51.28,63.88,40,47,40,34.16,40,27,45.7,23.3,50.48c-6.82,8.77-12.18,24.08-.21,71.2,6.05,23.83,19.51,33,30.63,36.42A44,44,0,0,0,128,205.27a44,44,0,0,0,74.28-47.17c11.12-3.4,24.57-12.59,30.63-36.42C239.63,95.24,244.85,66.1,232.7,50.48Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M231.1,51.71C226.09,45.27,218.64,42,209,42c-16.33,0-37.41,11.06-56.4,29.59A132,132,0,0,0,134,93.94V56a6,6,0,0,0-12,0V93.94a132,132,0,0,0-18.54-22.35C84.49,53.06,63.4,42,47.07,42c-9.69,0-17.14,3.27-22.15,9.71-5.53,7.11-7.71,17.69-6.66,32.34.91,12.73,4.12,26.53,6.81,37.13,6.28,24.74,20.77,33,31.78,35.68A42,42,0,1,0,128,201.62a42,42,0,1,0,71.16-44.76c11-2.63,25.5-10.94,31.78-35.68C237.55,95.21,242.72,66.65,231.1,51.71ZM92,210a30.12,30.12,0,0,1-3.34-60A6,6,0,0,0,87.35,138a41.71,41.71,0,0,0-20.28,8c-9,.31-24.12-3.16-30.37-27.76-3.25-12.81-11.89-46.83-2.31-59.15C37.05,55.66,41.2,54,47.07,54c12.88,0,31.72,10.28,48,26.18C111.69,96.39,122,114.59,122,127.67V180A30,30,0,0,1,92,210Zm127.31-91.77C213.07,142.83,198,146.29,189,146a41.62,41.62,0,0,0-20.28-8A6,6,0,1,0,167.36,150,30.11,30.11,0,1,1,134,180V127.67c0-13.08,10.32-31.28,26.93-47.49C177.23,64.28,196.07,54,209,54c5.87,0,10,1.66,12.68,5.08C231.21,71.4,222.57,105.42,219.32,118.23Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232.7,50.48C229,45.7,221.84,40,209,40c-16.85,0-38.46,11.28-57.81,30.16A140.07,140.07,0,0,0,136,87.53V56a8,8,0,0,0-16,0V87.53a140.07,140.07,0,0,0-15.15-17.37C85.49,51.28,63.88,40,47,40,34.16,40,27,45.7,23.3,50.48c-6.82,8.77-12.18,24.08-.21,71.2,6.05,23.83,19.51,33,30.63,36.42A44,44,0,0,0,128,205.27a44,44,0,0,0,74.28-47.17c11.12-3.4,24.57-12.59,30.63-36.42C239.63,95.24,244.85,66.1,232.7,50.48ZM92,208A28.12,28.12,0,0,1,88.86,152a8,8,0,1,0-1.76-15.9A43.64,43.64,0,0,0,66.36,144c-8.43.09-22-3.57-27.76-26.26C35.72,106.39,27,71.86,35.94,60.3,37.37,58.46,40.09,56,47,56c27.27,0,73,44.88,73,71.67V180A28,28,0,0,1,92,208ZM217.4,117.74c-5.77,22.69-19.33,26.34-27.77,26.26a43.6,43.6,0,0,0-20.74-7.95,8,8,0,1,0-1.76,15.9A28.11,28.11,0,1,1,136,180V127.67C136,100.88,181.69,56,209,56c6.95,0,9.66,2.46,11.1,4.3C229.05,71.86,220.28,106.39,217.4,117.74Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M229.5,52.94C224.89,47,218,44,208.93,44c-25.86,0-61.28,28.73-76.93,57.28V56a4,4,0,0,0-8,0v45.28C108.35,72.73,72.93,44,47.07,44c-9,0-16,3-20.57,8.94-11.1,14.26-6,42.25.5,67.75,3.67,14.42,10.55,24.64,20.48,30.38a36.79,36.79,0,0,0,12.75,4.45A40,40,0,1,0,128,197.43a40,40,0,1,0,67.77-41.9,36.82,36.82,0,0,0,12.75-4.46c9.93-5.74,16.81-16,20.48-30.38C235.47,95.19,240.6,67.2,229.5,52.94ZM92,212a32.12,32.12,0,0,1-3.56-64,4,4,0,0,0-.88-8A39.64,39.64,0,0,0,67.78,148c-22.8,1.24-30.68-20-33-29.24-5.65-22.24-11-49.26-1.95-60.87C35.87,53.91,40.54,52,47.07,52,76.55,52,124,98.68,124,127.67V180A32,32,0,0,1,92,212Zm129.24-93.28c-2.34,9.22-10.22,30.47-33,29.24A39.68,39.68,0,0,0,168.44,140a4,4,0,0,0-.88,8A32.1,32.1,0,1,1,132,180V127.67c0-29,47.45-75.67,76.93-75.67,6.53,0,11.2,1.91,14.26,5.85C232.22,69.46,226.89,96.48,221.24,118.72Z"}))]]),uv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M160,48V208L80,128Z",opacity:"0.2"}),S.createElement("path",{d:"M163.06,40.61a8,8,0,0,0-8.72,1.73l-80,80a8,8,0,0,0,0,11.32l80,80A8,8,0,0,0,168,208V48A8,8,0,0,0,163.06,40.61ZM152,188.69,91.31,128,152,67.31Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M162.83,205.17a4,4,0,0,1-5.66,5.66l-80-80a4,4,0,0,1,0-5.66l80-80a4,4,0,1,1,5.66,5.66L85.66,128Z"}))]]),dv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M176,128,96,208V48Z",opacity:"0.2"}),S.createElement("path",{d:"M181.66,122.34l-80-80A8,8,0,0,0,88,48V208a8,8,0,0,0,13.66,5.66l80-80A8,8,0,0,0,181.66,122.34ZM104,188.69V67.31L164.69,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178.83,130.83l-80,80a4,4,0,0,1-5.66-5.66L170.34,128,93.17,50.83a4,4,0,0,1,5.66-5.66l80,80A4,4,0,0,1,178.83,130.83Z"}))]]),fv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,76a31.85,31.85,0,0,0-11.21,2,32,32,0,0,0-48.79-11A32,32,0,0,0,76,92v16H68a32,32,0,0,0-32,32v12a92,92,0,0,0,184,0V108A32,32,0,0,0,188,76Zm8,76a68,68,0,0,1-136,0V140a8,8,0,0,1,8-8h8v20a12,12,0,0,0,24,0V92a8,8,0,0,1,16,0v28a12,12,0,0,0,24,0V92a8,8,0,0,1,16,0v28a12,12,0,0,0,24,0V108a8,8,0,0,1,16,0Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,108v44a80,80,0,0,1-160,0V140a20,20,0,0,1,20-20H88V92a20,20,0,0,1,40,0,20,20,0,0,1,40,0v16a20,20,0,0,1,40,0Z",opacity:"0.2"}),S.createElement("path",{d:"M188,80a27.79,27.79,0,0,0-13.36,3.4,28,28,0,0,0-46.64-11A28,28,0,0,0,80,92v20H68a28,28,0,0,0-28,28v12a88,88,0,0,0,176,0V108A28,28,0,0,0,188,80Zm12,72a72,72,0,0,1-144,0V140a12,12,0,0,1,12-12H80v24a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V108a12,12,0,0,1,24,0Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,104v48a88,88,0,0,1-176,0V136a16,16,0,0,1,32,0v8a8,8,0,0,0,16,0V88a16,16,0,0,1,32,0v16a8,8,0,0,0,16,0V88a16,16,0,0,1,32,0v16a8,8,0,0,0,16,0,16,16,0,0,1,32,0Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,82a25.85,25.85,0,0,0-14.59,4.49A26,26,0,0,0,128,75.41,26,26,0,0,0,82,92v22H68a26,26,0,0,0-26,26v12a86,86,0,0,0,172,0V108A26,26,0,0,0,188,82Zm14,70a74,74,0,0,1-148,0V140a14,14,0,0,1,14-14H82v26a6,6,0,0,0,12,0V92a14,14,0,0,1,28,0v28a6,6,0,0,0,12,0V92a14,14,0,0,1,28,0v28a6,6,0,0,0,12,0V108a14,14,0,0,1,28,0Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,80a27.79,27.79,0,0,0-13.36,3.4,28,28,0,0,0-46.64-11A28,28,0,0,0,80,92v20H68a28,28,0,0,0-28,28v12a88,88,0,0,0,176,0V108A28,28,0,0,0,188,80Zm12,72a72,72,0,0,1-144,0V140a12,12,0,0,1,12-12H80v24a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V108a12,12,0,0,1,24,0Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,84a23.87,23.87,0,0,0-16.07,6.2A24,24,0,0,0,128,78.75,24,24,0,0,0,84,92v24H68a24,24,0,0,0-24,24v12a84,84,0,0,0,168,0V108A24,24,0,0,0,188,84Zm16,68a76,76,0,0,1-152,0V140a16,16,0,0,1,16-16H84v28a4,4,0,0,0,8,0V92a16,16,0,0,1,32,0v28a4,4,0,0,0,8,0V92a16,16,0,0,1,32,0v28a4,4,0,0,0,8,0V108a16,16,0,0,1,32,0Z"}))]]),hv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,36c-20.09,0-37.92,7.93-50,21.56C115.92,43.93,98.09,36,78,36a66.08,66.08,0,0,0-66,66c0,72.34,105.81,130.14,110.31,132.57a12,12,0,0,0,11.38,0C138.19,232.14,244,174.34,244,102A66.08,66.08,0,0,0,178,36Zm-5.49,142.36A328.69,328.69,0,0,1,128,210.16a328.69,328.69,0,0,1-44.51-31.8C61.82,159.77,36,131.42,36,102A42,42,0,0,1,78,60c17.8,0,32.7,9.4,38.89,24.54a12,12,0,0,0,22.22,0C145.3,69.4,160.2,60,178,60a42,42,0,0,1,42,42C220,131.42,194.18,159.77,172.51,178.36Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232,102c0,66-104,122-104,122S24,168,24,102A54,54,0,0,1,78,48c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32A54,54,0,0,1,232,102Z",opacity:"0.2"}),S.createElement("path",{d:"M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,42c-21,0-39.26,9.47-50,25.34C117.26,51.47,99,42,78,42a60.07,60.07,0,0,0-60,60c0,29.2,18.2,59.59,54.1,90.31a334.68,334.68,0,0,0,53.06,37,6,6,0,0,0,5.68,0,334.68,334.68,0,0,0,53.06-37C219.8,161.59,238,131.2,238,102A60.07,60.07,0,0,0,178,42ZM128,217.11C111.59,207.64,30,157.72,30,102A48.05,48.05,0,0,1,78,54c20.28,0,37.31,10.83,44.45,28.27a6,6,0,0,0,11.1,0C140.69,64.83,157.72,54,178,54a48.05,48.05,0,0,1,48,48C226,157.72,144.41,207.64,128,217.11Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,44c-21.44,0-39.92,10.19-50,27.07C117.92,54.19,99.44,44,78,44a58.07,58.07,0,0,0-58,58c0,28.59,18,58.47,53.4,88.79a333.81,333.81,0,0,0,52.7,36.73,4,4,0,0,0,3.8,0,333.81,333.81,0,0,0,52.7-36.73C218,160.47,236,130.59,236,102A58.07,58.07,0,0,0,178,44ZM128,219.42c-14-8-100-59.35-100-117.42A50.06,50.06,0,0,1,78,52c21.11,0,38.85,11.31,46.3,29.51a4,4,0,0,0,7.4,0C139.15,63.31,156.89,52,178,52a50.06,50.06,0,0,1,50,50C228,160,142,211.46,128,219.42Z"}))]]),pv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M156,112a12,12,0,0,1-12,12H80a12,12,0,0,1,0-24h64A12,12,0,0,1,156,112Zm76.49,120.49a12,12,0,0,1-17,0L168,185a92.12,92.12,0,1,1,17-17l47.54,47.53A12,12,0,0,1,232.49,232.49ZM112,180a68,68,0,1,0-68-68A68.08,68.08,0,0,0,112,180Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z",opacity:"0.2"}),S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Zm112,0a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM144,120H80a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M150,112a6,6,0,0,1-6,6H80a6,6,0,0,1,0-12h64A6,6,0,0,1,150,112Zm78.24,116.24a6,6,0,0,1-8.48,0l-51.38-51.38a86.15,86.15,0,1,1,8.48-8.48l51.38,51.38A6,6,0,0,1,228.24,228.24ZM112,186a74,74,0,1,0-74-74A74.09,74.09,0,0,0,112,186Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M148,112a4,4,0,0,1-4,4H80a4,4,0,0,1,0-8h64A4,4,0,0,1,148,112Zm78.83,114.83a4,4,0,0,1-5.66,0l-52.7-52.7a84.1,84.1,0,1,1,5.66-5.66l52.7,52.7A4,4,0,0,1,226.83,226.83ZM112,188a76,76,0,1,0-76-76A76.08,76.08,0,0,0,112,188Z"}))]]),mv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M156,112a12,12,0,0,1-12,12H124v20a12,12,0,0,1-24,0V124H80a12,12,0,0,1,0-24h20V80a12,12,0,0,1,24,0v20h20A12,12,0,0,1,156,112Zm76.49,120.49a12,12,0,0,1-17,0L168,185a92.12,92.12,0,1,1,17-17l47.54,47.53A12,12,0,0,1,232.49,232.49ZM112,180a68,68,0,1,0-68-68A68.08,68.08,0,0,0,112,180Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z",opacity:"0.2"}),S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Zm112,0a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM144,120H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24a8,8,0,0,1,0,16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M150,112a6,6,0,0,1-6,6H118v26a6,6,0,0,1-12,0V118H80a6,6,0,0,1,0-12h26V80a6,6,0,0,1,12,0v26h26A6,6,0,0,1,150,112Zm78.24,116.24a6,6,0,0,1-8.48,0l-51.38-51.38a86.15,86.15,0,1,1,8.48-8.48l51.38,51.38A6,6,0,0,1,228.24,228.24ZM112,186a74,74,0,1,0-74-74A74.09,74.09,0,0,0,112,186Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M148,112a4,4,0,0,1-4,4H116v28a4,4,0,0,1-8,0V116H80a4,4,0,0,1,0-8h28V80a4,4,0,0,1,8,0v28h28A4,4,0,0,1,148,112Zm78.83,114.83a4,4,0,0,1-5.66,0l-52.7-52.7a84.1,84.1,0,1,1,5.66-5.66l52.7,52.7A4,4,0,0,1,226.83,226.83ZM112,188a76,76,0,1,0-76-76A76.08,76.08,0,0,0,112,188Z"}))]]),gv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M236.37,139.4a12,12,0,0,0-12-3A84.07,84.07,0,0,1,119.6,31.59a12,12,0,0,0-15-15A108.86,108.86,0,0,0,49.69,55.07,108,108,0,0,0,136,228a107.09,107.09,0,0,0,64.93-21.69,108.86,108.86,0,0,0,38.44-54.94A12,12,0,0,0,236.37,139.4Zm-49.88,47.74A84,84,0,0,1,68.86,69.51,84.93,84.93,0,0,1,92.27,48.29Q92,52.13,92,56A108.12,108.12,0,0,0,200,164q3.87,0,7.71-.27A84.79,84.79,0,0,1,186.49,187.14Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M227.89,147.89A96,96,0,1,1,108.11,28.11,96.09,96.09,0,0,0,227.89,147.89Z",opacity:"0.2"}),S.createElement("path",{d:"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232.13,143.64a6,6,0,0,0-6-1.49A90.07,90.07,0,0,1,113.86,29.85a6,6,0,0,0-7.49-7.48A102.88,102.88,0,0,0,54.48,58.68,102,102,0,0,0,197.32,201.52a102.88,102.88,0,0,0,36.31-51.89A6,6,0,0,0,232.13,143.64Zm-42,48.29a90,90,0,0,1-126-126A90.9,90.9,0,0,1,99.65,37.66,102.06,102.06,0,0,0,218.34,156.35,90.9,90.9,0,0,1,190.1,191.93Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M230.72,145.06a4,4,0,0,0-4-1A92.08,92.08,0,0,1,111.94,29.27a4,4,0,0,0-5-5A100.78,100.78,0,0,0,56.08,59.88a100,100,0,0,0,140,140,100.78,100.78,0,0,0,35.59-50.87A4,4,0,0,0,230.72,145.06ZM191.3,193.53A92,92,0,0,1,62.47,64.7a93,93,0,0,1,39.88-30.35,100.09,100.09,0,0,0,119.3,119.3A93,93,0,0,1,191.3,193.53Z"}))]]),vv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,48V208a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8h40A8,8,0,0,1,208,48ZM96,40H56a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H96a8,8,0,0,0,8-8V48A8,8,0,0,0,96,40Z",opacity:"0.2"}),S.createElement("path",{d:"M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,34H160a14,14,0,0,0-14,14V208a14,14,0,0,0,14,14h40a14,14,0,0,0,14-14V48A14,14,0,0,0,200,34Zm2,174a2,2,0,0,1-2,2H160a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2h40a2,2,0,0,1,2,2ZM96,34H56A14,14,0,0,0,42,48V208a14,14,0,0,0,14,14H96a14,14,0,0,0,14-14V48A14,14,0,0,0,96,34Zm2,174a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2H96a2,2,0,0,1,2,2Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,36H160a12,12,0,0,0-12,12V208a12,12,0,0,0,12,12h40a12,12,0,0,0,12-12V48A12,12,0,0,0,200,36Zm4,172a4,4,0,0,1-4,4H160a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4h40a4,4,0,0,1,4,4ZM96,36H56A12,12,0,0,0,44,48V208a12,12,0,0,0,12,12H96a12,12,0,0,0,12-12V48A12,12,0,0,0,96,36Zm4,172a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4H96a4,4,0,0,1,4,4Z"}))]]),xv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M234.49,111.07,90.41,22.94A20,20,0,0,0,60,39.87V216.13a20,20,0,0,0,30.41,16.93l144.08-88.13a19.82,19.82,0,0,0,0-33.86ZM84,208.85V47.15L216.16,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M228.23,134.69,84.15,222.81A8,8,0,0,1,72,216.12V39.88a8,8,0,0,1,12.15-6.69l144.08,88.12A7.82,7.82,0,0,1,228.23,134.69Z",opacity:"0.2"}),S.createElement("path",{d:"M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M231.36,116.19,87.28,28.06a14,14,0,0,0-14.18-.27A13.69,13.69,0,0,0,66,39.87V216.13a13.69,13.69,0,0,0,7.1,12.08,14,14,0,0,0,14.18-.27l144.08-88.13a13.82,13.82,0,0,0,0-23.62Zm-6.26,13.38L81,217.7a2,2,0,0,1-2.06,0,1.78,1.78,0,0,1-1-1.61V39.87a1.78,1.78,0,0,1,1-1.61A2.06,2.06,0,0,1,80,38a2,2,0,0,1,1,.31L225.1,126.43a1.82,1.82,0,0,1,0,3.14Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M230.32,117.9,86.24,29.79a11.91,11.91,0,0,0-12.17-.23A11.71,11.71,0,0,0,68,39.89V216.11a11.71,11.71,0,0,0,6.07,10.33,11.91,11.91,0,0,0,12.17-.23L230.32,138.1a11.82,11.82,0,0,0,0-20.2Zm-4.18,13.37L82.06,219.39a4,4,0,0,1-4.07.07,3.77,3.77,0,0,1-2-3.35V39.89a3.77,3.77,0,0,1,2-3.35,4,4,0,0,1,4.07.07l144.08,88.12a3.8,3.8,0,0,1,0,6.54Z"}))]]),_v=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM76,108a16,16,0,1,1,16,16A16,16,0,0,1,76,108Zm112,0a12,12,0,0,1-12,12H152a12,12,0,0,1,0-24h24A12,12,0,0,1,188,108Zm-9.61,50c-11,19.06-29.39,30-50.39,30s-39.36-10.93-50.39-30a12,12,0,0,1,20.78-12c3.89,6.73,12.91,18,29.61,18s25.72-11.28,29.61-18a12,12,0,1,1,20.78,12Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z",opacity:"0.2"}),S.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm104,0a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h24A8,8,0,0,1,184,108Zm-9.08,48c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM92,96a12,12,0,1,1-12,12A12,12,0,0,1,92,96Zm82.92,60c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8ZM184,116H152a8,8,0,0,1,0-16h32a8,8,0,0,1,0,16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218ZM82,108a10,10,0,1,1,10,10A10,10,0,0,1,82,108Zm100,0a6,6,0,0,1-6,6H152a6,6,0,0,1,0-12h24A6,6,0,0,1,182,108Zm-8.81,47c-9.92,17.16-26.39,27-45.19,27s-35.27-9.84-45.19-27a6,6,0,0,1,10.38-6c7.84,13.54,20.2,21,34.81,21s27-7.46,34.81-21a6,6,0,1,1,10.38,6Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm104,0a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h24A8,8,0,0,1,184,108Zm-9.08,48c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.93-28a8,8,0,1,1,13.86-8c7.46,12.91,19.2,20,33.07,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28Zm0,192a92,92,0,1,1,92-92A92.1,92.1,0,0,1,128,220ZM84,108a8,8,0,1,1,8,8A8,8,0,0,1,84,108Zm96,0a4,4,0,0,1-4,4H152a4,4,0,0,1,0-8h24A4,4,0,0,1,180,108Zm-8.54,46c-9.55,16.52-25.39,26-43.46,26s-33.91-9.48-43.46-26a4,4,0,0,1,6.92-4c8.21,14.19,21.19,22,36.54,22s28.33-7.81,36.54-22a4,4,0,1,1,6.92,4Z"}))]]),yv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M199,125.31l-49.88-18.39L130.69,57a19.92,19.92,0,0,0-37.38,0L74.92,106.92,25,125.31a19.92,19.92,0,0,0,0,37.38l49.88,18.39L93.31,231a19.92,19.92,0,0,0,37.38,0l18.39-49.88L199,162.69a19.92,19.92,0,0,0,0-37.38Zm-63.38,35.16a12,12,0,0,0-7.11,7.11L112,212.28l-16.47-44.7a12,12,0,0,0-7.11-7.11L43.72,144l44.7-16.47a12,12,0,0,0,7.11-7.11L112,75.72l16.47,44.7a12,12,0,0,0,7.11,7.11L180.28,144ZM140,40a12,12,0,0,1,12-12h12V16a12,12,0,0,1,24,0V28h12a12,12,0,0,1,0,24H188V64a12,12,0,0,1-24,0V52H152A12,12,0,0,1,140,40ZM252,88a12,12,0,0,1-12,12h-4v4a12,12,0,0,1-24,0v-4h-4a12,12,0,0,1,0-24h4V72a12,12,0,0,1,24,0v4h4A12,12,0,0,1,252,88Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z",opacity:"0.2"}),S.createElement("path",{d:"M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M196.89,130.94,144.4,111.6,125.06,59.11a13.92,13.92,0,0,0-26.12,0L79.6,111.6,27.11,130.94a13.92,13.92,0,0,0,0,26.12L79.6,176.4l19.34,52.49a13.92,13.92,0,0,0,26.12,0L144.4,176.4l52.49-19.34a13.92,13.92,0,0,0,0-26.12Zm-4.15,14.86-55.08,20.3a6,6,0,0,0-3.56,3.56l-20.3,55.08a1.92,1.92,0,0,1-3.6,0L89.9,169.66a6,6,0,0,0-3.56-3.56L31.26,145.8a1.92,1.92,0,0,1,0-3.6l55.08-20.3a6,6,0,0,0,3.56-3.56l20.3-55.08a1.92,1.92,0,0,1,3.6,0l20.3,55.08a6,6,0,0,0,3.56,3.56l55.08,20.3a1.92,1.92,0,0,1,0,3.6ZM146,40a6,6,0,0,1,6-6h18V16a6,6,0,0,1,12,0V34h18a6,6,0,0,1,0,12H182V64a6,6,0,0,1-12,0V46H152A6,6,0,0,1,146,40ZM246,88a6,6,0,0,1-6,6H230v10a6,6,0,0,1-12,0V94H208a6,6,0,0,1,0-12h10V72a6,6,0,0,1,12,0V82h10A6,6,0,0,1,246,88Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M196.2,132.81l-53.36-19.65L123.19,59.8a11.93,11.93,0,0,0-22.38,0L81.16,113.16,27.8,132.81a11.93,11.93,0,0,0,0,22.38l53.36,19.65,19.65,53.36a11.93,11.93,0,0,0,22.38,0l19.65-53.36,53.36-19.65a11.93,11.93,0,0,0,0-22.38Zm-2.77,14.87L138.35,168a4,4,0,0,0-2.37,2.37l-20.3,55.08a3.92,3.92,0,0,1-7.36,0L88,170.35A4,4,0,0,0,85.65,168l-55.08-20.3a3.92,3.92,0,0,1,0-7.36L85.65,120A4,4,0,0,0,88,117.65l20.3-55.08a3.92,3.92,0,0,1,7.36,0L136,117.65a4,4,0,0,0,2.37,2.37l55.08,20.3a3.92,3.92,0,0,1,0,7.36ZM148,40a4,4,0,0,1,4-4h20V16a4,4,0,0,1,8,0V36h20a4,4,0,0,1,0,8H180V64a4,4,0,0,1-8,0V44H152A4,4,0,0,1,148,40Zm96,48a4,4,0,0,1-4,4H228v12a4,4,0,0,1-8,0V92H208a4,4,0,0,1,0-8h12V72a4,4,0,0,1,8,0V84h12A4,4,0,0,1,244,88Z"}))]]),Mv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M157.27,21.22a12,12,0,0,0-12.64,1.31L75.88,76H32A20,20,0,0,0,12,96v64a20,20,0,0,0,20,20H75.88l68.75,53.47A12,12,0,0,0,164,224V32A12,12,0,0,0,157.27,21.22ZM36,100H68v56H36Zm104,99.46L92,162.13V93.87l48-37.33ZM212,128a44,44,0,0,1-11,29.11,12,12,0,1,1-18-15.88,20,20,0,0,0,0-26.43,12,12,0,0,1,18-15.86A43.94,43.94,0,0,1,212,128Zm40,0a83.87,83.87,0,0,1-21.39,56,12,12,0,0,1-17.89-16,60,60,0,0,0,0-80,12,12,0,1,1,17.88-16A83.87,83.87,0,0,1,252,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M80,88v80H32a8,8,0,0,1-8-8V96a8,8,0,0,1,8-8Z",opacity:"0.2"}),S.createElement("path",{d:"M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M160,32.25V223.69a8.29,8.29,0,0,1-3.91,7.18,8,8,0,0,1-9-.56l-65.57-51A4,4,0,0,1,80,176.16V79.84a4,4,0,0,1,1.55-3.15l65.57-51a8,8,0,0,1,10,.16A8.27,8.27,0,0,1,160,32.25ZM60,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H60a4,4,0,0,0,4-4V84A4,4,0,0,0,60,80Zm126.77,20.84a8,8,0,0,0-.72,11.3,24,24,0,0,1,0,31.72,8,8,0,1,0,12,10.58,40,40,0,0,0,0-52.88A8,8,0,0,0,186.74,100.84Zm40.89-26.17a8,8,0,1,0-11.92,10.66,64,64,0,0,1,0,85.34,8,8,0,1,0,11.92,10.66,80,80,0,0,0,0-106.66Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M154.64,26.61a6,6,0,0,0-6.32.65L77.94,82H32A14,14,0,0,0,18,96v64a14,14,0,0,0,14,14H77.94l70.38,54.74A6,6,0,0,0,158,224V32A6,6,0,0,0,154.64,26.61ZM30,160V96a2,2,0,0,1,2-2H74v68H32A2,2,0,0,1,30,160Zm116,51.73L86,165.07V90.93l60-46.66Zm50.53-108.85a38,38,0,0,1,0,50.24,6,6,0,1,1-9-7.94,26,26,0,0,0,0-34.37,6,6,0,0,1,9-7.93ZM246,128a77.86,77.86,0,0,1-19.86,52,6,6,0,1,1-8.94-8,66,66,0,0,0,0-88,6,6,0,1,1,8.94-8A77.86,77.86,0,0,1,246,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M153.76,28.41a4,4,0,0,0-4.22.43L78.63,84H32A12,12,0,0,0,20,96v64a12,12,0,0,0,12,12H78.63l70.91,55.16A4.07,4.07,0,0,0,152,228a3.92,3.92,0,0,0,1.76-.41A4,4,0,0,0,156,224V32A4,4,0,0,0,153.76,28.41ZM28,160V96a4,4,0,0,1,4-4H76v72H32A4,4,0,0,1,28,160Zm120,55.82L84,166V90l64-49.78Zm47-111.61a36,36,0,0,1,0,47.59,4,4,0,1,1-6-5.3,28,28,0,0,0,0-37,4,4,0,0,1,6-5.28ZM244,128a75.88,75.88,0,0,1-19.35,50.67,4,4,0,0,1-6-5.34,68,68,0,0,0,0-90.66,4,4,0,0,1,6-5.34A75.88,75.88,0,0,1,244,128Z"}))]]),Sv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M56.88,31.93A12,12,0,1,0,39.12,48.07L64.51,76H32A20,20,0,0,0,12,96v64a20,20,0,0,0,20,20H75.88l68.75,53.47A12,12,0,0,0,164,224V185.44l35.12,38.63a12,12,0,0,0,17.76-16.14ZM36,100H68v56H36Zm104,99.46L92,162.13V106.24L140,159Zm-31-134a12,12,0,0,1,2.11-16.84l33.51-26.07A12,12,0,0,1,164,32V94.94a12,12,0,0,1-24,0V56.54l-14.15,11A12,12,0,0,1,109,65.44Zm74,49.35a12,12,0,0,1,18-15.85,44,44,0,0,1,5.55,50.21,12,12,0,0,1-21-11.55A19.67,19.67,0,0,0,188,128,20,20,0,0,0,183,114.79ZM252,128a84.18,84.18,0,0,1-19.11,53.35,12,12,0,1,1-18.53-15.25A60,60,0,0,0,212.73,88a12,12,0,1,1,17.88-16A83.87,83.87,0,0,1,252,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M80,88v80H32a8,8,0,0,1-8-8V96a8,8,0,0,1,8-8Z",opacity:"0.2"}),S.createElement("path",{d:"M53.92,34.62A8,8,0,1,0,42.08,45.38L73.55,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V175.09l42.08,46.29a8,8,0,1,0,11.84-10.76ZM32,96H72v64H32ZM144,207.64,88,164.09V95.89l56,61.6Zm42-63.77a24,24,0,0,0,0-31.72,8,8,0,1,1,12-10.57,40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.59Zm-80.16-76a8,8,0,0,1,1.4-11.23l39.85-31A8,8,0,0,1,160,32v74.83a8,8,0,0,1-16,0V48.36l-26.94,21A8,8,0,0,1,105.84,67.91ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M213.92,210.62a8,8,0,1,1-11.84,10.76L160,175.09v48.6a8.29,8.29,0,0,1-3.91,7.18,8,8,0,0,1-9-.56l-65.55-51A4,4,0,0,1,80,176.18V87.09L42.08,45.38A8,8,0,1,1,53.92,34.62Zm-27.21-55.46a8,8,0,0,0,11.29-.7,40,40,0,0,0,0-52.88,8,8,0,1,0-12,10.57,24,24,0,0,1,0,31.72A8,8,0,0,0,186.71,155.16Zm40.92-80.49a8,8,0,1,0-11.92,10.66,64,64,0,0,1,0,85.34,8,8,0,1,0,11.92,10.66,80,80,0,0,0,0-106.66ZM153,119.87a4,4,0,0,0,7-2.7V32.25a8.27,8.27,0,0,0-2.88-6.4,8,8,0,0,0-10-.16L103.83,59.33a4,4,0,0,0-.5,5.85ZM60,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H60a4,4,0,0,0,4-4V84A4,4,0,0,0,60,80Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M52.44,36A6,6,0,0,0,43.56,44L78,81.94l-.08.06H32A14,14,0,0,0,18,96v64a14,14,0,0,0,14,14H77.94l70.38,54.74A6,6,0,0,0,158,224V169.92L203.56,220a6,6,0,0,0,8.88-8.08ZM30,160V96a2,2,0,0,1,2-2H74v68H32A2,2,0,0,1,30,160Zm116,51.73L86,165.07V90.93l.11-.08L146,156.72Zm41.5-66.53a26,26,0,0,0,0-34.37,6,6,0,1,1,9-7.93,38,38,0,0,1,0,50.24,6,6,0,0,1-9-7.94ZM107.41,66.68a6,6,0,0,1,1.06-8.42l39.85-31A6,6,0,0,1,158,32v74.83a6,6,0,0,1-12,0V44.27L115.83,67.73A6,6,0,0,1,107.41,66.68ZM246,128a77.86,77.86,0,0,1-19.86,52,6,6,0,1,1-8.94-8,66,66,0,0,0,0-88,6,6,0,1,1,8.94-8A77.86,77.86,0,0,1,246,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M53.92,34.62A8,8,0,1,0,42.08,45.38L73.55,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V175.09l42.08,46.29a8,8,0,1,0,11.84-10.76ZM32,96H72v64H32ZM144,207.64,88,164.09V95.89l56,61.6Zm42-63.77a24,24,0,0,0,0-31.72,8,8,0,1,1,12-10.57,40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.59Zm-80.16-76a8,8,0,0,1,1.4-11.23l39.85-31A8,8,0,0,1,160,32v74.83a8,8,0,0,1-16,0V48.36l-26.94,21A8,8,0,0,1,105.84,67.91ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M51,37.31A4,4,0,0,0,45,42.69L81,82.19,78.63,84H32A12,12,0,0,0,20,96v64a12,12,0,0,0,12,12H78.63l70.91,55.16A4.07,4.07,0,0,0,152,228a3.92,3.92,0,0,0,1.76-.41A4,4,0,0,0,156,224V164.75l49,53.94a4,4,0,1,0,5.92-5.38ZM28,160V96a4,4,0,0,1,4-4H76v72H32A4,4,0,0,1,28,160Zm120,55.82L84,166V90l2.35-1.83L148,156Zm41-69.3a28,28,0,0,0,0-37,4,4,0,1,1,6-5.29,36,36,0,0,1,0,47.59,4,4,0,1,1-6-5.29ZM109,65.45a4,4,0,0,1,.7-5.61l39.85-31A4,4,0,0,1,156,32v74.83a4,4,0,0,1-8,0V40.18l-33.39,26A4,4,0,0,1,109,65.45ZM244,128a75.88,75.88,0,0,1-19.35,50.67,4,4,0,0,1-6-5.34,68,68,0,0,0,0-90.66,4,4,0,0,1,6-5.34A75.88,75.88,0,0,1,244,128Z"}))]]),Ev=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M184,128a56,56,0,1,1-56-56A56,56,0,0,1,184,128Z",opacity:"0.2"}),S.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M122,40V16a6,6,0,0,1,12,0V40a6,6,0,0,1-12,0Zm68,88a62,62,0,1,1-62-62A62.07,62.07,0,0,1,190,128Zm-12,0a50,50,0,1,0-50,50A50.06,50.06,0,0,0,178,128ZM59.76,68.24a6,6,0,1,0,8.48-8.48l-16-16a6,6,0,0,0-8.48,8.48Zm0,119.52-16,16a6,6,0,1,0,8.48,8.48l16-16a6,6,0,1,0-8.48-8.48ZM192,70a6,6,0,0,0,4.24-1.76l16-16a6,6,0,0,0-8.48-8.48l-16,16A6,6,0,0,0,192,70Zm4.24,117.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48-8.48ZM46,128a6,6,0,0,0-6-6H16a6,6,0,0,0,0,12H40A6,6,0,0,0,46,128Zm82,82a6,6,0,0,0-6,6v24a6,6,0,0,0,12,0V216A6,6,0,0,0,128,210Zm112-88H216a6,6,0,0,0,0,12h24a6,6,0,0,0,0-12Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M124,40V16a4,4,0,0,1,8,0V40a4,4,0,0,1-8,0Zm64,88a60,60,0,1,1-60-60A60.07,60.07,0,0,1,188,128Zm-8,0a52,52,0,1,0-52,52A52.06,52.06,0,0,0,180,128ZM61.17,66.83a4,4,0,0,0,5.66-5.66l-16-16a4,4,0,0,0-5.66,5.66Zm0,122.34-16,16a4,4,0,0,0,5.66,5.66l16-16a4,4,0,0,0-5.66-5.66ZM192,68a4,4,0,0,0,2.83-1.17l16-16a4,4,0,1,0-5.66-5.66l-16,16A4,4,0,0,0,192,68Zm2.83,121.17a4,4,0,0,0-5.66,5.66l16,16a4,4,0,0,0,5.66-5.66ZM40,124H16a4,4,0,0,0,0,8H40a4,4,0,0,0,0-8Zm88,88a4,4,0,0,0-4,4v24a4,4,0,0,0,8,0V216A4,4,0,0,0,128,212Zm112-88H216a4,4,0,0,0,0,8h24a4,4,0,0,0,0-8Z"}))]]),wv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M60,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0ZM88,20A12,12,0,0,0,76,32V224a12,12,0,0,0,24,0V32A12,12,0,0,0,88,20Zm40,32a12,12,0,0,0-12,12V192a12,12,0,0,0,24,0V64A12,12,0,0,0,128,52Zm40,32a12,12,0,0,0-12,12v64a12,12,0,0,0,24,0V96A12,12,0,0,0,168,84Zm40-16a12,12,0,0,0-12,12v96a12,12,0,0,0,24,0V80A12,12,0,0,0,208,68Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,96v64H48V96Z",opacity:"0.2"}),S.createElement("path",{d:"M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,152a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,32a8,8,0,0,1-16,0V72a8,8,0,0,1,16,0Zm32-16a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Zm32-16a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,8a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M54,96v64a6,6,0,0,1-12,0V96a6,6,0,0,1,12,0ZM88,26a6,6,0,0,0-6,6V224a6,6,0,0,0,12,0V32A6,6,0,0,0,88,26Zm40,32a6,6,0,0,0-6,6V192a6,6,0,0,0,12,0V64A6,6,0,0,0,128,58Zm40,32a6,6,0,0,0-6,6v64a6,6,0,0,0,12,0V96A6,6,0,0,0,168,90Zm40-16a6,6,0,0,0-6,6v96a6,6,0,0,0,12,0V80A6,6,0,0,0,208,74Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M52,96v64a4,4,0,0,1-8,0V96a4,4,0,0,1,8,0ZM88,28a4,4,0,0,0-4,4V224a4,4,0,0,0,8,0V32A4,4,0,0,0,88,28Zm40,32a4,4,0,0,0-4,4V192a4,4,0,0,0,8,0V64A4,4,0,0,0,128,60Zm40,32a4,4,0,0,0-4,4v64a4,4,0,0,0,8,0V96A4,4,0,0,0,168,92Zm40-16a4,4,0,0,0-4,4v96a4,4,0,0,0,8,0V80A4,4,0,0,0,208,76Z"}))]]),Tv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M24,104a12,12,0,0,1,0-24h96a12,12,0,0,0,0-24,15.07,15.07,0,0,0-10.26,4.45,12,12,0,0,1-17-16.9A39.34,39.34,0,0,1,120,32a36,36,0,0,1,0,72ZM208,68a39.34,39.34,0,0,0-27.3,11.55,12,12,0,0,0,17,16.9A15.07,15.07,0,0,1,208,92a12,12,0,0,1,0,24H32a12,12,0,0,0,0,24H208a36,36,0,0,0,0-72Zm-56,84H40a12,12,0,0,0,0,24H152a12,12,0,0,1,0,24,15.11,15.11,0,0,1-10.27-4.45,12,12,0,1,0-17,16.9A39.34,39.34,0,0,0,152,224a36,36,0,0,0,0-72Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,96a24,24,0,1,1,24-24A24,24,0,0,1,120,96Zm88-16a24,24,0,1,0,24,24A24,24,0,0,0,208,80Zm-56,80a24,24,0,1,0,24,24A24,24,0,0,0,152,160Z",opacity:"0.2"}),S.createElement("path",{d:"M184,184a32,32,0,0,1-32,32c-13.7,0-26.95-8.93-31.5-21.22a8,8,0,0,1,15-5.56C137.74,195.27,145,200,152,200a16,16,0,0,0,0-32H40a8,8,0,0,1,0-16H152A32,32,0,0,1,184,184Zm-64-80a32,32,0,0,0,0-64c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C105.74,60.73,113,56,120,56a16,16,0,0,1,0,32H24a8,8,0,0,0,0,16Zm88-32c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C193.74,92.73,201,88,208,88a16,16,0,0,1,0,32H32a8,8,0,0,0,0,16H208a32,32,0,0,0,0-64Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,104H24a8,8,0,0,1-8-8.53A8.17,8.17,0,0,1,24.27,88H112a8,8,0,0,0,8-8.53A8.17,8.17,0,0,0,111.73,72H92.29a4,4,0,0,1-4-4.58A32,32,0,1,1,120,104Zm119.92-2.29a32,32,0,0,0-63.59-2.29,4,4,0,0,0,4,4.58h19.44a8.17,8.17,0,0,1,8.25,7.47,8,8,0,0,1-8,8.53H32.27A8.17,8.17,0,0,0,24,127.47,8,8,0,0,0,32,136H208A32,32,0,0,0,239.92,101.71ZM152,152H40.27A8.17,8.17,0,0,0,32,159.47,8,8,0,0,0,40,168H143.73a8.17,8.17,0,0,1,8.25,7.47,8,8,0,0,1-8,8.53H124.29a4,4,0,0,0-4,4.58A32,32,0,1,0,152,152Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M182,184a30,30,0,0,1-30,30c-12.9,0-25.36-8.38-29.63-19.92a6,6,0,0,1,11.26-4.16C136.13,196.69,144.2,202,152,202a18,18,0,0,0,0-36H40a6,6,0,0,1,0-12H152A30,30,0,0,1,182,184ZM150,72a30,30,0,0,0-30-30c-12.9,0-25.36,8.38-29.63,19.92a6,6,0,1,0,11.26,4.16C104.13,59.31,112.2,54,120,54a18,18,0,0,1,0,36H24a6,6,0,0,0,0,12h96A30,30,0,0,0,150,72Zm58,2c-12.9,0-25.36,8.38-29.63,19.92a6,6,0,1,0,11.26,4.16C192.13,91.31,200.2,86,208,86a18,18,0,0,1,0,36H32a6,6,0,0,0,0,12H208a30,30,0,0,0,0-60Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M184,184a32,32,0,0,1-32,32c-13.7,0-26.95-8.93-31.5-21.22a8,8,0,0,1,15-5.56C137.74,195.27,145,200,152,200a16,16,0,0,0,0-32H40a8,8,0,0,1,0-16H152A32,32,0,0,1,184,184Zm-64-80a32,32,0,0,0,0-64c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C105.74,60.73,113,56,120,56a16,16,0,0,1,0,32H24a8,8,0,0,0,0,16Zm88-32c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C193.74,92.73,201,88,208,88a16,16,0,0,1,0,32H32a8,8,0,0,0,0,16H208a32,32,0,0,0,0-64Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M180,184a28,28,0,0,1-28,28c-12.09,0-23.76-7.83-27.75-18.61a4,4,0,1,1,7.5-2.78C134.58,198.24,143.28,204,152,204a20,20,0,0,0,0-40H40a4,4,0,0,1,0-8H152A28,28,0,0,1,180,184ZM148,72a28,28,0,0,0-28-28c-12.09,0-23.76,7.83-27.75,18.61a4,4,0,0,0,7.5,2.78C102.58,57.76,111.28,52,120,52a20,20,0,0,1,0,40H24a4,4,0,0,0,0,8h96A28,28,0,0,0,148,72Zm60,4c-12.09,0-23.76,7.83-27.75,18.61a4,4,0,1,0,7.5,2.78C190.58,89.76,199.28,84,208,84a20,20,0,0,1,0,40H32a4,4,0,0,0,0,8H208a28,28,0,0,0,0-56Z"}))]]),Av=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",opacity:"0.2"}),S.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M202.83,197.17a4,4,0,0,1-5.66,5.66L128,133.66,58.83,202.83a4,4,0,0,1-5.66-5.66L122.34,128,53.17,58.83a4,4,0,0,1,5.66-5.66L128,122.34l69.17-69.17a4,4,0,1,1,5.66,5.66L133.66,128Z"}))]]),Cv=S.createContext({color:"currentColor",size:"1em",weight:"regular",mirrored:!1}),fn=S.forwardRef((s,e)=>{const{alt:t,color:r,size:a,weight:l,mirrored:c,children:d,weights:f,...m}=s,{color:p="currentColor",size:v,weight:y="regular",mirrored:g=!1,...E}=S.useContext(Cv);return S.createElement("svg",{ref:e,xmlns:"http://www.w3.org/2000/svg",width:a??v,height:a??v,fill:r??p,viewBox:"0 0 256 256",transform:c||g?"scale(-1, 1)":void 0,...E,...m},!!t&&S.createElement("title",null,t),d,f.get(l??y))});fn.displayName="IconBase";const r1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:sv}));r1.displayName="ArrowCounterClockwiseIcon";const qf=r1,s1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:av}));s1.displayName="ArrowRightIcon";const a1=s1,o1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:ov}));o1.displayName="ArrowUpIcon";const bv=o1,l1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:lv}));l1.displayName="ArrowsOutCardinalIcon";const Rv=l1,c1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:cv}));c1.displayName="ButterflyIcon";const Pv=c1,u1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:uv}));u1.displayName="CaretLeftIcon";const d1=u1,f1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:dv}));f1.displayName="CaretRightIcon";const Lv=f1,h1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:fv}));h1.displayName="HandGrabbingIcon";const p1=h1,m1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:hv}));m1.displayName="HeartIcon";const Dv=m1,g1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:pv}));g1.displayName="MagnifyingGlassMinusIcon";const v1=g1,x1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:mv}));x1.displayName="MagnifyingGlassPlusIcon";const _1=x1,y1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:gv}));y1.displayName="MoonIcon";const Iv=y1,M1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:vv}));M1.displayName="PauseIcon";const S1=M1,E1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:xv}));E1.displayName="PlayIcon";const sf=E1,w1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:_v}));w1.displayName="SmileyWinkIcon";const Nv=w1,T1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:yv}));T1.displayName="SparkleIcon";const Uv=T1,A1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Mv}));A1.displayName="SpeakerHighIcon";const Fv=A1,C1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Sv}));C1.displayName="SpeakerSlashIcon";const zv=C1,b1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Ev}));b1.displayName="SunIcon";const Ov=b1,R1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:wv}));R1.displayName="WaveformIcon";const kv=R1,P1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Tv}));P1.displayName="WindIcon";const Bv=P1,L1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Av}));L1.displayName="XIcon";const Vv=L1;class Hv{constructor(){this.ctx=null,this.master=null,this.muted=!0,this.voiceDucking=!1,this.chordInterval=null,this.chordIdx=0,this.chords=[[174.61,220,261.63,329.63],[146.83,220,261.63,329.63],[220,261.63,329.63,392],[196,246.94,293.66,392]]}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.setValueAtTime(1e-4,this.ctx.currentTime),this.master.connect(this.ctx.destination))}start(){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.muted=!1;const e=this.ctx.currentTime,t=this.voiceDucking?.135:.16;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(t,e,.7),this.playPadChord(),this.chordInterval||(this.chordInterval=setInterval(()=>{this.muted||this.playPadChord()},6400))}setVoiceDuck(e){if(this.voiceDucking=!!e,!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(this.voiceDucking?.135:.16,t,.55)}toggle(){return this.muted?(this.start(),!0):(this.muted=!0,this.ctx&&this.master&&this.master.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.35),!1)}playPadChord(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.chords[this.chordIdx%this.chords.length];this.chordIdx++;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(this.voiceDucking?510:680,e),r.connect(this.master),t.forEach((a,l)=>{const c=this.ctx.createOscillator(),d=this.ctx.createGain();c.type=l%2===0?"sine":"triangle",c.frequency.setValueAtTime(a,e),d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.085,e+1.8),d.gain.exponentialRampToValueAtTime(8e-4,e+7.2),c.connect(d),d.connect(r),c.start(e+l*.08),c.stop(e+7.4)})}playChime(e=[523.25,659.25,783.99,1046.5]){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime;e.forEach((r,a)=>{const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(r,t+a*.09),c.gain.setValueAtTime(1e-4,t+a*.09),c.gain.linearRampToValueAtTime(.11,t+a*.09+.04),c.gain.exponentialRampToValueAtTime(5e-4,t+a*.09+2.4),l.connect(c),c.connect(this.master),l.start(t+a*.09),l.stop(t+a*.09+2.6)})}}const ln=new Hv;function Dc(s){return s<0?0:s>1?1:s}function $e(s,e,t){const r=Dc((t-s)/(e-s));return r*r*(3-2*r)}function zc(s,e,t){return Dc((s-e)/(t-e))}function Mr(s,e,t,r,a){const l=t<=e?1:$e(e,t,s),c=a<=r?1:1-$e(r,a,s);return l*c}const Yl=[{p:0,top:[92,14,37],bot:[28,4,12]},{p:.08,top:[72,28,46],bot:[28,12,24]},{p:.21,top:[10,14,34],bot:[6,8,22]},{p:.275,top:[34,6,20],bot:[10,2,8]},{p:.34,top:[38,10,28],bot:[8,3,12]},{p:.46,top:[34,14,56],bot:[8,3,16]},{p:.62,top:[34,5,16],bot:[8,2,7]},{p:.8,top:[38,6,16],bot:[10,2,8]},{p:.85,top:[10,18,38],bot:[6,11,26]},{p:.91,top:[26,15,42],bot:[14,8,28]},{p:.96,top:[88,13,34],bot:[34,4,14]},{p:1,top:[98,14,38],bot:[30,3,12]}];function Gv(s){let e=0;for(;e<Yl.length-2&&s>Yl[e+1].p;)e++;const t=Yl[e],r=Yl[e+1],a=$e(t.p,r.p,s),l=(f,m)=>Math.round(f+(m-f)*a),c=`rgb(${l(t.top[0],r.top[0])}, ${l(t.top[1],r.top[1])}, ${l(t.top[2],r.top[2])})`,d=`rgb(${l(t.bot[0],r.bot[0])}, ${l(t.bot[1],r.bot[1])}, ${l(t.bot[2],r.bot[2])})`;return`radial-gradient(ellipse at 50% 42%, ${c} 0%, ${d} 86%)`}let Op=!1;function Wv(){const{ctx:s,master:e,muted:t}=ln;if(t||!e||(s==null?void 0:s.state)!=="running")return;const r=s.createBuffer(1,Math.floor(s.sampleRate*.83),s.sampleRate),a=r.getChannelData(0);for(let m=0;m<a.length;m++){const p=m/s.sampleRate;a[m]=(Math.random()*2-1)*(.64+.36*Math.sin(210*p))}const l=s.createBufferSource(),c=s.createBiquadFilter(),d=s.createGain(),f=s.currentTime;l.buffer=r,c.type="bandpass",c.Q.value=1.3,c.frequency.setValueAtTime(1900,f),c.frequency.exponentialRampToValueAtTime(370,f+.42),c.frequency.exponentialRampToValueAtTime(100,f+.8),d.gain.setValueAtTime(.001,f),d.gain.linearRampToValueAtTime(.88,f+.009),d.gain.exponentialRampToValueAtTime(.001,f+.82),l.connect(c).connect(d).connect(e),l.start(f)}function Zv(s){Op||!s||document.hidden||(Op=!0,s.classList.add("rush"),Wv())}function jv({node:s}){return O.jsx("div",{ref:s,className:"garden-scare","aria-hidden":"true",children:O.jsxs("svg",{viewBox:"-250 -260 500 600",children:[O.jsxs("defs",{children:[O.jsxs("radialGradient",{id:"bone",cx:".46",cy:".35",r:".61",children:[O.jsx("stop",{stopColor:"#ffffed"}),O.jsx("stop",{offset:".46",stopColor:"#b6b0a3"}),O.jsx("stop",{offset:".75",stopColor:"#514441"}),O.jsx("stop",{offset:"1",stopColor:"#080306"})]}),O.jsxs("radialGradient",{id:"socket",children:[O.jsx("stop",{offset:".61"}),O.jsx("stop",{offset:".8",stopColor:"#16060a"}),O.jsx("stop",{offset:"1",stopColor:"#311216",stopOpacity:"0"})]}),O.jsxs("linearGradient",{id:"fang",x2:"0",y2:"1",children:[O.jsx("stop",{stopColor:"#2b0d0a"}),O.jsx("stop",{offset:".44",stopColor:"#958369"}),O.jsx("stop",{offset:"1",stopColor:"#fffce1"})]})]}),O.jsx("path",{fill:"url(#bone)",d:"M-199 -59 Q-235 -249 0 -256 Q237 -248 195 -58 L174 56 Q130 90 106 229 Q90 312 0 323 Q-94 317 -108 225 Q-137 91 -178 65Z"}),[-1,1].map(e=>O.jsxs("g",{transform:"scale("+e+" 1)",children:[Array.from({length:36},(t,r)=>O.jsx("path",{fill:"none",stroke:r%4?"#060205":"#221318",strokeWidth:2+r%8,d:`M${r*5-15} -274 Q${240-r*3} -142 ${166+r*1.6} 12 T${115+Math.sin(r)*83} 349`},r)),O.jsx("path",{fill:"#291310",opacity:".8",d:"M18 -86L24 -132 50 -151 39 -199 56 -154 31 -130 31 -107 56 -127 30 -96Z"}),O.jsx("ellipse",{cx:"93",cy:"-43",rx:"98",ry:"102",fill:"url(#socket)"}),Array.from({length:11},(t,r)=>O.jsx("path",{fill:"#100409",opacity:".77",d:`M${41+r*10} -22 l${r+1} ${44+Math.sin(r*8)*38} l8 -60Z`},r)),O.jsx("circle",{cx:"87",cy:"-39",r:"26",fill:"#6c0b09"}),O.jsx("circle",{cx:"87",cy:"-39",r:"20",fill:"url(#bone)"}),O.jsx("circle",{cx:"85",cy:"-38",r:"11"}),O.jsx("circle",{cx:"79",cy:"-44",r:"4",fill:"white"}),O.jsx("path",{d:"M4 -16 Q14 19 29 30 Q31 47 5 38Z",fill:"#1c0909"})]},e)),O.jsxs("g",{className:"jaw",children:[O.jsx("path",{fill:"#030103",stroke:"#390c12",strokeWidth:"9",d:"M-127 46 Q0 93 127 43 C95 94 105 283 0 287 C-110 282 -89 101 -127 46Z"}),[0,1].map(e=>O.jsx("g",{transform:e?"translate(0 342) scale(.76 -1)":"",children:Array.from({length:17},(t,r)=>{const a=(r-8)*13,l=e?60+a*a*.006:72-a*a*.002;return O.jsx("path",{transform:`translate(${a} ${l}) rotate(${a*.16})`,d:`M-7 0 Q0 -7 7 0 L${Math.sin(r)*4} ${23+Math.cos(r*3)*8+(r===2||r===14?30:0)}Z`,fill:"url(#fang)"},r)})},e))]})]})})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $f="170",Xv=0,kp=1,Yv=2,D1=1,qv=2,yr=3,Rr=0,Jn=1,Wn=2,wr=0,ba=1,Tr=2,Bp=3,Vp=4,$v=5,Ls=100,Kv=101,Jv=102,Qv=103,ex=104,tx=200,nx=201,ix=202,rx=203,af=204,of=205,sx=206,ax=207,ox=208,lx=209,cx=210,ux=211,dx=212,fx=213,hx=214,lf=0,cf=1,uf=2,La=3,df=4,ff=5,hf=6,pf=7,I1=0,px=1,mx=2,ns=0,gx=1,vx=2,xx=3,Oc=4,_x=5,yx=6,Mx=7,N1=300,Da=301,Ia=302,mf=303,gf=304,kc=306,Ic=1e3,Sr=1001,vf=1002,xi=1003,Sx=1004,ql=1005,Kn=1006,Ed=1007,ts=1008,Pr=1009,U1=1010,F1=1011,Vo=1012,Kf=1013,Is=1014,sr=1015,Ar=1016,Jf=1017,Qf=1018,Na=1020,z1=35902,O1=1021,k1=1022,Ii=1023,B1=1024,V1=1025,Ra=1026,Ua=1027,eh=1028,th=1029,H1=1030,nh=1031,ih=1033,Tc=33776,Ac=33777,Cc=33778,bc=33779,xf=35840,_f=35841,yf=35842,Mf=35843,Sf=36196,Ef=37492,wf=37496,Tf=37808,Af=37809,Cf=37810,bf=37811,Rf=37812,Pf=37813,Lf=37814,Df=37815,If=37816,Nf=37817,Uf=37818,Ff=37819,zf=37820,Of=37821,Rc=36492,kf=36494,Bf=36495,G1=36283,Vf=36284,Hf=36285,Gf=36286,Ex=3200,wx=3201,Tx=0,Ax=1,es="",_n="srgb",Oa="srgb-linear",Bc="linear",qt="srgb",la=7680,Hp=519,Cx=512,bx=513,Rx=514,W1=515,Px=516,Lx=517,Dx=518,Ix=519,Wf=35044,Gp="300 es",Er=2e3,Nc=2001;class ka{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,c=a.length;l<c;l++)a[l].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Wp=1234567;const No=Math.PI/180,Ho=180/Math.PI;function Cr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[r&255]+Hn[r>>8&255]+Hn[r>>16&255]+Hn[r>>24&255]).toLowerCase()}function In(s,e,t){return Math.max(e,Math.min(t,s))}function rh(s,e){return(s%e+e)%e}function Nx(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function Ux(s,e,t){return s!==e?(t-s)/(e-s):0}function Uo(s,e,t){return(1-t)*s+t*e}function Fx(s,e,t,r){return Uo(s,e,1-Math.exp(-t*r))}function zx(s,e=1){return e-Math.abs(rh(s,e*2)-e)}function Ox(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function kx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Bx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Vx(s,e){return s+Math.random()*(e-s)}function Hx(s){return s*(.5-Math.random())}function Gx(s){s!==void 0&&(Wp=s);let e=Wp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Wx(s){return s*No}function Zx(s){return s*Ho}function jx(s){return(s&s-1)===0&&s!==0}function Xx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Yx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function qx(s,e,t,r,a){const l=Math.cos,c=Math.sin,d=l(t/2),f=c(t/2),m=l((e+r)/2),p=c((e+r)/2),v=l((e-r)/2),y=c((e-r)/2),g=l((r-e)/2),E=c((r-e)/2);switch(a){case"XYX":s.set(d*p,f*v,f*y,d*m);break;case"YZY":s.set(f*y,d*p,f*v,d*m);break;case"ZXZ":s.set(f*v,f*y,d*p,d*m);break;case"XZX":s.set(d*p,f*E,f*g,d*m);break;case"YXY":s.set(f*g,d*p,f*E,d*m);break;case"ZYZ":s.set(f*E,f*g,d*p,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ji(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Xt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const En={DEG2RAD:No,RAD2DEG:Ho,generateUUID:Cr,clamp:In,euclideanModulo:rh,mapLinear:Nx,inverseLerp:Ux,lerp:Uo,damp:Fx,pingpong:zx,smoothstep:Ox,smootherstep:kx,randInt:Bx,randFloat:Vx,randFloatSpread:Hx,seededRandom:Gx,degToRad:Wx,radToDeg:Zx,isPowerOfTwo:jx,ceilPowerOfTwo:Xx,floorPowerOfTwo:Yx,setQuaternionFromProperEuler:qx,normalize:Xt,denormalize:ji};class We{constructor(e=0,t=0){We.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(In(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*a+e.x,this.y=l*a+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rt{constructor(e,t,r,a,l,c,d,f,m){Rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,d,f,m)}set(e,t,r,a,l,c,d,f,m){const p=this.elements;return p[0]=e,p[1]=a,p[2]=d,p[3]=t,p[4]=l,p[5]=f,p[6]=r,p[7]=c,p[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],d=r[3],f=r[6],m=r[1],p=r[4],v=r[7],y=r[2],g=r[5],E=r[8],w=a[0],x=a[3],_=a[6],L=a[1],A=a[4],T=a[7],W=a[2],I=a[5],k=a[8];return l[0]=c*w+d*L+f*W,l[3]=c*x+d*A+f*I,l[6]=c*_+d*T+f*k,l[1]=m*w+p*L+v*W,l[4]=m*x+p*A+v*I,l[7]=m*_+p*T+v*k,l[2]=y*w+g*L+E*W,l[5]=y*x+g*A+E*I,l[8]=y*_+g*T+E*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],f=e[6],m=e[7],p=e[8];return t*c*p-t*d*m-r*l*p+r*d*f+a*l*m-a*c*f}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],f=e[6],m=e[7],p=e[8],v=p*c-d*m,y=d*f-p*l,g=m*l-c*f,E=t*v+r*y+a*g;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=v*w,e[1]=(a*m-p*r)*w,e[2]=(d*r-a*c)*w,e[3]=y*w,e[4]=(p*t-a*f)*w,e[5]=(a*l-d*t)*w,e[6]=g*w,e[7]=(r*f-m*t)*w,e[8]=(c*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,c,d){const f=Math.cos(l),m=Math.sin(l);return this.set(r*f,r*m,-r*(f*c+m*d)+c+e,-a*m,a*f,-a*(-m*c+f*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(wd.makeScale(e,t)),this}rotate(e){return this.premultiply(wd.makeRotation(-e)),this}translate(e,t){return this.premultiply(wd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wd=new Rt;function Z1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Go(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $x(){const s=Go("canvas");return s.style.display="block",s}const Zp={};function Do(s){s in Zp||(Zp[s]=!0,console.warn(s))}function Kx(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Jx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Qx(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Gt={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===qt&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===qt&&(s.r=Pa(s.r),s.g=Pa(s.g),s.b=Pa(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Bc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function br(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Pa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const jp=[.64,.33,.3,.6,.15,.06],Xp=[.2126,.7152,.0722],Yp=[.3127,.329],qp=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$p=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Gt.define({[Oa]:{primaries:jp,whitePoint:Yp,transfer:Bc,toXYZ:qp,fromXYZ:$p,luminanceCoefficients:Xp,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:jp,whitePoint:Yp,transfer:qt,toXYZ:qp,fromXYZ:$p,luminanceCoefficients:Xp,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}});let ca;class e_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ca===void 0&&(ca=Go("canvas")),ca.width=e.width,ca.height=e.height;const r=ca.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=ca}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Go("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let c=0;c<l.length;c++)l[c]=br(l[c]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(br(t[r]/255)*255):t[r]=br(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let t_=0;class j1{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let c=0,d=a.length;c<d;c++)a[c].isDataTexture?l.push(Td(a[c].image)):l.push(Td(a[c]))}else l=Td(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function Td(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?e_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let n_=0;class zn extends ka{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,r=Sr,a=Sr,l=Kn,c=ts,d=Ii,f=Pr,m=zn.DEFAULT_ANISOTROPY,p=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Cr(),this.name="",this.source=new j1(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=c,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=f,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==N1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ic:e.x=e.x-Math.floor(e.x);break;case Sr:e.x=e.x<0?0:1;break;case vf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ic:e.y=e.y-Math.floor(e.y);break;case Sr:e.y=e.y<0?0:1;break;case vf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=N1;zn.DEFAULT_ANISOTROPY=1;class yn{constructor(e=0,t=0,r=0,a=1){yn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*a+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*a+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*a+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*a+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const f=e.elements,m=f[0],p=f[4],v=f[8],y=f[1],g=f[5],E=f[9],w=f[2],x=f[6],_=f[10];if(Math.abs(p-y)<.01&&Math.abs(v-w)<.01&&Math.abs(E-x)<.01){if(Math.abs(p+y)<.1&&Math.abs(v+w)<.1&&Math.abs(E+x)<.1&&Math.abs(m+g+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const A=(m+1)/2,T=(g+1)/2,W=(_+1)/2,I=(p+y)/4,k=(v+w)/4,N=(E+x)/4;return A>T&&A>W?A<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(A),a=I/r,l=k/r):T>W?T<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(T),r=I/a,l=N/a):W<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(W),r=k/l,a=N/l),this.set(r,a,l,t),this}let L=Math.sqrt((x-E)*(x-E)+(v-w)*(v-w)+(y-p)*(y-p));return Math.abs(L)<.001&&(L=1),this.x=(x-E)/L,this.y=(v-w)/L,this.z=(y-p)/L,this.w=Math.acos((m+g+_-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i_ extends ka{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new yn(0,0,e,t),this.scissorTest=!1,this.viewport=new yn(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new zn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const c=r.count;for(let d=0;d<c;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new j1(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends i_{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class X1 extends zn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=xi,this.minFilter=xi,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class r_ extends zn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=xi,this.minFilter=xi,this.wrapR=Sr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zo{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,c,d){let f=r[a+0],m=r[a+1],p=r[a+2],v=r[a+3];const y=l[c+0],g=l[c+1],E=l[c+2],w=l[c+3];if(d===0){e[t+0]=f,e[t+1]=m,e[t+2]=p,e[t+3]=v;return}if(d===1){e[t+0]=y,e[t+1]=g,e[t+2]=E,e[t+3]=w;return}if(v!==w||f!==y||m!==g||p!==E){let x=1-d;const _=f*y+m*g+p*E+v*w,L=_>=0?1:-1,A=1-_*_;if(A>Number.EPSILON){const W=Math.sqrt(A),I=Math.atan2(W,_*L);x=Math.sin(x*I)/W,d=Math.sin(d*I)/W}const T=d*L;if(f=f*x+y*T,m=m*x+g*T,p=p*x+E*T,v=v*x+w*T,x===1-d){const W=1/Math.sqrt(f*f+m*m+p*p+v*v);f*=W,m*=W,p*=W,v*=W}}e[t]=f,e[t+1]=m,e[t+2]=p,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,a,l,c){const d=r[a],f=r[a+1],m=r[a+2],p=r[a+3],v=l[c],y=l[c+1],g=l[c+2],E=l[c+3];return e[t]=d*E+p*v+f*g-m*y,e[t+1]=f*E+p*y+m*v-d*g,e[t+2]=m*E+p*g+d*y-f*v,e[t+3]=p*E-d*v-f*y-m*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,c=e._order,d=Math.cos,f=Math.sin,m=d(r/2),p=d(a/2),v=d(l/2),y=f(r/2),g=f(a/2),E=f(l/2);switch(c){case"XYZ":this._x=y*p*v+m*g*E,this._y=m*g*v-y*p*E,this._z=m*p*E+y*g*v,this._w=m*p*v-y*g*E;break;case"YXZ":this._x=y*p*v+m*g*E,this._y=m*g*v-y*p*E,this._z=m*p*E-y*g*v,this._w=m*p*v+y*g*E;break;case"ZXY":this._x=y*p*v-m*g*E,this._y=m*g*v+y*p*E,this._z=m*p*E+y*g*v,this._w=m*p*v-y*g*E;break;case"ZYX":this._x=y*p*v-m*g*E,this._y=m*g*v+y*p*E,this._z=m*p*E-y*g*v,this._w=m*p*v+y*g*E;break;case"YZX":this._x=y*p*v+m*g*E,this._y=m*g*v+y*p*E,this._z=m*p*E-y*g*v,this._w=m*p*v-y*g*E;break;case"XZY":this._x=y*p*v-m*g*E,this._y=m*g*v-y*p*E,this._z=m*p*E+y*g*v,this._w=m*p*v+y*g*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],c=t[1],d=t[5],f=t[9],m=t[2],p=t[6],v=t[10],y=r+d+v;if(y>0){const g=.5/Math.sqrt(y+1);this._w=.25/g,this._x=(p-f)*g,this._y=(l-m)*g,this._z=(c-a)*g}else if(r>d&&r>v){const g=2*Math.sqrt(1+r-d-v);this._w=(p-f)/g,this._x=.25*g,this._y=(a+c)/g,this._z=(l+m)/g}else if(d>v){const g=2*Math.sqrt(1+d-r-v);this._w=(l-m)/g,this._x=(a+c)/g,this._y=.25*g,this._z=(f+p)/g}else{const g=2*Math.sqrt(1+v-r-d);this._w=(c-a)/g,this._x=(l+m)/g,this._y=(f+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(In(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,c=e._w,d=t._x,f=t._y,m=t._z,p=t._w;return this._x=r*p+c*d+a*m-l*f,this._y=a*p+c*f+l*d-r*m,this._z=l*p+c*m+r*f-a*d,this._w=c*p-r*d-a*f-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,c=this._w;let d=c*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=c,this._x=r,this._y=a,this._z=l,this;const f=1-d*d;if(f<=Number.EPSILON){const g=1-t;return this._w=g*c+t*this._w,this._x=g*r+t*this._x,this._y=g*a+t*this._y,this._z=g*l+t*this._z,this.normalize(),this}const m=Math.sqrt(f),p=Math.atan2(m,d),v=Math.sin((1-t)*p)/m,y=Math.sin(t*p)/m;return this._w=c*v+this._w*y,this._x=r*v+this._x*y,this._y=a*v+this._y*y,this._z=l*v+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,t=0,r=0){Z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kp.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,c=e.y,d=e.z,f=e.w,m=2*(c*a-d*r),p=2*(d*t-l*a),v=2*(l*r-c*t);return this.x=t+f*m+c*v-d*p,this.y=r+f*p+d*m-l*v,this.z=a+f*v+l*p-c*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,c=t.x,d=t.y,f=t.z;return this.x=a*f-l*d,this.y=l*c-r*f,this.z=r*d-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(In(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ad=new Z,Kp=new Zo;class Ns{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,Gi):Gi.fromBufferAttribute(l,c),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$l.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),$l.copy(r.boundingBox)),$l.applyMatrix4(e.matrixWorld),this.union($l)}const a=e.children;for(let l=0,c=a.length;l<c;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Kl.subVectors(this.max,So),ua.subVectors(e.a,So),da.subVectors(e.b,So),fa.subVectors(e.c,So),Xr.subVectors(da,ua),Yr.subVectors(fa,da),Es.subVectors(ua,fa);let t=[0,-Xr.z,Xr.y,0,-Yr.z,Yr.y,0,-Es.z,Es.y,Xr.z,0,-Xr.x,Yr.z,0,-Yr.x,Es.z,0,-Es.x,-Xr.y,Xr.x,0,-Yr.y,Yr.x,0,-Es.y,Es.x,0];return!Cd(t,ua,da,fa,Kl)||(t=[1,0,0,0,1,0,0,0,1],!Cd(t,ua,da,fa,Kl))?!1:(Jl.crossVectors(Xr,Yr),t=[Jl.x,Jl.y,Jl.z],Cd(t,ua,da,fa,Kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const mr=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Gi=new Z,$l=new Ns,ua=new Z,da=new Z,fa=new Z,Xr=new Z,Yr=new Z,Es=new Z,So=new Z,Kl=new Z,Jl=new Z,ws=new Z;function Cd(s,e,t,r,a){for(let l=0,c=s.length-3;l<=c;l+=3){ws.fromArray(s,l);const d=a.x*Math.abs(ws.x)+a.y*Math.abs(ws.y)+a.z*Math.abs(ws.z),f=e.dot(ws),m=t.dot(ws),p=r.dot(ws);if(Math.max(-Math.max(f,m,p),Math.min(f,m,p))>d)return!1}return!0}const s_=new Ns,Eo=new Z,bd=new Z;class Ba{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):s_.setFromPoints(e).getCenter(r);let a=0;for(let l=0,c=e.length;l<c;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Eo.subVectors(e,this.center);const t=Eo.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Eo,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Eo.copy(e.center).add(bd)),this.expandByPoint(Eo.copy(e.center).sub(bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gr=new Z,Rd=new Z,Ql=new Z,qr=new Z,Pd=new Z,ec=new Z,Ld=new Z;class Y1{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){Rd.copy(e).add(t).multiplyScalar(.5),Ql.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(Rd);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Ql),d=qr.dot(this.direction),f=-qr.dot(Ql),m=qr.lengthSq(),p=Math.abs(1-c*c);let v,y,g,E;if(p>0)if(v=c*f-d,y=c*d-f,E=l*p,v>=0)if(y>=-E)if(y<=E){const w=1/p;v*=w,y*=w,g=v*(v+c*y+2*d)+y*(c*v+y+2*f)+m}else y=l,v=Math.max(0,-(c*y+d)),g=-v*v+y*(y+2*f)+m;else y=-l,v=Math.max(0,-(c*y+d)),g=-v*v+y*(y+2*f)+m;else y<=-E?(v=Math.max(0,-(-c*l+d)),y=v>0?-l:Math.min(Math.max(-l,-f),l),g=-v*v+y*(y+2*f)+m):y<=E?(v=0,y=Math.min(Math.max(-l,-f),l),g=y*(y+2*f)+m):(v=Math.max(0,-(c*l+d)),y=v>0?l:Math.min(Math.max(-l,-f),l),g=-v*v+y*(y+2*f)+m);else y=c>0?-l:l,v=Math.max(0,-(c*y+d)),g=-v*v+y*(y+2*f)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,v),a&&a.copy(Rd).addScaledVector(Ql,y),g}intersectSphere(e,t){gr.subVectors(e.center,this.origin);const r=gr.dot(this.direction),a=gr.dot(gr)-r*r,l=e.radius*e.radius;if(a>l)return null;const c=Math.sqrt(l-a),d=r-c,f=r+c;return f<0?null:d<0?this.at(f,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,c,d,f;const m=1/this.direction.x,p=1/this.direction.y,v=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,a=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,a=(e.min.x-y.x)*m),p>=0?(l=(e.min.y-y.y)*p,c=(e.max.y-y.y)*p):(l=(e.max.y-y.y)*p,c=(e.min.y-y.y)*p),r>c||l>a||((l>r||isNaN(r))&&(r=l),(c<a||isNaN(a))&&(a=c),v>=0?(d=(e.min.z-y.z)*v,f=(e.max.z-y.z)*v):(d=(e.max.z-y.z)*v,f=(e.min.z-y.z)*v),r>f||d>a)||((d>r||r!==r)&&(r=d),(f<a||a!==a)&&(a=f),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,r,a,l){Pd.subVectors(t,e),ec.subVectors(r,e),Ld.crossVectors(Pd,ec);let c=this.direction.dot(Ld),d;if(c>0){if(a)return null;d=1}else if(c<0)d=-1,c=-c;else return null;qr.subVectors(this.origin,e);const f=d*this.direction.dot(ec.crossVectors(qr,ec));if(f<0)return null;const m=d*this.direction.dot(Pd.cross(qr));if(m<0||f+m>c)return null;const p=-d*qr.dot(Ld);return p<0?null:this.at(p/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tn{constructor(e,t,r,a,l,c,d,f,m,p,v,y,g,E,w,x){tn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,d,f,m,p,v,y,g,E,w,x)}set(e,t,r,a,l,c,d,f,m,p,v,y,g,E,w,x){const _=this.elements;return _[0]=e,_[4]=t,_[8]=r,_[12]=a,_[1]=l,_[5]=c,_[9]=d,_[13]=f,_[2]=m,_[6]=p,_[10]=v,_[14]=y,_[3]=g,_[7]=E,_[11]=w,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new tn().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/ha.setFromMatrixColumn(e,0).length(),l=1/ha.setFromMatrixColumn(e,1).length(),c=1/ha.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,c=Math.cos(r),d=Math.sin(r),f=Math.cos(a),m=Math.sin(a),p=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const y=c*p,g=c*v,E=d*p,w=d*v;t[0]=f*p,t[4]=-f*v,t[8]=m,t[1]=g+E*m,t[5]=y-w*m,t[9]=-d*f,t[2]=w-y*m,t[6]=E+g*m,t[10]=c*f}else if(e.order==="YXZ"){const y=f*p,g=f*v,E=m*p,w=m*v;t[0]=y+w*d,t[4]=E*d-g,t[8]=c*m,t[1]=c*v,t[5]=c*p,t[9]=-d,t[2]=g*d-E,t[6]=w+y*d,t[10]=c*f}else if(e.order==="ZXY"){const y=f*p,g=f*v,E=m*p,w=m*v;t[0]=y-w*d,t[4]=-c*v,t[8]=E+g*d,t[1]=g+E*d,t[5]=c*p,t[9]=w-y*d,t[2]=-c*m,t[6]=d,t[10]=c*f}else if(e.order==="ZYX"){const y=c*p,g=c*v,E=d*p,w=d*v;t[0]=f*p,t[4]=E*m-g,t[8]=y*m+w,t[1]=f*v,t[5]=w*m+y,t[9]=g*m-E,t[2]=-m,t[6]=d*f,t[10]=c*f}else if(e.order==="YZX"){const y=c*f,g=c*m,E=d*f,w=d*m;t[0]=f*p,t[4]=w-y*v,t[8]=E*v+g,t[1]=v,t[5]=c*p,t[9]=-d*p,t[2]=-m*p,t[6]=g*v+E,t[10]=y-w*v}else if(e.order==="XZY"){const y=c*f,g=c*m,E=d*f,w=d*m;t[0]=f*p,t[4]=-v,t[8]=m*p,t[1]=y*v+w,t[5]=c*p,t[9]=g*v-E,t[2]=E*v-g,t[6]=d*p,t[10]=w*v+y}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(a_,e,o_)}lookAt(e,t,r){const a=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),$r.crossVectors(r,gi),$r.lengthSq()===0&&(Math.abs(r.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),$r.crossVectors(r,gi)),$r.normalize(),tc.crossVectors(gi,$r),a[0]=$r.x,a[4]=tc.x,a[8]=gi.x,a[1]=$r.y,a[5]=tc.y,a[9]=gi.y,a[2]=$r.z,a[6]=tc.z,a[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],d=r[4],f=r[8],m=r[12],p=r[1],v=r[5],y=r[9],g=r[13],E=r[2],w=r[6],x=r[10],_=r[14],L=r[3],A=r[7],T=r[11],W=r[15],I=a[0],k=a[4],N=a[8],b=a[12],R=a[1],F=a[5],V=a[9],H=a[13],J=a[2],ae=a[6],ne=a[10],ce=a[14],B=a[3],de=a[7],q=a[11],z=a[15];return l[0]=c*I+d*R+f*J+m*B,l[4]=c*k+d*F+f*ae+m*de,l[8]=c*N+d*V+f*ne+m*q,l[12]=c*b+d*H+f*ce+m*z,l[1]=p*I+v*R+y*J+g*B,l[5]=p*k+v*F+y*ae+g*de,l[9]=p*N+v*V+y*ne+g*q,l[13]=p*b+v*H+y*ce+g*z,l[2]=E*I+w*R+x*J+_*B,l[6]=E*k+w*F+x*ae+_*de,l[10]=E*N+w*V+x*ne+_*q,l[14]=E*b+w*H+x*ce+_*z,l[3]=L*I+A*R+T*J+W*B,l[7]=L*k+A*F+T*ae+W*de,l[11]=L*N+A*V+T*ne+W*q,l[15]=L*b+A*H+T*ce+W*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],c=e[1],d=e[5],f=e[9],m=e[13],p=e[2],v=e[6],y=e[10],g=e[14],E=e[3],w=e[7],x=e[11],_=e[15];return E*(+l*f*v-a*m*v-l*d*y+r*m*y+a*d*g-r*f*g)+w*(+t*f*g-t*m*y+l*c*y-a*c*g+a*m*p-l*f*p)+x*(+t*m*v-t*d*g-l*c*v+r*c*g+l*d*p-r*m*p)+_*(-a*d*p-t*f*v+t*d*y+a*c*v-r*c*y+r*f*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],f=e[6],m=e[7],p=e[8],v=e[9],y=e[10],g=e[11],E=e[12],w=e[13],x=e[14],_=e[15],L=v*x*m-w*y*m+w*f*g-d*x*g-v*f*_+d*y*_,A=E*y*m-p*x*m-E*f*g+c*x*g+p*f*_-c*y*_,T=p*w*m-E*v*m+E*d*g-c*w*g-p*d*_+c*v*_,W=E*v*f-p*w*f-E*d*y+c*w*y+p*d*x-c*v*x,I=t*L+r*A+a*T+l*W;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/I;return e[0]=L*k,e[1]=(w*y*l-v*x*l-w*a*g+r*x*g+v*a*_-r*y*_)*k,e[2]=(d*x*l-w*f*l+w*a*m-r*x*m-d*a*_+r*f*_)*k,e[3]=(v*f*l-d*y*l-v*a*m+r*y*m+d*a*g-r*f*g)*k,e[4]=A*k,e[5]=(p*x*l-E*y*l+E*a*g-t*x*g-p*a*_+t*y*_)*k,e[6]=(E*f*l-c*x*l-E*a*m+t*x*m+c*a*_-t*f*_)*k,e[7]=(c*y*l-p*f*l+p*a*m-t*y*m-c*a*g+t*f*g)*k,e[8]=T*k,e[9]=(E*v*l-p*w*l-E*r*g+t*w*g+p*r*_-t*v*_)*k,e[10]=(c*w*l-E*d*l+E*r*m-t*w*m-c*r*_+t*d*_)*k,e[11]=(p*d*l-c*v*l-p*r*m+t*v*m+c*r*g-t*d*g)*k,e[12]=W*k,e[13]=(p*w*a-E*v*a+E*r*y-t*w*y-p*r*x+t*v*x)*k,e[14]=(E*d*a-c*w*a-E*r*f+t*w*f+c*r*x-t*d*x)*k,e[15]=(c*v*a-p*d*a+p*r*f-t*v*f-c*r*y+t*d*y)*k,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,c=e.x,d=e.y,f=e.z,m=l*c,p=l*d;return this.set(m*c+r,m*d-a*f,m*f+a*d,0,m*d+a*f,p*d+r,p*f-a*c,0,m*f-a*d,p*f+a*c,l*f*f+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,c){return this.set(1,r,l,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,c=t._y,d=t._z,f=t._w,m=l+l,p=c+c,v=d+d,y=l*m,g=l*p,E=l*v,w=c*p,x=c*v,_=d*v,L=f*m,A=f*p,T=f*v,W=r.x,I=r.y,k=r.z;return a[0]=(1-(w+_))*W,a[1]=(g+T)*W,a[2]=(E-A)*W,a[3]=0,a[4]=(g-T)*I,a[5]=(1-(y+_))*I,a[6]=(x+L)*I,a[7]=0,a[8]=(E+A)*k,a[9]=(x-L)*k,a[10]=(1-(y+w))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=ha.set(a[0],a[1],a[2]).length();const c=ha.set(a[4],a[5],a[6]).length(),d=ha.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],Wi.copy(this);const m=1/l,p=1/c,v=1/d;return Wi.elements[0]*=m,Wi.elements[1]*=m,Wi.elements[2]*=m,Wi.elements[4]*=p,Wi.elements[5]*=p,Wi.elements[6]*=p,Wi.elements[8]*=v,Wi.elements[9]*=v,Wi.elements[10]*=v,t.setFromRotationMatrix(Wi),r.x=l,r.y=c,r.z=d,this}makePerspective(e,t,r,a,l,c,d=Er){const f=this.elements,m=2*l/(t-e),p=2*l/(r-a),v=(t+e)/(t-e),y=(r+a)/(r-a);let g,E;if(d===Er)g=-(c+l)/(c-l),E=-2*c*l/(c-l);else if(d===Nc)g=-c/(c-l),E=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return f[0]=m,f[4]=0,f[8]=v,f[12]=0,f[1]=0,f[5]=p,f[9]=y,f[13]=0,f[2]=0,f[6]=0,f[10]=g,f[14]=E,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,r,a,l,c,d=Er){const f=this.elements,m=1/(t-e),p=1/(r-a),v=1/(c-l),y=(t+e)*m,g=(r+a)*p;let E,w;if(d===Er)E=(c+l)*v,w=-2*v;else if(d===Nc)E=l*v,w=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return f[0]=2*m,f[4]=0,f[8]=0,f[12]=-y,f[1]=0,f[5]=2*p,f[9]=0,f[13]=-g,f[2]=0,f[6]=0,f[10]=w,f[14]=-E,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const ha=new Z,Wi=new tn,a_=new Z(0,0,0),o_=new Z(1,1,1),$r=new Z,tc=new Z,gi=new Z,Jp=new tn,Qp=new Zo;class Lr{constructor(e=0,t=0,r=0,a=Lr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],c=a[4],d=a[8],f=a[1],m=a[5],p=a[9],v=a[2],y=a[6],g=a[10];switch(t){case"XYZ":this._y=Math.asin(In(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-In(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(d,g),this._z=Math.atan2(f,m)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(In(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,g),this._z=Math.atan2(-c,m)):(this._y=0,this._z=Math.atan2(f,l));break;case"ZYX":this._y=Math.asin(-In(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,g),this._z=Math.atan2(f,l)):(this._x=0,this._z=Math.atan2(-c,m));break;case"YZX":this._z=Math.asin(In(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-p,m),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,g));break;case"XZY":this._z=Math.asin(-In(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-p,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Jp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jp,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qp.setFromEuler(this),this.setFromQuaternion(Qp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Lr.DEFAULT_ORDER="XYZ";class q1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let l_=0;const em=new Z,pa=new Zo,vr=new tn,nc=new Z,wo=new Z,c_=new Z,u_=new Zo,tm=new Z(1,0,0),nm=new Z(0,1,0),im=new Z(0,0,1),rm={type:"added"},d_={type:"removed"},ma={type:"childadded",child:null},Dd={type:"childremoved",child:null};class An extends ka{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=An.DEFAULT_UP.clone();const e=new Z,t=new Lr,r=new Zo,a=new Z(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new tn},normalMatrix:{value:new Rt}}),this.matrix=new tn,this.matrixWorld=new tn,this.matrixAutoUpdate=An.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new q1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.multiply(pa),this}rotateOnWorldAxis(e,t){return pa.setFromAxisAngle(e,t),this.quaternion.premultiply(pa),this}rotateX(e){return this.rotateOnAxis(tm,e)}rotateY(e){return this.rotateOnAxis(nm,e)}rotateZ(e){return this.rotateOnAxis(im,e)}translateOnAxis(e,t){return em.copy(e).applyQuaternion(this.quaternion),this.position.add(em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tm,e)}translateY(e){return this.translateOnAxis(nm,e)}translateZ(e){return this.translateOnAxis(im,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?nc.copy(e):nc.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),wo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(wo,nc,this.up):vr.lookAt(nc,wo,this.up),this.quaternion.setFromRotationMatrix(vr),a&&(vr.extractRotation(a.matrixWorld),pa.setFromRotationMatrix(vr),this.quaternion.premultiply(pa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rm),ma.child=e,this.dispatchEvent(ma),ma.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(d_),Dd.child=e,this.dispatchEvent(Dd),Dd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vr.multiply(e.parent.matrixWorld)),e.applyMatrix4(vr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rm),ma.child=e,this.dispatchEvent(ma),ma.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,e,c_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wo,u_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,f){return d[f.uuid]===void 0&&(d[f.uuid]=f.toJSON(e)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const f=d.shapes;if(Array.isArray(f))for(let m=0,p=f.length;m<p;m++){const v=f[m];l(e.shapes,v)}else l(e.shapes,f)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let f=0,m=this.material.length;f<m;f++)d.push(l(e.materials,this.material[f]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const f=this.animations[d];a.animations.push(l(e.animations,f))}}if(t){const d=c(e.geometries),f=c(e.materials),m=c(e.textures),p=c(e.images),v=c(e.shapes),y=c(e.skeletons),g=c(e.animations),E=c(e.nodes);d.length>0&&(r.geometries=d),f.length>0&&(r.materials=f),m.length>0&&(r.textures=m),p.length>0&&(r.images=p),v.length>0&&(r.shapes=v),y.length>0&&(r.skeletons=y),g.length>0&&(r.animations=g),E.length>0&&(r.nodes=E)}return r.object=a,r;function c(d){const f=[];for(const m in d){const p=d[m];delete p.metadata,f.push(p)}return f}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}An.DEFAULT_UP=new Z(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zi=new Z,xr=new Z,Id=new Z,_r=new Z,ga=new Z,va=new Z,sm=new Z,Nd=new Z,Ud=new Z,Fd=new Z,zd=new yn,Od=new yn,kd=new yn;class Li{constructor(e=new Z,t=new Z,r=new Z){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Zi.subVectors(e,t),a.cross(Zi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Zi.subVectors(a,t),xr.subVectors(r,t),Id.subVectors(e,t);const c=Zi.dot(Zi),d=Zi.dot(xr),f=Zi.dot(Id),m=xr.dot(xr),p=xr.dot(Id),v=c*m-d*d;if(v===0)return l.set(0,0,0),null;const y=1/v,g=(m*f-d*p)*y,E=(c*p-d*f)*y;return l.set(1-g-E,E,g)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(e,t,r,a,l,c,d,f){return this.getBarycoord(e,t,r,a,_r)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(l,_r.x),f.addScaledVector(c,_r.y),f.addScaledVector(d,_r.z),f)}static getInterpolatedAttribute(e,t,r,a,l,c){return zd.setScalar(0),Od.setScalar(0),kd.setScalar(0),zd.fromBufferAttribute(e,t),Od.fromBufferAttribute(e,r),kd.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(zd,l.x),c.addScaledVector(Od,l.y),c.addScaledVector(kd,l.z),c}static isFrontFacing(e,t,r,a){return Zi.subVectors(r,t),xr.subVectors(e,t),Zi.cross(xr).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),Zi.cross(xr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return Li.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return Li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let c,d;ga.subVectors(a,r),va.subVectors(l,r),Nd.subVectors(e,r);const f=ga.dot(Nd),m=va.dot(Nd);if(f<=0&&m<=0)return t.copy(r);Ud.subVectors(e,a);const p=ga.dot(Ud),v=va.dot(Ud);if(p>=0&&v<=p)return t.copy(a);const y=f*v-p*m;if(y<=0&&f>=0&&p<=0)return c=f/(f-p),t.copy(r).addScaledVector(ga,c);Fd.subVectors(e,l);const g=ga.dot(Fd),E=va.dot(Fd);if(E>=0&&g<=E)return t.copy(l);const w=g*m-f*E;if(w<=0&&m>=0&&E<=0)return d=m/(m-E),t.copy(r).addScaledVector(va,d);const x=p*E-g*v;if(x<=0&&v-p>=0&&g-E>=0)return sm.subVectors(l,a),d=(v-p)/(v-p+(g-E)),t.copy(a).addScaledVector(sm,d);const _=1/(x+w+y);return c=w*_,d=y*_,t.copy(r).addScaledVector(ga,c).addScaledVector(va,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const $1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kr={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Bd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Qe{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Gt.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Gt.workingColorSpace){if(e=rh(e,1),t=In(t,0,1),r=In(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=Bd(c,l,e+1/3),this.g=Bd(c,l,e),this.b=Bd(c,l,e-1/3)}return Gt.toWorkingColorSpace(this,a),this}setStyle(e,t=_n){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=a[1],d=a[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_n){const r=$1[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=br(e.r),this.g=br(e.g),this.b=br(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_n){return Gt.fromWorkingColorSpace(Gn.copy(this),e),Math.round(In(Gn.r*255,0,255))*65536+Math.round(In(Gn.g*255,0,255))*256+Math.round(In(Gn.b*255,0,255))}getHexString(e=_n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.fromWorkingColorSpace(Gn.copy(this),t);const r=Gn.r,a=Gn.g,l=Gn.b,c=Math.max(r,a,l),d=Math.min(r,a,l);let f,m;const p=(d+c)/2;if(d===c)f=0,m=0;else{const v=c-d;switch(m=p<=.5?v/(c+d):v/(2-c-d),c){case r:f=(a-l)/v+(a<l?6:0);break;case a:f=(l-r)/v+2;break;case l:f=(r-a)/v+4;break}f/=6}return e.h=f,e.s=m,e.l=p,e}getRGB(e,t=Gt.workingColorSpace){return Gt.fromWorkingColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=_n){Gt.fromWorkingColorSpace(Gn.copy(this),e);const t=Gn.r,r=Gn.g,a=Gn.b;return e!==_n?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Kr),this.setHSL(Kr.h+e,Kr.s+t,Kr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Kr),e.getHSL(ic);const r=Uo(Kr.h,ic.h,t),a=Uo(Kr.s,ic.s,t),l=Uo(Kr.l,ic.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Qe;Qe.NAMES=$1;let f_=0;class Va extends ka{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Cr(),this.name="",this.blending=ba,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=af,this.blendDst=of,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=La,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=la,this.stencilZFail=la,this.stencilZPass=la,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ba&&(r.blending=this.blending),this.side!==Rr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==af&&(r.blendSrc=this.blendSrc),this.blendDst!==of&&(r.blendDst=this.blendDst),this.blendEquation!==Ls&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==La&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==la&&(r.stencilFail=this.stencilFail),this.stencilZFail!==la&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==la&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const c=[];for(const d in l){const f=l[d];delete f.metadata,c.push(f)}return c}if(t){const l=a(e.textures),c=a(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Di extends Va{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Lr,this.combine=I1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sn=new Z,rc=new We;class mn{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Wf,this.updateRanges=[],this.gpuType=sr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)rc.fromBufferAttribute(this,t),rc.applyMatrix3(e),this.setXY(t,rc.x,rc.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix3(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ji(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Xt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),r=Xt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),r=Xt(r,this.array),a=Xt(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Xt(t,this.array),r=Xt(r,this.array),a=Xt(a,this.array),l=Xt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wf&&(e.usage=this.usage),e}}class K1 extends mn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class J1 extends mn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Vt extends mn{constructor(e,t,r){super(new Float32Array(e),t,r)}}let h_=0;const Pi=new tn,Vd=new An,xa=new Z,vi=new Ns,To=new Ns,Dn=new Z;class gn extends ka{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:h_++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Z1(e)?J1:K1)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new Rt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Pi.makeRotationFromQuaternion(e),this.applyMatrix4(Pi),this}rotateX(e){return Pi.makeRotationX(e),this.applyMatrix4(Pi),this}rotateY(e){return Pi.makeRotationY(e),this.applyMatrix4(Pi),this}rotateZ(e){return Pi.makeRotationZ(e),this.applyMatrix4(Pi),this}translate(e,t,r){return Pi.makeTranslation(e,t,r),this.applyMatrix4(Pi),this}scale(e,t,r){return Pi.makeScale(e,t,r),this.applyMatrix4(Pi),this}lookAt(e){return Vd.lookAt(e),Vd.updateMatrix(),this.applyMatrix4(Vd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Vt(r,3))}else{for(let r=0,a=t.count;r<a;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];vi.setFromBufferAttribute(l),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const r=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const d=t[l];To.setFromBufferAttribute(d),this.morphTargetsRelative?(Dn.addVectors(vi.min,To.min),vi.expandByPoint(Dn),Dn.addVectors(vi.max,To.max),vi.expandByPoint(Dn)):(vi.expandByPoint(To.min),vi.expandByPoint(To.max))}vi.getCenter(r);let a=0;for(let l=0,c=e.count;l<c;l++)Dn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(Dn));if(t)for(let l=0,c=t.length;l<c;l++){const d=t[l],f=this.morphTargetsRelative;for(let m=0,p=d.count;m<p;m++)Dn.fromBufferAttribute(d,m),f&&(xa.fromBufferAttribute(e,m),Dn.add(xa)),a=Math.max(a,r.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),d=[],f=[];for(let N=0;N<r.count;N++)d[N]=new Z,f[N]=new Z;const m=new Z,p=new Z,v=new Z,y=new We,g=new We,E=new We,w=new Z,x=new Z;function _(N,b,R){m.fromBufferAttribute(r,N),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,R),y.fromBufferAttribute(l,N),g.fromBufferAttribute(l,b),E.fromBufferAttribute(l,R),p.sub(m),v.sub(m),g.sub(y),E.sub(y);const F=1/(g.x*E.y-E.x*g.y);isFinite(F)&&(w.copy(p).multiplyScalar(E.y).addScaledVector(v,-g.y).multiplyScalar(F),x.copy(v).multiplyScalar(g.x).addScaledVector(p,-E.x).multiplyScalar(F),d[N].add(w),d[b].add(w),d[R].add(w),f[N].add(x),f[b].add(x),f[R].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let N=0,b=L.length;N<b;++N){const R=L[N],F=R.start,V=R.count;for(let H=F,J=F+V;H<J;H+=3)_(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const A=new Z,T=new Z,W=new Z,I=new Z;function k(N){W.fromBufferAttribute(a,N),I.copy(W);const b=d[N];A.copy(b),A.sub(W.multiplyScalar(W.dot(b))).normalize(),T.crossVectors(I,b);const F=T.dot(f[N])<0?-1:1;c.setXYZW(N,A.x,A.y,A.z,F)}for(let N=0,b=L.length;N<b;++N){const R=L[N],F=R.start,V=R.count;for(let H=F,J=F+V;H<J;H+=3)k(e.getX(H+0)),k(e.getX(H+1)),k(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let y=0,g=r.count;y<g;y++)r.setXYZ(y,0,0,0);const a=new Z,l=new Z,c=new Z,d=new Z,f=new Z,m=new Z,p=new Z,v=new Z;if(e)for(let y=0,g=e.count;y<g;y+=3){const E=e.getX(y+0),w=e.getX(y+1),x=e.getX(y+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,w),c.fromBufferAttribute(t,x),p.subVectors(c,l),v.subVectors(a,l),p.cross(v),d.fromBufferAttribute(r,E),f.fromBufferAttribute(r,w),m.fromBufferAttribute(r,x),d.add(p),f.add(p),m.add(p),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(w,f.x,f.y,f.z),r.setXYZ(x,m.x,m.y,m.z)}else for(let y=0,g=t.count;y<g;y+=3)a.fromBufferAttribute(t,y+0),l.fromBufferAttribute(t,y+1),c.fromBufferAttribute(t,y+2),p.subVectors(c,l),v.subVectors(a,l),p.cross(v),r.setXYZ(y+0,p.x,p.y,p.z),r.setXYZ(y+1,p.x,p.y,p.z),r.setXYZ(y+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(d,f){const m=d.array,p=d.itemSize,v=d.normalized,y=new m.constructor(f.length*p);let g=0,E=0;for(let w=0,x=f.length;w<x;w++){d.isInterleavedBufferAttribute?g=f[w]*d.data.stride+d.offset:g=f[w]*p;for(let _=0;_<p;_++)y[E++]=m[g++]}return new mn(y,p,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,r=this.index.array,a=this.attributes;for(const d in a){const f=a[d],m=e(f,r);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const f=[],m=l[d];for(let p=0,v=m.length;p<v;p++){const y=m[p],g=e(y,r);f.push(g)}t.morphAttributes[d]=f}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,f=c.length;d<f;d++){const m=c[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const f=this.parameters;for(const m in f)f[m]!==void 0&&(e[m]=f[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const f in r){const m=r[f];e.data.attributes[f]=m.toJSON(e.data)}const a={};let l=!1;for(const f in this.morphAttributes){const m=this.morphAttributes[f],p=[];for(let v=0,y=m.length;v<y;v++){const g=m[v];p.push(g.toJSON(e.data))}p.length>0&&(a[f]=p,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const m in a){const p=a[m];this.setAttribute(m,p.clone(t))}const l=e.morphAttributes;for(const m in l){const p=[],v=l[m];for(let y=0,g=v.length;y<g;y++)p.push(v[y].clone(t));this.morphAttributes[m]=p}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let m=0,p=c.length;m<p;m++){const v=c[m];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const f=e.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const am=new tn,Ts=new Y1,sc=new Ba,om=new Z,ac=new Z,oc=new Z,lc=new Z,Hd=new Z,cc=new Z,lm=new Z,uc=new Z;class $t extends An{constructor(e=new gn,t=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){cc.set(0,0,0);for(let f=0,m=l.length;f<m;f++){const p=d[f],v=l[f];p!==0&&(Hd.fromBufferAttribute(v,e),c?cc.addScaledVector(Hd,p):cc.addScaledVector(Hd.sub(t),p))}t.add(cc)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),sc.copy(r.boundingSphere),sc.applyMatrix4(l),Ts.copy(e.ray).recast(e.near),!(sc.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(sc,om)===null||Ts.origin.distanceToSquared(om)>(e.far-e.near)**2))&&(am.copy(l).invert(),Ts.copy(e.ray).applyMatrix4(am),!(r.boundingBox!==null&&Ts.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,r){let a;const l=this.geometry,c=this.material,d=l.index,f=l.attributes.position,m=l.attributes.uv,p=l.attributes.uv1,v=l.attributes.normal,y=l.groups,g=l.drawRange;if(d!==null)if(Array.isArray(c))for(let E=0,w=y.length;E<w;E++){const x=y[E],_=c[x.materialIndex],L=Math.max(x.start,g.start),A=Math.min(d.count,Math.min(x.start+x.count,g.start+g.count));for(let T=L,W=A;T<W;T+=3){const I=d.getX(T),k=d.getX(T+1),N=d.getX(T+2);a=dc(this,_,e,r,m,p,v,I,k,N),a&&(a.faceIndex=Math.floor(T/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const E=Math.max(0,g.start),w=Math.min(d.count,g.start+g.count);for(let x=E,_=w;x<_;x+=3){const L=d.getX(x),A=d.getX(x+1),T=d.getX(x+2);a=dc(this,c,e,r,m,p,v,L,A,T),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(f!==void 0)if(Array.isArray(c))for(let E=0,w=y.length;E<w;E++){const x=y[E],_=c[x.materialIndex],L=Math.max(x.start,g.start),A=Math.min(f.count,Math.min(x.start+x.count,g.start+g.count));for(let T=L,W=A;T<W;T+=3){const I=T,k=T+1,N=T+2;a=dc(this,_,e,r,m,p,v,I,k,N),a&&(a.faceIndex=Math.floor(T/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const E=Math.max(0,g.start),w=Math.min(f.count,g.start+g.count);for(let x=E,_=w;x<_;x+=3){const L=x,A=x+1,T=x+2;a=dc(this,c,e,r,m,p,v,L,A,T),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}}function p_(s,e,t,r,a,l,c,d){let f;if(e.side===Jn?f=r.intersectTriangle(c,l,a,!0,d):f=r.intersectTriangle(a,l,c,e.side===Rr,d),f===null)return null;uc.copy(d),uc.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(uc);return m<t.near||m>t.far?null:{distance:m,point:uc.clone(),object:s}}function dc(s,e,t,r,a,l,c,d,f,m){s.getVertexPosition(d,ac),s.getVertexPosition(f,oc),s.getVertexPosition(m,lc);const p=p_(s,e,t,r,ac,oc,lc,lm);if(p){const v=new Z;Li.getBarycoord(lm,ac,oc,lc,v),a&&(p.uv=Li.getInterpolatedAttribute(a,d,f,m,v,new We)),l&&(p.uv1=Li.getInterpolatedAttribute(l,d,f,m,v,new We)),c&&(p.normal=Li.getInterpolatedAttribute(c,d,f,m,v,new Z),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));const y={a:d,b:f,c:m,normal:new Z,materialIndex:0};Li.getNormal(ac,oc,lc,y.normal),p.face=y,p.barycoord=v}return p}class jo extends gn{constructor(e=1,t=1,r=1,a=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:c};const d=this;a=Math.floor(a),l=Math.floor(l),c=Math.floor(c);const f=[],m=[],p=[],v=[];let y=0,g=0;E("z","y","x",-1,-1,r,t,e,c,l,0),E("z","y","x",1,-1,r,t,-e,c,l,1),E("x","z","y",1,1,e,r,t,a,c,2),E("x","z","y",1,-1,e,r,-t,a,c,3),E("x","y","z",1,-1,e,t,r,a,l,4),E("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(f),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(v,2));function E(w,x,_,L,A,T,W,I,k,N,b){const R=T/k,F=W/N,V=T/2,H=W/2,J=I/2,ae=k+1,ne=N+1;let ce=0,B=0;const de=new Z;for(let q=0;q<ne;q++){const z=q*F-H;for(let j=0;j<ae;j++){const we=j*R-V;de[w]=we*L,de[x]=z*A,de[_]=J,m.push(de.x,de.y,de.z),de[w]=0,de[x]=0,de[_]=I>0?1:-1,p.push(de.x,de.y,de.z),v.push(j/k),v.push(1-q/N),ce+=1}}for(let q=0;q<N;q++)for(let z=0;z<k;z++){const j=y+z+ae*q,we=y+z+ae*(q+1),X=y+(z+1)+ae*(q+1),ie=y+(z+1)+ae*q;f.push(j,we,ie),f.push(we,X,ie),B+=6}d.addGroup(g,B,b),g+=B,y+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Fa(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function $n(s){const e={};for(let t=0;t<s.length;t++){const r=Fa(s[t]);for(const a in r)e[a]=r[a]}return e}function m_(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Q1(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}const Uc={clone:Fa,merge:$n};var g_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Va{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=g_,this.fragmentShader=v_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fa(e.uniforms),this.uniformsGroups=m_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class eg extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tn,this.projectionMatrix=new tn,this.projectionMatrixInverse=new tn,this.coordinateSystem=Er}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jr=new Z,cm=new We,um=new We;class li extends eg{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(No*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(No*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jr.x,Jr.y).multiplyScalar(-e/Jr.z),Jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Jr.x,Jr.y).multiplyScalar(-e/Jr.z)}getViewSize(e,t){return this.getViewBounds(e,cm,um),t.subVectors(um,cm)}setViewOffset(e,t,r,a,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(No*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const f=c.fullWidth,m=c.fullHeight;l+=c.offsetX*a/f,t-=c.offsetY*r/m,a*=c.width/f,r*=c.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const _a=-90,ya=1;class x_ extends An{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new li(_a,ya,e,t);a.layers=this.layers,this.add(a);const l=new li(_a,ya,e,t);l.layers=this.layers,this.add(l);const c=new li(_a,ya,e,t);c.layers=this.layers,this.add(c);const d=new li(_a,ya,e,t);d.layers=this.layers,this.add(d);const f=new li(_a,ya,e,t);f.layers=this.layers,this.add(f);const m=new li(_a,ya,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,c,d,f]=t;for(const m of t)this.remove(m);if(e===Er)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(e===Nc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,d,f,m,p]=this.children,v=e.getRenderTarget(),y=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,c),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,f),e.setRenderTarget(r,4,a),e.render(t,m),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(t,p),e.setRenderTarget(v,y,g),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class tg extends zn{constructor(e,t,r,a,l,c,d,f,m,p){e=e!==void 0?e:[],t=t!==void 0?t:Da,super(e,t,r,a,l,c,d,f,m,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class __ extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new tg(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Kn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new jo(5,5,5),l=new an({name:"CubemapFromEquirect",uniforms:Fa(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Jn,blending:wr});l.uniforms.tEquirect.value=t;const c=new $t(a,l),d=t.minFilter;return t.minFilter===ts&&(t.minFilter=Kn),new x_(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,a);e.setRenderTarget(l)}}const Gd=new Z,y_=new Z,M_=new Rt;class Rs{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=Gd.subVectors(r,t).cross(y_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Gd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||M_.getNormalMatrix(e),a=this.coplanarPoint(Gd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const As=new Ba,fc=new Z;class ng{constructor(e=new Rs,t=new Rs,r=new Rs,a=new Rs,l=new Rs,c=new Rs){this.planes=[e,t,r,a,l,c]}set(e,t,r,a,l,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Er){const r=this.planes,a=e.elements,l=a[0],c=a[1],d=a[2],f=a[3],m=a[4],p=a[5],v=a[6],y=a[7],g=a[8],E=a[9],w=a[10],x=a[11],_=a[12],L=a[13],A=a[14],T=a[15];if(r[0].setComponents(f-l,y-m,x-g,T-_).normalize(),r[1].setComponents(f+l,y+m,x+g,T+_).normalize(),r[2].setComponents(f+c,y+p,x+E,T+L).normalize(),r[3].setComponents(f-c,y-p,x-E,T-L).normalize(),r[4].setComponents(f-d,y-v,x-w,T-A).normalize(),t===Er)r[5].setComponents(f+d,y+v,x+w,T+A).normalize();else if(t===Nc)r[5].setComponents(d,v,w,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(fc.x=a.normal.x>0?e.max.x:e.min.x,fc.y=a.normal.y>0?e.max.y:e.min.y,fc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ig(){let s=null,e=!1,t=null,r=null;function a(l,c){t(l,c),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function S_(s){const e=new WeakMap;function t(d,f){const m=d.array,p=d.usage,v=m.byteLength,y=s.createBuffer();s.bindBuffer(f,y),s.bufferData(f,m,p),d.onUploadCallback();let g;if(m instanceof Float32Array)g=s.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)g=s.SHORT;else if(m instanceof Uint32Array)g=s.UNSIGNED_INT;else if(m instanceof Int32Array)g=s.INT;else if(m instanceof Int8Array)g=s.BYTE;else if(m instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:g,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,f,m){const p=f.array,v=f.updateRanges;if(s.bindBuffer(m,d),v.length===0)s.bufferSubData(m,0,p);else{v.sort((g,E)=>g.start-E.start);let y=0;for(let g=1;g<v.length;g++){const E=v[y],w=v[g];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++y,v[y]=w)}v.length=y+1;for(let g=0,E=v.length;g<E;g++){const w=v[g];s.bufferSubData(m,w.start*p.BYTES_PER_ELEMENT,p,w.start,w.count)}f.clearUpdateRanges()}f.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const f=e.get(d);f&&(s.deleteBuffer(f.buffer),e.delete(d))}function c(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const p=e.get(d);(!p||p.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,f));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,f),m.version=d.version}}return{get:a,remove:l,update:c}}class ci extends gn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,c=t/2,d=Math.floor(r),f=Math.floor(a),m=d+1,p=f+1,v=e/d,y=t/f,g=[],E=[],w=[],x=[];for(let _=0;_<p;_++){const L=_*y-c;for(let A=0;A<m;A++){const T=A*v-l;E.push(T,-L,0),w.push(0,0,1),x.push(A/d),x.push(1-_/f)}}for(let _=0;_<f;_++)for(let L=0;L<d;L++){const A=L+m*_,T=L+m*(_+1),W=L+1+m*(_+1),I=L+1+m*_;g.push(A,T,I),g.push(T,W,I)}this.setIndex(g),this.setAttribute("position",new Vt(E,3)),this.setAttribute("normal",new Vt(w,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}var E_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,T_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,P_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,D_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,I_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,F_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,z_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,O_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,j_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,X_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Y_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,J_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q_="gl_FragColor = linearToOutputTexel( gl_FragColor );",ey=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ty=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,iy=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ry=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ay=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,oy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ly=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hy=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,py=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,my=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vy=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_y=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,My=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Ey=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,wy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ty=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ay=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ry=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Py=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Dy=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ky=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$y=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ky=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,sM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,aM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,oM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,lM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,uM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,fM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,gM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,xM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,MM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const SM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,EM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,RM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,PM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,LM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,DM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,IM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,UM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,FM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,OM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,BM=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,VM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,GM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,WM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ZM=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jM=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,XM=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,YM=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qM=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$M=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,KM=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,JM=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,QM=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,e8=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,t8=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Pt={alphahash_fragment:E_,alphahash_pars_fragment:w_,alphamap_fragment:T_,alphamap_pars_fragment:A_,alphatest_fragment:C_,alphatest_pars_fragment:b_,aomap_fragment:R_,aomap_pars_fragment:P_,batching_pars_vertex:L_,batching_vertex:D_,begin_vertex:I_,beginnormal_vertex:N_,bsdfs:U_,iridescence_fragment:F_,bumpmap_pars_fragment:z_,clipping_planes_fragment:O_,clipping_planes_pars_fragment:k_,clipping_planes_pars_vertex:B_,clipping_planes_vertex:V_,color_fragment:H_,color_pars_fragment:G_,color_pars_vertex:W_,color_vertex:Z_,common:j_,cube_uv_reflection_fragment:X_,defaultnormal_vertex:Y_,displacementmap_pars_vertex:q_,displacementmap_vertex:$_,emissivemap_fragment:K_,emissivemap_pars_fragment:J_,colorspace_fragment:Q_,colorspace_pars_fragment:ey,envmap_fragment:ty,envmap_common_pars_fragment:ny,envmap_pars_fragment:iy,envmap_pars_vertex:ry,envmap_physical_pars_fragment:my,envmap_vertex:sy,fog_vertex:ay,fog_pars_vertex:oy,fog_fragment:ly,fog_pars_fragment:cy,gradientmap_pars_fragment:uy,lightmap_pars_fragment:dy,lights_lambert_fragment:fy,lights_lambert_pars_fragment:hy,lights_pars_begin:py,lights_toon_fragment:gy,lights_toon_pars_fragment:vy,lights_phong_fragment:xy,lights_phong_pars_fragment:_y,lights_physical_fragment:yy,lights_physical_pars_fragment:My,lights_fragment_begin:Sy,lights_fragment_maps:Ey,lights_fragment_end:wy,logdepthbuf_fragment:Ty,logdepthbuf_pars_fragment:Ay,logdepthbuf_pars_vertex:Cy,logdepthbuf_vertex:by,map_fragment:Ry,map_pars_fragment:Py,map_particle_fragment:Ly,map_particle_pars_fragment:Dy,metalnessmap_fragment:Iy,metalnessmap_pars_fragment:Ny,morphinstance_vertex:Uy,morphcolor_vertex:Fy,morphnormal_vertex:zy,morphtarget_pars_vertex:Oy,morphtarget_vertex:ky,normal_fragment_begin:By,normal_fragment_maps:Vy,normal_pars_fragment:Hy,normal_pars_vertex:Gy,normal_vertex:Wy,normalmap_pars_fragment:Zy,clearcoat_normal_fragment_begin:jy,clearcoat_normal_fragment_maps:Xy,clearcoat_pars_fragment:Yy,iridescence_pars_fragment:qy,opaque_fragment:$y,packing:Ky,premultiplied_alpha_fragment:Jy,project_vertex:Qy,dithering_fragment:eM,dithering_pars_fragment:tM,roughnessmap_fragment:nM,roughnessmap_pars_fragment:iM,shadowmap_pars_fragment:rM,shadowmap_pars_vertex:sM,shadowmap_vertex:aM,shadowmask_pars_fragment:oM,skinbase_vertex:lM,skinning_pars_vertex:cM,skinning_vertex:uM,skinnormal_vertex:dM,specularmap_fragment:fM,specularmap_pars_fragment:hM,tonemapping_fragment:pM,tonemapping_pars_fragment:mM,transmission_fragment:gM,transmission_pars_fragment:vM,uv_pars_fragment:xM,uv_pars_vertex:_M,uv_vertex:yM,worldpos_vertex:MM,background_vert:SM,background_frag:EM,backgroundCube_vert:wM,backgroundCube_frag:TM,cube_vert:AM,cube_frag:CM,depth_vert:bM,depth_frag:RM,distanceRGBA_vert:PM,distanceRGBA_frag:LM,equirect_vert:DM,equirect_frag:IM,linedashed_vert:NM,linedashed_frag:UM,meshbasic_vert:FM,meshbasic_frag:zM,meshlambert_vert:OM,meshlambert_frag:kM,meshmatcap_vert:BM,meshmatcap_frag:VM,meshnormal_vert:HM,meshnormal_frag:GM,meshphong_vert:WM,meshphong_frag:ZM,meshphysical_vert:jM,meshphysical_frag:XM,meshtoon_vert:YM,meshtoon_frag:qM,points_vert:$M,points_frag:KM,shadow_vert:JM,shadow_frag:QM,sprite_vert:e8,sprite_frag:t8},Ke={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},rr={basic:{uniforms:$n([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:$n([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:$n([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:$n([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:$n([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:$n([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:$n([Ke.points,Ke.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:$n([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:$n([Ke.common,Ke.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:$n([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:$n([Ke.sprite,Ke.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:$n([Ke.common,Ke.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:$n([Ke.lights,Ke.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};rr.physical={uniforms:$n([rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};const hc={r:0,b:0,g:0},Cs=new Lr,n8=new tn;function i8(s,e,t,r,a,l,c){const d=new Qe(0);let f=l===!0?0:1,m,p,v=null,y=0,g=null;function E(L){let A=L.isScene===!0?L.background:null;return A&&A.isTexture&&(A=(L.backgroundBlurriness>0?t:e).get(A)),A}function w(L){let A=!1;const T=E(L);T===null?_(d,f):T&&T.isColor&&(_(T,1),A=!0);const W=s.xr.getEnvironmentBlendMode();W==="additive"?r.buffers.color.setClear(0,0,0,1,c):W==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(s.autoClear||A)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(L,A){const T=E(A);T&&(T.isCubeTexture||T.mapping===kc)?(p===void 0&&(p=new $t(new jo(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Fa(rr.backgroundCube.uniforms),vertexShader:rr.backgroundCube.vertexShader,fragmentShader:rr.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(W,I,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),Cs.copy(A.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),p.material.uniforms.envMap.value=T,p.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(n8.makeRotationFromEuler(Cs)),p.material.toneMapped=Gt.getTransfer(T.colorSpace)!==qt,(v!==T||y!==T.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,v=T,y=T.version,g=s.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null)):T&&T.isTexture&&(m===void 0&&(m=new $t(new ci(2,2),new an({name:"BackgroundMaterial",uniforms:Fa(rr.background.uniforms),vertexShader:rr.background.vertexShader,fragmentShader:rr.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=T,m.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,m.material.toneMapped=Gt.getTransfer(T.colorSpace)!==qt,T.matrixAutoUpdate===!0&&T.updateMatrix(),m.material.uniforms.uvTransform.value.copy(T.matrix),(v!==T||y!==T.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,v=T,y=T.version,g=s.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function _(L,A){L.getRGB(hc,Q1(s)),r.buffers.color.setClear(hc.r,hc.g,hc.b,A,c)}return{getClearColor:function(){return d},setClearColor:function(L,A=1){d.set(L),f=A,_(d,f)},getClearAlpha:function(){return f},setClearAlpha:function(L){f=L,_(d,f)},render:w,addToRenderList:x}}function r8(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=y(null);let l=a,c=!1;function d(R,F,V,H,J){let ae=!1;const ne=v(H,V,F);l!==ne&&(l=ne,m(l.object)),ae=g(R,H,V,J),ae&&E(R,H,V,J),J!==null&&e.update(J,s.ELEMENT_ARRAY_BUFFER),(ae||c)&&(c=!1,T(R,F,V,H),J!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function f(){return s.createVertexArray()}function m(R){return s.bindVertexArray(R)}function p(R){return s.deleteVertexArray(R)}function v(R,F,V){const H=V.wireframe===!0;let J=r[R.id];J===void 0&&(J={},r[R.id]=J);let ae=J[F.id];ae===void 0&&(ae={},J[F.id]=ae);let ne=ae[H];return ne===void 0&&(ne=y(f()),ae[H]=ne),ne}function y(R){const F=[],V=[],H=[];for(let J=0;J<t;J++)F[J]=0,V[J]=0,H[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:V,attributeDivisors:H,object:R,attributes:{},index:null}}function g(R,F,V,H){const J=l.attributes,ae=F.attributes;let ne=0;const ce=V.getAttributes();for(const B in ce)if(ce[B].location>=0){const q=J[B];let z=ae[B];if(z===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(z=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(z=R.instanceColor)),q===void 0||q.attribute!==z||z&&q.data!==z.data)return!0;ne++}return l.attributesNum!==ne||l.index!==H}function E(R,F,V,H){const J={},ae=F.attributes;let ne=0;const ce=V.getAttributes();for(const B in ce)if(ce[B].location>=0){let q=ae[B];q===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(q=R.instanceColor));const z={};z.attribute=q,q&&q.data&&(z.data=q.data),J[B]=z,ne++}l.attributes=J,l.attributesNum=ne,l.index=H}function w(){const R=l.newAttributes;for(let F=0,V=R.length;F<V;F++)R[F]=0}function x(R){_(R,0)}function _(R,F){const V=l.newAttributes,H=l.enabledAttributes,J=l.attributeDivisors;V[R]=1,H[R]===0&&(s.enableVertexAttribArray(R),H[R]=1),J[R]!==F&&(s.vertexAttribDivisor(R,F),J[R]=F)}function L(){const R=l.newAttributes,F=l.enabledAttributes;for(let V=0,H=F.length;V<H;V++)F[V]!==R[V]&&(s.disableVertexAttribArray(V),F[V]=0)}function A(R,F,V,H,J,ae,ne){ne===!0?s.vertexAttribIPointer(R,F,V,J,ae):s.vertexAttribPointer(R,F,V,H,J,ae)}function T(R,F,V,H){w();const J=H.attributes,ae=V.getAttributes(),ne=F.defaultAttributeValues;for(const ce in ae){const B=ae[ce];if(B.location>=0){let de=J[ce];if(de===void 0&&(ce==="instanceMatrix"&&R.instanceMatrix&&(de=R.instanceMatrix),ce==="instanceColor"&&R.instanceColor&&(de=R.instanceColor)),de!==void 0){const q=de.normalized,z=de.itemSize,j=e.get(de);if(j===void 0)continue;const we=j.buffer,X=j.type,ie=j.bytesPerElement,ge=X===s.INT||X===s.UNSIGNED_INT||de.gpuType===Kf;if(de.isInterleavedBufferAttribute){const re=de.data,$=re.stride,fe=de.offset;if(re.isInstancedInterleavedBuffer){for(let ue=0;ue<B.locationSize;ue++)_(B.location+ue,re.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ue=0;ue<B.locationSize;ue++)x(B.location+ue);s.bindBuffer(s.ARRAY_BUFFER,we);for(let ue=0;ue<B.locationSize;ue++)A(B.location+ue,z/B.locationSize,X,q,$*ie,(fe+z/B.locationSize*ue)*ie,ge)}else{if(de.isInstancedBufferAttribute){for(let re=0;re<B.locationSize;re++)_(B.location+re,de.meshPerAttribute);R.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let re=0;re<B.locationSize;re++)x(B.location+re);s.bindBuffer(s.ARRAY_BUFFER,we);for(let re=0;re<B.locationSize;re++)A(B.location+re,z/B.locationSize,X,q,z*ie,z/B.locationSize*re*ie,ge)}}else if(ne!==void 0){const q=ne[ce];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(B.location,q);break;case 3:s.vertexAttrib3fv(B.location,q);break;case 4:s.vertexAttrib4fv(B.location,q);break;default:s.vertexAttrib1fv(B.location,q)}}}}L()}function W(){N();for(const R in r){const F=r[R];for(const V in F){const H=F[V];for(const J in H)p(H[J].object),delete H[J];delete F[V]}delete r[R]}}function I(R){if(r[R.id]===void 0)return;const F=r[R.id];for(const V in F){const H=F[V];for(const J in H)p(H[J].object),delete H[J];delete F[V]}delete r[R.id]}function k(R){for(const F in r){const V=r[F];if(V[R.id]===void 0)continue;const H=V[R.id];for(const J in H)p(H[J].object),delete H[J];delete V[R.id]}}function N(){b(),c=!0,l!==a&&(l=a,m(l.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:N,resetDefaultState:b,dispose:W,releaseStatesOfGeometry:I,releaseStatesOfProgram:k,initAttributes:w,enableAttribute:x,disableUnusedAttributes:L}}function s8(s,e,t){let r;function a(m){r=m}function l(m,p){s.drawArrays(r,m,p),t.update(p,r,1)}function c(m,p,v){v!==0&&(s.drawArraysInstanced(r,m,p,v),t.update(p,r,v))}function d(m,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,v);let g=0;for(let E=0;E<v;E++)g+=p[E];t.update(g,r,1)}function f(m,p,v,y){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let E=0;E<m.length;E++)c(m[E],p[E],y[E]);else{g.multiDrawArraysInstancedWEBGL(r,m,0,p,0,y,0,v);let E=0;for(let w=0;w<v;w++)E+=p[w]*y[w];t.update(E,r,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function a8(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(k){return!(k!==Ii&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(k){const N=k===Ar&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==Pr&&r.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==sr&&!N)}function f(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const p=f(m);p!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",p,"instead."),m=p);const v=t.logarithmicDepthBuffer===!0,y=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),W=E>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:f,textureFormatReadable:c,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:y,maxTextures:g,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:L,maxVaryings:A,maxFragmentUniforms:T,vertexTextures:W,maxSamples:I}}function o8(s){const e=this;let t=null,r=0,a=!1,l=!1;const c=new Rs,d=new Rt,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){const g=v.length!==0||y||r!==0||a;return a=y,r=v.length,g},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,y){t=p(v,y,0)},this.setState=function(v,y,g){const E=v.clippingPlanes,w=v.clipIntersection,x=v.clipShadows,_=s.get(v);if(!a||E===null||E.length===0||l&&!x)l?p(null):m();else{const L=l?0:r,A=L*4;let T=_.clippingState||null;f.value=T,T=p(E,y,A,g);for(let W=0;W!==A;++W)T[W]=t[W];_.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=L}};function m(){f.value!==t&&(f.value=t,f.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function p(v,y,g,E){const w=v!==null?v.length:0;let x=null;if(w!==0){if(x=f.value,E!==!0||x===null){const _=g+w*4,L=y.matrixWorldInverse;d.getNormalMatrix(L),(x===null||x.length<_)&&(x=new Float32Array(_));for(let A=0,T=g;A!==w;++A,T+=4)c.copy(v[A]).applyMatrix4(L,d),c.normal.toArray(x,T),x[T+3]=c.constant}f.value=x,f.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}function l8(s){let e=new WeakMap;function t(c,d){return d===mf?c.mapping=Da:d===gf&&(c.mapping=Ia),c}function r(c){if(c&&c.isTexture){const d=c.mapping;if(d===mf||d===gf)if(e.has(c)){const f=e.get(c).texture;return t(f,c.mapping)}else{const f=c.image;if(f&&f.height>0){const m=new __(f.height);return m.fromEquirectangularTexture(s,c),e.set(c,m),c.addEventListener("dispose",a),t(m.texture,c.mapping)}else return null}}return c}function a(c){const d=c.target;d.removeEventListener("dispose",a);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class sh extends eg{constructor(e=-1,t=1,r=1,a=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,c=r+e,d=a+t,f=a-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,c=l+m*this.view.width,d-=p*this.view.offsetY,f=d-p*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ca=4,dm=[.125,.215,.35,.446,.526,.582],Ds=20,Wd=new sh,fm=new Qe;let Zd=null,jd=0,Xd=0,Yd=!1;const Ps=(1+Math.sqrt(5))/2,Ma=1/Ps,hm=[new Z(-Ps,Ma,0),new Z(Ps,Ma,0),new Z(-Ma,0,Ps),new Z(Ma,0,Ps),new Z(0,Ps,-Ma),new Z(0,Ps,Ma),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class pm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){Zd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zd,jd,Xd),this._renderer.xr.enabled=Yd,e.scissorTest=!1,pc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Da||e.mapping===Ia?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zd=this._renderer.getRenderTarget(),jd=this._renderer.getActiveCubeFace(),Xd=this._renderer.getActiveMipmapLevel(),Yd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Kn,minFilter:Kn,generateMipmaps:!1,type:Ar,format:Ii,colorSpace:Oa,depthBuffer:!1},a=mm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c8(l)),this._blurMaterial=u8(l,e,t)}return a}_compileMaterial(e){const t=new $t(this._lodPlanes[0],e);this._renderer.compile(t,Wd)}_sceneToCubeUV(e,t,r,a){const d=new li(90,1,t,r),f=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],p=this._renderer,v=p.autoClear,y=p.toneMapping;p.getClearColor(fm),p.toneMapping=ns,p.autoClear=!1;const g=new Di({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),E=new $t(new jo,g);let w=!1;const x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,w=!0):(g.color.copy(fm),w=!0);for(let _=0;_<6;_++){const L=_%3;L===0?(d.up.set(0,f[_],0),d.lookAt(m[_],0,0)):L===1?(d.up.set(0,0,f[_]),d.lookAt(0,m[_],0)):(d.up.set(0,f[_],0),d.lookAt(0,0,m[_]));const A=this._cubeSize;pc(a,L*A,_>2?A:0,A,A),p.setRenderTarget(a),w&&p.render(E,d),p.render(e,d)}E.geometry.dispose(),E.material.dispose(),p.toneMapping=y,p.autoClear=v,e.background=x}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Da||e.mapping===Ia;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=vm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gm());const l=a?this._cubemapMaterial:this._equirectMaterial,c=new $t(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const f=this._cubeSize;pc(t,0,0,3*f,2*f),r.setRenderTarget(t),r.render(c,Wd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=hm[(a-l-1)%hm.length];this._blur(e,l-1,l,c,d)}t.autoClear=r}_blur(e,t,r,a,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,a,"latitudinal",l),this._halfBlur(c,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,c,d){const f=this._renderer,m=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,v=new $t(this._lodPlanes[a],m),y=m.uniforms,g=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*g):2*Math.PI/(2*Ds-1),w=l/E,x=isFinite(l)?1+Math.floor(p*w):Ds;x>Ds&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ds}`);const _=[];let L=0;for(let k=0;k<Ds;++k){const N=k/w,b=Math.exp(-N*N/2);_.push(b),k===0?L+=b:k<x&&(L+=2*b)}for(let k=0;k<_.length;k++)_[k]=_[k]/L;y.envMap.value=e.texture,y.samples.value=x,y.weights.value=_,y.latitudinal.value=c==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:A}=this;y.dTheta.value=E,y.mipInt.value=A-r;const T=this._sizeLods[a],W=3*T*(a>A-Ca?a-A+Ca:0),I=4*(this._cubeSize-T);pc(t,W,I,3*T,2*T),f.setRenderTarget(t),f.render(v,Wd)}}function c8(s){const e=[],t=[],r=[];let a=s;const l=s-Ca+1+dm.length;for(let c=0;c<l;c++){const d=Math.pow(2,a);t.push(d);let f=1/d;c>s-Ca?f=dm[c-s+Ca-1]:c===0&&(f=0),r.push(f);const m=1/(d-2),p=-m,v=1+m,y=[p,p,v,p,v,v,p,p,v,v,p,v],g=6,E=6,w=3,x=2,_=1,L=new Float32Array(w*E*g),A=new Float32Array(x*E*g),T=new Float32Array(_*E*g);for(let I=0;I<g;I++){const k=I%3*2/3-1,N=I>2?0:-1,b=[k,N,0,k+2/3,N,0,k+2/3,N+1,0,k,N,0,k+2/3,N+1,0,k,N+1,0];L.set(b,w*E*I),A.set(y,x*E*I);const R=[I,I,I,I,I,I];T.set(R,_*E*I)}const W=new gn;W.setAttribute("position",new mn(L,w)),W.setAttribute("uv",new mn(A,x)),W.setAttribute("faceIndex",new mn(T,_)),e.push(W),a>Ca&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function mm(s,e,t){const r=new Ui(s,e,t);return r.texture.mapping=kc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function pc(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function u8(s,e,t){const r=new Float32Array(Ds),a=new Z(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function gm(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function vm(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wr,depthTest:!1,depthWrite:!1})}function ah(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function d8(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const f=d.mapping,m=f===mf||f===gf,p=f===Da||f===Ia;if(m||p){let v=e.get(d);const y=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return t===null&&(t=new pm(s)),v=m?t.fromEquirectangular(d,v):t.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const g=d.image;return m&&g&&g.height>0||p&&g&&a(g)?(t===null&&(t=new pm(s)),v=m?t.fromEquirectangular(d):t.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",l),v.texture):null}}}return d}function a(d){let f=0;const m=6;for(let p=0;p<m;p++)d[p]!==void 0&&f++;return f===m}function l(d){const f=d.target;f.removeEventListener("dispose",l);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function f8(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Do("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function h8(s,e,t,r){const a={},l=new WeakMap;function c(v){const y=v.target;y.index!==null&&e.remove(y.index);for(const E in y.attributes)e.remove(y.attributes[E]);for(const E in y.morphAttributes){const w=y.morphAttributes[E];for(let x=0,_=w.length;x<_;x++)e.remove(w[x])}y.removeEventListener("dispose",c),delete a[y.id];const g=l.get(y);g&&(e.remove(g),l.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function d(v,y){return a[y.id]===!0||(y.addEventListener("dispose",c),a[y.id]=!0,t.memory.geometries++),y}function f(v){const y=v.attributes;for(const E in y)e.update(y[E],s.ARRAY_BUFFER);const g=v.morphAttributes;for(const E in g){const w=g[E];for(let x=0,_=w.length;x<_;x++)e.update(w[x],s.ARRAY_BUFFER)}}function m(v){const y=[],g=v.index,E=v.attributes.position;let w=0;if(g!==null){const L=g.array;w=g.version;for(let A=0,T=L.length;A<T;A+=3){const W=L[A+0],I=L[A+1],k=L[A+2];y.push(W,I,I,k,k,W)}}else if(E!==void 0){const L=E.array;w=E.version;for(let A=0,T=L.length/3-1;A<T;A+=3){const W=A+0,I=A+1,k=A+2;y.push(W,I,I,k,k,W)}}else return;const x=new(Z1(y)?J1:K1)(y,1);x.version=w;const _=l.get(v);_&&e.remove(_),l.set(v,x)}function p(v){const y=l.get(v);if(y){const g=v.index;g!==null&&y.version<g.version&&m(v)}else m(v);return l.get(v)}return{get:d,update:f,getWireframeAttribute:p}}function p8(s,e,t){let r;function a(y){r=y}let l,c;function d(y){l=y.type,c=y.bytesPerElement}function f(y,g){s.drawElements(r,g,l,y*c),t.update(g,r,1)}function m(y,g,E){E!==0&&(s.drawElementsInstanced(r,g,l,y*c,E),t.update(g,r,E))}function p(y,g,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,l,y,0,E);let x=0;for(let _=0;_<E;_++)x+=g[_];t.update(x,r,1)}function v(y,g,E,w){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let _=0;_<y.length;_++)m(y[_]/c,g[_],w[_]);else{x.multiDrawElementsInstancedWEBGL(r,g,0,l,y,0,w,0,E);let _=0;for(let L=0;L<E;L++)_+=g[L]*w[L];t.update(_,r,1)}}this.setMode=a,this.setIndex=d,this.render=f,this.renderInstances=m,this.renderMultiDraw=p,this.renderMultiDrawInstances=v}function m8(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,d){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function g8(s,e,t){const r=new WeakMap,a=new yn;function l(c,d,f){const m=c.morphTargetInfluences,p=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=p!==void 0?p.length:0;let y=r.get(d);if(y===void 0||y.count!==v){let R=function(){N.dispose(),r.delete(d),d.removeEventListener("dispose",R)};var g=R;y!==void 0&&y.texture.dispose();const E=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,_=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],A=d.morphAttributes.color||[];let T=0;E===!0&&(T=1),w===!0&&(T=2),x===!0&&(T=3);let W=d.attributes.position.count*T,I=1;W>e.maxTextureSize&&(I=Math.ceil(W/e.maxTextureSize),W=e.maxTextureSize);const k=new Float32Array(W*I*4*v),N=new X1(k,W,I,v);N.type=sr,N.needsUpdate=!0;const b=T*4;for(let F=0;F<v;F++){const V=_[F],H=L[F],J=A[F],ae=W*I*4*F;for(let ne=0;ne<V.count;ne++){const ce=ne*b;E===!0&&(a.fromBufferAttribute(V,ne),k[ae+ce+0]=a.x,k[ae+ce+1]=a.y,k[ae+ce+2]=a.z,k[ae+ce+3]=0),w===!0&&(a.fromBufferAttribute(H,ne),k[ae+ce+4]=a.x,k[ae+ce+5]=a.y,k[ae+ce+6]=a.z,k[ae+ce+7]=0),x===!0&&(a.fromBufferAttribute(J,ne),k[ae+ce+8]=a.x,k[ae+ce+9]=a.y,k[ae+ce+10]=a.z,k[ae+ce+11]=J.itemSize===4?a.w:1)}}y={count:v,texture:N,size:new We(W,I)},r.set(d,y),d.addEventListener("dispose",R)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)f.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let E=0;for(let x=0;x<m.length;x++)E+=m[x];const w=d.morphTargetsRelative?1:1-E;f.getUniforms().setValue(s,"morphTargetBaseInfluence",w),f.getUniforms().setValue(s,"morphTargetInfluences",m)}f.getUniforms().setValue(s,"morphTargetsTexture",y.texture,t),f.getUniforms().setValue(s,"morphTargetsTextureSize",y.size)}return{update:l}}function v8(s,e,t,r){let a=new WeakMap;function l(f){const m=r.render.frame,p=f.geometry,v=e.get(f,p);if(a.get(v)!==m&&(e.update(v),a.set(v,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),a.get(f)!==m&&(t.update(f.instanceMatrix,s.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,s.ARRAY_BUFFER),a.set(f,m))),f.isSkinnedMesh){const y=f.skeleton;a.get(y)!==m&&(y.update(),a.set(y,m))}return v}function c(){a=new WeakMap}function d(f){const m=f.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:c}}class rg extends zn{constructor(e,t,r,a,l,c,d,f,m,p=Ra){if(p!==Ra&&p!==Ua)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&p===Ra&&(r=Is),r===void 0&&p===Ua&&(r=Na),super(null,a,l,c,d,f,p,r,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:xi,this.minFilter=f!==void 0?f:xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const sg=new zn,xm=new rg(1,1),ag=new X1,og=new r_,lg=new tg,_m=[],ym=[],Mm=new Float32Array(16),Sm=new Float32Array(9),Em=new Float32Array(4);function Ha(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=_m[a];if(l===void 0&&(l=new Float32Array(a),_m[a]=l),e!==0){r.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,s[c].toArray(l,d)}return l}function Cn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function bn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Vc(s,e){let t=ym[e];t===void 0&&(t=new Int32Array(e),ym[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function x8(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function _8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2fv(this.addr,e),bn(t,e)}}function y8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;s.uniform3fv(this.addr,e),bn(t,e)}}function M8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4fv(this.addr,e),bn(t,e)}}function S8(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(Cn(t,r))return;Em.set(r),s.uniformMatrix2fv(this.addr,!1,Em),bn(t,r)}}function E8(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(Cn(t,r))return;Sm.set(r),s.uniformMatrix3fv(this.addr,!1,Sm),bn(t,r)}}function w8(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(Cn(t,r))return;Mm.set(r),s.uniformMatrix4fv(this.addr,!1,Mm),bn(t,r)}}function T8(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function A8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2iv(this.addr,e),bn(t,e)}}function C8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;s.uniform3iv(this.addr,e),bn(t,e)}}function b8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4iv(this.addr,e),bn(t,e)}}function R8(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function P8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2uiv(this.addr,e),bn(t,e)}}function L8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;s.uniform3uiv(this.addr,e),bn(t,e)}}function D8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4uiv(this.addr,e),bn(t,e)}}function I8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(xm.compareFunction=W1,l=xm):l=sg,t.setTexture2D(e||l,a)}function N8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||og,a)}function U8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||lg,a)}function F8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||ag,a)}function z8(s){switch(s){case 5126:return x8;case 35664:return _8;case 35665:return y8;case 35666:return M8;case 35674:return S8;case 35675:return E8;case 35676:return w8;case 5124:case 35670:return T8;case 35667:case 35671:return A8;case 35668:case 35672:return C8;case 35669:case 35673:return b8;case 5125:return R8;case 36294:return P8;case 36295:return L8;case 36296:return D8;case 35678:case 36198:case 36298:case 36306:case 35682:return I8;case 35679:case 36299:case 36307:return N8;case 35680:case 36300:case 36308:case 36293:return U8;case 36289:case 36303:case 36311:case 36292:return F8}}function O8(s,e){s.uniform1fv(this.addr,e)}function k8(s,e){const t=Ha(e,this.size,2);s.uniform2fv(this.addr,t)}function B8(s,e){const t=Ha(e,this.size,3);s.uniform3fv(this.addr,t)}function V8(s,e){const t=Ha(e,this.size,4);s.uniform4fv(this.addr,t)}function H8(s,e){const t=Ha(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function G8(s,e){const t=Ha(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function W8(s,e){const t=Ha(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Z8(s,e){s.uniform1iv(this.addr,e)}function j8(s,e){s.uniform2iv(this.addr,e)}function X8(s,e){s.uniform3iv(this.addr,e)}function Y8(s,e){s.uniform4iv(this.addr,e)}function q8(s,e){s.uniform1uiv(this.addr,e)}function $8(s,e){s.uniform2uiv(this.addr,e)}function K8(s,e){s.uniform3uiv(this.addr,e)}function J8(s,e){s.uniform4uiv(this.addr,e)}function Q8(s,e,t){const r=this.cache,a=e.length,l=Vc(t,a);Cn(r,l)||(s.uniform1iv(this.addr,l),bn(r,l));for(let c=0;c!==a;++c)t.setTexture2D(e[c]||sg,l[c])}function e3(s,e,t){const r=this.cache,a=e.length,l=Vc(t,a);Cn(r,l)||(s.uniform1iv(this.addr,l),bn(r,l));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||og,l[c])}function t3(s,e,t){const r=this.cache,a=e.length,l=Vc(t,a);Cn(r,l)||(s.uniform1iv(this.addr,l),bn(r,l));for(let c=0;c!==a;++c)t.setTextureCube(e[c]||lg,l[c])}function n3(s,e,t){const r=this.cache,a=e.length,l=Vc(t,a);Cn(r,l)||(s.uniform1iv(this.addr,l),bn(r,l));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||ag,l[c])}function i3(s){switch(s){case 5126:return O8;case 35664:return k8;case 35665:return B8;case 35666:return V8;case 35674:return H8;case 35675:return G8;case 35676:return W8;case 5124:case 35670:return Z8;case 35667:case 35671:return j8;case 35668:case 35672:return X8;case 35669:case 35673:return Y8;case 5125:return q8;case 36294:return $8;case 36295:return K8;case 36296:return J8;case 35678:case 36198:case 36298:case 36306:case 35682:return Q8;case 35679:case 36299:case 36307:return e3;case 35680:case 36300:case 36308:case 36293:return t3;case 36289:case 36303:case 36311:case 36292:return n3}}class r3{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=z8(t.type)}}class s3{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=i3(t.type)}}class a3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,c=a.length;l!==c;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const qd=/(\w+)(\])?(\[|\.)?/g;function wm(s,e){s.seq.push(e),s.map[e.id]=e}function o3(s,e,t){const r=s.name,a=r.length;for(qd.lastIndex=0;;){const l=qd.exec(r),c=qd.lastIndex;let d=l[1];const f=l[2]==="]",m=l[3];if(f&&(d=d|0),m===void 0||m==="["&&c+2===a){wm(t,m===void 0?new r3(d,s,e):new s3(d,s,e));break}else{let v=t.map[d];v===void 0&&(v=new a3(d),wm(t,v)),t=v}}}class Pc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);o3(l,c,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,c=t.length;l!==c;++l){const d=t[l],f=r[d.id];f.needsUpdate!==!1&&d.setValue(e,f.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const c=e[a];c.id in t&&r.push(c)}return r}}function Tm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const l3=37297;let c3=0;function u3(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=a;c<l;c++){const d=c+1;r.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return r.join(`
`)}const Am=new Rt;function d3(s){Gt._getMatrix(Am,Gt.workingColorSpace,s);const e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(s)){case Bc:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Cm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+u3(s.getShaderSource(e),c)}else return a}function f3(s,e){const t=d3(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function h3(s,e){let t;switch(e){case gx:t="Linear";break;case vx:t="Reinhard";break;case xx:t="Cineon";break;case Oc:t="ACESFilmic";break;case yx:t="AgX";break;case Mx:t="Neutral";break;case _x:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mc=new Z;function p3(){Gt.getLuminanceCoefficients(mc);const s=mc.x.toFixed(4),e=mc.y.toFixed(4),t=mc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m3(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function g3(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function v3(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),c=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:d}}return t}function Io(s){return s!==""}function bm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const x3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zf(s){return s.replace(x3,y3)}const _3=new Map;function y3(s,e){let t=Pt[e];if(t===void 0){const r=_3.get(e);if(r!==void 0)t=Pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Zf(t)}const M3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(s){return s.replace(M3,S3)}function S3(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Lm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function E3(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===D1?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===qv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===yr&&(e="SHADOWMAP_TYPE_VSM"),e}function w3(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Da:case Ia:e="ENVMAP_TYPE_CUBE";break;case kc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function T3(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ia:e="ENVMAP_MODE_REFRACTION";break}return e}function A3(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case I1:e="ENVMAP_BLENDING_MULTIPLY";break;case px:e="ENVMAP_BLENDING_MIX";break;case mx:e="ENVMAP_BLENDING_ADD";break}return e}function C3(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function b3(s,e,t,r){const a=s.getContext(),l=t.defines;let c=t.vertexShader,d=t.fragmentShader;const f=E3(t),m=w3(t),p=T3(t),v=A3(t),y=C3(t),g=m3(t),E=g3(l),w=a.createProgram();let x,_,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Io).join(`
`),x.length>0&&(x+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Io).join(`
`),_.length>0&&(_+=`
`)):(x=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),_=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+f:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?Pt.tonemapping_pars_fragment:"",t.toneMapping!==ns?h3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,f3("linearToOutputTexel",t.outputColorSpace),p3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Io).join(`
`)),c=Zf(c),c=bm(c,t),c=Rm(c,t),d=Zf(d),d=bm(d,t),d=Rm(d,t),c=Pm(c),d=Pm(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,_=["#define varying in",t.glslVersion===Gp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const A=L+x+c,T=L+_+d,W=Tm(a,a.VERTEX_SHADER,A),I=Tm(a,a.FRAGMENT_SHADER,T);a.attachShader(w,W),a.attachShader(w,I),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function k(F){if(s.debug.checkShaderErrors){const V=a.getProgramInfoLog(w).trim(),H=a.getShaderInfoLog(W).trim(),J=a.getShaderInfoLog(I).trim();let ae=!0,ne=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(ae=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,W,I);else{const ce=Cm(a,W,"vertex"),B=Cm(a,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+V+`
`+ce+`
`+B)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(H===""||J==="")&&(ne=!1);ne&&(F.diagnostics={runnable:ae,programLog:V,vertexShader:{log:H,prefix:x},fragmentShader:{log:J,prefix:_}})}a.deleteShader(W),a.deleteShader(I),N=new Pc(a,w),b=v3(a,w)}let N;this.getUniforms=function(){return N===void 0&&k(this),N};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(w,l3)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c3++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=W,this.fragmentShader=I,this}let R3=0;class P3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(a)===!1&&(c.add(a),a.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new L3(e),t.set(e,r)),r}}class L3{constructor(e){this.id=R3++,this.code=e,this.usedTimes=0}}function D3(s,e,t,r,a,l,c){const d=new q1,f=new P3,m=new Set,p=[],v=a.logarithmicDepthBuffer,y=a.vertexTextures;let g=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(b){return m.add(b),b===0?"uv":`uv${b}`}function x(b,R,F,V,H){const J=V.fog,ae=H.geometry,ne=b.isMeshStandardMaterial?V.environment:null,ce=(b.isMeshStandardMaterial?t:e).get(b.envMap||ne),B=ce&&ce.mapping===kc?ce.image.height:null,de=E[b.type];b.precision!==null&&(g=a.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const q=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,z=q!==void 0?q.length:0;let j=0;ae.morphAttributes.position!==void 0&&(j=1),ae.morphAttributes.normal!==void 0&&(j=2),ae.morphAttributes.color!==void 0&&(j=3);let we,X,ie,ge;if(de){const st=rr[de];we=st.vertexShader,X=st.fragmentShader}else we=b.vertexShader,X=b.fragmentShader,f.update(b),ie=f.getVertexShaderID(b),ge=f.getFragmentShaderID(b);const re=s.getRenderTarget(),$=s.state.buffers.depth.getReversed(),fe=H.isInstancedMesh===!0,ue=H.isBatchedMesh===!0,Le=!!b.map,Pe=!!b.matcap,Oe=!!ce,Y=!!b.aoMap,it=!!b.lightMap,Ze=!!b.bumpMap,Ie=!!b.normalMap,ye=!!b.displacementMap,De=!!b.emissiveMap,Ce=!!b.metalnessMap,U=!!b.roughnessMap,C=b.anisotropy>0,ee=b.clearcoat>0,he=b.dispersion>0,le=b.iridescence>0,pe=b.sheen>0,Ue=b.transmission>0,Te=C&&!!b.anisotropyMap,Ee=ee&&!!b.clearcoatMap,Ye=ee&&!!b.clearcoatNormalMap,be=ee&&!!b.clearcoatRoughnessMap,je=le&&!!b.iridescenceMap,tt=le&&!!b.iridescenceThicknessMap,Je=pe&&!!b.sheenColorMap,Ge=pe&&!!b.sheenRoughnessMap,ot=!!b.specularMap,rt=!!b.specularColorMap,yt=!!b.specularIntensityMap,Q=Ue&&!!b.transmissionMap,Be=Ue&&!!b.thicknessMap,ve=!!b.gradientMap,Ae=!!b.alphaMap,Xe=b.alphaTest>0,qe=!!b.alphaHash,nt=!!b.extensions;let zt=ns;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(zt=s.toneMapping);const Zt={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:we,fragmentShader:X,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:ge,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:ue,batchingColor:ue&&H._colorsTexture!==null,instancing:fe,instancingColor:fe&&H.instanceColor!==null,instancingMorph:fe&&H.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Oa,alphaToCoverage:!!b.alphaToCoverage,map:Le,matcap:Pe,envMap:Oe,envMapMode:Oe&&ce.mapping,envMapCubeUVHeight:B,aoMap:Y,lightMap:it,bumpMap:Ze,normalMap:Ie,displacementMap:y&&ye,emissiveMap:De,normalMapObjectSpace:Ie&&b.normalMapType===Ax,normalMapTangentSpace:Ie&&b.normalMapType===Tx,metalnessMap:Ce,roughnessMap:U,anisotropy:C,anisotropyMap:Te,clearcoat:ee,clearcoatMap:Ee,clearcoatNormalMap:Ye,clearcoatRoughnessMap:be,dispersion:he,iridescence:le,iridescenceMap:je,iridescenceThicknessMap:tt,sheen:pe,sheenColorMap:Je,sheenRoughnessMap:Ge,specularMap:ot,specularColorMap:rt,specularIntensityMap:yt,transmission:Ue,transmissionMap:Q,thicknessMap:Be,gradientMap:ve,opaque:b.transparent===!1&&b.blending===ba&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Xe,alphaHash:qe,combine:b.combine,mapUv:Le&&w(b.map.channel),aoMapUv:Y&&w(b.aoMap.channel),lightMapUv:it&&w(b.lightMap.channel),bumpMapUv:Ze&&w(b.bumpMap.channel),normalMapUv:Ie&&w(b.normalMap.channel),displacementMapUv:ye&&w(b.displacementMap.channel),emissiveMapUv:De&&w(b.emissiveMap.channel),metalnessMapUv:Ce&&w(b.metalnessMap.channel),roughnessMapUv:U&&w(b.roughnessMap.channel),anisotropyMapUv:Te&&w(b.anisotropyMap.channel),clearcoatMapUv:Ee&&w(b.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&w(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&w(b.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&w(b.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&w(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&w(b.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&w(b.sheenRoughnessMap.channel),specularMapUv:ot&&w(b.specularMap.channel),specularColorMapUv:rt&&w(b.specularColorMap.channel),specularIntensityMapUv:yt&&w(b.specularIntensityMap.channel),transmissionMapUv:Q&&w(b.transmissionMap.channel),thicknessMapUv:Be&&w(b.thicknessMap.channel),alphaMapUv:Ae&&w(b.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(Ie||C),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!ae.attributes.uv&&(Le||Ae),fog:!!J,useFog:b.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:$,skinning:H.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:j,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:zt,decodeVideoTexture:Le&&b.map.isVideoTexture===!0&&Gt.getTransfer(b.map.colorSpace)===qt,decodeVideoTextureEmissive:De&&b.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(b.emissiveMap.colorSpace)===qt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wn,flipSided:b.side===Jn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:nt&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&b.extensions.multiDraw===!0||ue)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Zt.vertexUv1s=m.has(1),Zt.vertexUv2s=m.has(2),Zt.vertexUv3s=m.has(3),m.clear(),Zt}function _(b){const R=[];if(b.shaderID?R.push(b.shaderID):(R.push(b.customVertexShaderID),R.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)R.push(F),R.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(L(R,b),A(R,b),R.push(s.outputColorSpace)),R.push(b.customProgramCacheKey),R.join()}function L(b,R){b.push(R.precision),b.push(R.outputColorSpace),b.push(R.envMapMode),b.push(R.envMapCubeUVHeight),b.push(R.mapUv),b.push(R.alphaMapUv),b.push(R.lightMapUv),b.push(R.aoMapUv),b.push(R.bumpMapUv),b.push(R.normalMapUv),b.push(R.displacementMapUv),b.push(R.emissiveMapUv),b.push(R.metalnessMapUv),b.push(R.roughnessMapUv),b.push(R.anisotropyMapUv),b.push(R.clearcoatMapUv),b.push(R.clearcoatNormalMapUv),b.push(R.clearcoatRoughnessMapUv),b.push(R.iridescenceMapUv),b.push(R.iridescenceThicknessMapUv),b.push(R.sheenColorMapUv),b.push(R.sheenRoughnessMapUv),b.push(R.specularMapUv),b.push(R.specularColorMapUv),b.push(R.specularIntensityMapUv),b.push(R.transmissionMapUv),b.push(R.thicknessMapUv),b.push(R.combine),b.push(R.fogExp2),b.push(R.sizeAttenuation),b.push(R.morphTargetsCount),b.push(R.morphAttributeCount),b.push(R.numDirLights),b.push(R.numPointLights),b.push(R.numSpotLights),b.push(R.numSpotLightMaps),b.push(R.numHemiLights),b.push(R.numRectAreaLights),b.push(R.numDirLightShadows),b.push(R.numPointLightShadows),b.push(R.numSpotLightShadows),b.push(R.numSpotLightShadowsWithMaps),b.push(R.numLightProbes),b.push(R.shadowMapType),b.push(R.toneMapping),b.push(R.numClippingPlanes),b.push(R.numClipIntersection),b.push(R.depthPacking)}function A(b,R){d.disableAll(),R.supportsVertexTextures&&d.enable(0),R.instancing&&d.enable(1),R.instancingColor&&d.enable(2),R.instancingMorph&&d.enable(3),R.matcap&&d.enable(4),R.envMap&&d.enable(5),R.normalMapObjectSpace&&d.enable(6),R.normalMapTangentSpace&&d.enable(7),R.clearcoat&&d.enable(8),R.iridescence&&d.enable(9),R.alphaTest&&d.enable(10),R.vertexColors&&d.enable(11),R.vertexAlphas&&d.enable(12),R.vertexUv1s&&d.enable(13),R.vertexUv2s&&d.enable(14),R.vertexUv3s&&d.enable(15),R.vertexTangents&&d.enable(16),R.anisotropy&&d.enable(17),R.alphaHash&&d.enable(18),R.batching&&d.enable(19),R.dispersion&&d.enable(20),R.batchingColor&&d.enable(21),b.push(d.mask),d.disableAll(),R.fog&&d.enable(0),R.useFog&&d.enable(1),R.flatShading&&d.enable(2),R.logarithmicDepthBuffer&&d.enable(3),R.reverseDepthBuffer&&d.enable(4),R.skinning&&d.enable(5),R.morphTargets&&d.enable(6),R.morphNormals&&d.enable(7),R.morphColors&&d.enable(8),R.premultipliedAlpha&&d.enable(9),R.shadowMapEnabled&&d.enable(10),R.doubleSided&&d.enable(11),R.flipSided&&d.enable(12),R.useDepthPacking&&d.enable(13),R.dithering&&d.enable(14),R.transmission&&d.enable(15),R.sheen&&d.enable(16),R.opaque&&d.enable(17),R.pointsUvs&&d.enable(18),R.decodeVideoTexture&&d.enable(19),R.decodeVideoTextureEmissive&&d.enable(20),R.alphaToCoverage&&d.enable(21),b.push(d.mask)}function T(b){const R=E[b.type];let F;if(R){const V=rr[R];F=Uc.clone(V.uniforms)}else F=b.uniforms;return F}function W(b,R){let F;for(let V=0,H=p.length;V<H;V++){const J=p[V];if(J.cacheKey===R){F=J,++F.usedTimes;break}}return F===void 0&&(F=new b3(s,R,b,l),p.push(F)),F}function I(b){if(--b.usedTimes===0){const R=p.indexOf(b);p[R]=p[p.length-1],p.pop(),b.destroy()}}function k(b){f.remove(b)}function N(){f.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:T,acquireProgram:W,releaseProgram:I,releaseShaderCache:k,programs:p,dispose:N}}function I3(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let d=s.get(c);return d===void 0&&(d={},s.set(c,d)),d}function r(c){s.delete(c)}function a(c,d,f){s.get(c)[d]=f}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function N3(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Dm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Im(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function c(v,y,g,E,w,x){let _=s[e];return _===void 0?(_={id:v.id,object:v,geometry:y,material:g,groupOrder:E,renderOrder:v.renderOrder,z:w,group:x},s[e]=_):(_.id=v.id,_.object=v,_.geometry=y,_.material=g,_.groupOrder=E,_.renderOrder=v.renderOrder,_.z=w,_.group=x),e++,_}function d(v,y,g,E,w,x){const _=c(v,y,g,E,w,x);g.transmission>0?r.push(_):g.transparent===!0?a.push(_):t.push(_)}function f(v,y,g,E,w,x){const _=c(v,y,g,E,w,x);g.transmission>0?r.unshift(_):g.transparent===!0?a.unshift(_):t.unshift(_)}function m(v,y){t.length>1&&t.sort(v||N3),r.length>1&&r.sort(y||Dm),a.length>1&&a.sort(y||Dm)}function p(){for(let v=e,y=s.length;v<y;v++){const g=s[v];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:f,finish:p,sort:m}}function U3(){let s=new WeakMap;function e(r,a){const l=s.get(r);let c;return l===void 0?(c=new Im,s.set(r,[c])):a>=l.length?(c=new Im,l.push(c)):c=l[a],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function F3(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new Qe};break;case"SpotLight":t={position:new Z,direction:new Z,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return s[e.id]=t,t}}}function z3(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let O3=0;function k3(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function B3(s){const e=new F3,t=z3(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new Z);const a=new Z,l=new tn,c=new tn;function d(m){let p=0,v=0,y=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let g=0,E=0,w=0,x=0,_=0,L=0,A=0,T=0,W=0,I=0,k=0;m.sort(k3);for(let b=0,R=m.length;b<R;b++){const F=m[b],V=F.color,H=F.intensity,J=F.distance,ae=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)p+=V.r*H,v+=V.g*H,y+=V.b*H;else if(F.isLightProbe){for(let ne=0;ne<9;ne++)r.probe[ne].addScaledVector(F.sh.coefficients[ne],H);k++}else if(F.isDirectionalLight){const ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ce=F.shadow,B=t.get(F);B.shadowIntensity=ce.intensity,B.shadowBias=ce.bias,B.shadowNormalBias=ce.normalBias,B.shadowRadius=ce.radius,B.shadowMapSize=ce.mapSize,r.directionalShadow[g]=B,r.directionalShadowMap[g]=ae,r.directionalShadowMatrix[g]=F.shadow.matrix,L++}r.directional[g]=ne,g++}else if(F.isSpotLight){const ne=e.get(F);ne.position.setFromMatrixPosition(F.matrixWorld),ne.color.copy(V).multiplyScalar(H),ne.distance=J,ne.coneCos=Math.cos(F.angle),ne.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ne.decay=F.decay,r.spot[w]=ne;const ce=F.shadow;if(F.map&&(r.spotLightMap[W]=F.map,W++,ce.updateMatrices(F),F.castShadow&&I++),r.spotLightMatrix[w]=ce.matrix,F.castShadow){const B=t.get(F);B.shadowIntensity=ce.intensity,B.shadowBias=ce.bias,B.shadowNormalBias=ce.normalBias,B.shadowRadius=ce.radius,B.shadowMapSize=ce.mapSize,r.spotShadow[w]=B,r.spotShadowMap[w]=ae,T++}w++}else if(F.isRectAreaLight){const ne=e.get(F);ne.color.copy(V).multiplyScalar(H),ne.halfWidth.set(F.width*.5,0,0),ne.halfHeight.set(0,F.height*.5,0),r.rectArea[x]=ne,x++}else if(F.isPointLight){const ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),ne.distance=F.distance,ne.decay=F.decay,F.castShadow){const ce=F.shadow,B=t.get(F);B.shadowIntensity=ce.intensity,B.shadowBias=ce.bias,B.shadowNormalBias=ce.normalBias,B.shadowRadius=ce.radius,B.shadowMapSize=ce.mapSize,B.shadowCameraNear=ce.camera.near,B.shadowCameraFar=ce.camera.far,r.pointShadow[E]=B,r.pointShadowMap[E]=ae,r.pointShadowMatrix[E]=F.shadow.matrix,A++}r.point[E]=ne,E++}else if(F.isHemisphereLight){const ne=e.get(F);ne.skyColor.copy(F.color).multiplyScalar(H),ne.groundColor.copy(F.groundColor).multiplyScalar(H),r.hemi[_]=ne,_++}}x>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ke.LTC_FLOAT_1,r.rectAreaLTC2=Ke.LTC_FLOAT_2):(r.rectAreaLTC1=Ke.LTC_HALF_1,r.rectAreaLTC2=Ke.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=v,r.ambient[2]=y;const N=r.hash;(N.directionalLength!==g||N.pointLength!==E||N.spotLength!==w||N.rectAreaLength!==x||N.hemiLength!==_||N.numDirectionalShadows!==L||N.numPointShadows!==A||N.numSpotShadows!==T||N.numSpotMaps!==W||N.numLightProbes!==k)&&(r.directional.length=g,r.spot.length=w,r.rectArea.length=x,r.point.length=E,r.hemi.length=_,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=A,r.pointShadowMap.length=A,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=A,r.spotLightMatrix.length=T+W-I,r.spotLightMap.length=W,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=k,N.directionalLength=g,N.pointLength=E,N.spotLength=w,N.rectAreaLength=x,N.hemiLength=_,N.numDirectionalShadows=L,N.numPointShadows=A,N.numSpotShadows=T,N.numSpotMaps=W,N.numLightProbes=k,r.version=O3++)}function f(m,p){let v=0,y=0,g=0,E=0,w=0;const x=p.matrixWorldInverse;for(let _=0,L=m.length;_<L;_++){const A=m[_];if(A.isDirectionalLight){const T=r.directional[v];T.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(x),v++}else if(A.isSpotLight){const T=r.spot[g];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(x),T.direction.setFromMatrixPosition(A.matrixWorld),a.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(a),T.direction.transformDirection(x),g++}else if(A.isRectAreaLight){const T=r.rectArea[E];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(x),c.identity(),l.copy(A.matrixWorld),l.premultiply(x),c.extractRotation(l),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(c),T.halfHeight.applyMatrix4(c),E++}else if(A.isPointLight){const T=r.point[y];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(x),y++}else if(A.isHemisphereLight){const T=r.hemi[w];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(x),w++}}}return{setup:d,setupView:f,state:r}}function Nm(s){const e=new B3(s),t=[],r=[];function a(p){m.camera=p,t.length=0,r.length=0}function l(p){t.push(p)}function c(p){r.push(p)}function d(){e.setup(t)}function f(p){e.setupView(t,p)}const m={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:c}}function V3(s){let e=new WeakMap;function t(a,l=0){const c=e.get(a);let d;return c===void 0?(d=new Nm(s),e.set(a,[d])):l>=c.length?(d=new Nm(s),c.push(d)):d=c[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class H3 extends Va{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Ex,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class G3 extends Va{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const W3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function j3(s,e,t){let r=new ng;const a=new We,l=new We,c=new yn,d=new H3({depthPacking:wx}),f=new G3,m={},p=t.maxTextureSize,v={[Rr]:Jn,[Jn]:Rr,[Wn]:Wn},y=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:W3,fragmentShader:Z3}),g=y.clone();g.defines.HORIZONTAL_PASS=1;const E=new gn;E.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new $t(E,y),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=D1;let _=this.type;this.render=function(I,k,N){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;const b=s.getRenderTarget(),R=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),V=s.state;V.setBlending(wr),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const H=_!==yr&&this.type===yr,J=_===yr&&this.type!==yr;for(let ae=0,ne=I.length;ae<ne;ae++){const ce=I[ae],B=ce.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);const de=B.getFrameExtents();if(a.multiply(de),l.copy(B.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(l.x=Math.floor(p/de.x),a.x=l.x*de.x,B.mapSize.x=l.x),a.y>p&&(l.y=Math.floor(p/de.y),a.y=l.y*de.y,B.mapSize.y=l.y)),B.map===null||H===!0||J===!0){const z=this.type!==yr?{minFilter:xi,magFilter:xi}:{};B.map!==null&&B.map.dispose(),B.map=new Ui(a.x,a.y,z),B.map.texture.name=ce.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const q=B.getViewportCount();for(let z=0;z<q;z++){const j=B.getViewport(z);c.set(l.x*j.x,l.y*j.y,l.x*j.z,l.y*j.w),V.viewport(c),B.updateMatrices(ce,z),r=B.getFrustum(),T(k,N,B.camera,ce,this.type)}B.isPointLightShadow!==!0&&this.type===yr&&L(B,N),B.needsUpdate=!1}_=this.type,x.needsUpdate=!1,s.setRenderTarget(b,R,F)};function L(I,k){const N=e.update(w);y.defines.VSM_SAMPLES!==I.blurSamples&&(y.defines.VSM_SAMPLES=I.blurSamples,g.defines.VSM_SAMPLES=I.blurSamples,y.needsUpdate=!0,g.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ui(a.x,a.y)),y.uniforms.shadow_pass.value=I.map.texture,y.uniforms.resolution.value=I.mapSize,y.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(k,null,N,y,w,null),g.uniforms.shadow_pass.value=I.mapPass.texture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(k,null,N,g,w,null)}function A(I,k,N,b){let R=null;const F=N.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)R=F;else if(R=N.isPointLight===!0?f:d,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const V=R.uuid,H=k.uuid;let J=m[V];J===void 0&&(J={},m[V]=J);let ae=J[H];ae===void 0&&(ae=R.clone(),J[H]=ae,k.addEventListener("dispose",W)),R=ae}if(R.visible=k.visible,R.wireframe=k.wireframe,b===yr?R.side=k.shadowSide!==null?k.shadowSide:k.side:R.side=k.shadowSide!==null?k.shadowSide:v[k.side],R.alphaMap=k.alphaMap,R.alphaTest=k.alphaTest,R.map=k.map,R.clipShadows=k.clipShadows,R.clippingPlanes=k.clippingPlanes,R.clipIntersection=k.clipIntersection,R.displacementMap=k.displacementMap,R.displacementScale=k.displacementScale,R.displacementBias=k.displacementBias,R.wireframeLinewidth=k.wireframeLinewidth,R.linewidth=k.linewidth,N.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const V=s.properties.get(R);V.light=N}return R}function T(I,k,N,b,R){if(I.visible===!1)return;if(I.layers.test(k.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&R===yr)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,I.matrixWorld);const H=e.update(I),J=I.material;if(Array.isArray(J)){const ae=H.groups;for(let ne=0,ce=ae.length;ne<ce;ne++){const B=ae[ne],de=J[B.materialIndex];if(de&&de.visible){const q=A(I,de,b,R);I.onBeforeShadow(s,I,k,N,H,q,B),s.renderBufferDirect(N,null,H,q,I,B),I.onAfterShadow(s,I,k,N,H,q,B)}}}else if(J.visible){const ae=A(I,J,b,R);I.onBeforeShadow(s,I,k,N,H,ae,null),s.renderBufferDirect(N,null,H,ae,I,null),I.onAfterShadow(s,I,k,N,H,ae,null)}}const V=I.children;for(let H=0,J=V.length;H<J;H++)T(V[H],k,N,b,R)}function W(I){I.target.removeEventListener("dispose",W);for(const N in m){const b=m[N],R=I.target.uuid;R in b&&(b[R].dispose(),delete b[R])}}}const X3={[lf]:cf,[uf]:hf,[df]:pf,[La]:ff,[cf]:lf,[hf]:uf,[pf]:df,[ff]:La};function Y3(s,e){function t(){let Q=!1;const Be=new yn;let ve=null;const Ae=new yn(0,0,0,0);return{setMask:function(Xe){ve!==Xe&&!Q&&(s.colorMask(Xe,Xe,Xe,Xe),ve=Xe)},setLocked:function(Xe){Q=Xe},setClear:function(Xe,qe,nt,zt,Zt){Zt===!0&&(Xe*=zt,qe*=zt,nt*=zt),Be.set(Xe,qe,nt,zt),Ae.equals(Be)===!1&&(s.clearColor(Xe,qe,nt,zt),Ae.copy(Be))},reset:function(){Q=!1,ve=null,Ae.set(-1,0,0,0)}}}function r(){let Q=!1,Be=!1,ve=null,Ae=null,Xe=null;return{setReversed:function(qe){if(Be!==qe){const nt=e.get("EXT_clip_control");Be?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);const zt=Xe;Xe=null,this.setClear(zt)}Be=qe},getReversed:function(){return Be},setTest:function(qe){qe?re(s.DEPTH_TEST):$(s.DEPTH_TEST)},setMask:function(qe){ve!==qe&&!Q&&(s.depthMask(qe),ve=qe)},setFunc:function(qe){if(Be&&(qe=X3[qe]),Ae!==qe){switch(qe){case lf:s.depthFunc(s.NEVER);break;case cf:s.depthFunc(s.ALWAYS);break;case uf:s.depthFunc(s.LESS);break;case La:s.depthFunc(s.LEQUAL);break;case df:s.depthFunc(s.EQUAL);break;case ff:s.depthFunc(s.GEQUAL);break;case hf:s.depthFunc(s.GREATER);break;case pf:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=qe}},setLocked:function(qe){Q=qe},setClear:function(qe){Xe!==qe&&(Be&&(qe=1-qe),s.clearDepth(qe),Xe=qe)},reset:function(){Q=!1,ve=null,Ae=null,Xe=null,Be=!1}}}function a(){let Q=!1,Be=null,ve=null,Ae=null,Xe=null,qe=null,nt=null,zt=null,Zt=null;return{setTest:function(st){Q||(st?re(s.STENCIL_TEST):$(s.STENCIL_TEST))},setMask:function(st){Be!==st&&!Q&&(s.stencilMask(st),Be=st)},setFunc:function(st,Bt,At){(ve!==st||Ae!==Bt||Xe!==At)&&(s.stencilFunc(st,Bt,At),ve=st,Ae=Bt,Xe=At)},setOp:function(st,Bt,At){(qe!==st||nt!==Bt||zt!==At)&&(s.stencilOp(st,Bt,At),qe=st,nt=Bt,zt=At)},setLocked:function(st){Q=st},setClear:function(st){Zt!==st&&(s.clearStencil(st),Zt=st)},reset:function(){Q=!1,Be=null,ve=null,Ae=null,Xe=null,qe=null,nt=null,zt=null,Zt=null}}}const l=new t,c=new r,d=new a,f=new WeakMap,m=new WeakMap;let p={},v={},y=new WeakMap,g=[],E=null,w=!1,x=null,_=null,L=null,A=null,T=null,W=null,I=null,k=new Qe(0,0,0),N=0,b=!1,R=null,F=null,V=null,H=null,J=null;const ae=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,ce=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(B)[1]),ne=ce>=1):B.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),ne=ce>=2);let de=null,q={};const z=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),we=new yn().fromArray(z),X=new yn().fromArray(j);function ie(Q,Be,ve,Ae){const Xe=new Uint8Array(4),qe=s.createTexture();s.bindTexture(Q,qe),s.texParameteri(Q,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Q,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<ve;nt++)Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?s.texImage3D(Be,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Xe):s.texImage2D(Be+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Xe);return qe}const ge={};ge[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),re(s.DEPTH_TEST),c.setFunc(La),Ze(!1),Ie(kp),re(s.CULL_FACE),Y(wr);function re(Q){p[Q]!==!0&&(s.enable(Q),p[Q]=!0)}function $(Q){p[Q]!==!1&&(s.disable(Q),p[Q]=!1)}function fe(Q,Be){return v[Q]!==Be?(s.bindFramebuffer(Q,Be),v[Q]=Be,Q===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Be),Q===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Be),!0):!1}function ue(Q,Be){let ve=g,Ae=!1;if(Q){ve=y.get(Be),ve===void 0&&(ve=[],y.set(Be,ve));const Xe=Q.textures;if(ve.length!==Xe.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let qe=0,nt=Xe.length;qe<nt;qe++)ve[qe]=s.COLOR_ATTACHMENT0+qe;ve.length=Xe.length,Ae=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(ve)}function Le(Q){return E!==Q?(s.useProgram(Q),E=Q,!0):!1}const Pe={[Ls]:s.FUNC_ADD,[Kv]:s.FUNC_SUBTRACT,[Jv]:s.FUNC_REVERSE_SUBTRACT};Pe[Qv]=s.MIN,Pe[ex]=s.MAX;const Oe={[tx]:s.ZERO,[nx]:s.ONE,[ix]:s.SRC_COLOR,[af]:s.SRC_ALPHA,[cx]:s.SRC_ALPHA_SATURATE,[ox]:s.DST_COLOR,[sx]:s.DST_ALPHA,[rx]:s.ONE_MINUS_SRC_COLOR,[of]:s.ONE_MINUS_SRC_ALPHA,[lx]:s.ONE_MINUS_DST_COLOR,[ax]:s.ONE_MINUS_DST_ALPHA,[ux]:s.CONSTANT_COLOR,[dx]:s.ONE_MINUS_CONSTANT_COLOR,[fx]:s.CONSTANT_ALPHA,[hx]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(Q,Be,ve,Ae,Xe,qe,nt,zt,Zt,st){if(Q===wr){w===!0&&($(s.BLEND),w=!1);return}if(w===!1&&(re(s.BLEND),w=!0),Q!==$v){if(Q!==x||st!==b){if((_!==Ls||T!==Ls)&&(s.blendEquation(s.FUNC_ADD),_=Ls,T=Ls),st)switch(Q){case ba:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tr:s.blendFunc(s.ONE,s.ONE);break;case Bp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case ba:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Tr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Bp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Vp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}L=null,A=null,W=null,I=null,k.set(0,0,0),N=0,x=Q,b=st}return}Xe=Xe||Be,qe=qe||ve,nt=nt||Ae,(Be!==_||Xe!==T)&&(s.blendEquationSeparate(Pe[Be],Pe[Xe]),_=Be,T=Xe),(ve!==L||Ae!==A||qe!==W||nt!==I)&&(s.blendFuncSeparate(Oe[ve],Oe[Ae],Oe[qe],Oe[nt]),L=ve,A=Ae,W=qe,I=nt),(zt.equals(k)===!1||Zt!==N)&&(s.blendColor(zt.r,zt.g,zt.b,Zt),k.copy(zt),N=Zt),x=Q,b=!1}function it(Q,Be){Q.side===Wn?$(s.CULL_FACE):re(s.CULL_FACE);let ve=Q.side===Jn;Be&&(ve=!ve),Ze(ve),Q.blending===ba&&Q.transparent===!1?Y(wr):Y(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),c.setFunc(Q.depthFunc),c.setTest(Q.depthTest),c.setMask(Q.depthWrite),l.setMask(Q.colorWrite);const Ae=Q.stencilWrite;d.setTest(Ae),Ae&&(d.setMask(Q.stencilWriteMask),d.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),d.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),De(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):$(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(Q){R!==Q&&(Q?s.frontFace(s.CW):s.frontFace(s.CCW),R=Q)}function Ie(Q){Q!==Xv?(re(s.CULL_FACE),Q!==F&&(Q===kp?s.cullFace(s.BACK):Q===Yv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$(s.CULL_FACE),F=Q}function ye(Q){Q!==V&&(ne&&s.lineWidth(Q),V=Q)}function De(Q,Be,ve){Q?(re(s.POLYGON_OFFSET_FILL),(H!==Be||J!==ve)&&(s.polygonOffset(Be,ve),H=Be,J=ve)):$(s.POLYGON_OFFSET_FILL)}function Ce(Q){Q?re(s.SCISSOR_TEST):$(s.SCISSOR_TEST)}function U(Q){Q===void 0&&(Q=s.TEXTURE0+ae-1),de!==Q&&(s.activeTexture(Q),de=Q)}function C(Q,Be,ve){ve===void 0&&(de===null?ve=s.TEXTURE0+ae-1:ve=de);let Ae=q[ve];Ae===void 0&&(Ae={type:void 0,texture:void 0},q[ve]=Ae),(Ae.type!==Q||Ae.texture!==Be)&&(de!==ve&&(s.activeTexture(ve),de=ve),s.bindTexture(Q,Be||ge[Q]),Ae.type=Q,Ae.texture=Be)}function ee(){const Q=q[de];Q!==void 0&&Q.type!==void 0&&(s.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function he(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function le(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ue(){try{s.texSubImage3D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Te(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ee(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ye(){try{s.texStorage2D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function be(){try{s.texStorage3D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function je(){try{s.texImage2D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function tt(){try{s.texImage3D.apply(s,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Je(Q){we.equals(Q)===!1&&(s.scissor(Q.x,Q.y,Q.z,Q.w),we.copy(Q))}function Ge(Q){X.equals(Q)===!1&&(s.viewport(Q.x,Q.y,Q.z,Q.w),X.copy(Q))}function ot(Q,Be){let ve=m.get(Be);ve===void 0&&(ve=new WeakMap,m.set(Be,ve));let Ae=ve.get(Q);Ae===void 0&&(Ae=s.getUniformBlockIndex(Be,Q.name),ve.set(Q,Ae))}function rt(Q,Be){const Ae=m.get(Be).get(Q);f.get(Be)!==Ae&&(s.uniformBlockBinding(Be,Ae,Q.__bindingPointIndex),f.set(Be,Ae))}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),p={},de=null,q={},v={},y=new WeakMap,g=[],E=null,w=!1,x=null,_=null,L=null,A=null,T=null,W=null,I=null,k=new Qe(0,0,0),N=0,b=!1,R=null,F=null,V=null,H=null,J=null,we.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:re,disable:$,bindFramebuffer:fe,drawBuffers:ue,useProgram:Le,setBlending:Y,setMaterial:it,setFlipSided:Ze,setCullFace:Ie,setLineWidth:ye,setPolygonOffset:De,setScissorTest:Ce,activeTexture:U,bindTexture:C,unbindTexture:ee,compressedTexImage2D:he,compressedTexImage3D:le,texImage2D:je,texImage3D:tt,updateUBOMapping:ot,uniformBlockBinding:rt,texStorage2D:Ye,texStorage3D:be,texSubImage2D:pe,texSubImage3D:Ue,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:Je,viewport:Ge,reset:yt}}function Um(s,e,t,r){const a=q3(r);switch(t){case O1:return s*e;case B1:return s*e;case V1:return s*e*2;case eh:return s*e/a.components*a.byteLength;case th:return s*e/a.components*a.byteLength;case H1:return s*e*2/a.components*a.byteLength;case nh:return s*e*2/a.components*a.byteLength;case k1:return s*e*3/a.components*a.byteLength;case Ii:return s*e*4/a.components*a.byteLength;case ih:return s*e*4/a.components*a.byteLength;case Tc:case Ac:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Cc:case bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _f:case Mf:return Math.max(s,16)*Math.max(e,8)/4;case xf:case yf:return Math.max(s,8)*Math.max(e,8)/2;case Sf:case Ef:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Tf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Af:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Cf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case bf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Rf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Pf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Lf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Df:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case If:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Nf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Uf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ff:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Of:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Rc:case kf:case Bf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case G1:case Vf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Hf:case Gf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function q3(s){switch(s){case Pr:case U1:return{byteLength:1,components:1};case Vo:case F1:case Ar:return{byteLength:2,components:1};case Jf:case Qf:return{byteLength:2,components:4};case Is:case Kf:case sr:return{byteLength:4,components:1};case z1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function $3(s,e,t,r,a,l,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new We,p=new WeakMap;let v;const y=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(U,C){return g?new OffscreenCanvas(U,C):Go("canvas")}function w(U,C,ee){let he=1;const le=Ce(U);if((le.width>ee||le.height>ee)&&(he=ee/Math.max(le.width,le.height)),he<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const pe=Math.floor(he*le.width),Ue=Math.floor(he*le.height);v===void 0&&(v=E(pe,Ue));const Te=C?E(pe,Ue):v;return Te.width=pe,Te.height=Ue,Te.getContext("2d").drawImage(U,0,0,pe,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+pe+"x"+Ue+")."),Te}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),U;return U}function x(U){return U.generateMipmaps}function _(U){s.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function A(U,C,ee,he,le=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let pe=C;if(C===s.RED&&(ee===s.FLOAT&&(pe=s.R32F),ee===s.HALF_FLOAT&&(pe=s.R16F),ee===s.UNSIGNED_BYTE&&(pe=s.R8)),C===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.R8UI),ee===s.UNSIGNED_SHORT&&(pe=s.R16UI),ee===s.UNSIGNED_INT&&(pe=s.R32UI),ee===s.BYTE&&(pe=s.R8I),ee===s.SHORT&&(pe=s.R16I),ee===s.INT&&(pe=s.R32I)),C===s.RG&&(ee===s.FLOAT&&(pe=s.RG32F),ee===s.HALF_FLOAT&&(pe=s.RG16F),ee===s.UNSIGNED_BYTE&&(pe=s.RG8)),C===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.RG8UI),ee===s.UNSIGNED_SHORT&&(pe=s.RG16UI),ee===s.UNSIGNED_INT&&(pe=s.RG32UI),ee===s.BYTE&&(pe=s.RG8I),ee===s.SHORT&&(pe=s.RG16I),ee===s.INT&&(pe=s.RG32I)),C===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),ee===s.UNSIGNED_INT&&(pe=s.RGB32UI),ee===s.BYTE&&(pe=s.RGB8I),ee===s.SHORT&&(pe=s.RGB16I),ee===s.INT&&(pe=s.RGB32I)),C===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),ee===s.UNSIGNED_INT&&(pe=s.RGBA32UI),ee===s.BYTE&&(pe=s.RGBA8I),ee===s.SHORT&&(pe=s.RGBA16I),ee===s.INT&&(pe=s.RGBA32I)),C===s.RGB&&ee===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),C===s.RGBA){const Ue=le?Bc:Gt.getTransfer(he);ee===s.FLOAT&&(pe=s.RGBA32F),ee===s.HALF_FLOAT&&(pe=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(pe=Ue===qt?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function T(U,C){let ee;return U?C===null||C===Is||C===Na?ee=s.DEPTH24_STENCIL8:C===sr?ee=s.DEPTH32F_STENCIL8:C===Vo&&(ee=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Is||C===Na?ee=s.DEPTH_COMPONENT24:C===sr?ee=s.DEPTH_COMPONENT32F:C===Vo&&(ee=s.DEPTH_COMPONENT16),ee}function W(U,C){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==xi&&U.minFilter!==Kn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function I(U){const C=U.target;C.removeEventListener("dispose",I),N(C),C.isVideoTexture&&p.delete(C)}function k(U){const C=U.target;C.removeEventListener("dispose",k),R(C)}function N(U){const C=r.get(U);if(C.__webglInit===void 0)return;const ee=U.source,he=y.get(ee);if(he){const le=he[C.__cacheKey];le.usedTimes--,le.usedTimes===0&&b(U),Object.keys(he).length===0&&y.delete(ee)}r.remove(U)}function b(U){const C=r.get(U);s.deleteTexture(C.__webglTexture);const ee=U.source,he=y.get(ee);delete he[C.__cacheKey],c.memory.textures--}function R(U){const C=r.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),r.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(C.__webglFramebuffer[he]))for(let le=0;le<C.__webglFramebuffer[he].length;le++)s.deleteFramebuffer(C.__webglFramebuffer[he][le]);else s.deleteFramebuffer(C.__webglFramebuffer[he]);C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer[he])}else{if(Array.isArray(C.__webglFramebuffer))for(let he=0;he<C.__webglFramebuffer.length;he++)s.deleteFramebuffer(C.__webglFramebuffer[he]);else s.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&s.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&s.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let he=0;he<C.__webglColorRenderbuffer.length;he++)C.__webglColorRenderbuffer[he]&&s.deleteRenderbuffer(C.__webglColorRenderbuffer[he]);C.__webglDepthRenderbuffer&&s.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ee=U.textures;for(let he=0,le=ee.length;he<le;he++){const pe=r.get(ee[he]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),c.memory.textures--),r.remove(ee[he])}r.remove(U)}let F=0;function V(){F=0}function H(){const U=F;return U>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+a.maxTextures),F+=1,U}function J(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function ae(U,C){const ee=r.get(U);if(U.isVideoTexture&&ye(U),U.isRenderTargetTexture===!1&&U.version>0&&ee.__version!==U.version){const he=U.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(ee,U,C);return}}t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+C)}function ne(U,C){const ee=r.get(U);if(U.version>0&&ee.__version!==U.version){X(ee,U,C);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+C)}function ce(U,C){const ee=r.get(U);if(U.version>0&&ee.__version!==U.version){X(ee,U,C);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+C)}function B(U,C){const ee=r.get(U);if(U.version>0&&ee.__version!==U.version){ie(ee,U,C);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+C)}const de={[Ic]:s.REPEAT,[Sr]:s.CLAMP_TO_EDGE,[vf]:s.MIRRORED_REPEAT},q={[xi]:s.NEAREST,[Sx]:s.NEAREST_MIPMAP_NEAREST,[ql]:s.NEAREST_MIPMAP_LINEAR,[Kn]:s.LINEAR,[Ed]:s.LINEAR_MIPMAP_NEAREST,[ts]:s.LINEAR_MIPMAP_LINEAR},z={[Cx]:s.NEVER,[Ix]:s.ALWAYS,[bx]:s.LESS,[W1]:s.LEQUAL,[Rx]:s.EQUAL,[Dx]:s.GEQUAL,[Px]:s.GREATER,[Lx]:s.NOTEQUAL};function j(U,C){if(C.type===sr&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Kn||C.magFilter===Ed||C.magFilter===ql||C.magFilter===ts||C.minFilter===Kn||C.minFilter===Ed||C.minFilter===ql||C.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,de[C.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,de[C.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,de[C.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,q[C.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,q[C.minFilter]),C.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,z[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===xi||C.minFilter!==ql&&C.minFilter!==ts||C.type===sr&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||r.get(C).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(U,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,a.getMaxAnisotropy())),r.get(C).__currentAnisotropy=C.anisotropy}}}function we(U,C){let ee=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",I));const he=C.source;let le=y.get(he);le===void 0&&(le={},y.set(he,le));const pe=J(C);if(pe!==U.__cacheKey){le[pe]===void 0&&(le[pe]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,ee=!0),le[pe].usedTimes++;const Ue=le[U.__cacheKey];Ue!==void 0&&(le[U.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(C)),U.__cacheKey=pe,U.__webglTexture=le[pe].texture}return ee}function X(U,C,ee){let he=s.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(he=s.TEXTURE_2D_ARRAY),C.isData3DTexture&&(he=s.TEXTURE_3D);const le=we(U,C),pe=C.source;t.bindTexture(he,U.__webglTexture,s.TEXTURE0+ee);const Ue=r.get(pe);if(pe.version!==Ue.__version||le===!0){t.activeTexture(s.TEXTURE0+ee);const Te=Gt.getPrimaries(Gt.workingColorSpace),Ee=C.colorSpace===es?null:Gt.getPrimaries(C.colorSpace),Ye=C.colorSpace===es||Te===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let be=w(C.image,!1,a.maxTextureSize);be=De(C,be);const je=l.convert(C.format,C.colorSpace),tt=l.convert(C.type);let Je=A(C.internalFormat,je,tt,C.colorSpace,C.isVideoTexture);j(he,C);let Ge;const ot=C.mipmaps,rt=C.isVideoTexture!==!0,yt=Ue.__version===void 0||le===!0,Q=pe.dataReady,Be=W(C,be);if(C.isDepthTexture)Je=T(C.format===Ua,C.type),yt&&(rt?t.texStorage2D(s.TEXTURE_2D,1,Je,be.width,be.height):t.texImage2D(s.TEXTURE_2D,0,Je,be.width,be.height,0,je,tt,null));else if(C.isDataTexture)if(ot.length>0){rt&&yt&&t.texStorage2D(s.TEXTURE_2D,Be,Je,ot[0].width,ot[0].height);for(let ve=0,Ae=ot.length;ve<Ae;ve++)Ge=ot[ve],rt?Q&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,Ge.width,Ge.height,je,tt,Ge.data):t.texImage2D(s.TEXTURE_2D,ve,Je,Ge.width,Ge.height,0,je,tt,Ge.data);C.generateMipmaps=!1}else rt?(yt&&t.texStorage2D(s.TEXTURE_2D,Be,Je,be.width,be.height),Q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be.width,be.height,je,tt,be.data)):t.texImage2D(s.TEXTURE_2D,0,Je,be.width,be.height,0,je,tt,be.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){rt&&yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Be,Je,ot[0].width,ot[0].height,be.depth);for(let ve=0,Ae=ot.length;ve<Ae;ve++)if(Ge=ot[ve],C.format!==Ii)if(je!==null)if(rt){if(Q)if(C.layerUpdates.size>0){const Xe=Um(Ge.width,Ge.height,C.format,C.type);for(const qe of C.layerUpdates){const nt=Ge.data.subarray(qe*Xe/Ge.data.BYTES_PER_ELEMENT,(qe+1)*Xe/Ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,qe,Ge.width,Ge.height,1,je,nt)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,Ge.width,Ge.height,be.depth,je,Ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,Je,Ge.width,Ge.height,be.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?Q&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,Ge.width,Ge.height,be.depth,je,tt,Ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,Je,Ge.width,Ge.height,be.depth,0,je,tt,Ge.data)}else{rt&&yt&&t.texStorage2D(s.TEXTURE_2D,Be,Je,ot[0].width,ot[0].height);for(let ve=0,Ae=ot.length;ve<Ae;ve++)Ge=ot[ve],C.format!==Ii?je!==null?rt?Q&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,Ge.width,Ge.height,je,Ge.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,Je,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?Q&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,Ge.width,Ge.height,je,tt,Ge.data):t.texImage2D(s.TEXTURE_2D,ve,Je,Ge.width,Ge.height,0,je,tt,Ge.data)}else if(C.isDataArrayTexture)if(rt){if(yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Be,Je,be.width,be.height,be.depth),Q)if(C.layerUpdates.size>0){const ve=Um(be.width,be.height,C.format,C.type);for(const Ae of C.layerUpdates){const Xe=be.data.subarray(Ae*ve/be.data.BYTES_PER_ELEMENT,(Ae+1)*ve/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ae,be.width,be.height,1,je,tt,Xe)}C.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,je,tt,be.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Je,be.width,be.height,be.depth,0,je,tt,be.data);else if(C.isData3DTexture)rt?(yt&&t.texStorage3D(s.TEXTURE_3D,Be,Je,be.width,be.height,be.depth),Q&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,je,tt,be.data)):t.texImage3D(s.TEXTURE_3D,0,Je,be.width,be.height,be.depth,0,je,tt,be.data);else if(C.isFramebufferTexture){if(yt)if(rt)t.texStorage2D(s.TEXTURE_2D,Be,Je,be.width,be.height);else{let ve=be.width,Ae=be.height;for(let Xe=0;Xe<Be;Xe++)t.texImage2D(s.TEXTURE_2D,Xe,Je,ve,Ae,0,je,tt,null),ve>>=1,Ae>>=1}}else if(ot.length>0){if(rt&&yt){const ve=Ce(ot[0]);t.texStorage2D(s.TEXTURE_2D,Be,Je,ve.width,ve.height)}for(let ve=0,Ae=ot.length;ve<Ae;ve++)Ge=ot[ve],rt?Q&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,je,tt,Ge):t.texImage2D(s.TEXTURE_2D,ve,Je,je,tt,Ge);C.generateMipmaps=!1}else if(rt){if(yt){const ve=Ce(be);t.texStorage2D(s.TEXTURE_2D,Be,Je,ve.width,ve.height)}Q&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,je,tt,be)}else t.texImage2D(s.TEXTURE_2D,0,Je,je,tt,be);x(C)&&_(he),Ue.__version=pe.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ie(U,C,ee){if(C.image.length!==6)return;const he=we(U,C),le=C.source;t.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+ee);const pe=r.get(le);if(le.version!==pe.__version||he===!0){t.activeTexture(s.TEXTURE0+ee);const Ue=Gt.getPrimaries(Gt.workingColorSpace),Te=C.colorSpace===es?null:Gt.getPrimaries(C.colorSpace),Ee=C.colorSpace===es||Ue===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,C.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,C.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Ye=C.isCompressedTexture||C.image[0].isCompressedTexture,be=C.image[0]&&C.image[0].isDataTexture,je=[];for(let Ae=0;Ae<6;Ae++)!Ye&&!be?je[Ae]=w(C.image[Ae],!0,a.maxCubemapSize):je[Ae]=be?C.image[Ae].image:C.image[Ae],je[Ae]=De(C,je[Ae]);const tt=je[0],Je=l.convert(C.format,C.colorSpace),Ge=l.convert(C.type),ot=A(C.internalFormat,Je,Ge,C.colorSpace),rt=C.isVideoTexture!==!0,yt=pe.__version===void 0||he===!0,Q=le.dataReady;let Be=W(C,tt);j(s.TEXTURE_CUBE_MAP,C);let ve;if(Ye){rt&&yt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Be,ot,tt.width,tt.height);for(let Ae=0;Ae<6;Ae++){ve=je[Ae].mipmaps;for(let Xe=0;Xe<ve.length;Xe++){const qe=ve[Xe];C.format!==Ii?Je!==null?rt?Q&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,0,0,qe.width,qe.height,Je,qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,ot,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,0,0,qe.width,qe.height,Je,Ge,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,ot,qe.width,qe.height,0,Je,Ge,qe.data)}}}else{if(ve=C.mipmaps,rt&&yt){ve.length>0&&Be++;const Ae=Ce(je[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Be,ot,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(be){rt?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,je[Ae].width,je[Ae].height,Je,Ge,je[Ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ot,je[Ae].width,je[Ae].height,0,Je,Ge,je[Ae].data);for(let Xe=0;Xe<ve.length;Xe++){const nt=ve[Xe].image[Ae].image;rt?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,0,0,nt.width,nt.height,Je,Ge,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,ot,nt.width,nt.height,0,Je,Ge,nt.data)}}else{rt?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Je,Ge,je[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ot,Je,Ge,je[Ae]);for(let Xe=0;Xe<ve.length;Xe++){const qe=ve[Xe];rt?Q&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,0,0,Je,Ge,qe.image[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,ot,Je,Ge,qe.image[Ae])}}}x(C)&&_(s.TEXTURE_CUBE_MAP),pe.__version=le.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function ge(U,C,ee,he,le,pe){const Ue=l.convert(ee.format,ee.colorSpace),Te=l.convert(ee.type),Ee=A(ee.internalFormat,Ue,Te,ee.colorSpace),Ye=r.get(C),be=r.get(ee);if(be.__renderTarget=C,!Ye.__hasExternalTextures){const je=Math.max(1,C.width>>pe),tt=Math.max(1,C.height>>pe);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,pe,Ee,je,tt,C.depth,0,Ue,Te,null):t.texImage2D(le,pe,Ee,je,tt,0,Ue,Te,null)}t.bindFramebuffer(s.FRAMEBUFFER,U),Ie(C)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,he,le,be.__webglTexture,0,Ze(C)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,he,le,be.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(U,C,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,U),C.depthBuffer){const he=C.depthTexture,le=he&&he.isDepthTexture?he.type:null,pe=T(C.stencilBuffer,le),Ue=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=Ze(C);Ie(C)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,pe,C.width,C.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,pe,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,pe,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,U)}else{const he=C.textures;for(let le=0;le<he.length;le++){const pe=he[le],Ue=l.convert(pe.format,pe.colorSpace),Te=l.convert(pe.type),Ee=A(pe.internalFormat,Ue,Te,pe.colorSpace),Ye=Ze(C);ee&&Ie(C)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,Ee,C.width,C.height):Ie(C)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,Ee,C.width,C.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,C.width,C.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function $(U,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=r.get(C.depthTexture);he.__renderTarget=C,(!he.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),ae(C.depthTexture,0);const le=he.__webglTexture,pe=Ze(C);if(C.depthTexture.format===Ra)Ie(C)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0);else if(C.depthTexture.format===Ua)Ie(C)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function fe(U){const C=r.get(U),ee=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const he=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),he){const le=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,he.removeEventListener("dispose",le)};he.addEventListener("dispose",le),C.__depthDisposeCallback=le}C.__boundDepthTexture=he}if(U.depthTexture&&!C.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");$(C.__webglFramebuffer,U)}else if(ee){C.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer[he]),C.__webglDepthbuffer[he]===void 0)C.__webglDepthbuffer[he]=s.createRenderbuffer(),re(C.__webglDepthbuffer[he],U,!1);else{const le=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=C.__webglDepthbuffer[he];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=s.createRenderbuffer(),re(C.__webglDepthbuffer,U,!1);else{const he=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=C.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,he,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(U,C,ee){const he=r.get(U);C!==void 0&&ge(he.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&fe(U)}function Le(U){const C=U.texture,ee=r.get(U),he=r.get(C);U.addEventListener("dispose",k);const le=U.textures,pe=U.isWebGLCubeRenderTarget===!0,Ue=le.length>1;if(Ue||(he.__webglTexture===void 0&&(he.__webglTexture=s.createTexture()),he.__version=C.version,c.memory.textures++),pe){ee.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(C.mipmaps&&C.mipmaps.length>0){ee.__webglFramebuffer[Te]=[];for(let Ee=0;Ee<C.mipmaps.length;Ee++)ee.__webglFramebuffer[Te][Ee]=s.createFramebuffer()}else ee.__webglFramebuffer[Te]=s.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){ee.__webglFramebuffer=[];for(let Te=0;Te<C.mipmaps.length;Te++)ee.__webglFramebuffer[Te]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let Te=0,Ee=le.length;Te<Ee;Te++){const Ye=r.get(le[Te]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=s.createTexture(),c.memory.textures++)}if(U.samples>0&&Ie(U)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let Te=0;Te<le.length;Te++){const Ee=le[Te];ee.__webglColorRenderbuffer[Te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[Te]);const Ye=l.convert(Ee.format,Ee.colorSpace),be=l.convert(Ee.type),je=A(Ee.internalFormat,Ye,be,Ee.colorSpace,U.isXRRenderTarget===!0),tt=Ze(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,je,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,ee.__webglColorRenderbuffer[Te])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),re(ee.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,he.__webglTexture),j(s.TEXTURE_CUBE_MAP,C);for(let Te=0;Te<6;Te++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)ge(ee.__webglFramebuffer[Te][Ee],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ee);else ge(ee.__webglFramebuffer[Te],U,C,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);x(C)&&_(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Te=0,Ee=le.length;Te<Ee;Te++){const Ye=le[Te],be=r.get(Ye);t.bindTexture(s.TEXTURE_2D,be.__webglTexture),j(s.TEXTURE_2D,Ye),ge(ee.__webglFramebuffer,U,Ye,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,0),x(Ye)&&_(s.TEXTURE_2D)}t.unbindTexture()}else{let Te=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Te=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,he.__webglTexture),j(Te,C),C.mipmaps&&C.mipmaps.length>0)for(let Ee=0;Ee<C.mipmaps.length;Ee++)ge(ee.__webglFramebuffer[Ee],U,C,s.COLOR_ATTACHMENT0,Te,Ee);else ge(ee.__webglFramebuffer,U,C,s.COLOR_ATTACHMENT0,Te,0);x(C)&&_(Te),t.unbindTexture()}U.depthBuffer&&fe(U)}function Pe(U){const C=U.textures;for(let ee=0,he=C.length;ee<he;ee++){const le=C[ee];if(x(le)){const pe=L(U),Ue=r.get(le).__webglTexture;t.bindTexture(pe,Ue),_(pe),t.unbindTexture()}}}const Oe=[],Y=[];function it(U){if(U.samples>0){if(Ie(U)===!1){const C=U.textures,ee=U.width,he=U.height;let le=s.COLOR_BUFFER_BIT;const pe=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=r.get(U),Te=C.length>1;if(Te)for(let Ee=0;Ee<C.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Ee=0;Ee<C.length;Ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),Te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ee]);const Ye=r.get(C[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,ee,he,0,0,ee,he,le,s.NEAREST),f===!0&&(Oe.length=0,Y.length=0,Oe.push(s.COLOR_ATTACHMENT0+Ee),U.depthBuffer&&U.resolveDepthBuffer===!1&&(Oe.push(pe),Y.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Y)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Te)for(let Ee=0;Ee<C.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[Ee]);const Ye=r.get(C[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&f){const C=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[C])}}}function Ze(U){return Math.min(a.maxSamples,U.samples)}function Ie(U){const C=r.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ye(U){const C=c.render.frame;p.get(U)!==C&&(p.set(U,C),U.update())}function De(U,C){const ee=U.colorSpace,he=U.format,le=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||ee!==Oa&&ee!==es&&(Gt.getTransfer(ee)===qt?(he!==Ii||le!==Pr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),C}function Ce(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(m.width=U.naturalWidth||U.width,m.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(m.width=U.displayWidth,m.height=U.displayHeight):(m.width=U.width,m.height=U.height),m}this.allocateTextureUnit=H,this.resetTextureUnits=V,this.setTexture2D=ae,this.setTexture2DArray=ne,this.setTexture3D=ce,this.setTextureCube=B,this.rebindTextures=ue,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ie}function K3(s,e){function t(r,a=es){let l;const c=Gt.getTransfer(a);if(r===Pr)return s.UNSIGNED_BYTE;if(r===Jf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Qf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===z1)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===U1)return s.BYTE;if(r===F1)return s.SHORT;if(r===Vo)return s.UNSIGNED_SHORT;if(r===Kf)return s.INT;if(r===Is)return s.UNSIGNED_INT;if(r===sr)return s.FLOAT;if(r===Ar)return s.HALF_FLOAT;if(r===O1)return s.ALPHA;if(r===k1)return s.RGB;if(r===Ii)return s.RGBA;if(r===B1)return s.LUMINANCE;if(r===V1)return s.LUMINANCE_ALPHA;if(r===Ra)return s.DEPTH_COMPONENT;if(r===Ua)return s.DEPTH_STENCIL;if(r===eh)return s.RED;if(r===th)return s.RED_INTEGER;if(r===H1)return s.RG;if(r===nh)return s.RG_INTEGER;if(r===ih)return s.RGBA_INTEGER;if(r===Tc||r===Ac||r===Cc||r===bc)if(c===qt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Tc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Cc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Tc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ac)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Cc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xf||r===_f||r===yf||r===Mf)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===xf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_f)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Mf)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Sf||r===Ef||r===wf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Sf||r===Ef)return c===qt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===wf)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Tf||r===Af||r===Cf||r===bf||r===Rf||r===Pf||r===Lf||r===Df||r===If||r===Nf||r===Uf||r===Ff||r===zf||r===Of)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Tf)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Af)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Cf)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===bf)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Rf)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Pf)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lf)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Df)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===If)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Nf)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Uf)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ff)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zf)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Of)return c===qt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rc||r===kf||r===Bf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Rc)return c===qt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===kf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===G1||r===Vf||r===Hf||r===Gf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Rc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Vf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hf)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Na?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class J3 extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ni extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Q3={type:"move"};class $d{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,c=null;const d=this._targetRay,f=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){c=!0;for(const w of e.hand.values()){const x=t.getJointPose(w,r),_=this._getHandJoint(m,w);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}const p=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],y=p.position.distanceTo(v.position),g=.02,E=.005;m.inputState.pinching&&y>g+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=g-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else f!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(f.matrix.fromArray(l.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,l.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(l.linearVelocity)):f.hasLinearVelocity=!1,l.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(l.angularVelocity)):f.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Q3)))}return d!==null&&(d.visible=a!==null),f!==null&&(f.visible=l!==null),m!==null&&(m.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Ni;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const e4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t4=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class n4{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new zn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new an({vertexShader:e4,fragmentShader:t4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new $t(new ci(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class i4 extends ka{constructor(e,t){super();const r=this;let a=null,l=1,c=null,d="local-floor",f=1,m=null,p=null,v=null,y=null,g=null,E=null;const w=new n4,x=t.getContextAttributes();let _=null,L=null;const A=[],T=[],W=new We;let I=null;const k=new li;k.viewport=new yn;const N=new li;N.viewport=new yn;const b=[k,N],R=new J3;let F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=A[X];return ie===void 0&&(ie=new $d,A[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=A[X];return ie===void 0&&(ie=new $d,A[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=A[X];return ie===void 0&&(ie=new $d,A[X]=ie),ie.getHandSpace()};function H(X){const ie=T.indexOf(X.inputSource);if(ie===-1)return;const ge=A[ie];ge!==void 0&&(ge.update(X.inputSource,X.frame,m||c),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function J(){a.removeEventListener("select",H),a.removeEventListener("selectstart",H),a.removeEventListener("selectend",H),a.removeEventListener("squeeze",H),a.removeEventListener("squeezestart",H),a.removeEventListener("squeezeend",H),a.removeEventListener("end",J),a.removeEventListener("inputsourceschange",ae);for(let X=0;X<A.length;X++){const ie=T[X];ie!==null&&(T[X]=null,A[X].disconnect(ie))}F=null,V=null,w.reset(),e.setRenderTarget(_),g=null,y=null,v=null,a=null,L=null,we.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(W.width,W.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){l=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){d=X,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||c},this.setReferenceSpace=function(X){m=X},this.getBaseLayer=function(){return y!==null?y:g},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(X){if(a=X,a!==null){if(_=e.getRenderTarget(),a.addEventListener("select",H),a.addEventListener("selectstart",H),a.addEventListener("selectend",H),a.addEventListener("squeeze",H),a.addEventListener("squeezestart",H),a.addEventListener("squeezeend",H),a.addEventListener("end",J),a.addEventListener("inputsourceschange",ae),x.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(W),a.renderState.layers===void 0){const ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};g=new XRWebGLLayer(a,t,ie),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),L=new Ui(g.framebufferWidth,g.framebufferHeight,{format:Ii,type:Pr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ie=null,ge=null,re=null;x.depth&&(re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?Ua:Ra,ge=x.stencil?Na:Is);const $={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:l};v=new XRWebGLBinding(a,t),y=v.createProjectionLayer($),a.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),L=new Ui(y.textureWidth,y.textureHeight,{format:Ii,type:Pr,depthTexture:new rg(y.textureWidth,y.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(f),m=null,c=await a.requestReferenceSpace(d),we.setContext(a),we.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function ae(X){for(let ie=0;ie<X.removed.length;ie++){const ge=X.removed[ie],re=T.indexOf(ge);re>=0&&(T[re]=null,A[re].disconnect(ge))}for(let ie=0;ie<X.added.length;ie++){const ge=X.added[ie];let re=T.indexOf(ge);if(re===-1){for(let fe=0;fe<A.length;fe++)if(fe>=T.length){T.push(ge),re=fe;break}else if(T[fe]===null){T[fe]=ge,re=fe;break}if(re===-1)break}const $=A[re];$&&$.connect(ge)}}const ne=new Z,ce=new Z;function B(X,ie,ge){ne.setFromMatrixPosition(ie.matrixWorld),ce.setFromMatrixPosition(ge.matrixWorld);const re=ne.distanceTo(ce),$=ie.projectionMatrix.elements,fe=ge.projectionMatrix.elements,ue=$[14]/($[10]-1),Le=$[14]/($[10]+1),Pe=($[9]+1)/$[5],Oe=($[9]-1)/$[5],Y=($[8]-1)/$[0],it=(fe[8]+1)/fe[0],Ze=ue*Y,Ie=ue*it,ye=re/(-Y+it),De=ye*-Y;if(ie.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(De),X.translateZ(ye),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),$[10]===-1)X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Ce=ue+ye,U=Le+ye,C=Ze-De,ee=Ie+(re-De),he=Pe*Le/U*Ce,le=Oe*Le/U*Ce;X.projectionMatrix.makePerspective(C,ee,he,le,Ce,U),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function de(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(a===null)return;let ie=X.near,ge=X.far;w.texture!==null&&(w.depthNear>0&&(ie=w.depthNear),w.depthFar>0&&(ge=w.depthFar)),R.near=N.near=k.near=ie,R.far=N.far=k.far=ge,(F!==R.near||V!==R.far)&&(a.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,V=R.far),k.layers.mask=X.layers.mask|2,N.layers.mask=X.layers.mask|4,R.layers.mask=k.layers.mask|N.layers.mask;const re=X.parent,$=R.cameras;de(R,re);for(let fe=0;fe<$.length;fe++)de($[fe],re);$.length===2?B(R,k,N):R.projectionMatrix.copy(k.projectionMatrix),q(X,R,re)};function q(X,ie,ge){ge===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Ho*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(y===null&&g===null))return f},this.setFoveation=function(X){f=X,y!==null&&(y.fixedFoveation=X),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=X)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(R)};let z=null;function j(X,ie){if(p=ie.getViewerPose(m||c),E=ie,p!==null){const ge=p.views;g!==null&&(e.setRenderTargetFramebuffer(L,g.framebuffer),e.setRenderTarget(L));let re=!1;ge.length!==R.cameras.length&&(R.cameras.length=0,re=!0);for(let fe=0;fe<ge.length;fe++){const ue=ge[fe];let Le=null;if(g!==null)Le=g.getViewport(ue);else{const Oe=v.getViewSubImage(y,ue);Le=Oe.viewport,fe===0&&(e.setRenderTargetTextures(L,Oe.colorTexture,y.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(L))}let Pe=b[fe];Pe===void 0&&(Pe=new li,Pe.layers.enable(fe),Pe.viewport=new yn,b[fe]=Pe),Pe.matrix.fromArray(ue.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ue.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Le.x,Le.y,Le.width,Le.height),fe===0&&(R.matrix.copy(Pe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),re===!0&&R.cameras.push(Pe)}const $=a.enabledFeatures;if($&&$.includes("depth-sensing")){const fe=v.getDepthInformation(ge[0]);fe&&fe.isValid&&fe.texture&&w.init(e,fe,a.renderState)}}for(let ge=0;ge<A.length;ge++){const re=T[ge],$=A[ge];re!==null&&$!==void 0&&$.update(re,ie,m||c)}z&&z(X,ie),ie.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ie}),E=null}const we=new ig;we.setAnimationLoop(j),this.setAnimationLoop=function(X){z=X},this.dispose=function(){}}}const bs=new Lr,r4=new tn;function s4(s,e){function t(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function r(x,_){_.color.getRGB(x.fogColor.value,Q1(s)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function a(x,_,L,A,T){_.isMeshBasicMaterial||_.isMeshLambertMaterial?l(x,_):_.isMeshToonMaterial?(l(x,_),v(x,_)):_.isMeshPhongMaterial?(l(x,_),p(x,_)):_.isMeshStandardMaterial?(l(x,_),y(x,_),_.isMeshPhysicalMaterial&&g(x,_,T)):_.isMeshMatcapMaterial?(l(x,_),E(x,_)):_.isMeshDepthMaterial?l(x,_):_.isMeshDistanceMaterial?(l(x,_),w(x,_)):_.isMeshNormalMaterial?l(x,_):_.isLineBasicMaterial?(c(x,_),_.isLineDashedMaterial&&d(x,_)):_.isPointsMaterial?f(x,_,L,A):_.isSpriteMaterial?m(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function l(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,t(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===Jn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,t(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===Jn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,t(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,t(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);const L=e.get(_),A=L.envMap,T=L.envMapRotation;A&&(x.envMap.value=A,bs.copy(T),bs.x*=-1,bs.y*=-1,bs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),x.envMapRotation.value.setFromMatrix4(r4.makeRotationFromEuler(bs)),x.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,x.aoMapTransform))}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform))}function d(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function f(x,_,L,A){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*L,x.scale.value=A*.5,_.map&&(x.map.value=_.map,t(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function m(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function p(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function v(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function y(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function g(x,_,L){x.ior.value=_.ior,_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Jn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=_.iridescenceThicknessRange[1],_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,_){_.matcap&&(x.matcap.value=_.matcap)}function w(x,_){const L=e.get(_).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function a4(s,e,t,r){let a={},l={},c=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function f(L,A){const T=A.program;r.uniformBlockBinding(L,T)}function m(L,A){let T=a[L.id];T===void 0&&(E(L),T=p(L),a[L.id]=T,L.addEventListener("dispose",x));const W=A.program;r.updateUBOMapping(L,W);const I=e.render.frame;l[L.id]!==I&&(y(L),l[L.id]=I)}function p(L){const A=v();L.__bindingPointIndex=A;const T=s.createBuffer(),W=L.__size,I=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,W,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,A,T),T}function v(){for(let L=0;L<d;L++)if(c.indexOf(L)===-1)return c.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(L){const A=a[L.id],T=L.uniforms,W=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let I=0,k=T.length;I<k;I++){const N=Array.isArray(T[I])?T[I]:[T[I]];for(let b=0,R=N.length;b<R;b++){const F=N[b];if(g(F,I,b,W)===!0){const V=F.__offset,H=Array.isArray(F.value)?F.value:[F.value];let J=0;for(let ae=0;ae<H.length;ae++){const ne=H[ae],ce=w(ne);typeof ne=="number"||typeof ne=="boolean"?(F.__data[0]=ne,s.bufferSubData(s.UNIFORM_BUFFER,V+J,F.__data)):ne.isMatrix3?(F.__data[0]=ne.elements[0],F.__data[1]=ne.elements[1],F.__data[2]=ne.elements[2],F.__data[3]=0,F.__data[4]=ne.elements[3],F.__data[5]=ne.elements[4],F.__data[6]=ne.elements[5],F.__data[7]=0,F.__data[8]=ne.elements[6],F.__data[9]=ne.elements[7],F.__data[10]=ne.elements[8],F.__data[11]=0):(ne.toArray(F.__data,J),J+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,V,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(L,A,T,W){const I=L.value,k=A+"_"+T;if(W[k]===void 0)return typeof I=="number"||typeof I=="boolean"?W[k]=I:W[k]=I.clone(),!0;{const N=W[k];if(typeof I=="number"||typeof I=="boolean"){if(N!==I)return W[k]=I,!0}else if(N.equals(I)===!1)return N.copy(I),!0}return!1}function E(L){const A=L.uniforms;let T=0;const W=16;for(let k=0,N=A.length;k<N;k++){const b=Array.isArray(A[k])?A[k]:[A[k]];for(let R=0,F=b.length;R<F;R++){const V=b[R],H=Array.isArray(V.value)?V.value:[V.value];for(let J=0,ae=H.length;J<ae;J++){const ne=H[J],ce=w(ne),B=T%W,de=B%ce.boundary,q=B+de;T+=de,q!==0&&W-q<ce.storage&&(T+=W-q),V.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=T,T+=ce.storage}}}const I=T%W;return I>0&&(T+=W-I),L.__size=T,L.__cache={},this}function w(L){const A={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(A.boundary=4,A.storage=4):L.isVector2?(A.boundary=8,A.storage=8):L.isVector3||L.isColor?(A.boundary=16,A.storage=12):L.isVector4?(A.boundary=16,A.storage=16):L.isMatrix3?(A.boundary=48,A.storage=48):L.isMatrix4?(A.boundary=64,A.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),A}function x(L){const A=L.target;A.removeEventListener("dispose",x);const T=c.indexOf(A.__bindingPointIndex);c.splice(T,1),s.deleteBuffer(a[A.id]),delete a[A.id],delete l[A.id]}function _(){for(const L in a)s.deleteBuffer(a[L]);c=[],a={},l={}}return{bind:f,update:m,dispose:_}}class oh{constructor(e={}){const{canvas:t=$x(),context:r=null,depth:a=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:m=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=c;const E=new Uint32Array(4),w=new Int32Array(4);let x=null,_=null;const L=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_n,this.toneMapping=ns,this.toneMappingExposure=1;const T=this;let W=!1,I=0,k=0,N=null,b=-1,R=null;const F=new yn,V=new yn;let H=null;const J=new Qe(0);let ae=0,ne=t.width,ce=t.height,B=1,de=null,q=null;const z=new yn(0,0,ne,ce),j=new yn(0,0,ne,ce);let we=!1;const X=new ng;let ie=!1,ge=!1;const re=new tn,$=new tn,fe=new Z,ue=new yn,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function Oe(){return N===null?B:1}let Y=r;function it(D,se){return t.getContext(D,se)}try{const D={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:f,preserveDrawingBuffer:m,powerPreference:p,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$f}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",qe,!1),Y===null){const se="webgl2";if(Y=it(se,D),Y===null)throw it(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ze,Ie,ye,De,Ce,U,C,ee,he,le,pe,Ue,Te,Ee,Ye,be,je,tt,Je,Ge,ot,rt,yt,Q;function Be(){Ze=new f8(Y),Ze.init(),rt=new K3(Y,Ze),Ie=new a8(Y,Ze,e,rt),ye=new Y3(Y,Ze),Ie.reverseDepthBuffer&&y&&ye.buffers.depth.setReversed(!0),De=new m8(Y),Ce=new I3,U=new $3(Y,Ze,ye,Ce,Ie,rt,De),C=new l8(T),ee=new d8(T),he=new S_(Y),yt=new r8(Y,he),le=new h8(Y,he,De,yt),pe=new v8(Y,le,he,De),Je=new g8(Y,Ie,U),be=new o8(Ce),Ue=new D3(T,C,ee,Ze,Ie,yt,be),Te=new s4(T,Ce),Ee=new U3,Ye=new V3(Ze),tt=new i8(T,C,ee,ye,pe,g,f),je=new j3(T,pe,Ie),Q=new a4(Y,De,Ie,ye),Ge=new s8(Y,Ze,De),ot=new p8(Y,Ze,De),De.programs=Ue.programs,T.capabilities=Ie,T.extensions=Ze,T.properties=Ce,T.renderLists=Ee,T.shadowMap=je,T.state=ye,T.info=De}Be();const ve=new i4(T,Y);this.xr=ve,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const D=Ze.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Ze.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(D){D!==void 0&&(B=D,this.setSize(ne,ce,!1))},this.getSize=function(D){return D.set(ne,ce)},this.setSize=function(D,se,_e=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=D,ce=se,t.width=Math.floor(D*B),t.height=Math.floor(se*B),_e===!0&&(t.style.width=D+"px",t.style.height=se+"px"),this.setViewport(0,0,D,se)},this.getDrawingBufferSize=function(D){return D.set(ne*B,ce*B).floor()},this.setDrawingBufferSize=function(D,se,_e){ne=D,ce=se,B=_e,t.width=Math.floor(D*_e),t.height=Math.floor(se*_e),this.setViewport(0,0,D,se)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(z)},this.setViewport=function(D,se,_e,Me){D.isVector4?z.set(D.x,D.y,D.z,D.w):z.set(D,se,_e,Me),ye.viewport(F.copy(z).multiplyScalar(B).round())},this.getScissor=function(D){return D.copy(j)},this.setScissor=function(D,se,_e,Me){D.isVector4?j.set(D.x,D.y,D.z,D.w):j.set(D,se,_e,Me),ye.scissor(V.copy(j).multiplyScalar(B).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(D){ye.setScissorTest(we=D)},this.setOpaqueSort=function(D){de=D},this.setTransparentSort=function(D){q=D},this.getClearColor=function(D){return D.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(D=!0,se=!0,_e=!0){let Me=0;if(D){let oe=!1;if(N!==null){const Ve=N.texture.format;oe=Ve===ih||Ve===nh||Ve===th}if(oe){const Ve=N.texture.type,ke=Ve===Pr||Ve===Is||Ve===Vo||Ve===Na||Ve===Jf||Ve===Qf,ut=tt.getClearColor(),lt=tt.getClearAlpha(),Mt=ut.r,Et=ut.g,dt=ut.b;ke?(E[0]=Mt,E[1]=Et,E[2]=dt,E[3]=lt,Y.clearBufferuiv(Y.COLOR,0,E)):(w[0]=Mt,w[1]=Et,w[2]=dt,w[3]=lt,Y.clearBufferiv(Y.COLOR,0,w))}else Me|=Y.COLOR_BUFFER_BIT}se&&(Me|=Y.DEPTH_BUFFER_BIT),_e&&(Me|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(Me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),Ee.dispose(),Ye.dispose(),Ce.dispose(),C.dispose(),ee.dispose(),pe.dispose(),yt.dispose(),Q.dispose(),Ue.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",ui),ve.removeEventListener("sessionend",hn),Zn.stop()};function Ae(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;const D=De.autoReset,se=je.enabled,_e=je.autoUpdate,Me=je.needsUpdate,oe=je.type;Be(),De.autoReset=D,je.enabled=se,je.autoUpdate=_e,je.needsUpdate=Me,je.type=oe}function qe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function nt(D){const se=D.target;se.removeEventListener("dispose",nt),zt(se)}function zt(D){Zt(D),Ce.remove(D)}function Zt(D){const se=Ce.get(D).programs;se!==void 0&&(se.forEach(function(_e){Ue.releaseProgram(_e)}),D.isShaderMaterial&&Ue.releaseShaderCache(D))}this.renderBufferDirect=function(D,se,_e,Me,oe,Ve){se===null&&(se=Le);const ke=oe.isMesh&&oe.matrixWorld.determinant()<0,ut=Yi(D,se,_e,Me,oe);ye.setMaterial(Me,ke);let lt=_e.index,Mt=1;if(Me.wireframe===!0){if(lt=le.getWireframeAttribute(_e),lt===void 0)return;Mt=2}const Et=_e.drawRange,dt=_e.attributes.position;let It=Et.start*Mt,Nt=(Et.start+Et.count)*Mt;Ve!==null&&(It=Math.max(It,Ve.start*Mt),Nt=Math.min(Nt,(Ve.start+Ve.count)*Mt)),lt!==null?(It=Math.max(It,0),Nt=Math.min(Nt,lt.count)):dt!=null&&(It=Math.max(It,0),Nt=Math.min(Nt,dt.count));const Ct=Nt-It;if(Ct<0||Ct===1/0)return;yt.setup(oe,Me,ut,_e,lt);let jt,St=Ge;if(lt!==null&&(jt=he.get(lt),St=ot,St.setIndex(jt)),oe.isMesh)Me.wireframe===!0?(ye.setLineWidth(Me.wireframeLinewidth*Oe()),St.setMode(Y.LINES)):St.setMode(Y.TRIANGLES);else if(oe.isLine){let ht=Me.linewidth;ht===void 0&&(ht=1),ye.setLineWidth(ht*Oe()),oe.isLineSegments?St.setMode(Y.LINES):oe.isLineLoop?St.setMode(Y.LINE_LOOP):St.setMode(Y.LINE_STRIP)}else oe.isPoints?St.setMode(Y.POINTS):oe.isSprite&&St.setMode(Y.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)St.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))St.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const ht=oe._multiDrawStarts,Qt=oe._multiDrawCounts,Ot=oe._multiDrawCount,Re=lt?he.get(lt).bytesPerElement:1,gt=Ce.get(Me).currentProgram.getUniforms();for(let vt=0;vt<Ot;vt++)gt.setValue(Y,"_gl_DrawID",vt),St.render(ht[vt]/Re,Qt[vt])}else if(oe.isInstancedMesh)St.renderInstances(It,Ct,oe.count);else if(_e.isInstancedBufferGeometry){const ht=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Qt=Math.min(_e.instanceCount,ht);St.renderInstances(It,Ct,Qt)}else St.render(It,Ct)};function st(D,se,_e){D.transparent===!0&&D.side===Wn&&D.forceSinglePass===!1?(D.side=Jn,D.needsUpdate=!0,di(D,se,_e),D.side=Rr,D.needsUpdate=!0,di(D,se,_e),D.side=Wn):di(D,se,_e)}this.compile=function(D,se,_e=null){_e===null&&(_e=D),_=Ye.get(_e),_.init(se),A.push(_),_e.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(_.pushLight(oe),oe.castShadow&&_.pushShadow(oe))}),D!==_e&&D.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(_.pushLight(oe),oe.castShadow&&_.pushShadow(oe))}),_.setupLights();const Me=new Set;return D.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Ve=oe.material;if(Ve)if(Array.isArray(Ve))for(let ke=0;ke<Ve.length;ke++){const ut=Ve[ke];st(ut,_e,oe),Me.add(ut)}else st(Ve,_e,oe),Me.add(Ve)}),A.pop(),_=null,Me},this.compileAsync=function(D,se,_e=null){const Me=this.compile(D,se,_e);return new Promise(oe=>{function Ve(){if(Me.forEach(function(ke){Ce.get(ke).currentProgram.isReady()&&Me.delete(ke)}),Me.size===0){oe(D);return}setTimeout(Ve,10)}Ze.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let Bt=null;function At(D){Bt&&Bt(D)}function ui(){Zn.stop()}function hn(){Zn.start()}const Zn=new ig;Zn.setAnimationLoop(At),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(D){Bt=D,ve.setAnimationLoop(D),D===null?Zn.stop():Zn.start()},ve.addEventListener("sessionstart",ui),ve.addEventListener("sessionend",hn),this.render=function(D,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(se),se=ve.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,se,N),_=Ye.get(D,A.length),_.init(se),A.push(_),$.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),X.setFromProjectionMatrix($),ge=this.localClippingEnabled,ie=be.init(this.clippingPlanes,ge),x=Ee.get(D,L.length),x.init(),L.push(x),ve.enabled===!0&&ve.isPresenting===!0){const Ve=T.xr.getDepthSensingMesh();Ve!==null&&jn(Ve,se,-1/0,T.sortObjects)}jn(D,se,0,T.sortObjects),x.finish(),T.sortObjects===!0&&x.sort(de,q),Pe=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Pe&&tt.addToRenderList(x,D),this.info.render.frame++,ie===!0&&be.beginShadows();const _e=_.state.shadowsArray;je.render(_e,D,se),ie===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const Me=x.opaque,oe=x.transmissive;if(_.setupLights(),se.isArrayCamera){const Ve=se.cameras;if(oe.length>0)for(let ke=0,ut=Ve.length;ke<ut;ke++){const lt=Ve[ke];_i(Me,oe,D,lt)}Pe&&tt.render(D);for(let ke=0,ut=Ve.length;ke<ut;ke++){const lt=Ve[ke];Qn(x,D,lt,lt.viewport)}}else oe.length>0&&_i(Me,oe,D,se),Pe&&tt.render(D),Qn(x,D,se);N!==null&&(U.updateMultisampleRenderTarget(N),U.updateRenderTargetMipmap(N)),D.isScene===!0&&D.onAfterRender(T,D,se),yt.resetDefaultState(),b=-1,R=null,A.pop(),A.length>0?(_=A[A.length-1],ie===!0&&be.setGlobalState(T.clippingPlanes,_.state.camera)):_=null,L.pop(),L.length>0?x=L[L.length-1]:x=null};function jn(D,se,_e,Me){if(D.visible===!1)return;if(D.layers.test(se.layers)){if(D.isGroup)_e=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(se);else if(D.isLight)_.pushLight(D),D.castShadow&&_.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||X.intersectsSprite(D)){Me&&ue.setFromMatrixPosition(D.matrixWorld).applyMatrix4($);const ke=pe.update(D),ut=D.material;ut.visible&&x.push(D,ke,ut,_e,ue.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||X.intersectsObject(D))){const ke=pe.update(D),ut=D.material;if(Me&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ue.copy(D.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),ue.copy(ke.boundingSphere.center)),ue.applyMatrix4(D.matrixWorld).applyMatrix4($)),Array.isArray(ut)){const lt=ke.groups;for(let Mt=0,Et=lt.length;Mt<Et;Mt++){const dt=lt[Mt],It=ut[dt.materialIndex];It&&It.visible&&x.push(D,ke,It,_e,ue.z,dt)}}else ut.visible&&x.push(D,ke,ut,_e,ue.z,null)}}const Ve=D.children;for(let ke=0,ut=Ve.length;ke<ut;ke++)jn(Ve[ke],se,_e,Me)}function Qn(D,se,_e,Me){const oe=D.opaque,Ve=D.transmissive,ke=D.transparent;_.setupLightsView(_e),ie===!0&&be.setGlobalState(T.clippingPlanes,_e),Me&&ye.viewport(F.copy(Me)),oe.length>0&&vn(oe,se,_e),Ve.length>0&&vn(Ve,se,_e),ke.length>0&&vn(ke,se,_e),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function _i(D,se,_e,Me){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;_.state.transmissionRenderTarget[Me.id]===void 0&&(_.state.transmissionRenderTarget[Me.id]=new Ui(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?Ar:Pr,minFilter:ts,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Gt.workingColorSpace}));const Ve=_.state.transmissionRenderTarget[Me.id],ke=Me.viewport||F;Ve.setSize(ke.z,ke.w);const ut=T.getRenderTarget();T.setRenderTarget(Ve),T.getClearColor(J),ae=T.getClearAlpha(),ae<1&&T.setClearColor(16777215,.5),T.clear(),Pe&&tt.render(_e);const lt=T.toneMapping;T.toneMapping=ns;const Mt=Me.viewport;if(Me.viewport!==void 0&&(Me.viewport=void 0),_.setupLightsView(Me),ie===!0&&be.setGlobalState(T.clippingPlanes,Me),vn(D,_e,Me),U.updateMultisampleRenderTarget(Ve),U.updateRenderTargetMipmap(Ve),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let dt=0,It=se.length;dt<It;dt++){const Nt=se[dt],Ct=Nt.object,jt=Nt.geometry,St=Nt.material,ht=Nt.group;if(St.side===Wn&&Ct.layers.test(Me.layers)){const Qt=St.side;St.side=Jn,St.needsUpdate=!0,Xi(Ct,_e,Me,jt,St,ht),St.side=Qt,St.needsUpdate=!0,Et=!0}}Et===!0&&(U.updateMultisampleRenderTarget(Ve),U.updateRenderTargetMipmap(Ve))}T.setRenderTarget(ut),T.setClearColor(J,ae),Mt!==void 0&&(Me.viewport=Mt),T.toneMapping=lt}function vn(D,se,_e){const Me=se.isScene===!0?se.overrideMaterial:null;for(let oe=0,Ve=D.length;oe<Ve;oe++){const ke=D[oe],ut=ke.object,lt=ke.geometry,Mt=Me===null?ke.material:Me,Et=ke.group;ut.layers.test(_e.layers)&&Xi(ut,se,_e,lt,Mt,Et)}}function Xi(D,se,_e,Me,oe,Ve){D.onBeforeRender(T,se,_e,Me,oe,Ve),D.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),oe.onBeforeRender(T,se,_e,Me,D,Ve),oe.transparent===!0&&oe.side===Wn&&oe.forceSinglePass===!1?(oe.side=Jn,oe.needsUpdate=!0,T.renderBufferDirect(_e,se,Me,oe,D,Ve),oe.side=Rr,oe.needsUpdate=!0,T.renderBufferDirect(_e,se,Me,oe,D,Ve),oe.side=Wn):T.renderBufferDirect(_e,se,Me,oe,D,Ve),D.onAfterRender(T,se,_e,Me,oe,Ve)}function di(D,se,_e){se.isScene!==!0&&(se=Le);const Me=Ce.get(D),oe=_.state.lights,Ve=_.state.shadowsArray,ke=oe.state.version,ut=Ue.getParameters(D,oe.state,Ve,se,_e),lt=Ue.getProgramCacheKey(ut);let Mt=Me.programs;Me.environment=D.isMeshStandardMaterial?se.environment:null,Me.fog=se.fog,Me.envMap=(D.isMeshStandardMaterial?ee:C).get(D.envMap||Me.environment),Me.envMapRotation=Me.environment!==null&&D.envMap===null?se.environmentRotation:D.envMapRotation,Mt===void 0&&(D.addEventListener("dispose",nt),Mt=new Map,Me.programs=Mt);let Et=Mt.get(lt);if(Et!==void 0){if(Me.currentProgram===Et&&Me.lightsStateVersion===ke)return Kt(D,ut),Et}else ut.uniforms=Ue.getUniforms(D),D.onBeforeCompile(ut,T),Et=Ue.acquireProgram(ut,lt),Mt.set(lt,Et),Me.uniforms=ut.uniforms;const dt=Me.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(dt.clippingPlanes=be.uniform),Kt(D,ut),Me.needsLights=cn(D),Me.lightsStateVersion=ke,Me.needsLights&&(dt.ambientLightColor.value=oe.state.ambient,dt.lightProbe.value=oe.state.probe,dt.directionalLights.value=oe.state.directional,dt.directionalLightShadows.value=oe.state.directionalShadow,dt.spotLights.value=oe.state.spot,dt.spotLightShadows.value=oe.state.spotShadow,dt.rectAreaLights.value=oe.state.rectArea,dt.ltc_1.value=oe.state.rectAreaLTC1,dt.ltc_2.value=oe.state.rectAreaLTC2,dt.pointLights.value=oe.state.point,dt.pointLightShadows.value=oe.state.pointShadow,dt.hemisphereLights.value=oe.state.hemi,dt.directionalShadowMap.value=oe.state.directionalShadowMap,dt.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,dt.spotShadowMap.value=oe.state.spotShadowMap,dt.spotLightMatrix.value=oe.state.spotLightMatrix,dt.spotLightMap.value=oe.state.spotLightMap,dt.pointShadowMap.value=oe.state.pointShadowMap,dt.pointShadowMatrix.value=oe.state.pointShadowMatrix),Me.currentProgram=Et,Me.uniformsList=null,Et}function yi(D){if(D.uniformsList===null){const se=D.currentProgram.getUniforms();D.uniformsList=Pc.seqWithValue(se.seq,D.uniforms)}return D.uniformsList}function Kt(D,se){const _e=Ce.get(D);_e.outputColorSpace=se.outputColorSpace,_e.batching=se.batching,_e.batchingColor=se.batchingColor,_e.instancing=se.instancing,_e.instancingColor=se.instancingColor,_e.instancingMorph=se.instancingMorph,_e.skinning=se.skinning,_e.morphTargets=se.morphTargets,_e.morphNormals=se.morphNormals,_e.morphColors=se.morphColors,_e.morphTargetsCount=se.morphTargetsCount,_e.numClippingPlanes=se.numClippingPlanes,_e.numIntersection=se.numClipIntersection,_e.vertexAlphas=se.vertexAlphas,_e.vertexTangents=se.vertexTangents,_e.toneMapping=se.toneMapping}function Yi(D,se,_e,Me,oe){se.isScene!==!0&&(se=Le),U.resetTextureUnits();const Ve=se.fog,ke=Me.isMeshStandardMaterial?se.environment:null,ut=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Oa,lt=(Me.isMeshStandardMaterial?ee:C).get(Me.envMap||ke),Mt=Me.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,Et=!!_e.attributes.tangent&&(!!Me.normalMap||Me.anisotropy>0),dt=!!_e.morphAttributes.position,It=!!_e.morphAttributes.normal,Nt=!!_e.morphAttributes.color;let Ct=ns;Me.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Ct=T.toneMapping);const jt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,St=jt!==void 0?jt.length:0,ht=Ce.get(Me),Qt=_.state.lights;if(ie===!0&&(ge===!0||D!==R)){const Jt=D===R&&Me.id===b;be.setState(Me,D,Jt)}let Ot=!1;Me.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Qt.state.version||ht.outputColorSpace!==ut||oe.isBatchedMesh&&ht.batching===!1||!oe.isBatchedMesh&&ht.batching===!0||oe.isBatchedMesh&&ht.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&ht.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&ht.instancing===!1||!oe.isInstancedMesh&&ht.instancing===!0||oe.isSkinnedMesh&&ht.skinning===!1||!oe.isSkinnedMesh&&ht.skinning===!0||oe.isInstancedMesh&&ht.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&ht.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&ht.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&ht.instancingMorph===!1&&oe.morphTexture!==null||ht.envMap!==lt||Me.fog===!0&&ht.fog!==Ve||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==be.numPlanes||ht.numIntersection!==be.numIntersection)||ht.vertexAlphas!==Mt||ht.vertexTangents!==Et||ht.morphTargets!==dt||ht.morphNormals!==It||ht.morphColors!==Nt||ht.toneMapping!==Ct||ht.morphTargetsCount!==St)&&(Ot=!0):(Ot=!0,ht.__version=Me.version);let Re=ht.currentProgram;Ot===!0&&(Re=di(Me,se,oe));let gt=!1,vt=!1,Lt=!1;const pt=Re.getUniforms(),bt=ht.uniforms;if(ye.useProgram(Re.program)&&(gt=!0,vt=!0,Lt=!0),Me.id!==b&&(b=Me.id,vt=!0),gt||R!==D){ye.buffers.depth.getReversed()?(re.copy(D.projectionMatrix),Jx(re),Qx(re),pt.setValue(Y,"projectionMatrix",re)):pt.setValue(Y,"projectionMatrix",D.projectionMatrix),pt.setValue(Y,"viewMatrix",D.matrixWorldInverse);const Tt=pt.map.cameraPosition;Tt!==void 0&&Tt.setValue(Y,fe.setFromMatrixPosition(D.matrixWorld)),Ie.logarithmicDepthBuffer&&pt.setValue(Y,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Me.isMeshPhongMaterial||Me.isMeshToonMaterial||Me.isMeshLambertMaterial||Me.isMeshBasicMaterial||Me.isMeshStandardMaterial||Me.isShaderMaterial)&&pt.setValue(Y,"isOrthographic",D.isOrthographicCamera===!0),R!==D&&(R=D,vt=!0,Lt=!0)}if(oe.isSkinnedMesh){pt.setOptional(Y,oe,"bindMatrix"),pt.setOptional(Y,oe,"bindMatrixInverse");const Jt=oe.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),pt.setValue(Y,"boneTexture",Jt.boneTexture,U))}oe.isBatchedMesh&&(pt.setOptional(Y,oe,"batchingTexture"),pt.setValue(Y,"batchingTexture",oe._matricesTexture,U),pt.setOptional(Y,oe,"batchingIdTexture"),pt.setValue(Y,"batchingIdTexture",oe._indirectTexture,U),pt.setOptional(Y,oe,"batchingColorTexture"),oe._colorsTexture!==null&&pt.setValue(Y,"batchingColorTexture",oe._colorsTexture,U));const kt=_e.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&Je.update(oe,_e,Re),(vt||ht.receiveShadow!==oe.receiveShadow)&&(ht.receiveShadow=oe.receiveShadow,pt.setValue(Y,"receiveShadow",oe.receiveShadow)),Me.isMeshGouraudMaterial&&Me.envMap!==null&&(bt.envMap.value=lt,bt.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),Me.isMeshStandardMaterial&&Me.envMap===null&&se.environment!==null&&(bt.envMapIntensity.value=se.environmentIntensity),vt&&(pt.setValue(Y,"toneMappingExposure",T.toneMappingExposure),ht.needsLights&&Mi(bt,Lt),Ve&&Me.fog===!0&&Te.refreshFogUniforms(bt,Ve),Te.refreshMaterialUniforms(bt,Me,B,ce,_.state.transmissionRenderTarget[D.id]),Pc.upload(Y,yi(ht),bt,U)),Me.isShaderMaterial&&Me.uniformsNeedUpdate===!0&&(Pc.upload(Y,yi(ht),bt,U),Me.uniformsNeedUpdate=!1),Me.isSpriteMaterial&&pt.setValue(Y,"center",oe.center),pt.setValue(Y,"modelViewMatrix",oe.modelViewMatrix),pt.setValue(Y,"normalMatrix",oe.normalMatrix),pt.setValue(Y,"modelMatrix",oe.matrixWorld),Me.isShaderMaterial||Me.isRawShaderMaterial){const Jt=Me.uniformsGroups;for(let Tt=0,Yt=Jt.length;Tt<Yt;Tt++){const ei=Jt[Tt];Q.update(ei,Re),Q.bind(ei,Re)}}return Re}function Mi(D,se){D.ambientLightColor.needsUpdate=se,D.lightProbe.needsUpdate=se,D.directionalLights.needsUpdate=se,D.directionalLightShadows.needsUpdate=se,D.pointLights.needsUpdate=se,D.pointLightShadows.needsUpdate=se,D.spotLights.needsUpdate=se,D.spotLightShadows.needsUpdate=se,D.rectAreaLights.needsUpdate=se,D.hemisphereLights.needsUpdate=se}function cn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(D,se,_e){Ce.get(D.texture).__webglTexture=se,Ce.get(D.depthTexture).__webglTexture=_e;const Me=Ce.get(D);Me.__hasExternalTextures=!0,Me.__autoAllocateDepthBuffer=_e===void 0,Me.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Me.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,se){const _e=Ce.get(D);_e.__webglFramebuffer=se,_e.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(D,se=0,_e=0){N=D,I=se,k=_e;let Me=!0,oe=null,Ve=!1,ke=!1;if(D){const lt=Ce.get(D);if(lt.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(Y.FRAMEBUFFER,null),Me=!1;else if(lt.__webglFramebuffer===void 0)U.setupRenderTarget(D);else if(lt.__hasExternalTextures)U.rebindTextures(D,Ce.get(D.texture).__webglTexture,Ce.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const dt=D.depthTexture;if(lt.__boundDepthTexture!==dt){if(dt!==null&&Ce.has(dt)&&(D.width!==dt.image.width||D.height!==dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(D)}}const Mt=D.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ke=!0);const Et=Ce.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Et[se])?oe=Et[se][_e]:oe=Et[se],Ve=!0):D.samples>0&&U.useMultisampledRTT(D)===!1?oe=Ce.get(D).__webglMultisampledFramebuffer:Array.isArray(Et)?oe=Et[_e]:oe=Et,F.copy(D.viewport),V.copy(D.scissor),H=D.scissorTest}else F.copy(z).multiplyScalar(B).floor(),V.copy(j).multiplyScalar(B).floor(),H=we;if(ye.bindFramebuffer(Y.FRAMEBUFFER,oe)&&Me&&ye.drawBuffers(D,oe),ye.viewport(F),ye.scissor(V),ye.setScissorTest(H),Ve){const lt=Ce.get(D.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+se,lt.__webglTexture,_e)}else if(ke){const lt=Ce.get(D.texture),Mt=se||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,lt.__webglTexture,_e||0,Mt)}b=-1},this.readRenderTargetPixels=function(D,se,_e,Me,oe,Ve,ke){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=Ce.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0&&(ut=ut[ke]),ut){ye.bindFramebuffer(Y.FRAMEBUFFER,ut);try{const lt=D.texture,Mt=lt.format,Et=lt.type;if(!Ie.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=D.width-Me&&_e>=0&&_e<=D.height-oe&&Y.readPixels(se,_e,Me,oe,rt.convert(Mt),rt.convert(Et),Ve)}finally{const lt=N!==null?Ce.get(N).__webglFramebuffer:null;ye.bindFramebuffer(Y.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(D,se,_e,Me,oe,Ve,ke){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=Ce.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0&&(ut=ut[ke]),ut){const lt=D.texture,Mt=lt.format,Et=lt.type;if(!Ie.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=D.width-Me&&_e>=0&&_e<=D.height-oe){ye.bindFramebuffer(Y.FRAMEBUFFER,ut);const dt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,dt),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ve.byteLength,Y.STREAM_READ),Y.readPixels(se,_e,Me,oe,rt.convert(Mt),rt.convert(Et),0);const It=N!==null?Ce.get(N).__webglFramebuffer:null;ye.bindFramebuffer(Y.FRAMEBUFFER,It);const Nt=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Kx(Y,Nt,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,dt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ve),Y.deleteBuffer(dt),Y.deleteSync(Nt),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,se=null,_e=0){D.isTexture!==!0&&(Do("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,D=arguments[1]);const Me=Math.pow(2,-_e),oe=Math.floor(D.image.width*Me),Ve=Math.floor(D.image.height*Me),ke=se!==null?se.x:0,ut=se!==null?se.y:0;U.setTexture2D(D,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,_e,0,0,ke,ut,oe,Ve),ye.unbindTexture()},this.copyTextureToTexture=function(D,se,_e=null,Me=null,oe=0){D.isTexture!==!0&&(Do("WebGLRenderer: copyTextureToTexture function signature has changed."),Me=arguments[0]||null,D=arguments[1],se=arguments[2],oe=arguments[3]||0,_e=null);let Ve,ke,ut,lt,Mt,Et,dt,It,Nt;const Ct=D.isCompressedTexture?D.mipmaps[oe]:D.image;_e!==null?(Ve=_e.max.x-_e.min.x,ke=_e.max.y-_e.min.y,ut=_e.isBox3?_e.max.z-_e.min.z:1,lt=_e.min.x,Mt=_e.min.y,Et=_e.isBox3?_e.min.z:0):(Ve=Ct.width,ke=Ct.height,ut=Ct.depth||1,lt=0,Mt=0,Et=0),Me!==null?(dt=Me.x,It=Me.y,Nt=Me.z):(dt=0,It=0,Nt=0);const jt=rt.convert(se.format),St=rt.convert(se.type);let ht;se.isData3DTexture?(U.setTexture3D(se,0),ht=Y.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(U.setTexture2DArray(se,0),ht=Y.TEXTURE_2D_ARRAY):(U.setTexture2D(se,0),ht=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,se.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,se.unpackAlignment);const Qt=Y.getParameter(Y.UNPACK_ROW_LENGTH),Ot=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),Re=Y.getParameter(Y.UNPACK_SKIP_PIXELS),gt=Y.getParameter(Y.UNPACK_SKIP_ROWS),vt=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Ct.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ct.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,lt),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Mt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,Et);const Lt=D.isDataArrayTexture||D.isData3DTexture,pt=se.isDataArrayTexture||se.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const bt=Ce.get(D),kt=Ce.get(se),Jt=Ce.get(bt.__renderTarget),Tt=Ce.get(kt.__renderTarget);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,Jt.__webglFramebuffer),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Yt=0;Yt<ut;Yt++)Lt&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ce.get(D).__webglTexture,oe,Et+Yt),D.isDepthTexture?(pt&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ce.get(se).__webglTexture,oe,Nt+Yt),Y.blitFramebuffer(lt,Mt,Ve,ke,dt,It,Ve,ke,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):pt?Y.copyTexSubImage3D(ht,oe,dt,It,Nt+Yt,lt,Mt,Ve,ke):Y.copyTexSubImage2D(ht,oe,dt,It,Nt+Yt,lt,Mt,Ve,ke);ye.bindFramebuffer(Y.READ_FRAMEBUFFER,null),ye.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else pt?D.isDataTexture||D.isData3DTexture?Y.texSubImage3D(ht,oe,dt,It,Nt,Ve,ke,ut,jt,St,Ct.data):se.isCompressedArrayTexture?Y.compressedTexSubImage3D(ht,oe,dt,It,Nt,Ve,ke,ut,jt,Ct.data):Y.texSubImage3D(ht,oe,dt,It,Nt,Ve,ke,ut,jt,St,Ct):D.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,oe,dt,It,Ve,ke,jt,St,Ct.data):D.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,oe,dt,It,Ct.width,Ct.height,jt,Ct.data):Y.texSubImage2D(Y.TEXTURE_2D,oe,dt,It,Ve,ke,jt,St,Ct);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Qt),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ot),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Re),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,gt),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,vt),oe===0&&se.generateMipmaps&&Y.generateMipmap(ht),ye.unbindTexture()},this.copyTextureToTexture3D=function(D,se,_e=null,Me=null,oe=0){return D.isTexture!==!0&&(Do("WebGLRenderer: copyTextureToTexture3D function signature has changed."),_e=arguments[0]||null,Me=arguments[1]||null,D=arguments[2],se=arguments[3],oe=arguments[4]||0),Do('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,se,_e,Me,oe)},this.initRenderTarget=function(D){Ce.get(D).__webglFramebuffer===void 0&&U.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?U.setTextureCube(D,0):D.isData3DTexture?U.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?U.setTexture2DArray(D,0):U.setTexture2D(D,0),ye.unbindTexture()},this.resetState=function(){I=0,k=0,N=null,ye.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}}class lh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new lh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}let Fo=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Lr,this.environmentIntensity=1,this.environmentRotation=new Lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};class o4{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wf,this.updateRanges=[],this.version=0,this.uuid=Cr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let a=0,l=this.stride;a<l;a++)this.array[e+a]=t.array[r+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Cr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qn=new Z;class Fc{constructor(e,t,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=ji(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Xt(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Xt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ji(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ji(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ji(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ji(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),r=Xt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),r=Xt(r,this.array),a=Xt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Xt(t,this.array),r=Xt(r,this.array),a=Xt(a,this.array),l=Xt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Fc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class cg extends Va{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Sa;const Ao=new Z,Ea=new Z,wa=new Z,Ta=new We,Co=new We,ug=new tn,gc=new Z,bo=new Z,vc=new Z,Fm=new We,Kd=new We,zm=new We;class l4 extends An{constructor(e=new cg){if(super(),this.isSprite=!0,this.type="Sprite",Sa===void 0){Sa=new gn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new o4(t,5);Sa.setIndex([0,1,2,0,2,3]),Sa.setAttribute("position",new Fc(r,3,0,!1)),Sa.setAttribute("uv",new Fc(r,2,3,!1))}this.geometry=Sa,this.material=e,this.center=new We(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ea.setFromMatrixScale(this.matrixWorld),ug.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),wa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ea.multiplyScalar(-wa.z);const r=this.material.rotation;let a,l;r!==0&&(l=Math.cos(r),a=Math.sin(r));const c=this.center;xc(gc.set(-.5,-.5,0),wa,c,Ea,a,l),xc(bo.set(.5,-.5,0),wa,c,Ea,a,l),xc(vc.set(.5,.5,0),wa,c,Ea,a,l),Fm.set(0,0),Kd.set(1,0),zm.set(1,1);let d=e.ray.intersectTriangle(gc,bo,vc,!1,Ao);if(d===null&&(xc(bo.set(-.5,.5,0),wa,c,Ea,a,l),Kd.set(0,1),d=e.ray.intersectTriangle(gc,vc,bo,!1,Ao),d===null))return;const f=e.ray.origin.distanceTo(Ao);f<e.near||f>e.far||t.push({distance:f,point:Ao.clone(),uv:Li.getInterpolation(Ao,gc,bo,vc,Fm,Kd,zm,new We),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function xc(s,e,t,r,a,l){Ta.subVectors(s,t).addScalar(.5).multiply(r),a!==void 0?(Co.x=l*Ta.x-a*Ta.y,Co.y=a*Ta.x+l*Ta.y):Co.copy(Ta),s.copy(e),s.x+=Co.x,s.y+=Co.y,s.applyMatrix4(ug)}class c4 extends zn{constructor(e=null,t=1,r=1,a,l,c,d,f,m=xi,p=xi,v,y){super(null,c,d,f,m,p,a,l,v,y),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Om extends mn{constructor(e,t,r,a=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Aa=new tn,km=new tn,_c=[],Bm=new Ns,u4=new tn,Ro=new $t,Po=new Ba;class zo extends $t{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Om(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<r;a++)this.setMatrixAt(a,u4)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ns),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Aa),Bm.copy(e.boundingBox).applyMatrix4(Aa),this.boundingBox.union(Bm)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ba),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Aa),Po.copy(e.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(Po)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,a=this.morphTexture.source.data.data,l=r.length+1,c=e*l+1;for(let d=0;d<r.length;d++)r[d]=a[c+d]}raycast(e,t){const r=this.matrixWorld,a=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Po.copy(this.boundingSphere),Po.applyMatrix4(r),e.ray.intersectsSphere(Po)!==!1))for(let l=0;l<a;l++){this.getMatrixAt(l,Aa),km.multiplyMatrices(r,Aa),Ro.matrixWorld=km,Ro.raycast(e,_c);for(let c=0,d=_c.length;c<d;c++){const f=_c[c];f.instanceId=l,f.object=this,t.push(f)}_c.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Om(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const r=t.morphTargetInfluences,a=r.length+1;this.morphTexture===null&&(this.morphTexture=new c4(new Float32Array(a*this.count),a,this.count,eh,sr));const l=this.morphTexture.source.data.data;let c=0;for(let m=0;m<r.length;m++)c+=r[m];const d=this.geometry.morphTargetsRelative?1:1-c,f=a*e;l[f]=d,l.set(r,f+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class dg extends Va{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Vm=new tn,jf=new Y1,yc=new Ba,Mc=new Z;class Wo extends An{constructor(e=new gn,t=new dg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),yc.copy(r.boundingSphere),yc.applyMatrix4(a),yc.radius+=l,e.ray.intersectsSphere(yc)===!1)return;Vm.copy(a).invert(),jf.copy(e.ray).applyMatrix4(Vm);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),f=d*d,m=r.index,v=r.attributes.position;if(m!==null){const y=Math.max(0,c.start),g=Math.min(m.count,c.start+c.count);for(let E=y,w=g;E<w;E++){const x=m.getX(E);Mc.fromBufferAttribute(v,x),Hm(Mc,x,f,a,e,t,this)}}else{const y=Math.max(0,c.start),g=Math.min(v.count,c.start+c.count);for(let E=y,w=g;E<w;E++)Mc.fromBufferAttribute(v,E),Hm(Mc,E,f,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Hm(s,e,t,r,a,l,c){const d=jf.distanceSqToPoint(s);if(d<t){const f=new Z;jf.closestPointToPoint(s,f),f.applyMatrix4(r);const m=a.ray.origin.distanceTo(f);if(m<a.near||m>a.far)return;l.push({distance:m,distanceToRay:Math.sqrt(d),point:f,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class rs extends zn{constructor(e,t,r,a,l,c,d,f,m){super(e,t,r,a,l,c,d,f,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ar{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let a=0;const l=r.length;let c;t?c=t:c=e*r[l-1];let d=0,f=l-1,m;for(;d<=f;)if(a=Math.floor(d+(f-d)/2),m=r[a]-c,m<0)d=a+1;else if(m>0)f=a-1;else{f=a;break}if(a=f,r[a]===c)return a/(l-1);const p=r[a],y=r[a+1]-p,g=(c-p)/y;return(a+g)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const c=this.getPoint(a),d=this.getPoint(l),f=t||(c.isVector2?new We:new Z);return f.copy(d).sub(c).normalize(),f}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new Z,a=[],l=[],c=[],d=new Z,f=new tn;for(let g=0;g<=e;g++){const E=g/e;a[g]=this.getTangentAt(E,new Z)}l[0]=new Z,c[0]=new Z;let m=Number.MAX_VALUE;const p=Math.abs(a[0].x),v=Math.abs(a[0].y),y=Math.abs(a[0].z);p<=m&&(m=p,r.set(1,0,0)),v<=m&&(m=v,r.set(0,1,0)),y<=m&&r.set(0,0,1),d.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],d),c[0].crossVectors(a[0],l[0]);for(let g=1;g<=e;g++){if(l[g]=l[g-1].clone(),c[g]=c[g-1].clone(),d.crossVectors(a[g-1],a[g]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(In(a[g-1].dot(a[g]),-1,1));l[g].applyMatrix4(f.makeRotationAxis(d,E))}c[g].crossVectors(a[g],l[g])}if(t===!0){let g=Math.acos(In(l[0].dot(l[e]),-1,1));g/=e,a[0].dot(d.crossVectors(l[0],l[e]))>0&&(g=-g);for(let E=1;E<=e;E++)l[E].applyMatrix4(f.makeRotationAxis(a[E],g*E)),c[E].crossVectors(a[E],l[E])}return{tangents:a,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ch extends ar{constructor(e=0,t=0,r=1,a=1,l=0,c=Math.PI*2,d=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=d,this.aRotation=f}getPoint(e,t=new We){const r=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(c?l=0:l=a),this.aClockwise===!0&&!c&&(l===a?l=-a:l=l-a);const d=this.aStartAngle+e*l;let f=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const p=Math.cos(this.aRotation),v=Math.sin(this.aRotation),y=f-this.aX,g=m-this.aY;f=y*p-g*v+this.aX,m=y*v+g*p+this.aY}return r.set(f,m)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class d4 extends ch{constructor(e,t,r,a,l,c){super(e,t,r,r,a,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function uh(){let s=0,e=0,t=0,r=0;function a(l,c,d,f){s=l,e=d,t=-3*l+3*c-2*d-f,r=2*l-2*c+d+f}return{initCatmullRom:function(l,c,d,f,m){a(c,d,m*(d-l),m*(f-c))},initNonuniformCatmullRom:function(l,c,d,f,m,p,v){let y=(c-l)/m-(d-l)/(m+p)+(d-c)/p,g=(d-c)/p-(f-c)/(p+v)+(f-d)/v;y*=p,g*=p,a(c,d,y,g)},calc:function(l){const c=l*l,d=c*l;return s+e*l+t*c+r*d}}}const Sc=new Z,Jd=new uh,Qd=new uh,ef=new uh;class Oo extends ar{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new Z){const r=t,a=this.points,l=a.length,c=(l-(this.closed?0:1))*e;let d=Math.floor(c),f=c-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:f===0&&d===l-1&&(d=l-2,f=1);let m,p;this.closed||d>0?m=a[(d-1)%l]:(Sc.subVectors(a[0],a[1]).add(a[0]),m=Sc);const v=a[d%l],y=a[(d+1)%l];if(this.closed||d+2<l?p=a[(d+2)%l]:(Sc.subVectors(a[l-1],a[l-2]).add(a[l-1]),p=Sc),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(v),g),w=Math.pow(v.distanceToSquared(y),g),x=Math.pow(y.distanceToSquared(p),g);w<1e-4&&(w=1),E<1e-4&&(E=w),x<1e-4&&(x=w),Jd.initNonuniformCatmullRom(m.x,v.x,y.x,p.x,E,w,x),Qd.initNonuniformCatmullRom(m.y,v.y,y.y,p.y,E,w,x),ef.initNonuniformCatmullRom(m.z,v.z,y.z,p.z,E,w,x)}else this.curveType==="catmullrom"&&(Jd.initCatmullRom(m.x,v.x,y.x,p.x,this.tension),Qd.initCatmullRom(m.y,v.y,y.y,p.y,this.tension),ef.initCatmullRom(m.z,v.z,y.z,p.z,this.tension));return r.set(Jd.calc(f),Qd.calc(f),ef.calc(f)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new Z().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gm(s,e,t,r,a){const l=(r-e)*.5,c=(a-t)*.5,d=s*s,f=s*d;return(2*t-2*r+l+c)*f+(-3*t+3*r-2*l-c)*d+l*s+t}function f4(s,e){const t=1-s;return t*t*e}function h4(s,e){return 2*(1-s)*s*e}function p4(s,e){return s*s*e}function ko(s,e,t,r){return f4(s,e)+h4(s,t)+p4(s,r)}function m4(s,e){const t=1-s;return t*t*t*e}function g4(s,e){const t=1-s;return 3*t*t*s*e}function v4(s,e){return 3*(1-s)*s*s*e}function x4(s,e){return s*s*s*e}function Bo(s,e,t,r,a){return m4(s,e)+g4(s,t)+v4(s,r)+x4(s,a)}class fg extends ar{constructor(e=new We,t=new We,r=new We,a=new We){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new We){const r=t,a=this.v0,l=this.v1,c=this.v2,d=this.v3;return r.set(Bo(e,a.x,l.x,c.x,d.x),Bo(e,a.y,l.y,c.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _4 extends ar{constructor(e=new Z,t=new Z,r=new Z,a=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new Z){const r=t,a=this.v0,l=this.v1,c=this.v2,d=this.v3;return r.set(Bo(e,a.x,l.x,c.x,d.x),Bo(e,a.y,l.y,c.y,d.y),Bo(e,a.z,l.z,c.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hg extends ar{constructor(e=new We,t=new We){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new We){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new We){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class y4 extends ar{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pg extends ar{constructor(e=new We,t=new We,r=new We){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new We){const r=t,a=this.v0,l=this.v1,c=this.v2;return r.set(ko(e,a.x,l.x,c.x),ko(e,a.y,l.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mg extends ar{constructor(e=new Z,t=new Z,r=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Z){const r=t,a=this.v0,l=this.v1,c=this.v2;return r.set(ko(e,a.x,l.x,c.x),ko(e,a.y,l.y,c.y),ko(e,a.z,l.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gg extends ar{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new We){const r=t,a=this.points,l=(a.length-1)*e,c=Math.floor(l),d=l-c,f=a[c===0?c:c-1],m=a[c],p=a[c>a.length-2?a.length-1:c+1],v=a[c>a.length-3?a.length-1:c+2];return r.set(Gm(d,f.x,m.x,p.x,v.x),Gm(d,f.y,m.y,p.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new We().fromArray(a))}return this}}var Xf=Object.freeze({__proto__:null,ArcCurve:d4,CatmullRomCurve3:Oo,CubicBezierCurve:fg,CubicBezierCurve3:_4,EllipseCurve:ch,LineCurve:hg,LineCurve3:y4,QuadraticBezierCurve:pg,QuadraticBezierCurve3:mg,SplineCurve:gg});class M4 extends ar{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xf[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),a=this.getCurveLengths();let l=0;for(;l<a.length;){if(a[l]>=r){const c=a[l]-r,d=this.curves[l],f=d.getLength(),m=f===0?0:1-c/f;return d.getPointAt(m,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,a=this.curves.length;r<a;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let a=0,l=this.curves;a<l.length;a++){const c=l[a],d=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,f=c.getPoints(d);for(let m=0;m<f.length;m++){const p=f[m];r&&r.equals(p)||(t.push(p),r=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const a=e.curves[t];this.curves.push(new Xf[a.type]().fromJSON(a))}return this}}class S4 extends M4{constructor(e){super(),this.type="Path",this.currentPoint=new We,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new hg(this.currentPoint.clone(),new We(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,a){const l=new pg(this.currentPoint.clone(),new We(e,t),new We(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}bezierCurveTo(e,t,r,a,l,c){const d=new fg(this.currentPoint.clone(),new We(e,t),new We(r,a),new We(l,c));return this.curves.push(d),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new gg(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,a,l,c){const d=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(e+d,t+f,r,a,l,c),this}absarc(e,t,r,a,l,c){return this.absellipse(e,t,r,r,a,l,c),this}ellipse(e,t,r,a,l,c,d,f){const m=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+m,t+p,r,a,l,c,d,f),this}absellipse(e,t,r,a,l,c,d,f){const m=new ch(e,t,r,a,l,c,d,f);if(this.curves.length>0){const v=m.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(m);const p=m.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class dh extends gn{constructor(e=[new We(0,-.5),new We(.5,0),new We(0,.5)],t=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:a},t=Math.floor(t),a=In(a,0,Math.PI*2);const l=[],c=[],d=[],f=[],m=[],p=1/t,v=new Z,y=new We,g=new Z,E=new Z,w=new Z;let x=0,_=0;for(let L=0;L<=e.length-1;L++)switch(L){case 0:x=e[L+1].x-e[L].x,_=e[L+1].y-e[L].y,g.x=_*1,g.y=-x,g.z=_*0,w.copy(g),g.normalize(),f.push(g.x,g.y,g.z);break;case e.length-1:f.push(w.x,w.y,w.z);break;default:x=e[L+1].x-e[L].x,_=e[L+1].y-e[L].y,g.x=_*1,g.y=-x,g.z=_*0,E.copy(g),g.x+=w.x,g.y+=w.y,g.z+=w.z,g.normalize(),f.push(g.x,g.y,g.z),w.copy(E)}for(let L=0;L<=t;L++){const A=r+L*p*a,T=Math.sin(A),W=Math.cos(A);for(let I=0;I<=e.length-1;I++){v.x=e[I].x*T,v.y=e[I].y,v.z=e[I].x*W,c.push(v.x,v.y,v.z),y.x=L/t,y.y=I/(e.length-1),d.push(y.x,y.y);const k=f[3*I+0]*T,N=f[3*I+1],b=f[3*I+0]*W;m.push(k,N,b)}}for(let L=0;L<t;L++)for(let A=0;A<e.length-1;A++){const T=A+L*e.length,W=T,I=T+e.length,k=T+e.length+1,N=T+1;l.push(W,I,N),l.push(k,N,I)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("uv",new Vt(d,2)),this.setAttribute("normal",new Vt(m,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dh(e.points,e.segments,e.phiStart,e.phiLength)}}class fh extends dh{constructor(e=1,t=1,r=4,a=8){const l=new S4;l.absarc(0,-t/2,e,Math.PI*1.5,0),l.absarc(0,t/2,e,0,Math.PI*.5),super(l.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:r,radialSegments:a}}static fromJSON(e){return new fh(e.radius,e.length,e.capSegments,e.radialSegments)}}class Hc extends gn{constructor(e=1,t=1,r=1,a=32,l=1,c=!1,d=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:f};const m=this;a=Math.floor(a),l=Math.floor(l);const p=[],v=[],y=[],g=[];let E=0;const w=[],x=r/2;let _=0;L(),c===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(p),this.setAttribute("position",new Vt(v,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(g,2));function L(){const T=new Z,W=new Z;let I=0;const k=(t-e)/r;for(let N=0;N<=l;N++){const b=[],R=N/l,F=R*(t-e)+e;for(let V=0;V<=a;V++){const H=V/a,J=H*f+d,ae=Math.sin(J),ne=Math.cos(J);W.x=F*ae,W.y=-R*r+x,W.z=F*ne,v.push(W.x,W.y,W.z),T.set(ae,k,ne).normalize(),y.push(T.x,T.y,T.z),g.push(H,1-R),b.push(E++)}w.push(b)}for(let N=0;N<a;N++)for(let b=0;b<l;b++){const R=w[b][N],F=w[b+1][N],V=w[b+1][N+1],H=w[b][N+1];(e>0||b!==0)&&(p.push(R,F,H),I+=3),(t>0||b!==l-1)&&(p.push(F,V,H),I+=3)}m.addGroup(_,I,0),_+=I}function A(T){const W=E,I=new We,k=new Z;let N=0;const b=T===!0?e:t,R=T===!0?1:-1;for(let V=1;V<=a;V++)v.push(0,x*R,0),y.push(0,R,0),g.push(.5,.5),E++;const F=E;for(let V=0;V<=a;V++){const J=V/a*f+d,ae=Math.cos(J),ne=Math.sin(J);k.x=b*ne,k.y=x*R,k.z=b*ae,v.push(k.x,k.y,k.z),y.push(0,R,0),I.x=ae*.5+.5,I.y=ne*.5*R+.5,g.push(I.x,I.y),E++}for(let V=0;V<a;V++){const H=W+V,J=F+V;T===!0?p.push(J,J+1,H):p.push(J+1,J,H),N+=3}m.addGroup(_,N,T===!0?1:2),_+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hh extends gn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,c=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:c,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const f=Math.min(c+d,Math.PI);let m=0;const p=[],v=new Z,y=new Z,g=[],E=[],w=[],x=[];for(let _=0;_<=r;_++){const L=[],A=_/r;let T=0;_===0&&c===0?T=.5/t:_===r&&f===Math.PI&&(T=-.5/t);for(let W=0;W<=t;W++){const I=W/t;v.x=-e*Math.cos(a+I*l)*Math.sin(c+A*d),v.y=e*Math.cos(c+A*d),v.z=e*Math.sin(a+I*l)*Math.sin(c+A*d),E.push(v.x,v.y,v.z),y.copy(v).normalize(),w.push(y.x,y.y,y.z),x.push(I+T,1-A),L.push(m++)}p.push(L)}for(let _=0;_<r;_++)for(let L=0;L<t;L++){const A=p[_][L+1],T=p[_][L],W=p[_+1][L],I=p[_+1][L+1];(_!==0||c>0)&&g.push(A,T,I),(_!==r-1||f<Math.PI)&&g.push(T,W,I)}this.setIndex(g),this.setAttribute("position",new Vt(E,3)),this.setAttribute("normal",new Vt(w,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gc extends gn{constructor(e=new mg(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),t=64,r=1,a=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:a,closed:l};const c=e.computeFrenetFrames(t,l);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;const d=new Z,f=new Z,m=new We;let p=new Z;const v=[],y=[],g=[],E=[];w(),this.setIndex(E),this.setAttribute("position",new Vt(v,3)),this.setAttribute("normal",new Vt(y,3)),this.setAttribute("uv",new Vt(g,2));function w(){for(let A=0;A<t;A++)x(A);x(l===!1?t:0),L(),_()}function x(A){p=e.getPointAt(A/t,p);const T=c.normals[A],W=c.binormals[A];for(let I=0;I<=a;I++){const k=I/a*Math.PI*2,N=Math.sin(k),b=-Math.cos(k);f.x=b*T.x+N*W.x,f.y=b*T.y+N*W.y,f.z=b*T.z+N*W.z,f.normalize(),y.push(f.x,f.y,f.z),d.x=p.x+r*f.x,d.y=p.y+r*f.y,d.z=p.z+r*f.z,v.push(d.x,d.y,d.z)}}function _(){for(let A=1;A<=t;A++)for(let T=1;T<=a;T++){const W=(a+1)*(A-1)+(T-1),I=(a+1)*A+(T-1),k=(a+1)*A+T,N=(a+1)*(A-1)+T;E.push(W,I,N),E.push(I,k,N)}}function L(){for(let A=0;A<=t;A++)for(let T=0;T<=a;T++)m.x=A/t,m.y=T/a,g.push(m.x,m.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Gc(new Xf[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}const Wm={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class E4{constructor(e,t,r){const a=this;let l=!1,c=0,d=0,f;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(p){d++,l===!1&&a.onStart!==void 0&&a.onStart(p,c,d),l=!0},this.itemEnd=function(p){c++,a.onProgress!==void 0&&a.onProgress(p,c,d),c===d&&(l=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(p){a.onError!==void 0&&a.onError(p)},this.resolveURL=function(p){return f?f(p):p},this.setURLModifier=function(p){return f=p,this},this.addHandler=function(p,v){return m.push(p,v),this},this.removeHandler=function(p){const v=m.indexOf(p);return v!==-1&&m.splice(v,2),this},this.getHandler=function(p){for(let v=0,y=m.length;v<y;v+=2){const g=m[v],E=m[v+1];if(g.global&&(g.lastIndex=0),g.test(p))return E}return null}}}const w4=new E4;class ph{constructor(e){this.manager=e!==void 0?e:w4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(a,l){r.load(e,a,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ph.DEFAULT_MATERIAL_NAME="__DEFAULT";class T4 extends ph{constructor(e){super(e)}load(e,t,r,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,c=Wm.get(e);if(c!==void 0)return l.manager.itemStart(e),setTimeout(function(){t&&t(c),l.manager.itemEnd(e)},0),c;const d=Go("img");function f(){p(),Wm.add(e,this),t&&t(this),l.manager.itemEnd(e)}function m(v){p(),a&&a(v),l.manager.itemError(e),l.manager.itemEnd(e)}function p(){d.removeEventListener("load",f,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",f,!1),d.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),l.manager.itemStart(e),d.src=e,d}}class A4 extends ph{constructor(e){super(e)}load(e,t,r,a){const l=new zn,c=new T4(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(d){l.image=d,l.needsUpdate=!0,t!==void 0&&t(l)},r,a),l}}class C4{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Zm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Zm(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$f}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$f);function b4(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");e.beginPath(),e.moveTo(0,68),e.bezierCurveTo(25,34,111,-16,122,10),e.bezierCurveTo(129,41,95,67,68,72),e.bezierCurveTo(113,81,76,122,54,118),e.quadraticCurveTo(20,126,0,68),e.closePath();const t=e.createRadialGradient(14,68,2,34,62,90);t.addColorStop(0,"#452138"),t.addColorStop(.52,"#fffdfa"),t.addColorStop(.87,"#ebac96"),t.addColorStop(1,"#37162c"),e.fillStyle=t,e.fill(),e.lineWidth=5,e.strokeStyle="#421c38",e.stroke();for(const[a,l]of[[109,16],[109,28],[101,41],[90,52],[76,60],[76,87],[67,100],[54,107],[41,106]])e.beginPath(),e.moveTo(1,68),e.lineTo(a,l),e.lineWidth=1.6,e.strokeStyle="#4b1f4266",e.stroke(),e.beginPath(),e.arc(a,l,3,0,Math.PI*2),e.fillStyle="white",e.fill();const r=new rs(s);return r.colorSpace=_n,r}function R4(s,e){const t=matchMedia("(prefers-reduced-motion: reduce)").matches,r=b4(),a=Array.from({length:t?0:96},(W,I)=>({perch:I<6?e[I*3]:e[(I*131+18)%e.length],phase:Math.random()*6.28,size:I<6?.34:.2+Math.random()*.18})),l=new zo(new ci(1,1).translate(.5,0,0),new Di({map:r,side:Wn,alphaTest:.28}),a.length*2);l.frustumCulled=!1,a.forEach((W,I)=>{const k=new Qe(["#ffae46","#8feeff","#ffa1da","#fff8b6","#c4a0ff"][I%5]);l.setColorAt(2*I,k),l.setColorAt(2*I+1,k)});const c=new gn,d=390,f=22,m=new mn(new Float32Array((d+f)*3),3);c.setAttribute("position",m);const p=new Float32Array(d+f);p.fill(1,d),c.setAttribute("burst",new mn(p,1));const v=new an({transparent:!0,blending:Tr,depthWrite:!1,uniforms:{night:{value:0},time:{value:0},fade:{value:1},age:{value:5}},vertexShader:`
    uniform float night,time,fade,age;
    attribute float burst;
    varying float energy;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      float pulse=.55+.45*sin(time*2.7+position.x*11.+position.z);
      energy=fade*mix(pulse,4.0*(1.-smoothstep(.45,2.,age)),burst)*smoothstep(.35,1.8,-mv.z);
      gl_Position=projectionMatrix*mv;
      gl_PointSize=clamp((65.+night*108.+burst*85.)/max(1.,-mv.z),2.,38.);
    }`,fragmentShader:`
    varying float energy;
    uniform float night;
    void main(){
      float r=length(gl_PointCoord-.5)*2.;
      float light=exp(-5.*r*r)*.34+exp(-85.*r*r);
      gl_FragColor=vec4(1.,.86,.42,light*energy*(.5+night));
    }`}),y=new Wo(c,v);y.frustumCulled=!1,s.add(l,y);const g=new An,E=new An;g.add(E);let w=0,x=5;const _=new Z;function L(W,I){t||(_.set(2*W.clientX/innerWidth-1,1-2*W.clientY/innerHeight,.5).unproject(I).sub(I.position).normalize().multiplyScalar(3).add(I.position),x=0)}function A(W,I,k){w+=t?0:W,x+=W,l.visible=I<.97&&k>.01&&!t,l.visible&&(a.forEach(({perch:N,phase:b,size:R},F)=>{const V=w*.86+b,H=Math.max(0,Math.sin(V*.66)+.24)/1.24;g.position.set(N.x+H*1.95*Math.sin(V),N.y+.35+H*(2.15+.35*Math.sin(4*V)),N.z+H*Math.cos(V)*1.6),g.rotation.set(-.65+.24*Math.cos(V),V,.42*Math.sin(V*2)),g.scale.setScalar(R*k*Math.min(1,(1-I)*2)),g.updateMatrixWorld();const J=.54+.76*Math.sin(w*23+b);for(let ae=0;ae<2;ae++)E.rotation.y=ae?Math.PI-J:J,E.updateMatrixWorld(),l.setMatrixAt(2*F+ae,E.matrixWorld)}),l.instanceMatrix.needsUpdate=!0);for(let N=0;N<d;N++){const b=e[(N*73+7)%e.length],R=N*3.4+w*.6;m.setXYZ(N,b.x+Math.sin(R),b.y+1.24+.92*Math.sin(R*1.65),b.z+Math.cos(R*.81))}for(let N=0;N<f;N++){const b=N*2.4,R=(1-Math.exp(-x*2))*(.32+N*.035);m.setXYZ(d+N,_.x+R*Math.cos(b),x<2?_.y+x*.63+R*Math.sin(b):-50,_.z+R*Math.sin(3*b))}m.needsUpdate=!0,v.uniforms.age.value=x,v.uniforms.time.value=w,v.uniforms.night.value=I,v.uniforms.fade.value=k}function T(){s.remove(l,y),l.dispose(),l.geometry.dispose(),l.material.dispose(),r.dispose(),c.dispose(),v.dispose()}return{update:A,scatter:L,dispose:T}}const vg={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Xo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const P4=new sh(-1,1,1,-1,0,1);class L4 extends gn{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}}const D4=new L4;class xg{constructor(e){this._mesh=new $t(D4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,P4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class I4 extends Xo{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Uc.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new xg(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class jm extends Xo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){const a=e.getContext(),l=e.state;l.buffers.color.setMask(!1),l.buffers.depth.setMask(!1),l.buffers.color.setLocked(!0),l.buffers.depth.setLocked(!0);let c,d;this.inverse?(c=0,d=1):(c=1,d=0),l.buffers.stencil.setTest(!0),l.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),l.buffers.stencil.setFunc(a.ALWAYS,c,4294967295),l.buffers.stencil.setClear(d),l.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),l.buffers.color.setLocked(!1),l.buffers.depth.setLocked(!1),l.buffers.color.setMask(!0),l.buffers.depth.setMask(!0),l.buffers.stencil.setLocked(!1),l.buffers.stencil.setFunc(a.EQUAL,1,4294967295),l.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),l.buffers.stencil.setLocked(!0)}}class N4 extends Xo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class U4{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const r=e.getSize(new We);this._width=r.width,this._height=r.height,t=new Ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ar}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new I4(vg),this.copyPass.material.blending=wr,this.clock=new C4}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let r=!1;for(let a=0,l=this.passes.length;a<l;a++){const c=this.passes[a];if(c.enabled!==!1){if(c.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),c.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),c.needsSwap){if(r){const d=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}jm!==void 0&&(c instanceof jm?r=!0:c instanceof N4&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new We);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const r=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(r,a),this.renderTarget2.setSize(r,a);for(let l=0;l<this.passes.length;l++)this.passes[l].setSize(r,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class F4 extends Xo{constructor(e,t,r=null,a=null,l=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=a,this.clearAlpha=l,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Qe}render(e,t,r){const a=e.autoClear;e.autoClear=!1;let l,c;this.overrideMaterial!==null&&(c=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(l=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(l),this.overrideMaterial!==null&&(this.scene.overrideMaterial=c),e.autoClear=a}}const z4={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class za extends Xo{constructor(e,t,r,a){super(),this.strength=t!==void 0?t:1,this.radius=r,this.threshold=a,this.resolution=e!==void 0?new We(e.x,e.y):new We(256,256),this.clearColor=new Qe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let l=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);this.renderTargetBright=new Ui(l,c,{type:Ar}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){const y=new Ui(l,c,{type:Ar});y.texture.name="UnrealBloomPass.h"+v,y.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(y);const g=new Ui(l,c,{type:Ar});g.texture.name="UnrealBloomPass.v"+v,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),l=Math.round(l/2),c=Math.round(c/2)}const d=z4;this.highPassUniforms=Uc.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const f=[3,5,7,9,11];l=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(f[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new We(1/l,1/c),l=Math.round(l/2),c=Math.round(c/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const p=vg;this.copyUniforms=Uc.clone(p.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:Tr,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Qe,this.oldClearAlpha=1,this.basic=new Di,this.fsQuad=new xg(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let r=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(r,a);for(let l=0;l<this.nMips;l++)this.renderTargetsHorizontal[l].setSize(r,a),this.renderTargetsVertical[l].setSize(r,a),this.separableBlurMaterials[l].uniforms.invSize.value=new We(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(e,t,r,a,l){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const c=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),l&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let d=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this.fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[f].uniforms.direction.value=za.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[f]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=za.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[f]),e.clear(),this.fsQuad.render(e),d=this.renderTargetsVertical[f];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,l&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=c}getSeperableBlurMaterial(e){const t=[];for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new an({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new We(.5,.5)},direction:{value:new We(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}za.BlurDirectionX=new We(1,0);za.BlurDirectionY=new We(0,1);function O4(){const s=document.createElement("canvas"),e=920,t=360;s.width=e,s.height=t;const r=s.getContext("2d");r.clearRect(0,0,e,t),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.font='italic 500 124px "Playfair Display", Georgia, serif',r.fillText("pour Jade",e*.5,t*.56);const a=(d,f,m)=>{r.beginPath();for(let p=0;p<=Math.PI*2;p+=.06){const v=16*Math.pow(Math.sin(p),3),y=-(13*Math.cos(p)-5*Math.cos(2*p)-2*Math.cos(3*p)-Math.cos(4*p)),g=d+v*m,E=f+y*m;p===0?r.moveTo(g,E):r.lineTo(g,E)}r.closePath(),r.lineWidth=4.5,r.strokeStyle="#ffffff",r.stroke()};a(e*.24,t*.24,2.3),a(e*.67,t*.22,1.9),a(e*.74,t*.27,1.3),a(e*.17,t*.58,1.45),a(e*.84,t*.56,1.6);const l=r.getImageData(0,0,e,t).data,c=[];for(let d=0;d<t;d+=4)for(let f=0;f<e;f+=4)l[(d*e+f)*4+3]>120&&c.push({nx:f/e-.5,ny:.5-d/t});for(let d=c.length-1;d>0;d--){const f=Math.floor(Math.random()*(d+1));[c[d],c[f]]=[c[f],c[d]]}return c.slice(0,700)}function k4(){const s=new ci(.036,.9,1,5),e=s.attributes.position;for(let t=0;t<e.count;t++){const r=e.getY(t)+.45,a=r/.9;e.setX(t,e.getX(t)*(1-a*.95)),e.setY(t,r),e.setZ(t,a*a*.18)}return s.computeVertexNormals(),s}function B4(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),r=512*.5,a=512*.5,l=t.createRadialGradient(r,a,512*.14,r,a,512*.5);l.addColorStop(0,"rgba(255, 250, 232, 0.96)"),l.addColorStop(.32,"rgba(255, 245, 220, 0.42)"),l.addColorStop(.62,"rgba(180, 205, 255, 0.14)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=l,t.fillRect(0,0,512,512);const c=512*.185,d=t.createRadialGradient(r-c*.22,a-c*.22,c*.1,r,a,c);d.addColorStop(0,"#fffef7"),d.addColorStop(.75,"#f7eed8"),d.addColorStop(1,"#dfd2b8"),t.beginPath(),t.arc(r,a,c,0,Math.PI*2),t.fillStyle=d,t.fill(),t.save(),t.beginPath(),t.arc(r,a,c,0,Math.PI*2),t.clip(),[[-.3,-.2,.34,.11],[.24,-.1,.28,.09],[-.1,.28,.38,.1],[.32,.32,.22,.08],[-.45,.22,.2,.07]].forEach(([m,p,v,y])=>{t.beginPath(),t.arc(r+m*c,a+p*c,v*c,0,Math.PI*2),t.fillStyle=`rgba(130, 118, 102, ${y})`,t.fill()}),t.restore();const f=new rs(e);return f.colorSpace=_n,f.needsUpdate=!0,f}function V4({progressRef:s}){const e=S.useRef(null),t=S.useRef(null),r=S.useRef(null),a=S.useRef(null),l=S.useRef(null),c=S.useRef(null),d=S.useRef(null),f=S.useRef(null),m=S.useRef(null),p=S.useRef(null),v=S.useRef(null),y=S.useRef(null),g=S.useRef(null);return S.useEffect(()=>{const E=l.current;if(!E)return;const w=E.clientWidth,x=E.clientHeight,_=new Fo,L=new lh("#8e4a44",.023);_.fog=L;const A=new li(50,w/x,.04,145),T=new Z(0,1.38,6.2),W=new Oo([new Z(-4.2,7.6,17.5),new Z(1.8,3.35,13.4),new Z(.25,2.2,11.3),new Z(0,2.34,10.65)]),I=new Oo([new Z(0,.5,-4),new Z(0,1.4,-12),new Z(0,2.6,-18),new Z(0,4.45,-21)]),k=w<768||navigator.maxTouchPoints>0,N=new oh({antialias:!k,alpha:!1,powerPreference:"high-performance"});N.setPixelRatio(Math.min(window.devicePixelRatio||1,Math.min(1.5,Math.sqrt(78e4/(w*x))))),N.setSize(w,x),N.toneMapping=Oc,N.toneMappingExposure=1.02,E.appendChild(N.domElement);const b=new U4(N);b.addPass(new F4(_,A));const R=new za(new We(w,x),.16,.55,.84);b.addPass(R);const F=new an({side:Jn,depthWrite:!1,uniforms:{uNight:{value:0}},vertexShader:`
        varying vec3 vWorldPos;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        varying vec3 vWorldPos;
        uniform float uNight;
        void main() {
          float h = clamp(normalize(vWorldPos).y * 1.45 + 0.06, 0.0, 1.0);
          vec3 sBot = vec3(0.84, 0.44, 0.28);
          vec3 sMid = vec3(0.56, 0.24, 0.32);
          vec3 sTop = vec3(0.18, 0.10, 0.22);
          vec3 sunset = mix(sBot, mix(sMid, sTop, smoothstep(0.16, 0.8, h)), smoothstep(0.0, 0.55, h));

          vec3 dBot = vec3(0.54, 0.19, 0.34);
          vec3 dMid = vec3(0.18, 0.09, 0.28);
          vec3 dTop = vec3(0.055, 0.055, 0.17);
          vec3 dusk = mix(dBot, mix(dMid, dTop, smoothstep(0.16, 0.8, h)), smoothstep(0.0, 0.55, h));

          vec3 nBot = vec3(0.09, 0.11, 0.26);
          vec3 nMid = vec3(0.035, 0.05, 0.14);
          vec3 nTop = vec3(0.012, 0.02, 0.065);
          vec3 night = mix(nBot, mix(nMid, nTop, smoothstep(0.18, 0.82, h)), smoothstep(0.0, 0.55, h));

          vec3 sunDir=normalize(vec3(.045,.11,-1.));
          float d=distance(normalize(vWorldPos-cameraPosition),sunDir);
          sunset+=vec3(1.,.61,.14)*(.44*exp(-d*6.)+1.9*(1.-smoothstep(.032,.036,d)));
          vec3 col = uNight < 0.5
            ? mix(sunset, dusk, uNight * 2.0)
            : mix(dusk, night, (uNight - 0.5) * 2.0);
          gl_FragColor = vec4(col, 1.0);
        }
      `});_.add(new $t(new hh(95,32,24),F));const V=new Di({color:"#142b12"}),H=new $t(new ci(120,95),V);H.rotation.x=-Math.PI/2,H.position.set(0,-.02,-18),_.add(H);const J=8500,ae=k4(),ne=new an({uniforms:{uTime:{value:0},uNight:{value:0}},vertexShader:`
        uniform float uTime;
        varying float vH;
        varying float vRand;
        varying float vDepth;
        void main() {
          vH = clamp(position.y / 0.9, 0.0, 1.0);
          vec4 worldInst = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
          vRand = fract(sin(dot(worldInst.xz, vec2(12.9898, 78.233))) * 43758.5453);
          vec3 pos = position;
          float wind = sin(uTime * 1.7 + worldInst.x * 0.45 + worldInst.z * 0.35 + vRand * 6.28) * 0.15 * vH * vH;
          pos.x += wind;
          pos.z += wind * 0.45;
          vec4 mv = modelViewMatrix * instanceMatrix * vec4(pos, 1.0);
          vDepth = clamp((-mv.z - 2.0) / 36.0, 0.0, 1.0);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uNight;
        varying float vH;
        varying float vRand;
        varying float vDepth;
        void main() {
          vec3 dayBase = vec3(0.05, 0.14, 0.05);
          vec3 dayTip  = vec3(0.22, 0.38, 0.13);
          vec3 nightBase = vec3(0.015, 0.045, 0.05);
          vec3 nightTip  = vec3(0.05, 0.13, 0.14);
          vec3 col = mix(mix(dayBase, dayTip, vH), mix(nightBase, nightTip, vH), uNight);
          col *= 0.78 + 0.38 * vRand;
          vec3 fogC = mix(vec3(0.55, 0.28, 0.24), vec3(0.05, 0.07, 0.16), uNight);
          col = mix(col, fogC, smoothstep(0.25, 1.0, vDepth) * 0.75);
          gl_FragColor = vec4(col, 1.0);
        }
      `,side:Wn}),ce=new zo(ae,ne,J),B=new An;for(let Re=0;Re<J;Re++){const gt=10.6-Math.pow(Math.random(),.74)*45,vt=12+Math.max(0,(11-gt)*.85);let Lt=(Math.random()-.5)*vt*2;gt>5.7&&gt<8.8&&Math.abs(Lt)<1.25&&(Lt=(Lt<0?-1:1)*(1.25+Math.random()*2.5)),B.position.set(Lt,0,gt),B.rotation.set(0,Math.random()*Math.PI*2,(Math.random()-.5)*.25);const pt=.65+Math.random()*.85;B.scale.set(pt,pt*(.65+Math.random()*.55),pt),B.updateMatrix(),ce.setMatrixAt(Re,B.matrix)}ce.instanceMatrix.needsUpdate=!0,_.add(ce);const de=new A4,q=de.load("./assets/rose_pink.png");q.colorSpace=_n,q.anisotropy=8;function z(Re,gt,vt){const Lt=document.createElement("canvas");Lt.width=Lt.height=256;const pt=Lt.getContext("2d");pt.translate(128,128);for(let kt=0;kt<2;kt++){for(let Jt=0;Jt<vt;Jt++){pt.rotate(2*Math.PI/vt);const Tt=pt.createLinearGradient(0,-118,0,-12);Tt.addColorStop(0,"#fff5db"),Tt.addColorStop(.24,Re),Tt.addColorStop(1,gt),pt.fillStyle=Tt,pt.shadowColor="#40062399",pt.shadowBlur=5,pt.beginPath(),pt.ellipse(0,-67,21,49+5*Math.sin(Jt*42),.07,0,Math.PI*2),pt.fill()}pt.scale(.74,.74),pt.rotate(.26)}pt.shadowBlur=0;for(let kt=0;kt<350;kt++){const Jt=kt*2.4,Tt=Math.sqrt(kt)*2.65;pt.fillStyle=kt%3?"#ffc135":"#aa5309",pt.beginPath(),pt.arc(Math.cos(Jt)*Tt,Math.sin(Jt)*Tt,3,0,Math.PI*2),pt.fill()}const bt=new rs(Lt);return bt.colorSpace=_n,bt}const j=[{tex:z("#fff5ec","#fc986e",16),glow:new Qe("#ffe5a0"),count:480,scale:.98},{tex:z("#ff9175","#b41338",12),glow:new Qe("#ff5633"),count:380,scale:1.04},{tex:z("#f69cff","#943881",13),glow:new Qe("#fe66ff"),count:390,scale:.96},{url:"./assets/rose_pink.png",tex:q,glow:new Qe("#ff3d9a"),count:105,scale:1.42},{url:"./assets/rose_red.png",glow:new Qe("#ff2255"),count:95,scale:1.36},{url:"./assets/orchid_purple.png",glow:new Qe("#d946ef"),count:90,scale:1.58},{url:"./assets/rose_peach.png",glow:new Qe("#fb923c"),count:70,scale:1.32},{url:"./assets/orchid_pearl.png",glow:new Qe("#c084fc"),count:65,scale:1.48}],we=[],X=j.map(Re=>Re.tex).filter(Boolean),ie=[300,260,265,110,95,90,80,75],ge=j.reduce((Re,gt,vt)=>Re+gt.count+ie[vt],0),re=new zo(new Hc(.011,.022,1,4),new Di({color:4349997}),ge),$=[];let fe=0;const ue=new ci(1,1);j.forEach((Re,gt)=>{const vt=Re.tex||de.load(Re.url);Re.tex||(vt.colorSpace=_n,X.push(vt));const Lt=new an({uniforms:{uMap:{value:vt},uTime:{value:0},uNight:{value:0},uGlowColor:{value:Re.glow}},vertexShader:`
          uniform float uTime;
          varying vec2 vUv;
          varying float vPhase;
          varying float vDepth;
          void main() {
            vUv = uv;
            vec4 instPos = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
            vPhase = fract(sin(dot(instPos.xz, vec2(45.23, 91.77))) * 19432.1);
            float sway = sin(uTime * 1.35 + instPos.x * 0.4 + instPos.z * 0.35 + vPhase * 6.28) * 0.12;
            vec3 local = position;
            float theta=(vPhase-.5)*1.1;
            local.xy=mat2(cos(theta),sin(theta),-sin(theta),cos(theta))*local.xy;
            local.x += sway * uv.y;
            vec4 mvCenter = modelViewMatrix * instPos;
            float sx = length(vec3(instanceMatrix[0][0], instanceMatrix[0][1], instanceMatrix[0][2]));
            float sy = length(vec3(instanceMatrix[1][0], instanceMatrix[1][1], instanceMatrix[1][2]));
            mvCenter.xy += vec2(local.x * sx, local.y * sy) * smoothstep(.18,1.35,-mvCenter.z);
            vDepth = clamp((-mvCenter.z - 2.0) / 36.0, 0.0, 1.0);
            gl_Position = projectionMatrix * mvCenter;
          }
        `,fragmentShader:`
          uniform sampler2D uMap;
          uniform float uNight;
          uniform vec3 uGlowColor;
          uniform float uTime;
          varying vec2 vUv;
          varying float vPhase;
          varying float vDepth;
          void main() {
            vec4 texel = texture2D(uMap, vUv);
            if (texel.a < 0.16) discard;
            float lum = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
            vec3 dayCol = pow(texel.rgb,vec3(.70)) * vec3(1.12, 1.01, .95);
            float pulse = 0.88 + 0.14 * sin(uTime * 2.0 + vPhase * 12.0);
            vec3 nightCol = texel.rgb * 0.72 + uGlowColor * smoothstep(0.18, 0.92, lum) * 0.54 * pulse;
            nightCol = min(nightCol, vec3(1.04));
            vec3 col = mix(dayCol, nightCol, uNight);
            vec3 fogDay = vec3(0.68, 0.36, 0.30);
            vec3 fogNight = vec3(0.05, 0.07, 0.18);
            col = mix(col, mix(fogDay, fogNight, uNight), smoothstep(0.32, 1.0, vDepth) * 0.74);
            gl_FragColor = vec4(col, texel.a);
          }
        `,transparent:!0,depthWrite:!0,alphaTest:.16});we.push(Lt),Re.url&&(Re.count*=4);const pt=Re.count+ie[gt],bt=new zo(ue,Lt,pt);for(let kt=0;kt<pt;kt++){const Jt=kt/Re.count;let Tt=7.4-Math.pow(Jt,.85)*37.5+(Math.random()-.5)*1.3,Yt=(Math.random()*2-1)*(5.2+(10-Tt)*.77);if(kt>=Re.count){const Dr=(kt-Re.count)/ie[gt];Dr<.4?(Tt=-30-Math.random()*9,Yt=(Math.random()-.5)*82):Dr<.85?(Tt=8-Math.random()*38,Yt=(Math.random()<.5?-1:1)*(5.2+(10-Tt)*.77+Math.random()*9)):(Tt=8+Math.random()*11,Yt=(Math.random()-.5)*30,Tt<12&&Math.abs(Yt)<4&&(Yt+=Yt<0?-4:4))}Tt>4.2&&Math.abs(Yt)<.75&&(Yt=(Yt<0?-1:1)*(.75+Math.random()*2.4));const ei=Tt>4.2?.82:1,qi=Re.scale*(.68+Math.random()*.52)*ei,Ut=.55+Math.random()*1.05+gt%2*.12;$.push({x:Yt,y:Ut,z:Tt}),B.position.set(Yt,Ut,Tt),B.rotation.set(0,0,0),B.scale.set(qi,qi,1),B.updateMatrix(),bt.setMatrixAt(kt,B.matrix),B.position.set(Yt,Ut*.5,Tt),B.scale.set(1,Ut,1),B.updateMatrix(),re.setMatrixAt(fe++,B.matrix)}bt.instanceMatrix.needsUpdate=!0,_.add(bt)}),_.add(re);const Le=R4(_,$),Pe=new Ni;Pe.position.set(T.x,0,T.z),_.add(Pe);const Oe=new Oo([new Z(.03,-.05,-.22),new Z(-.04,.36,-.2),new Z(.02,.76,-.18),new Z(0,T.y-.42,-.18)]),Y=new Gc(Oe,18,.036,8,!1),it=new Di({color:"#1b4d2e",transparent:!0,opacity:1}),Ze=new $t(Y,it);Pe.add(Ze);const Ie=new ci(1.62,1.62),ye=new an({uniforms:{uMap:{value:q},uNight:{value:0},uTime:{value:0},uDive:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uNight;
        uniform float uTime;
        uniform float uDive;
        varying vec2 vUv;
        void main() {
          vec4 texel = texture2D(uMap, vUv);
          if (texel.a < 0.14) discard;
          float lum = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
          vec3 dayCol = texel.rgb * vec3(1.04, 0.94, 0.88);
          float pulse = 0.92 + 0.1 * sin(uTime * 1.9);
          vec3 glowTint = vec3(1.0, 0.24, 0.58);
          vec3 nightCol = texel.rgb * 0.82 + glowTint * smoothstep(0.14, 0.9, lum) * 0.55 * pulse;
          vec3 col = mix(dayCol, min(nightCol, vec3(1.08)), uNight);
          // Warm velvet crimson richness as lens enters the inner petals
          vec3 velvetInner = texel.rgb * vec3(1.12, 0.72, 0.85) + vec3(0.18, 0.01, 0.08) * (1.0 - lum);
          col = mix(col, velvetInner, smoothstep(0.15, 0.82, uDive));
          // Deepen seamlessly into the innermost velvet rose heart right at peak dive
          float centerDist = length(vUv - vec2(0.5));
          float spark = 1.-smoothstep(.06,.34,length(fract(gl_FragCoord.xy/6.)-.5));
          float grain = smoothstep(.12,.67,uDive);
          col = mix(col,col*(.65+spark*1.9),grain);
          float heartShade = smoothstep(0.65, 0.0, centerDist) * smoothstep(0.62, 1.0, uDive);
          col = mix(col, vec3(0.09, 0.014, 0.048), heartShade * 0.72);
          gl_FragColor = vec4(col, texel.a);
        }
      `,transparent:!0,depthWrite:!0,alphaTest:.14,side:Wn}),De=new $t(Ie,ye);De.position.set(0,T.y,0),Pe.add(De);const Ce=B4(),U=new cg({map:Ce,transparent:!0,opacity:0,depthWrite:!1,blending:Tr}),C=new l4(U);C.scale.set(13.5,13.5,1),C.position.set(13.5,4.5,-45),_.add(C);const ee=1350,he=new Float32Array(ee*3),le=new Float32Array(ee);for(let Re=0;Re<ee;Re++){const gt=(Math.random()-.5)*Math.PI*1.25,vt=.08+Math.random()*.72,Lt=64;he[Re*3]=Math.sin(gt)*Math.cos(vt)*Lt,he[Re*3+1]=Math.sin(vt)*Lt+2,he[Re*3+2]=-Math.cos(gt)*Math.cos(vt)*Lt,le[Re]=Math.random()*Math.PI*2}const pe=new gn;pe.setAttribute("position",new mn(he,3)),pe.setAttribute("aPhase",new mn(le,1));const Ue=new an({uniforms:{uTime:{value:0},uNight:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vTwinkle;
        void main() {
          vTwinkle = 0.42 + 0.58 * sin(uTime * 2.5 + aPhase * 5.0);
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = (2.1 + 1.9 * vTwinkle) * uPixelRatio;
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        uniform float uNight;
        varying float vTwinkle;
        void main() {
          float r = length(gl_PointCoord - vec2(0.5));
          if (r > 0.5) discard;
          float a = smoothstep(0.5, 0.0, r) * vTwinkle * smoothstep(0.24, 0.82, uNight);
          gl_FragColor = vec4(1.0, 0.98, 0.92, a);
        }
      `,transparent:!0,depthWrite:!1,blending:Tr});_.add(new Wo(pe,Ue));const Te=O4(),Ee=Te.length,Ye=new Float32Array(Ee*3),be=new Float32Array(Ee*3),je=[],tt=new Qe;for(let Re=0;Re<Ee;Re++){const gt=(Math.random()-.5)*24,vt=.8+Math.random()*3.6,Lt=-4-Math.random()*18;Ye[Re*3]=gt,Ye[Re*3+1]=vt,Ye[Re*3+2]=Lt,tt.set(Re%5===0?"#f9a8d4":Re%7===0?"#ddd6fe":"#fff3c4"),be[Re*3]=tt.r,be[Re*3+1]=tt.g,be[Re*3+2]=tt.b,je.push({wx:gt,wy:vt,wz:Lt,nx:Te[Re].nx,ny:Te[Re].ny,tz:-21.5+(Math.random()-.5)*.5,phase:Math.random()*Math.PI*2})}const Je=new gn;Je.setAttribute("position",new mn(Ye,3)),Je.setAttribute("color",new mn(be,3));const Ge=new an({uniforms:{uTime:{value:0},uNight:{value:0},uFade:{value:1},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
        varying vec3 vColor;
        uniform float uPixelRatio;
        uniform float uNight;
        void main() {
          vColor = color;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          float dist = max(2.0, -mv.z);
          gl_PointSize = clamp((126.0 / dist) * uPixelRatio * (0.7 + 0.5 * uNight), 2.8, 14.5);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        uniform float uNight;
        uniform float uFade;
        void main() {
          float r = length(gl_PointCoord - vec2(0.5));
          if (r > 0.5) discard;
          float glow = pow(1.0 - r * 2.0, 1.75);
          float alpha = glow * (0.25 + 0.75 * uNight) * uFade;
          gl_FragColor = vec4(vColor * 1.45, alpha);
        }
      `,transparent:!0,depthWrite:!1,blending:Tr,vertexColors:!0});_.add(new Wo(Je,Ge));const ot=f.current,rt=t.current,yt=r.current,Q=new Set;let Be=0,ve=null,Ae=null,Xe=0,qe=0,nt=!1,zt=0,Zt=0,st=0,Bt=0,At=0,ui=0,hn=0;const Zn=En.clamp,jn=Re=>Math.atan2(Math.sin(Re),Math.cos(Re));function Qn(){nt||(nt=!0,st<.01&&(zt=Nt.x,Zt=10),a.current.classList.add("walking"))}function _i(Re){if(Ae!==Re.pointerId)return;const gt=rt.getBoundingClientRect(),vt=gt.width*.34,Lt=Re.clientX-gt.left-gt.width/2,pt=Re.clientY-gt.top-gt.height/2,bt=Math.hypot(Lt,pt),kt=Zn((bt/vt-.1)/.9,0,1);Xe=Lt/Math.max(1,bt)*kt,qe=-pt/Math.max(1,bt)*kt,rt.firstChild.style.transform="translate("+Xe*vt+"px,"+-qe*vt+"px)",kt&&Qn()}function vn(Re){Re&&Ae!==Re.pointerId||(Ae=null,Xe=qe=0,rt.firstChild.style.transform="")}function Xi(){Q.clear(),vn(),ve=null}function di(){Xi(),nt=!1,Bt=0,a.current.classList.remove("walking")}const yi=[];function Kt(Re,gt,vt){Re.addEventListener(gt,vt),yi.push(()=>Re.removeEventListener(gt,vt))}Kt(rt,"pointerdown",Re=>{Ae!==null||s.crossing||(Ae=Re.pointerId,rt.setPointerCapture(Ae),_i(Re))}),Kt(rt,"pointermove",_i);for(const Re of["pointerup","pointercancel","lostpointercapture"])Kt(rt,Re,vn);Kt(yt,"click",di),Kt(window,"blur",Xi),Kt(document,"visibilitychange",Xi),Kt(window,"keydown",Re=>{if(s.sleep||s.crossing||Re.ctrlKey||Re.metaKey||Re.altKey)return;const gt=Re.key.toLowerCase();["z","w","s","a","q","d"].includes(gt)&&(Q.add(gt),Qn())}),Kt(window,"keyup",Re=>Q.delete(Re.key.toLowerCase())),Kt(ot,"pointerdown",Re=>{s.crossing||ve||(ot.setPointerCapture(Re.pointerId),ve={id:Re.pointerId,x:Re.clientX,y:Re.clientY,axis:null})}),Kt(ot,"pointermove",Re=>{if(!ve||ve.id!==Re.pointerId||s.crossing)return;const gt=Re.clientX-ve.x,vt=Re.clientY-ve.y;if(!ve.axis){if(Math.hypot(gt,vt)<6)return;ve.axis=Math.abs(gt)>Math.abs(vt)?"x":"y"}ve.axis==="x"?(Qn(),Bt=jn(Bt-gt/Math.min(650,E.clientWidth)*Math.PI*.85)):Re.pointerType==="mouse"&&(ot.scrollTop-=vt),ve.x=Re.clientX,ve.y=Re.clientY}),Kt(ot,"pointerup",Re=>{(ve==null?void 0:ve.id)===Re.pointerId&&!ve.axis&&!s.crossing&&Le.scatter(Re,A)}),Kt(ot,"lostpointercapture",Re=>{(ve==null?void 0:ve.id)===Re.pointerId&&(ve=null)});function Yi(){ot.scrollTop=(s.day||0)*(ot.scrollHeight-ot.clientHeight)}Yi();let Mi=0,cn=0,D=!1,se=50,_e=22.5,Me=9.8,oe=null;const Ve=()=>{if(!E)return;const Re=E.clientWidth,gt=E.clientHeight;if(Re<=0||gt<=0)return;A.aspect=Re/gt,se=Re<640?60:50,A.fov=se,A.updateProjectionMatrix();const vt=32*Math.tan(En.degToRad(se*.5))*A.aspect;_e=Math.min(22.5,Math.max(13.2,vt*1.66)),Me=_e*(360/920)*1.08,N.setPixelRatio(Math.min(window.devicePixelRatio||1,Math.min(1.5,Math.sqrt(78e4/(Re*gt))))),N.setSize(Re,gt);const Lt=D?Math.min(.84,Math.sqrt(295e3/(Re*gt))):N.getPixelRatio();b.setPixelRatio(Lt),b.setSize(Re,gt)},ke=()=>{Yi(),clearTimeout(oe),oe=setTimeout(Ve,140)};Ve(),window.addEventListener("resize",ke);const ut=new Qe("#9c5244"),lt=new Qe("#090d22"),Mt=new Qe("#142b12"),Et=new Qe("#050d14"),dt=new Qe("#1c5431"),It=new Qe("#09201b"),Nt=new Z,Ct=new Z,jt=new Z,St=new Z;let ht,Qt=0;const Ot=()=>{if(ht=requestAnimationFrame(Ot),s.sleep||document.hidden){cn=0;return}const Re=performance.now(),gt=cn?Re-cn:16;if(cn=Re,!D&&!s.crossing&&(Mi=gt>49?Mi+1:Math.max(0,Mi-1),Mi>=5&&(D=!0,Ve())),!s.crossing){const Ft=ot.scrollTop/Math.max(1,ot.scrollHeight-ot.clientHeight);s.day=Dc(Ft),s.current+=(.107+s.day*.096-s.current)*(1-Math.exp(-gt/120));const nn=Ft>.92?"yes":"no";ot.dataset.end!==nn&&(ot.dataset.end=nn)}const vt=s.current,Lt=Mr(vt,.06,.095,.274,.285);if(a.current&&(a.current.style.opacity=Lt.toFixed(3),a.current.style.visibility=Lt>.004?"visible":"hidden"),Lt<=.004)return;Qt+=.016;const pt=zc(vt,.068,.276),bt=$e(.19,.62,pt),kt=s.dive||0,Jt=Dc(pt/.68),Tt=Math.sin(Math.min(kt/.82,1)*Math.PI*.5),ei=$e(.32,1,kt);F.uniforms.uNight.value=bt,ne.uniforms.uTime.value=Qt,ne.uniforms.uNight.value=bt,Ue.uniforms.uTime.value=Qt,Ue.uniforms.uNight.value=bt,Ge.uniforms.uTime.value=Qt,Ge.uniforms.uNight.value=bt;const qi=$e(.02,.55,kt);Ge.uniforms.uFade.value=1-qi;for(let Ft=0;Ft<we.length;Ft++)we[Ft].uniforms.uTime.value=Qt,we[Ft].uniforms.uNight.value=bt;L.color.copy(ut).lerp(lt,bt),V.color.copy(Mt).lerp(Et,bt),it.color.copy(dt).lerp(It,bt),it.opacity=Math.max(0,1-Tt*1.4),Ze.visible=it.opacity>.01,R.strength=(.14+bt*.42)*(1-ei*.6),R.threshold=.84-bt*.34,C.position.y=3.2+bt*11.4,U.opacity=Math.max(0,Math.min(.95,(bt-.15)*2.1))*(1-Tt);const Ut=Math.sin(Qt*1.25)*.075*(1-Tt),Dr=Math.cos(Qt*.95)*.025*(1-Tt);De.position.set(Ut,T.y+Dr,0),ye.uniforms.uTime.value=Qt,ye.uniforms.uNight.value=bt,ye.uniforms.uDive.value=ei,W.getPoint(Jt,Nt),I.getPoint(Jt,Ct);const Ga=1-Tt,$i=Math.min(.09,gt/1e3);s.crossing&&nt&&di(),At+=jn(Bt-At)*(1-Math.exp(-$i*15));const Us=Xe+Number(Q.has("d"))-Number(Q.has("q")||Q.has("a")),Fs=qe+Number(Q.has("z")||Q.has("w"))-Number(Q.has("s")),Wa=nt?5.4/Math.max(1,Math.hypot(Us,Fs)):0,zs=1-Math.exp(-$i*10);ui+=((Us*Math.cos(At)+Fs*Math.sin(At))*Wa-ui)*zs,hn+=((Us*Math.sin(At)-Fs*Math.cos(At))*Wa-hn)*zs;const Os=zt,Ki=Zt;Zt=Zn(Zt+hn*$i,-27,10);const Fi=3.7+.72*(10-Zt);zt=Zn(zt+ui*$i,-Fi,Fi),nt&&(Be+=Math.hypot(zt-Os,Zt-Ki)),!s.crossing&&(Be>9||s.day>.71)&&Zv(e.current),st+=((nt?1:0)-st)*(1-Math.exp(-$i*(nt?3.4:2.6)));const Nn=st*(1-$e(0,.42,kt)),ss=Nt.x+Math.sin(Qt*.32)*.25*Ga,as=Nt.y+Math.sin(Qt*.45)*.06*Ga,Ji=Nt.z,Wc=En.lerp(Ji,T.z+2.35,Tt),Yo=En.lerp(Wc,T.z+.18,ei),os=En.lerp(as,T.y+.22,Tt),Zc=En.lerp(os,T.y,ei),qo=En.lerp(ss,T.x,Math.max(Tt,ei));if(jt.set(qo,Zc,Yo),St.set(En.lerp(Ct.x,T.x+Ut,Tt),En.lerp(Ct.y,T.y+Dr,Tt),En.lerp(Ct.z,T.z,Tt)),Nn>1e-4){const Ft=St.x-jt.x,nn=St.z-jt.z,Ei=Math.atan2(Ft,-nn),us=Ei+jn(At-Ei)*Nn,ks=En.lerp(Math.atan2(St.y-jt.y,Math.hypot(Ft,nn)),-.295,Nn);jt.x+=(zt-jt.x)*Nn,jt.z+=(Zt-jt.z)*Nn,jt.y+=(2.78-jt.y)*Nn,St.set(Math.sin(us),Math.tan(ks),-Math.cos(us)).add(jt)}A.position.copy(jt),De.scale.setScalar(1-Nn*(1-$e(.55,1.65,A.position.distanceTo(T)))),A.lookAt(St);const ls=se+Nn*10+ei*24;Math.abs(A.fov-ls)>.05&&(A.fov=ls,A.updateProjectionMatrix()),De.lookAt(A.position),De.rotateZ(ei*.44);const cs=$e(.36,.57,pt),Za=1-Math.exp(-gt/152),Si=Je.attributes.position.array;for(let Ft=0;Ft<Ee;Ft++){const nn=je[Ft],Ei=nn.wx+Math.sin(Qt*.9+nn.phase)*1.1,us=nn.wy+Math.cos(Qt*.75+nn.phase)*.65,ks=nn.wz+Math.sin(Qt*.6+nn.phase)*.8,ja=nn.nx*_e,Bs=6.9+nn.ny*Me+qi*4.5,Xa=Ei+(ja-Ei)*cs,$o=us+(Bs-us)*cs+Math.sin(Qt*2.2+nn.phase)*.06*cs,Qi=ks+(nn.tz-ks)*cs;Si[Ft*3]+=(Xa-Si[Ft*3])*Za,Si[Ft*3+1]+=($o-Si[Ft*3+1])*Za,Si[Ft*3+2]+=(Qi-Si[Ft*3+2])*Za}if(Je.attributes.position.needsUpdate=!0,c.current){const Ft=$e(.86,1,kt)*.4;c.current.style.opacity=Ft.toFixed(3)}if(d.current&&(d.current.style.opacity=(1-Tt).toFixed(3)),m.current){const Ft=1-$e(.31,.36,pt);m.current.style.opacity=Ft.toFixed(3),m.current.style.transform=`translateY(${((1-Ft)*16).toFixed(1)}px)`}if(p.current){const Ft=$e(.36,.39,pt);p.current.style.opacity=Ft.toFixed(3),p.current.style.transform=`translateY(${((1-Ft)*16).toFixed(1)}px)`}if(v.current){const Ft=Math.round(1147+bt*107),nn=String(Math.floor(Ft/60)).padStart(2,"0"),Ei=String(Ft%60).padStart(2,"0");v.current.textContent=`${nn}:${Ei}`}y.current&&g.current&&(y.current.style.opacity=bt>.5?"0":"1",g.current.style.opacity=bt>.5?"1":"0"),Le.update($i,bt,1-qi),b.render()};return Ot(),()=>{cancelAnimationFrame(ht),clearTimeout(oe),window.removeEventListener("resize",ke),yi.forEach(Re=>Re()),Le.dispose(),re.geometry.dispose(),re.material.dispose(),re.dispose(),ae.dispose(),ne.dispose(),F.dispose(),Ce.dispose(),U.dispose(),pe.dispose(),Ue.dispose(),Je.dispose(),Ge.dispose(),ue.dispose(),Y.dispose(),it.dispose(),Ie.dispose(),ye.dispose(),we.forEach(Re=>Re.dispose()),X.forEach(Re=>Re.dispose()),R.dispose(),b.dispose(),N.dispose(),N.domElement.parentNode===E&&E.removeChild(N.domElement)}},[s]),O.jsxs("div",{ref:a,className:"stage-layer",style:{zIndex:20,opacity:0,visibility:"hidden",pointerEvents:"none"},children:[O.jsx(jv,{node:e}),O.jsx("div",{className:"garden-scroll",tabIndex:0,"aria-label":"Fais défiler le jardin du jour à la nuit",ref:f,children:O.jsx("div",{})}),O.jsxs("div",{className:"sky-hint",children:["Fais défiler pour voir la nuit tomber ",O.jsx("span",{children:"↓"})]}),O.jsx("div",{ref:t,className:"garden-pad","aria-label":"Déplace le cercle pour marcher",role:"group",children:O.jsx("i",{})}),O.jsxs("div",{className:"walk-tip",children:["Déplace le cercle pour marcher",O.jsx("br",{}),"Glisse de côté pour tourner"]}),O.jsx("button",{ref:r,className:"garden-home","aria-label":"Retrouver la vue de départ",children:O.jsx("svg",{width:"23",height:"23",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:O.jsx("path",{d:"M3 5v6h6M3 11a9 9 0 1 1 2 7"})})}),O.jsx("div",{ref:l,className:"meadow",style:{position:"absolute",inset:0,width:"100%",height:"100%"}}),O.jsx("div",{style:{position:"absolute",bottom:0,left:0,right:0,height:"36vh",background:"linear-gradient(180deg, rgba(8, 6, 16, 0) 0%, rgba(8, 6, 16, 0.54) 62%, rgba(8, 6, 16, 0.78) 100%)",zIndex:8}}),O.jsxs("div",{ref:d,style:{position:"absolute",top:"calc(1rem + env(safe-area-inset-top, 0px))",left:"calc(1.1rem + env(safe-area-inset-left, 0px))",zIndex:12,display:"inline-flex",alignItems:"center",gap:"0.5rem",padding:"0.42rem 0.88rem",borderRadius:"999px",background:"rgba(10, 10, 24, 0.44)",border:"1px solid rgba(255, 255, 255, 0.14)",backdropFilter:"blur(14px)",WebkitBackdropFilter:"blur(14px)",fontSize:"0.78rem",letterSpacing:"0.1em",color:"#fff6eb"},children:[O.jsxs("span",{style:{position:"relative",width:15,height:15,display:"inline-flex"},children:[O.jsx("span",{ref:y,style:{position:"absolute",inset:0,transition:"opacity 0.4s ease"},children:O.jsx(Ov,{size:15,weight:"light",color:"#fbbf24"})}),O.jsx("span",{ref:g,style:{position:"absolute",inset:0,opacity:0,transition:"opacity 0.4s ease"},children:O.jsx(Iv,{size:15,weight:"light",color:"#c4b5fd"})})]}),O.jsx("span",{ref:v,style:{fontVariantNumeric:"tabular-nums"},children:"19:07"})]}),O.jsxs("div",{className:"garden-caption-dock",children:[O.jsx("div",{ref:m,style:{position:"absolute",inset:0,opacity:0},children:O.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.85rem, 4.4vw, 3.35rem)",color:"#fffaf4",textShadow:"0 8px 30px rgba(10, 4, 14, 0.72)"},children:["Tu m’as dit que ",O.jsx("span",{style:{fontStyle:"italic"},children:"les fleurs finissent par faner…"})]})}),O.jsx("div",{ref:p,style:{position:"absolute",inset:0,opacity:0},children:O.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.85rem, 4.4vw, 3.35rem)",color:"#fff8f2",textShadow:"0 8px 30px rgba(8, 6, 20, 0.8)"},children:["Alors je t’ai fait ce jardin"," ",O.jsx("span",{style:{fontStyle:"italic",color:"#f9b8d4"},children:"qui ne fane jamais."})]})})]}),O.jsx("div",{ref:c,style:{position:"absolute",inset:0,zIndex:18,opacity:0,pointerEvents:"none",background:"radial-gradient(ellipse at 50% 48%, rgb(34, 6, 20) 0%, rgb(16, 3, 12) 56%, rgb(9, 2, 8) 100%)"}})]})}const tf=[{id:"multicolore",label:"Multicolore",accent:"#ff4da6",aura:"rgba(225, 36, 112, 0.28)",wrapDark:"#78465a",wrapMid:"#bd7f96",wrapLight:"#f6d8e3",ribbon:"#f5eaf0",roses:[{shadow:"#4c0520",mid:"#df1c62",edge:"#ffb8d4"},{shadow:"#6b3a44",mid:"#c98896",edge:"#f7dde2"},{shadow:"#6c493a",mid:"#d9b59c",edge:"#fff3e6"},{shadow:"#5b0c2e",mid:"#ea3b7d",edge:"#ffd1e3"},{shadow:"#683430",mid:"#e2887d",edge:"#fde4da"},{shadow:"#541446",mid:"#c45ca8",edge:"#f8d8f0"}],lilies:[{throat:"#d6e36a",core:"#c7166e",mid:"#ec569d",edge:"#fff8fb",spot:"#520328"},{throat:"#d9e572",core:"#b61a6b",mid:"#e84c96",edge:"#ffffff",spot:"#4c0524"},{throat:"#d4e16c",core:"#93279c",mid:"#d16be2",edge:"#fdf5ff",spot:"#42084d"}]},{id:"rose-velours",label:"Velours",accent:"#ff2e7e",aura:"rgba(244, 36, 116, 0.34)",wrapDark:"#6b5e66",wrapMid:"#a899a2",wrapLight:"#ede4e9",ribbon:"#f7f2f5",roses:[{shadow:"#4e0320",mid:"#e51666",edge:"#ffb5d4"},{shadow:"#63062b",mid:"#f42c7c",edge:"#ffd2e6"},{shadow:"#45021b",mid:"#c91254",edge:"#fca5c6"},{shadow:"#680d33",mid:"#f24b8e",edge:"#ffe0ed"}],lilies:[{throat:"#dbe478",core:"#c4125e",mid:"#f23c8c",edge:"#fff2f8",spot:"#4c0519"},{throat:"#dbe478",core:"#a81052",mid:"#eb3885",edge:"#ffffff",spot:"#500724"}]},{id:"orchidee",label:"Orchidée",accent:"#c084fc",aura:"rgba(168, 85, 247, 0.28)",wrapDark:"#55406b",wrapMid:"#9174b0",wrapLight:"#e6dcf7",ribbon:"#f5f0fc",roses:[{shadow:"#3b0a66",mid:"#9333ea",edge:"#f3d6ff"},{shadow:"#58116e",mid:"#c048e8",edge:"#fae8ff"},{shadow:"#4c1d95",mid:"#a855f7",edge:"#ede9fe"},{shadow:"#6b165c",mid:"#e858c8",edge:"#fdf2f8"}],lilies:[{throat:"#e5e87a",core:"#6b21a8",mid:"#c084fc",edge:"#ffffff",spot:"#3b0764"},{throat:"#e5e87a",core:"#86198f",mid:"#e879f9",edge:"#fdf4ff",spot:"#4a044e"}]},{id:"nacre",label:"Nacré",accent:"#fbbf24",aura:"rgba(245, 188, 108, 0.24)",wrapDark:"#705e4c",wrapMid:"#b59d84",wrapLight:"#f7ecdd",ribbon:"#fffaf0",roses:[{shadow:"#724d2c",mid:"#e2c49e",edge:"#fffdf7"},{shadow:"#6b3e30",mid:"#e8a898",edge:"#fff4ee"},{shadow:"#7d5d32",mid:"#f0d5a4",edge:"#ffffff"}],lilies:[{throat:"#e8de78",core:"#c97b84",mid:"#f3c1c8",edge:"#ffffff",spot:"#7a2e3a"},{throat:"#e8de78",core:"#b8883b",mid:"#f5d9a6",edge:"#fffdf7",spot:"#6e4814"}]}];function H4(s){const e=Math.sin(s*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function G4(){const s=[".",":",",",";","-","+","r","o","s","e","j","a","d","m","M","#"],t=document.createElement("canvas");t.width=64*s.length,t.height=64;const r=t.getContext("2d");r.clearRect(0,0,t.width,t.height),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.font='700 50px ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace',s.forEach((l,c)=>{r.fillText(l,c*64+64*.5,64*.54)});const a=new rs(t);return a.minFilter=Kn,a.magFilter=Kn,a.needsUpdate=!0,{tex:a,count:s.length}}function Xm(s){const e=[],t=[],r=[],a=[],l=[],c=[],d=[],f=[],m=[],p=new Qe,v=new Qe,y=new Qe,g=new Qe,E=new Qe,w=new Qe,x=new Z,_=new Z,L=new Z,A=(q,z,j,we,X,ie,ge,re,$)=>{const fe=e.length/3,ue=X+1,Le=ie+1;for(let Pe=0;Pe<Le;Pe++)for(let Oe=0;Oe<ue;Oe++){const Y=Pe*ue+Oe,it=q[Y],Ze=q[Pe*ue+Math.max(0,Oe-1)],Ie=q[Pe*ue+Math.min(X,Oe+1)],ye=q[Math.max(0,Pe-1)*ue+Oe],De=q[Math.min(ie,Pe+1)*ue+Oe];x.subVectors(Ie,Ze),_.subVectors(De,ye),L.crossVectors(x,_),L.lengthSq()<1e-10?L.set(0,1,0):L.normalize(),e.push(it.x,it.y,it.z),t.push(L.x,L.y,L.z);const Ce=z[Y];r.push(Ce.r,Ce.g,Ce.b);const U=j[Y];a.push(U.x,U.y),l.push(we[Y]),c.push(ge),d.push(re),f.push($.x,$.y,$.z)}for(let Pe=0;Pe<ie;Pe++)for(let Oe=0;Oe<X;Oe++){const Y=fe+Pe*ue+Oe,it=Y+1,Ze=Y+ue,Ie=Ze+1;m.push(Y,it,Ie,Y,Ie,Ze)}},T=(q,z)=>{const j=q.clone().normalize(),we=Math.abs(j.y)>.92?new Z(1,0,0):new Z(0,1,0),X=new Z().crossVectors(we,j).normalize(),ie=new Z().crossVectors(j,X).normalize(),ge=Math.cos(z),re=Math.sin(z),$=X.clone().multiplyScalar(ge).addScaledVector(ie,re),fe=ie.clone().multiplyScalar(ge).addScaledVector(X,-re);return{rx:$,up:j,rz:fe}},W=(q,z,j,we,X)=>new Z(we.x+X.rx.x*q+X.up.x*z+X.rz.x*j,we.y+X.rx.y*q+X.up.y*z+X.rz.y*j,we.z+X.rx.z*q+X.up.z*z+X.rz.z*j),I=(q,z,j,we,X,ie)=>{const ge=T(z,we);v.set(X.shadow),y.set(X.mid),g.set(X.edge);const re=19,$=2.399963229728653;for(let fe=0;fe<re;fe++){const ue=fe/(re-1),Le=j*(.95+.22*ue),Pe=1.35-.5*ue,Oe=En.degToRad(5+62*Math.pow(ue,1.15)),Y=7,it=7,Ze=[],Ie=[],ye=[],De=[];for(let Ce=0;Ce<=it;Ce++){const U=Ce/it,C=.25+U*.75,ee=.55*ue*$e(.62,1,C);for(let he=0;he<=Y;he++){const le=he/Y*2-1,pe=1-.2*Math.pow(Math.abs(le),2.6);let Ue=(.035+.11*ue)*j+Le*C*pe*Math.sin(Oe)*.8+.11*ee*j;Ue+=.03*le*(1-.4*ue)*j;const Te=Le*C*pe*Math.cos(Oe)*(1-.12*ue)-.09*ee*j+.06*(1-ue)*j,Ee=$*fe+le*Pe*.54;Ze.push(W(Ue*Math.cos(Ee),Te,Ue*Math.sin(Ee),q,ge));const Ye=$e(.32,1,C)*(.76+.24*ue)+.06*Math.sin(fe*2.1);p.copy(v).lerp(y,Math.max(0,Math.min(1,Ye*1.12))),p.lerp(g,Math.pow(U,1.9)*(.48+.44*ue)),Ie.push(p.clone()),ye.push(new We(he/Y,U)),De.push(.34+.66*Math.min(1,U*.65+ue*.45))}}A(Ze,Ie,ye,De,Y,it,0,ie+ue*.1,q)}},k=(q,z,j,we,X,ie)=>{const ge=T(z,we);v.set(X.throat),y.set(X.core),g.set(X.mid),E.set(X.edge),w.set(X.spot);for(let ue=0;ue<6;ue++){const Le=ue%2===0,Pe=ue/6*Math.PI*2,Oe=j*(Le?1.08:1),Y=j*(Le?.38:.31),it=10,Ze=12,Ie=[],ye=[],De=[],Ce=[],U=Math.cos(Pe),C=Math.sin(Pe);for(let ee=0;ee<=Ze;ee++){const he=ee/Ze,le=Math.sin(Math.pow(he,.72)*Math.PI)*(.28+.86*Math.pow(he,.35)),pe=Math.pow(he,.92)*Oe,Ue=(Math.sin(he*Math.PI*.78)*.46-Math.pow(Math.max(0,he-.56)/.44,2)*.38)*j+(Le?.04:-.02)*j;for(let Te=0;Te<=it;Te++){const Ee=Te/it*2-1,Ye=Ee*le*Y,be=(Math.abs(Ee)*.085-(1-Ee*Ee)*.03)*j*Math.sin(he*Math.PI),je=Math.sin(he*14+ue*2.1)*.024*j*Math.pow(Math.abs(Ee),1.8)*Math.sin(he*Math.PI);Ie.push(W(U*pe-C*Ye,Ue+be+je,C*pe+U*Ye,q,ge));const tt=$e(.4,.88,Math.abs(Ee))*.92+$e(.84,1,he)*.65;p.copy(y).lerp(g,$e(.14,.76,he));const Je=1-$e(.04,.28,he);p.lerp(v,Je*(1-Math.abs(Ee)*.35)),p.lerp(E,Math.min(1,tt)),he>.15&&he<.68&&Math.abs(Ee)<.55&&H4(ue*97+ee*31+Te*17)>.74&&p.lerp(w,.82),ye.push(p.clone()),De.push(new We(Te/it,he)),Ce.push(.48+.52*Math.min(1,he*.8+Math.abs(Ee)*.35))}}A(Ie,ye,De,Ce,it,Ze,1,ie+.06,q)}const re=new Qe("#c2410c"),$=new Qe("#fb923c"),fe=new Qe("#ecfccb");for(let ue=0;ue<6;ue++){const Le=ue/6*Math.PI*2+.52,Pe=Math.cos(Le),Oe=Math.sin(Le),Y=[],it=[],Ze=[],Ie=[];for(let ye=0;ye<=6;ye++){const De=ye/6,Ce=(.04+De*.36)*j,U=(.06+Math.sin(De*Math.PI*.62)*.44)*j,C=(De>.74?.056:.016)*j;for(let ee=0;ee<=3;ee++){const he=ee/3*Math.PI*2;Y.push(W(Pe*Ce+Math.cos(he)*C,U,Oe*Ce+Math.sin(he)*C,q,ge)),p.copy(De>.74?De>.88?$:re:fe),it.push(p.clone()),Ze.push(new We(ee/3,De)),Ie.push(.9)}}A(Y,it,Ze,Ie,3,6,1,ie+.08,q)}},N=(q,z,j,we,X,ie)=>{const ge=T(z,X),re=new Qe("#0c331c"),$=new Qe("#1f6b3f"),fe=new Qe("#429c64"),ue=4,Le=7,Pe=[],Oe=[],Y=[],it=[];for(let Ze=0;Ze<=Le;Ze++){const Ie=Ze/Le,ye=Math.sin(Math.pow(Ie,.75)*Math.PI)*we,De=Math.sin(Ie*Math.PI*.72)*j*.36-Ie*Ie*j*.18;for(let Ce=0;Ce<=ue;Ce++){const U=Ce/ue*2-1;Pe.push(W(U*ye,De+Math.abs(U)*.05*j,Ie*j,q,ge)),p.copy(re).lerp($,.28+Ie*.62),(Math.abs(U)<.25||Ie>.8)&&p.lerp(fe,.38),Oe.push(p.clone()),Y.push(new We(Ce/ue,Ie)),it.push(.45+.55*Ie)}}A(Pe,Oe,Y,it,ue,Le,2,ie,q)},b=new Z(0,.68,0);[[0,.96,.28,1.12,.86,0],[-.56,.78,.32,1.14,.7,.16],[.56,.78,.32,1.14,.7,.19],[0,.58,.81,1.18,.68,.22],[-.46,.52,.72,1.2,.66,.26],[.46,.52,.72,1.2,.66,.29],[-.84,.48,.24,1.22,.68,.33],[.84,.48,.24,1.22,.68,.36],[-.24,.86,.45,1.14,.62,.24],[.24,.86,.45,1.14,.62,.27],[-.46,.78,-.42,1.14,.68,.31],[.46,.78,-.42,1.14,.68,.34],[0,.74,-.68,1.16,.68,.38],[-.78,.48,-.4,1.22,.64,.41],[.78,.48,-.4,1.22,.64,.44],[0,.42,-.9,1.2,.64,.46],[-.92,.34,-.1,1.22,.62,.48],[.92,.34,-.1,1.22,.62,.5]].forEach(([q,z,j,we,X,ie],ge)=>{const re=new Z(q,z,j).normalize(),$=b.clone().addScaledVector(re,we);I($,re,X,ge*1.17,s.roses[ge%s.roses.length],ie)}),[[-.32,.64,.7,1.26,.88,.24],[.36,.68,.64,1.26,.88,.28],[-.86,.56,.16,1.28,.84,.34],[.86,.54,.2,1.28,.84,.38],[0,.9,-.32,1.24,.82,.42],[-.56,.64,-.52,1.26,.8,.46],[.56,.64,-.52,1.26,.8,.49]].forEach(([q,z,j,we,X,ie],ge)=>{const re=new Z(q,z,j).normalize(),$=b.clone().addScaledVector(re,we);k($,re,X,ge*.94+.4,s.lilies[ge%s.lilies.length],ie)});for(let q=0;q<34;q++){const z=q/34*Math.PI*2+q%2*.09,j=q%2===0,we=j?1.12:.88,X=j?.72:.98,ie=new Z(Math.cos(z)*we,X,Math.sin(z)*we),ge=new Z(Math.cos(z)*.78,j?.46:.78,Math.sin(z)*.78).normalize();N(ie,ge,j?1.05:.78,j?.32:.25,z+Math.PI*.5,.08+q/34*.16)}const V=new Qe(s.wrapDark),H=new Qe(s.wrapMid),J=new Qe(s.wrapLight),ae=new Z(0,-.82,0);for(let q=0;q<2;q++){const X=q*.52,ie=[],ge=[],re=[],$=[];for(let fe=0;fe<=24;fe++){const ue=fe/24;for(let Le=0;Le<=84;Le++){const Pe=Le/84,Oe=Pe*Math.PI*2,Y=(Oe/(Math.PI*2)*5+X)%1,it=Math.abs(Y*2-1),Ze=Math.sin(Oe*5*3+1.4*q)*.55+Math.sin(Oe*5*5+2)*.28;let Ie,ye;if(ue<.32){const Ce=ue/.32;Ie=En.lerp(.76,.28,Math.pow(Ce,.85))+q*.03,ye=En.lerp(-1.82,-.84,Ce),Ie*=1+.06*Ze*(1-Ce*.7)}else{const Ce=(ue-.32)/.68,U=Math.pow(it,1.35)*(.24+q*.05)*Math.pow(Ce,1.25);Ie=.28+Math.pow(Ce,1.06)*(1.56+q*.08)+U*.35,Ie*=1+.05*Ze*$e(.08,.5,Ce),ye=-.84+Ce*(1.68-q*.12)+U*.66}ie.push(new Z(Math.cos(Oe)*Ie,ye,Math.sin(Oe)*Ie));const De=.54+.18*Ze+.3*$e(.3,1,ue)-.14*q;p.copy(V).lerp(H,Math.max(0,Math.min(1,De))),p.lerp(J,$e(.74,1,ue)*.68+$e(.95,1,ue)*.35),ge.push(p.clone()),re.push(new We(Pe*4,ue)),$.push(ue<.36?.58+.35*(1-ue/.36):.52+.48*$e(.32,.95,ue))}}A(ie,ge,re,$,84,24,3,.06+q*.04,ae)}const ne=new Qe(s.wrapMid).lerp(new Qe(s.ribbon),.45),ce=new Qe(s.ribbon),B=new Z(0,-.86,.34);{const j=[],we=[],X=[],ie=[];for(let ge=0;ge<=6;ge++){const re=ge/6,$=-.94+re*.17,fe=Math.sin(re*Math.PI)*.032;for(let ue=0;ue<=44;ue++){const Le=ue/44*Math.PI*2,Pe=.33+fe;j.push(new Z(Math.cos(Le)*Pe,$,Math.sin(Le)*Pe)),p.copy(ne).lerp(ce,.52+.44*Math.sin(re*Math.PI)),we.push(p.clone()),X.push(new We(ue/44,re)),ie.push(.92)}}A(j,we,X,ie,44,6,4,.1,B)}{const j=[],we=[],X=[],ie=[];for(let ge=0;ge<=10;ge++){const re=ge/10*Math.PI;for(let $=0;$<=16;$++){const fe=$/16*Math.PI*2;j.push(new Z(Math.sin(re)*Math.cos(fe)*.13,-.86+Math.cos(re)*.12,.35+Math.sin(re)*Math.sin(fe)*.09)),p.copy(ne).lerp(ce,.65+.32*Math.sin(re)),we.push(p.clone()),X.push(new We($/16,ge/10)),ie.push(.96)}}A(j,we,X,ie,16,10,4,.12,B)}for(const q of[-1,1]){const we=[],X=[],ie=[],ge=[];for(let re=0;re<=6;re++){const $=(re/6-.5)*.24;for(let fe=0;fe<=28;fe++){const ue=fe/28*Math.PI*2,Le=q*(.05+Math.sin(ue*.5)*.64),Pe=-.84+Math.sin(ue)*.23+$*Math.cos(ue*.5),Oe=.38+Math.sin(ue*.5)*.22+Math.cos(ue)*.08+Math.abs($)*.18;we.push(new Z(Le,Pe,Oe)),p.copy(ne).lerp(ce,.48+.48*Math.sin(ue*.5)),X.push(p.clone()),ie.push(new We(fe/28,re/6)),ge.push(.75+.25*Math.sin(ue*.5))}}A(we,X,ie,ge,28,6,4,.13,B)}for(const q of[-1,1]){const we=[],X=[],ie=[],ge=[];for(let re=0;re<=20;re++){const $=re/20,fe=q*(.07+$*.48+Math.sin($*4.2)*.04),ue=-.92-$*1.02,Le=.41+Math.sin($*3.4)*.08+$*.12,Pe=.095+$*.04;for(let Oe=0;Oe<=5;Oe++){const Y=Oe/5*2-1,it=$>.92?(1-Math.abs(Y))*.065:0;we.push(new Z(fe+Y*Pe,ue+it,Le+Math.abs(Y)*.015)),p.copy(ne).lerp(ce,.66+.26*Math.cos($*3)-Math.abs(Y)*.1),X.push(p.clone()),ie.push(new We(Oe/5,$)),ge.push(.88)}}A(we,X,ie,ge,5,20,4,.14,B)}const de=new gn;return de.setAttribute("position",new Vt(e,3)),de.setAttribute("normal",new Vt(t,3)),de.setAttribute("color",new Vt(r,3)),de.setAttribute("uv",new Vt(a,2)),de.setAttribute("aAo",new Vt(l,1)),de.setAttribute("aMatType",new Vt(c,1)),de.setAttribute("aBloomOrder",new Vt(d,1)),de.setAttribute("aAnchor",new Vt(f,3)),de.setIndex(m),de}function W4(){const s=document.createElement("canvas");s.width=512,s.height=210;const e=s.getContext("2d");e.fillStyle="#14050c",e.fillRect(0,0,512,210),e.strokeStyle="rgba(255, 224, 236, 0.72)",e.lineWidth=4,e.strokeRect(12,12,488,186),e.beginPath(),e.arc(48,105,11,0,Math.PI*2),e.strokeStyle="#f5d093",e.lineWidth=4,e.stroke(),e.fillStyle="#fff5f8",e.font='italic 500 58px "Playfair Display", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.fillText("pour Jade",284,108);const t=new rs(s);return t.colorSpace=_n,t.anisotropy=8,t}function Z4(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256);const t=e.createRadialGradient(34,128,12,130,108,215);t.addColorStop(0,"#e0f2fe"),t.addColorStop(.28,"#38bdf8"),t.addColorStop(.68,"#0284c7"),t.addColorStop(.9,"#1e3a8a"),t.addColorStop(1,"#0c1633"),e.beginPath(),e.moveTo(8,128),e.bezierCurveTo(40,22,222,14,240,82),e.bezierCurveTo(248,118,180,145,8,138),e.closePath(),e.fillStyle=t,e.fill(),e.beginPath(),e.moveTo(8,134),e.bezierCurveTo(135,134,210,162,182,218),e.bezierCurveTo(148,252,48,238,8,148),e.closePath(),e.fillStyle=t,e.fill();const r=new rs(s);return r.colorSpace=_n,r}function j4(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d");e.clearRect(0,0,64,64);const t=e.createRadialGradient(32,28,4,32,32,28);t.addColorStop(0,"rgba(255,255,255,0.95)"),t.addColorStop(.65,"rgba(255,255,255,0.65)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.beginPath(),e.ellipse(32,32,26,17,0,0,Math.PI*2),e.fill();const r=new rs(s);return r.colorSpace=_n,r}function X4({progressRef:s}){const e=S.useRef(null),t=S.useRef(null),r=S.useRef(0),[a,l]=S.useState(0),c=tf[a],d=S.useRef(null),f=S.useRef(null),m=S.useRef(null),p=S.useRef(null),v=S.useRef(null);return S.useEffect(()=>{const y=t.current;if(!y)return;let g=y.clientWidth,E=y.clientHeight,w=Math.min(window.devicePixelRatio||1,Math.min(1.65,Math.sqrt(125e4/(g*E))));const x=new oh({antialias:!0,alpha:!0,powerPreference:"high-performance"});x.setPixelRatio(w),x.setSize(g,E),x.setClearColor(0,0),x.autoClear=!1,x.toneMapping=Oc,x.toneMappingExposure=1.1,y.appendChild(x.domElement);const _=new Ui(Math.max(1,Math.floor(g*w)),Math.max(1,Math.floor(E*w)),{minFilter:Kn,magFilter:Kn,format:Ii}),L=new Fo,A=new li(40,g/E,.08,100);let T=Math.max(E<645&&g<E?12.4:10.8,6.35*E/g);A.position.set(0,.42,T);const W=new Ni;W.position.set(0,-.22,0),L.add(W);const I=new an({uniforms:{uTime:{value:0},uBloom:{value:.25},uScatter:{value:0}},vertexShader:`
        attribute float aAo;
        attribute float aMatType;
        attribute float aBloomOrder;
        attribute vec3 aAnchor;
        varying vec3 vColor;
        varying vec3 vWorldNormal;
        varying vec3 vViewDir;
        varying vec2 vUv;
        varying float vAo;
        varying float vMatType;

        uniform float uTime;
        uniform float uBloom;
        uniform float uScatter;

        float hashDummy(float n) {
          return fract(sin(n * 91.3) * 43758.5453) * 1.6;
        }

        void main() {
          vColor = color;
          vUv = uv;
          vAo = aAo;
          vMatType = aMatType;

          float reveal = smoothstep(aBloomOrder, aBloomOrder + 0.18, uBloom);
          float easeOut = 1.0 - pow(1.0 - reveal, 3.0);
          vec3 rel = position - aAnchor;
          vec3 pos = aAnchor + rel * mix(0.001, 1.0, easeOut);

          float breath = sin(uTime * 1.45 + position.x * 1.6 + position.z * 1.6) * 0.014;
          pos.y += breath * smoothstep(-0.8, 1.8, position.y);

          float sc = uScatter * uScatter;
          if (sc > 0.001) {
            float ang = atan(position.z, position.x) + sc * 1.8;
            float lift = sc * (2.4 + hashDummy(position.x + position.y));
            pos += vec3(cos(ang) * sc * 3.8, lift, sin(ang) * sc * 3.8);
          }

          vec4 worldPos = modelMatrix * vec4(pos, 1.0);
          vWorldNormal = normalize(mat3(modelMatrix) * normal);
          vViewDir = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying vec3 vWorldNormal;
        varying vec3 vViewDir;
        varying vec2 vUv;
        varying float vAo;
        varying float vMatType;
        uniform float uScatter;

        void main() {
          vec3 N = normalize(gl_FrontFacing ? vWorldNormal : -vWorldNormal);
          vec3 V = normalize(vViewDir);

          vec3 keyL = normalize(vec3(0.45, 0.85, 0.65));
          vec3 fillL = normalize(vec3(-0.68, 0.28, 0.45));
          vec3 rimL = normalize(vec3(0.0, 0.58, -0.82));

          float diffKey = dot(N, keyL) * 0.5 + 0.5;
          float diffFill = max(0.0, dot(N, fillL)) * 0.36;
          float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.2);
          float backRim = pow(max(0.0, dot(N, rimL)), 2.0) * 0.32;

          vec3 rimColor = vColor * 1.3 + vec3(0.16, 0.05, 0.12);
          vec3 spec = vec3(0.0);

          if (vMatType < 0.5) {
            spec = rimColor * fresnel * 0.42;
          } else if (vMatType < 1.5) {
            vec3 H = normalize(keyL + V);
            spec = vec3(1.0, 0.96, 0.99) * pow(max(0.0, dot(N, H)), 20.0) * 0.25 + rimColor * fresnel * 0.3;
          } else if (vMatType < 2.5) {
            spec = vec3(0.35, 0.78, 0.52) * fresnel * 0.24;
          } else if (vMatType < 3.5) {
            spec = vec3(1.0, 0.9, 0.94) * fresnel * 0.26;
          } else {
            vec3 H = normalize(keyL + V);
            spec = vec3(1.0, 0.97, 1.0) * pow(max(0.0, dot(N, H)), 24.0) * 0.45 + vec3(1.0) * fresnel * 0.3;
          }

          float lightAmt = 0.34 + diffKey * 0.72 + diffFill + backRim;
          float aoShade = mix(0.42, 1.08, vAo);
          vec3 col = vColor * lightAmt * aoShade + spec;

          float alpha = 1.0 - smoothstep(0.58, 0.96, uScatter);
          if (alpha < 0.01) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,vertexColors:!0,side:Wn,transparent:!0}),k=Xm(tf[0]),N=new $t(k,I);d.current=N,W.add(N);const b=new Ni,R=Z4(),F=new Di({map:R,transparent:!0,side:Wn,depthWrite:!1}),V=new ci(.64,.64);V.translate(.32,0,0);const H=new ci(.64,.64);H.scale(-1,1,1),H.translate(-.32,0,0);const J=new $t(V,F),ae=new $t(H,F),ne=new fh(.026,.26,4,8),ce=new Di({color:"#0c1631"}),B=new $t(ne,ce);B.rotation.x=Math.PI*.5,b.add(J,ae,B),W.add(b);const{tex:de,count:q}=G4(),z=new Fo,j=new sh(-1,1,1,-1,0,1),we=new an({uniforms:{tScene:{value:_.texture},tAtlas:{value:de},uResolution:{value:new We(g*w,E*w)},uCellSize:{value:(g<768?5.2:6.2)*w},uGlyphCount:{value:q}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tScene;
        uniform sampler2D tAtlas;
        uniform vec2 uResolution;
        uniform float uCellSize;
        uniform float uGlyphCount;
        varying vec2 vUv;

        void main() {
          vec2 pixel = vUv * uResolution;
          vec2 cellIdx = floor(pixel / uCellSize);
          vec2 cellUv = fract(pixel / uCellSize);
          vec2 sampleUv = (cellIdx + 0.5) * uCellSize / uResolution;

          vec4 src = texture2D(tScene, sampleUv);
          if (src.a < 0.04) discard;

          float lum = clamp(dot(src.rgb, vec3(0.299, 0.587, 0.114)), 0.0, 1.0);
          // Slight subtle per-cell hash jitter so adjacent glyphs feel organically woven like real code/ASCII!
          float jitter = fract(sin(dot(cellIdx, vec2(12.9898, 78.233))) * 43758.5453);
          float gFloat = clamp(pow(lum, 0.78) * (uGlyphCount - 1.0) + (jitter - 0.5) * 1.4, 1.0, uGlyphCount - 1.0);
          float gIdx = floor(gFloat);

          vec2 atlasUv = vec2((gIdx + cellUv.x) / uGlyphCount, cellUv.y);
          float glyphMask = texture2D(tAtlas, atlasUv).a;

          // Rich dark surface fill behind every luminous micro-glyph -> ZERO holes, crisp luminous characters!
          vec3 darkBase = src.rgb * 0.42;
          vec3 litGlyph = min(vec3(1.18), src.rgb * (1.28 + lum * 0.35));
          vec3 finalCol = mix(darkBase, litGlyph, smoothstep(0.12, 0.78, glyphMask));

          gl_FragColor = vec4(finalCol, src.a);
        }
      `,transparent:!0,depthTest:!1,depthWrite:!1}),X=new ci(2,2);z.add(new $t(X,we));const ie=new Fo,ge=new Ni;ge.position.copy(W.position),ie.add(ge);const re=new Ni;re.position.set(.32,-.92,.52),ge.add(re);const $=new Hc(.0055,.0055,.44,6),fe=new Di({color:"#f3dce6",transparent:!0,opacity:.85}),ue=new $t($,fe);ue.position.set(.16,-.17,.02),ue.rotation.z=.65,re.add(ue);const Le=W4(),Pe=new ci(.92,.38),Oe=new Di({map:Le,side:Rr,transparent:!0,opacity:.96}),Y=new $t(Pe,Oe);Y.position.set(.56,-.42,.064),Y.rotation.z=-.32;const it=new $t(Pe,Oe);it.position.set(.56,-.42,.056),it.rotation.set(0,Math.PI,.32),re.add(Y,it);const Ze=54,Ie=j4(),ye=new ci(.18,.12),De=new Di({map:Ie,color:"#ff96c4",side:Wn,transparent:!0,opacity:.58,depthWrite:!1}),Ce=new zo(ye,De,Ze),U=[],C=new Qe,ee=["#ff5ca0","#fda4af","#f472b6","#fbcfe8","#f43f5e"];for(let st=0;st<Ze;st++){const Bt=Math.random()*Math.PI*2,At=2+Math.random()*2.8,ui=-1.5+Math.random()*4;U.push({a:Bt,rad:At,y:ui,speed:.14+Math.random()*.25,rotSpeed:(Math.random()-.5)*1.8,scale:.65+Math.random()*1.15,phase:Math.random()*Math.PI*2}),C.set(ee[st%ee.length]),Ce.setColorAt(st,C)}Ce.instanceColor.needsUpdate=!0,ge.add(Ce);const he=new An;let le=!1,pe=0,Ue=0,Te=0,Ee=.24,Ye=0,be=1,je=1;const tt=st=>Math.hypot(st[0].clientX-st[1].clientX,st[0].clientY-st[1].clientY);function Je(st){st.preventDefault(),je=En.clamp(je-st.deltaY*.004,1,3.8)}const Ge=st=>{var At;if(((At=st.touches)==null?void 0:At.length)===2){Ye=tt(st.touches)/je,le=!1;return}le=!0;const Bt=st.touches?st.touches[0]:st;pe=Bt.clientX,Ue=Bt.clientY},ot=st=>{var At;if(((At=st.touches)==null?void 0:At.length)===2&&Ye){je=En.clamp(tt(st.touches)/Ye,1,3.8);return}if(!le)return;const Bt=st.touches?st.touches[0]:st;Te+=(Bt.clientX-pe)*.009,Ee=Math.max(-.45,Math.min(.68,Ee+(Bt.clientY-Ue)*.0055)),pe=Bt.clientX,Ue=Bt.clientY},rt=()=>{Ye=0,le=!1},yt=x.domElement;yt.addEventListener("wheel",Je,{passive:!1}),yt.addEventListener("dblclick",Q);function Q(){je=1}yt.addEventListener("mousedown",Ge),window.addEventListener("mousemove",ot),window.addEventListener("mouseup",rt),yt.addEventListener("touchstart",Ge,{passive:!0}),window.addEventListener("touchmove",ot,{passive:!0}),window.addEventListener("touchend",rt);let Be=null;const ve=()=>{y&&(g=y.clientWidth,E=y.clientHeight,!(g<=0||E<=0)&&(w=Math.min(window.devicePixelRatio||1,Math.min(1.65,Math.sqrt(125e4/(g*E)))),A.aspect=g/E,T=Math.max(E<645&&g<E?12.4:10.8,6.35*E/g),A.updateProjectionMatrix(),x.setPixelRatio(w),x.setSize(g,E),_.setSize(Math.max(1,Math.floor(g*w)),Math.max(1,Math.floor(E*w))),we.uniforms.uResolution.value.set(g*w,E*w),we.uniforms.uCellSize.value=(g<768?5.2:6.2)*w))},Ae=()=>{clearTimeout(Be),Be=setTimeout(ve,140)};window.addEventListener("resize",Ae);const Xe=new Z;let qe,nt=0,zt=!1;const Zt=()=>{if(qe=requestAnimationFrame(Zt),zt&&s.sleep)return;zt=!0;const st=s.current,Bt=Mr(st,.27,.288,.436,.46);if(e.current&&(e.current.style.opacity=Bt.toFixed(3),e.current.style.visibility=Bt>.004?"visible":"hidden",e.current.style.pointerEvents=Bt>.45?"auto":"none"),Bt<=.004)return;nt+=.016;const At=zc(st,.272,.456),hn=$e(0,.25,At),Zn=En.lerp(2.15,T,hn),jn=En.lerp(1.56,.48,hn);be+=(je-be)*.12;const Qn=1+(be-1)*hn*(1-$e(.71,.95,At));Math.abs(A.zoom-Qn)>.001&&(A.zoom=Qn,A.updateProjectionMatrix()),A.position.set(0,jn,Zn),Xe.set(0,En.lerp(1.48,.24,hn),En.lerp(.32,0,hn)),A.lookAt(Xe);const _i=.16+Math.min(1,At/.46)*.94,vn=$e(.76,1,At);I.uniforms.uTime.value=nt,I.uniforms.uBloom.value=_i,I.uniforms.uScatter.value=vn,!le&&be<1.1&&(Te+=.0022);const Xi=-.18+At*Math.PI*.52;W.rotation.y+=(Xi+Te-W.rotation.y)*.08,W.rotation.x+=(Ee*hn-W.rotation.x)*.08,W.rotation.z=(1-hn)*-.2,W.position.y=-.22+Math.sin(nt*1.1)*.045,ge.position.copy(W.position),ge.rotation.copy(W.rotation);const di=$e(.14,.26,At)*(1-$e(.74,.88,At));re.visible=di>.01,Oe.opacity=di*.96,fe.opacity=di*.85,re.rotation.z=Math.sin(nt*1.6)*.055;const yi=$e(.18,.48,At),Kt=nt*.68,Yi=4.4-yi*2.75+vn*3.4+Math.sin(nt*1.4)*.2;b.visible=yi>.02,b.scale.setScalar((.48+yi*.65)*(1-vn*.45)),b.position.set(Math.cos(Kt)*Yi,2.12+(1-yi)*1.25+vn*1.9+Math.sin(nt*2)*.28,Math.sin(Kt)*Yi),b.rotation.y=-Kt+Math.PI*.5,b.rotation.x=.22,b.rotation.z=Math.sin(nt*2)*.16;const Mi=Math.sin(nt*13.5)*.85;J.rotation.y=-Mi,ae.rotation.y=Mi;for(let cn=0;cn<Ze;cn++){const D=U[cn],se=D.a+nt*D.speed+vn*2.6,_e=D.rad*(1-vn*.45)+Math.sin(nt+D.phase)*.16,Me=D.y+Math.sin(nt*.9+D.phase)*.28+vn*.85;he.position.set(Math.cos(se)*_e,Me,Math.sin(se)*_e),he.rotation.set(nt*D.rotSpeed+D.phase,se,nt*.7),he.scale.setScalar(D.scale*(.45+hn*.55+vn*.75)),he.updateMatrix(),Ce.setMatrixAt(cn,he.matrix)}if(Ce.instanceMatrix.needsUpdate=!0,f.current&&(f.current.style.opacity=(hn*(1-vn*.8)).toFixed(3)),m.current){const cn=Mr(At,.14,.22,.44,.52);m.current.style.opacity=cn.toFixed(3),m.current.style.transform=`translateY(${((1-cn)*14).toFixed(1)}px)`}if(p.current){const cn=Mr(At,.48,.54,.77,.86);p.current.style.opacity=cn.toFixed(3),p.current.style.transform=`translateY(${((1-cn)*14).toFixed(1)}px)`}if(v.current){const cn=Mr(At,.17,.27,.74,.84);v.current.style.opacity=cn.toFixed(3),v.current.style.pointerEvents=cn>.35?"auto":"none",v.current.style.transform=`translateY(${((1-cn)*12).toFixed(1)}px)`}x.setRenderTarget(_),x.clear(),x.render(L,A),x.setRenderTarget(null),x.clear(),x.render(z,j),x.clearDepth(),x.render(ie,A),s.capture&&!s.points&&(s.points=s.capture(x.domElement))};return Zt(),()=>{cancelAnimationFrame(qe),clearTimeout(Be),window.removeEventListener("resize",Ae),yt.removeEventListener("wheel",Je),yt.removeEventListener("dblclick",Q),yt.removeEventListener("mousedown",Ge),window.removeEventListener("mousemove",ot),window.removeEventListener("mouseup",rt),yt.removeEventListener("touchstart",Ge),window.removeEventListener("touchmove",ot),window.removeEventListener("touchend",rt),d.current&&d.current.geometry.dispose(),I.dispose(),_.dispose(),de.dispose(),we.dispose(),X.dispose(),$.dispose(),fe.dispose(),Pe.dispose(),Oe.dispose(),Le.dispose(),V.dispose(),H.dispose(),F.dispose(),R.dispose(),ne.dispose(),ce.dispose(),ye.dispose(),De.dispose(),Ie.dispose(),x.dispose(),yt.parentNode===y&&y.removeChild(yt)}},[s]),S.useEffect(()=>{const y=d.current;if(!y||r.current===a)return;r.current=a;const g=y.geometry;y.geometry=Xm(c),g.dispose()},[c]),O.jsxs("div",{ref:e,className:"stage-layer",style:{zIndex:25,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[O.jsx("div",{ref:f,style:{position:"absolute",inset:0,pointerEvents:"none",zIndex:0,opacity:0,background:`radial-gradient(circle at 50% 42%, ${c.aura} 0%, rgba(14, 3, 10, 0) 56%)`,transition:"background 0.65s ease"}}),O.jsx("div",{ref:t,style:{position:"absolute",inset:0,width:"100%",height:"100%",cursor:"grab",zIndex:1}}),O.jsx("div",{className:"scene-top-header",style:{minHeight:"105px"},children:O.jsxs("div",{style:{position:"relative",maxWidth:"680px",margin:"0 auto",minHeight:"80px"},children:[O.jsx("div",{ref:m,style:{position:"absolute",inset:0,opacity:0},children:O.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.8rem, 4.4vw, 3.3rem)",color:"#fff9fc"},children:["Un bouquet ",O.jsx("span",{style:{fontStyle:"italic"},children:"pour ma Mimi."})]})}),O.jsx("div",{ref:p,style:{position:"absolute",inset:0,opacity:0},children:O.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.8rem, 4.4vw, 3.3rem)",color:"#fff9fc"},children:["Celui-ci gardera ses couleurs"," ",O.jsx("span",{style:{fontStyle:"italic",color:"#f9a8d4"},children:"pour toujours."})]})})]})}),O.jsxs("div",{ref:v,className:"scene-bottom-dock",style:{opacity:0},children:[O.jsx("div",{style:{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"0.45rem"},children:tf.map((y,g)=>O.jsxs("button",{type:"button",onClick:()=>l(g),className:`pill-control ${g===a?"active":""}`,children:[O.jsx("span",{style:{width:7,height:7,borderRadius:"50%",background:y.accent,display:"inline-block"}}),O.jsx("span",{children:y.label})]},y.id))}),O.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"0.42rem",fontSize:"0.72rem",color:"rgba(255,255,255,0.52)"},children:[O.jsx(p1,{size:14,weight:"light"}),O.jsx("span",{children:"Glisse pour tourner · Pince pour zoomer"})]})]})]})}const Lo=[{id:"normal",label:"Mimi sage",headline:"Chaque fleur finit par dessiner ton visage.",src:"./photos/portrait_normal_1.jpg",accent:"#ff7eb3"},{id:"crazy1",label:"La vraie Mimi",headline:"Bon… on connaît surtout cette version-là.",src:"./photos/portrait_crazy_1.jpg",accent:"#fbbf24"},{id:"crazy2",label:"Mode chaos",headline:"Une tête de fou certifiée 100 % Mimi.",src:"./photos/portrait_crazy_2.jpg",accent:"#c084fc"}],oi=[{src:"./photos/couple_hoodies.jpg",caption:"Matchy-matchy en bleu ciel",rotate:-3.2},{src:"./photos/couple_horse_sn.jpg",caption:"The Horse & Mimi",rotate:2.5},{src:"./photos/couple_bisou.jpg",caption:"Juste nous deux",rotate:-1.8},{src:"./photos/portrait_normal_2.jpg",caption:"mimi'",rotate:3},{src:"./photos/couple_train_off.jpg",caption:"Mode off dans le train",rotate:-2.4},{src:"./photos/couple_cagoule_2.jpg",caption:"Duo de braqueurs",rotate:2.4},{src:"./photos/mimi_sourire.jpg",caption:"Ton vrai sourire",rotate:-3.2},{src:"./photos/couple_nuit_bisou.jpg",caption:"Au calme, la nuit",rotate:1.9},{src:"./photos/portrait_crazy_1.jpg",caption:"Tête de fou n°1",rotate:-3.1},{src:"./photos/couple_shoulder.jpg",caption:"Posée sur l’épaule",rotate:2.6},{src:"./photos/couple_lunettes.jpg",caption:"La moue avec les lunettes",rotate:2.1},{src:"./photos/couple_regard.jpg",caption:"Un regard qui veut tout dire",rotate:-2},{src:"./photos/couple_bouille.jpg",caption:"« Ma bouille »",rotate:-2.6},{src:"./photos/couple_train_chaud.jpg",caption:"« Le boug me donne chaud »",rotate:1.8},{src:"./photos/couple_upsidedown.jpg",caption:"À l’envers comme d’hab",rotate:-2.8},{src:"./photos/portrait_crazy_2.jpg",caption:"Tête de fou n°2",rotate:2.7},{src:"./photos/couple_escalator.jpg",caption:"En mission dans l’escalator",rotate:-2.2},{src:"./photos/portrait_normal_3.jpg",caption:"Jade au travail",rotate:2.4},{src:"./photos/couple_pieds.jpg",caption:"Attaque surprise",rotate:-1.9},{src:"./photos/mimi_miroir_chambre.jpg",caption:"Mimi dans son élément",rotate:-2.6},{src:"./photos/couple_bus.jpg",caption:"Ambiance bus de nuit",rotate:2.5},{src:"./photos/couple_verriere.jpg",caption:"Sortie du soir",rotate:2.1},{src:"./photos/mimi_cagoule_bw.jpg",caption:"Mode bandit noir & blanc",rotate:-2.9},{src:"./photos/couple_closeup_soiree.jpg",caption:"De très près",rotate:-1.8},{src:"./photos/couple_cagoule_1.jpg",caption:"« Tout ça me fume »",rotate:1.7},{src:"./photos/couple_ceiling.jpg",caption:"Pris sur le fait",rotate:2.9},{src:"./photos/couple_cou.jpg",caption:"Câlin & grimace",rotate:-2.3},{src:"./photos/couple_miroir_valise.jpg",caption:"Miroir avant de bouger",rotate:1.9},{src:"./photos/couple_lit_fun.jpg",caption:"Moments en famille",rotate:-2.1}],Qr={greeting:"Pour toi, Jade,",audioSrc:"./audio/lettre-jade.mp3",audioDuration:114.43,syncedParagraphs:[[{start:.45,end:2.35,text:"Juste cette fois-ci, je vais t’aimer à MA"},{start:2.55,end:2.98,text:"manière."},{start:4.02,end:5.05,text:"Celle d’un geek"},{start:5.65,end:6.24,text:"amoureux."},{start:7.45,end:11.28,text:"Tu m’as toujours dit que tu n’aimais pas les fleurs parce qu’elles finissent toujours par faner,"},{start:11.74,end:12.5,text:"par mourir."},{start:13.45,end:14.62,text:"Alors, je t’ai fait ce jardin."},{start:15.12,end:16.73,text:"Je voulais quelque chose qui reste,"},{start:17.28,end:18.8,text:"qui ne perde jamais de ses couleurs"},{start:19.9,end:20.98,text:"et que tu pourras ouvrir"},{start:21.22,end:21.82,text:"quand tu veux."}],[{start:23.12,end:25.36,text:"On le sait tous les deux, notre histoire n’a pas été facile."},{start:26.23,end:28.09,text:"On a eu nos peines, mais nos moments de joie,"},{start:28.9,end:31.36,text:"nos hauts comme nos bas aussi. Mais personnellement,"},{start:32.05,end:34.95,text:"depuis le collège et jusqu’à maintenant, je n’ai jamais cessé de te le dire :"},{start:36.4,end:37.06,text:"tu avais"},{start:37.4,end:38.5,text:"et tu as toujours eu"},{start:38.95,end:39.94,text:"une place dans mon cœur."},{start:40.45,end:41.81,text:"Et tu l’auras toujours,"},{start:42.25,end:43.68,text:"personne ne pourra te la retirer."}],[{start:44.96,end:45.38,text:"J’aime"},{start:45.66,end:46.79,text:"ce côté fou de toi,"},{start:47.05,end:48.33,text:"le fait que tu sois naturelle,"},{start:49.05,end:50.6,text:"que tu arrives même à péter devant moi,"},{start:51.3,end:52.86,text:"que tu fasses toutes tes conneries,"},{start:53.46,end:54.31,text:"tes têtes de con…"},{start:54.6,end:55.1,text:"Et puis,"},{start:55.95,end:57.36,text:"il y a moi qui reste sérieux"},{start:57.9,end:58.38,text:"à chaque fois."},{start:58.95,end:59.56,text:"Ça me fait rire."}],[{start:60.82,end:63.27,text:"Pour cette année, et comme pour toutes en fait,"},{start:64.12,end:64.9,text:"je te souhaite le meilleur,"},{start:65.35,end:65.94,text:"sincèrement."},{start:66.93,end:67.57,text:"Beaucoup de paix,"},{start:67.9,end:69.03,text:"énormément de paix,"},{start:69.75,end:70.56,text:"mais de la joie surtout."},{start:71.18,end:72.62,text:"J’espère que tu avanceras,"},{start:72.83,end:74.87,text:"que tu seras fière de tout ce que tu fais."},{start:75.7,end:77.2,text:"Moi, je suis déjà fier de toi,"},{start:77.57,end:81.02,text:"de tout le parcours que tu as accompli, de ce que tu as traversé."},{start:81.7,end:83.1,text:"Et j’espère que tu riras"},{start:83.52,end:83.88,text:"autant"},{start:84.57,end:87.12,text:"qu’il y a de fleurs et de pétales dans ce jardin que j’ai fait."}],[{start:87.72,end:89.85,text:"Je ne sais pas ce que l’avenir nous réserve,"},{start:90.24,end:92.63,text:"mais je sais que dans n’importe lequel des futurs,"},{start:93.16,end:94.38,text:"je continuerai de t’aimer."}],[{start:95.28,end:96.52,text:"Demain tu bosses mais…"},{start:97.12,end:98.26,text:"enfin, demain… aujourd’hui,"},{start:98.27,end:99.34,text:"tu bosses"},{start:99.6,end:101.68,text:"mais profite à fond de ta journée."},{start:102.2,end:104.07,text:"Tu brillais déjà avant,"},{start:104.7,end:106.17,text:"tu mérites de briller aujourd’hui"},{start:108.6,end:109.9,text:"et tu continueras de briller"},{start:110.92,end:111.55,text:"pour toujours."}]],verses:["Quand les pétales d’ailleurs s’effacent au matin,","Les nôtres restent ouverts au creux de ce jardin.","Qu’importe le chemin, la distance ou les jours,","Ta lumière demeure, aujourd’hui et toujours."],closing:"Joyeux anniversaire Jade",signature:"de Babere, juste un homme qui t’aime"};function Ym(s,e,t,r,a){const d=document.createElement("canvas");d.width=110,d.height=120;const f=d.getContext("2d",{willReadFrequently:!0}),m=s.width/s.height,p=110/120;let v=0,y=0,g=s.width,E=s.height;m>p?(g=s.height*p,v=(s.width-g)*.5):(E=s.width/p,y=(s.height-E)*.16),f.drawImage(s,v,y,g,E,0,0,110,120);const w=f.getImageData(0,0,110,120).data,x=[],_=110*.5,L=120*.48,A=e/110,T=t/120,W=[[255,62,144],[214,96,255],[255,198,88],[255,118,178],[168,85,247]];for(let I=0;I<120;I++)for(let k=0;k<110;k++){const N=(k-_)/50.6,b=(I-L)/(120*.47),R=Math.sqrt(N*N+b*b);if(R>1.08)continue;if(R>.86){const q=1-(R-.86)/.24;if(Math.random()>q)continue}const F=(I*110+k)*4;let V=w[F],H=w[F+1],J=w[F+2];const ae=(.299*V+.587*H+.114*J)/255;let ne=!1;if(R>.78){ne=!0;const q=Math.min(1,(R-.78)/.28),z=W[Math.floor(Math.random()*W.length)],j=Math.pow(q,.85)*.88;V=Math.min(255,Math.round(V*(1-j)+z[0]*j)),H=Math.min(255,Math.round(H*(1-j)+z[1]*j)),J=Math.min(255,Math.round(J*(1-j)+z[2]*j))}else V=Math.min(255,Math.max(0,Math.round((V-128)*1.08+134))),H=Math.min(255,Math.max(0,Math.round((H-128)*1.06+130))),J=Math.min(255,Math.max(0,Math.round((J-128)*1.05+131)));const ce=r+k*A+(Math.random()-.5)*A*.38,B=a+I*T+(Math.random()-.5)*T*.38,de=Math.max(2.1,A*(ne?1.23:1.18+ae*.25));x.push({tx:ce,ty:B,r:V,g:H,b:J,size:de,rot:Math.atan2(b,N)+(Math.random()-.5)*.9,phase:Math.random()*Math.PI*2,isRim:ne,vortexAngle:Math.atan2(b,N)+R*3.8,vortexRad:150+R*370+Math.random()*110})}return x}function Y4({progressRef:s}){const e=S.useRef(null),t=S.useRef(null),r=S.useRef(null),a=S.useRef(null),[l,c]=S.useState(0),d=Lo[l],f=S.useRef([]),m=S.useRef({}),p=S.useRef(0),v=S.useRef(!1),y=(w,x=!0)=>{c(w),p.current=w;const _=t.current;if(!_)return;const L=m.current[Lo[w].id];if(!L)return;const A=_.clientWidth,T=_.clientHeight,W=Math.min(T*.54,A*.94,560),I=Math.min(A*.86,W*(110/120)),k=(A-I)*.5,N=(T-W)*.47,b=Ym(L,I,W,k,N),R=f.current,F=A*.5,V=T*.5;x&&ln.playChime(w===0?[523.25,659.25,783.99]:[587.33,739.99,880,1174.66]),f.current=b.map((H,J)=>{const ae=R[J%Math.max(1,R.length)],ne=Math.atan2((ae?ae.y:V)-V,(ae?ae.x:F)-F)+1.05,ce=x?130+Math.random()*260:0;return{x:ae?ae.x:F+Math.cos(H.vortexAngle)*H.vortexRad,y:ae?ae.y:V+Math.sin(H.vortexAngle)*H.vortexRad,vx:Math.cos(ne)*ce*.16,vy:Math.sin(ne)*ce*.16,tx:H.tx,ty:H.ty,r:ae?ae.r:H.r,g:ae?ae.g:H.g,b:ae?ae.b:H.b,tr:H.r,tg:H.g,tb:H.b,size:H.size,rot:H.rot,phase:H.phase,isRim:H.isRim,vortexAngle:H.vortexAngle,vortexRad:H.vortexRad}})},g=w=>{v.current=!0,y(w,!0)},E=()=>{const w=t.current;if(!w)return;ln.playChime([659.25,783.99,987.77]);const x=w.clientWidth*.5,_=w.clientHeight*.5;f.current.forEach(L=>{const A=Math.atan2(L.y-_,L.x-x)+1.18,T=16+Math.random()*30;L.vx+=Math.cos(A)*T,L.vy+=Math.sin(A)*T})};return S.useEffect(()=>{const w=t.current;if(!w)return;const x=w.getContext("2d");let _,L=w.clientWidth,A=w.clientHeight;const T={x:-9999,y:-9999,active:!1},W=ne=>{const ce=w.getBoundingClientRect(),B=ne.touches?ne.touches[0]:ne;T.x=B.clientX-ce.left,T.y=B.clientY-ce.top,T.active=!0},I=()=>{T.active=!1};w.addEventListener("mousemove",W),w.addEventListener("mouseleave",I),w.addEventListener("touchmove",W,{passive:!0}),w.addEventListener("touchend",I);const k=Array.from({length:32},(ne,ce)=>({angle:ce/32*Math.PI*2,radiusX:.28+Math.random()*.24,radiusY:.3+Math.random()*.22,speed:(.22+Math.random()*.36)*(ce%2===0?1:-1),flapSpeed:8+Math.random()*6,size:7+Math.random()*9,color:["#ff5ca8","#e879f9","#fde047","#38bdf8","#fb7185"][ce%5],phase:Math.random()*Math.PI*2})),N=()=>{const ne=Lo[p.current],ce=m.current[ne.id];if(!ce)return;const B=Math.min(A*.54,L*.94,560),de=Math.min(L*.86,B*(110/120)),q=(L-de)*.5,z=(A-B)*.47,j=Ym(ce,de,B,q,z),we=L*.5,X=A*.5;f.current=j.map(ie=>({x:we+Math.cos(ie.vortexAngle)*ie.vortexRad,y:X+Math.sin(ie.vortexAngle)*ie.vortexRad,vx:0,vy:0,tx:ie.tx,ty:ie.ty,r:ie.r,g:ie.g,b:ie.b,tr:ie.r,tg:ie.g,tb:ie.b,size:ie.size,rot:ie.rot,phase:ie.phase,isRim:ie.isRim,vortexAngle:ie.vortexAngle,vortexRad:ie.vortexRad}))};let b=0,R=0,F=null;const V=()=>{const ne=w.clientWidth,ce=w.clientHeight;if(ne<=0||ce<=0||b>0&&Math.abs(ne-b)<2&&Math.abs(ce-R)<120)return;b=ne,R=ce;const B=Math.min(window.devicePixelRatio||1,ne<768?1.5:2);L=ne,A=ce,w.width=L*B,w.height=A*B,x.setTransform(B,0,0,B,0,0),N()},H=()=>{clearTimeout(F),F=setTimeout(V,160)};Lo.forEach((ne,ce)=>{const B=new Image;B.crossOrigin="anonymous",B.onload=()=>{m.current[ne.id]=B,ce===p.current&&f.current.length===0&&N()},B.src=ne.src}),V(),window.addEventListener("resize",H);let J=0;const ae=()=>{_=requestAnimationFrame(ae);const ne=s.current,ce=Mr(ne,.436,.466,.588,.61);if(e.current&&(e.current.style.opacity=ce.toFixed(3),e.current.style.visibility=ce>.004?"visible":"hidden",e.current.style.pointerEvents=ce>.45?"auto":"none"),ce<=.004)return;J+=.016;const B=zc(ne,.44,.606),de=Mr(B,.1,.22,.8,.9);r.current&&(r.current.style.opacity=de.toFixed(3),r.current.style.transform=`translateY(${((1-de)*10).toFixed(1)}px)`),a.current&&(a.current.style.opacity=de.toFixed(3),a.current.style.pointerEvents=de>.35?"auto":"none",a.current.style.transform=`translateY(${((1-de)*10).toFixed(1)}px)`);const q=$e(0,.22,B),z=$e(.84,1,B),j=v.current?1-z:q*(1-z);x.clearRect(0,0,L,A);const we=L*.5,X=A*.5,ie=x.createRadialGradient(we,X,30,we,X,Math.min(L,A)*.56);ie.addColorStop(0,"rgba(244, 114, 182, 0.18)"),ie.addColorStop(.45,"rgba(168, 85, 247, 0.12)"),ie.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=ie,x.fillRect(0,0,L,A);const ge=f.current;for(let re=0;re<ge.length;re++){const $=ge[re],fe=$.vortexAngle+J*.55,ue=we+Math.cos(fe)*$.vortexRad,Le=X+Math.sin(fe)*$.vortexRad,Pe=$.isRim?2.4:.34,Oe=ue+($.tx+Math.sin(J*1.4+$.phase)*Pe-ue)*j,Y=Le+($.ty+Math.cos(J*1.15+$.phase)*Pe-Le)*j;if($.vx=($.vx+(Oe-$.x)*.1)*.76,$.vy=($.vy+(Y-$.y)*.1)*.76,T.active){const it=$.x-T.x,Ze=$.y-T.y,Ie=it*it+Ze*Ze;if(Ie<6400&&Ie>1){const ye=Math.sqrt(Ie),De=(80-ye)/80*7.8;$.vx+=it/ye*De,$.vy+=Ze/ye*De}}$.x+=$.vx,$.y+=$.vy,$.r+=($.tr-$.r)*.12,$.g+=($.tg-$.g)*.12,$.b+=($.tb-$.b)*.12,x.fillStyle=`rgb(${$.r|0},${$.g|0},${$.b|0})`,x.beginPath(),x.ellipse($.x,$.y,$.size*.74,$.size*.5,$.rot+Math.sin(J+$.phase)*.12,0,Math.PI*2),x.fill()}s.capture&&ge.length&&!s.points&&(s.points=ge.map(re=>({x:re.tx/L-.5,y:re.ty/A-.5,hue:"rgb("+re.tr+","+re.tg+","+re.tb+")"})),s.points.sort((re,$)=>Math.atan2(re.y,re.x)-Math.atan2($.y,$.x))),k.forEach(re=>{re.angle+=re.speed*.012;const $=we+Math.cos(re.angle)*L*re.radiusX+Math.sin(J*2+re.phase)*14,fe=X+Math.sin(re.angle)*A*re.radiusY+Math.cos(J*1.7+re.phase)*12,ue=.22+Math.abs(Math.sin(J*re.flapSpeed+re.phase))*.88;x.save(),x.translate($,fe),x.rotate(re.angle+Math.PI*.5),x.scale(re.size*ue,re.size),x.globalAlpha=.89,x.shadowColor=re.color,x.shadowBlur=6;for(let Le of[-1,1]){x.save(),x.scale(Le,1);const Pe=x.createRadialGradient(.1,.05,0,.4,-.17,1.15);Pe.addColorStop(0,"#ffecdb"),Pe.addColorStop(.52,re.color),Pe.addColorStop(1,"#3b0f4e"),x.fillStyle=Pe,x.strokeStyle=re.color,x.lineWidth=.065,x.beginPath(),x.moveTo(0,.15),x.bezierCurveTo(.12,-.56,.86,-1.16,1.24,-1.02),x.bezierCurveTo(1.33,-.74,1.06,-.12,.66,.08),x.bezierCurveTo(1.28,.6,.35,1.27,0,.15),x.fill(),x.stroke(),x.beginPath(),x.moveTo(.04,.1),x.lineTo(1.02,-.8),x.moveTo(.04,.1),x.lineTo(.79,-.23),x.moveTo(.04,.1),x.lineTo(.6,.59),x.strokeStyle="#6b1a695e",x.lineWidth=.04,x.stroke(),x.restore()}x.fillStyle="#4d1434",x.beginPath(),x.ellipse(0,0,.075,.49,0,0,Math.PI*2),x.fill(),x.restore()})};return ae(),()=>{cancelAnimationFrame(_),clearTimeout(F),window.removeEventListener("resize",H),w.removeEventListener("mousemove",W),w.removeEventListener("mouseleave",I),w.removeEventListener("touchmove",W),w.removeEventListener("touchend",I)}},[s]),O.jsxs("div",{ref:e,className:"stage-layer",style:{zIndex:30,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[O.jsx("canvas",{ref:t,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",cursor:"crosshair",zIndex:2}}),O.jsx("div",{ref:r,className:"scene-top-header",style:{opacity:0},children:O.jsx("h2",{className:"story-display",style:{fontSize:"clamp(1.75rem, 4.3vw, 3.15rem)",color:"#fff8ff",textShadow:"0 8px 28px rgba(8, 3, 16, 0.72)",maxWidth:"680px",margin:"0 auto"},children:d.headline})}),O.jsxs("div",{ref:a,className:"scene-bottom-dock",style:{opacity:0},children:[O.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",flexWrap:"wrap",gap:"0.5rem"},children:[Lo.map((w,x)=>O.jsxs("button",{type:"button",onClick:()=>g(x),className:`pill-control ${x===l?"active":""}`,children:[x===0?O.jsx(Uv,{size:14,weight:"light"}):x===1?O.jsx(Nv,{size:14,weight:"light"}):O.jsx(Pv,{size:14,weight:"light"}),O.jsx("span",{children:w.label})]},w.id)),O.jsxs("button",{type:"button",onClick:E,className:"pill-control",style:{borderColor:"rgba(192, 132, 252, 0.4)",color:"#e9d5ff"},children:[O.jsx(Bv,{size:14,weight:"light"}),O.jsx("span",{children:"Tourbillon"})]})]}),O.jsx("p",{style:{fontSize:"0.74rem",color:"rgba(255,255,255,0.48)"},children:"Effleure les pétales pour les faire danser"})]})]})}const is=[{lang:"Français",text:"Je t'aime"},{lang:"Wolof",text:"Dama la nob"},{lang:"Anglais",text:"I love you"},{lang:"Espagnol",text:"Te amo"},{lang:"Italien",text:"Ti amo"},{lang:"Portugais",text:"Eu te amo"},{lang:"Créole haïtien",text:"Mwen renmen ou"},{lang:"Créole guadeloupéen",text:"Mwen enmé-w"},{lang:"Créole martiniquais",text:"Man enmen-w"},{lang:"Arabe",text:"أحبك"},{lang:"Darija",text:"Kanbghik"},{lang:"Allemand",text:"Ich liebe dich"},{lang:"Japonais",text:"愛してる"},{lang:"Coréen",text:"사랑해"},{lang:"Chinois (Mandarin)",text:"我爱你"},{lang:"Cantonais",text:"我愛你"},{lang:"Russe",text:"Я тебя люблю"},{lang:"Grec",text:"Σ’αγαπώ"},{lang:"Turc",text:"Seni seviyorum"},{lang:"Hindi",text:"मैं तुमसे प्यार करता हूँ"},{lang:"Ourdou",text:"میں تم سے پیار کرتا ہوں"},{lang:"Bengali",text:"আমি তোমাকে ভালোবাসি"},{lang:"Tamoul",text:"நான் உன்னை காதலிக்கிறேன்"},{lang:"Télougou",text:"నేను నిన్ను ప్రేమిస్తున్నాను"},{lang:"Persan",text:"دوستت دارم"},{lang:"Hébreu",text:"אני אוהב אותך"},{lang:"Swahili",text:"Nakupenda"},{lang:"Lingala",text:"Nalingi yo"},{lang:"Yoruba",text:"Mo nifẹ rẹ"},{lang:"Igbo",text:"A hụrụ m gị n’anya"},{lang:"Haoussa",text:"Ina son ka"},{lang:"Zoulou",text:"Ngiyakuthanda"},{lang:"Xhosa",text:"Ndiyakuthanda"},{lang:"Amharique",text:"እወድሻለሁ"},{lang:"Somali",text:"Waan ku jeclahay"},{lang:"Bambara",text:"N bɛ i fɛ"},{lang:"Peul",text:"Miɗo yiɗi ma"},{lang:"Malgache",text:"Tiako ianao"},{lang:"Kinyarwanda",text:"Ndagukunda"},{lang:"Shona",text:"Ndinokuda"},{lang:"Sotho du Sud",text:"Ke a go rata"},{lang:"Twi",text:"Me dɔ wo"},{lang:"Néerlandais",text:"Ik hou van jou"},{lang:"Suédois",text:"Jag älskar dig"},{lang:"Norvégien",text:"Jeg elsker deg"},{lang:"Danois",text:"Jeg elsker dig"},{lang:"Finnois",text:"Minä rakastan sinua"},{lang:"Islandais",text:"Ég elska þig"},{lang:"Polonais",text:"Kocham cię"},{lang:"Tchèque",text:"Miluji tě"},{lang:"Slovaque",text:"Ľúbim ťa"},{lang:"Hongrois",text:"Szeretlek"},{lang:"Roumain",text:"Te iubesc"},{lang:"Bulgare",text:"Обичам те"},{lang:"Serbe",text:"Волим те"},{lang:"Croate",text:"Volim te"},{lang:"Slovène",text:"Ljubim te"},{lang:"Ukrainien",text:"Я тебе кохаю"},{lang:"Biélorusse",text:"Я цябе кахаю"},{lang:"Lituanien",text:"Aš tave myliu"},{lang:"Letton",text:"Es tevi mīlu"},{lang:"Estonien",text:"Ma armastan sind"},{lang:"Irlandais",text:"Tá grá agam duit"},{lang:"Écossais (Gaélique)",text:"Tha gaol agam ort"},{lang:"Gallois",text:"Rwy’n dy garu di"},{lang:"Breton",text:"Da garout a ran"},{lang:"Basque",text:"Maite zaitut"},{lang:"Catalan",text:"T’estimo"},{lang:"Galicien",text:"Quérote"},{lang:"Corse",text:"Ti tengu caru"},{lang:"Occitan",text:"T’aimi"},{lang:"Maltais",text:"Inħobbok"},{lang:"Albanais",text:"Të dua"},{lang:"Macédonien",text:"Те сакам"},{lang:"Bosnien",text:"Volim te"},{lang:"Luxembourgeois",text:"Ech hunn dech gär"},{lang:"Frison occidental",text:"Ik hâld fan dy"},{lang:"Féroïen",text:"Eg elski teg"},{lang:"Géorgien",text:"მიყვარხარ"},{lang:"Arménien",text:"Ես քեզ սիրում եմ"},{lang:"Azéri",text:"Mən səni sevirəm"},{lang:"Kazakh",text:"Мен сені сүйемін"},{lang:"Ouzbek",text:"Men seni sevaman"},{lang:"Kirghize",text:"Мен сени сүйөм"},{lang:"Mongol",text:"Би чамд хайртай"},{lang:"Tadjik",text:"Ман туро дӯст медорам"},{lang:"Turkmène",text:"Men seni söýýärin"},{lang:"Kurde",text:"Ez ji te hez dikim"},{lang:"Pachto",text:"زه تا سره مینه لرم"},{lang:"Népalais",text:"म तिमीलाई माया गर्छु"},{lang:"Cingalais",text:"මම ඔයාට ආදරෙයි"},{lang:"Thaï",text:"ฉันรักคุณ"},{lang:"Vietnamien",text:"Anh yêu em"},{lang:"Khmer",text:"បងស្រឡាញ់អូន"},{lang:"Lao",text:"ຂ້ອຍຮັກເຈົ້າ"},{lang:"Birman",text:"မင်းကိုချစ်တယ်"},{lang:"Indonésien",text:"Aku cinta kamu"},{lang:"Malais",text:"Saya cintakan awak"},{lang:"Tagalog",text:"Mahal kita"},{lang:"Cebuano",text:"Gihigugma tika"},{lang:"Javanais",text:"Aku tresna sampeyan"},{lang:"Soundanais",text:"Abdi bogoh ka anjeun"},{lang:"Hawaïen",text:"Aloha au iā ʻoe"},{lang:"Maori",text:"Kei te aroha au ki a koe"},{lang:"Samoan",text:"Ou te alofa ia te oe"},{lang:"Tahitien",text:"Ua here vau ia oe"},{lang:"Tongien",text:"ʻOku ou ʻofa atu"},{lang:"Fidjien",text:"Au domoni iko"},{lang:"Quechua",text:"Kuyayki"},{lang:"Guarani",text:"Rohayhu"},{lang:"Nahuatl",text:"Nimitztlazohtla"},{lang:"Navajo",text:"Ayóóʼánííníshʼní"},{lang:"Inuktitut",text:"Nagligivagit"},{lang:"Espéranto",text:"Mi amas vin"},{lang:"Latin",text:"Te amo"},{lang:"Yiddish",text:"איך האָב דיך ליב"},{lang:"Kabyle",text:"Ḥemmleɣ-kem"}];function qm(s,e,t){const l=document.createElement("canvas");l.width=1280,l.height=1280;const c=l.getContext("2d");if(c.clearRect(0,0,1280,1280),e){const p=c.createLinearGradient(0,1280,0,0);p.addColorStop(0,"rgba(6, 28, 14, 0.96)"),p.addColorStop(.55,"rgba(11, 46, 25, 0.93)"),p.addColorStop(1,"rgba(18, 72, 39, 0.88)"),c.fillStyle=p,c.fillRect(0,0,1280,1280)}else{c.save(),c.beginPath(),c.moveTo(1280*.5,1280*.98),c.bezierCurveTo(1280*.14,1280*.94,1280*.02,1280*.56,1280*.08,1280*.24),c.bezierCurveTo(1280*.14,1280*.03,1280*.36,1280*.01,1280*.5,1280*.065),c.bezierCurveTo(1280*.64,1280*.01,1280*.86,1280*.03,1280*.92,1280*.24),c.bezierCurveTo(1280*.98,1280*.56,1280*.86,1280*.94,1280*.5,1280*.98),c.closePath(),c.clip();const p=c.createLinearGradient(0,1280,0,0);p.addColorStop(0,"rgba(46, 3, 20, 0.97)"),p.addColorStop(.38,"rgba(98, 9, 44, 0.94)"),p.addColorStop(.76,"rgba(154, 22, 74, 0.91)"),p.addColorStop(1,"rgba(204, 52, 114, 0.89)"),c.fillStyle=p,c.fillRect(0,0,1280,1280)}c.textBaseline="middle";const d=e?35:34;let f=s*37;for(let p=16;p<1268;p+=d){const v=1-p/1280;let y=-((p*23+s*127)%190);for(;y<1440;){const g=is[f%is.length];f++;const E=g.text,w=e?21+f%3*2.5:26+f%4*1.8,x=f%4===0?"italic ":"";if(c.font=`${x}600 ${w}px "Playfair Display", Georgia, serif`,e){const _=198+Math.round(v*52),L=74+Math.round(v*82),A=128+Math.round(v*62);c.fillStyle=`rgba(${L}, ${_}, ${A}, 0.98)`}else v>.82?c.fillStyle=`rgba(255, ${212+f%3*14}, ${234+f%2*14}, 0.99)`:v>.34?c.fillStyle=`rgba(255, ${138+f%4*18}, ${188+f%3*16}, 0.97)`:c.fillStyle=`rgba(244, ${82+f%3*16}, ${140+f%3*14}, 0.95)`;c.fillText(E,y,p),y+=c.measureText(E).width+(e?16:13)}}e||(c.strokeStyle="rgba(255, 206, 228, 0.62)",c.lineWidth=10,c.stroke(),c.restore());const m=new rs(l);return m.colorSpace=_n,m.anisotropy=Math.min(4,t||8),m.minFilter=ts,m.magFilter=Kn,m.wrapS=e?Ic:Sr,m.wrapT=Sr,m.needsUpdate=!0,m}function q4(s){const r=new gn,a=[],l=[],c=[],d=.62+Math.pow(s,.72)*1.82,f=.78+Math.pow(s,.65)*1.12,m=1.65-s*.72,p=.08+Math.pow(s,1.15)*.72,v=.06+Math.pow(s,1.28)*1.25,y=.06+Math.pow(s,1.45)*.62;for(let g=0;g<=18;g++){const E=g/18,w=Math.sin(Math.pow(E,.64)*Math.PI)*(.45+.68*Math.pow(E,.4)),x=E>.76?Math.pow((E-.76)/.24,1.6)*.08:0;for(let _=0;_<=18;_++){const L=_/18,A=L*2-1,T=A*m*.5*(.55+.55*w),W=p+E*v+Math.sin(E*Math.PI)*(.14+.24*s)*(1-A*A*.45),I=Math.pow(Math.max(0,E-.56)/.44,2.1)*y,k=W+I*(.72+.28*(1-A*A)),N=Math.sin(A*Math.PI*2+s*9)*.032*s*Math.pow(E,1.6),b=Math.sin(T)*k*(.75+d*.28),R=Math.cos(T)*k-p,F=E*f*(1-Math.pow(s,1.4)*.22)-I*.46-x*(1-Math.abs(A))*f+N;a.push(b,F,R),l.push(L,1-E)}}for(let g=0;g<18;g++)for(let E=0;E<18;E++){const w=g*19+E,x=w+1,_=w+19,L=_+1;c.push(w,x,L,w,L,_)}return r.setAttribute("position",new Vt(a,3)),r.setAttribute("uv",new Vt(l,2)),r.setIndex(c),r.computeVertexNormals(),r}function $m(s,e){const a=new gn,l=[],c=[],d=[];for(let f=0;f<=16;f++){const m=f/16,p=Math.sin(Math.pow(m,.78)*Math.PI)*(1-m*.15),v=Math.sin(m*Math.PI*.72)*.22-m*m*.34;for(let y=0;y<=12;y++){const g=y/12,E=g*2-1,w=E*s*.5*p,x=m*e,_=v+Math.abs(E)*.08*Math.sin(m*Math.PI);l.push(w,x,_),c.push(g,1-m)}}for(let f=0;f<16;f++)for(let m=0;m<12;m++){const p=f*13+m,v=p+1,y=p+13,g=y+1;d.push(p,v,g,p,g,y)}return a.setAttribute("position",new Vt(l,3)),a.setAttribute("uv",new Vt(c,2)),a.setIndex(d),a.computeVertexNormals(),a}function Ec(s,e,t){return new an({uniforms:{uMap:{value:s},uWrite:{value:0},uOpacity:{value:.98},uLayerQ:{value:t}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormal = normalize(mat3(modelMatrix) * normal);
        vViewDir = normalize(cameraPosition - wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uWrite;
      uniform float uOpacity;
      uniform float uLayerQ;
      varying vec2 vUv;
      varying vec3 vNormal;
      varying vec3 vViewDir;

      void main() {
        vec2 texCoord = vUv;
        if (dFdx(vUv.x)<0.0) texCoord.x=1.0-vUv.x;
        vec4 texel = texture2D(uMap, texCoord);
        if(dFdy(vUv.y)<0.0){
          vec4 alt = texture2D(uMap, vec2(texCoord.x,1.0-texCoord.y));
          texel.rgb=mix(texel.rgb,alt.rgb,smoothstep(.35,.8,alt.a));
        }
        // Clean alpha-cutout edge so depthWrite:true gives 100% crisp real petal occlusion (ZERO X-ray stem bleed!)
        if (texel.a < 0.22) discard;

        // Progressive line-by-line calligraphic writing sweep from petal base to top lip!
        float progressCoord = (1.0 - vUv.y) * 0.86 + vUv.x * 0.14;
        float written = smoothstep(progressCoord - 0.06, progressCoord + 0.01, uWrite);
        if (written < 0.12) discard;

        // Luminous leading spark right where the newest "Je t'aime" phrase is writing itself!
        float leadEdge = smoothstep(0.075, 0.0, abs(uWrite - progressCoord)) * step(uWrite, 0.98);

        vec3 N = normalize(gl_FrontFacing ? vNormal : -vNormal);
        vec3 V = normalize(vViewDir);
        vec3 keyL = normalize(vec3(0.42, 0.84, 0.62));
        vec3 fillL = normalize(vec3(-0.65, 0.25, 0.52));

        // 3D sculptural velvet petal shading so every single curved petal separates vividly from its neighbors!
        float halfLambert = dot(N, keyL) * 0.45 + 0.55;
        float fill = max(0.0, dot(N, fillL)) * 0.25;
        float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.2);

        float aoCup = ${e?"0.92":"mix(0.56, 1.08, uLayerQ) * mix(0.68, 1.08, 1.0 - vUv.y)"};
        vec3 col = texel.rgb * (halfLambert + fill) * aoCup;
        col += ${e?"vec3(0.28, 0.92, 0.54)":"vec3(1.0, 0.68, 0.85)"} * fresnel * 0.34;
        col += texel.rgb * .43;
        col += vec3(1.0, 0.92, 0.96) * leadEdge * 0.72;

        gl_FragColor = vec4(col, min(1.0, texel.a * uOpacity));
      }
    `,transparent:!1,side:Wn,depthTest:!0,depthWrite:!0})}function $4(s,e){const t=new Ni,r=2.399963229728653,a=[],l=[],c=[],d=[];for(let F=0;F<24;F++){const V=F/24*Math.PI*2,H=.02+F%4*.024;d.push(Math.cos(V)*H,.14+F%3*.02,Math.sin(V)*H)}const f=new gn;f.setAttribute("position",new Vt(d,3));const m=new dg({color:"#6ee7b7",size:.055,transparent:!0,opacity:.72,depthWrite:!1,blending:Tr}),p=new Wo(f,m);t.add(p),l.push(f),c.push(m);const v=54;for(let F=0;F<v;F++){const V=F/(v-1),H=F*r,J=q4(V),ae=s[F%s.length],ne=Ec(ae,!1,V),ce=new $t(J,ne),B=new Ni;B.rotation.y=H;const de=.04+V*.14,q=.03+Math.pow(V,1.48)*.59,z=.16-Math.pow(V,1.32)*.36,j=.02+Math.pow(V,1.05)*.2;ce.position.set(0,z,j),ce.rotation.x=de,ce.scale.setScalar(.001),B.add(ce),t.add(B),l.push(J),c.push(ne),a.push({mesh:ce,mat:ne,q:V,closedTilt:de,openTilt:q,baseZ:j})}const y=[];for(let F=0;F<5;F++){const V=$m(.42,.92),H=Ec(e,!0,.5),J=new $t(V,H),ae=new Ni;ae.rotation.y=F/5*Math.PI*2+.3,J.position.set(0,-.22,.12),J.rotation.x=1.95,J.scale.setScalar(.01),ae.add(J),t.add(ae),l.push(V),c.push(H),y.push({mesh:J,mat:H})}const g=new Oo([new Z(.06,-3.1,.05),new Z(-.1,-2.05,-.06),new Z(.12,-1.02,.07),new Z(0,-.18,0)]),E=new Gc(g,56,.115,16,!1),w=E.index.count;E.setDrawRange(0,0);const x=Ec(e,!0,.8);x.uniforms.uWrite.value=1;const _=new $t(E,x);t.add(_),l.push(E),c.push(x);const L=[];[{side:-1,y:-1.65,rotZ:1.15,rotY:-.35,startAt:.08,w:.95,len:1.55},{side:1,y:-1.18,rotZ:-1.12,rotY:.38,startAt:.13,w:.88,len:1.42},{side:-1,y:-1.35,rotZ:.88,rotY:.45,startAt:.15,w:.62,len:1.08}].forEach(F=>{const V=$m(F.w,F.len),H=Ec(e,!0,.9),J=new $t(V,H);J.position.set(F.side*.09,F.y,.04),J.rotation.set(.24,F.rotY,F.rotZ),J.scale.setScalar(.01),t.add(J),l.push(V),c.push(H),L.push({mesh:J,mat:H,startAt:F.startAt})});const A=520,T=new Float32Array(A*3),W=new Float32Array(A*3),I=new Float32Array(A*3),k=new Float32Array(A),N=new Qe;for(let F=0;F<A;F++){const V=F<110,H=Math.random()*Math.PI*2,J=2.6+Math.random()*3.8;if(T[F*3]=Math.cos(H)*J,T[F*3+1]=-2.2+Math.random()*4.8,T[F*3+2]=Math.sin(H)*J,V){const ae=Math.random();W[F*3]=(Math.random()-.5)*.8,W[F*3+1]=-2.8+ae*2.6,W[F*3+2]=(Math.random()-.5)*.5,N.set(F%2===0?"#4ade80":"#86efac")}else{const ae=.25+Math.random()*1.9;W[F*3]=Math.cos(H)*ae,W[F*3+1]=.1+Math.random()*1.35,W[F*3+2]=Math.sin(H)*ae,N.set(F%3===0?"#ff6ba8":F%3===1?"#fbcfe8":"#f43f5e")}I[F*3]=N.r,I[F*3+1]=N.g,I[F*3+2]=N.b,k[F]=Math.random()}const b=new gn;b.setAttribute("position",new mn(T,3)),b.setAttribute("aEnd",new mn(W,3)),b.setAttribute("color",new mn(I,3)),b.setAttribute("aPhase",new mn(k,1));const R=new an({uniforms:{uBuild:{value:0},uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
      attribute vec3 aEnd;
      attribute float aPhase;
      varying vec3 vColor;
      varying float vAlpha;
      uniform float uBuild;
      uniform float uTime;
      uniform float uPixelRatio;

      void main() {
        vColor = color;
        float t = smoothstep(aPhase * 0.42, aPhase * 0.42 + 0.38, uBuild);
        float ease = 1.0 - pow(1.0 - t, 3.0);
        // Spiral gracefully inward toward the petals!
        float swirl = (1.0 - ease) * 2.2;
        float cs = cos(swirl);
        float sn = sin(swirl);
        vec3 p0 = vec3(position.x * cs - position.z * sn, position.y, position.x * sn + position.z * cs);
        vec3 pos = mix(p0, aEnd, ease);
        pos.y += sin(uTime * 1.8 + aPhase * 12.0) * 0.05 * (1.0 - ease * 0.6);

        vec4 mv = modelViewMatrix * vec4(pos, 1.0);
        float dist = max(1.2, -mv.z);
        gl_PointSize = clamp((24.0 / dist) * uPixelRatio, 2.0, 9.5);
        // Luminous while flying in, then melts softly into the completed rose petals!
        float fadeOut = 1.0 - smoothstep(0.62, 0.96, t);
        vAlpha = smoothstep(0.0, 0.14, uBuild) * (0.22 + 0.78 * fadeOut);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vec2 d = gl_PointCoord - vec2(0.5);
        // Elongated luminous word-streak particle
        float r = length(vec2(d.x * 0.7, d.y * 1.65));
        if (r > 0.5) discard;
        float glow = smoothstep(0.5, 0.05, r);
        gl_FragColor = vec4(vColor * 1.35, glow * vAlpha);
      }
    `,transparent:!0,depthWrite:!1,blending:Tr,vertexColors:!0});return t.add(new Wo(b,R)),l.push(b),c.push(R),t.position.y=.25,{group:t,petals:a,sepals:y,stemGeom:E,stemTotalIndices:w,leaves:L,swarmMat:R,heartCore:p,dispose:()=>{l.forEach(F=>F.dispose()),c.forEach(F=>F.dispose())}}}function K4({active:s,progressRef:e}){const t=S.useRef(null),[r,a]=S.useState(null),[l,c]=S.useState(1),d=S.useRef({zoom:1,targetZoom:1,panX:0,panY:0,targetPanX:0,targetPanY:0}),f=S.useRef(-1),m=(g,E,w,x,_)=>{const L=Math.max(0,(w-1)*x*.42),A=Math.max(0,(w-1)*_*.42);return[Math.max(-L,Math.min(L,g)),Math.max(-A,Math.min(A,E))]},p=g=>{const E=t.current,w=d.current,x=Math.max(1,Math.min(4.5,Number((w.targetZoom+g).toFixed(2))));if(w.targetZoom=x,x<=1.02)w.targetPanX=0,w.targetPanY=0;else if(E){const[_,L]=m(w.targetPanX,w.targetPanY,x,E.clientWidth,E.clientHeight);w.targetPanX=_,w.targetPanY=L}c(x)},v=()=>{const g=d.current;g.targetZoom=1,g.targetPanX=0,g.targetPanY=0,f.current=-1,a(null),c(1)},y=()=>{v(),e.birth=performance.now(),ln.playChime([523.25,659.25,783.99,1046.5])};return S.useEffect(()=>{const g=t.current;if(!g||!s)return;const E=g.getContext("2d");let w;f.current=-1,a(null);let x=g.clientWidth,_=g.clientHeight,L=[];const A=($,fe)=>{const ue=fe-(innerHeight<=540&&innerWidth>innerHeight?4:94),Le=$<640||ue<420;return{cx:$*.5,cy:ue*(Le?.51:.47),usableH:ue,isMob:Le}},T=()=>{L=[];const{cx:$,cy:fe,usableH:ue,isMob:Le}=A(x,_),Pe=Le?Math.min(x*.92/32,ue*.88/29.5):Math.min(x*.86/32,ue*.88/30),Oe=[];for(let le=0;le<240;le++){const pe=le/240*Math.PI*2,Ue=16*Math.pow(Math.sin(pe),3),Te=13*Math.cos(pe)-5*Math.cos(2*pe)-2*Math.cos(3*pe)-Math.cos(4*pe);Oe.push({x:$+Ue*Pe,y:fe-Te*Pe,t:pe})}const Y=le=>{const pe=[];for(let Te=0;Te<Oe.length;Te++){const Ee=Oe[Te],Ye=Oe[(Te+1)%Oe.length];if(Ee.y<=le&&Ye.y>le||Ye.y<=le&&Ee.y>le){const be=(le-Ee.y)/(Ye.y-Ee.y);pe.push(Ee.x+be*(Ye.x-Ee.x))}}pe.sort((Te,Ee)=>Te-Ee);const Ue=[];for(let Te=0;Te+1<pe.length;Te+=2)Ue.push([pe[Te],pe[Te+1]]);return Ue},it=fe-(Le?11.45:12.6)*Pe,Ze=fe+(Le?16.55:16.4)*Pe,Ie=Le?Math.max(10.6,Math.min(13.8,Pe*1.14)):Math.max(14.5,Math.min(19.5,ue/26)),ye=Le?16:26,De=Le?2:3,Ce=Le?5.2:8,U=Le?22:9;let C=0;const ee=[];for(let le=it;le<=Ze;le+=Ie){const pe=Y(le);for(const[Ue,Te]of pe){const Ee=Te-Ue;if(Ee<ye)continue;const Ye=[];let be=Ue+De;for(;be<Te-(Le?6:10);){let Je=null,Ge=0,ot=Le?8.6:11.5;for(let rt=0;rt<U;rt++){const yt=is[(C+rt)%is.length],Q=Le?Math.max(7.6,Math.min(9.8,Pe*.76)):Math.max(10.2,Math.min(13.2,Pe*.78));E.font=`500 ${Q}px "Playfair Display", Georgia, serif`;const Be=E.measureText(yt.text).width;if(be+Be<=Te-De){Je=yt,Ge=Be,ot=Q,C=(C+rt+1)%is.length;break}}if(!Je)break;Ye.push({item:Je,w:Ge,fs:ot}),be+=Ge+Ce}if(Ye.length===0)continue;const je=Ye.reduce((Je,Ge)=>Je+Ge.w,0)+(Ye.length-1)*Ce;let tt=Ue+(Ee-je)*.5;Ye.forEach(Je=>{const Ge=tt+Je.w*.5,ot=le;let rt=1/0,yt=0;for(let Be=0;Be<Oe.length;Be+=2){const ve=Ge-Oe[Be].x,Ae=ot-Oe[Be].y,Xe=ve*ve+Ae*Ae;Xe<rt&&(rt=Xe,yt=Oe[Be].t)}const Q=Math.sqrt(rt)/Math.max(1,Pe*10);ee.push({x:Ge,y:ot,w:Je.w,item:Je.item,fontSize:Je.fs,distToEdge:Q,outline:Je===Ye[0]||Je===Ye[Ye.length-1]||le-it<Ie,contourT:yt,phase:Math.random()*Math.PI*2}),tt+=Je.w+Ce})}}ee.forEach(le=>{le.ring=le.outline?0:1+Math.floor(le.distToEdge*5.7),le.sortKey=le.ring*7+le.contourT}),ee.sort((le,pe)=>le.sortKey-pe.sortKey);const he=ee.filter(le=>!le.ring).length;L=ee.map((le,pe)=>({...le,revealAt:pe<he?2.95*le.contourT/(Math.PI*2):3+3.45*(pe-he)/Math.max(1,ee.length-he)}))};let W=0,I=0,k=null;const N=()=>{const $=g.clientWidth,fe=g.clientHeight;if($<=0||fe<=0||W>0&&Math.abs($-W)<2&&Math.abs(fe-I)<120)return;W=$,I=fe;const ue=Math.min(window.devicePixelRatio||1,2.5);x=$,_=fe,g.width=x*ue,g.height=_*ue,E.setTransform(ue,0,0,ue,0,0),T()},b=()=>{clearTimeout(k),k=setTimeout(N,160)};N(),window.addEventListener("resize",b);const R=($,fe)=>{const ue=g.getBoundingClientRect(),Le=$-ue.left,Pe=fe-ue.top,Oe=d.current,{cx:Y,cy:it}=A(x,_),Ze=(Le-(Y+Oe.panX))/Oe.zoom+Y,Ie=(Pe-(it+Oe.panY))/Oe.zoom+it;let ye=-1,De=1/0;const Ce=12/Oe.zoom,U=14/Oe.zoom;for(let C=0;C<L.length;C++){const ee=L[C],he=ee.w*.55+Ce,le=Math.abs(Ze-ee.x),pe=Math.abs(Ie-ee.y);if(le<=he&&pe<=U){const Ue=le/he*.6+pe/U;Ue<De&&(De=Ue,ye=C)}}ye!==f.current&&(f.current=ye,a(ye>=0?L[ye].item:null))};let F=!1,V=0,H=0,J=0,ae=0,ne=0,ce=1;const B=$=>{if(F&&d.current.targetZoom>1.02){const fe=d.current,[ue,Le]=m(J+($.clientX-V),ae+($.clientY-H),fe.targetZoom,x,_);fe.targetPanX=ue,fe.targetPanY=Le}R($.clientX,$.clientY)},de=$=>{R($.clientX,$.clientY),d.current.targetZoom>1.02&&(F=!0,V=$.clientX,H=$.clientY,J=d.current.targetPanX,ae=d.current.targetPanY)},q=()=>{F=!1},z=()=>{F=!1,f.current=-1,a(null)},j=$=>{if(s){$.preventDefault();const fe=-$.deltaY*.004;p(fe)}},we=$=>{if($.touches.length===2){const fe=$.touches[0].clientX-$.touches[1].clientX,ue=$.touches[0].clientY-$.touches[1].clientY;ne=Math.hypot(fe,ue),ce=d.current.targetZoom}else if($.touches.length===1){const fe=$.touches[0];R(fe.clientX,fe.clientY),F=!0,V=fe.clientX,H=fe.clientY,J=d.current.targetPanX,ae=d.current.targetPanY}},X=$=>{if($.touches.length===2&&ne>10){$.preventDefault();const fe=$.touches[0].clientX-$.touches[1].clientX,ue=$.touches[0].clientY-$.touches[1].clientY,Le=Math.hypot(fe,ue)/ne,Pe=Math.max(1,Math.min(4.5,Number((ce*Le).toFixed(2))));d.current.targetZoom=Pe,Pe<=1.02&&(d.current.targetPanX=0,d.current.targetPanY=0),c(Pe)}else if($.touches.length===1){const fe=$.touches[0];if(d.current.targetZoom>1.02){$.preventDefault();const ue=d.current,[Le,Pe]=m(J+(fe.clientX-V),ae+(fe.clientY-H),ue.targetZoom,x,_);ue.targetPanX=Le,ue.targetPanY=Pe}R(fe.clientX,fe.clientY)}},ie=()=>{F=!1,ne=0};g.addEventListener("mousemove",B),g.addEventListener("mousedown",de),window.addEventListener("mouseup",q),g.addEventListener("mouseleave",z),g.addEventListener("wheel",j,{passive:!1}),g.addEventListener("touchstart",we,{passive:!0}),g.addEventListener("touchmove",X,{passive:!1}),g.addEventListener("touchend",ie);let ge=0;const re=()=>{w=requestAnimationFrame(re),ge+=.016;const $=e.birth===0?-1:e.birth>0?(performance.now()-e.birth)/1e3:10,fe=d.current;fe.zoom+=(fe.targetZoom-fe.zoom)*.14,fe.panX+=(fe.targetPanX-fe.panX)*.16,fe.panY+=(fe.targetPanY-fe.panY)*.16,E.clearRect(0,0,x,_);const{cx:ue,cy:Le}=A(x,_),Pe=fe.zoom>1.2?1:1+Math.pow(Math.max(0,Math.sin(ge*2.4)),8)*.028,Oe=E.createRadialGradient(ue+fe.panX,Le+fe.panY,16,ue+fe.panX,Le+fe.panY,Math.min(x,_)*.46*Math.min(2.2,fe.zoom));Oe.addColorStop(0,"rgba(255, 28, 78, 0.24)"),Oe.addColorStop(.55,"rgba(225, 29, 72, 0.07)"),Oe.addColorStop(1,"rgba(0,0,0,0)"),E.fillStyle=Oe,E.fillRect(0,0,x,_),E.save(),E.translate(ue+fe.panX,Le+fe.panY),E.scale(fe.zoom*Pe,fe.zoom*Pe),E.translate(-ue,-Le),E.textAlign="center",E.textBaseline="middle";const Y=f.current,it=e.spread;for(let Ze=0;Ze<L.length;Ze++){const Ie=L[Ze];let ye=Ie.x,De=Ie.y;if(it){const Ue=it*(1.3+Math.sin(Ie.phase)*.45);ye+=(ye-ue)*Ue*2+Math.sin(Ie.phase)*Ue*130,De+=(De-Le)*Ue*2+Math.cos(Ie.phase)*Ue*160}const Ce=$-Ie.revealAt;if(Ce<0)continue;const U=1-$e(0,.42,Ce);ye+=Math.sin(Ie.contourT)*U*6,De-=Math.cos(Ie.contourT)*U*6;const C=Math.min(1,Ce*4.5),ee=Math.max(0,1-Ce*1.65),he=1+ee*.24,le=Ze===Y,pe=.84+.16*Math.sin(ge*2+Ie.phase);if(le)E.font=`700 ${(Ie.fontSize*1.24).toFixed(2)}px "Playfair Display", Georgia, serif`,E.fillStyle="#fff8dc",E.shadowColor="rgba(255, 224, 130, 1)",E.shadowBlur=18,E.fillText(Ie.item.text,ye,De);else{E.font=`500 ${(Ie.fontSize*he).toFixed(2)}px "Playfair Display", Georgia, serif`;const Ue=255,Te=Math.round((Ie.ring===0?128:96)+ee*110),Ee=Math.round((Ie.ring===0?162:139)+ee*90),Ye=Y>=0?.62:1;E.fillStyle=`rgba(${Ue}, ${Te}, ${Ee}, ${(C*pe*Ye).toFixed(3)})`,E.shadowColor=ee>.15?"rgba(255, 220, 232, 0.95)":"rgba(244, 38, 92, 0.78)",E.shadowBlur=it?0:ee>.15?12:Ie.ring===0?6:1,E.fillText(Ie.item.text,ye,De)}}E.restore()};return re(),()=>{cancelAnimationFrame(w),clearTimeout(k),window.removeEventListener("resize",b),g.removeEventListener("mousemove",B),g.removeEventListener("mousedown",de),window.removeEventListener("mouseup",q),g.removeEventListener("mouseleave",z),g.removeEventListener("wheel",j),g.removeEventListener("touchstart",we),g.removeEventListener("touchmove",X),g.removeEventListener("touchend",ie)}},[s]),O.jsxs("div",{"data-lenis-prevent":l>1.02?"":void 0,style:{position:"relative",width:"100%",height:"100%"},children:[O.jsx("canvas",{ref:t,style:{width:"100%",height:"100%",display:"block",cursor:l>1.02?"grab":"pointer",touchAction:l>1.02?"none":"pan-y"}}),O.jsxs("div",{style:{position:"absolute",bottom:"0.35rem",left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:"0.45rem",width:"min(94vw, 520px)",pointerEvents:"none"},children:[O.jsx("div",{style:{padding:"0.4rem 1.05rem",borderRadius:"999px",background:r?"rgba(42, 8, 22, 0.88)":"rgba(20, 6, 12, 0.72)",border:r?"1px solid rgba(253, 230, 138, 0.55)":"1px solid rgba(255, 180, 200, 0.22)",backdropFilter:"blur(14px)",WebkitBackdropFilter:"blur(14px)",fontSize:"0.8rem",color:"#ffe4ef",whiteSpace:"nowrap",maxWidth:"92vw",overflow:"hidden",textOverflow:"ellipsis",transition:"border-color 0.25s ease, background-color 0.25s ease"},children:r?O.jsxs(O.Fragment,{children:[O.jsx("strong",{style:{color:"#fde68a",fontWeight:500},children:r.lang})," — « ",r.text," »"]}):O.jsx("span",{style:{color:"rgba(255, 228, 239, 0.78)"},children:"Zoome et touche un mot pour l’illuminer"})}),O.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:"0.42rem",pointerEvents:"auto"},children:[O.jsx("button",{type:"button",onClick:()=>p(-.7),className:"pill-control","aria-label":"Dézoomer le cœur",disabled:l<=1.01,style:{opacity:l<=1.01?.45:1},children:O.jsx(v1,{size:14,weight:"light"})}),O.jsxs("button",{type:"button",onClick:()=>l>1.05?v():p(1.2),className:"pill-control",children:[O.jsx(_1,{size:14,weight:"light"}),O.jsx("span",{children:l>1.05?`${l.toFixed(1)}× · Retour`:"Zoomer"})]}),O.jsx("button",{type:"button",onClick:()=>p(.75),className:"pill-control","aria-label":"Zoomer davantage",children:O.jsx("span",{children:"+"})}),O.jsxs("button",{type:"button",onClick:y,className:"pill-control","aria-label":"Revoir l'animation du cœur",children:[O.jsx(qf,{size:14,weight:"light"}),O.jsx("span",{children:"Revoir"})]})]})]})]})}function Km({progressRef:s,chapter:e}){const t=S.useRef(null),r=S.useRef(null),a=e===4?"heart":"rose",[l,c]=S.useState(1),[d,f]=S.useState("rotate"),m=S.useRef(a),p=S.useRef(null),v=S.useRef(null);S.useEffect(()=>{x()},[e]);const y=S.useRef("rotate"),g=S.useRef({zoom:1,targetZoom:1,panX:0,panY:-.35,targetPanX:0,targetPanY:-.35}),E=(L,A)=>[Math.max(-2.1,Math.min(2.1,L)),Math.max(-2.85,Math.min(1.65,A))],w=L=>{const A=g.current,T=Math.max(1,Math.min(16,Number((A.targetZoom+L).toFixed(2))));A.targetZoom=T,T<=1.02?(A.targetPanX=0,A.targetPanY=-.35,y.current="rotate",f("rotate")):T>1.35&&A.zoom<=1.35&&(A.targetPanY=.46,y.current="pan",f("pan")),c(T)},x=()=>{const L=g.current;L.targetZoom=1,L.targetPanX=0,L.targetPanY=-.35,y.current="rotate",f("rotate"),c(1)},_=()=>{const L=y.current==="pan"?"rotate":"pan";y.current=L,f(L)};return S.useEffect(()=>{if(e===4)return;const L=r.current;if(!L)return;const A=L.clientWidth,T=L.clientHeight,W=new Fo,I=new li(40,A/T,.06,100);let k=Math.max(10.2,6.6*T/A);I.position.set(0,-.15,k);const N=new oh({antialias:!0,alpha:!0,powerPreference:"high-performance"});N.setPixelRatio(Math.min(window.devicePixelRatio||1,A<768?1.5:2)),N.setSize(A,T),N.setClearColor(0,0),N.toneMapping=Oc,N.toneMappingExposure=1.06,L.appendChild(N.domElement);const b=N.capabilities.getMaxAnisotropy(),R=[0,1,2,3].map(ye=>qm(ye,!1,b)),F=qm(7,!0,b),V=$4(R,F);W.add(V.group);let H=!1,J=0,ae=0,ne=0,ce=.43,B=0,de=1,q=0,z=0;const j=ye=>{if(ye.touches&&ye.touches.length===2){H=!1,B=Math.hypot(ye.touches[0].clientX-ye.touches[1].clientX,ye.touches[0].clientY-ye.touches[1].clientY),de=g.current.targetZoom,q=(ye.touches[0].clientX+ye.touches[1].clientX)*.5,z=(ye.touches[0].clientY+ye.touches[1].clientY)*.5;return}H=!0;const De=ye.touches?ye.touches[0]:ye;J=De.clientX,ae=De.clientY},we=ye=>{const De=g.current;if(ye.touches&&ye.touches.length===2&&B>10){ye.preventDefault();const he=Math.hypot(ye.touches[0].clientX-ye.touches[1].clientX,ye.touches[0].clientY-ye.touches[1].clientY),le=(ye.touches[0].clientX+ye.touches[1].clientX)*.5,pe=(ye.touches[0].clientY+ye.touches[1].clientY)*.5,Ue=Math.max(1,Math.min(16,Number((de*(he/B)).toFixed(2))));w(Ue-De.targetZoom);const Te=.0065/Math.max(1,De.zoom*.65),[Ee,Ye]=E(De.targetPanX-(le-q)*Te,De.targetPanY+(pe-z)*Te);De.targetPanX=Ee,De.targetPanY=Ye,q=le,z=pe;return}if(!H)return;const Ce=ye.touches?ye.touches[0]:ye,U=Ce.clientX-J,C=Ce.clientY-ae;if(J=Ce.clientX,ae=Ce.clientY,y.current==="pan"||ye.shiftKey){ye.cancelable&&ye.preventDefault();const he=.0085/Math.max(.85,De.zoom*.65),[le,pe]=E(De.targetPanX-U*he,De.targetPanY+C*he);De.targetPanX=le,De.targetPanY=pe}else ne+=U*.009,ce=Math.max(-.55,Math.min(1.15,ce+C*.007))},X=()=>{H=!1,B=0},ie=ye=>{m.current==="rose"&&(ye.preventDefault(),w(-ye.deltaY*.0045))},ge=N.domElement;ge.addEventListener("mousedown",j),window.addEventListener("mousemove",we),window.addEventListener("mouseup",X),ge.addEventListener("wheel",ie,{passive:!1}),ge.addEventListener("touchstart",j,{passive:!0}),ge.addEventListener("touchmove",we,{passive:!1}),window.addEventListener("touchend",X);let re=null;const $=()=>{if(!L)return;const ye=L.clientWidth,De=L.clientHeight;ye<=0||De<=0||(k=Math.max(10.2,6.6*De/ye),I.aspect=ye/De,I.updateProjectionMatrix(),N.setPixelRatio(Math.min(window.devicePixelRatio||1,ye<768?1.5:2)),N.setSize(ye,De))},fe=()=>{clearTimeout(re),re=setTimeout($,140)};window.addEventListener("resize",fe);const ue=v.current,Le=ue.getContext("2d"),Pe=new Z,Oe=is.map(({text:ye},De)=>({text:ye,phase:De*2.39996,speed:1.55+De%9*.13,green:De%5===0,seed:De*71%117/117}));function Y(ye){if(ye>=6.8||ye<0){ue.hidden||(ue.hidden=!0);return}ue.hidden=!1;const De=L.clientWidth,Ce=L.clientHeight,U=Math.min(1.6,devicePixelRatio);(ue.width!==Math.floor(De*U)||ue.height!==Math.floor(Ce*U))&&(ue.width=De*U,ue.height=Ce*U),Le.setTransform(U,0,0,U,0,0),Le.clearRect(0,0,De,Ce),Le.textAlign="center",Le.textBaseline="middle",Le.font="italic "+Math.max(10,Math.min(De*.033,17))+"px Georgia,serif";for(const C of Oe){const ee=C.green?2.45:6.48,he=(ye-C.seed*(ee-C.speed))/C.speed;if(he<=0||he>=1)continue;const pe=1-$e(0,1,he),Ue=C.phase+pe*1.85;if(C.green)Pe.set(.1*Math.sin(C.phase),-3.1+C.seed*2.85,0);else{const Ye=V.petals[Math.min(53,Math.floor(C.seed*54))],be=Ye.mesh.geometry.attributes.position;Pe.fromBufferAttribute(be,Math.floor(be.count*(.48+.38*Math.abs(Math.sin(C.phase))))),Pe.applyMatrix4(Ye.mesh.matrixWorld).project(I)}C.green&&Pe.applyMatrix4(V.group.matrixWorld).project(I);const Te=(Pe.x+1)*De/2+Math.cos(Ue)*De*.73*pe,Ee=(1-Pe.y)*Ce/2+Math.sin(Ue)*Ce*.41*pe;Le.globalAlpha=$e(0,.24,he)*(1-$e(.72,1,he))*.97*$e(Ce*.14,Ce*.23,Ee)*(1-$e(Ce*.68,Ce*.8,Ee)),Le.fillStyle=C.green?"#7decb4":C.phase%3>1?"#ff8bcb":"#ffd9ea",Le.fillText(C.text,Te,Ee)}}let it,Ze=0;const Ie=()=>{it=requestAnimationFrame(Ie);const ye=s.current,De=Mr(ye,.654,.672,.79,.808);if(t.current&&(t.current.style.opacity=De.toFixed(3),t.current.style.visibility=De>.004?"visible":"hidden",t.current.style.pointerEvents=De>.45?"auto":"none"),De<=.004)return;Ze+=.016;const Ce=s.birth===0?-1:s.birth>0?(performance.now()-s.birth)/1e3:10,C=.54*Math.min(1,Math.max(0,Ce/7.6));if(p.current&&(Ce<7||p.current.textContent!=="117")){const Te=Oe.filter(Ee=>Ce>=Ee.seed*((Ee.green?2.45:6.48)-Ee.speed)+.75*Ee.speed).length;p.current.textContent!==String(Te)&&(p.current.textContent=String(Te))}const ee=$e(.04,.505,C),he=$e(.005,.162,C);V.stemGeom.setDrawRange(0,Math.floor(V.stemTotalIndices*he)),V.leaves.forEach(Te=>{const Ee=Math.max(0,Math.min(1,(C-Te.startAt)/.1)),Ye=1-Math.pow(1-Ee,3);Te.mesh.scale.setScalar(Math.max(.001,Ye)),Te.mat.uniforms.uWrite.value=Ye}),V.sepals.forEach((Te,Ee)=>{const Ye=Math.max(0,Math.min(1,(C-.1-Ee*.012)/.1)),be=1-Math.pow(1-Ye,3);Te.mesh.scale.setScalar(Math.max(.001,be)),Te.mat.uniforms.uWrite.value=be}),V.heartCore.scale.setScalar(Math.max(.01,$e(.04,.18,ee)));for(let Te=0;Te<V.petals.length;Te++){const Ee=V.petals[Te],Ye=Ee.q*.56,be=Math.max(0,Math.min(1,(ee-Ye)/.44)),je=1-Math.pow(1-be,3);Ee.mesh.scale.setScalar(Math.max(.001,.25+je*.75));const tt=$e(.02+.28*(1-Ee.q),.84,s.flightOut||0);Ee.mesh.rotation.x=Ee.closedTilt+(Ee.openTilt-Ee.closedTilt)*$e(.18,1,be)+tt*.43,Ee.mesh.position.y=.16-Math.pow(Ee.q,1.32)*.36+tt*(.3+Ee.q*1.1),Ee.mesh.position.z=Ee.baseZ*(.45+.55*je)+tt*(.15+Ee.q*.87),Ee.mat.uniforms.uWrite.value=je*(1-tt),Ee.mat.uniforms.uOpacity.value=$e(0,.14,be)}V.swarmMat.uniforms.uBuild.value=ee,V.swarmMat.uniforms.uTime.value=Ze;const le=g.current;le.zoom+=(le.targetZoom-le.zoom)*.14,le.panX+=(le.targetPanX-le.panX)*.14,le.panY+=(le.targetPanY-le.panY)*.14;const pe=k;s.flightOut&&(le.targetZoom=1,le.targetPanX=0,le.targetPanY=-.35),Math.abs(I.zoom-le.zoom)>5e-4&&(I.zoom=le.zoom,I.updateProjectionMatrix()),I.position.set(le.panX,le.panY+.22/le.zoom,pe),I.lookAt(le.panX,le.panY,0),!H&&le.zoom<1.25&&(ne+=.0028);const Ue=C*Math.PI*1.85;V.group.rotation.y+=(Ue+ne-V.group.rotation.y)*.08,V.group.rotation.x+=(ce-V.group.rotation.x)*.08,V.group.position.y=.28+Math.sin(Ze*1.1)*.035,N.render(W,I),Y(Ce),s.capture&&!s.points&&(s.points=s.capture(N.domElement))};return Ie(),()=>{cancelAnimationFrame(it),clearTimeout(re),window.removeEventListener("resize",fe),ge.removeEventListener("mousedown",j),window.removeEventListener("mousemove",we),window.removeEventListener("mouseup",X),ge.removeEventListener("wheel",ie),ge.removeEventListener("touchstart",j),ge.removeEventListener("touchmove",we),window.removeEventListener("touchend",X),V.dispose(),R.forEach(ye=>ye.dispose()),F.dispose(),N.dispose(),ge.parentNode===L&&L.removeChild(ge)}},[s]),O.jsxs("div",{ref:t,className:"stage-layer love "+a+(l>1.3?" macro":""),style:{zIndex:32,opacity:e===4?1:0,visibility:e===4?"visible":"hidden",pointerEvents:e===4?"auto":"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[O.jsx("div",{ref:r,"data-lenis-prevent":a==="rose"&&(l>1.02||d==="pan")?"":void 0,style:{position:"absolute",inset:0,width:"100%",height:"100%",cursor:d==="pan"?"move":"grab",touchAction:a==="rose"&&(l>1.02||d==="pan")?"none":"pan-y",zIndex:1,opacity:a==="rose"?1:0,pointerEvents:a==="rose"?"auto":"none",transition:"opacity 0.75s cubic-bezier(0.32, 0.72, 0, 1)"}}),O.jsx("canvas",{className:"swarm",ref:v,"aria-hidden":"true"}),O.jsxs("div",{className:"scene-top-header",children:[O.jsx("div",{style:{fontSize:"0.76rem",letterSpacing:"0.14em",color:"rgba(255, 204, 224, 0.8)",marginBottom:"0.4rem",fontVariantNumeric:"tabular-nums"},children:e===3?O.jsxs(O.Fragment,{children:[O.jsx("span",{ref:p,children:"117"})," langues"]}):"117 langues"}),O.jsx("h2",{className:"story-display",style:{fontSize:"clamp(1.75rem, 4.3vw, 3.15rem)",color:"#fff6f9",maxWidth:"680px",margin:"0 auto"},children:a==="rose"?O.jsxs(O.Fragment,{children:["Une rose tissée de"," ",O.jsx("span",{style:{fontStyle:"italic",color:"#fda4af",whiteSpace:"nowrap"},children:"« Je t’aime »"})]}):O.jsxs(O.Fragment,{children:["Et mon cœur ",O.jsx("span",{style:{fontStyle:"italic",color:"#fde68a"},children:"qui bat pour toi."})]})})]}),O.jsx("div",{style:{position:"relative",width:"100%",height:"100%",minHeight:0,flex:1,zIndex:5,display:a==="heart"?"block":"none",pointerEvents:a==="heart"?"auto":"none",transition:"opacity 0.75s cubic-bezier(0.32, 0.72, 0, 1)"},children:a==="heart"&&O.jsx(K4,{active:!0,progressRef:s})}),O.jsx("div",{className:"scene-bottom-dock",children:a==="rose"&&O.jsxs("div",{style:{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"0.42rem"},children:[O.jsx("button",{type:"button",onClick:()=>w(-.75),className:"pill-control","aria-label":"Dézoomer la rose",disabled:l<=1.01,style:{opacity:l<=1.01?.45:1},children:O.jsx(v1,{size:14,weight:"light"})}),O.jsxs("button",{type:"button",onClick:()=>l>1.05?x():w(7.5),className:"pill-control",children:[O.jsx(_1,{size:14,weight:"light"}),O.jsx("span",{children:l>1.05?`${l.toFixed(1)}× · Retour`:"Zoomer"})]}),O.jsx("button",{type:"button",onClick:()=>w(1.75),className:"pill-control","aria-label":"Zoomer davantage",children:O.jsx("span",{children:"+"})}),O.jsx("button",{className:"pill-control replay-rose","aria-label":"Revoir l’éclosion",onClick:()=>{x(),s.birth=performance.now()},children:O.jsx(qf,{size:16})}),O.jsx("button",{type:"button",onClick:_,className:`pill-control ${d==="pan"?"active":""}`,"aria-label":"Basculer entre déplacer et tourner",children:d==="pan"?O.jsxs(O.Fragment,{children:[O.jsx(Rv,{size:14,weight:"light"}),O.jsx("span",{children:"Déplacer"})]}):O.jsxs(O.Fragment,{children:[O.jsx(p1,{size:14,weight:"light"}),O.jsx("span",{children:"Tourner"})]})})]})})]})}const J4=["rose_red","orchid_pearl","rose_peach","rose_pink","orchid_purple"];function wc(s,e,t,r){const a=document.createElement("canvas");a.width=a.height=216;const l=a.getContext("2d");l.translate(108,108);for(let c=0;c<3;c++){const d=l.createRadialGradient(0,0,9,0,0,103);d.addColorStop(0,t),d.addColorStop(.48,s),d.addColorStop(.9,e),d.addColorStop(1,"#fff6de");for(let f=0;f<r;f++){l.rotate(Math.PI*2/r),l.beginPath(),l.moveTo(0,0);const m=168/r+5,p=89+11*Math.sin(f*7.9+c);l.bezierCurveTo(-m,-25,-m*1.6,-p-9,0,-p),l.bezierCurveTo(m,-p-12,m*1.7,-p*.63,0,0),l.shadowColor="#56123170",l.shadowBlur=2,l.fillStyle=d,l.fill(),l.shadowBlur=0,l.strokeStyle="#fff9eb47",l.lineWidth=.85,l.stroke();for(let v=-2;v<=2;v++)l.beginPath(),l.moveTo(0,-12),l.quadraticCurveTo(v*5,-52,v*4,-p+6),l.stroke()}l.scale(.83,.83),l.rotate(.26)}for(let c=0;c<320;c++){const d=2.4*c,f=Math.sqrt(c)*2.1;l.fillStyle=["#984025","#ed832d","#ffd44d","#fff3bd"][c%4],l.beginPath(),l.arc(Math.cos(d)*f,Math.sin(d)*f,2.7,0,7),l.fill()}return a}function Q4({open:s,enter:e}){const t=S.useRef(),r=S.useRef(null);return S.useEffect(()=>{r.current=s?performance.now():null},[s]),S.useEffect(()=>{const a=t.current,l=a.getContext("2d"),c=J4.map(I=>{const k=new Image;return k.src="./assets/"+I+".png",k});c.push(wc("#e35855","#ffbbb5","#a80f4f",13),wc("#f79b45","#ffe4a8","#ac383a",16),wc("#ae719d","#ffe7f9","#881e58",11),wc("#fff2d6","#fff","#f8975d",15));let d,f,m,p,v,y,g=0;const E={x:-1e3,y:-1e3},w=performance.now(),x=I=>(Math.sin(I*15.422+7.13)*48372.07%1+1)%1;function _(){d=a.clientWidth,f=a.clientHeight,m=Math.min(d,f),p=Math.min(devicePixelRatio,1.8,Math.sqrt(19e5/(d*f))),a.width=d*p,a.height=f*p,v=[];const I=m*.124;for(let k=-1;k<=f/I+1;k++)for(let N=-1;N<=d/I+1;N++){const b=(k+3)*199+N+77,R=(N+x(b)*.78)*I-d/2,F=(k+x(b+11)*.75)*I-f/2,V=Math.hypot(R,F),H=Math.hypot(R/Math.min(d*.49,410),F/Math.min(f*.28,245));v.push({x:R,y:F,d:V,hole:H,k:x(b+7),seed:x(b+9),img:Math.floor(x(b+21)*c.length)})}v.sort((k,N)=>k.k-N.k)}const L=I=>{E.x=I.clientX-d/2,E.y=I.clientY-f/2},A=()=>{E.x=E.y=-1e3};window.addEventListener("pointermove",L),window.addEventListener("pointerdown",L),window.addEventListener("pointerup",A),window.addEventListener("resize",_),_();const T=matchMedia("(prefers-reduced-motion: reduce)").matches;function W(I){y=requestAnimationFrame(W);const k=r.current===null?0:(I-r.current)/1e3;if(g&&I-g<30&&!k)return;g=I;const N=T?4:.29+(I-w)/1e3;l.setTransform(p,0,0,p,d*p/2,f*p/2),l.clearRect(-d/2,-f/2,d,f);for(const b of v){const{x:R,y:F,k:V,d:H,seed:J,hole:ae}=b,ne=$e(0,.61,N-H/Math.hypot(d,f)*1.75-J*.24),B=1-$e(1.02,1.9,N-.15*J)*(1-$e(.86,1.27,ae)),de=T?0:$e(0,.44,k-.12*V),q=T?0:$e(.42,1.46,k-.18*J),z=(B+(1-B)*de)*ne;if(z<.16)continue;const j=b.img,we=c[j].width?c[j]:c[6],X=Math.hypot(d,f)*q*(.7+V*.39),ie=Math.atan2(F,R)+.36*q+.19*(1-ne),ge=R-E.x,re=F-E.y,$=Math.hypot(ge,re),fe=T||k?0:Math.max(0,1-$/(m*.29))**2*m*.115,ue=T?0:Math.sin(N*1.08+J*9),Le=m*(.178+V*.115)*z*(1+.04*ue+de*.3);l.save(),l.translate(Math.cos(ie)*(H*(.66+.34*ne)+X)+ge*fe/($+1),Math.sin(ie)*(H*(.66+.34*ne)+X)+re*fe/($+1)+ue*3),l.rotate(J*6+.14*ue-.91*(1-ne)+q*(V-.5)*5),l.drawImage(we,-Le*.5,-Le*.5,Le,Le),l.restore()}}return W(w),()=>{cancelAnimationFrame(y),window.removeEventListener("resize",_),window.removeEventListener("pointermove",L),window.removeEventListener("pointerdown",L),window.removeEventListener("pointerup",A)}},[]),O.jsxs("div",{className:"blooms"+(s?" part":""),onClick:s?void 0:e,children:[O.jsx("canvas",{"aria-hidden":"true",ref:t}),O.jsxs("div",{className:"dedication",children:[O.jsx("small",{children:"Joyeux anniversaire"}),O.jsxs("h1",{children:["Pour ",O.jsx("i",{children:"Jade"})]}),O.jsx("p",{children:"Un jardin qui ne fane jamais."}),O.jsxs("button",{className:"start",disabled:s,children:["Viens, je t’emmène ",O.jsx(a1,{})]}),O.jsx("span",{children:"De Babere, avec amour"})]})]})}const Jm=(s,e,t)=>s+(e-s)*t,_g=s=>Math.max(0,Math.min(1,s)),Lc=s=>(Math.sin(s*17.217)*4397.43%1+1)%1;function eS(s){const e=document.createElement("canvas"),t=100/Math.min(s.width,s.height);e.width=Math.floor(s.width*t),e.height=Math.floor(s.height*t);const r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(s,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height).data,l=[];for(let c=0;c<a.length;c+=4){const d=a[c],f=a[c+2],m=a[c+1];if(a[c+3]<38||Math.max(d,m,f)<31)continue;const p=(c/4%e.width+.5)/e.width-.5,v=(Math.floor(c/4/e.width)+.5)/e.height-.5;l.push({x:p,y:v,hue:"rgb("+Math.min(255,d*1.4+30)+","+Math.min(255,m*1.25+15)+","+Math.min(255,f*1.3+18)+")",angle:Math.atan2(v,p)})}return l.sort((c,d)=>c.angle-d.angle)}function tS(s,e,t,r){const a=s.getContext("2d"),l=1550;let c,d,f;const m=Array.from({length:l},(v,y)=>({k:Lc(y+51),j:Lc(y+291),a:Lc(y+46)*6.283}));function p(v,y,g){return v!=null&&v.length?v[Math.floor(_g(y)*.999*v.length)]:{x:.26*Math.cos(g.a)*g.k,y:.21*Math.sin(g.a)*g.k,hue:"#ffbd93"}}return v=>{if(c!==s.clientWidth||d!==s.clientHeight){c=s.clientWidth,d=s.clientHeight,f=Math.min(c,d);const g=Math.min(devicePixelRatio,1.5);s.width=c*g,s.height=d*g,a.setTransform(g,0,0,g,c*g/2,d*g/2)}a.clearRect(-c/2,-d/2,c,d);const y=$e(.03,.31,v)*(1-$e(.68,.98,v));if(y)for(let g=0;g<l;g++){const E=m[g],w=E.k,x=$e(.08+.17*w,.82+w*.14,v),_=Math.sin(Math.PI*x),L=p(e.points,g/l,E),A=p(t.points,(g/l+.08*E.j)%1,E);let T=Jm(L.x,A.x,x)*c,W=Jm(L.y,A.y,x)*d;const I=_*(.6+w*2.7)*(r===1?1:-1),k=_*f*(r===1?.06+.32*E.j:.05+.16*E.j),N=T*Math.cos(I)-W*Math.sin(I)+k*Math.cos(E.a+I),b=W*Math.cos(I)+T*Math.sin(I)+k*Math.sin(E.a+I)-_*f*(r===2?.18:.04),R=f*.006*(1+1.6*_*w);a.globalAlpha=y*(.5+.5*w),a.fillStyle=x>E.j?A.hue:L.hue,r===1&&x<.36?a.fillRect(N,b,R*1.9,R*1.9):(a.beginPath(),a.ellipse(N,b,R*1.35,R*.55,E.a+I,0,6.284),a.fill())}}}function nS(s,e){const t=[...s.querySelectorAll(".cascade-polaroid")],r=s.querySelector(".envelope-shell"),a=r==null?void 0:r.getBoundingClientRect(),l=a?a.left+a.width/2:innerWidth/2,c=a?a.top+a.height/2:innerHeight*.45,d=t.map((m,p)=>{const v=m.getBoundingClientRect();return v.right<-50||v.left>innerWidth+50||!v.width?null:{card:m,x:l-v.left-v.width/2,y:c-v.top-v.height/2,k:Lc(p+5),a:m.style.transform}}).filter(Boolean);return{reset:()=>d.forEach(({card:m,a:p})=>{m.style.transform=p,m.style.opacity=""}),draw(m){if(d.forEach(({card:p,x:v,y,k:g,a:E})=>{const w=e===4?1-$e(.24+g*.22,.83+.17*g,m):$e(g*.19,.68+g*.16,m),x=Math.sin(w*Math.PI);p.style.transform="translate3d("+(v*w+(g-.5)*x*112)+"px,"+(y*w-x*innerHeight*(e===4?.14:.05))+"px,0) rotate("+(g-.5)*x*90+"deg) scale("+(1-w*(e===4?.98:.32))+") "+E,p.style.opacity=1-$e(.79,1,w)}),r){const p=$e(.44,.9,m);r.style.transform="perspective(800px) rotateX("+-69*(1-p)+"deg) rotate("+-5*p+"deg) scale("+(.52+p*.48)+")",r.style.opacity=p}}}}function iS(s,e,t,r,a,l){const c=Math.min(r,a),d=a<r,f=s.querySelector(".chapter"+c),m=s.querySelector(".chapter"+(c+1)),p=t[c],v=t[c+1],y=matchMedia("(prefers-reduced-motion: reduce)").matches,g=y?340:[2700,2140,2360,2110,2090,2020][c],E=p.current,w=c===1||c===2?tS(e,p,v,c):null,x=c>=4?nS(s,c):null;w&&c===1&&(p.capture=v.capture=eS,p.points=v.points=null);const _=s.querySelector(".whisper");function L(N){!d&&v.birth===0&&N>=(c===2?.37:.25)&&(v.birth=performance.now());let b=1-$e(.28,.65,N),R=$e(.35,.76,N);if(!y)switch(c){case 0:{p.dive=$e(0,.61,N),p.sleep=N>.57,v.sleep=N<.31;const F=$e(.3,1,N);v.current=.287+.098*F,b=1-$e(.4,.6,N),R=$e(.34,.56,N);const V=1-$e(.33,.86,N);m.style.transform="scale("+(1+1.12*V)+") rotate("+-8*V+"deg)";break}case 1:case 2:{w(N),b=1-$e(.11,.44,N),R=$e(.57,.91,N),c===2&&(R=$e(.33,.69,N),b=1-$e(.09,.47,N));break}case 3:{b=1-$e(.12,.77,N),R=$e(.22,.51,N),p.flightOut=N,f.style.transform="scale("+(1-.53*$e(0,.8,N))+") rotate("+-28*$e(0,.8,N)+"deg)";break}case 4:{p.spread=$e(.03,.67,N),b=1-$e(.25,.68,N),R=$e(.2,.48,N),x.draw(N);break}case 5:{b=1-$e(.64,.86,N),R=$e(.32,.54,N),x.draw(N);break}}if(f.style.opacity=b,m.style.opacity=R,f.style.setProperty("--ui",1-$e(0,.19,N)),m.style.setProperty("--ui",$e(.78,1,N)),_){const F=$e(.14,.37,N)*(1-$e(.61,.85,N));_.style.opacity=y?0:F,_.style.transform="translateY("+(.5-N)*34+"px) scale("+(.92+.08*F)+")"}}let A,T=0,W=0;function I(){cancelAnimationFrame(A);for(const b of[p,v])b.capture=null,b.points=null,b.flightOut=0,b.dive=0,b.sleep=!1,b.flight=1,b.spread=0;p.current=E,v.current=v.rest,x==null||x.reset();for(const b of[f,m])b.style.opacity="",b.style.transform="",b.style.filter="",b.style.removeProperty("--ui");const N=s.querySelector(".envelope-shell");N&&(N.style.opacity="",N.style.transform=""),e.width=1}function k(N){W&&!document.hidden&&(T+=Math.min(N-W,400)),W=N;const b=_g(T/g);L(d?1-b:b),b<1?A=requestAnimationFrame(k):l()}return L(d?1:0),A=requestAnimationFrame(k),I}const Qm=oi.slice(0,15),e1=oi.slice(15);function rS({progressRef:s,onZoom:e}){const t=S.useRef(null),r=S.useRef(null),a=S.useRef(null),[l,c]=S.useState(!1),[d,f]=S.useState(null),[m,p]=S.useState(!1);S.useEffect(()=>{let g;const E=()=>{g=requestAnimationFrame(E);const w=s.current,x=Mr(w,.866,.884,.924,.942);if(r.current&&(r.current.style.opacity=x.toFixed(3),r.current.style.visibility=x>.004?"visible":"hidden",r.current.style.pointerEvents=x>.45?"auto":"none"),!(x<=.004)&&a.current){const _=zc(w,.866,.942),L=.94+Math.min(1,_/.25)*.06+Math.max(0,(_-.78)/.22)*.08;a.current.style.transform=`scale(${L.toFixed(3)})`}};return E(),()=>cancelAnimationFrame(g)},[s]),S.useEffect(()=>{if(d===null||!m)return;const g=setInterval(()=>{f(E=>E===null?null:(E+1)%oi.length)},2800);return()=>clearInterval(g)},[d,m]),S.useEffect(()=>{if(d===null)return;const g=E=>{E.key==="Escape"&&(f(null),p(!1)),E.key==="ArrowRight"&&f(w=>(w+1)%oi.length),E.key==="ArrowLeft"&&f(w=>(w-1+oi.length)%oi.length)};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[d]),S.useEffect(()=>(e(d!==null),()=>e(!1)),[d,e]);const v=d!==null?oi[d]:null,y=g=>{const E=oi.findIndex(w=>w.src===g);f(E>=0?E:0),p(!1)};return O.jsxs("div",{ref:r,className:"stage-layer",style:{zIndex:35,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[O.jsx("div",{className:"scene-top-header",style:{zIndex:12,paddingBottom:"0.5rem"},children:O.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.85rem, 4.1vw, 3rem)",color:"#f8fafc"},children:["Toi, moi ",O.jsx("span",{style:{fontStyle:"italic",color:"#bae6fd"},children:"et nos bêtises."})]})}),O.jsxs("div",{ref:a,className:l?"lane-paused":"",style:{position:"relative",flex:1,display:"flex",flexDirection:"column",justifyContent:"center",gap:"clamp(1rem, 2.4vh, 1.8rem)",overflow:"hidden",padding:"0.5rem 0",maskImage:"linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",WebkitMaskImage:"linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",willChange:"transform"},children:[O.jsx("div",{className:"lane-track-left",children:[...Qm,...Qm].map((g,E)=>O.jsxs("div",{className:"cascade-polaroid",onClick:()=>y(g.src),style:{width:"clamp(146px, 15.5vw, 196px)",transform:`rotate(${g.rotate}deg)`},children:[O.jsx("div",{className:"cascade-photo",children:O.jsx("img",{src:g.src,alt:g.caption,loading:"lazy"})}),O.jsx("div",{className:"cascade-note",children:g.caption})]},`top-${E}`))}),O.jsx("div",{className:"lane-track-right",children:[...e1,...e1].map((g,E)=>O.jsxs("div",{className:"cascade-polaroid",onClick:()=>y(g.src),style:{width:"clamp(146px, 15.5vw, 196px)",transform:`rotate(${-g.rotate}deg)`},children:[O.jsx("div",{className:"cascade-photo",children:O.jsx("img",{src:g.src,alt:g.caption,loading:"lazy"})}),O.jsx("div",{className:"cascade-note",children:g.caption})]},`bot-${E}`))})]}),O.jsxs("div",{className:"scene-bottom-dock row",style:{zIndex:12,paddingTop:"0.4rem"},children:[O.jsxs("button",{type:"button",onClick:()=>c(g=>!g),className:"pill-control",children:[l?O.jsx(sf,{size:14,weight:"light"}):O.jsx(S1,{size:14,weight:"light"}),O.jsx("span",{children:l?"Reprendre le défilé":"Pause"})]}),O.jsxs("button",{type:"button",onClick:()=>{f(0),p(!0)},className:"pill-control",children:[O.jsx(sf,{size:14,weight:"light"}),O.jsx("span",{children:"Diaporama"})]})]}),v&&O.jsxs("div",{onClick:()=>{f(null),p(!1)},style:{position:"fixed",inset:0,zIndex:130,background:"rgba(5, 6, 14, 0.94)",backdropFilter:"blur(18px)",WebkitBackdropFilter:"blur(18px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.5rem"},children:[O.jsx("button",{type:"button",onClick:()=>{f(null),p(!1)},"aria-label":"Fermer",style:{position:"fixed",top:"1.25rem",right:"1.25rem",width:44,height:44,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.08)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:O.jsx(Vv,{size:20,weight:"light"})}),O.jsx("button",{type:"button","aria-label":"Photo précédente",onClick:g=>{g.stopPropagation(),p(!1),f(E=>(E-1+oi.length)%oi.length)},style:{position:"fixed",left:"1rem",top:"50%",transform:"translateY(-50%)",width:46,height:46,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.2)",background:"rgba(15, 20, 38, 0.72)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:O.jsx(d1,{size:22,weight:"light"})}),O.jsxs("div",{onClick:g=>g.stopPropagation(),style:{background:"linear-gradient(180deg, #fcf9f4, #f4ede3)",padding:"10px 10px 16px",borderRadius:"4px",maxWidth:"min(90vw, 450px)",maxHeight:"86vh",boxShadow:"0 34px 80px rgba(0,0,0,0.7)",display:"flex",flexDirection:"column",alignItems:"center"},children:[O.jsx("img",{src:v.src,onTouchStart:g=>{t.current=g.touches.length===1?g.touches[0].clientX:null},onTouchEnd:g=>{if(t.current===null)return;const E=t.current-g.changedTouches[0].clientX;Math.abs(E)>45&&(p(!1),f(w=>(w+Math.sign(E)+oi.length)%oi.length))},alt:v.caption,style:{maxWidth:"100%",maxHeight:"min(66dvh,calc(85dvh - 100px))",objectFit:"contain",borderRadius:"2px",display:"block"}}),O.jsx("div",{style:{fontFamily:"var(--font-hand)",fontSize:"clamp(16px,3dvh,24px)",fontWeight:600,color:"#26171d",marginTop:"12px",textAlign:"center"},children:v.caption}),O.jsxs("div",{style:{fontSize:"0.72rem",color:"#7c6570",marginTop:"4px"},children:[d+1," / ",oi.length]})]}),O.jsx("button",{type:"button","aria-label":"Photo suivante",onClick:g=>{g.stopPropagation(),p(!1),f(E=>(E+1)%oi.length)},style:{position:"fixed",right:"1rem",top:"50%",transform:"translateY(-50%)",width:46,height:46,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.2)",background:"rgba(15, 20, 38, 0.72)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:O.jsx(Lv,{size:22,weight:"light"})})]})]})}function t1(s){const e=Math.max(0,Math.floor(s||0)),t=Math.floor(e/60),r=e%60;return`${t}:${String(r).padStart(2,"0")}`}function sS(s){let e=0;return s.map(t=>{const r=[];return t.forEach(a=>{const l=a.text.split(/\s+/).filter(Boolean),c=l.map(p=>Math.max(2,p.replace(/[.,…:;!?’'«»-]/g,"").length)),d=c.reduce((p,v)=>p+v,0),f=Math.max(.15,a.end-a.start);let m=a.start;l.forEach((p,v)=>{const y=c[v]/d*f;r.push({idx:e++,text:p,start:m,end:m+y,segStart:a.start}),m+=y})}),r})}function aS({activeRef:s}){const e=S.useRef(null);return S.useEffect(()=>{const t=e.current;if(!t)return;const r=t.getContext("2d");let a,l=t.clientWidth,c=t.clientHeight;const d=Array.from({length:58},(y,g)=>({x:Math.random(),y:Math.random(),size:7+Math.random()*16,vy:24e-5+Math.random()*45e-5,sway:Math.random()*Math.PI*2,swaySpeed:.55+Math.random()*.85,alpha:.14+Math.random()*.3,color:["#fb7185","#f43f5e","#fda4af","#ffe4e6","#e11d48"][g%5]})),f=(y,g,E,w,x)=>{r.save(),r.translate(y,g),r.globalAlpha=x,r.fillStyle=w,r.shadowColor=w,r.shadowBlur=12,r.beginPath(),r.moveTo(0,E*.3),r.bezierCurveTo(-E,-E*.35,-E*.55,-E*1.1,0,-E*.45),r.bezierCurveTo(E*.55,-E*1.1,E,-E*.35,0,E*.3),r.fill(),r.restore()},m=()=>{const y=Math.min(window.devicePixelRatio||1,2);l=t.clientWidth,c=t.clientHeight,t.width=l*y,t.height=c*y,r.setTransform(y,0,0,y,0,0)};m(),window.addEventListener("resize",m);let p=0;const v=()=>{if(a=requestAnimationFrame(v),!!s.current){p+=.016,r.clearRect(0,0,l,c);for(let y=0;y<d.length;y++){const g=d[y];g.y-=g.vy,g.y<-.05&&(g.y=1.05,g.x=Math.random());const E=Math.min(1,Math.max(0,g.y/.14)),w=g.x*l+Math.sin(p*g.swaySpeed+g.sway)*18,x=g.y*c,_=.88+.16*Math.sin(p*2.1+g.sway);f(w,x,g.size*_,g.color,g.alpha*E)}}};return v(),()=>{cancelAnimationFrame(a),window.removeEventListener("resize",m)}},[s]),O.jsx("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:2}})}function oS({progressRef:s,onReplay:e,onLetterOpenChange:t,onSoundStateChange:r}){const a=S.useRef(null),l=S.useRef(null),c=S.useRef(!1),d=S.useRef(null),f=S.useRef([]),m=S.useRef(-1),p=S.useRef(0),[v,y]=S.useState("sealed"),[g,E]=S.useState(!1),[w,x]=S.useState(!1),[_,L]=S.useState(0),[A,T]=S.useState(Qr.audioDuration),W=S.useMemo(()=>sS(Qr.syncedParagraphs),[]),I=S.useMemo(()=>W.flat(),[W]);S.useEffect(()=>{t==null||t(v==="open"),v!=="open"&&d.current&&!d.current.paused&&(d.current.pause(),ln.setVoiceDuck(!1),E(!1))},[v,t]),S.useEffect(()=>{let V;const H=()=>{V=requestAnimationFrame(H);const J=s.current,ae=$e(.958,.978,J);c.current=ae>.004,a.current&&(a.current.style.opacity=ae.toFixed(3),a.current.style.visibility=ae>.004?"visible":"hidden",a.current.style.pointerEvents=ae>.45?"auto":"none"),l.current&&ae>.004&&(l.current.style.transform=`translate3d(0, ${((1-ae)*28).toFixed(1)}px, 0)`)};return H(),()=>cancelAnimationFrame(V)},[s]),S.useEffect(()=>{if(!w)return;let V,H=0;const J=ae=>{V=requestAnimationFrame(J);const ne=d.current;if(!ne)return;const ce=ne.currentTime;ae-H>90&&(H=ae,L(ce));let B=-1;for(let de=0;de<I.length;de++){const q=I[de],z=f.current[q.idx];z&&(ce>=q.start&&ce<=q.end+.14?(B=q.idx,z.style.color="#be123c",z.style.textShadow="0 0 18px rgba(225, 29, 72, 0.28)",z.style.backgroundColor="rgba(225, 29, 72, 0.10)"):ce>q.end+.14?(z.style.color="#320b18",z.style.textShadow="none",z.style.backgroundColor="transparent"):(z.style.color="rgba(72, 34, 48, 0.36)",z.style.textShadow="none",z.style.backgroundColor="transparent"))}if(g&&B>=0&&B!==m.current&&performance.now()>p.current){m.current=B;const de=f.current[B],q=l.current;if(de&&q){const z=de.getBoundingClientRect(),j=q.getBoundingClientRect(),we=z.top-j.top;if(we>j.height*.62||we<j.height*.22){const X=q.scrollTop+we-j.height*.42;q.scrollTo({top:Math.max(0,X),behavior:"smooth"})}}}};return V=requestAnimationFrame(J),()=>cancelAnimationFrame(V)},[w,g,I]),S.useEffect(()=>()=>{ln.setVoiceDuck(!1)},[]);const k=()=>{v==="sealed"&&(ln.playChime([392,493.88,587.33,783.99,987.77]),y("opening"),setTimeout(()=>y("open"),780))},N=async()=>{const V=d.current;if(V)if(V.paused){ln.muted&&(ln.start(),r==null||r(!0)),ln.setVoiceDuck(!0),V.volume=.84;try{await V.play(),x(!0),E(!0)}catch{ln.setVoiceDuck(!1)}}else V.pause(),ln.setVoiceDuck(!1),E(!1)},b=async V=>{const H=d.current;if(!H)return;const J=Math.max(0,Math.min(A,V));if(H.currentTime=J,L(J),x(!0),H.paused){ln.muted&&(ln.start(),r==null||r(!0)),ln.setVoiceDuck(!0),H.volume=.84;try{await H.play(),E(!0)}catch{}}},R=V=>{const H=V.currentTarget.getBoundingClientRect(),J=Math.max(0,Math.min(1,(V.clientX-H.left)/H.width));b(J*A)},F=A>0?Math.min(100,_/A*100):0;return O.jsxs("div",{ref:a,className:"stage-layer",style:{zIndex:40,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",alignItems:"center",justifyContent:"center"},children:[O.jsx(aS,{activeRef:c}),O.jsx("audio",{ref:d,src:Qr.audioSrc,preload:"metadata",playsInline:!0,onLoadedMetadata:V=>{V.currentTarget.duration&&Number.isFinite(V.currentTarget.duration)&&T(V.currentTarget.duration)},onEnded:()=>{var V;E(!1),ln.setVoiceDuck(!1),(V=l.current)==null||V.scrollTo({top:l.current.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),I.forEach(H=>{const J=f.current[H.idx];J&&(J.style.color="#2d141d",J.style.backgroundColor="transparent",J.style.textShadow="none")})},onPause:()=>{E(!1),ln.setVoiceDuck(!1)}}),O.jsx("div",{ref:l,"data-lenis-prevent":v==="open"?"":void 0,onTouchStart:()=>{p.current=performance.now()+3600},onWheel:()=>{p.current=performance.now()+3600},style:{position:"relative",zIndex:10,width:"100%",height:v==="open"?"100dvh":"auto",maxHeight:"100dvh",overflowX:"hidden",overflowY:v==="open"?"auto":"hidden",overscrollBehaviorY:"contain",WebkitOverflowScrolling:"touch",padding:v==="open"?"calc(4.5rem + env(safe-area-inset-top, 0px)) 1.1rem calc(3.6rem + env(safe-area-inset-bottom, 0px))":"2.2rem 1.25rem calc(4.2rem + env(safe-area-inset-bottom, 0px))",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:v==="open"?"flex-start":"center",textAlign:"center",willChange:"transform"},children:v!=="open"?O.jsxs(O.Fragment,{children:[O.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(2.1rem, 4.8vw, 3.5rem)",color:"#fff9f2",marginBottom:"2.2rem"},children:["Ma lettre ",O.jsx("span",{style:{fontStyle:"italic",color:"#f7d6a6"},children:"pour toi"})]}),O.jsx("div",{className:"envelope-stage",children:O.jsxs("div",{className:`envelope-shell ${v==="opening"?"opening":""}`,onClick:k,role:"button",tabIndex:0,onKeyDown:V=>{(V.key==="Enter"||V.key===" ")&&k()},children:[O.jsx("div",{className:"envelope-peek-card",children:O.jsx("span",{style:{fontFamily:"var(--font-hand)",fontSize:"1.9rem",fontWeight:600,color:"#5b0c23"},children:"Pour toi, Jade…"})}),O.jsx("div",{className:"envelope-pocket-left"}),O.jsx("div",{className:"envelope-pocket-right"}),O.jsx("div",{className:"envelope-pocket-bottom"}),O.jsx("div",{className:"envelope-flap"}),O.jsx("div",{className:"wax-seal",children:"J"}),O.jsxs("div",{style:{position:"absolute",bottom:"1.1rem",left:0,right:0,zIndex:8,textAlign:"center",pointerEvents:"none"},children:[O.jsx("div",{style:{fontFamily:"var(--font-hand)",fontSize:"1.5rem",color:"#ffefd6"},children:"Pour Jade (Mimi)"}),O.jsx("div",{style:{fontSize:"0.68rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"rgba(255, 224, 190, 0.72)",marginTop:"2px"},children:"Appuie sur le sceau pour ouvrir"})]})]})})]}):O.jsxs("div",{style:{width:"100%",maxWidth:"720px",margin:"0 auto"},children:[O.jsxs("article",{className:"animate-fade-up",style:{textAlign:"left",padding:"clamp(1.6rem, 4.2vw, 3rem)",borderRadius:"18px",background:"linear-gradient(165deg, rgba(253, 249, 243, 0.98) 0%, rgba(246, 236, 224, 0.96) 100%)",color:"#2a1019",boxShadow:"0 36px 90px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 230, 195, 0.45)",position:"relative",marginBottom:"2rem"},children:[O.jsx("img",{src:"./assets/rose_pink.png",alt:"",style:{position:"absolute",top:"-24px",right:"-14px",width:"80px",height:"80px",objectFit:"contain",pointerEvents:"none",filter:"drop-shadow(0 12px 22px rgba(45, 5, 18, 0.35))"}}),O.jsx("div",{style:{fontFamily:"var(--font-hand)",fontSize:"clamp(1.85rem, 3.8vw, 2.5rem)",fontWeight:600,color:"#7c1230",marginBottom:"1rem"},children:Qr.greeting}),O.jsxs("div",{style:{marginBottom:"1.55rem",padding:"0.88rem 1rem",borderRadius:"14px",background:"rgba(124, 18, 48, 0.065)",border:"1px solid rgba(124, 18, 48, 0.16)",display:"flex",flexDirection:"column",gap:"0.68rem"},children:[O.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"0.75rem",flexWrap:"wrap"},children:[O.jsxs("button",{type:"button",onClick:N,"aria-label":g?"Mettre la voix en pause":"Écouter ma voix",style:{display:"inline-flex",alignItems:"center",gap:"0.5rem",padding:"0.54rem 1.08rem",borderRadius:"999px",border:"none",background:g?"linear-gradient(135deg, #9f1239 0%, #be123c 100%)":"linear-gradient(135deg, #6b0f2a 0%, #881337 100%)",color:"#fff9f2",fontFamily:"var(--font-sans)",fontSize:"0.82rem",fontWeight:500,letterSpacing:"0.02em",cursor:"pointer",boxShadow:"0 8px 20px rgba(107, 15, 42, 0.28)",flexShrink:0,transition:"transform 0.2s ease, box-shadow 0.2s ease"},children:[g?O.jsx(S1,{size:15,weight:"fill"}):O.jsx(sf,{size:15,weight:"fill"}),O.jsx("span",{children:g?"Pause":w?"Reprendre":"Écouter ma voix"})]}),O.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"0.42rem",fontSize:"0.76rem",color:"#6e283d",fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:[O.jsx(kv,{size:15,weight:"light"}),O.jsxs("span",{children:[t1(_)," / ",t1(A)]})]})]}),O.jsx("div",{role:"slider",tabIndex:0,"aria-label":"Avancement du message vocal","aria-valuemin":0,"aria-valuemax":Math.round(A),"aria-valuenow":Math.round(_),onClick:R,style:{position:"relative",height:"6px",borderRadius:"999px",background:"rgba(124, 18, 48, 0.16)",cursor:"pointer",overflow:"hidden"},children:O.jsx("div",{style:{height:"100%",width:`${F.toFixed(2)}%`,borderRadius:"999px",background:"linear-gradient(90deg, #9f1239 0%, #e11d48 100%)",transition:g?"width 0.1s linear":"width 0.2s ease"}})})]}),O.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1.08rem",fontFamily:"var(--font-display)",fontSize:"clamp(1.04rem, 1.9vw, 1.24rem)",lineHeight:1.72,color:"#2d141d"},children:W.map((V,H)=>O.jsx("p",{children:V.map((J,ae)=>O.jsxs(i1.Fragment,{children:[O.jsx("span",{ref:ne=>{f.current[J.idx]=ne},onClick:()=>b(J.segStart),style:{borderRadius:"4px",padding:"0 1.5px",cursor:"pointer",transition:"color 0.2s ease, background-color 0.22s ease, text-shadow 0.22s ease"},children:J.text}),ae<V.length-1?" ":""]},J.idx))},H))}),Qr.verses&&O.jsx("div",{style:{marginTop:"1.75rem",padding:"1.2rem 1.35rem",borderLeft:"2px solid rgba(159, 18, 57, 0.36)",background:"rgba(159, 18, 57, 0.04)",borderRadius:"0 10px 10px 0",fontFamily:"var(--font-display)",fontStyle:"italic",fontSize:"clamp(0.98rem, 1.75vw, 1.14rem)",lineHeight:1.72,color:"#5b132a"},children:Qr.verses.map((V,H)=>O.jsx("div",{children:V},H))}),O.jsxs("div",{style:{marginTop:"1.85rem",paddingTop:"1.25rem",borderTop:"1px solid rgba(124, 18, 48, 0.16)",display:"flex",flexDirection:"column",alignItems:"flex-end",textAlign:"right",gap:"0.28rem"},children:[O.jsx("div",{className:"story-display",style:{fontSize:"clamp(1.3rem, 2.5vw, 1.65rem)",fontStyle:"italic",color:"#881337"},children:Qr.closing}),O.jsxs("div",{style:{fontFamily:"var(--font-hand)",fontSize:"clamp(1.65rem, 3.4vw, 2.1rem)",fontWeight:600,color:"#4c0519"},children:["- ",Qr.signature]})]})]}),O.jsx("p",{className:"january",children:"ce n'est que la première étape. Le mois de janvier, tu vas kiffer"}),O.jsxs("button",{type:"button",onClick:()=>{d.current&&(d.current.pause(),d.current.currentTime=0),ln.setVoiceDuck(!1),E(!1),x(!1),L(0),y("sealed"),e()},className:"pill-control",style:{marginTop:"0.2rem"},children:[O.jsx(bv,{size:15,weight:"light"}),O.jsx("span",{children:"Revoir depuis le début"})]})]})})]})}const lS=["rose_pink","orchid_pearl","rose_peach","rose_red","orchid_purple"];function cS(){return O.jsx("div",{className:"sparks","aria-hidden":"true",children:Array.from({length:48},(s,e)=>O.jsx("i",{style:{left:e*37.42%100+"%",animationDelay:-(e*7%16)+"s",animationDuration:8+e%9+"s",width:1+e%4}},e))})}function uS({kind:s,progressRef:e}){const t=S.useRef(),[r,a]=S.useState(0);return S.useEffect(()=>{let l;function c(){const d=e.current,[f,m]=[[.065,.28],[.28,.45],[.655,.806]][s];t.current.hidden=d<f||d>=m,t.current.style.setProperty("--night",Math.min(1,Math.max(0,(d-.08)*9))),t.current.dataset.heart=d>.744,l=requestAnimationFrame(c)}return c(),()=>cancelAnimationFrame(l)},[s]),O.jsx("div",{ref:t,className:"soft soft"+s,children:s<2?O.jsxs(O.Fragment,{children:[O.jsx("h2",{children:s?"Des fleurs pour toi, Mimi.":"Alors je t’ai fait ce jardin…"}),O.jsx("div",{children:Array.from({length:s?12:95},(l,c)=>O.jsx("img",{alt:"",src:"./assets/"+lS[c%5]+".png",style:{width:s?"38%":8+c*.23+"%",left:(s?50+Math.cos(c*2.4)*Math.sqrt(c)*8:c*37.3%110-5)+"%",top:(s?45+Math.sin(c*2.4)*Math.sqrt(c)*7:40+c*.7)+"%",rotate:c*36+"deg"}},c))})]}):O.jsxs("button",{onClick:()=>a((r+1)%117),children:[O.jsx("img",{alt:"",src:"./assets/rose_pink.png"}),O.jsx(Dv,{weight:"fill"}),O.jsx("i",{children:is[r].text}),O.jsxs("small",{children:[is[r].lang," · 117 langues"]})]})})}class nf extends i1.Component{constructor(){super(...arguments);bp(this,"state",{fallback:!1})}static getDerivedStateFromError(){return{fallback:!0}}render(){return this.state.fallback?O.jsx(uS,{...this.props}):this.props.children}}const rf=[.107,.385,.505,.737,.779,.9,1],dS=["Je t’ai cueilli quelque chose","Tu reconnais ce sourire ?","Une rose pour te le dire","Regarde mon cœur battre","Tu te rappelles nos fous rires ?","J’ai encore un mot pour toi"],fS=["Le jardin","Le bouquet","Mimi","La rose","Le cœur","Nos souvenirs","Ma lettre"],n1=["","","Je t’aime.","","Depuis la 4ᵉ, j’ai toujours eu des sentiments pour toi.","Pour aujourd’hui, et tout ce qui vient après…"];function hS({index:s,model:e,zoom:t,home:r,toggle:a,standby:l}){const c=[O.jsx(nf,{kind:0,progressRef:e,children:O.jsx(V4,{progressRef:e})}),O.jsx(nf,{kind:1,progressRef:e,children:O.jsx(X4,{progressRef:e})}),O.jsx(Y4,{progressRef:e}),O.jsx(nf,{kind:2,progressRef:e,children:O.jsx(Km,{progressRef:e,chapter:3})}),O.jsx(Km,{progressRef:e,chapter:4}),O.jsx(rS,{progressRef:e,onZoom:t}),O.jsx(oS,{progressRef:e,onReplay:r,onSoundStateChange:a})][s];return O.jsx("section",{"aria-label":fS[s],"aria-hidden":l||void 0,className:"world chapter"+s+(l?" standby":""),children:c})}function pS(){const[s,e]=S.useState(-1),[t,r]=S.useState(null),[a,l]=S.useState(!1),[c,d]=S.useState(!1),f=S.useRef(),m=S.useRef(),p=S.useRef(!1),[v,y]=S.useState(!1),g=S.useRef(rf.map(A=>({rest:A,current:A,flight:1,spread:0}))).current;S.useEffect(()=>{if(s!==0){y(!1);return}const A=setTimeout(()=>{p.current||y(!0)},380);return()=>clearTimeout(A)},[s]),S.useLayoutEffect(()=>{g[1].sleep=s===0&&t===null,g[0].crossing=t!==null},[s,t]);function E(A){var T;if(!(p.current||c||A>6||A===s)){if(A<0){f.current.querySelector(".world").animate([{opacity:1},{opacity:0}],{duration:420,fill:"forwards"}),p.current=!0,setTimeout(()=>{ln.muted||l(ln.toggle()),g[0].current=rf[0],g[0].day=0,e(-1),p.current=!1},420);return}s===-1&&(ln.start(),ln.playChime(),l(!ln.muted)),(T=f.current.querySelector("audio"))==null||T.pause(),(A===3||A===4)&&(g[A].birth=A>s&&!matchMedia("(prefers-reduced-motion: reduce)").matches?0:-1),p.current=!0,r(A)}}S.useLayoutEffect(()=>{if(t===null)return;const A=()=>{e(t),r(null),p.current=!1};if(s===-1){const T=setTimeout(A,matchMedia("(prefers-reduced-motion: reduce)").matches?350:1640);return()=>clearTimeout(T)}return iS(f.current,m.current,g,s,t,A)},[s,t]),S.useEffect(()=>{function A(T){s<0||c||T.target.matches("input,select")||(T.key==="ArrowRight"&&E(s+1),T.key==="ArrowLeft"&&E(s-1))}return window.addEventListener("keydown",A),()=>window.removeEventListener("keydown",A)},[s,c]);const w=t??s,x=t!==null,_=x?Math.min(s,t):-1,L=()=>E(-1);return O.jsxs("main",{ref:f,className:"cinema-stage"+(x?" crossing":""),children:[rf.slice(0,5).map((A,T)=>O.jsx("div",{className:"backdrop",style:{background:Gv(A),opacity:T===Math.max(0,w)?.88:0}},T)),O.jsx("div",{className:"wine"+(w>=5?" warm":"")}),O.jsx(cS,{}),O.jsx("div",{className:"scenes",inert:x?"":void 0,children:g.map((A,T)=>{const W=T===1&&s===0&&t===null&&v;return(T===s||T===t||W)&&O.jsx(hS,{index:T,model:A,zoom:d,home:L,toggle:l,standby:W},T)})}),O.jsx("canvas",{ref:m,className:"drift","aria-hidden":"true"}),n1[_]&&O.jsx("p",{className:"whisper edge"+_,children:n1[_]}),s===-1&&O.jsx(Q4,{open:x,enter:()=>E(0)}),s>=0&&!c&&O.jsxs(O.Fragment,{children:[O.jsx("button",{className:"audio","aria-label":"Ambiance sonore","aria-pressed":a,onClick:()=>l(ln.toggle()),children:a?O.jsx(Fv,{}):O.jsx(zv,{})}),O.jsxs("nav",{className:"steps","aria-label":"Navigation",children:[O.jsx("button",{className:"previous",disabled:x,"aria-label":"Précédent",onClick:()=>E(s-1),children:O.jsx(d1,{})}),s<6?O.jsxs("button",{className:"next",disabled:x,onClick:()=>E(s+1),children:[dS[s]," ",O.jsx(a1,{})]}):O.jsxs("button",{className:"next",disabled:x,onClick:L,children:[O.jsx(qf,{})," Revoir le jardin"]})]})]})]})}rv.createRoot(document.getElementById("root")).render(O.jsx(pS,{}));
