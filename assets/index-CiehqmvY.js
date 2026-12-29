var tv=Object.defineProperty;var nv=(s,e,t)=>e in s?tv(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Ip=(s,e,t)=>nv(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function iv(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var yh={exports:{}},Eo={},Mh={exports:{}},Dt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Np;function rv(){if(Np)return Dt;Np=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),m=Symbol.for("react.lazy"),v=Symbol.iterator;function _(k){return k===null||typeof k!="object"?null:(k=v&&k[v]||k["@@iterator"],typeof k=="function"?k:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function x(k,q,Ee){this.props=k,this.context=q,this.refs=w,this.updater=Ee||g}x.prototype.isReactComponent={},x.prototype.setState=function(k,q){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,q,"setState")},x.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function y(){}y.prototype=x.prototype;function L(k,q,Ee){this.props=k,this.context=q,this.refs=w,this.updater=Ee||g}var T=L.prototype=new y;T.constructor=L,E(T,x.prototype),T.isPureReactComponent=!0;var C=Array.isArray,G=Object.prototype.hasOwnProperty,I={current:null},z={key:!0,ref:!0,__self:!0,__source:!0};function U(k,q,Ee){var Y,ie={},ge=null,re=null;if(q!=null)for(Y in q.ref!==void 0&&(re=q.ref),q.key!==void 0&&(ge=""+q.key),q)G.call(q,Y)&&!z.hasOwnProperty(Y)&&(ie[Y]=q[Y]);var K=arguments.length-2;if(K===1)ie.children=Ee;else if(1<K){for(var de=Array(K),he=0;he<K;he++)de[he]=arguments[he+2];ie.children=de}if(k&&k.defaultProps)for(Y in K=k.defaultProps,K)ie[Y]===void 0&&(ie[Y]=K[Y]);return{$$typeof:s,type:k,key:ge,ref:re,props:ie,_owner:I.current}}function b(k,q){return{$$typeof:s,type:k.type,key:q,ref:k.ref,props:k.props,_owner:k._owner}}function R(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function F(k){var q={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Ee){return q[Ee]})}var O=/\/+/g;function V(k,q){return typeof k=="object"&&k!==null&&k.key!=null?F(""+k.key):q.toString(36)}function Z(k,q,Ee,Y,ie){var ge=typeof k;(ge==="undefined"||ge==="boolean")&&(k=null);var re=!1;if(k===null)re=!0;else switch(ge){case"string":case"number":re=!0;break;case"object":switch(k.$$typeof){case s:case e:re=!0}}if(re)return re=k,ie=ie(re),k=Y===""?"."+V(re,0):Y,C(ie)?(Ee="",k!=null&&(Ee=k.replace(O,"$&/")+"/"),Z(ie,q,Ee,"",function(he){return he})):ie!=null&&(R(ie)&&(ie=b(ie,Ee+(!ie.key||re&&re.key===ie.key?"":(""+ie.key).replace(O,"$&/")+"/")+k)),q.push(ie)),1;if(re=0,Y=Y===""?".":Y+":",C(k))for(var K=0;K<k.length;K++){ge=k[K];var de=Y+V(ge,K);re+=Z(ge,q,Ee,de,ie)}else if(de=_(k),typeof de=="function")for(k=de.call(k),K=0;!(ge=k.next()).done;)ge=ge.value,de=Y+V(ge,K++),re+=Z(ge,q,Ee,de,ie);else if(ge==="object")throw q=String(k),Error("Objects are not valid as a React child (found: "+(q==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":q)+"). If you meant to render a collection of children, use an array instead.");return re}function te(k,q,Ee){if(k==null)return k;var Y=[],ie=0;return Z(k,Y,"","",function(ge){return q.call(Ee,ge,ie++)}),Y}function Q(k){if(k._status===-1){var q=k._result;q=q(),q.then(function(Ee){(k._status===0||k._status===-1)&&(k._status=1,k._result=Ee)},function(Ee){(k._status===0||k._status===-1)&&(k._status=2,k._result=Ee)}),k._status===-1&&(k._status=0,k._result=q)}if(k._status===1)return k._result.default;throw k._result}var oe={current:null},B={transition:null},ue={ReactCurrentDispatcher:oe,ReactCurrentBatchConfig:B,ReactCurrentOwner:I};function X(){throw Error("act(...) is not supported in production builds of React.")}return Dt.Children={map:te,forEach:function(k,q,Ee){te(k,function(){q.apply(this,arguments)},Ee)},count:function(k){var q=0;return te(k,function(){q++}),q},toArray:function(k){return te(k,function(q){return q})||[]},only:function(k){if(!R(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},Dt.Component=x,Dt.Fragment=t,Dt.Profiler=a,Dt.PureComponent=L,Dt.StrictMode=r,Dt.Suspense=d,Dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,Dt.act=X,Dt.cloneElement=function(k,q,Ee){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var Y=E({},k.props),ie=k.key,ge=k.ref,re=k._owner;if(q!=null){if(q.ref!==void 0&&(ge=q.ref,re=I.current),q.key!==void 0&&(ie=""+q.key),k.type&&k.type.defaultProps)var K=k.type.defaultProps;for(de in q)G.call(q,de)&&!z.hasOwnProperty(de)&&(Y[de]=q[de]===void 0&&K!==void 0?K[de]:q[de])}var de=arguments.length-2;if(de===1)Y.children=Ee;else if(1<de){K=Array(de);for(var he=0;he<de;he++)K[he]=arguments[he+2];Y.children=K}return{$$typeof:s,type:k.type,key:ie,ref:ge,props:Y,_owner:re}},Dt.createContext=function(k){return k={$$typeof:c,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},Dt.createElement=U,Dt.createFactory=function(k){var q=U.bind(null,k);return q.type=k,q},Dt.createRef=function(){return{current:null}},Dt.forwardRef=function(k){return{$$typeof:h,render:k}},Dt.isValidElement=R,Dt.lazy=function(k){return{$$typeof:m,_payload:{_status:-1,_result:k},_init:Q}},Dt.memo=function(k,q){return{$$typeof:f,type:k,compare:q===void 0?null:q}},Dt.startTransition=function(k){var q=B.transition;B.transition={};try{k()}finally{B.transition=q}},Dt.unstable_act=X,Dt.useCallback=function(k,q){return oe.current.useCallback(k,q)},Dt.useContext=function(k){return oe.current.useContext(k)},Dt.useDebugValue=function(){},Dt.useDeferredValue=function(k){return oe.current.useDeferredValue(k)},Dt.useEffect=function(k,q){return oe.current.useEffect(k,q)},Dt.useId=function(){return oe.current.useId()},Dt.useImperativeHandle=function(k,q,Ee){return oe.current.useImperativeHandle(k,q,Ee)},Dt.useInsertionEffect=function(k,q){return oe.current.useInsertionEffect(k,q)},Dt.useLayoutEffect=function(k,q){return oe.current.useLayoutEffect(k,q)},Dt.useMemo=function(k,q){return oe.current.useMemo(k,q)},Dt.useReducer=function(k,q,Ee){return oe.current.useReducer(k,q,Ee)},Dt.useRef=function(k){return oe.current.useRef(k)},Dt.useState=function(k){return oe.current.useState(k)},Dt.useSyncExternalStore=function(k,q,Ee){return oe.current.useSyncExternalStore(k,q,Ee)},Dt.useTransition=function(){return oe.current.useTransition()},Dt.version="18.3.1",Dt}var Up;function Jd(){return Up||(Up=1,Mh.exports=rv()),Mh.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fp;function sv(){if(Fp)return Eo;Fp=1;var s=Jd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(h,d,f){var m,v={},_=null,g=null;f!==void 0&&(_=""+f),d.key!==void 0&&(_=""+d.key),d.ref!==void 0&&(g=d.ref);for(m in d)r.call(d,m)&&!l.hasOwnProperty(m)&&(v[m]=d[m]);if(h&&h.defaultProps)for(m in d=h.defaultProps,d)v[m]===void 0&&(v[m]=d[m]);return{$$typeof:e,type:h,key:_,ref:g,props:v,_owner:a.current}}return Eo.Fragment=t,Eo.jsx=c,Eo.jsxs=c,Eo}var zp;function av(){return zp||(zp=1,yh.exports=sv()),yh.exports}var H=av(),S=Jd();const u1=iv(S);var Yl={},Sh={exports:{}},ui={},Eh={exports:{}},wh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Op;function ov(){return Op||(Op=1,(function(s){function e(B,ue){var X=B.length;B.push(ue);e:for(;0<X;){var k=X-1>>>1,q=B[k];if(0<a(q,ue))B[k]=ue,B[X]=q,X=k;else break e}}function t(B){return B.length===0?null:B[0]}function r(B){if(B.length===0)return null;var ue=B[0],X=B.pop();if(X!==ue){B[0]=X;e:for(var k=0,q=B.length,Ee=q>>>1;k<Ee;){var Y=2*(k+1)-1,ie=B[Y],ge=Y+1,re=B[ge];if(0>a(ie,X))ge<q&&0>a(re,ie)?(B[k]=re,B[ge]=X,k=ge):(B[k]=ie,B[Y]=X,k=Y);else if(ge<q&&0>a(re,X))B[k]=re,B[ge]=X,k=ge;else break e}}return ue}function a(B,ue){var X=B.sortIndex-ue.sortIndex;return X!==0?X:B.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,h=c.now();s.unstable_now=function(){return c.now()-h}}var d=[],f=[],m=1,v=null,_=3,g=!1,E=!1,w=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function T(B){for(var ue=t(f);ue!==null;){if(ue.callback===null)r(f);else if(ue.startTime<=B)r(f),ue.sortIndex=ue.expirationTime,e(d,ue);else break;ue=t(f)}}function C(B){if(w=!1,T(B),!E)if(t(d)!==null)E=!0,Q(G);else{var ue=t(f);ue!==null&&oe(C,ue.startTime-B)}}function G(B,ue){E=!1,w&&(w=!1,y(U),U=-1),g=!0;var X=_;try{for(T(ue),v=t(d);v!==null&&(!(v.expirationTime>ue)||B&&!F());){var k=v.callback;if(typeof k=="function"){v.callback=null,_=v.priorityLevel;var q=k(v.expirationTime<=ue);ue=s.unstable_now(),typeof q=="function"?v.callback=q:v===t(d)&&r(d),T(ue)}else r(d);v=t(d)}if(v!==null)var Ee=!0;else{var Y=t(f);Y!==null&&oe(C,Y.startTime-ue),Ee=!1}return Ee}finally{v=null,_=X,g=!1}}var I=!1,z=null,U=-1,b=5,R=-1;function F(){return!(s.unstable_now()-R<b)}function O(){if(z!==null){var B=s.unstable_now();R=B;var ue=!0;try{ue=z(!0,B)}finally{ue?V():(I=!1,z=null)}}else I=!1}var V;if(typeof L=="function")V=function(){L(O)};else if(typeof MessageChannel<"u"){var Z=new MessageChannel,te=Z.port2;Z.port1.onmessage=O,V=function(){te.postMessage(null)}}else V=function(){x(O,0)};function Q(B){z=B,I||(I=!0,V())}function oe(B,ue){U=x(function(){B(s.unstable_now())},ue)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(B){B.callback=null},s.unstable_continueExecution=function(){E||g||(E=!0,Q(G))},s.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<B?Math.floor(1e3/B):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return t(d)},s.unstable_next=function(B){switch(_){case 1:case 2:case 3:var ue=3;break;default:ue=_}var X=_;_=ue;try{return B()}finally{_=X}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(B,ue){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var X=_;_=B;try{return ue()}finally{_=X}},s.unstable_scheduleCallback=function(B,ue,X){var k=s.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?k+X:k):X=k,B){case 1:var q=-1;break;case 2:q=250;break;case 5:q=1073741823;break;case 4:q=1e4;break;default:q=5e3}return q=X+q,B={id:m++,callback:ue,priorityLevel:B,startTime:X,expirationTime:q,sortIndex:-1},X>k?(B.sortIndex=X,e(f,B),t(d)===null&&B===t(f)&&(w?(y(U),U=-1):w=!0,oe(C,X-k))):(B.sortIndex=q,e(d,B),E||g||(E=!0,Q(G))),B},s.unstable_shouldYield=F,s.unstable_wrapCallback=function(B){var ue=_;return function(){var X=_;_=ue;try{return B.apply(this,arguments)}finally{_=X}}}})(wh)),wh}var kp;function lv(){return kp||(kp=1,Eh.exports=ov()),Eh.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bp;function cv(){if(Bp)return ui;Bp=1;var s=Jd(),e=lv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var h=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,m={},v={};function _(n){return d.call(v,n)?!0:d.call(m,n)?!1:f.test(n)?v[n]=!0:(m[n]=!0,!1)}function g(n,i,o,u){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,u){if(i===null||typeof i>"u"||g(n,i,o,u))return!0;if(u)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,u,p,M,P){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=p,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=M,this.removeEmptyString=P}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,L);x[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,L);x[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,L);x[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function T(n,i,o,u){var p=x.hasOwnProperty(i)?x[i]:null;(p!==null?p.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,p,u)&&(o=null),u||p===null?_(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):p.mustUseProperty?n[p.propertyName]=o===null?p.type===3?!1:"":o:(i=p.attributeName,u=p.attributeNamespace,o===null?n.removeAttribute(i):(p=p.type,o=p===3||p===4&&o===!0?"":""+o,u?n.setAttributeNS(u,i,o):n.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,G=Symbol.for("react.element"),I=Symbol.for("react.portal"),z=Symbol.for("react.fragment"),U=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),R=Symbol.for("react.provider"),F=Symbol.for("react.context"),O=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),te=Symbol.for("react.memo"),Q=Symbol.for("react.lazy"),oe=Symbol.for("react.offscreen"),B=Symbol.iterator;function ue(n){return n===null||typeof n!="object"?null:(n=B&&n[B]||n["@@iterator"],typeof n=="function"?n:null)}var X=Object.assign,k;function q(n){if(k===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+n}var Ee=!1;function Y(n,i){if(!n||Ee)return"";Ee=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(Se){var u=Se}Reflect.construct(n,[],i)}else{try{i.call()}catch(Se){u=Se}n.call(i.prototype)}else{try{throw Error()}catch(Se){u=Se}n()}}catch(Se){if(Se&&u&&typeof Se.stack=="string"){for(var p=Se.stack.split(`
`),M=u.stack.split(`
`),P=p.length-1,W=M.length-1;1<=P&&0<=W&&p[P]!==M[W];)W--;for(;1<=P&&0<=W;P--,W--)if(p[P]!==M[W]){if(P!==1||W!==1)do if(P--,W--,0>W||p[P]!==M[W]){var J=`
`+p[P].replace(" at new "," at ");return n.displayName&&J.includes("<anonymous>")&&(J=J.replace("<anonymous>",n.displayName)),J}while(1<=P&&0<=W);break}}}finally{Ee=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?q(n):""}function ie(n){switch(n.tag){case 5:return q(n.type);case 16:return q("Lazy");case 13:return q("Suspense");case 19:return q("SuspenseList");case 0:case 2:case 15:return n=Y(n.type,!1),n;case 11:return n=Y(n.type.render,!1),n;case 1:return n=Y(n.type,!0),n;default:return""}}function ge(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case z:return"Fragment";case I:return"Portal";case b:return"Profiler";case U:return"StrictMode";case V:return"Suspense";case Z:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case R:return(n._context.displayName||"Context")+".Provider";case O:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case te:return i=n.displayName||null,i!==null?i:ge(n.type)||"Memo";case Q:i=n._payload,n=n._init;try{return ge(n(i))}catch{}}return null}function re(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ge(i);case 8:return i===U?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function K(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function de(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function he(n){var i=de(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var p=o.get,M=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(P){u=""+P,M.call(this,P)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return u},setValue:function(P){u=""+P},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Le(n){n._valueTracker||(n._valueTracker=he(n))}function Pe(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),u="";return n&&(u=de(n)?n.checked?"true":"false":n.value),n=u,n!==o?(i.setValue(n),!0):!1}function Oe(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function $(n,i){var o=i.checked;return X({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function it(n,i){var o=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;o=K(i.value!=null?i.value:o),n._wrapperState={initialChecked:u,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Ze(n,i){i=i.checked,i!=null&&T(n,"checked",i,!1)}function Ie(n,i){Ze(n,i);var o=K(i.value),u=i.type;if(o!=null)u==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?De(n,i.type,o):i.hasOwnProperty("defaultValue")&&De(n,i.type,K(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function ye(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function De(n,i,o){(i!=="number"||Oe(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Ce=Array.isArray;function N(n,i,o,u){if(n=n.options,i){i={};for(var p=0;p<o.length;p++)i["$"+o[p]]=!0;for(o=0;o<n.length;o++)p=i.hasOwnProperty("$"+n[o].value),n[o].selected!==p&&(n[o].selected=p),p&&u&&(n[o].defaultSelected=!0)}else{for(o=""+K(o),i=null,p=0;p<n.length;p++){if(n[p].value===o){n[p].selected=!0,u&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return X({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ne(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Ce(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:K(o)}}function fe(n,i){var o=K(i.value),u=K(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),u!=null&&(n.defaultValue=""+u)}function ce(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function pe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ue(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?pe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Te,we=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,u,p){MSApp.execUnsafeLocalFunction(function(){return n(i,o,u,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Te=Te||document.createElement("div"),Te.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Te.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Ye(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var be={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},je=["Webkit","ms","Moz","O"];Object.keys(be).forEach(function(n){je.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),be[i]=be[n]})});function tt(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||be.hasOwnProperty(n)&&be[n]?(""+i).trim():i+"px"}function Je(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var u=o.indexOf("--")===0,p=tt(o,i[o],u);o==="float"&&(o="cssFloat"),u?n.setProperty(o,p):n[o]=p}}var We=X({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ot(n,i){if(i){if(We[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function rt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yt=null;function ee(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Be=null,ve=null,Ae=null;function Xe(n){if(n=oo(n)){if(typeof Be!="function")throw Error(t(280));var i=n.stateNode;i&&(i=cl(i),Be(n.stateNode,n.type,i))}}function qe(n){ve?Ae?Ae.push(n):Ae=[n]:ve=n}function nt(){if(ve){var n=ve,i=Ae;if(Ae=ve=null,Xe(n),i)for(n=0;n<i.length;n++)Xe(i[n])}}function zt(n,i){return n(i)}function Zt(){}var st=!1;function Bt(n,i,o){if(st)return n(i,o);st=!0;try{return zt(n,i,o)}finally{st=!1,(ve!==null||Ae!==null)&&(Zt(),nt())}}function At(n,i){var o=n.stateNode;if(o===null)return null;var u=cl(o);if(u===null)return null;o=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var di=!1;if(h)try{var pn={};Object.defineProperty(pn,"passive",{get:function(){di=!0}}),window.addEventListener("test",pn,pn),window.removeEventListener("test",pn,pn)}catch{di=!1}function jn(n,i,o,u,p,M,P,W,J){var Se=Array.prototype.slice.call(arguments,3);try{i.apply(o,Se)}catch(Fe){this.onError(Fe)}}var Xn=!1,ii=null,Mi=!1,_n=null,Xi={onError:function(n){Xn=!0,ii=n}};function fi(n,i,o,u,p,M,P,W,J){Xn=!1,ii=null,jn.apply(Xi,arguments)}function Si(n,i,o,u,p,M,P,W,J){if(fi.apply(this,arguments),Xn){if(Xn){var Se=ii;Xn=!1,ii=null}else throw Error(t(198));Mi||(Mi=!0,_n=Se)}}function Jt(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function Yi(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Ei(n){if(Jt(n)!==n)throw Error(t(188))}function cn(n){var i=n.alternate;if(!i){if(i=Jt(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,u=i;;){var p=o.return;if(p===null)break;var M=p.alternate;if(M===null){if(u=p.return,u!==null){o=u;continue}break}if(p.child===M.child){for(M=p.child;M;){if(M===o)return Ei(p),n;if(M===u)return Ei(p),i;M=M.sibling}throw Error(t(188))}if(o.return!==u.return)o=p,u=M;else{for(var P=!1,W=p.child;W;){if(W===o){P=!0,o=p,u=M;break}if(W===u){P=!0,u=p,o=M;break}W=W.sibling}if(!P){for(W=M.child;W;){if(W===o){P=!0,o=M,u=p;break}if(W===u){P=!0,u=M,o=p;break}W=W.sibling}if(!P)throw Error(t(189))}}if(o.alternate!==u)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function D(n){return n=cn(n),n!==null?ae(n):null}function ae(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ae(n);if(i!==null)return i;n=n.sibling}return null}var _e=e.unstable_scheduleCallback,Me=e.unstable_cancelCallback,le=e.unstable_shouldYield,Ve=e.unstable_requestPaint,ke=e.unstable_now,ut=e.unstable_getCurrentPriorityLevel,lt=e.unstable_ImmediatePriority,Mt=e.unstable_UserBlockingPriority,Et=e.unstable_NormalPriority,ht=e.unstable_LowPriority,It=e.unstable_IdlePriority,Nt=null,Ct=null;function Xt(n){if(Ct&&typeof Ct.onCommitFiberRoot=="function")try{Ct.onCommitFiberRoot(Nt,n,void 0,(n.current.flags&128)===128)}catch{}}var St=Math.clz32?Math.clz32:Ot,ft=Math.log,en=Math.LN2;function Ot(n){return n>>>=0,n===0?32:31-(ft(n)/en|0)|0}var Re=64,gt=4194304;function vt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Lt(n,i){var o=n.pendingLanes;if(o===0)return 0;var u=0,p=n.suspendedLanes,M=n.pingedLanes,P=o&268435455;if(P!==0){var W=P&~p;W!==0?u=vt(W):(M&=P,M!==0&&(u=vt(M)))}else P=o&~p,P!==0?u=vt(P):M!==0&&(u=vt(M));if(u===0)return 0;if(i!==0&&i!==u&&(i&p)===0&&(p=u&-u,M=i&-i,p>=M||p===16&&(M&4194240)!==0))return i;if((u&4)!==0&&(u|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)o=31-St(i),p=1<<o,u|=n[o],i&=~p;return u}function pt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bt(n,i){for(var o=n.suspendedLanes,u=n.pingedLanes,p=n.expirationTimes,M=n.pendingLanes;0<M;){var P=31-St(M),W=1<<P,J=p[P];J===-1?((W&o)===0||(W&u)!==0)&&(p[P]=pt(W,i)):J<=i&&(n.expiredLanes|=W),M&=~W}}function kt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Qt(){var n=Re;return Re<<=1,(Re&4194240)===0&&(Re=64),n}function Tt(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function qt(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-St(i),n[i]=o}function ri(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<o;){var p=31-St(o),M=1<<p;i[p]=0,u[p]=-1,n[p]=-1,o&=~M}}function qi(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var u=31-St(o),p=1<<u;p&i|n[u]&i&&(n[u]|=i),o&=~p}}var Ut=0;function Dr(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Za,$i,Fs,zs,ja,Os=!1,ks=[],Ki=null,Fi=null,Nn=null,ss=new Map,as=new Map,Ji=[],jc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function qo(n,i){switch(n){case"focusin":case"focusout":Ki=null;break;case"dragenter":case"dragleave":Fi=null;break;case"mouseover":case"mouseout":Nn=null;break;case"pointerover":case"pointerout":ss.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":as.delete(i.pointerId)}}function os(n,i,o,u,p,M){return n===null||n.nativeEvent!==M?(n={blockedOn:i,domEventName:o,eventSystemFlags:u,nativeEvent:M,targetContainers:[p]},i!==null&&(i=oo(i),i!==null&&$i(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function Xc(n,i,o,u,p){switch(i){case"focusin":return Ki=os(Ki,n,i,o,u,p),!0;case"dragenter":return Fi=os(Fi,n,i,o,u,p),!0;case"mouseover":return Nn=os(Nn,n,i,o,u,p),!0;case"pointerover":var M=p.pointerId;return ss.set(M,os(ss.get(M)||null,n,i,o,u,p)),!0;case"gotpointercapture":return M=p.pointerId,as.set(M,os(as.get(M)||null,n,i,o,u,p)),!0}return!1}function $o(n){var i=hs(n.target);if(i!==null){var o=Jt(i);if(o!==null){if(i=o.tag,i===13){if(i=Yi(o),i!==null){n.blockedOn=i,ja(n.priority,function(){Fs(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function ls(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=qa(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var u=new o.constructor(o.type,o);yt=u,o.target.dispatchEvent(u),yt=null}else return i=oo(o),i!==null&&$i(i),n.blockedOn=o,!1;i.shift()}return!0}function cs(n,i,o){ls(n)&&o.delete(i)}function Xa(){Os=!1,Ki!==null&&ls(Ki)&&(Ki=null),Fi!==null&&ls(Fi)&&(Fi=null),Nn!==null&&ls(Nn)&&(Nn=null),ss.forEach(cs),as.forEach(cs)}function wi(n,i){n.blockedOn===i&&(n.blockedOn=null,Os||(Os=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Xa)))}function Ft(n){function i(p){return wi(p,n)}if(0<ks.length){wi(ks[0],n);for(var o=1;o<ks.length;o++){var u=ks[o];u.blockedOn===n&&(u.blockedOn=null)}}for(Ki!==null&&wi(Ki,n),Fi!==null&&wi(Fi,n),Nn!==null&&wi(Nn,n),ss.forEach(i),as.forEach(i),o=0;o<Ji.length;o++)u=Ji[o],u.blockedOn===n&&(u.blockedOn=null);for(;0<Ji.length&&(o=Ji[0],o.blockedOn===null);)$o(o),o.blockedOn===null&&Ji.shift()}var rn=C.ReactCurrentBatchConfig,Ti=!0;function us(n,i,o,u){var p=Ut,M=rn.transition;rn.transition=null;try{Ut=1,Ya(n,i,o,u)}finally{Ut=p,rn.transition=M}}function Bs(n,i,o,u){var p=Ut,M=rn.transition;rn.transition=null;try{Ut=4,Ya(n,i,o,u)}finally{Ut=p,rn.transition=M}}function Ya(n,i,o,u){if(Ti){var p=qa(n,i,o,u);if(p===null)uu(n,i,u,Vs,o),qo(n,u);else if(Xc(p,n,i,o,u))u.stopPropagation();else if(qo(n,u),i&4&&-1<jc.indexOf(n)){for(;p!==null;){var M=oo(p);if(M!==null&&Za(M),M=qa(n,i,o,u),M===null&&uu(n,i,u,Vs,o),M===p)break;p=M}p!==null&&u.stopPropagation()}else uu(n,i,u,null,o)}}var Vs=null;function qa(n,i,o,u){if(Vs=null,n=ee(u),n=hs(n),n!==null)if(i=Jt(n),i===null)n=null;else if(o=i.tag,o===13){if(n=Yi(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Vs=n,null}function Ko(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ut()){case lt:return 1;case Mt:return 4;case Et:case ht:return 16;case It:return 536870912;default:return 16}default:return 16}}var Qi=null,Yc=null,Jo=null;function yf(){if(Jo)return Jo;var n,i=Yc,o=i.length,u,p="value"in Qi?Qi.value:Qi.textContent,M=p.length;for(n=0;n<o&&i[n]===p[n];n++);var P=o-n;for(u=1;u<=P&&i[o-u]===p[M-u];u++);return Jo=p.slice(n,1<u?1-u:void 0)}function Qo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function el(){return!0}function Mf(){return!1}function pi(n){function i(o,u,p,M,P){this._reactName=o,this._targetInst=p,this.type=u,this.nativeEvent=M,this.target=P,this.currentTarget=null;for(var W in n)n.hasOwnProperty(W)&&(o=n[W],this[W]=o?o(M):M[W]);return this.isDefaultPrevented=(M.defaultPrevented!=null?M.defaultPrevented:M.returnValue===!1)?el:Mf,this.isPropagationStopped=Mf,this}return X(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=el)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=el)},persist:function(){},isPersistent:el}),i}var Hs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qc=pi(Hs),$a=X({},Hs,{view:0,detail:0}),bg=pi($a),$c,Kc,Ka,tl=X({},$a,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qc,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ka&&(Ka&&n.type==="mousemove"?($c=n.screenX-Ka.screenX,Kc=n.screenY-Ka.screenY):Kc=$c=0,Ka=n),$c)},movementY:function(n){return"movementY"in n?n.movementY:Kc}}),Sf=pi(tl),Rg=X({},tl,{dataTransfer:0}),Pg=pi(Rg),Lg=X({},$a,{relatedTarget:0}),Jc=pi(Lg),Dg=X({},Hs,{animationName:0,elapsedTime:0,pseudoElement:0}),Ig=pi(Dg),Ng=X({},Hs,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Ug=pi(Ng),Fg=X({},Hs,{data:0}),Ef=pi(Fg),zg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Og={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bg(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=kg[n])?!!i[n]:!1}function Qc(){return Bg}var Vg=X({},$a,{key:function(n){if(n.key){var i=zg[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Qo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Og[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qc,charCode:function(n){return n.type==="keypress"?Qo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Qo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Hg=pi(Vg),Gg=X({},tl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wf=pi(Gg),Wg=X({},$a,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qc}),Zg=pi(Wg),jg=X({},Hs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Xg=pi(jg),Yg=X({},tl,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),qg=pi(Yg),$g=[9,13,27,32],eu=h&&"CompositionEvent"in window,Ja=null;h&&"documentMode"in document&&(Ja=document.documentMode);var Kg=h&&"TextEvent"in window&&!Ja,Tf=h&&(!eu||Ja&&8<Ja&&11>=Ja),Af=" ",Cf=!1;function bf(n,i){switch(n){case"keyup":return $g.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Gs=!1;function Jg(n,i){switch(n){case"compositionend":return Rf(i);case"keypress":return i.which!==32?null:(Cf=!0,Af);case"textInput":return n=i.data,n===Af&&Cf?null:n;default:return null}}function Qg(n,i){if(Gs)return n==="compositionend"||!eu&&bf(n,i)?(n=yf(),Jo=Yc=Qi=null,Gs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Tf&&i.locale!=="ko"?null:i.data;default:return null}}var e2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Pf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!e2[n.type]:i==="textarea"}function Lf(n,i,o,u){qe(u),i=al(i,"onChange"),0<i.length&&(o=new qc("onChange","change",null,o,u),n.push({event:o,listeners:i}))}var Qa=null,eo=null;function t2(n){qf(n,0)}function nl(n){var i=Ys(n);if(Pe(i))return n}function n2(n,i){if(n==="change")return i}var Df=!1;if(h){var tu;if(h){var nu="oninput"in document;if(!nu){var If=document.createElement("div");If.setAttribute("oninput","return;"),nu=typeof If.oninput=="function"}tu=nu}else tu=!1;Df=tu&&(!document.documentMode||9<document.documentMode)}function Nf(){Qa&&(Qa.detachEvent("onpropertychange",Uf),eo=Qa=null)}function Uf(n){if(n.propertyName==="value"&&nl(eo)){var i=[];Lf(i,eo,n,ee(n)),Bt(t2,i)}}function i2(n,i,o){n==="focusin"?(Nf(),Qa=i,eo=o,Qa.attachEvent("onpropertychange",Uf)):n==="focusout"&&Nf()}function r2(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return nl(eo)}function s2(n,i){if(n==="click")return nl(i)}function a2(n,i){if(n==="input"||n==="change")return nl(i)}function o2(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var zi=typeof Object.is=="function"?Object.is:o2;function to(n,i){if(zi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),u=Object.keys(i);if(o.length!==u.length)return!1;for(u=0;u<o.length;u++){var p=o[u];if(!d.call(i,p)||!zi(n[p],i[p]))return!1}return!0}function Ff(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function zf(n,i){var o=Ff(n);n=0;for(var u;o;){if(o.nodeType===3){if(u=n+o.textContent.length,n<=i&&u>=i)return{node:o,offset:i-n};n=u}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Ff(o)}}function Of(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Of(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function kf(){for(var n=window,i=Oe();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=Oe(n.document)}return i}function iu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function l2(n){var i=kf(),o=n.focusedElem,u=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&Of(o.ownerDocument.documentElement,o)){if(u!==null&&iu(o)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=o.textContent.length,M=Math.min(u.start,p);u=u.end===void 0?M:Math.min(u.end,p),!n.extend&&M>u&&(p=u,u=M,M=p),p=zf(o,M);var P=zf(o,u);p&&P&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==P.node||n.focusOffset!==P.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),M>u?(n.addRange(i),n.extend(P.node,P.offset)):(i.setEnd(P.node,P.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var c2=h&&"documentMode"in document&&11>=document.documentMode,Ws=null,ru=null,no=null,su=!1;function Bf(n,i,o){var u=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;su||Ws==null||Ws!==Oe(u)||(u=Ws,"selectionStart"in u&&iu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),no&&to(no,u)||(no=u,u=al(ru,"onSelect"),0<u.length&&(i=new qc("onSelect","select",null,i,o),n.push({event:i,listeners:u}),i.target=Ws)))}function il(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var Zs={animationend:il("Animation","AnimationEnd"),animationiteration:il("Animation","AnimationIteration"),animationstart:il("Animation","AnimationStart"),transitionend:il("Transition","TransitionEnd")},au={},Vf={};h&&(Vf=document.createElement("div").style,"AnimationEvent"in window||(delete Zs.animationend.animation,delete Zs.animationiteration.animation,delete Zs.animationstart.animation),"TransitionEvent"in window||delete Zs.transitionend.transition);function rl(n){if(au[n])return au[n];if(!Zs[n])return n;var i=Zs[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in Vf)return au[n]=i[o];return n}var Hf=rl("animationend"),Gf=rl("animationiteration"),Wf=rl("animationstart"),Zf=rl("transitionend"),jf=new Map,Xf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ir(n,i){jf.set(n,i),l(i,[n])}for(var ou=0;ou<Xf.length;ou++){var lu=Xf[ou],u2=lu.toLowerCase(),h2=lu[0].toUpperCase()+lu.slice(1);Ir(u2,"on"+h2)}Ir(Hf,"onAnimationEnd"),Ir(Gf,"onAnimationIteration"),Ir(Wf,"onAnimationStart"),Ir("dblclick","onDoubleClick"),Ir("focusin","onFocus"),Ir("focusout","onBlur"),Ir(Zf,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var io="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),d2=new Set("cancel close invalid load scroll toggle".split(" ").concat(io));function Yf(n,i,o){var u=n.type||"unknown-event";n.currentTarget=o,Si(u,i,void 0,n),n.currentTarget=null}function qf(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var u=n[o],p=u.event;u=u.listeners;e:{var M=void 0;if(i)for(var P=u.length-1;0<=P;P--){var W=u[P],J=W.instance,Se=W.currentTarget;if(W=W.listener,J!==M&&p.isPropagationStopped())break e;Yf(p,W,Se),M=J}else for(P=0;P<u.length;P++){if(W=u[P],J=W.instance,Se=W.currentTarget,W=W.listener,J!==M&&p.isPropagationStopped())break e;Yf(p,W,Se),M=J}}}if(Mi)throw n=_n,Mi=!1,_n=null,n}function sn(n,i){var o=i[gu];o===void 0&&(o=i[gu]=new Set);var u=n+"__bubble";o.has(u)||($f(i,n,2,!1),o.add(u))}function cu(n,i,o){var u=0;i&&(u|=4),$f(o,n,u,i)}var sl="_reactListening"+Math.random().toString(36).slice(2);function ro(n){if(!n[sl]){n[sl]=!0,r.forEach(function(o){o!=="selectionchange"&&(d2.has(o)||cu(o,!1,n),cu(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[sl]||(i[sl]=!0,cu("selectionchange",!1,i))}}function $f(n,i,o,u){switch(Ko(i)){case 1:var p=us;break;case 4:p=Bs;break;default:p=Ya}o=p.bind(null,i,o,n),p=void 0,!di||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),u?p!==void 0?n.addEventListener(i,o,{capture:!0,passive:p}):n.addEventListener(i,o,!0):p!==void 0?n.addEventListener(i,o,{passive:p}):n.addEventListener(i,o,!1)}function uu(n,i,o,u,p){var M=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var P=u.tag;if(P===3||P===4){var W=u.stateNode.containerInfo;if(W===p||W.nodeType===8&&W.parentNode===p)break;if(P===4)for(P=u.return;P!==null;){var J=P.tag;if((J===3||J===4)&&(J=P.stateNode.containerInfo,J===p||J.nodeType===8&&J.parentNode===p))return;P=P.return}for(;W!==null;){if(P=hs(W),P===null)return;if(J=P.tag,J===5||J===6){u=M=P;continue e}W=W.parentNode}}u=u.return}Bt(function(){var Se=M,Fe=ee(o),ze=[];e:{var Ne=jf.get(n);if(Ne!==void 0){var et=qc,ct=n;switch(n){case"keypress":if(Qo(o)===0)break e;case"keydown":case"keyup":et=Hg;break;case"focusin":ct="focus",et=Jc;break;case"focusout":ct="blur",et=Jc;break;case"beforeblur":case"afterblur":et=Jc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":et=Sf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":et=Pg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":et=Zg;break;case Hf:case Gf:case Wf:et=Ig;break;case Zf:et=Xg;break;case"scroll":et=bg;break;case"wheel":et=qg;break;case"copy":case"cut":case"paste":et=Ug;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":et=wf}var dt=(i&4)!==0,yn=!dt&&n==="scroll",me=dt?Ne!==null?Ne+"Capture":null:Ne;dt=[];for(var se=Se,xe;se!==null;){xe=se;var He=xe.stateNode;if(xe.tag===5&&He!==null&&(xe=He,me!==null&&(He=At(se,me),He!=null&&dt.push(so(se,He,xe)))),yn)break;se=se.return}0<dt.length&&(Ne=new et(Ne,ct,null,o,Fe),ze.push({event:Ne,listeners:dt}))}}if((i&7)===0){e:{if(Ne=n==="mouseover"||n==="pointerover",et=n==="mouseout"||n==="pointerout",Ne&&o!==yt&&(ct=o.relatedTarget||o.fromElement)&&(hs(ct)||ct[lr]))break e;if((et||Ne)&&(Ne=Fe.window===Fe?Fe:(Ne=Fe.ownerDocument)?Ne.defaultView||Ne.parentWindow:window,et?(ct=o.relatedTarget||o.toElement,et=Se,ct=ct?hs(ct):null,ct!==null&&(yn=Jt(ct),ct!==yn||ct.tag!==5&&ct.tag!==6)&&(ct=null)):(et=null,ct=Se),et!==ct)){if(dt=Sf,He="onMouseLeave",me="onMouseEnter",se="mouse",(n==="pointerout"||n==="pointerover")&&(dt=wf,He="onPointerLeave",me="onPointerEnter",se="pointer"),yn=et==null?Ne:Ys(et),xe=ct==null?Ne:Ys(ct),Ne=new dt(He,se+"leave",et,o,Fe),Ne.target=yn,Ne.relatedTarget=xe,He=null,hs(Fe)===Se&&(dt=new dt(me,se+"enter",ct,o,Fe),dt.target=xe,dt.relatedTarget=yn,He=dt),yn=He,et&&ct)t:{for(dt=et,me=ct,se=0,xe=dt;xe;xe=js(xe))se++;for(xe=0,He=me;He;He=js(He))xe++;for(;0<se-xe;)dt=js(dt),se--;for(;0<xe-se;)me=js(me),xe--;for(;se--;){if(dt===me||me!==null&&dt===me.alternate)break t;dt=js(dt),me=js(me)}dt=null}else dt=null;et!==null&&Kf(ze,Ne,et,dt,!1),ct!==null&&yn!==null&&Kf(ze,yn,ct,dt,!0)}}e:{if(Ne=Se?Ys(Se):window,et=Ne.nodeName&&Ne.nodeName.toLowerCase(),et==="select"||et==="input"&&Ne.type==="file")var mt=n2;else if(Pf(Ne))if(Df)mt=a2;else{mt=r2;var xt=i2}else(et=Ne.nodeName)&&et.toLowerCase()==="input"&&(Ne.type==="checkbox"||Ne.type==="radio")&&(mt=s2);if(mt&&(mt=mt(n,Se))){Lf(ze,mt,o,Fe);break e}xt&&xt(n,Ne,Se),n==="focusout"&&(xt=Ne._wrapperState)&&xt.controlled&&Ne.type==="number"&&De(Ne,"number",Ne.value)}switch(xt=Se?Ys(Se):window,n){case"focusin":(Pf(xt)||xt.contentEditable==="true")&&(Ws=xt,ru=Se,no=null);break;case"focusout":no=ru=Ws=null;break;case"mousedown":su=!0;break;case"contextmenu":case"mouseup":case"dragend":su=!1,Bf(ze,o,Fe);break;case"selectionchange":if(c2)break;case"keydown":case"keyup":Bf(ze,o,Fe)}var _t;if(eu)e:{switch(n){case"compositionstart":var wt="onCompositionStart";break e;case"compositionend":wt="onCompositionEnd";break e;case"compositionupdate":wt="onCompositionUpdate";break e}wt=void 0}else Gs?bf(n,o)&&(wt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(wt="onCompositionStart");wt&&(Tf&&o.locale!=="ko"&&(Gs||wt!=="onCompositionStart"?wt==="onCompositionEnd"&&Gs&&(_t=yf()):(Qi=Fe,Yc="value"in Qi?Qi.value:Qi.textContent,Gs=!0)),xt=al(Se,wt),0<xt.length&&(wt=new Ef(wt,n,null,o,Fe),ze.push({event:wt,listeners:xt}),_t?wt.data=_t:(_t=Rf(o),_t!==null&&(wt.data=_t)))),(_t=Kg?Jg(n,o):Qg(n,o))&&(Se=al(Se,"onBeforeInput"),0<Se.length&&(Fe=new Ef("onBeforeInput","beforeinput",null,o,Fe),ze.push({event:Fe,listeners:Se}),Fe.data=_t))}qf(ze,i)})}function so(n,i,o){return{instance:n,listener:i,currentTarget:o}}function al(n,i){for(var o=i+"Capture",u=[];n!==null;){var p=n,M=p.stateNode;p.tag===5&&M!==null&&(p=M,M=At(n,o),M!=null&&u.unshift(so(n,M,p)),M=At(n,i),M!=null&&u.push(so(n,M,p))),n=n.return}return u}function js(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Kf(n,i,o,u,p){for(var M=i._reactName,P=[];o!==null&&o!==u;){var W=o,J=W.alternate,Se=W.stateNode;if(J!==null&&J===u)break;W.tag===5&&Se!==null&&(W=Se,p?(J=At(o,M),J!=null&&P.unshift(so(o,J,W))):p||(J=At(o,M),J!=null&&P.push(so(o,J,W)))),o=o.return}P.length!==0&&n.push({event:i,listeners:P})}var f2=/\r\n?/g,p2=/\u0000|\uFFFD/g;function Jf(n){return(typeof n=="string"?n:""+n).replace(f2,`
`).replace(p2,"")}function ol(n,i,o){if(i=Jf(i),Jf(n)!==i&&o)throw Error(t(425))}function ll(){}var hu=null,du=null;function fu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var pu=typeof setTimeout=="function"?setTimeout:void 0,m2=typeof clearTimeout=="function"?clearTimeout:void 0,Qf=typeof Promise=="function"?Promise:void 0,g2=typeof queueMicrotask=="function"?queueMicrotask:typeof Qf<"u"?function(n){return Qf.resolve(null).then(n).catch(v2)}:pu;function v2(n){setTimeout(function(){throw n})}function mu(n,i){var o=i,u=0;do{var p=o.nextSibling;if(n.removeChild(o),p&&p.nodeType===8)if(o=p.data,o==="/$"){if(u===0){n.removeChild(p),Ft(i);return}u--}else o!=="$"&&o!=="$?"&&o!=="$!"||u++;o=p}while(o);Ft(i)}function Nr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function e0(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var Xs=Math.random().toString(36).slice(2),er="__reactFiber$"+Xs,ao="__reactProps$"+Xs,lr="__reactContainer$"+Xs,gu="__reactEvents$"+Xs,x2="__reactListeners$"+Xs,_2="__reactHandles$"+Xs;function hs(n){var i=n[er];if(i)return i;for(var o=n.parentNode;o;){if(i=o[lr]||o[er]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=e0(n);n!==null;){if(o=n[er])return o;n=e0(n)}return i}n=o,o=n.parentNode}return null}function oo(n){return n=n[er]||n[lr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Ys(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function cl(n){return n[ao]||null}var vu=[],qs=-1;function Ur(n){return{current:n}}function an(n){0>qs||(n.current=vu[qs],vu[qs]=null,qs--)}function tn(n,i){qs++,vu[qs]=n.current,n.current=i}var Fr={},On=Ur(Fr),si=Ur(!1),ds=Fr;function $s(n,i){var o=n.type.contextTypes;if(!o)return Fr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var p={},M;for(M in o)p[M]=i[M];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function ai(n){return n=n.childContextTypes,n!=null}function ul(){an(si),an(On)}function t0(n,i,o){if(On.current!==Fr)throw Error(t(168));tn(On,i),tn(si,o)}function n0(n,i,o){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return o;u=u.getChildContext();for(var p in u)if(!(p in i))throw Error(t(108,re(n)||"Unknown",p));return X({},o,u)}function hl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Fr,ds=On.current,tn(On,n),tn(si,si.current),!0}function i0(n,i,o){var u=n.stateNode;if(!u)throw Error(t(169));o?(n=n0(n,i,ds),u.__reactInternalMemoizedMergedChildContext=n,an(si),an(On),tn(On,n)):an(si),tn(si,o)}var cr=null,dl=!1,xu=!1;function r0(n){cr===null?cr=[n]:cr.push(n)}function y2(n){dl=!0,r0(n)}function zr(){if(!xu&&cr!==null){xu=!0;var n=0,i=Ut;try{var o=cr;for(Ut=1;n<o.length;n++){var u=o[n];do u=u(!0);while(u!==null)}cr=null,dl=!1}catch(p){throw cr!==null&&(cr=cr.slice(n+1)),_e(lt,zr),p}finally{Ut=i,xu=!1}}return null}var Ks=[],Js=0,fl=null,pl=0,Ai=[],Ci=0,fs=null,ur=1,hr="";function ps(n,i){Ks[Js++]=pl,Ks[Js++]=fl,fl=n,pl=i}function s0(n,i,o){Ai[Ci++]=ur,Ai[Ci++]=hr,Ai[Ci++]=fs,fs=n;var u=ur;n=hr;var p=32-St(u)-1;u&=~(1<<p),o+=1;var M=32-St(i)+p;if(30<M){var P=p-p%5;M=(u&(1<<P)-1).toString(32),u>>=P,p-=P,ur=1<<32-St(i)+p|o<<p|u,hr=M+n}else ur=1<<M|o<<p|u,hr=n}function _u(n){n.return!==null&&(ps(n,1),s0(n,1,0))}function yu(n){for(;n===fl;)fl=Ks[--Js],Ks[Js]=null,pl=Ks[--Js],Ks[Js]=null;for(;n===fs;)fs=Ai[--Ci],Ai[Ci]=null,hr=Ai[--Ci],Ai[Ci]=null,ur=Ai[--Ci],Ai[Ci]=null}var mi=null,gi=null,ln=!1,Oi=null;function a0(n,i){var o=Li(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function o0(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,mi=n,gi=Nr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,mi=n,gi=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=fs!==null?{id:ur,overflow:hr}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Li(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,mi=n,gi=null,!0):!1;default:return!1}}function Mu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Su(n){if(ln){var i=gi;if(i){var o=i;if(!o0(n,i)){if(Mu(n))throw Error(t(418));i=Nr(o.nextSibling);var u=mi;i&&o0(n,i)?a0(u,o):(n.flags=n.flags&-4097|2,ln=!1,mi=n)}}else{if(Mu(n))throw Error(t(418));n.flags=n.flags&-4097|2,ln=!1,mi=n}}}function l0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;mi=n}function ml(n){if(n!==mi)return!1;if(!ln)return l0(n),ln=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!fu(n.type,n.memoizedProps)),i&&(i=gi)){if(Mu(n))throw c0(),Error(t(418));for(;i;)a0(n,i),i=Nr(i.nextSibling)}if(l0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){gi=Nr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}gi=null}}else gi=mi?Nr(n.stateNode.nextSibling):null;return!0}function c0(){for(var n=gi;n;)n=Nr(n.nextSibling)}function Qs(){gi=mi=null,ln=!1}function Eu(n){Oi===null?Oi=[n]:Oi.push(n)}var M2=C.ReactCurrentBatchConfig;function lo(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var u=o.stateNode}if(!u)throw Error(t(147,n));var p=u,M=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===M?i.ref:(i=function(P){var W=p.refs;P===null?delete W[M]:W[M]=P},i._stringRef=M,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function gl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function u0(n){var i=n._init;return i(n._payload)}function h0(n){function i(me,se){if(n){var xe=me.deletions;xe===null?(me.deletions=[se],me.flags|=16):xe.push(se)}}function o(me,se){if(!n)return null;for(;se!==null;)i(me,se),se=se.sibling;return null}function u(me,se){for(me=new Map;se!==null;)se.key!==null?me.set(se.key,se):me.set(se.index,se),se=se.sibling;return me}function p(me,se){return me=Zr(me,se),me.index=0,me.sibling=null,me}function M(me,se,xe){return me.index=xe,n?(xe=me.alternate,xe!==null?(xe=xe.index,xe<se?(me.flags|=2,se):xe):(me.flags|=2,se)):(me.flags|=1048576,se)}function P(me){return n&&me.alternate===null&&(me.flags|=2),me}function W(me,se,xe,He){return se===null||se.tag!==6?(se=ph(xe,me.mode,He),se.return=me,se):(se=p(se,xe),se.return=me,se)}function J(me,se,xe,He){var mt=xe.type;return mt===z?Fe(me,se,xe.props.children,He,xe.key):se!==null&&(se.elementType===mt||typeof mt=="object"&&mt!==null&&mt.$$typeof===Q&&u0(mt)===se.type)?(He=p(se,xe.props),He.ref=lo(me,se,xe),He.return=me,He):(He=Bl(xe.type,xe.key,xe.props,null,me.mode,He),He.ref=lo(me,se,xe),He.return=me,He)}function Se(me,se,xe,He){return se===null||se.tag!==4||se.stateNode.containerInfo!==xe.containerInfo||se.stateNode.implementation!==xe.implementation?(se=mh(xe,me.mode,He),se.return=me,se):(se=p(se,xe.children||[]),se.return=me,se)}function Fe(me,se,xe,He,mt){return se===null||se.tag!==7?(se=Ss(xe,me.mode,He,mt),se.return=me,se):(se=p(se,xe),se.return=me,se)}function ze(me,se,xe){if(typeof se=="string"&&se!==""||typeof se=="number")return se=ph(""+se,me.mode,xe),se.return=me,se;if(typeof se=="object"&&se!==null){switch(se.$$typeof){case G:return xe=Bl(se.type,se.key,se.props,null,me.mode,xe),xe.ref=lo(me,null,se),xe.return=me,xe;case I:return se=mh(se,me.mode,xe),se.return=me,se;case Q:var He=se._init;return ze(me,He(se._payload),xe)}if(Ce(se)||ue(se))return se=Ss(se,me.mode,xe,null),se.return=me,se;gl(me,se)}return null}function Ne(me,se,xe,He){var mt=se!==null?se.key:null;if(typeof xe=="string"&&xe!==""||typeof xe=="number")return mt!==null?null:W(me,se,""+xe,He);if(typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case G:return xe.key===mt?J(me,se,xe,He):null;case I:return xe.key===mt?Se(me,se,xe,He):null;case Q:return mt=xe._init,Ne(me,se,mt(xe._payload),He)}if(Ce(xe)||ue(xe))return mt!==null?null:Fe(me,se,xe,He,null);gl(me,xe)}return null}function et(me,se,xe,He,mt){if(typeof He=="string"&&He!==""||typeof He=="number")return me=me.get(xe)||null,W(se,me,""+He,mt);if(typeof He=="object"&&He!==null){switch(He.$$typeof){case G:return me=me.get(He.key===null?xe:He.key)||null,J(se,me,He,mt);case I:return me=me.get(He.key===null?xe:He.key)||null,Se(se,me,He,mt);case Q:var xt=He._init;return et(me,se,xe,xt(He._payload),mt)}if(Ce(He)||ue(He))return me=me.get(xe)||null,Fe(se,me,He,mt,null);gl(se,He)}return null}function ct(me,se,xe,He){for(var mt=null,xt=null,_t=se,wt=se=0,Ln=null;_t!==null&&wt<xe.length;wt++){_t.index>wt?(Ln=_t,_t=null):Ln=_t.sibling;var Wt=Ne(me,_t,xe[wt],He);if(Wt===null){_t===null&&(_t=Ln);break}n&&_t&&Wt.alternate===null&&i(me,_t),se=M(Wt,se,wt),xt===null?mt=Wt:xt.sibling=Wt,xt=Wt,_t=Ln}if(wt===xe.length)return o(me,_t),ln&&ps(me,wt),mt;if(_t===null){for(;wt<xe.length;wt++)_t=ze(me,xe[wt],He),_t!==null&&(se=M(_t,se,wt),xt===null?mt=_t:xt.sibling=_t,xt=_t);return ln&&ps(me,wt),mt}for(_t=u(me,_t);wt<xe.length;wt++)Ln=et(_t,me,wt,xe[wt],He),Ln!==null&&(n&&Ln.alternate!==null&&_t.delete(Ln.key===null?wt:Ln.key),se=M(Ln,se,wt),xt===null?mt=Ln:xt.sibling=Ln,xt=Ln);return n&&_t.forEach(function(jr){return i(me,jr)}),ln&&ps(me,wt),mt}function dt(me,se,xe,He){var mt=ue(xe);if(typeof mt!="function")throw Error(t(150));if(xe=mt.call(xe),xe==null)throw Error(t(151));for(var xt=mt=null,_t=se,wt=se=0,Ln=null,Wt=xe.next();_t!==null&&!Wt.done;wt++,Wt=xe.next()){_t.index>wt?(Ln=_t,_t=null):Ln=_t.sibling;var jr=Ne(me,_t,Wt.value,He);if(jr===null){_t===null&&(_t=Ln);break}n&&_t&&jr.alternate===null&&i(me,_t),se=M(jr,se,wt),xt===null?mt=jr:xt.sibling=jr,xt=jr,_t=Ln}if(Wt.done)return o(me,_t),ln&&ps(me,wt),mt;if(_t===null){for(;!Wt.done;wt++,Wt=xe.next())Wt=ze(me,Wt.value,He),Wt!==null&&(se=M(Wt,se,wt),xt===null?mt=Wt:xt.sibling=Wt,xt=Wt);return ln&&ps(me,wt),mt}for(_t=u(me,_t);!Wt.done;wt++,Wt=xe.next())Wt=et(_t,me,wt,Wt.value,He),Wt!==null&&(n&&Wt.alternate!==null&&_t.delete(Wt.key===null?wt:Wt.key),se=M(Wt,se,wt),xt===null?mt=Wt:xt.sibling=Wt,xt=Wt);return n&&_t.forEach(function(ev){return i(me,ev)}),ln&&ps(me,wt),mt}function yn(me,se,xe,He){if(typeof xe=="object"&&xe!==null&&xe.type===z&&xe.key===null&&(xe=xe.props.children),typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case G:e:{for(var mt=xe.key,xt=se;xt!==null;){if(xt.key===mt){if(mt=xe.type,mt===z){if(xt.tag===7){o(me,xt.sibling),se=p(xt,xe.props.children),se.return=me,me=se;break e}}else if(xt.elementType===mt||typeof mt=="object"&&mt!==null&&mt.$$typeof===Q&&u0(mt)===xt.type){o(me,xt.sibling),se=p(xt,xe.props),se.ref=lo(me,xt,xe),se.return=me,me=se;break e}o(me,xt);break}else i(me,xt);xt=xt.sibling}xe.type===z?(se=Ss(xe.props.children,me.mode,He,xe.key),se.return=me,me=se):(He=Bl(xe.type,xe.key,xe.props,null,me.mode,He),He.ref=lo(me,se,xe),He.return=me,me=He)}return P(me);case I:e:{for(xt=xe.key;se!==null;){if(se.key===xt)if(se.tag===4&&se.stateNode.containerInfo===xe.containerInfo&&se.stateNode.implementation===xe.implementation){o(me,se.sibling),se=p(se,xe.children||[]),se.return=me,me=se;break e}else{o(me,se);break}else i(me,se);se=se.sibling}se=mh(xe,me.mode,He),se.return=me,me=se}return P(me);case Q:return xt=xe._init,yn(me,se,xt(xe._payload),He)}if(Ce(xe))return ct(me,se,xe,He);if(ue(xe))return dt(me,se,xe,He);gl(me,xe)}return typeof xe=="string"&&xe!==""||typeof xe=="number"?(xe=""+xe,se!==null&&se.tag===6?(o(me,se.sibling),se=p(se,xe),se.return=me,me=se):(o(me,se),se=ph(xe,me.mode,He),se.return=me,me=se),P(me)):o(me,se)}return yn}var ea=h0(!0),d0=h0(!1),vl=Ur(null),xl=null,ta=null,wu=null;function Tu(){wu=ta=xl=null}function Au(n){var i=vl.current;an(vl),n._currentValue=i}function Cu(n,i,o){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===o)break;n=n.return}}function na(n,i){xl=n,wu=ta=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(oi=!0),n.firstContext=null)}function bi(n){var i=n._currentValue;if(wu!==n)if(n={context:n,memoizedValue:i,next:null},ta===null){if(xl===null)throw Error(t(308));ta=n,xl.dependencies={lanes:0,firstContext:n}}else ta=ta.next=n;return i}var ms=null;function bu(n){ms===null?ms=[n]:ms.push(n)}function f0(n,i,o,u){var p=i.interleaved;return p===null?(o.next=o,bu(i)):(o.next=p.next,p.next=o),i.interleaved=o,dr(n,u)}function dr(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var Or=!1;function Ru(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function p0(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function fr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function kr(n,i,o){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Ht&2)!==0){var p=u.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),u.pending=i,dr(n,o)}return p=u.interleaved,p===null?(i.next=i,bu(u)):(i.next=p.next,p.next=i),u.interleaved=i,dr(n,o)}function _l(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,qi(n,o)}}function m0(n,i){var o=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,o===u)){var p=null,M=null;if(o=o.firstBaseUpdate,o!==null){do{var P={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};M===null?p=M=P:M=M.next=P,o=o.next}while(o!==null);M===null?p=M=i:M=M.next=i}else p=M=i;o={baseState:u.baseState,firstBaseUpdate:p,lastBaseUpdate:M,shared:u.shared,effects:u.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function yl(n,i,o,u){var p=n.updateQueue;Or=!1;var M=p.firstBaseUpdate,P=p.lastBaseUpdate,W=p.shared.pending;if(W!==null){p.shared.pending=null;var J=W,Se=J.next;J.next=null,P===null?M=Se:P.next=Se,P=J;var Fe=n.alternate;Fe!==null&&(Fe=Fe.updateQueue,W=Fe.lastBaseUpdate,W!==P&&(W===null?Fe.firstBaseUpdate=Se:W.next=Se,Fe.lastBaseUpdate=J))}if(M!==null){var ze=p.baseState;P=0,Fe=Se=J=null,W=M;do{var Ne=W.lane,et=W.eventTime;if((u&Ne)===Ne){Fe!==null&&(Fe=Fe.next={eventTime:et,lane:0,tag:W.tag,payload:W.payload,callback:W.callback,next:null});e:{var ct=n,dt=W;switch(Ne=i,et=o,dt.tag){case 1:if(ct=dt.payload,typeof ct=="function"){ze=ct.call(et,ze,Ne);break e}ze=ct;break e;case 3:ct.flags=ct.flags&-65537|128;case 0:if(ct=dt.payload,Ne=typeof ct=="function"?ct.call(et,ze,Ne):ct,Ne==null)break e;ze=X({},ze,Ne);break e;case 2:Or=!0}}W.callback!==null&&W.lane!==0&&(n.flags|=64,Ne=p.effects,Ne===null?p.effects=[W]:Ne.push(W))}else et={eventTime:et,lane:Ne,tag:W.tag,payload:W.payload,callback:W.callback,next:null},Fe===null?(Se=Fe=et,J=ze):Fe=Fe.next=et,P|=Ne;if(W=W.next,W===null){if(W=p.shared.pending,W===null)break;Ne=W,W=Ne.next,Ne.next=null,p.lastBaseUpdate=Ne,p.shared.pending=null}}while(!0);if(Fe===null&&(J=ze),p.baseState=J,p.firstBaseUpdate=Se,p.lastBaseUpdate=Fe,i=p.shared.interleaved,i!==null){p=i;do P|=p.lane,p=p.next;while(p!==i)}else M===null&&(p.shared.lanes=0);xs|=P,n.lanes=P,n.memoizedState=ze}}function g0(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],p=u.callback;if(p!==null){if(u.callback=null,u=o,typeof p!="function")throw Error(t(191,p));p.call(u)}}}var co={},tr=Ur(co),uo=Ur(co),ho=Ur(co);function gs(n){if(n===co)throw Error(t(174));return n}function Pu(n,i){switch(tn(ho,i),tn(uo,n),tn(tr,co),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ue(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ue(i,n)}an(tr),tn(tr,i)}function ia(){an(tr),an(uo),an(ho)}function v0(n){gs(ho.current);var i=gs(tr.current),o=Ue(i,n.type);i!==o&&(tn(uo,n),tn(tr,o))}function Lu(n){uo.current===n&&(an(tr),an(uo))}var un=Ur(0);function Ml(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Du=[];function Iu(){for(var n=0;n<Du.length;n++)Du[n]._workInProgressVersionPrimary=null;Du.length=0}var Sl=C.ReactCurrentDispatcher,Nu=C.ReactCurrentBatchConfig,vs=0,hn=null,Tn=null,Rn=null,El=!1,fo=!1,po=0,S2=0;function kn(){throw Error(t(321))}function Uu(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!zi(n[o],i[o]))return!1;return!0}function Fu(n,i,o,u,p,M){if(vs=M,hn=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Sl.current=n===null||n.memoizedState===null?A2:C2,n=o(u,p),fo){M=0;do{if(fo=!1,po=0,25<=M)throw Error(t(301));M+=1,Rn=Tn=null,i.updateQueue=null,Sl.current=b2,n=o(u,p)}while(fo)}if(Sl.current=Al,i=Tn!==null&&Tn.next!==null,vs=0,Rn=Tn=hn=null,El=!1,i)throw Error(t(300));return n}function zu(){var n=po!==0;return po=0,n}function nr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Rn===null?hn.memoizedState=Rn=n:Rn=Rn.next=n,Rn}function Ri(){if(Tn===null){var n=hn.alternate;n=n!==null?n.memoizedState:null}else n=Tn.next;var i=Rn===null?hn.memoizedState:Rn.next;if(i!==null)Rn=i,Tn=n;else{if(n===null)throw Error(t(310));Tn=n,n={memoizedState:Tn.memoizedState,baseState:Tn.baseState,baseQueue:Tn.baseQueue,queue:Tn.queue,next:null},Rn===null?hn.memoizedState=Rn=n:Rn=Rn.next=n}return Rn}function mo(n,i){return typeof i=="function"?i(n):i}function Ou(n){var i=Ri(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=Tn,p=u.baseQueue,M=o.pending;if(M!==null){if(p!==null){var P=p.next;p.next=M.next,M.next=P}u.baseQueue=p=M,o.pending=null}if(p!==null){M=p.next,u=u.baseState;var W=P=null,J=null,Se=M;do{var Fe=Se.lane;if((vs&Fe)===Fe)J!==null&&(J=J.next={lane:0,action:Se.action,hasEagerState:Se.hasEagerState,eagerState:Se.eagerState,next:null}),u=Se.hasEagerState?Se.eagerState:n(u,Se.action);else{var ze={lane:Fe,action:Se.action,hasEagerState:Se.hasEagerState,eagerState:Se.eagerState,next:null};J===null?(W=J=ze,P=u):J=J.next=ze,hn.lanes|=Fe,xs|=Fe}Se=Se.next}while(Se!==null&&Se!==M);J===null?P=u:J.next=W,zi(u,i.memoizedState)||(oi=!0),i.memoizedState=u,i.baseState=P,i.baseQueue=J,o.lastRenderedState=u}if(n=o.interleaved,n!==null){p=n;do M=p.lane,hn.lanes|=M,xs|=M,p=p.next;while(p!==n)}else p===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function ku(n){var i=Ri(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=o.dispatch,p=o.pending,M=i.memoizedState;if(p!==null){o.pending=null;var P=p=p.next;do M=n(M,P.action),P=P.next;while(P!==p);zi(M,i.memoizedState)||(oi=!0),i.memoizedState=M,i.baseQueue===null&&(i.baseState=M),o.lastRenderedState=M}return[M,u]}function x0(){}function _0(n,i){var o=hn,u=Ri(),p=i(),M=!zi(u.memoizedState,p);if(M&&(u.memoizedState=p,oi=!0),u=u.queue,Bu(S0.bind(null,o,u,n),[n]),u.getSnapshot!==i||M||Rn!==null&&Rn.memoizedState.tag&1){if(o.flags|=2048,go(9,M0.bind(null,o,u,p,i),void 0,null),Pn===null)throw Error(t(349));(vs&30)!==0||y0(o,i,p)}return p}function y0(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=hn.updateQueue,i===null?(i={lastEffect:null,stores:null},hn.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function M0(n,i,o,u){i.value=o,i.getSnapshot=u,E0(i)&&w0(n)}function S0(n,i,o){return o(function(){E0(i)&&w0(n)})}function E0(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!zi(n,o)}catch{return!0}}function w0(n){var i=dr(n,1);i!==null&&Hi(i,n,1,-1)}function T0(n){var i=nr();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:mo,lastRenderedState:n},i.queue=n,n=n.dispatch=T2.bind(null,hn,n),[i.memoizedState,n]}function go(n,i,o,u){return n={tag:n,create:i,destroy:o,deps:u,next:null},i=hn.updateQueue,i===null?(i={lastEffect:null,stores:null},hn.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(u=o.next,o.next=n,n.next=u,i.lastEffect=n)),n}function A0(){return Ri().memoizedState}function wl(n,i,o,u){var p=nr();hn.flags|=n,p.memoizedState=go(1|i,o,void 0,u===void 0?null:u)}function Tl(n,i,o,u){var p=Ri();u=u===void 0?null:u;var M=void 0;if(Tn!==null){var P=Tn.memoizedState;if(M=P.destroy,u!==null&&Uu(u,P.deps)){p.memoizedState=go(i,o,M,u);return}}hn.flags|=n,p.memoizedState=go(1|i,o,M,u)}function C0(n,i){return wl(8390656,8,n,i)}function Bu(n,i){return Tl(2048,8,n,i)}function b0(n,i){return Tl(4,2,n,i)}function R0(n,i){return Tl(4,4,n,i)}function P0(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function L0(n,i,o){return o=o!=null?o.concat([n]):null,Tl(4,4,P0.bind(null,i,n),o)}function Vu(){}function D0(n,i){var o=Ri();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&Uu(i,u[1])?u[0]:(o.memoizedState=[n,i],n)}function I0(n,i){var o=Ri();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&Uu(i,u[1])?u[0]:(n=n(),o.memoizedState=[n,i],n)}function N0(n,i,o){return(vs&21)===0?(n.baseState&&(n.baseState=!1,oi=!0),n.memoizedState=o):(zi(o,i)||(o=Qt(),hn.lanes|=o,xs|=o,n.baseState=!0),i)}function E2(n,i){var o=Ut;Ut=o!==0&&4>o?o:4,n(!0);var u=Nu.transition;Nu.transition={};try{n(!1),i()}finally{Ut=o,Nu.transition=u}}function U0(){return Ri().memoizedState}function w2(n,i,o){var u=Gr(n);if(o={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null},F0(n))z0(i,o);else if(o=f0(n,i,o,u),o!==null){var p=qn();Hi(o,n,u,p),O0(o,i,u)}}function T2(n,i,o){var u=Gr(n),p={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null};if(F0(n))z0(i,p);else{var M=n.alternate;if(n.lanes===0&&(M===null||M.lanes===0)&&(M=i.lastRenderedReducer,M!==null))try{var P=i.lastRenderedState,W=M(P,o);if(p.hasEagerState=!0,p.eagerState=W,zi(W,P)){var J=i.interleaved;J===null?(p.next=p,bu(i)):(p.next=J.next,J.next=p),i.interleaved=p;return}}catch{}finally{}o=f0(n,i,p,u),o!==null&&(p=qn(),Hi(o,n,u,p),O0(o,i,u))}}function F0(n){var i=n.alternate;return n===hn||i!==null&&i===hn}function z0(n,i){fo=El=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function O0(n,i,o){if((o&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,qi(n,o)}}var Al={readContext:bi,useCallback:kn,useContext:kn,useEffect:kn,useImperativeHandle:kn,useInsertionEffect:kn,useLayoutEffect:kn,useMemo:kn,useReducer:kn,useRef:kn,useState:kn,useDebugValue:kn,useDeferredValue:kn,useTransition:kn,useMutableSource:kn,useSyncExternalStore:kn,useId:kn,unstable_isNewReconciler:!1},A2={readContext:bi,useCallback:function(n,i){return nr().memoizedState=[n,i===void 0?null:i],n},useContext:bi,useEffect:C0,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,wl(4194308,4,P0.bind(null,i,n),o)},useLayoutEffect:function(n,i){return wl(4194308,4,n,i)},useInsertionEffect:function(n,i){return wl(4,2,n,i)},useMemo:function(n,i){var o=nr();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var u=nr();return i=o!==void 0?o(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=w2.bind(null,hn,n),[u.memoizedState,n]},useRef:function(n){var i=nr();return n={current:n},i.memoizedState=n},useState:T0,useDebugValue:Vu,useDeferredValue:function(n){return nr().memoizedState=n},useTransition:function(){var n=T0(!1),i=n[0];return n=E2.bind(null,n[1]),nr().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var u=hn,p=nr();if(ln){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),Pn===null)throw Error(t(349));(vs&30)!==0||y0(u,i,o)}p.memoizedState=o;var M={value:o,getSnapshot:i};return p.queue=M,C0(S0.bind(null,u,M,n),[n]),u.flags|=2048,go(9,M0.bind(null,u,M,o,i),void 0,null),o},useId:function(){var n=nr(),i=Pn.identifierPrefix;if(ln){var o=hr,u=ur;o=(u&~(1<<32-St(u)-1)).toString(32)+o,i=":"+i+"R"+o,o=po++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=S2++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},C2={readContext:bi,useCallback:D0,useContext:bi,useEffect:Bu,useImperativeHandle:L0,useInsertionEffect:b0,useLayoutEffect:R0,useMemo:I0,useReducer:Ou,useRef:A0,useState:function(){return Ou(mo)},useDebugValue:Vu,useDeferredValue:function(n){var i=Ri();return N0(i,Tn.memoizedState,n)},useTransition:function(){var n=Ou(mo)[0],i=Ri().memoizedState;return[n,i]},useMutableSource:x0,useSyncExternalStore:_0,useId:U0,unstable_isNewReconciler:!1},b2={readContext:bi,useCallback:D0,useContext:bi,useEffect:Bu,useImperativeHandle:L0,useInsertionEffect:b0,useLayoutEffect:R0,useMemo:I0,useReducer:ku,useRef:A0,useState:function(){return ku(mo)},useDebugValue:Vu,useDeferredValue:function(n){var i=Ri();return Tn===null?i.memoizedState=n:N0(i,Tn.memoizedState,n)},useTransition:function(){var n=ku(mo)[0],i=Ri().memoizedState;return[n,i]},useMutableSource:x0,useSyncExternalStore:_0,useId:U0,unstable_isNewReconciler:!1};function ki(n,i){if(n&&n.defaultProps){i=X({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function Hu(n,i,o,u){i=n.memoizedState,o=o(u,i),o=o==null?i:X({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Cl={isMounted:function(n){return(n=n._reactInternals)?Jt(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var u=qn(),p=Gr(n),M=fr(u,p);M.payload=i,o!=null&&(M.callback=o),i=kr(n,M,p),i!==null&&(Hi(i,n,p,u),_l(i,n,p))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var u=qn(),p=Gr(n),M=fr(u,p);M.tag=1,M.payload=i,o!=null&&(M.callback=o),i=kr(n,M,p),i!==null&&(Hi(i,n,p,u),_l(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=qn(),u=Gr(n),p=fr(o,u);p.tag=2,i!=null&&(p.callback=i),i=kr(n,p,u),i!==null&&(Hi(i,n,u,o),_l(i,n,u))}};function k0(n,i,o,u,p,M,P){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,M,P):i.prototype&&i.prototype.isPureReactComponent?!to(o,u)||!to(p,M):!0}function B0(n,i,o){var u=!1,p=Fr,M=i.contextType;return typeof M=="object"&&M!==null?M=bi(M):(p=ai(i)?ds:On.current,u=i.contextTypes,M=(u=u!=null)?$s(n,p):Fr),i=new i(o,M),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Cl,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=M),i}function V0(n,i,o,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,u),i.state!==n&&Cl.enqueueReplaceState(i,i.state,null)}function Gu(n,i,o,u){var p=n.stateNode;p.props=o,p.state=n.memoizedState,p.refs={},Ru(n);var M=i.contextType;typeof M=="object"&&M!==null?p.context=bi(M):(M=ai(i)?ds:On.current,p.context=$s(n,M)),p.state=n.memoizedState,M=i.getDerivedStateFromProps,typeof M=="function"&&(Hu(n,i,M,o),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&Cl.enqueueReplaceState(p,p.state,null),yl(n,o,p,u),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function ra(n,i){try{var o="",u=i;do o+=ie(u),u=u.return;while(u);var p=o}catch(M){p=`
Error generating stack: `+M.message+`
`+M.stack}return{value:n,source:i,stack:p,digest:null}}function Wu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Zu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var R2=typeof WeakMap=="function"?WeakMap:Map;function H0(n,i,o){o=fr(-1,o),o.tag=3,o.payload={element:null};var u=i.value;return o.callback=function(){Nl||(Nl=!0,ah=u),Zu(n,i)},o}function G0(n,i,o){o=fr(-1,o),o.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var p=i.value;o.payload=function(){return u(p)},o.callback=function(){Zu(n,i)}}var M=n.stateNode;return M!==null&&typeof M.componentDidCatch=="function"&&(o.callback=function(){Zu(n,i),typeof u!="function"&&(Vr===null?Vr=new Set([this]):Vr.add(this));var P=i.stack;this.componentDidCatch(i.value,{componentStack:P!==null?P:""})}),o}function W0(n,i,o){var u=n.pingCache;if(u===null){u=n.pingCache=new R2;var p=new Set;u.set(i,p)}else p=u.get(i),p===void 0&&(p=new Set,u.set(i,p));p.has(o)||(p.add(o),n=G2.bind(null,n,i,o),i.then(n,n))}function Z0(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function j0(n,i,o,u,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=fr(-1,1),i.tag=2,kr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var P2=C.ReactCurrentOwner,oi=!1;function Yn(n,i,o,u){i.child=n===null?d0(i,null,o,u):ea(i,n.child,o,u)}function X0(n,i,o,u,p){o=o.render;var M=i.ref;return na(i,p),u=Fu(n,i,o,u,M,p),o=zu(),n!==null&&!oi?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,pr(n,i,p)):(ln&&o&&_u(i),i.flags|=1,Yn(n,i,u,p),i.child)}function Y0(n,i,o,u,p){if(n===null){var M=o.type;return typeof M=="function"&&!fh(M)&&M.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=M,q0(n,i,M,u,p)):(n=Bl(o.type,null,u,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(M=n.child,(n.lanes&p)===0){var P=M.memoizedProps;if(o=o.compare,o=o!==null?o:to,o(P,u)&&n.ref===i.ref)return pr(n,i,p)}return i.flags|=1,n=Zr(M,u),n.ref=i.ref,n.return=i,i.child=n}function q0(n,i,o,u,p){if(n!==null){var M=n.memoizedProps;if(to(M,u)&&n.ref===i.ref)if(oi=!1,i.pendingProps=u=M,(n.lanes&p)!==0)(n.flags&131072)!==0&&(oi=!0);else return i.lanes=n.lanes,pr(n,i,p)}return ju(n,i,o,u,p)}function $0(n,i,o){var u=i.pendingProps,p=u.children,M=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},tn(aa,vi),vi|=o;else{if((o&1073741824)===0)return n=M!==null?M.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,tn(aa,vi),vi|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=M!==null?M.baseLanes:o,tn(aa,vi),vi|=u}else M!==null?(u=M.baseLanes|o,i.memoizedState=null):u=o,tn(aa,vi),vi|=u;return Yn(n,i,p,o),i.child}function K0(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function ju(n,i,o,u,p){var M=ai(o)?ds:On.current;return M=$s(i,M),na(i,p),o=Fu(n,i,o,u,M,p),u=zu(),n!==null&&!oi?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,pr(n,i,p)):(ln&&u&&_u(i),i.flags|=1,Yn(n,i,o,p),i.child)}function J0(n,i,o,u,p){if(ai(o)){var M=!0;hl(i)}else M=!1;if(na(i,p),i.stateNode===null)Rl(n,i),B0(i,o,u),Gu(i,o,u,p),u=!0;else if(n===null){var P=i.stateNode,W=i.memoizedProps;P.props=W;var J=P.context,Se=o.contextType;typeof Se=="object"&&Se!==null?Se=bi(Se):(Se=ai(o)?ds:On.current,Se=$s(i,Se));var Fe=o.getDerivedStateFromProps,ze=typeof Fe=="function"||typeof P.getSnapshotBeforeUpdate=="function";ze||typeof P.UNSAFE_componentWillReceiveProps!="function"&&typeof P.componentWillReceiveProps!="function"||(W!==u||J!==Se)&&V0(i,P,u,Se),Or=!1;var Ne=i.memoizedState;P.state=Ne,yl(i,u,P,p),J=i.memoizedState,W!==u||Ne!==J||si.current||Or?(typeof Fe=="function"&&(Hu(i,o,Fe,u),J=i.memoizedState),(W=Or||k0(i,o,W,u,Ne,J,Se))?(ze||typeof P.UNSAFE_componentWillMount!="function"&&typeof P.componentWillMount!="function"||(typeof P.componentWillMount=="function"&&P.componentWillMount(),typeof P.UNSAFE_componentWillMount=="function"&&P.UNSAFE_componentWillMount()),typeof P.componentDidMount=="function"&&(i.flags|=4194308)):(typeof P.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=J),P.props=u,P.state=J,P.context=Se,u=W):(typeof P.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{P=i.stateNode,p0(n,i),W=i.memoizedProps,Se=i.type===i.elementType?W:ki(i.type,W),P.props=Se,ze=i.pendingProps,Ne=P.context,J=o.contextType,typeof J=="object"&&J!==null?J=bi(J):(J=ai(o)?ds:On.current,J=$s(i,J));var et=o.getDerivedStateFromProps;(Fe=typeof et=="function"||typeof P.getSnapshotBeforeUpdate=="function")||typeof P.UNSAFE_componentWillReceiveProps!="function"&&typeof P.componentWillReceiveProps!="function"||(W!==ze||Ne!==J)&&V0(i,P,u,J),Or=!1,Ne=i.memoizedState,P.state=Ne,yl(i,u,P,p);var ct=i.memoizedState;W!==ze||Ne!==ct||si.current||Or?(typeof et=="function"&&(Hu(i,o,et,u),ct=i.memoizedState),(Se=Or||k0(i,o,Se,u,Ne,ct,J)||!1)?(Fe||typeof P.UNSAFE_componentWillUpdate!="function"&&typeof P.componentWillUpdate!="function"||(typeof P.componentWillUpdate=="function"&&P.componentWillUpdate(u,ct,J),typeof P.UNSAFE_componentWillUpdate=="function"&&P.UNSAFE_componentWillUpdate(u,ct,J)),typeof P.componentDidUpdate=="function"&&(i.flags|=4),typeof P.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof P.componentDidUpdate!="function"||W===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=4),typeof P.getSnapshotBeforeUpdate!="function"||W===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=ct),P.props=u,P.state=ct,P.context=J,u=Se):(typeof P.componentDidUpdate!="function"||W===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=4),typeof P.getSnapshotBeforeUpdate!="function"||W===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=1024),u=!1)}return Xu(n,i,o,u,M,p)}function Xu(n,i,o,u,p,M){K0(n,i);var P=(i.flags&128)!==0;if(!u&&!P)return p&&i0(i,o,!1),pr(n,i,M);u=i.stateNode,P2.current=i;var W=P&&typeof o.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&P?(i.child=ea(i,n.child,null,M),i.child=ea(i,null,W,M)):Yn(n,i,W,M),i.memoizedState=u.state,p&&i0(i,o,!0),i.child}function Q0(n){var i=n.stateNode;i.pendingContext?t0(n,i.pendingContext,i.pendingContext!==i.context):i.context&&t0(n,i.context,!1),Pu(n,i.containerInfo)}function ep(n,i,o,u,p){return Qs(),Eu(p),i.flags|=256,Yn(n,i,o,u),i.child}var Yu={dehydrated:null,treeContext:null,retryLane:0};function qu(n){return{baseLanes:n,cachePool:null,transitions:null}}function tp(n,i,o){var u=i.pendingProps,p=un.current,M=!1,P=(i.flags&128)!==0,W;if((W=P)||(W=n!==null&&n.memoizedState===null?!1:(p&2)!==0),W?(M=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),tn(un,p&1),n===null)return Su(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(P=u.children,n=u.fallback,M?(u=i.mode,M=i.child,P={mode:"hidden",children:P},(u&1)===0&&M!==null?(M.childLanes=0,M.pendingProps=P):M=Vl(P,u,0,null),n=Ss(n,u,o,null),M.return=i,n.return=i,M.sibling=n,i.child=M,i.child.memoizedState=qu(o),i.memoizedState=Yu,n):$u(i,P));if(p=n.memoizedState,p!==null&&(W=p.dehydrated,W!==null))return L2(n,i,P,u,W,p,o);if(M){M=u.fallback,P=i.mode,p=n.child,W=p.sibling;var J={mode:"hidden",children:u.children};return(P&1)===0&&i.child!==p?(u=i.child,u.childLanes=0,u.pendingProps=J,i.deletions=null):(u=Zr(p,J),u.subtreeFlags=p.subtreeFlags&14680064),W!==null?M=Zr(W,M):(M=Ss(M,P,o,null),M.flags|=2),M.return=i,u.return=i,u.sibling=M,i.child=u,u=M,M=i.child,P=n.child.memoizedState,P=P===null?qu(o):{baseLanes:P.baseLanes|o,cachePool:null,transitions:P.transitions},M.memoizedState=P,M.childLanes=n.childLanes&~o,i.memoizedState=Yu,u}return M=n.child,n=M.sibling,u=Zr(M,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=o),u.return=i,u.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=u,i.memoizedState=null,u}function $u(n,i){return i=Vl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function bl(n,i,o,u){return u!==null&&Eu(u),ea(i,n.child,null,o),n=$u(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function L2(n,i,o,u,p,M,P){if(o)return i.flags&256?(i.flags&=-257,u=Wu(Error(t(422))),bl(n,i,P,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(M=u.fallback,p=i.mode,u=Vl({mode:"visible",children:u.children},p,0,null),M=Ss(M,p,P,null),M.flags|=2,u.return=i,M.return=i,u.sibling=M,i.child=u,(i.mode&1)!==0&&ea(i,n.child,null,P),i.child.memoizedState=qu(P),i.memoizedState=Yu,M);if((i.mode&1)===0)return bl(n,i,P,null);if(p.data==="$!"){if(u=p.nextSibling&&p.nextSibling.dataset,u)var W=u.dgst;return u=W,M=Error(t(419)),u=Wu(M,u,void 0),bl(n,i,P,u)}if(W=(P&n.childLanes)!==0,oi||W){if(u=Pn,u!==null){switch(P&-P){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(u.suspendedLanes|P))!==0?0:p,p!==0&&p!==M.retryLane&&(M.retryLane=p,dr(n,p),Hi(u,n,p,-1))}return dh(),u=Wu(Error(t(421))),bl(n,i,P,u)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=W2.bind(null,n),p._reactRetry=i,null):(n=M.treeContext,gi=Nr(p.nextSibling),mi=i,ln=!0,Oi=null,n!==null&&(Ai[Ci++]=ur,Ai[Ci++]=hr,Ai[Ci++]=fs,ur=n.id,hr=n.overflow,fs=i),i=$u(i,u.children),i.flags|=4096,i)}function np(n,i,o){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Cu(n.return,i,o)}function Ku(n,i,o,u,p){var M=n.memoizedState;M===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:o,tailMode:p}:(M.isBackwards=i,M.rendering=null,M.renderingStartTime=0,M.last=u,M.tail=o,M.tailMode=p)}function ip(n,i,o){var u=i.pendingProps,p=u.revealOrder,M=u.tail;if(Yn(n,i,u.children,o),u=un.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&np(n,o,i);else if(n.tag===19)np(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(tn(un,u),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(o=i.child,p=null;o!==null;)n=o.alternate,n!==null&&Ml(n)===null&&(p=o),o=o.sibling;o=p,o===null?(p=i.child,i.child=null):(p=o.sibling,o.sibling=null),Ku(i,!1,p,o,M);break;case"backwards":for(o=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&Ml(n)===null){i.child=p;break}n=p.sibling,p.sibling=o,o=p,p=n}Ku(i,!0,o,null,M);break;case"together":Ku(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Rl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function pr(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),xs|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=Zr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=Zr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function D2(n,i,o){switch(i.tag){case 3:Q0(i),Qs();break;case 5:v0(i);break;case 1:ai(i.type)&&hl(i);break;case 4:Pu(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,p=i.memoizedProps.value;tn(vl,u._currentValue),u._currentValue=p;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(tn(un,un.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?tp(n,i,o):(tn(un,un.current&1),n=pr(n,i,o),n!==null?n.sibling:null);tn(un,un.current&1);break;case 19:if(u=(o&i.childLanes)!==0,(n.flags&128)!==0){if(u)return ip(n,i,o);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),tn(un,un.current),u)break;return null;case 22:case 23:return i.lanes=0,$0(n,i,o)}return pr(n,i,o)}var rp,Ju,sp,ap;rp=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},Ju=function(){},sp=function(n,i,o,u){var p=n.memoizedProps;if(p!==u){n=i.stateNode,gs(tr.current);var M=null;switch(o){case"input":p=$(n,p),u=$(n,u),M=[];break;case"select":p=X({},p,{value:void 0}),u=X({},u,{value:void 0}),M=[];break;case"textarea":p=A(n,p),u=A(n,u),M=[];break;default:typeof p.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=ll)}ot(o,u);var P;o=null;for(Se in p)if(!u.hasOwnProperty(Se)&&p.hasOwnProperty(Se)&&p[Se]!=null)if(Se==="style"){var W=p[Se];for(P in W)W.hasOwnProperty(P)&&(o||(o={}),o[P]="")}else Se!=="dangerouslySetInnerHTML"&&Se!=="children"&&Se!=="suppressContentEditableWarning"&&Se!=="suppressHydrationWarning"&&Se!=="autoFocus"&&(a.hasOwnProperty(Se)?M||(M=[]):(M=M||[]).push(Se,null));for(Se in u){var J=u[Se];if(W=p!=null?p[Se]:void 0,u.hasOwnProperty(Se)&&J!==W&&(J!=null||W!=null))if(Se==="style")if(W){for(P in W)!W.hasOwnProperty(P)||J&&J.hasOwnProperty(P)||(o||(o={}),o[P]="");for(P in J)J.hasOwnProperty(P)&&W[P]!==J[P]&&(o||(o={}),o[P]=J[P])}else o||(M||(M=[]),M.push(Se,o)),o=J;else Se==="dangerouslySetInnerHTML"?(J=J?J.__html:void 0,W=W?W.__html:void 0,J!=null&&W!==J&&(M=M||[]).push(Se,J)):Se==="children"?typeof J!="string"&&typeof J!="number"||(M=M||[]).push(Se,""+J):Se!=="suppressContentEditableWarning"&&Se!=="suppressHydrationWarning"&&(a.hasOwnProperty(Se)?(J!=null&&Se==="onScroll"&&sn("scroll",n),M||W===J||(M=[])):(M=M||[]).push(Se,J))}o&&(M=M||[]).push("style",o);var Se=M;(i.updateQueue=Se)&&(i.flags|=4)}},ap=function(n,i,o,u){o!==u&&(i.flags|=4)};function vo(n,i){if(!ln)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var u=null;o!==null;)o.alternate!==null&&(u=o),o=o.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Bn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,u=0;if(i)for(var p=n.child;p!==null;)o|=p.lanes|p.childLanes,u|=p.subtreeFlags&14680064,u|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)o|=p.lanes|p.childLanes,u|=p.subtreeFlags,u|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=u,n.childLanes=o,i}function I2(n,i,o){var u=i.pendingProps;switch(yu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bn(i),null;case 1:return ai(i.type)&&ul(),Bn(i),null;case 3:return u=i.stateNode,ia(),an(si),an(On),Iu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(ml(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Oi!==null&&(ch(Oi),Oi=null))),Ju(n,i),Bn(i),null;case 5:Lu(i);var p=gs(ho.current);if(o=i.type,n!==null&&i.stateNode!=null)sp(n,i,o,u,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return Bn(i),null}if(n=gs(tr.current),ml(i)){u=i.stateNode,o=i.type;var M=i.memoizedProps;switch(u[er]=i,u[ao]=M,n=(i.mode&1)!==0,o){case"dialog":sn("cancel",u),sn("close",u);break;case"iframe":case"object":case"embed":sn("load",u);break;case"video":case"audio":for(p=0;p<io.length;p++)sn(io[p],u);break;case"source":sn("error",u);break;case"img":case"image":case"link":sn("error",u),sn("load",u);break;case"details":sn("toggle",u);break;case"input":it(u,M),sn("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!M.multiple},sn("invalid",u);break;case"textarea":ne(u,M),sn("invalid",u)}ot(o,M),p=null;for(var P in M)if(M.hasOwnProperty(P)){var W=M[P];P==="children"?typeof W=="string"?u.textContent!==W&&(M.suppressHydrationWarning!==!0&&ol(u.textContent,W,n),p=["children",W]):typeof W=="number"&&u.textContent!==""+W&&(M.suppressHydrationWarning!==!0&&ol(u.textContent,W,n),p=["children",""+W]):a.hasOwnProperty(P)&&W!=null&&P==="onScroll"&&sn("scroll",u)}switch(o){case"input":Le(u),ye(u,M,!0);break;case"textarea":Le(u),ce(u);break;case"select":case"option":break;default:typeof M.onClick=="function"&&(u.onclick=ll)}u=p,i.updateQueue=u,u!==null&&(i.flags|=4)}else{P=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=pe(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=P.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=P.createElement(o,{is:u.is}):(n=P.createElement(o),o==="select"&&(P=n,u.multiple?P.multiple=!0:u.size&&(P.size=u.size))):n=P.createElementNS(n,o),n[er]=i,n[ao]=u,rp(n,i,!1,!1),i.stateNode=n;e:{switch(P=rt(o,u),o){case"dialog":sn("cancel",n),sn("close",n),p=u;break;case"iframe":case"object":case"embed":sn("load",n),p=u;break;case"video":case"audio":for(p=0;p<io.length;p++)sn(io[p],n);p=u;break;case"source":sn("error",n),p=u;break;case"img":case"image":case"link":sn("error",n),sn("load",n),p=u;break;case"details":sn("toggle",n),p=u;break;case"input":it(n,u),p=$(n,u),sn("invalid",n);break;case"option":p=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},p=X({},u,{value:void 0}),sn("invalid",n);break;case"textarea":ne(n,u),p=A(n,u),sn("invalid",n);break;default:p=u}ot(o,p),W=p;for(M in W)if(W.hasOwnProperty(M)){var J=W[M];M==="style"?Je(n,J):M==="dangerouslySetInnerHTML"?(J=J?J.__html:void 0,J!=null&&we(n,J)):M==="children"?typeof J=="string"?(o!=="textarea"||J!=="")&&Ye(n,J):typeof J=="number"&&Ye(n,""+J):M!=="suppressContentEditableWarning"&&M!=="suppressHydrationWarning"&&M!=="autoFocus"&&(a.hasOwnProperty(M)?J!=null&&M==="onScroll"&&sn("scroll",n):J!=null&&T(n,M,J,P))}switch(o){case"input":Le(n),ye(n,u,!1);break;case"textarea":Le(n),ce(n);break;case"option":u.value!=null&&n.setAttribute("value",""+K(u.value));break;case"select":n.multiple=!!u.multiple,M=u.value,M!=null?N(n,!!u.multiple,M,!1):u.defaultValue!=null&&N(n,!!u.multiple,u.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=ll)}switch(o){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Bn(i),null;case 6:if(n&&i.stateNode!=null)ap(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(o=gs(ho.current),gs(tr.current),ml(i)){if(u=i.stateNode,o=i.memoizedProps,u[er]=i,(M=u.nodeValue!==o)&&(n=mi,n!==null))switch(n.tag){case 3:ol(u.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ol(u.nodeValue,o,(n.mode&1)!==0)}M&&(i.flags|=4)}else u=(o.nodeType===9?o:o.ownerDocument).createTextNode(u),u[er]=i,i.stateNode=u}return Bn(i),null;case 13:if(an(un),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(ln&&gi!==null&&(i.mode&1)!==0&&(i.flags&128)===0)c0(),Qs(),i.flags|=98560,M=!1;else if(M=ml(i),u!==null&&u.dehydrated!==null){if(n===null){if(!M)throw Error(t(318));if(M=i.memoizedState,M=M!==null?M.dehydrated:null,!M)throw Error(t(317));M[er]=i}else Qs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Bn(i),M=!1}else Oi!==null&&(ch(Oi),Oi=null),M=!0;if(!M)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(un.current&1)!==0?An===0&&(An=3):dh())),i.updateQueue!==null&&(i.flags|=4),Bn(i),null);case 4:return ia(),Ju(n,i),n===null&&ro(i.stateNode.containerInfo),Bn(i),null;case 10:return Au(i.type._context),Bn(i),null;case 17:return ai(i.type)&&ul(),Bn(i),null;case 19:if(an(un),M=i.memoizedState,M===null)return Bn(i),null;if(u=(i.flags&128)!==0,P=M.rendering,P===null)if(u)vo(M,!1);else{if(An!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(P=Ml(n),P!==null){for(i.flags|=128,vo(M,!1),u=P.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=o,o=i.child;o!==null;)M=o,n=u,M.flags&=14680066,P=M.alternate,P===null?(M.childLanes=0,M.lanes=n,M.child=null,M.subtreeFlags=0,M.memoizedProps=null,M.memoizedState=null,M.updateQueue=null,M.dependencies=null,M.stateNode=null):(M.childLanes=P.childLanes,M.lanes=P.lanes,M.child=P.child,M.subtreeFlags=0,M.deletions=null,M.memoizedProps=P.memoizedProps,M.memoizedState=P.memoizedState,M.updateQueue=P.updateQueue,M.type=P.type,n=P.dependencies,M.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return tn(un,un.current&1|2),i.child}n=n.sibling}M.tail!==null&&ke()>oa&&(i.flags|=128,u=!0,vo(M,!1),i.lanes=4194304)}else{if(!u)if(n=Ml(P),n!==null){if(i.flags|=128,u=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),vo(M,!0),M.tail===null&&M.tailMode==="hidden"&&!P.alternate&&!ln)return Bn(i),null}else 2*ke()-M.renderingStartTime>oa&&o!==1073741824&&(i.flags|=128,u=!0,vo(M,!1),i.lanes=4194304);M.isBackwards?(P.sibling=i.child,i.child=P):(o=M.last,o!==null?o.sibling=P:i.child=P,M.last=P)}return M.tail!==null?(i=M.tail,M.rendering=i,M.tail=i.sibling,M.renderingStartTime=ke(),i.sibling=null,o=un.current,tn(un,u?o&1|2:o&1),i):(Bn(i),null);case 22:case 23:return hh(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(vi&1073741824)!==0&&(Bn(i),i.subtreeFlags&6&&(i.flags|=8192)):Bn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function N2(n,i){switch(yu(i),i.tag){case 1:return ai(i.type)&&ul(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ia(),an(si),an(On),Iu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Lu(i),null;case 13:if(an(un),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Qs()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return an(un),null;case 4:return ia(),null;case 10:return Au(i.type._context),null;case 22:case 23:return hh(),null;case 24:return null;default:return null}}var Pl=!1,Vn=!1,U2=typeof WeakSet=="function"?WeakSet:Set,at=null;function sa(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(u){mn(n,i,u)}else o.current=null}function Qu(n,i,o){try{o()}catch(u){mn(n,i,u)}}var op=!1;function F2(n,i){if(hu=Ti,n=kf(),iu(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var p=u.anchorOffset,M=u.focusNode;u=u.focusOffset;try{o.nodeType,M.nodeType}catch{o=null;break e}var P=0,W=-1,J=-1,Se=0,Fe=0,ze=n,Ne=null;t:for(;;){for(var et;ze!==o||p!==0&&ze.nodeType!==3||(W=P+p),ze!==M||u!==0&&ze.nodeType!==3||(J=P+u),ze.nodeType===3&&(P+=ze.nodeValue.length),(et=ze.firstChild)!==null;)Ne=ze,ze=et;for(;;){if(ze===n)break t;if(Ne===o&&++Se===p&&(W=P),Ne===M&&++Fe===u&&(J=P),(et=ze.nextSibling)!==null)break;ze=Ne,Ne=ze.parentNode}ze=et}o=W===-1||J===-1?null:{start:W,end:J}}else o=null}o=o||{start:0,end:0}}else o=null;for(du={focusedElem:n,selectionRange:o},Ti=!1,at=i;at!==null;)if(i=at,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,at=n;else for(;at!==null;){i=at;try{var ct=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ct!==null){var dt=ct.memoizedProps,yn=ct.memoizedState,me=i.stateNode,se=me.getSnapshotBeforeUpdate(i.elementType===i.type?dt:ki(i.type,dt),yn);me.__reactInternalSnapshotBeforeUpdate=se}break;case 3:var xe=i.stateNode.containerInfo;xe.nodeType===1?xe.textContent="":xe.nodeType===9&&xe.documentElement&&xe.removeChild(xe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(He){mn(i,i.return,He)}if(n=i.sibling,n!==null){n.return=i.return,at=n;break}at=i.return}return ct=op,op=!1,ct}function xo(n,i,o){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var p=u=u.next;do{if((p.tag&n)===n){var M=p.destroy;p.destroy=void 0,M!==void 0&&Qu(i,o,M)}p=p.next}while(p!==u)}}function Ll(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var u=o.create;o.destroy=u()}o=o.next}while(o!==i)}}function eh(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function lp(n){var i=n.alternate;i!==null&&(n.alternate=null,lp(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[er],delete i[ao],delete i[gu],delete i[x2],delete i[_2])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function cp(n){return n.tag===5||n.tag===3||n.tag===4}function up(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||cp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function th(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=ll));else if(u!==4&&(n=n.child,n!==null))for(th(n,i,o),n=n.sibling;n!==null;)th(n,i,o),n=n.sibling}function nh(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(nh(n,i,o),n=n.sibling;n!==null;)nh(n,i,o),n=n.sibling}var Un=null,Bi=!1;function Br(n,i,o){for(o=o.child;o!==null;)hp(n,i,o),o=o.sibling}function hp(n,i,o){if(Ct&&typeof Ct.onCommitFiberUnmount=="function")try{Ct.onCommitFiberUnmount(Nt,o)}catch{}switch(o.tag){case 5:Vn||sa(o,i);case 6:var u=Un,p=Bi;Un=null,Br(n,i,o),Un=u,Bi=p,Un!==null&&(Bi?(n=Un,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):Un.removeChild(o.stateNode));break;case 18:Un!==null&&(Bi?(n=Un,o=o.stateNode,n.nodeType===8?mu(n.parentNode,o):n.nodeType===1&&mu(n,o),Ft(n)):mu(Un,o.stateNode));break;case 4:u=Un,p=Bi,Un=o.stateNode.containerInfo,Bi=!0,Br(n,i,o),Un=u,Bi=p;break;case 0:case 11:case 14:case 15:if(!Vn&&(u=o.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){p=u=u.next;do{var M=p,P=M.destroy;M=M.tag,P!==void 0&&((M&2)!==0||(M&4)!==0)&&Qu(o,i,P),p=p.next}while(p!==u)}Br(n,i,o);break;case 1:if(!Vn&&(sa(o,i),u=o.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=o.memoizedProps,u.state=o.memoizedState,u.componentWillUnmount()}catch(W){mn(o,i,W)}Br(n,i,o);break;case 21:Br(n,i,o);break;case 22:o.mode&1?(Vn=(u=Vn)||o.memoizedState!==null,Br(n,i,o),Vn=u):Br(n,i,o);break;default:Br(n,i,o)}}function dp(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new U2),i.forEach(function(u){var p=Z2.bind(null,n,u);o.has(u)||(o.add(u),u.then(p,p))})}}function Vi(n,i){var o=i.deletions;if(o!==null)for(var u=0;u<o.length;u++){var p=o[u];try{var M=n,P=i,W=P;e:for(;W!==null;){switch(W.tag){case 5:Un=W.stateNode,Bi=!1;break e;case 3:Un=W.stateNode.containerInfo,Bi=!0;break e;case 4:Un=W.stateNode.containerInfo,Bi=!0;break e}W=W.return}if(Un===null)throw Error(t(160));hp(M,P,p),Un=null,Bi=!1;var J=p.alternate;J!==null&&(J.return=null),p.return=null}catch(Se){mn(p,i,Se)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)fp(i,n),i=i.sibling}function fp(n,i){var o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Vi(i,n),ir(n),u&4){try{xo(3,n,n.return),Ll(3,n)}catch(dt){mn(n,n.return,dt)}try{xo(5,n,n.return)}catch(dt){mn(n,n.return,dt)}}break;case 1:Vi(i,n),ir(n),u&512&&o!==null&&sa(o,o.return);break;case 5:if(Vi(i,n),ir(n),u&512&&o!==null&&sa(o,o.return),n.flags&32){var p=n.stateNode;try{Ye(p,"")}catch(dt){mn(n,n.return,dt)}}if(u&4&&(p=n.stateNode,p!=null)){var M=n.memoizedProps,P=o!==null?o.memoizedProps:M,W=n.type,J=n.updateQueue;if(n.updateQueue=null,J!==null)try{W==="input"&&M.type==="radio"&&M.name!=null&&Ze(p,M),rt(W,P);var Se=rt(W,M);for(P=0;P<J.length;P+=2){var Fe=J[P],ze=J[P+1];Fe==="style"?Je(p,ze):Fe==="dangerouslySetInnerHTML"?we(p,ze):Fe==="children"?Ye(p,ze):T(p,Fe,ze,Se)}switch(W){case"input":Ie(p,M);break;case"textarea":fe(p,M);break;case"select":var Ne=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!M.multiple;var et=M.value;et!=null?N(p,!!M.multiple,et,!1):Ne!==!!M.multiple&&(M.defaultValue!=null?N(p,!!M.multiple,M.defaultValue,!0):N(p,!!M.multiple,M.multiple?[]:"",!1))}p[ao]=M}catch(dt){mn(n,n.return,dt)}}break;case 6:if(Vi(i,n),ir(n),u&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,M=n.memoizedProps;try{p.nodeValue=M}catch(dt){mn(n,n.return,dt)}}break;case 3:if(Vi(i,n),ir(n),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Ft(i.containerInfo)}catch(dt){mn(n,n.return,dt)}break;case 4:Vi(i,n),ir(n);break;case 13:Vi(i,n),ir(n),p=n.child,p.flags&8192&&(M=p.memoizedState!==null,p.stateNode.isHidden=M,!M||p.alternate!==null&&p.alternate.memoizedState!==null||(sh=ke())),u&4&&dp(n);break;case 22:if(Fe=o!==null&&o.memoizedState!==null,n.mode&1?(Vn=(Se=Vn)||Fe,Vi(i,n),Vn=Se):Vi(i,n),ir(n),u&8192){if(Se=n.memoizedState!==null,(n.stateNode.isHidden=Se)&&!Fe&&(n.mode&1)!==0)for(at=n,Fe=n.child;Fe!==null;){for(ze=at=Fe;at!==null;){switch(Ne=at,et=Ne.child,Ne.tag){case 0:case 11:case 14:case 15:xo(4,Ne,Ne.return);break;case 1:sa(Ne,Ne.return);var ct=Ne.stateNode;if(typeof ct.componentWillUnmount=="function"){u=Ne,o=Ne.return;try{i=u,ct.props=i.memoizedProps,ct.state=i.memoizedState,ct.componentWillUnmount()}catch(dt){mn(u,o,dt)}}break;case 5:sa(Ne,Ne.return);break;case 22:if(Ne.memoizedState!==null){gp(ze);continue}}et!==null?(et.return=Ne,at=et):gp(ze)}Fe=Fe.sibling}e:for(Fe=null,ze=n;;){if(ze.tag===5){if(Fe===null){Fe=ze;try{p=ze.stateNode,Se?(M=p.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none"):(W=ze.stateNode,J=ze.memoizedProps.style,P=J!=null&&J.hasOwnProperty("display")?J.display:null,W.style.display=tt("display",P))}catch(dt){mn(n,n.return,dt)}}}else if(ze.tag===6){if(Fe===null)try{ze.stateNode.nodeValue=Se?"":ze.memoizedProps}catch(dt){mn(n,n.return,dt)}}else if((ze.tag!==22&&ze.tag!==23||ze.memoizedState===null||ze===n)&&ze.child!==null){ze.child.return=ze,ze=ze.child;continue}if(ze===n)break e;for(;ze.sibling===null;){if(ze.return===null||ze.return===n)break e;Fe===ze&&(Fe=null),ze=ze.return}Fe===ze&&(Fe=null),ze.sibling.return=ze.return,ze=ze.sibling}}break;case 19:Vi(i,n),ir(n),u&4&&dp(n);break;case 21:break;default:Vi(i,n),ir(n)}}function ir(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(cp(o)){var u=o;break e}o=o.return}throw Error(t(160))}switch(u.tag){case 5:var p=u.stateNode;u.flags&32&&(Ye(p,""),u.flags&=-33);var M=up(n);nh(n,M,p);break;case 3:case 4:var P=u.stateNode.containerInfo,W=up(n);th(n,W,P);break;default:throw Error(t(161))}}catch(J){mn(n,n.return,J)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function z2(n,i,o){at=n,pp(n)}function pp(n,i,o){for(var u=(n.mode&1)!==0;at!==null;){var p=at,M=p.child;if(p.tag===22&&u){var P=p.memoizedState!==null||Pl;if(!P){var W=p.alternate,J=W!==null&&W.memoizedState!==null||Vn;W=Pl;var Se=Vn;if(Pl=P,(Vn=J)&&!Se)for(at=p;at!==null;)P=at,J=P.child,P.tag===22&&P.memoizedState!==null?vp(p):J!==null?(J.return=P,at=J):vp(p);for(;M!==null;)at=M,pp(M),M=M.sibling;at=p,Pl=W,Vn=Se}mp(n)}else(p.subtreeFlags&8772)!==0&&M!==null?(M.return=p,at=M):mp(n)}}function mp(n){for(;at!==null;){var i=at;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Vn||Ll(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!Vn)if(o===null)u.componentDidMount();else{var p=i.elementType===i.type?o.memoizedProps:ki(i.type,o.memoizedProps);u.componentDidUpdate(p,o.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var M=i.updateQueue;M!==null&&g0(i,M,u);break;case 3:var P=i.updateQueue;if(P!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}g0(i,P,o)}break;case 5:var W=i.stateNode;if(o===null&&i.flags&4){o=W;var J=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":J.autoFocus&&o.focus();break;case"img":J.src&&(o.src=J.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var Se=i.alternate;if(Se!==null){var Fe=Se.memoizedState;if(Fe!==null){var ze=Fe.dehydrated;ze!==null&&Ft(ze)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Vn||i.flags&512&&eh(i)}catch(Ne){mn(i,i.return,Ne)}}if(i===n){at=null;break}if(o=i.sibling,o!==null){o.return=i.return,at=o;break}at=i.return}}function gp(n){for(;at!==null;){var i=at;if(i===n){at=null;break}var o=i.sibling;if(o!==null){o.return=i.return,at=o;break}at=i.return}}function vp(n){for(;at!==null;){var i=at;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Ll(4,i)}catch(J){mn(i,o,J)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var p=i.return;try{u.componentDidMount()}catch(J){mn(i,p,J)}}var M=i.return;try{eh(i)}catch(J){mn(i,M,J)}break;case 5:var P=i.return;try{eh(i)}catch(J){mn(i,P,J)}}}catch(J){mn(i,i.return,J)}if(i===n){at=null;break}var W=i.sibling;if(W!==null){W.return=i.return,at=W;break}at=i.return}}var O2=Math.ceil,Dl=C.ReactCurrentDispatcher,ih=C.ReactCurrentOwner,Pi=C.ReactCurrentBatchConfig,Ht=0,Pn=null,En=null,Fn=0,vi=0,aa=Ur(0),An=0,_o=null,xs=0,Il=0,rh=0,yo=null,li=null,sh=0,oa=1/0,mr=null,Nl=!1,ah=null,Vr=null,Ul=!1,Hr=null,Fl=0,Mo=0,oh=null,zl=-1,Ol=0;function qn(){return(Ht&6)!==0?ke():zl!==-1?zl:zl=ke()}function Gr(n){return(n.mode&1)===0?1:(Ht&2)!==0&&Fn!==0?Fn&-Fn:M2.transition!==null?(Ol===0&&(Ol=Qt()),Ol):(n=Ut,n!==0||(n=window.event,n=n===void 0?16:Ko(n.type)),n)}function Hi(n,i,o,u){if(50<Mo)throw Mo=0,oh=null,Error(t(185));qt(n,o,u),((Ht&2)===0||n!==Pn)&&(n===Pn&&((Ht&2)===0&&(Il|=o),An===4&&Wr(n,Fn)),ci(n,u),o===1&&Ht===0&&(i.mode&1)===0&&(oa=ke()+500,dl&&zr()))}function ci(n,i){var o=n.callbackNode;bt(n,i);var u=Lt(n,n===Pn?Fn:0);if(u===0)o!==null&&Me(o),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(o!=null&&Me(o),i===1)n.tag===0?y2(_p.bind(null,n)):r0(_p.bind(null,n)),g2(function(){(Ht&6)===0&&zr()}),o=null;else{switch(Dr(u)){case 1:o=lt;break;case 4:o=Mt;break;case 16:o=Et;break;case 536870912:o=It;break;default:o=Et}o=Cp(o,xp.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function xp(n,i){if(zl=-1,Ol=0,(Ht&6)!==0)throw Error(t(327));var o=n.callbackNode;if(la()&&n.callbackNode!==o)return null;var u=Lt(n,n===Pn?Fn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=kl(n,u);else{i=u;var p=Ht;Ht|=2;var M=Mp();(Pn!==n||Fn!==i)&&(mr=null,oa=ke()+500,ys(n,i));do try{V2();break}catch(W){yp(n,W)}while(!0);Tu(),Dl.current=M,Ht=p,En!==null?i=0:(Pn=null,Fn=0,i=An)}if(i!==0){if(i===2&&(p=kt(n),p!==0&&(u=p,i=lh(n,p))),i===1)throw o=_o,ys(n,0),Wr(n,u),ci(n,ke()),o;if(i===6)Wr(n,u);else{if(p=n.current.alternate,(u&30)===0&&!k2(p)&&(i=kl(n,u),i===2&&(M=kt(n),M!==0&&(u=M,i=lh(n,M))),i===1))throw o=_o,ys(n,0),Wr(n,u),ci(n,ke()),o;switch(n.finishedWork=p,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Ms(n,li,mr);break;case 3:if(Wr(n,u),(u&130023424)===u&&(i=sh+500-ke(),10<i)){if(Lt(n,0)!==0)break;if(p=n.suspendedLanes,(p&u)!==u){qn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=pu(Ms.bind(null,n,li,mr),i);break}Ms(n,li,mr);break;case 4:if(Wr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,p=-1;0<u;){var P=31-St(u);M=1<<P,P=i[P],P>p&&(p=P),u&=~M}if(u=p,u=ke()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*O2(u/1960))-u,10<u){n.timeoutHandle=pu(Ms.bind(null,n,li,mr),u);break}Ms(n,li,mr);break;case 5:Ms(n,li,mr);break;default:throw Error(t(329))}}}return ci(n,ke()),n.callbackNode===o?xp.bind(null,n):null}function lh(n,i){var o=yo;return n.current.memoizedState.isDehydrated&&(ys(n,i).flags|=256),n=kl(n,i),n!==2&&(i=li,li=o,i!==null&&ch(i)),n}function ch(n){li===null?li=n:li.push.apply(li,n)}function k2(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var u=0;u<o.length;u++){var p=o[u],M=p.getSnapshot;p=p.value;try{if(!zi(M(),p))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Wr(n,i){for(i&=~rh,i&=~Il,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-St(i),u=1<<o;n[o]=-1,i&=~u}}function _p(n){if((Ht&6)!==0)throw Error(t(327));la();var i=Lt(n,0);if((i&1)===0)return ci(n,ke()),null;var o=kl(n,i);if(n.tag!==0&&o===2){var u=kt(n);u!==0&&(i=u,o=lh(n,u))}if(o===1)throw o=_o,ys(n,0),Wr(n,i),ci(n,ke()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Ms(n,li,mr),ci(n,ke()),null}function uh(n,i){var o=Ht;Ht|=1;try{return n(i)}finally{Ht=o,Ht===0&&(oa=ke()+500,dl&&zr())}}function _s(n){Hr!==null&&Hr.tag===0&&(Ht&6)===0&&la();var i=Ht;Ht|=1;var o=Pi.transition,u=Ut;try{if(Pi.transition=null,Ut=1,n)return n()}finally{Ut=u,Pi.transition=o,Ht=i,(Ht&6)===0&&zr()}}function hh(){vi=aa.current,an(aa)}function ys(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,m2(o)),En!==null)for(o=En.return;o!==null;){var u=o;switch(yu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&ul();break;case 3:ia(),an(si),an(On),Iu();break;case 5:Lu(u);break;case 4:ia();break;case 13:an(un);break;case 19:an(un);break;case 10:Au(u.type._context);break;case 22:case 23:hh()}o=o.return}if(Pn=n,En=n=Zr(n.current,null),Fn=vi=i,An=0,_o=null,rh=Il=xs=0,li=yo=null,ms!==null){for(i=0;i<ms.length;i++)if(o=ms[i],u=o.interleaved,u!==null){o.interleaved=null;var p=u.next,M=o.pending;if(M!==null){var P=M.next;M.next=p,u.next=P}o.pending=u}ms=null}return n}function yp(n,i){do{var o=En;try{if(Tu(),Sl.current=Al,El){for(var u=hn.memoizedState;u!==null;){var p=u.queue;p!==null&&(p.pending=null),u=u.next}El=!1}if(vs=0,Rn=Tn=hn=null,fo=!1,po=0,ih.current=null,o===null||o.return===null){An=1,_o=i,En=null;break}e:{var M=n,P=o.return,W=o,J=i;if(i=Fn,W.flags|=32768,J!==null&&typeof J=="object"&&typeof J.then=="function"){var Se=J,Fe=W,ze=Fe.tag;if((Fe.mode&1)===0&&(ze===0||ze===11||ze===15)){var Ne=Fe.alternate;Ne?(Fe.updateQueue=Ne.updateQueue,Fe.memoizedState=Ne.memoizedState,Fe.lanes=Ne.lanes):(Fe.updateQueue=null,Fe.memoizedState=null)}var et=Z0(P);if(et!==null){et.flags&=-257,j0(et,P,W,M,i),et.mode&1&&W0(M,Se,i),i=et,J=Se;var ct=i.updateQueue;if(ct===null){var dt=new Set;dt.add(J),i.updateQueue=dt}else ct.add(J);break e}else{if((i&1)===0){W0(M,Se,i),dh();break e}J=Error(t(426))}}else if(ln&&W.mode&1){var yn=Z0(P);if(yn!==null){(yn.flags&65536)===0&&(yn.flags|=256),j0(yn,P,W,M,i),Eu(ra(J,W));break e}}M=J=ra(J,W),An!==4&&(An=2),yo===null?yo=[M]:yo.push(M),M=P;do{switch(M.tag){case 3:M.flags|=65536,i&=-i,M.lanes|=i;var me=H0(M,J,i);m0(M,me);break e;case 1:W=J;var se=M.type,xe=M.stateNode;if((M.flags&128)===0&&(typeof se.getDerivedStateFromError=="function"||xe!==null&&typeof xe.componentDidCatch=="function"&&(Vr===null||!Vr.has(xe)))){M.flags|=65536,i&=-i,M.lanes|=i;var He=G0(M,W,i);m0(M,He);break e}}M=M.return}while(M!==null)}Ep(o)}catch(mt){i=mt,En===o&&o!==null&&(En=o=o.return);continue}break}while(!0)}function Mp(){var n=Dl.current;return Dl.current=Al,n===null?Al:n}function dh(){(An===0||An===3||An===2)&&(An=4),Pn===null||(xs&268435455)===0&&(Il&268435455)===0||Wr(Pn,Fn)}function kl(n,i){var o=Ht;Ht|=2;var u=Mp();(Pn!==n||Fn!==i)&&(mr=null,ys(n,i));do try{B2();break}catch(p){yp(n,p)}while(!0);if(Tu(),Ht=o,Dl.current=u,En!==null)throw Error(t(261));return Pn=null,Fn=0,An}function B2(){for(;En!==null;)Sp(En)}function V2(){for(;En!==null&&!le();)Sp(En)}function Sp(n){var i=Ap(n.alternate,n,vi);n.memoizedProps=n.pendingProps,i===null?Ep(n):En=i,ih.current=null}function Ep(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=I2(o,i,vi),o!==null){En=o;return}}else{if(o=N2(o,i),o!==null){o.flags&=32767,En=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{An=6,En=null;return}}if(i=i.sibling,i!==null){En=i;return}En=i=n}while(i!==null);An===0&&(An=5)}function Ms(n,i,o){var u=Ut,p=Pi.transition;try{Pi.transition=null,Ut=1,H2(n,i,o,u)}finally{Pi.transition=p,Ut=u}return null}function H2(n,i,o,u){do la();while(Hr!==null);if((Ht&6)!==0)throw Error(t(327));o=n.finishedWork;var p=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var M=o.lanes|o.childLanes;if(ri(n,M),n===Pn&&(En=Pn=null,Fn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ul||(Ul=!0,Cp(Et,function(){return la(),null})),M=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||M){M=Pi.transition,Pi.transition=null;var P=Ut;Ut=1;var W=Ht;Ht|=4,ih.current=null,F2(n,o),fp(o,n),l2(du),Ti=!!hu,du=hu=null,n.current=o,z2(o),Ve(),Ht=W,Ut=P,Pi.transition=M}else n.current=o;if(Ul&&(Ul=!1,Hr=n,Fl=p),M=n.pendingLanes,M===0&&(Vr=null),Xt(o.stateNode),ci(n,ke()),i!==null)for(u=n.onRecoverableError,o=0;o<i.length;o++)p=i[o],u(p.value,{componentStack:p.stack,digest:p.digest});if(Nl)throw Nl=!1,n=ah,ah=null,n;return(Fl&1)!==0&&n.tag!==0&&la(),M=n.pendingLanes,(M&1)!==0?n===oh?Mo++:(Mo=0,oh=n):Mo=0,zr(),null}function la(){if(Hr!==null){var n=Dr(Fl),i=Pi.transition,o=Ut;try{if(Pi.transition=null,Ut=16>n?16:n,Hr===null)var u=!1;else{if(n=Hr,Hr=null,Fl=0,(Ht&6)!==0)throw Error(t(331));var p=Ht;for(Ht|=4,at=n.current;at!==null;){var M=at,P=M.child;if((at.flags&16)!==0){var W=M.deletions;if(W!==null){for(var J=0;J<W.length;J++){var Se=W[J];for(at=Se;at!==null;){var Fe=at;switch(Fe.tag){case 0:case 11:case 15:xo(8,Fe,M)}var ze=Fe.child;if(ze!==null)ze.return=Fe,at=ze;else for(;at!==null;){Fe=at;var Ne=Fe.sibling,et=Fe.return;if(lp(Fe),Fe===Se){at=null;break}if(Ne!==null){Ne.return=et,at=Ne;break}at=et}}}var ct=M.alternate;if(ct!==null){var dt=ct.child;if(dt!==null){ct.child=null;do{var yn=dt.sibling;dt.sibling=null,dt=yn}while(dt!==null)}}at=M}}if((M.subtreeFlags&2064)!==0&&P!==null)P.return=M,at=P;else e:for(;at!==null;){if(M=at,(M.flags&2048)!==0)switch(M.tag){case 0:case 11:case 15:xo(9,M,M.return)}var me=M.sibling;if(me!==null){me.return=M.return,at=me;break e}at=M.return}}var se=n.current;for(at=se;at!==null;){P=at;var xe=P.child;if((P.subtreeFlags&2064)!==0&&xe!==null)xe.return=P,at=xe;else e:for(P=se;at!==null;){if(W=at,(W.flags&2048)!==0)try{switch(W.tag){case 0:case 11:case 15:Ll(9,W)}}catch(mt){mn(W,W.return,mt)}if(W===P){at=null;break e}var He=W.sibling;if(He!==null){He.return=W.return,at=He;break e}at=W.return}}if(Ht=p,zr(),Ct&&typeof Ct.onPostCommitFiberRoot=="function")try{Ct.onPostCommitFiberRoot(Nt,n)}catch{}u=!0}return u}finally{Ut=o,Pi.transition=i}}return!1}function wp(n,i,o){i=ra(o,i),i=H0(n,i,1),n=kr(n,i,1),i=qn(),n!==null&&(qt(n,1,i),ci(n,i))}function mn(n,i,o){if(n.tag===3)wp(n,n,o);else for(;i!==null;){if(i.tag===3){wp(i,n,o);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Vr===null||!Vr.has(u))){n=ra(o,n),n=G0(i,n,1),i=kr(i,n,1),n=qn(),i!==null&&(qt(i,1,n),ci(i,n));break}}i=i.return}}function G2(n,i,o){var u=n.pingCache;u!==null&&u.delete(i),i=qn(),n.pingedLanes|=n.suspendedLanes&o,Pn===n&&(Fn&o)===o&&(An===4||An===3&&(Fn&130023424)===Fn&&500>ke()-sh?ys(n,0):rh|=o),ci(n,i)}function Tp(n,i){i===0&&((n.mode&1)===0?i=1:(i=gt,gt<<=1,(gt&130023424)===0&&(gt=4194304)));var o=qn();n=dr(n,i),n!==null&&(qt(n,i,o),ci(n,o))}function W2(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),Tp(n,o)}function Z2(n,i){var o=0;switch(n.tag){case 13:var u=n.stateNode,p=n.memoizedState;p!==null&&(o=p.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),Tp(n,o)}var Ap;Ap=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||si.current)oi=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return oi=!1,D2(n,i,o);oi=(n.flags&131072)!==0}else oi=!1,ln&&(i.flags&1048576)!==0&&s0(i,pl,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;Rl(n,i),n=i.pendingProps;var p=$s(i,On.current);na(i,o),p=Fu(null,i,u,n,p,o);var M=zu();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,ai(u)?(M=!0,hl(i)):M=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Ru(i),p.updater=Cl,i.stateNode=p,p._reactInternals=i,Gu(i,u,n,o),i=Xu(null,i,u,!0,M,o)):(i.tag=0,ln&&M&&_u(i),Yn(null,i,p,o),i=i.child),i;case 16:u=i.elementType;e:{switch(Rl(n,i),n=i.pendingProps,p=u._init,u=p(u._payload),i.type=u,p=i.tag=X2(u),n=ki(u,n),p){case 0:i=ju(null,i,u,n,o);break e;case 1:i=J0(null,i,u,n,o);break e;case 11:i=X0(null,i,u,n,o);break e;case 14:i=Y0(null,i,u,ki(u.type,n),o);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ki(u,p),ju(n,i,u,p,o);case 1:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ki(u,p),J0(n,i,u,p,o);case 3:e:{if(Q0(i),n===null)throw Error(t(387));u=i.pendingProps,M=i.memoizedState,p=M.element,p0(n,i),yl(i,u,null,o);var P=i.memoizedState;if(u=P.element,M.isDehydrated)if(M={element:u,isDehydrated:!1,cache:P.cache,pendingSuspenseBoundaries:P.pendingSuspenseBoundaries,transitions:P.transitions},i.updateQueue.baseState=M,i.memoizedState=M,i.flags&256){p=ra(Error(t(423)),i),i=ep(n,i,u,o,p);break e}else if(u!==p){p=ra(Error(t(424)),i),i=ep(n,i,u,o,p);break e}else for(gi=Nr(i.stateNode.containerInfo.firstChild),mi=i,ln=!0,Oi=null,o=d0(i,null,u,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(Qs(),u===p){i=pr(n,i,o);break e}Yn(n,i,u,o)}i=i.child}return i;case 5:return v0(i),n===null&&Su(i),u=i.type,p=i.pendingProps,M=n!==null?n.memoizedProps:null,P=p.children,fu(u,p)?P=null:M!==null&&fu(u,M)&&(i.flags|=32),K0(n,i),Yn(n,i,P,o),i.child;case 6:return n===null&&Su(i),null;case 13:return tp(n,i,o);case 4:return Pu(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=ea(i,null,u,o):Yn(n,i,u,o),i.child;case 11:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ki(u,p),X0(n,i,u,p,o);case 7:return Yn(n,i,i.pendingProps,o),i.child;case 8:return Yn(n,i,i.pendingProps.children,o),i.child;case 12:return Yn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(u=i.type._context,p=i.pendingProps,M=i.memoizedProps,P=p.value,tn(vl,u._currentValue),u._currentValue=P,M!==null)if(zi(M.value,P)){if(M.children===p.children&&!si.current){i=pr(n,i,o);break e}}else for(M=i.child,M!==null&&(M.return=i);M!==null;){var W=M.dependencies;if(W!==null){P=M.child;for(var J=W.firstContext;J!==null;){if(J.context===u){if(M.tag===1){J=fr(-1,o&-o),J.tag=2;var Se=M.updateQueue;if(Se!==null){Se=Se.shared;var Fe=Se.pending;Fe===null?J.next=J:(J.next=Fe.next,Fe.next=J),Se.pending=J}}M.lanes|=o,J=M.alternate,J!==null&&(J.lanes|=o),Cu(M.return,o,i),W.lanes|=o;break}J=J.next}}else if(M.tag===10)P=M.type===i.type?null:M.child;else if(M.tag===18){if(P=M.return,P===null)throw Error(t(341));P.lanes|=o,W=P.alternate,W!==null&&(W.lanes|=o),Cu(P,o,i),P=M.sibling}else P=M.child;if(P!==null)P.return=M;else for(P=M;P!==null;){if(P===i){P=null;break}if(M=P.sibling,M!==null){M.return=P.return,P=M;break}P=P.return}M=P}Yn(n,i,p.children,o),i=i.child}return i;case 9:return p=i.type,u=i.pendingProps.children,na(i,o),p=bi(p),u=u(p),i.flags|=1,Yn(n,i,u,o),i.child;case 14:return u=i.type,p=ki(u,i.pendingProps),p=ki(u.type,p),Y0(n,i,u,p,o);case 15:return q0(n,i,i.type,i.pendingProps,o);case 17:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:ki(u,p),Rl(n,i),i.tag=1,ai(u)?(n=!0,hl(i)):n=!1,na(i,o),B0(i,u,p),Gu(i,u,p,o),Xu(null,i,u,!0,n,o);case 19:return ip(n,i,o);case 22:return $0(n,i,o)}throw Error(t(156,i.tag))};function Cp(n,i){return _e(n,i)}function j2(n,i,o,u){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Li(n,i,o,u){return new j2(n,i,o,u)}function fh(n){return n=n.prototype,!(!n||!n.isReactComponent)}function X2(n){if(typeof n=="function")return fh(n)?1:0;if(n!=null){if(n=n.$$typeof,n===O)return 11;if(n===te)return 14}return 2}function Zr(n,i){var o=n.alternate;return o===null?(o=Li(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function Bl(n,i,o,u,p,M){var P=2;if(u=n,typeof n=="function")fh(n)&&(P=1);else if(typeof n=="string")P=5;else e:switch(n){case z:return Ss(o.children,p,M,i);case U:P=8,p|=8;break;case b:return n=Li(12,o,i,p|2),n.elementType=b,n.lanes=M,n;case V:return n=Li(13,o,i,p),n.elementType=V,n.lanes=M,n;case Z:return n=Li(19,o,i,p),n.elementType=Z,n.lanes=M,n;case oe:return Vl(o,p,M,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case R:P=10;break e;case F:P=9;break e;case O:P=11;break e;case te:P=14;break e;case Q:P=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Li(P,o,i,p),i.elementType=n,i.type=u,i.lanes=M,i}function Ss(n,i,o,u){return n=Li(7,n,u,i),n.lanes=o,n}function Vl(n,i,o,u){return n=Li(22,n,u,i),n.elementType=oe,n.lanes=o,n.stateNode={isHidden:!1},n}function ph(n,i,o){return n=Li(6,n,null,i),n.lanes=o,n}function mh(n,i,o){return i=Li(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Y2(n,i,o,u,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Tt(0),this.expirationTimes=Tt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Tt(0),this.identifierPrefix=u,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function gh(n,i,o,u,p,M,P,W,J){return n=new Y2(n,i,o,W,J),i===1?(i=1,M===!0&&(i|=8)):i=0,M=Li(3,null,null,i),n.current=M,M.stateNode=n,M.memoizedState={element:u,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ru(M),n}function q2(n,i,o){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:u==null?null:""+u,children:n,containerInfo:i,implementation:o}}function bp(n){if(!n)return Fr;n=n._reactInternals;e:{if(Jt(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(ai(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(ai(o))return n0(n,o,i)}return i}function Rp(n,i,o,u,p,M,P,W,J){return n=gh(o,u,!0,n,p,M,P,W,J),n.context=bp(null),o=n.current,u=qn(),p=Gr(o),M=fr(u,p),M.callback=i??null,kr(o,M,p),n.current.lanes=p,qt(n,p,u),ci(n,u),n}function Hl(n,i,o,u){var p=i.current,M=qn(),P=Gr(p);return o=bp(o),i.context===null?i.context=o:i.pendingContext=o,i=fr(M,P),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=kr(p,i,P),n!==null&&(Hi(n,p,P,M),_l(n,p,P)),P}function Gl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Pp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function vh(n,i){Pp(n,i),(n=n.alternate)&&Pp(n,i)}function $2(){return null}var Lp=typeof reportError=="function"?reportError:function(n){console.error(n)};function xh(n){this._internalRoot=n}Wl.prototype.render=xh.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Hl(n,i,null,null)},Wl.prototype.unmount=xh.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;_s(function(){Hl(null,n,null,null)}),i[lr]=null}};function Wl(n){this._internalRoot=n}Wl.prototype.unstable_scheduleHydration=function(n){if(n){var i=zs();n={blockedOn:null,target:n,priority:i};for(var o=0;o<Ji.length&&i!==0&&i<Ji[o].priority;o++);Ji.splice(o,0,n),o===0&&$o(n)}};function _h(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Zl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Dp(){}function K2(n,i,o,u,p){if(p){if(typeof u=="function"){var M=u;u=function(){var Se=Gl(P);M.call(Se)}}var P=Rp(i,u,n,0,null,!1,!1,"",Dp);return n._reactRootContainer=P,n[lr]=P.current,ro(n.nodeType===8?n.parentNode:n),_s(),P}for(;p=n.lastChild;)n.removeChild(p);if(typeof u=="function"){var W=u;u=function(){var Se=Gl(J);W.call(Se)}}var J=gh(n,0,!1,null,null,!1,!1,"",Dp);return n._reactRootContainer=J,n[lr]=J.current,ro(n.nodeType===8?n.parentNode:n),_s(function(){Hl(i,J,o,u)}),J}function jl(n,i,o,u,p){var M=o._reactRootContainer;if(M){var P=M;if(typeof p=="function"){var W=p;p=function(){var J=Gl(P);W.call(J)}}Hl(i,P,n,p)}else P=K2(o,i,n,p,u);return Gl(P)}Za=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=vt(i.pendingLanes);o!==0&&(qi(i,o|1),ci(i,ke()),(Ht&6)===0&&(oa=ke()+500,zr()))}break;case 13:_s(function(){var u=dr(n,1);if(u!==null){var p=qn();Hi(u,n,1,p)}}),vh(n,1)}},$i=function(n){if(n.tag===13){var i=dr(n,134217728);if(i!==null){var o=qn();Hi(i,n,134217728,o)}vh(n,134217728)}},Fs=function(n){if(n.tag===13){var i=Gr(n),o=dr(n,i);if(o!==null){var u=qn();Hi(o,n,i,u)}vh(n,i)}},zs=function(){return Ut},ja=function(n,i){var o=Ut;try{return Ut=n,i()}finally{Ut=o}},Be=function(n,i,o){switch(i){case"input":if(Ie(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var u=o[i];if(u!==n&&u.form===n.form){var p=cl(u);if(!p)throw Error(t(90));Pe(u),Ie(u,p)}}}break;case"textarea":fe(n,o);break;case"select":i=o.value,i!=null&&N(n,!!o.multiple,i,!1)}},zt=uh,Zt=_s;var J2={usingClientEntryPoint:!1,Events:[oo,Ys,cl,qe,nt,uh]},So={findFiberByHostInstance:hs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Q2={bundleType:So.bundleType,version:So.version,rendererPackageName:So.rendererPackageName,rendererConfig:So.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=D(n),n===null?null:n.stateNode},findFiberByHostInstance:So.findFiberByHostInstance||$2,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Xl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Xl.isDisabled&&Xl.supportsFiber)try{Nt=Xl.inject(Q2),Ct=Xl}catch{}}return ui.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J2,ui.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_h(i))throw Error(t(200));return q2(n,i,null,o)},ui.createRoot=function(n,i){if(!_h(n))throw Error(t(299));var o=!1,u="",p=Lp;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=gh(n,1,!1,null,null,o,!1,u,p),n[lr]=i.current,ro(n.nodeType===8?n.parentNode:n),new xh(i)},ui.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=D(i),n=n===null?null:n.stateNode,n},ui.flushSync=function(n){return _s(n)},ui.hydrate=function(n,i,o){if(!Zl(i))throw Error(t(200));return jl(null,n,i,!0,o)},ui.hydrateRoot=function(n,i,o){if(!_h(n))throw Error(t(405));var u=o!=null&&o.hydratedSources||null,p=!1,M="",P=Lp;if(o!=null&&(o.unstable_strictMode===!0&&(p=!0),o.identifierPrefix!==void 0&&(M=o.identifierPrefix),o.onRecoverableError!==void 0&&(P=o.onRecoverableError)),i=Rp(i,null,n,1,o??null,p,!1,M,P),n[lr]=i.current,ro(n),u)for(n=0;n<u.length;n++)o=u[n],p=o._getVersion,p=p(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,p]:i.mutableSourceEagerHydrationData.push(o,p);return new Wl(i)},ui.render=function(n,i,o){if(!Zl(i))throw Error(t(200));return jl(null,n,i,!1,o)},ui.unmountComponentAtNode=function(n){if(!Zl(n))throw Error(t(40));return n._reactRootContainer?(_s(function(){jl(null,null,n,!1,function(){n._reactRootContainer=null,n[lr]=null})}),!0):!1},ui.unstable_batchedUpdates=uh,ui.unstable_renderSubtreeIntoContainer=function(n,i,o,u){if(!Zl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return jl(n,i,o,!1,u)},ui.version="18.3.1-next-f1338f8080-20240426",ui}var Vp;function uv(){if(Vp)return Sh.exports;Vp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Sh.exports=cv(),Sh.exports}var Hp;function hv(){if(Hp)return Yl;Hp=1;var s=uv();return Yl.createRoot=s.createRoot,Yl.hydrateRoot=s.hydrateRoot,Yl}var dv=hv();const fv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z",opacity:"0.2"}),S.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L60.63,81.29l17,17A8,8,0,0,1,72,112H24a8,8,0,0,1-8-8V56A8,8,0,0,1,29.66,50.3L49.31,70,60.25,60A96,96,0,0,1,224,128Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M222,128a94,94,0,0,1-92.74,94H128a93.43,93.43,0,0,1-64.5-25.65,6,6,0,1,1,8.24-8.72A82,82,0,1,0,70,70l-.19.19L39.44,98H72a6,6,0,0,1,0,12H24a6,6,0,0,1-6-6V56a6,6,0,0,1,12,0V90.34L61.63,61.4A94,94,0,0,1,222,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M220,128a92,92,0,0,1-90.77,92H128a91.47,91.47,0,0,1-63.13-25.1,4,4,0,1,1,5.5-5.82A84,84,0,1,0,68.6,68.57l-.13.12L34.3,100H72a4,4,0,0,1,0,8H24a4,4,0,0,1-4-4V56a4,4,0,0,1,8,0V94.89l35-32A92,92,0,0,1,220,128Z"}))]]),pv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,128l-72,72V56Z",opacity:"0.2"}),S.createElement("path",{d:"M221.66,122.34l-72-72A8,8,0,0,0,136,56v64H40a8,8,0,0,0,0,16h96v64a8,8,0,0,0,13.66,5.66l72-72A8,8,0,0,0,221.66,122.34ZM152,180.69V75.31L204.69,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M218.83,130.83l-72,72a4,4,0,0,1-5.66-5.66L206.34,132H40a4,4,0,0,1,0-8H206.34L141.17,58.83a4,4,0,0,1,5.66-5.66l72,72A4,4,0,0,1,218.83,130.83Z"}))]]),mv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,112H56l72-72Z",opacity:"0.2"}),S.createElement("path",{d:"M205.66,106.34l-72-72a8,8,0,0,0-11.32,0l-72,72A8,8,0,0,0,56,120h64v96a8,8,0,0,0,16,0V120h64a8,8,0,0,0,5.66-13.66ZM75.31,104,128,51.31,180.69,104Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M207.39,115.06A8,8,0,0,1,200,120H136v96a8,8,0,0,1-16,0V120H56a8,8,0,0,1-5.66-13.66l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,207.39,115.06Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M204.24,116.24a6,6,0,0,1-8.48,0L134,54.49V216a6,6,0,0,1-12,0V54.49L60.24,116.24a6,6,0,0,1-8.48-8.48l72-72a6,6,0,0,1,8.48,0l72,72A6,6,0,0,1,204.24,116.24Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M202.83,114.83a4,4,0,0,1-5.66,0L132,49.66V216a4,4,0,0,1-8,0V49.66L58.83,114.83a4,4,0,0,1-5.66-5.66l72-72a4,4,0,0,1,5.66,0l72,72A4,4,0,0,1,202.83,114.83Z"}))]]),gv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M87.51,64.49a12,12,0,0,1,0-17l32-32a12,12,0,0,1,17,0l32,32a12,12,0,0,1-17,17L140,53V96a12,12,0,0,1-24,0V53L104.49,64.49A12,12,0,0,1,87.51,64.49Zm64,127L140,203V160a12,12,0,0,0-24,0v43l-11.51-11.52a12,12,0,0,0-17,17l32,32a12,12,0,0,0,17,0l32-32a12,12,0,0,0-17-17Zm89-72-32-32a12,12,0,0,0-17,17L203,116H160a12,12,0,0,0,0,24h43l-11.52,11.51a12,12,0,0,0,17,17l32-32A12,12,0,0,0,240.49,119.51ZM53,140H96a12,12,0,0,0,0-24H53l11.52-11.51a12,12,0,1,0-17-17l-32,32a12,12,0,0,0,0,17l32,32a12,12,0,1,0,17-17Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232,128,128,232,24,128,128,24Z",opacity:"0.2"}),S.createElement("path",{d:"M90.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L136,43.31V96a8,8,0,0,1-16,0V43.31L101.66,61.66A8,8,0,0,1,90.34,61.66Zm64,132.68L136,212.69V160a8,8,0,0,0-16,0v52.69l-18.34-18.35a8,8,0,0,0-11.32,11.32l32,32a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm83.32-72-32-32a8,8,0,0,0-11.32,11.32L212.69,120H160a8,8,0,0,0,0,16h52.69l-18.35,18.34a8,8,0,0,0,11.32,11.32l32-32A8,8,0,0,0,237.66,122.34ZM43.31,136H96a8,8,0,0,0,0-16H43.31l18.35-18.34A8,8,0,0,0,50.34,90.34l-32,32a8,8,0,0,0,0,11.32l32,32a8,8,0,0,0,11.32-11.32Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M96,136H64v24a8,8,0,0,1-13.66,5.66l-32-32a8,8,0,0,1,0-11.32l32-32A8,8,0,0,1,64,96v24H96a8,8,0,0,1,0,16Zm0-72h24V96a8,8,0,0,0,16,0V64h24a8,8,0,0,0,5.66-13.66l-32-32a8,8,0,0,0-11.32,0l-32,32A8,8,0,0,0,96,64Zm141.66,58.34-32-32A8,8,0,0,0,192,96v24H160a8,8,0,0,0,0,16h32v24a8,8,0,0,0,13.66,5.66l32-32A8,8,0,0,0,237.66,122.34ZM160,192H136V160a8,8,0,0,0-16,0v32H96a8,8,0,0,0-5.66,13.66l32,32a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,160,192Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M91.76,60.24a6,6,0,0,1,0-8.48l32-32a6,6,0,0,1,8.48,0l32,32a6,6,0,1,1-8.48,8.48L134,38.49V96a6,6,0,0,1-12,0V38.49L100.24,60.24A6,6,0,0,1,91.76,60.24Zm64,135.52L134,217.51V160a6,6,0,0,0-12,0v57.51l-21.76-21.75a6,6,0,0,0-8.48,8.48l32,32a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Zm80.48-72-32-32a6,6,0,0,0-8.48,8.48L217.51,122H160a6,6,0,0,0,0,12h57.51l-21.75,21.76a6,6,0,1,0,8.48,8.48l32-32A6,6,0,0,0,236.24,123.76ZM38.49,134H96a6,6,0,0,0,0-12H38.49l21.75-21.76a6,6,0,0,0-8.48-8.48l-32,32a6,6,0,0,0,0,8.48l32,32a6,6,0,0,0,8.48-8.48Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M90.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L136,43.31V96a8,8,0,0,1-16,0V43.31L101.66,61.66A8,8,0,0,1,90.34,61.66Zm64,132.68L136,212.69V160a8,8,0,0,0-16,0v52.69l-18.34-18.35a8,8,0,0,0-11.32,11.32l32,32a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm83.32-72-32-32a8,8,0,0,0-11.32,11.32L212.69,120H160a8,8,0,0,0,0,16h52.69l-18.35,18.34a8,8,0,0,0,11.32,11.32l32-32A8,8,0,0,0,237.66,122.34ZM43.31,136H96a8,8,0,0,0,0-16H43.31l18.35-18.34A8,8,0,0,0,50.34,90.34l-32,32a8,8,0,0,0,0,11.32l32,32a8,8,0,0,0,11.32-11.32Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M93.17,58.83a4,4,0,0,1,0-5.66l32-32a4,4,0,0,1,5.66,0l32,32a4,4,0,0,1-5.66,5.66L132,33.66V96a4,4,0,0,1-8,0V33.66L98.83,58.83A4,4,0,0,1,93.17,58.83Zm64,138.34L132,222.34V160a4,4,0,0,0-8,0v62.34L98.83,197.17a4,4,0,0,0-5.66,5.66l32,32a4,4,0,0,0,5.66,0l32-32a4,4,0,0,0-5.66-5.66Zm77.66-72-32-32a4,4,0,0,0-5.66,5.66L222.34,124H160a4,4,0,0,0,0,8h62.34l-25.17,25.17a4,4,0,0,0,5.66,5.66l32-32A4,4,0,0,0,234.83,125.17ZM33.66,132H96a4,4,0,0,0,0-8H33.66L58.83,98.83a4,4,0,0,0-5.66-5.66l-32,32a4,4,0,0,0,0,5.66l32,32a4,4,0,1,0,5.66-5.66Z"}))]]),vv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M235.79,48c-4.27-5.48-12.4-12-26.88-12-17.86,0-40.5,11.7-60.57,31.3-3,2.89-5.74,5.85-8.34,8.84V56a12,12,0,0,0-24,0V76.14c-2.6-3-5.38-6-8.34-8.84C87.59,47.7,65,36,47.09,36c-14.48,0-22.61,6.54-26.88,12C7,65,12,93.91,19.28,122.66c5.75,22.64,17.8,33,28.88,37.69A48.12,48.12,0,0,0,92,228a47.87,47.87,0,0,0,36-16.28A48,48,0,0,0,212,180a48.51,48.51,0,0,0-4.14-19.65c11.08-4.67,23.13-15,28.88-37.69C244,93.91,249,65,235.79,48ZM92,204a24,24,0,0,1-24-24,24.36,24.36,0,0,1,21.31-24.07,12,12,0,0,0-2.64-23.86A47.63,47.63,0,0,0,65.17,140c-8.19-.29-18-4.92-22.63-23.24-7.41-29.18-8.55-47.35-3.39-54C39.74,62,41.3,60,47.09,60,58.3,60,75.91,69.83,90.9,84.47c15.25,14.9,25.1,31.86,25.1,43.2V180A24,24,0,0,1,92,204Zm121.45-87.25C208.81,135.07,199,139.7,190.82,140a47.54,47.54,0,0,0-21.51-7.92,12,12,0,1,0-2.64,23.86A24.36,24.36,0,0,1,188,180a24,24,0,1,1-48,0V127.67c0-11.34,9.85-28.3,25.1-43.2C180.09,69.83,197.7,60,208.91,60c5.79,0,7.35,2,7.94,2.76C222,69.4,220.87,87.57,213.46,116.75Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M225.12,119.71c-7.86,30.94-29.31,32.71-37.36,32.23h-1A36,36,0,1,1,128,180a36,36,0,1,1-58.72-28.06h-1c-8,.48-29.5-1.29-37.36-32.23C22.79,87.84,15.78,48,47.07,48S128,95.8,128,127.67C128,95.8,177.64,48,208.93,48S233.21,87.84,225.12,119.71Z",opacity:"0.2"}),S.createElement("path",{d:"M232.7,50.48C229,45.7,221.84,40,209,40c-16.85,0-38.46,11.28-57.81,30.16A140.07,140.07,0,0,0,136,87.53V56a8,8,0,0,0-16,0V87.53a140.07,140.07,0,0,0-15.15-17.37C85.49,51.28,63.88,40,47,40,34.16,40,27,45.7,23.3,50.48c-6.82,8.77-12.18,24.08-.21,71.2,6.05,23.83,19.51,33,30.63,36.42A44,44,0,0,0,128,205.27a44,44,0,0,0,74.28-47.17c11.12-3.4,24.57-12.59,30.63-36.42C239.63,95.24,244.85,66.1,232.7,50.48ZM92,208A28.12,28.12,0,0,1,88.86,152a8,8,0,1,0-1.76-15.9A43.64,43.64,0,0,0,66.36,144c-8.43.09-22-3.57-27.76-26.26C35.72,106.39,27,71.86,35.94,60.3,37.37,58.46,40.09,56,47,56c27.27,0,73,44.88,73,71.67V180A28,28,0,0,1,92,208ZM217.4,117.74c-5.77,22.69-19.33,26.34-27.77,26.26a43.6,43.6,0,0,0-20.74-7.95,8,8,0,1,0-1.76,15.9A28.11,28.11,0,1,1,136,180V127.67C136,100.88,181.69,56,209,56c6.95,0,9.66,2.46,11.1,4.3C229.05,71.86,220.28,106.39,217.4,117.74Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,100.17a108.42,108.42,0,0,0-8-12.64V56a8,8,0,0,1,16,0V87.53A108.42,108.42,0,0,0,128,100.17ZM232.7,50.48C229,45.7,221.84,40,209,40c-16.85,0-38.46,11.28-57.81,30.16A140.07,140.07,0,0,0,136,87.53V180a8,8,0,0,1-16,0V87.53a140.07,140.07,0,0,0-15.15-17.37C85.49,51.28,63.88,40,47,40,34.16,40,27,45.7,23.3,50.48c-6.82,8.77-12.18,24.08-.21,71.2,6.05,23.83,19.51,33,30.63,36.42A44,44,0,0,0,128,205.27a44,44,0,0,0,74.28-47.17c11.12-3.4,24.57-12.59,30.63-36.42C239.63,95.24,244.85,66.1,232.7,50.48Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M231.1,51.71C226.09,45.27,218.64,42,209,42c-16.33,0-37.41,11.06-56.4,29.59A132,132,0,0,0,134,93.94V56a6,6,0,0,0-12,0V93.94a132,132,0,0,0-18.54-22.35C84.49,53.06,63.4,42,47.07,42c-9.69,0-17.14,3.27-22.15,9.71-5.53,7.11-7.71,17.69-6.66,32.34.91,12.73,4.12,26.53,6.81,37.13,6.28,24.74,20.77,33,31.78,35.68A42,42,0,1,0,128,201.62a42,42,0,1,0,71.16-44.76c11-2.63,25.5-10.94,31.78-35.68C237.55,95.21,242.72,66.65,231.1,51.71ZM92,210a30.12,30.12,0,0,1-3.34-60A6,6,0,0,0,87.35,138a41.71,41.71,0,0,0-20.28,8c-9,.31-24.12-3.16-30.37-27.76-3.25-12.81-11.89-46.83-2.31-59.15C37.05,55.66,41.2,54,47.07,54c12.88,0,31.72,10.28,48,26.18C111.69,96.39,122,114.59,122,127.67V180A30,30,0,0,1,92,210Zm127.31-91.77C213.07,142.83,198,146.29,189,146a41.62,41.62,0,0,0-20.28-8A6,6,0,1,0,167.36,150,30.11,30.11,0,1,1,134,180V127.67c0-13.08,10.32-31.28,26.93-47.49C177.23,64.28,196.07,54,209,54c5.87,0,10,1.66,12.68,5.08C231.21,71.4,222.57,105.42,219.32,118.23Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232.7,50.48C229,45.7,221.84,40,209,40c-16.85,0-38.46,11.28-57.81,30.16A140.07,140.07,0,0,0,136,87.53V56a8,8,0,0,0-16,0V87.53a140.07,140.07,0,0,0-15.15-17.37C85.49,51.28,63.88,40,47,40,34.16,40,27,45.7,23.3,50.48c-6.82,8.77-12.18,24.08-.21,71.2,6.05,23.83,19.51,33,30.63,36.42A44,44,0,0,0,128,205.27a44,44,0,0,0,74.28-47.17c11.12-3.4,24.57-12.59,30.63-36.42C239.63,95.24,244.85,66.1,232.7,50.48ZM92,208A28.12,28.12,0,0,1,88.86,152a8,8,0,1,0-1.76-15.9A43.64,43.64,0,0,0,66.36,144c-8.43.09-22-3.57-27.76-26.26C35.72,106.39,27,71.86,35.94,60.3,37.37,58.46,40.09,56,47,56c27.27,0,73,44.88,73,71.67V180A28,28,0,0,1,92,208ZM217.4,117.74c-5.77,22.69-19.33,26.34-27.77,26.26a43.6,43.6,0,0,0-20.74-7.95,8,8,0,1,0-1.76,15.9A28.11,28.11,0,1,1,136,180V127.67C136,100.88,181.69,56,209,56c6.95,0,9.66,2.46,11.1,4.3C229.05,71.86,220.28,106.39,217.4,117.74Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M229.5,52.94C224.89,47,218,44,208.93,44c-25.86,0-61.28,28.73-76.93,57.28V56a4,4,0,0,0-8,0v45.28C108.35,72.73,72.93,44,47.07,44c-9,0-16,3-20.57,8.94-11.1,14.26-6,42.25.5,67.75,3.67,14.42,10.55,24.64,20.48,30.38a36.79,36.79,0,0,0,12.75,4.45A40,40,0,1,0,128,197.43a40,40,0,1,0,67.77-41.9,36.82,36.82,0,0,0,12.75-4.46c9.93-5.74,16.81-16,20.48-30.38C235.47,95.19,240.6,67.2,229.5,52.94ZM92,212a32.12,32.12,0,0,1-3.56-64,4,4,0,0,0-.88-8A39.64,39.64,0,0,0,67.78,148c-22.8,1.24-30.68-20-33-29.24-5.65-22.24-11-49.26-1.95-60.87C35.87,53.91,40.54,52,47.07,52,76.55,52,124,98.68,124,127.67V180A32,32,0,0,1,92,212Zm129.24-93.28c-2.34,9.22-10.22,30.47-33,29.24A39.68,39.68,0,0,0,168.44,140a4,4,0,0,0-.88,8A32.1,32.1,0,1,1,132,180V127.67c0-29,47.45-75.67,76.93-75.67,6.53,0,11.2,1.91,14.26,5.85C232.22,69.46,226.89,96.48,221.24,118.72Z"}))]]),xv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M160,48V208L80,128Z",opacity:"0.2"}),S.createElement("path",{d:"M163.06,40.61a8,8,0,0,0-8.72,1.73l-80,80a8,8,0,0,0,0,11.32l80,80A8,8,0,0,0,168,208V48A8,8,0,0,0,163.06,40.61ZM152,188.69,91.31,128,152,67.31Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M162.83,205.17a4,4,0,0,1-5.66,5.66l-80-80a4,4,0,0,1,0-5.66l80-80a4,4,0,1,1,5.66,5.66L85.66,128Z"}))]]),_v=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M176,128,96,208V48Z",opacity:"0.2"}),S.createElement("path",{d:"M181.66,122.34l-80-80A8,8,0,0,0,88,48V208a8,8,0,0,0,13.66,5.66l80-80A8,8,0,0,0,181.66,122.34ZM104,188.69V67.31L164.69,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178.83,130.83l-80,80a4,4,0,0,1-5.66-5.66L170.34,128,93.17,50.83a4,4,0,0,1,5.66-5.66l80,80A4,4,0,0,1,178.83,130.83Z"}))]]),yv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,76a31.85,31.85,0,0,0-11.21,2,32,32,0,0,0-48.79-11A32,32,0,0,0,76,92v16H68a32,32,0,0,0-32,32v12a92,92,0,0,0,184,0V108A32,32,0,0,0,188,76Zm8,76a68,68,0,0,1-136,0V140a8,8,0,0,1,8-8h8v20a12,12,0,0,0,24,0V92a8,8,0,0,1,16,0v28a12,12,0,0,0,24,0V92a8,8,0,0,1,16,0v28a12,12,0,0,0,24,0V108a8,8,0,0,1,16,0Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,108v44a80,80,0,0,1-160,0V140a20,20,0,0,1,20-20H88V92a20,20,0,0,1,40,0,20,20,0,0,1,40,0v16a20,20,0,0,1,40,0Z",opacity:"0.2"}),S.createElement("path",{d:"M188,80a27.79,27.79,0,0,0-13.36,3.4,28,28,0,0,0-46.64-11A28,28,0,0,0,80,92v20H68a28,28,0,0,0-28,28v12a88,88,0,0,0,176,0V108A28,28,0,0,0,188,80Zm12,72a72,72,0,0,1-144,0V140a12,12,0,0,1,12-12H80v24a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V108a12,12,0,0,1,24,0Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,104v48a88,88,0,0,1-176,0V136a16,16,0,0,1,32,0v8a8,8,0,0,0,16,0V88a16,16,0,0,1,32,0v16a8,8,0,0,0,16,0V88a16,16,0,0,1,32,0v16a8,8,0,0,0,16,0,16,16,0,0,1,32,0Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,82a25.85,25.85,0,0,0-14.59,4.49A26,26,0,0,0,128,75.41,26,26,0,0,0,82,92v22H68a26,26,0,0,0-26,26v12a86,86,0,0,0,172,0V108A26,26,0,0,0,188,82Zm14,70a74,74,0,0,1-148,0V140a14,14,0,0,1,14-14H82v26a6,6,0,0,0,12,0V92a14,14,0,0,1,28,0v28a6,6,0,0,0,12,0V92a14,14,0,0,1,28,0v28a6,6,0,0,0,12,0V108a14,14,0,0,1,28,0Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,80a27.79,27.79,0,0,0-13.36,3.4,28,28,0,0,0-46.64-11A28,28,0,0,0,80,92v20H68a28,28,0,0,0-28,28v12a88,88,0,0,0,176,0V108A28,28,0,0,0,188,80Zm12,72a72,72,0,0,1-144,0V140a12,12,0,0,1,12-12H80v24a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V108a12,12,0,0,1,24,0Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,84a23.87,23.87,0,0,0-16.07,6.2A24,24,0,0,0,128,78.75,24,24,0,0,0,84,92v24H68a24,24,0,0,0-24,24v12a84,84,0,0,0,168,0V108A24,24,0,0,0,188,84Zm16,68a76,76,0,0,1-152,0V140a16,16,0,0,1,16-16H84v28a4,4,0,0,0,8,0V92a16,16,0,0,1,32,0v28a4,4,0,0,0,8,0V92a16,16,0,0,1,32,0v28a4,4,0,0,0,8,0V108a16,16,0,0,1,32,0Z"}))]]),Mv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,36c-20.09,0-37.92,7.93-50,21.56C115.92,43.93,98.09,36,78,36a66.08,66.08,0,0,0-66,66c0,72.34,105.81,130.14,110.31,132.57a12,12,0,0,0,11.38,0C138.19,232.14,244,174.34,244,102A66.08,66.08,0,0,0,178,36Zm-5.49,142.36A328.69,328.69,0,0,1,128,210.16a328.69,328.69,0,0,1-44.51-31.8C61.82,159.77,36,131.42,36,102A42,42,0,0,1,78,60c17.8,0,32.7,9.4,38.89,24.54a12,12,0,0,0,22.22,0C145.3,69.4,160.2,60,178,60a42,42,0,0,1,42,42C220,131.42,194.18,159.77,172.51,178.36Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232,102c0,66-104,122-104,122S24,168,24,102A54,54,0,0,1,78,48c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32A54,54,0,0,1,232,102Z",opacity:"0.2"}),S.createElement("path",{d:"M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,42c-21,0-39.26,9.47-50,25.34C117.26,51.47,99,42,78,42a60.07,60.07,0,0,0-60,60c0,29.2,18.2,59.59,54.1,90.31a334.68,334.68,0,0,0,53.06,37,6,6,0,0,0,5.68,0,334.68,334.68,0,0,0,53.06-37C219.8,161.59,238,131.2,238,102A60.07,60.07,0,0,0,178,42ZM128,217.11C111.59,207.64,30,157.72,30,102A48.05,48.05,0,0,1,78,54c20.28,0,37.31,10.83,44.45,28.27a6,6,0,0,0,11.1,0C140.69,64.83,157.72,54,178,54a48.05,48.05,0,0,1,48,48C226,157.72,144.41,207.64,128,217.11Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,44c-21.44,0-39.92,10.19-50,27.07C117.92,54.19,99.44,44,78,44a58.07,58.07,0,0,0-58,58c0,28.59,18,58.47,53.4,88.79a333.81,333.81,0,0,0,52.7,36.73,4,4,0,0,0,3.8,0,333.81,333.81,0,0,0,52.7-36.73C218,160.47,236,130.59,236,102A58.07,58.07,0,0,0,178,44ZM128,219.42c-14-8-100-59.35-100-117.42A50.06,50.06,0,0,1,78,52c21.11,0,38.85,11.31,46.3,29.51a4,4,0,0,0,7.4,0C139.15,63.31,156.89,52,178,52a50.06,50.06,0,0,1,50,50C228,160,142,211.46,128,219.42Z"}))]]),Sv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M156,112a12,12,0,0,1-12,12H80a12,12,0,0,1,0-24h64A12,12,0,0,1,156,112Zm76.49,120.49a12,12,0,0,1-17,0L168,185a92.12,92.12,0,1,1,17-17l47.54,47.53A12,12,0,0,1,232.49,232.49ZM112,180a68,68,0,1,0-68-68A68.08,68.08,0,0,0,112,180Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z",opacity:"0.2"}),S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Zm112,0a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM144,120H80a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M150,112a6,6,0,0,1-6,6H80a6,6,0,0,1,0-12h64A6,6,0,0,1,150,112Zm78.24,116.24a6,6,0,0,1-8.48,0l-51.38-51.38a86.15,86.15,0,1,1,8.48-8.48l51.38,51.38A6,6,0,0,1,228.24,228.24ZM112,186a74,74,0,1,0-74-74A74.09,74.09,0,0,0,112,186Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M148,112a4,4,0,0,1-4,4H80a4,4,0,0,1,0-8h64A4,4,0,0,1,148,112Zm78.83,114.83a4,4,0,0,1-5.66,0l-52.7-52.7a84.1,84.1,0,1,1,5.66-5.66l52.7,52.7A4,4,0,0,1,226.83,226.83ZM112,188a76,76,0,1,0-76-76A76.08,76.08,0,0,0,112,188Z"}))]]),Ev=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M156,112a12,12,0,0,1-12,12H124v20a12,12,0,0,1-24,0V124H80a12,12,0,0,1,0-24h20V80a12,12,0,0,1,24,0v20h20A12,12,0,0,1,156,112Zm76.49,120.49a12,12,0,0,1-17,0L168,185a92.12,92.12,0,1,1,17-17l47.54,47.53A12,12,0,0,1,232.49,232.49ZM112,180a68,68,0,1,0-68-68A68.08,68.08,0,0,0,112,180Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z",opacity:"0.2"}),S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Zm112,0a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM144,120H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24a8,8,0,0,1,0,16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M150,112a6,6,0,0,1-6,6H118v26a6,6,0,0,1-12,0V118H80a6,6,0,0,1,0-12h26V80a6,6,0,0,1,12,0v26h26A6,6,0,0,1,150,112Zm78.24,116.24a6,6,0,0,1-8.48,0l-51.38-51.38a86.15,86.15,0,1,1,8.48-8.48l51.38,51.38A6,6,0,0,1,228.24,228.24ZM112,186a74,74,0,1,0-74-74A74.09,74.09,0,0,0,112,186Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M148,112a4,4,0,0,1-4,4H116v28a4,4,0,0,1-8,0V116H80a4,4,0,0,1,0-8h28V80a4,4,0,0,1,8,0v28h28A4,4,0,0,1,148,112Zm78.83,114.83a4,4,0,0,1-5.66,0l-52.7-52.7a84.1,84.1,0,1,1,5.66-5.66l52.7,52.7A4,4,0,0,1,226.83,226.83ZM112,188a76,76,0,1,0-76-76A76.08,76.08,0,0,0,112,188Z"}))]]),wv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M236.37,139.4a12,12,0,0,0-12-3A84.07,84.07,0,0,1,119.6,31.59a12,12,0,0,0-15-15A108.86,108.86,0,0,0,49.69,55.07,108,108,0,0,0,136,228a107.09,107.09,0,0,0,64.93-21.69,108.86,108.86,0,0,0,38.44-54.94A12,12,0,0,0,236.37,139.4Zm-49.88,47.74A84,84,0,0,1,68.86,69.51,84.93,84.93,0,0,1,92.27,48.29Q92,52.13,92,56A108.12,108.12,0,0,0,200,164q3.87,0,7.71-.27A84.79,84.79,0,0,1,186.49,187.14Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M227.89,147.89A96,96,0,1,1,108.11,28.11,96.09,96.09,0,0,0,227.89,147.89Z",opacity:"0.2"}),S.createElement("path",{d:"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232.13,143.64a6,6,0,0,0-6-1.49A90.07,90.07,0,0,1,113.86,29.85a6,6,0,0,0-7.49-7.48A102.88,102.88,0,0,0,54.48,58.68,102,102,0,0,0,197.32,201.52a102.88,102.88,0,0,0,36.31-51.89A6,6,0,0,0,232.13,143.64Zm-42,48.29a90,90,0,0,1-126-126A90.9,90.9,0,0,1,99.65,37.66,102.06,102.06,0,0,0,218.34,156.35,90.9,90.9,0,0,1,190.1,191.93Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M230.72,145.06a4,4,0,0,0-4-1A92.08,92.08,0,0,1,111.94,29.27a4,4,0,0,0-5-5A100.78,100.78,0,0,0,56.08,59.88a100,100,0,0,0,140,140,100.78,100.78,0,0,0,35.59-50.87A4,4,0,0,0,230.72,145.06ZM191.3,193.53A92,92,0,0,1,62.47,64.7a93,93,0,0,1,39.88-30.35,100.09,100.09,0,0,0,119.3,119.3A93,93,0,0,1,191.3,193.53Z"}))]]),Tv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,48V208a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8h40A8,8,0,0,1,208,48ZM96,40H56a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H96a8,8,0,0,0,8-8V48A8,8,0,0,0,96,40Z",opacity:"0.2"}),S.createElement("path",{d:"M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,34H160a14,14,0,0,0-14,14V208a14,14,0,0,0,14,14h40a14,14,0,0,0,14-14V48A14,14,0,0,0,200,34Zm2,174a2,2,0,0,1-2,2H160a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2h40a2,2,0,0,1,2,2ZM96,34H56A14,14,0,0,0,42,48V208a14,14,0,0,0,14,14H96a14,14,0,0,0,14-14V48A14,14,0,0,0,96,34Zm2,174a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2H96a2,2,0,0,1,2,2Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,36H160a12,12,0,0,0-12,12V208a12,12,0,0,0,12,12h40a12,12,0,0,0,12-12V48A12,12,0,0,0,200,36Zm4,172a4,4,0,0,1-4,4H160a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4h40a4,4,0,0,1,4,4ZM96,36H56A12,12,0,0,0,44,48V208a12,12,0,0,0,12,12H96a12,12,0,0,0,12-12V48A12,12,0,0,0,96,36Zm4,172a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4H96a4,4,0,0,1,4,4Z"}))]]),Av=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M234.49,111.07,90.41,22.94A20,20,0,0,0,60,39.87V216.13a20,20,0,0,0,30.41,16.93l144.08-88.13a19.82,19.82,0,0,0,0-33.86ZM84,208.85V47.15L216.16,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M228.23,134.69,84.15,222.81A8,8,0,0,1,72,216.12V39.88a8,8,0,0,1,12.15-6.69l144.08,88.12A7.82,7.82,0,0,1,228.23,134.69Z",opacity:"0.2"}),S.createElement("path",{d:"M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M231.36,116.19,87.28,28.06a14,14,0,0,0-14.18-.27A13.69,13.69,0,0,0,66,39.87V216.13a13.69,13.69,0,0,0,7.1,12.08,14,14,0,0,0,14.18-.27l144.08-88.13a13.82,13.82,0,0,0,0-23.62Zm-6.26,13.38L81,217.7a2,2,0,0,1-2.06,0,1.78,1.78,0,0,1-1-1.61V39.87a1.78,1.78,0,0,1,1-1.61A2.06,2.06,0,0,1,80,38a2,2,0,0,1,1,.31L225.1,126.43a1.82,1.82,0,0,1,0,3.14Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M230.32,117.9,86.24,29.79a11.91,11.91,0,0,0-12.17-.23A11.71,11.71,0,0,0,68,39.89V216.11a11.71,11.71,0,0,0,6.07,10.33,11.91,11.91,0,0,0,12.17-.23L230.32,138.1a11.82,11.82,0,0,0,0-20.2Zm-4.18,13.37L82.06,219.39a4,4,0,0,1-4.07.07,3.77,3.77,0,0,1-2-3.35V39.89a3.77,3.77,0,0,1,2-3.35,4,4,0,0,1,4.07.07l144.08,88.12a3.8,3.8,0,0,1,0,6.54Z"}))]]),Cv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM76,108a16,16,0,1,1,16,16A16,16,0,0,1,76,108Zm112,0a12,12,0,0,1-12,12H152a12,12,0,0,1,0-24h24A12,12,0,0,1,188,108Zm-9.61,50c-11,19.06-29.39,30-50.39,30s-39.36-10.93-50.39-30a12,12,0,0,1,20.78-12c3.89,6.73,12.91,18,29.61,18s25.72-11.28,29.61-18a12,12,0,1,1,20.78,12Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z",opacity:"0.2"}),S.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm104,0a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h24A8,8,0,0,1,184,108Zm-9.08,48c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM92,96a12,12,0,1,1-12,12A12,12,0,0,1,92,96Zm82.92,60c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8ZM184,116H152a8,8,0,0,1,0-16h32a8,8,0,0,1,0,16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218ZM82,108a10,10,0,1,1,10,10A10,10,0,0,1,82,108Zm100,0a6,6,0,0,1-6,6H152a6,6,0,0,1,0-12h24A6,6,0,0,1,182,108Zm-8.81,47c-9.92,17.16-26.39,27-45.19,27s-35.27-9.84-45.19-27a6,6,0,0,1,10.38-6c7.84,13.54,20.2,21,34.81,21s27-7.46,34.81-21a6,6,0,1,1,10.38,6Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm104,0a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h24A8,8,0,0,1,184,108Zm-9.08,48c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.93-28a8,8,0,1,1,13.86-8c7.46,12.91,19.2,20,33.07,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28Zm0,192a92,92,0,1,1,92-92A92.1,92.1,0,0,1,128,220ZM84,108a8,8,0,1,1,8,8A8,8,0,0,1,84,108Zm96,0a4,4,0,0,1-4,4H152a4,4,0,0,1,0-8h24A4,4,0,0,1,180,108Zm-8.54,46c-9.55,16.52-25.39,26-43.46,26s-33.91-9.48-43.46-26a4,4,0,0,1,6.92-4c8.21,14.19,21.19,22,36.54,22s28.33-7.81,36.54-22a4,4,0,1,1,6.92,4Z"}))]]),bv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M199,125.31l-49.88-18.39L130.69,57a19.92,19.92,0,0,0-37.38,0L74.92,106.92,25,125.31a19.92,19.92,0,0,0,0,37.38l49.88,18.39L93.31,231a19.92,19.92,0,0,0,37.38,0l18.39-49.88L199,162.69a19.92,19.92,0,0,0,0-37.38Zm-63.38,35.16a12,12,0,0,0-7.11,7.11L112,212.28l-16.47-44.7a12,12,0,0,0-7.11-7.11L43.72,144l44.7-16.47a12,12,0,0,0,7.11-7.11L112,75.72l16.47,44.7a12,12,0,0,0,7.11,7.11L180.28,144ZM140,40a12,12,0,0,1,12-12h12V16a12,12,0,0,1,24,0V28h12a12,12,0,0,1,0,24H188V64a12,12,0,0,1-24,0V52H152A12,12,0,0,1,140,40ZM252,88a12,12,0,0,1-12,12h-4v4a12,12,0,0,1-24,0v-4h-4a12,12,0,0,1,0-24h4V72a12,12,0,0,1,24,0v4h4A12,12,0,0,1,252,88Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z",opacity:"0.2"}),S.createElement("path",{d:"M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M196.89,130.94,144.4,111.6,125.06,59.11a13.92,13.92,0,0,0-26.12,0L79.6,111.6,27.11,130.94a13.92,13.92,0,0,0,0,26.12L79.6,176.4l19.34,52.49a13.92,13.92,0,0,0,26.12,0L144.4,176.4l52.49-19.34a13.92,13.92,0,0,0,0-26.12Zm-4.15,14.86-55.08,20.3a6,6,0,0,0-3.56,3.56l-20.3,55.08a1.92,1.92,0,0,1-3.6,0L89.9,169.66a6,6,0,0,0-3.56-3.56L31.26,145.8a1.92,1.92,0,0,1,0-3.6l55.08-20.3a6,6,0,0,0,3.56-3.56l20.3-55.08a1.92,1.92,0,0,1,3.6,0l20.3,55.08a6,6,0,0,0,3.56,3.56l55.08,20.3a1.92,1.92,0,0,1,0,3.6ZM146,40a6,6,0,0,1,6-6h18V16a6,6,0,0,1,12,0V34h18a6,6,0,0,1,0,12H182V64a6,6,0,0,1-12,0V46H152A6,6,0,0,1,146,40ZM246,88a6,6,0,0,1-6,6H230v10a6,6,0,0,1-12,0V94H208a6,6,0,0,1,0-12h10V72a6,6,0,0,1,12,0V82h10A6,6,0,0,1,246,88Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M196.2,132.81l-53.36-19.65L123.19,59.8a11.93,11.93,0,0,0-22.38,0L81.16,113.16,27.8,132.81a11.93,11.93,0,0,0,0,22.38l53.36,19.65,19.65,53.36a11.93,11.93,0,0,0,22.38,0l19.65-53.36,53.36-19.65a11.93,11.93,0,0,0,0-22.38Zm-2.77,14.87L138.35,168a4,4,0,0,0-2.37,2.37l-20.3,55.08a3.92,3.92,0,0,1-7.36,0L88,170.35A4,4,0,0,0,85.65,168l-55.08-20.3a3.92,3.92,0,0,1,0-7.36L85.65,120A4,4,0,0,0,88,117.65l20.3-55.08a3.92,3.92,0,0,1,7.36,0L136,117.65a4,4,0,0,0,2.37,2.37l55.08,20.3a3.92,3.92,0,0,1,0,7.36ZM148,40a4,4,0,0,1,4-4h20V16a4,4,0,0,1,8,0V36h20a4,4,0,0,1,0,8H180V64a4,4,0,0,1-8,0V44H152A4,4,0,0,1,148,40Zm96,48a4,4,0,0,1-4,4H228v12a4,4,0,0,1-8,0V92H208a4,4,0,0,1,0-8h12V72a4,4,0,0,1,8,0V84h12A4,4,0,0,1,244,88Z"}))]]),Rv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M157.27,21.22a12,12,0,0,0-12.64,1.31L75.88,76H32A20,20,0,0,0,12,96v64a20,20,0,0,0,20,20H75.88l68.75,53.47A12,12,0,0,0,164,224V32A12,12,0,0,0,157.27,21.22ZM36,100H68v56H36Zm104,99.46L92,162.13V93.87l48-37.33ZM212,128a44,44,0,0,1-11,29.11,12,12,0,1,1-18-15.88,20,20,0,0,0,0-26.43,12,12,0,0,1,18-15.86A43.94,43.94,0,0,1,212,128Zm40,0a83.87,83.87,0,0,1-21.39,56,12,12,0,0,1-17.89-16,60,60,0,0,0,0-80,12,12,0,1,1,17.88-16A83.87,83.87,0,0,1,252,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M80,88v80H32a8,8,0,0,1-8-8V96a8,8,0,0,1,8-8Z",opacity:"0.2"}),S.createElement("path",{d:"M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M160,32.25V223.69a8.29,8.29,0,0,1-3.91,7.18,8,8,0,0,1-9-.56l-65.57-51A4,4,0,0,1,80,176.16V79.84a4,4,0,0,1,1.55-3.15l65.57-51a8,8,0,0,1,10,.16A8.27,8.27,0,0,1,160,32.25ZM60,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H60a4,4,0,0,0,4-4V84A4,4,0,0,0,60,80Zm126.77,20.84a8,8,0,0,0-.72,11.3,24,24,0,0,1,0,31.72,8,8,0,1,0,12,10.58,40,40,0,0,0,0-52.88A8,8,0,0,0,186.74,100.84Zm40.89-26.17a8,8,0,1,0-11.92,10.66,64,64,0,0,1,0,85.34,8,8,0,1,0,11.92,10.66,80,80,0,0,0,0-106.66Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M154.64,26.61a6,6,0,0,0-6.32.65L77.94,82H32A14,14,0,0,0,18,96v64a14,14,0,0,0,14,14H77.94l70.38,54.74A6,6,0,0,0,158,224V32A6,6,0,0,0,154.64,26.61ZM30,160V96a2,2,0,0,1,2-2H74v68H32A2,2,0,0,1,30,160Zm116,51.73L86,165.07V90.93l60-46.66Zm50.53-108.85a38,38,0,0,1,0,50.24,6,6,0,1,1-9-7.94,26,26,0,0,0,0-34.37,6,6,0,0,1,9-7.93ZM246,128a77.86,77.86,0,0,1-19.86,52,6,6,0,1,1-8.94-8,66,66,0,0,0,0-88,6,6,0,1,1,8.94-8A77.86,77.86,0,0,1,246,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M153.76,28.41a4,4,0,0,0-4.22.43L78.63,84H32A12,12,0,0,0,20,96v64a12,12,0,0,0,12,12H78.63l70.91,55.16A4.07,4.07,0,0,0,152,228a3.92,3.92,0,0,0,1.76-.41A4,4,0,0,0,156,224V32A4,4,0,0,0,153.76,28.41ZM28,160V96a4,4,0,0,1,4-4H76v72H32A4,4,0,0,1,28,160Zm120,55.82L84,166V90l64-49.78Zm47-111.61a36,36,0,0,1,0,47.59,4,4,0,1,1-6-5.3,28,28,0,0,0,0-37,4,4,0,0,1,6-5.28ZM244,128a75.88,75.88,0,0,1-19.35,50.67,4,4,0,0,1-6-5.34,68,68,0,0,0,0-90.66,4,4,0,0,1,6-5.34A75.88,75.88,0,0,1,244,128Z"}))]]),Pv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M56.88,31.93A12,12,0,1,0,39.12,48.07L64.51,76H32A20,20,0,0,0,12,96v64a20,20,0,0,0,20,20H75.88l68.75,53.47A12,12,0,0,0,164,224V185.44l35.12,38.63a12,12,0,0,0,17.76-16.14ZM36,100H68v56H36Zm104,99.46L92,162.13V106.24L140,159Zm-31-134a12,12,0,0,1,2.11-16.84l33.51-26.07A12,12,0,0,1,164,32V94.94a12,12,0,0,1-24,0V56.54l-14.15,11A12,12,0,0,1,109,65.44Zm74,49.35a12,12,0,0,1,18-15.85,44,44,0,0,1,5.55,50.21,12,12,0,0,1-21-11.55A19.67,19.67,0,0,0,188,128,20,20,0,0,0,183,114.79ZM252,128a84.18,84.18,0,0,1-19.11,53.35,12,12,0,1,1-18.53-15.25A60,60,0,0,0,212.73,88a12,12,0,1,1,17.88-16A83.87,83.87,0,0,1,252,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M80,88v80H32a8,8,0,0,1-8-8V96a8,8,0,0,1,8-8Z",opacity:"0.2"}),S.createElement("path",{d:"M53.92,34.62A8,8,0,1,0,42.08,45.38L73.55,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V175.09l42.08,46.29a8,8,0,1,0,11.84-10.76ZM32,96H72v64H32ZM144,207.64,88,164.09V95.89l56,61.6Zm42-63.77a24,24,0,0,0,0-31.72,8,8,0,1,1,12-10.57,40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.59Zm-80.16-76a8,8,0,0,1,1.4-11.23l39.85-31A8,8,0,0,1,160,32v74.83a8,8,0,0,1-16,0V48.36l-26.94,21A8,8,0,0,1,105.84,67.91ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M213.92,210.62a8,8,0,1,1-11.84,10.76L160,175.09v48.6a8.29,8.29,0,0,1-3.91,7.18,8,8,0,0,1-9-.56l-65.55-51A4,4,0,0,1,80,176.18V87.09L42.08,45.38A8,8,0,1,1,53.92,34.62Zm-27.21-55.46a8,8,0,0,0,11.29-.7,40,40,0,0,0,0-52.88,8,8,0,1,0-12,10.57,24,24,0,0,1,0,31.72A8,8,0,0,0,186.71,155.16Zm40.92-80.49a8,8,0,1,0-11.92,10.66,64,64,0,0,1,0,85.34,8,8,0,1,0,11.92,10.66,80,80,0,0,0,0-106.66ZM153,119.87a4,4,0,0,0,7-2.7V32.25a8.27,8.27,0,0,0-2.88-6.4,8,8,0,0,0-10-.16L103.83,59.33a4,4,0,0,0-.5,5.85ZM60,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H60a4,4,0,0,0,4-4V84A4,4,0,0,0,60,80Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M52.44,36A6,6,0,0,0,43.56,44L78,81.94l-.08.06H32A14,14,0,0,0,18,96v64a14,14,0,0,0,14,14H77.94l70.38,54.74A6,6,0,0,0,158,224V169.92L203.56,220a6,6,0,0,0,8.88-8.08ZM30,160V96a2,2,0,0,1,2-2H74v68H32A2,2,0,0,1,30,160Zm116,51.73L86,165.07V90.93l.11-.08L146,156.72Zm41.5-66.53a26,26,0,0,0,0-34.37,6,6,0,1,1,9-7.93,38,38,0,0,1,0,50.24,6,6,0,0,1-9-7.94ZM107.41,66.68a6,6,0,0,1,1.06-8.42l39.85-31A6,6,0,0,1,158,32v74.83a6,6,0,0,1-12,0V44.27L115.83,67.73A6,6,0,0,1,107.41,66.68ZM246,128a77.86,77.86,0,0,1-19.86,52,6,6,0,1,1-8.94-8,66,66,0,0,0,0-88,6,6,0,1,1,8.94-8A77.86,77.86,0,0,1,246,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M53.92,34.62A8,8,0,1,0,42.08,45.38L73.55,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V175.09l42.08,46.29a8,8,0,1,0,11.84-10.76ZM32,96H72v64H32ZM144,207.64,88,164.09V95.89l56,61.6Zm42-63.77a24,24,0,0,0,0-31.72,8,8,0,1,1,12-10.57,40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.59Zm-80.16-76a8,8,0,0,1,1.4-11.23l39.85-31A8,8,0,0,1,160,32v74.83a8,8,0,0,1-16,0V48.36l-26.94,21A8,8,0,0,1,105.84,67.91ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M51,37.31A4,4,0,0,0,45,42.69L81,82.19,78.63,84H32A12,12,0,0,0,20,96v64a12,12,0,0,0,12,12H78.63l70.91,55.16A4.07,4.07,0,0,0,152,228a3.92,3.92,0,0,0,1.76-.41A4,4,0,0,0,156,224V164.75l49,53.94a4,4,0,1,0,5.92-5.38ZM28,160V96a4,4,0,0,1,4-4H76v72H32A4,4,0,0,1,28,160Zm120,55.82L84,166V90l2.35-1.83L148,156Zm41-69.3a28,28,0,0,0,0-37,4,4,0,1,1,6-5.29,36,36,0,0,1,0,47.59,4,4,0,1,1-6-5.29ZM109,65.45a4,4,0,0,1,.7-5.61l39.85-31A4,4,0,0,1,156,32v74.83a4,4,0,0,1-8,0V40.18l-33.39,26A4,4,0,0,1,109,65.45ZM244,128a75.88,75.88,0,0,1-19.35,50.67,4,4,0,0,1-6-5.34,68,68,0,0,0,0-90.66,4,4,0,0,1,6-5.34A75.88,75.88,0,0,1,244,128Z"}))]]),Lv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M184,128a56,56,0,1,1-56-56A56,56,0,0,1,184,128Z",opacity:"0.2"}),S.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M122,40V16a6,6,0,0,1,12,0V40a6,6,0,0,1-12,0Zm68,88a62,62,0,1,1-62-62A62.07,62.07,0,0,1,190,128Zm-12,0a50,50,0,1,0-50,50A50.06,50.06,0,0,0,178,128ZM59.76,68.24a6,6,0,1,0,8.48-8.48l-16-16a6,6,0,0,0-8.48,8.48Zm0,119.52-16,16a6,6,0,1,0,8.48,8.48l16-16a6,6,0,1,0-8.48-8.48ZM192,70a6,6,0,0,0,4.24-1.76l16-16a6,6,0,0,0-8.48-8.48l-16,16A6,6,0,0,0,192,70Zm4.24,117.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48-8.48ZM46,128a6,6,0,0,0-6-6H16a6,6,0,0,0,0,12H40A6,6,0,0,0,46,128Zm82,82a6,6,0,0,0-6,6v24a6,6,0,0,0,12,0V216A6,6,0,0,0,128,210Zm112-88H216a6,6,0,0,0,0,12h24a6,6,0,0,0,0-12Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M124,40V16a4,4,0,0,1,8,0V40a4,4,0,0,1-8,0Zm64,88a60,60,0,1,1-60-60A60.07,60.07,0,0,1,188,128Zm-8,0a52,52,0,1,0-52,52A52.06,52.06,0,0,0,180,128ZM61.17,66.83a4,4,0,0,0,5.66-5.66l-16-16a4,4,0,0,0-5.66,5.66Zm0,122.34-16,16a4,4,0,0,0,5.66,5.66l16-16a4,4,0,0,0-5.66-5.66ZM192,68a4,4,0,0,0,2.83-1.17l16-16a4,4,0,1,0-5.66-5.66l-16,16A4,4,0,0,0,192,68Zm2.83,121.17a4,4,0,0,0-5.66,5.66l16,16a4,4,0,0,0,5.66-5.66ZM40,124H16a4,4,0,0,0,0,8H40a4,4,0,0,0,0-8Zm88,88a4,4,0,0,0-4,4v24a4,4,0,0,0,8,0V216A4,4,0,0,0,128,212Zm112-88H216a4,4,0,0,0,0,8h24a4,4,0,0,0,0-8Z"}))]]),Dv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M60,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0ZM88,20A12,12,0,0,0,76,32V224a12,12,0,0,0,24,0V32A12,12,0,0,0,88,20Zm40,32a12,12,0,0,0-12,12V192a12,12,0,0,0,24,0V64A12,12,0,0,0,128,52Zm40,32a12,12,0,0,0-12,12v64a12,12,0,0,0,24,0V96A12,12,0,0,0,168,84Zm40-16a12,12,0,0,0-12,12v96a12,12,0,0,0,24,0V80A12,12,0,0,0,208,68Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,96v64H48V96Z",opacity:"0.2"}),S.createElement("path",{d:"M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,152a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,32a8,8,0,0,1-16,0V72a8,8,0,0,1,16,0Zm32-16a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Zm32-16a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,8a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M54,96v64a6,6,0,0,1-12,0V96a6,6,0,0,1,12,0ZM88,26a6,6,0,0,0-6,6V224a6,6,0,0,0,12,0V32A6,6,0,0,0,88,26Zm40,32a6,6,0,0,0-6,6V192a6,6,0,0,0,12,0V64A6,6,0,0,0,128,58Zm40,32a6,6,0,0,0-6,6v64a6,6,0,0,0,12,0V96A6,6,0,0,0,168,90Zm40-16a6,6,0,0,0-6,6v96a6,6,0,0,0,12,0V80A6,6,0,0,0,208,74Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M52,96v64a4,4,0,0,1-8,0V96a4,4,0,0,1,8,0ZM88,28a4,4,0,0,0-4,4V224a4,4,0,0,0,8,0V32A4,4,0,0,0,88,28Zm40,32a4,4,0,0,0-4,4V192a4,4,0,0,0,8,0V64A4,4,0,0,0,128,60Zm40,32a4,4,0,0,0-4,4v64a4,4,0,0,0,8,0V96A4,4,0,0,0,168,92Zm40-16a4,4,0,0,0-4,4v96a4,4,0,0,0,8,0V80A4,4,0,0,0,208,76Z"}))]]),Iv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M24,104a12,12,0,0,1,0-24h96a12,12,0,0,0,0-24,15.07,15.07,0,0,0-10.26,4.45,12,12,0,0,1-17-16.9A39.34,39.34,0,0,1,120,32a36,36,0,0,1,0,72ZM208,68a39.34,39.34,0,0,0-27.3,11.55,12,12,0,0,0,17,16.9A15.07,15.07,0,0,1,208,92a12,12,0,0,1,0,24H32a12,12,0,0,0,0,24H208a36,36,0,0,0,0-72Zm-56,84H40a12,12,0,0,0,0,24H152a12,12,0,0,1,0,24,15.11,15.11,0,0,1-10.27-4.45,12,12,0,1,0-17,16.9A39.34,39.34,0,0,0,152,224a36,36,0,0,0,0-72Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,96a24,24,0,1,1,24-24A24,24,0,0,1,120,96Zm88-16a24,24,0,1,0,24,24A24,24,0,0,0,208,80Zm-56,80a24,24,0,1,0,24,24A24,24,0,0,0,152,160Z",opacity:"0.2"}),S.createElement("path",{d:"M184,184a32,32,0,0,1-32,32c-13.7,0-26.95-8.93-31.5-21.22a8,8,0,0,1,15-5.56C137.74,195.27,145,200,152,200a16,16,0,0,0,0-32H40a8,8,0,0,1,0-16H152A32,32,0,0,1,184,184Zm-64-80a32,32,0,0,0,0-64c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C105.74,60.73,113,56,120,56a16,16,0,0,1,0,32H24a8,8,0,0,0,0,16Zm88-32c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C193.74,92.73,201,88,208,88a16,16,0,0,1,0,32H32a8,8,0,0,0,0,16H208a32,32,0,0,0,0-64Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,104H24a8,8,0,0,1-8-8.53A8.17,8.17,0,0,1,24.27,88H112a8,8,0,0,0,8-8.53A8.17,8.17,0,0,0,111.73,72H92.29a4,4,0,0,1-4-4.58A32,32,0,1,1,120,104Zm119.92-2.29a32,32,0,0,0-63.59-2.29,4,4,0,0,0,4,4.58h19.44a8.17,8.17,0,0,1,8.25,7.47,8,8,0,0,1-8,8.53H32.27A8.17,8.17,0,0,0,24,127.47,8,8,0,0,0,32,136H208A32,32,0,0,0,239.92,101.71ZM152,152H40.27A8.17,8.17,0,0,0,32,159.47,8,8,0,0,0,40,168H143.73a8.17,8.17,0,0,1,8.25,7.47,8,8,0,0,1-8,8.53H124.29a4,4,0,0,0-4,4.58A32,32,0,1,0,152,152Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M182,184a30,30,0,0,1-30,30c-12.9,0-25.36-8.38-29.63-19.92a6,6,0,0,1,11.26-4.16C136.13,196.69,144.2,202,152,202a18,18,0,0,0,0-36H40a6,6,0,0,1,0-12H152A30,30,0,0,1,182,184ZM150,72a30,30,0,0,0-30-30c-12.9,0-25.36,8.38-29.63,19.92a6,6,0,1,0,11.26,4.16C104.13,59.31,112.2,54,120,54a18,18,0,0,1,0,36H24a6,6,0,0,0,0,12h96A30,30,0,0,0,150,72Zm58,2c-12.9,0-25.36,8.38-29.63,19.92a6,6,0,1,0,11.26,4.16C192.13,91.31,200.2,86,208,86a18,18,0,0,1,0,36H32a6,6,0,0,0,0,12H208a30,30,0,0,0,0-60Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M184,184a32,32,0,0,1-32,32c-13.7,0-26.95-8.93-31.5-21.22a8,8,0,0,1,15-5.56C137.74,195.27,145,200,152,200a16,16,0,0,0,0-32H40a8,8,0,0,1,0-16H152A32,32,0,0,1,184,184Zm-64-80a32,32,0,0,0,0-64c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C105.74,60.73,113,56,120,56a16,16,0,0,1,0,32H24a8,8,0,0,0,0,16Zm88-32c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C193.74,92.73,201,88,208,88a16,16,0,0,1,0,32H32a8,8,0,0,0,0,16H208a32,32,0,0,0,0-64Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M180,184a28,28,0,0,1-28,28c-12.09,0-23.76-7.83-27.75-18.61a4,4,0,1,1,7.5-2.78C134.58,198.24,143.28,204,152,204a20,20,0,0,0,0-40H40a4,4,0,0,1,0-8H152A28,28,0,0,1,180,184ZM148,72a28,28,0,0,0-28-28c-12.09,0-23.76,7.83-27.75,18.61a4,4,0,0,0,7.5,2.78C102.58,57.76,111.28,52,120,52a20,20,0,0,1,0,40H24a4,4,0,0,0,0,8h96A28,28,0,0,0,148,72Zm60,4c-12.09,0-23.76,7.83-27.75,18.61a4,4,0,1,0,7.5,2.78C190.58,89.76,199.28,84,208,84a20,20,0,0,1,0,40H32a4,4,0,0,0,0,8H208a28,28,0,0,0,0-56Z"}))]]),Nv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",opacity:"0.2"}),S.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M202.83,197.17a4,4,0,0,1-5.66,5.66L128,133.66,58.83,202.83a4,4,0,0,1-5.66-5.66L122.34,128,53.17,58.83a4,4,0,0,1,5.66-5.66L128,122.34l69.17-69.17a4,4,0,1,1,5.66,5.66L133.66,128Z"}))]]),Uv=S.createContext({color:"currentColor",size:"1em",weight:"regular",mirrored:!1}),fn=S.forwardRef((s,e)=>{const{alt:t,color:r,size:a,weight:l,mirrored:c,children:h,weights:d,...f}=s,{color:m="currentColor",size:v,weight:_="regular",mirrored:g=!1,...E}=S.useContext(Uv);return S.createElement("svg",{ref:e,xmlns:"http://www.w3.org/2000/svg",width:a??v,height:a??v,fill:r??m,viewBox:"0 0 256 256",transform:c||g?"scale(-1, 1)":void 0,...E,...f},!!t&&S.createElement("title",null,t),h,d.get(l??_))});fn.displayName="IconBase";const h1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:fv}));h1.displayName="ArrowCounterClockwiseIcon";const Qd=h1,d1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:pv}));d1.displayName="ArrowRightIcon";const f1=d1,p1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:mv}));p1.displayName="ArrowUpIcon";const Fv=p1,m1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:gv}));m1.displayName="ArrowsOutCardinalIcon";const zv=m1,g1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:vv}));g1.displayName="ButterflyIcon";const Ov=g1,v1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:xv}));v1.displayName="CaretLeftIcon";const x1=v1,_1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:_v}));_1.displayName="CaretRightIcon";const kv=_1,y1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:yv}));y1.displayName="HandGrabbingIcon";const M1=y1,S1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Mv}));S1.displayName="HeartIcon";const Bv=S1,E1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Sv}));E1.displayName="MagnifyingGlassMinusIcon";const w1=E1,T1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Ev}));T1.displayName="MagnifyingGlassPlusIcon";const A1=T1,C1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:wv}));C1.displayName="MoonIcon";const Vv=C1,b1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Tv}));b1.displayName="PauseIcon";const R1=b1,P1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Av}));P1.displayName="PlayIcon";const cd=P1,L1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Cv}));L1.displayName="SmileyWinkIcon";const Hv=L1,D1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:bv}));D1.displayName="SparkleIcon";const Gv=D1,I1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Rv}));I1.displayName="SpeakerHighIcon";const Wv=I1,N1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Pv}));N1.displayName="SpeakerSlashIcon";const Zv=N1,U1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Lv}));U1.displayName="SunIcon";const jv=U1,F1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Dv}));F1.displayName="WaveformIcon";const Xv=F1,z1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Iv}));z1.displayName="WindIcon";const Yv=z1,O1=S.forwardRef((s,e)=>S.createElement(fn,{ref:e,...s,weights:Nv}));O1.displayName="XIcon";const qv=O1;class $v{constructor(){this.ctx=null,this.master=null,this.muted=!0,this.voiceDucking=!1,this.chordInterval=null,this.chordIdx=0,this.chords=[[174.61,220,261.63,329.63],[146.83,220,261.63,329.63],[220,261.63,329.63,392],[196,246.94,293.66,392]]}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.setValueAtTime(1e-4,this.ctx.currentTime),this.master.connect(this.ctx.destination))}start(){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.muted=!1;const e=this.ctx.currentTime,t=this.voiceDucking?.135:.16;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(t,e,.7),this.playPadChord(),this.chordInterval||(this.chordInterval=setInterval(()=>{this.muted||this.playPadChord()},6400))}setVoiceDuck(e){if(this.voiceDucking=!!e,!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(this.voiceDucking?.135:.16,t,.55)}toggle(){return this.muted?(this.start(),!0):(this.muted=!0,this.ctx&&this.master&&this.master.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.35),!1)}playPadChord(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.chords[this.chordIdx%this.chords.length];this.chordIdx++;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(this.voiceDucking?510:680,e),r.connect(this.master),t.forEach((a,l)=>{const c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=l%2===0?"sine":"triangle",c.frequency.setValueAtTime(a,e),h.gain.setValueAtTime(1e-4,e),h.gain.linearRampToValueAtTime(.085,e+1.8),h.gain.exponentialRampToValueAtTime(8e-4,e+7.2),c.connect(h),h.connect(r),c.start(e+l*.08),c.stop(e+7.4)})}playChime(e=[523.25,659.25,783.99,1046.5]){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime;e.forEach((r,a)=>{const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(r,t+a*.09),c.gain.setValueAtTime(1e-4,t+a*.09),c.gain.linearRampToValueAtTime(.11,t+a*.09+.04),c.gain.exponentialRampToValueAtTime(5e-4,t+a*.09+2.4),l.connect(c),c.connect(this.master),l.start(t+a*.09),l.stop(t+a*.09+2.6)})}}const nn=new $v;function Ic(s){return s<0?0:s>1?1:s}function $e(s,e,t){const r=Ic((t-s)/(e-s));return r*r*(3-2*r)}function Oc(s,e,t){return Ic((s-e)/(t-e))}function Sr(s,e,t,r,a){const l=t<=e?1:$e(e,t,s),c=a<=r?1:1-$e(r,a,s);return l*c}const ql=[{p:0,top:[92,14,37],bot:[28,4,12]},{p:.08,top:[72,28,46],bot:[28,12,24]},{p:.21,top:[10,14,34],bot:[6,8,22]},{p:.275,top:[34,6,20],bot:[10,2,8]},{p:.34,top:[38,10,28],bot:[8,3,12]},{p:.46,top:[34,14,56],bot:[8,3,16]},{p:.62,top:[34,5,16],bot:[8,2,7]},{p:.8,top:[38,6,16],bot:[10,2,8]},{p:.85,top:[10,18,38],bot:[6,11,26]},{p:.91,top:[26,15,42],bot:[14,8,28]},{p:.96,top:[88,13,34],bot:[34,4,14]},{p:1,top:[98,14,38],bot:[30,3,12]}];function Kv(s){let e=0;for(;e<ql.length-2&&s>ql[e+1].p;)e++;const t=ql[e],r=ql[e+1],a=$e(t.p,r.p,s),l=(d,f)=>Math.round(d+(f-d)*a),c=`rgb(${l(t.top[0],r.top[0])}, ${l(t.top[1],r.top[1])}, ${l(t.top[2],r.top[2])})`,h=`rgb(${l(t.bot[0],r.bot[0])}, ${l(t.bot[1],r.bot[1])}, ${l(t.bot[2],r.bot[2])})`;return`radial-gradient(ellipse at 50% 42%, ${c} 0%, ${h} 86%)`}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ef="170",Jv=0,Gp=1,Qv=2,k1=1,ex=2,Mr=3,Pr=0,ni=1,Wn=2,Tr=0,Ra=1,Ar=2,Wp=3,Zp=4,tx=5,Ls=100,nx=101,ix=102,rx=103,sx=104,ax=200,ox=201,lx=202,cx=203,ud=204,hd=205,ux=206,hx=207,dx=208,fx=209,px=210,mx=211,gx=212,vx=213,xx=214,dd=0,fd=1,pd=2,Na=3,md=4,gd=5,vd=6,xd=7,B1=0,_x=1,yx=2,ns=0,Mx=1,Sx=2,Ex=3,kc=4,wx=5,Tx=6,Ax=7,V1=300,Ua=301,Fa=302,_d=303,yd=304,Bc=306,Nc=1e3,Er=1001,Md=1002,yi=1003,Cx=1004,$l=1005,ei=1006,Th=1007,ts=1008,Lr=1009,H1=1010,G1=1011,Vo=1012,tf=1013,Is=1014,sr=1015,Cr=1016,nf=1017,rf=1018,za=1020,W1=35902,Z1=1021,j1=1022,Ni=1023,X1=1024,Y1=1025,Pa=1026,Oa=1027,sf=1028,af=1029,q1=1030,of=1031,lf=1033,Ac=33776,Cc=33777,bc=33778,Rc=33779,Sd=35840,Ed=35841,wd=35842,Td=35843,Ad=36196,Cd=37492,bd=37496,Rd=37808,Pd=37809,Ld=37810,Dd=37811,Id=37812,Nd=37813,Ud=37814,Fd=37815,zd=37816,Od=37817,kd=37818,Bd=37819,Vd=37820,Hd=37821,Pc=36492,Gd=36494,Wd=36495,$1=36283,Zd=36284,jd=36285,Xd=36286,bx=3200,Rx=3201,K1=0,Px=1,es="",Sn="srgb",Va="srgb-linear",Vc="linear",$t="srgb",ca=7680,jp=519,Lx=512,Dx=513,Ix=514,J1=515,Nx=516,Ux=517,Fx=518,zx=519,Yd=35044,Xp="300 es",wr=2e3,Uc=2001;class Ha{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,c=a.length;l<c;l++)a[l].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yp=1234567;const Fo=Math.PI/180,Ho=180/Math.PI;function br(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[r&255]+Hn[r>>8&255]+Hn[r>>16&255]+Hn[r>>24&255]).toLowerCase()}function In(s,e,t){return Math.max(e,Math.min(t,s))}function cf(s,e){return(s%e+e)%e}function Ox(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function kx(s,e,t){return s!==e?(t-s)/(e-s):0}function zo(s,e,t){return(1-t)*s+t*e}function Bx(s,e,t,r){return zo(s,e,1-Math.exp(-t*r))}function Vx(s,e=1){return e-Math.abs(cf(s,e*2)-e)}function Hx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Gx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Wx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Zx(s,e){return s+Math.random()*(e-s)}function jx(s){return s*(.5-Math.random())}function Xx(s){s!==void 0&&(Yp=s);let e=Yp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yx(s){return s*Fo}function qx(s){return s*Ho}function $x(s){return(s&s-1)===0&&s!==0}function Kx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Jx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Qx(s,e,t,r,a){const l=Math.cos,c=Math.sin,h=l(t/2),d=c(t/2),f=l((e+r)/2),m=c((e+r)/2),v=l((e-r)/2),_=c((e-r)/2),g=l((r-e)/2),E=c((r-e)/2);switch(a){case"XYX":s.set(h*m,d*v,d*_,h*f);break;case"YZY":s.set(d*_,h*m,d*v,h*f);break;case"ZXZ":s.set(d*v,d*_,h*m,h*f);break;case"XZX":s.set(h*m,d*E,d*g,h*f);break;case"YXY":s.set(d*g,h*m,d*E,h*f);break;case"ZYZ":s.set(d*E,d*g,h*m,h*f);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ji(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Yt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Mn={DEG2RAD:Fo,RAD2DEG:Ho,generateUUID:br,clamp:In,euclideanModulo:cf,mapLinear:Ox,inverseLerp:kx,lerp:zo,damp:Bx,pingpong:Vx,smoothstep:Hx,smootherstep:Gx,randInt:Wx,randFloat:Zx,randFloatSpread:jx,seededRandom:Xx,degToRad:Yx,radToDeg:qx,isPowerOfTwo:$x,ceilPowerOfTwo:Kx,floorPowerOfTwo:Jx,setQuaternionFromProperEuler:Qx,normalize:Yt,denormalize:ji};class Ge{constructor(e=0,t=0){Ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(In(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*a+e.x,this.y=l*a+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rt{constructor(e,t,r,a,l,c,h,d,f){Rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,h,d,f)}set(e,t,r,a,l,c,h,d,f){const m=this.elements;return m[0]=e,m[1]=a,m[2]=h,m[3]=t,m[4]=l,m[5]=d,m[6]=r,m[7]=c,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],h=r[3],d=r[6],f=r[1],m=r[4],v=r[7],_=r[2],g=r[5],E=r[8],w=a[0],x=a[3],y=a[6],L=a[1],T=a[4],C=a[7],G=a[2],I=a[5],z=a[8];return l[0]=c*w+h*L+d*G,l[3]=c*x+h*T+d*I,l[6]=c*y+h*C+d*z,l[1]=f*w+m*L+v*G,l[4]=f*x+m*T+v*I,l[7]=f*y+m*C+v*z,l[2]=_*w+g*L+E*G,l[5]=_*x+g*T+E*I,l[8]=_*y+g*C+E*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],h=e[5],d=e[6],f=e[7],m=e[8];return t*c*m-t*h*f-r*l*m+r*h*d+a*l*f-a*c*d}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],h=e[5],d=e[6],f=e[7],m=e[8],v=m*c-h*f,_=h*d-m*l,g=f*l-c*d,E=t*v+r*_+a*g;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=v*w,e[1]=(a*f-m*r)*w,e[2]=(h*r-a*c)*w,e[3]=_*w,e[4]=(m*t-a*d)*w,e[5]=(a*l-h*t)*w,e[6]=g*w,e[7]=(r*d-f*t)*w,e[8]=(c*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,c,h){const d=Math.cos(l),f=Math.sin(l);return this.set(r*d,r*f,-r*(d*c+f*h)+c+e,-a*f,a*d,-a*(-f*c+d*h)+h+t,0,0,1),this}scale(e,t){return this.premultiply(Ah.makeScale(e,t)),this}rotate(e){return this.premultiply(Ah.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ah.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ah=new Rt;function Q1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Go(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function e_(){const s=Go("canvas");return s.style.display="block",s}const qp={};function No(s){s in qp||(qp[s]=!0,console.warn(s))}function t_(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function n_(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function i_(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Gt={enabled:!0,workingColorSpace:Va,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===$t&&(s.r=Rr(s.r),s.g=Rr(s.g),s.b=Rr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===$t&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===es?Vc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Rr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function La(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const $p=[.64,.33,.3,.6,.15,.06],Kp=[.2126,.7152,.0722],Jp=[.3127,.329],Qp=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),em=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Gt.define({[Va]:{primaries:$p,whitePoint:Jp,transfer:Vc,toXYZ:Qp,fromXYZ:em,luminanceCoefficients:Kp,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:$p,whitePoint:Jp,transfer:$t,toXYZ:Qp,fromXYZ:em,luminanceCoefficients:Kp,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}});let ua;class r_{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ua===void 0&&(ua=Go("canvas")),ua.width=e.width,ua.height=e.height;const r=ua.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=ua}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Go("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let c=0;c<l.length;c++)l[c]=Rr(l[c]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Rr(t[r]/255)*255):t[r]=Rr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let s_=0;class eg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s_++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let c=0,h=a.length;c<h;c++)a[c].isDataTexture?l.push(Ch(a[c].image)):l.push(Ch(a[c]))}else l=Ch(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function Ch(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?r_.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let a_=0;class zn extends Ha{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,r=Er,a=Er,l=ei,c=ts,h=Ni,d=Lr,f=zn.DEFAULT_ANISOTROPY,m=es){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a_++}),this.uuid=br(),this.name="",this.source=new eg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=c,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=d,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==V1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nc:e.x=e.x-Math.floor(e.x);break;case Er:e.x=e.x<0?0:1;break;case Md:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nc:e.y=e.y-Math.floor(e.y);break;case Er:e.y=e.y<0?0:1;break;case Md:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=V1;zn.DEFAULT_ANISOTROPY=1;class gn{constructor(e=0,t=0,r=0,a=1){gn.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*a+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*a+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*a+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*a+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const d=e.elements,f=d[0],m=d[4],v=d[8],_=d[1],g=d[5],E=d[9],w=d[2],x=d[6],y=d[10];if(Math.abs(m-_)<.01&&Math.abs(v-w)<.01&&Math.abs(E-x)<.01){if(Math.abs(m+_)<.1&&Math.abs(v+w)<.1&&Math.abs(E+x)<.1&&Math.abs(f+g+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(f+1)/2,C=(g+1)/2,G=(y+1)/2,I=(m+_)/4,z=(v+w)/4,U=(E+x)/4;return T>C&&T>G?T<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(T),a=I/r,l=z/r):C>G?C<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(C),r=I/a,l=U/a):G<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(G),r=z/l,a=U/l),this.set(r,a,l,t),this}let L=Math.sqrt((x-E)*(x-E)+(v-w)*(v-w)+(_-m)*(_-m));return Math.abs(L)<.001&&(L=1),this.x=(x-E)/L,this.y=(v-w)/L,this.z=(_-m)/L,this.w=Math.acos((f+g+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class o_ extends Ha{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new zn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const c=r.count;for(let h=0;h<c;h++)this.textures[h]=l.clone(),this.textures[h].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new eg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ui extends o_{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class tg extends zn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=yi,this.minFilter=yi,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class l_ extends zn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=yi,this.minFilter=yi,this.wrapR=Er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zo{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,c,h){let d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];const _=l[c+0],g=l[c+1],E=l[c+2],w=l[c+3];if(h===0){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(h===1){e[t+0]=_,e[t+1]=g,e[t+2]=E,e[t+3]=w;return}if(v!==w||d!==_||f!==g||m!==E){let x=1-h;const y=d*_+f*g+m*E+v*w,L=y>=0?1:-1,T=1-y*y;if(T>Number.EPSILON){const G=Math.sqrt(T),I=Math.atan2(G,y*L);x=Math.sin(x*I)/G,h=Math.sin(h*I)/G}const C=h*L;if(d=d*x+_*C,f=f*x+g*C,m=m*x+E*C,v=v*x+w*C,x===1-h){const G=1/Math.sqrt(d*d+f*f+m*m+v*v);d*=G,f*=G,m*=G,v*=G}}e[t]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,a,l,c){const h=r[a],d=r[a+1],f=r[a+2],m=r[a+3],v=l[c],_=l[c+1],g=l[c+2],E=l[c+3];return e[t]=h*E+m*v+d*g-f*_,e[t+1]=d*E+m*_+f*v-h*g,e[t+2]=f*E+m*g+h*_-d*v,e[t+3]=m*E-h*v-d*_-f*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,c=e._order,h=Math.cos,d=Math.sin,f=h(r/2),m=h(a/2),v=h(l/2),_=d(r/2),g=d(a/2),E=d(l/2);switch(c){case"XYZ":this._x=_*m*v+f*g*E,this._y=f*g*v-_*m*E,this._z=f*m*E+_*g*v,this._w=f*m*v-_*g*E;break;case"YXZ":this._x=_*m*v+f*g*E,this._y=f*g*v-_*m*E,this._z=f*m*E-_*g*v,this._w=f*m*v+_*g*E;break;case"ZXY":this._x=_*m*v-f*g*E,this._y=f*g*v+_*m*E,this._z=f*m*E+_*g*v,this._w=f*m*v-_*g*E;break;case"ZYX":this._x=_*m*v-f*g*E,this._y=f*g*v+_*m*E,this._z=f*m*E-_*g*v,this._w=f*m*v+_*g*E;break;case"YZX":this._x=_*m*v+f*g*E,this._y=f*g*v+_*m*E,this._z=f*m*E-_*g*v,this._w=f*m*v-_*g*E;break;case"XZY":this._x=_*m*v-f*g*E,this._y=f*g*v-_*m*E,this._z=f*m*E+_*g*v,this._w=f*m*v+_*g*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],c=t[1],h=t[5],d=t[9],f=t[2],m=t[6],v=t[10],_=r+h+v;if(_>0){const g=.5/Math.sqrt(_+1);this._w=.25/g,this._x=(m-d)*g,this._y=(l-f)*g,this._z=(c-a)*g}else if(r>h&&r>v){const g=2*Math.sqrt(1+r-h-v);this._w=(m-d)/g,this._x=.25*g,this._y=(a+c)/g,this._z=(l+f)/g}else if(h>v){const g=2*Math.sqrt(1+h-r-v);this._w=(l-f)/g,this._x=(a+c)/g,this._y=.25*g,this._z=(d+m)/g}else{const g=2*Math.sqrt(1+v-r-h);this._w=(c-a)/g,this._x=(l+f)/g,this._y=(d+m)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(In(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,c=e._w,h=t._x,d=t._y,f=t._z,m=t._w;return this._x=r*m+c*h+a*f-l*d,this._y=a*m+c*d+l*h-r*f,this._z=l*m+c*f+r*d-a*h,this._w=c*m-r*h-a*d-l*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,c=this._w;let h=c*e._w+r*e._x+a*e._y+l*e._z;if(h<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,h=-h):this.copy(e),h>=1)return this._w=c,this._x=r,this._y=a,this._z=l,this;const d=1-h*h;if(d<=Number.EPSILON){const g=1-t;return this._w=g*c+t*this._w,this._x=g*r+t*this._x,this._y=g*a+t*this._y,this._z=g*l+t*this._z,this.normalize(),this}const f=Math.sqrt(d),m=Math.atan2(f,h),v=Math.sin((1-t)*m)/f,_=Math.sin(t*m)/f;return this._w=c*v+this._w*_,this._x=r*v+this._x*_,this._y=a*v+this._y*_,this._z=l*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class j{constructor(e=0,t=0,r=0){j.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,c=e.y,h=e.z,d=e.w,f=2*(c*a-h*r),m=2*(h*t-l*a),v=2*(l*r-c*t);return this.x=t+d*f+c*v-h*m,this.y=r+d*m+h*f-l*v,this.z=a+d*v+l*m-c*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,c=t.x,h=t.y,d=t.z;return this.x=a*d-l*h,this.y=l*c-r*d,this.z=r*h-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return bh.copy(this).projectOnVector(e),this.sub(bh)}reflect(e){return this.sub(bh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(In(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const bh=new j,tm=new Zo;class Ns{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,h=l.count;c<h;c++)e.isMesh===!0?e.getVertexPosition(c,Gi):Gi.fromBufferAttribute(l,c),Gi.applyMatrix4(e.matrixWorld),this.expandByPoint(Gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Kl.copy(r.boundingBox)),Kl.applyMatrix4(e.matrixWorld),this.union(Kl)}const a=e.children;for(let l=0,c=a.length;l<c;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gi),Gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wo),Jl.subVectors(this.max,wo),ha.subVectors(e.a,wo),da.subVectors(e.b,wo),fa.subVectors(e.c,wo),Xr.subVectors(da,ha),Yr.subVectors(fa,da),Es.subVectors(ha,fa);let t=[0,-Xr.z,Xr.y,0,-Yr.z,Yr.y,0,-Es.z,Es.y,Xr.z,0,-Xr.x,Yr.z,0,-Yr.x,Es.z,0,-Es.x,-Xr.y,Xr.x,0,-Yr.y,Yr.x,0,-Es.y,Es.x,0];return!Rh(t,ha,da,fa,Jl)||(t=[1,0,0,0,1,0,0,0,1],!Rh(t,ha,da,fa,Jl))?!1:(Ql.crossVectors(Xr,Yr),t=[Ql.x,Ql.y,Ql.z],Rh(t,ha,da,fa,Jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gr=[new j,new j,new j,new j,new j,new j,new j,new j],Gi=new j,Kl=new Ns,ha=new j,da=new j,fa=new j,Xr=new j,Yr=new j,Es=new j,wo=new j,Jl=new j,Ql=new j,ws=new j;function Rh(s,e,t,r,a){for(let l=0,c=s.length-3;l<=c;l+=3){ws.fromArray(s,l);const h=a.x*Math.abs(ws.x)+a.y*Math.abs(ws.y)+a.z*Math.abs(ws.z),d=e.dot(ws),f=t.dot(ws),m=r.dot(ws);if(Math.max(-Math.max(d,f,m),Math.min(d,f,m))>h)return!1}return!0}const c_=new Ns,To=new j,Ph=new j;class Ga{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):c_.setFromPoints(e).getCenter(r);let a=0;for(let l=0,c=e.length;l<c;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;To.subVectors(e,this.center);const t=To.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(To,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ph.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(To.copy(e.center).add(Ph)),this.expandByPoint(To.copy(e.center).sub(Ph))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vr=new j,Lh=new j,ec=new j,qr=new j,Dh=new j,tc=new j,Ih=new j;class ng{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vr.copy(this.origin).addScaledVector(this.direction,t),vr.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){Lh.copy(e).add(t).multiplyScalar(.5),ec.copy(t).sub(e).normalize(),qr.copy(this.origin).sub(Lh);const l=e.distanceTo(t)*.5,c=-this.direction.dot(ec),h=qr.dot(this.direction),d=-qr.dot(ec),f=qr.lengthSq(),m=Math.abs(1-c*c);let v,_,g,E;if(m>0)if(v=c*d-h,_=c*h-d,E=l*m,v>=0)if(_>=-E)if(_<=E){const w=1/m;v*=w,_*=w,g=v*(v+c*_+2*h)+_*(c*v+_+2*d)+f}else _=l,v=Math.max(0,-(c*_+h)),g=-v*v+_*(_+2*d)+f;else _=-l,v=Math.max(0,-(c*_+h)),g=-v*v+_*(_+2*d)+f;else _<=-E?(v=Math.max(0,-(-c*l+h)),_=v>0?-l:Math.min(Math.max(-l,-d),l),g=-v*v+_*(_+2*d)+f):_<=E?(v=0,_=Math.min(Math.max(-l,-d),l),g=_*(_+2*d)+f):(v=Math.max(0,-(c*l+h)),_=v>0?l:Math.min(Math.max(-l,-d),l),g=-v*v+_*(_+2*d)+f);else _=c>0?-l:l,v=Math.max(0,-(c*_+h)),g=-v*v+_*(_+2*d)+f;return r&&r.copy(this.origin).addScaledVector(this.direction,v),a&&a.copy(Lh).addScaledVector(ec,_),g}intersectSphere(e,t){vr.subVectors(e.center,this.origin);const r=vr.dot(this.direction),a=vr.dot(vr)-r*r,l=e.radius*e.radius;if(a>l)return null;const c=Math.sqrt(l-a),h=r-c,d=r+c;return d<0?null:h<0?this.at(d,t):this.at(h,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,c,h,d;const f=1/this.direction.x,m=1/this.direction.y,v=1/this.direction.z,_=this.origin;return f>=0?(r=(e.min.x-_.x)*f,a=(e.max.x-_.x)*f):(r=(e.max.x-_.x)*f,a=(e.min.x-_.x)*f),m>=0?(l=(e.min.y-_.y)*m,c=(e.max.y-_.y)*m):(l=(e.max.y-_.y)*m,c=(e.min.y-_.y)*m),r>c||l>a||((l>r||isNaN(r))&&(r=l),(c<a||isNaN(a))&&(a=c),v>=0?(h=(e.min.z-_.z)*v,d=(e.max.z-_.z)*v):(h=(e.max.z-_.z)*v,d=(e.min.z-_.z)*v),r>d||h>a)||((h>r||r!==r)&&(r=h),(d<a||a!==a)&&(a=d),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,vr)!==null}intersectTriangle(e,t,r,a,l){Dh.subVectors(t,e),tc.subVectors(r,e),Ih.crossVectors(Dh,tc);let c=this.direction.dot(Ih),h;if(c>0){if(a)return null;h=1}else if(c<0)h=-1,c=-c;else return null;qr.subVectors(this.origin,e);const d=h*this.direction.dot(tc.crossVectors(qr,tc));if(d<0)return null;const f=h*this.direction.dot(Dh.cross(qr));if(f<0||d+f>c)return null;const m=-h*qr.dot(Ih);return m<0?null:this.at(m/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(e,t,r,a,l,c,h,d,f,m,v,_,g,E,w,x){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,h,d,f,m,v,_,g,E,w,x)}set(e,t,r,a,l,c,h,d,f,m,v,_,g,E,w,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=a,y[1]=l,y[5]=c,y[9]=h,y[13]=d,y[2]=f,y[6]=m,y[10]=v,y[14]=_,y[3]=g,y[7]=E,y[11]=w,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/pa.setFromMatrixColumn(e,0).length(),l=1/pa.setFromMatrixColumn(e,1).length(),c=1/pa.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,c=Math.cos(r),h=Math.sin(r),d=Math.cos(a),f=Math.sin(a),m=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const _=c*m,g=c*v,E=h*m,w=h*v;t[0]=d*m,t[4]=-d*v,t[8]=f,t[1]=g+E*f,t[5]=_-w*f,t[9]=-h*d,t[2]=w-_*f,t[6]=E+g*f,t[10]=c*d}else if(e.order==="YXZ"){const _=d*m,g=d*v,E=f*m,w=f*v;t[0]=_+w*h,t[4]=E*h-g,t[8]=c*f,t[1]=c*v,t[5]=c*m,t[9]=-h,t[2]=g*h-E,t[6]=w+_*h,t[10]=c*d}else if(e.order==="ZXY"){const _=d*m,g=d*v,E=f*m,w=f*v;t[0]=_-w*h,t[4]=-c*v,t[8]=E+g*h,t[1]=g+E*h,t[5]=c*m,t[9]=w-_*h,t[2]=-c*f,t[6]=h,t[10]=c*d}else if(e.order==="ZYX"){const _=c*m,g=c*v,E=h*m,w=h*v;t[0]=d*m,t[4]=E*f-g,t[8]=_*f+w,t[1]=d*v,t[5]=w*f+_,t[9]=g*f-E,t[2]=-f,t[6]=h*d,t[10]=c*d}else if(e.order==="YZX"){const _=c*d,g=c*f,E=h*d,w=h*f;t[0]=d*m,t[4]=w-_*v,t[8]=E*v+g,t[1]=v,t[5]=c*m,t[9]=-h*m,t[2]=-f*m,t[6]=g*v+E,t[10]=_-w*v}else if(e.order==="XZY"){const _=c*d,g=c*f,E=h*d,w=h*f;t[0]=d*m,t[4]=-v,t[8]=f*m,t[1]=_*v+w,t[5]=c*m,t[9]=g*v-E,t[2]=E*v-g,t[6]=h*m,t[10]=w*v+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u_,e,h_)}lookAt(e,t,r){const a=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),$r.crossVectors(r,xi),$r.lengthSq()===0&&(Math.abs(r.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),$r.crossVectors(r,xi)),$r.normalize(),nc.crossVectors(xi,$r),a[0]=$r.x,a[4]=nc.x,a[8]=xi.x,a[1]=$r.y,a[5]=nc.y,a[9]=xi.y,a[2]=$r.z,a[6]=nc.z,a[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],h=r[4],d=r[8],f=r[12],m=r[1],v=r[5],_=r[9],g=r[13],E=r[2],w=r[6],x=r[10],y=r[14],L=r[3],T=r[7],C=r[11],G=r[15],I=a[0],z=a[4],U=a[8],b=a[12],R=a[1],F=a[5],O=a[9],V=a[13],Z=a[2],te=a[6],Q=a[10],oe=a[14],B=a[3],ue=a[7],X=a[11],k=a[15];return l[0]=c*I+h*R+d*Z+f*B,l[4]=c*z+h*F+d*te+f*ue,l[8]=c*U+h*O+d*Q+f*X,l[12]=c*b+h*V+d*oe+f*k,l[1]=m*I+v*R+_*Z+g*B,l[5]=m*z+v*F+_*te+g*ue,l[9]=m*U+v*O+_*Q+g*X,l[13]=m*b+v*V+_*oe+g*k,l[2]=E*I+w*R+x*Z+y*B,l[6]=E*z+w*F+x*te+y*ue,l[10]=E*U+w*O+x*Q+y*X,l[14]=E*b+w*V+x*oe+y*k,l[3]=L*I+T*R+C*Z+G*B,l[7]=L*z+T*F+C*te+G*ue,l[11]=L*U+T*O+C*Q+G*X,l[15]=L*b+T*V+C*oe+G*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],c=e[1],h=e[5],d=e[9],f=e[13],m=e[2],v=e[6],_=e[10],g=e[14],E=e[3],w=e[7],x=e[11],y=e[15];return E*(+l*d*v-a*f*v-l*h*_+r*f*_+a*h*g-r*d*g)+w*(+t*d*g-t*f*_+l*c*_-a*c*g+a*f*m-l*d*m)+x*(+t*f*v-t*h*g-l*c*v+r*c*g+l*h*m-r*f*m)+y*(-a*h*m-t*d*v+t*h*_+a*c*v-r*c*_+r*d*m)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],h=e[5],d=e[6],f=e[7],m=e[8],v=e[9],_=e[10],g=e[11],E=e[12],w=e[13],x=e[14],y=e[15],L=v*x*f-w*_*f+w*d*g-h*x*g-v*d*y+h*_*y,T=E*_*f-m*x*f-E*d*g+c*x*g+m*d*y-c*_*y,C=m*w*f-E*v*f+E*h*g-c*w*g-m*h*y+c*v*y,G=E*v*d-m*w*d-E*h*_+c*w*_+m*h*x-c*v*x,I=t*L+r*T+a*C+l*G;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/I;return e[0]=L*z,e[1]=(w*_*l-v*x*l-w*a*g+r*x*g+v*a*y-r*_*y)*z,e[2]=(h*x*l-w*d*l+w*a*f-r*x*f-h*a*y+r*d*y)*z,e[3]=(v*d*l-h*_*l-v*a*f+r*_*f+h*a*g-r*d*g)*z,e[4]=T*z,e[5]=(m*x*l-E*_*l+E*a*g-t*x*g-m*a*y+t*_*y)*z,e[6]=(E*d*l-c*x*l-E*a*f+t*x*f+c*a*y-t*d*y)*z,e[7]=(c*_*l-m*d*l+m*a*f-t*_*f-c*a*g+t*d*g)*z,e[8]=C*z,e[9]=(E*v*l-m*w*l-E*r*g+t*w*g+m*r*y-t*v*y)*z,e[10]=(c*w*l-E*h*l+E*r*f-t*w*f-c*r*y+t*h*y)*z,e[11]=(m*h*l-c*v*l-m*r*f+t*v*f+c*r*g-t*h*g)*z,e[12]=G*z,e[13]=(m*w*a-E*v*a+E*r*_-t*w*_-m*r*x+t*v*x)*z,e[14]=(E*h*a-c*w*a-E*r*d+t*w*d+c*r*x-t*h*x)*z,e[15]=(c*v*a-m*h*a+m*r*d-t*v*d-c*r*_+t*h*_)*z,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,c=e.x,h=e.y,d=e.z,f=l*c,m=l*h;return this.set(f*c+r,f*h-a*d,f*d+a*h,0,f*h+a*d,m*h+r,m*d-a*c,0,f*d-a*h,m*d+a*c,l*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,c){return this.set(1,r,l,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,c=t._y,h=t._z,d=t._w,f=l+l,m=c+c,v=h+h,_=l*f,g=l*m,E=l*v,w=c*m,x=c*v,y=h*v,L=d*f,T=d*m,C=d*v,G=r.x,I=r.y,z=r.z;return a[0]=(1-(w+y))*G,a[1]=(g+C)*G,a[2]=(E-T)*G,a[3]=0,a[4]=(g-C)*I,a[5]=(1-(_+y))*I,a[6]=(x+L)*I,a[7]=0,a[8]=(E+T)*z,a[9]=(x-L)*z,a[10]=(1-(_+w))*z,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=pa.set(a[0],a[1],a[2]).length();const c=pa.set(a[4],a[5],a[6]).length(),h=pa.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],Wi.copy(this);const f=1/l,m=1/c,v=1/h;return Wi.elements[0]*=f,Wi.elements[1]*=f,Wi.elements[2]*=f,Wi.elements[4]*=m,Wi.elements[5]*=m,Wi.elements[6]*=m,Wi.elements[8]*=v,Wi.elements[9]*=v,Wi.elements[10]*=v,t.setFromRotationMatrix(Wi),r.x=l,r.y=c,r.z=h,this}makePerspective(e,t,r,a,l,c,h=wr){const d=this.elements,f=2*l/(t-e),m=2*l/(r-a),v=(t+e)/(t-e),_=(r+a)/(r-a);let g,E;if(h===wr)g=-(c+l)/(c-l),E=-2*c*l/(c-l);else if(h===Uc)g=-c/(c-l),E=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=f,d[4]=0,d[8]=v,d[12]=0,d[1]=0,d[5]=m,d[9]=_,d[13]=0,d[2]=0,d[6]=0,d[10]=g,d[14]=E,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,r,a,l,c,h=wr){const d=this.elements,f=1/(t-e),m=1/(r-a),v=1/(c-l),_=(t+e)*f,g=(r+a)*m;let E,w;if(h===wr)E=(c+l)*v,w=-2*v;else if(h===Uc)E=l*v,w=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=2*f,d[4]=0,d[8]=0,d[12]=-_,d[1]=0,d[5]=2*m,d[9]=0,d[13]=-g,d[2]=0,d[6]=0,d[10]=w,d[14]=-E,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const pa=new j,Wi=new Kt,u_=new j(0,0,0),h_=new j(1,1,1),$r=new j,nc=new j,xi=new j,nm=new Kt,im=new Zo;class ar{constructor(e=0,t=0,r=0,a=ar.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],c=a[4],h=a[8],d=a[1],f=a[5],m=a[9],v=a[2],_=a[6],g=a[10];switch(t){case"XYZ":this._y=Math.asin(In(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,g),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(_,f),this._z=0);break;case"YXZ":this._x=Math.asin(-In(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,g),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(In(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,g),this._z=Math.atan2(-c,f)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-In(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,g),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-c,f));break;case"YZX":this._z=Math.asin(In(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(h,g));break;case"XZY":this._z=Math.asin(-In(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,f),this._y=Math.atan2(h,l)):(this._x=Math.atan2(-m,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return nm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nm,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return im.setFromEuler(this),this.setFromQuaternion(im,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ar.DEFAULT_ORDER="XYZ";class ig{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let d_=0;const rm=new j,ma=new Zo,xr=new Kt,ic=new j,Ao=new j,f_=new j,p_=new Zo,sm=new j(1,0,0),am=new j(0,1,0),om=new j(0,0,1),lm={type:"added"},m_={type:"removed"},ga={type:"childadded",child:null},Nh={type:"childremoved",child:null};class dn extends Ha{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d_++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const e=new j,t=new ar,r=new Zo,a=new j(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Kt},normalMatrix:{value:new Rt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ig,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.multiply(ma),this}rotateOnWorldAxis(e,t){return ma.setFromAxisAngle(e,t),this.quaternion.premultiply(ma),this}rotateX(e){return this.rotateOnAxis(sm,e)}rotateY(e){return this.rotateOnAxis(am,e)}rotateZ(e){return this.rotateOnAxis(om,e)}translateOnAxis(e,t){return rm.copy(e).applyQuaternion(this.quaternion),this.position.add(rm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sm,e)}translateY(e){return this.translateOnAxis(am,e)}translateZ(e){return this.translateOnAxis(om,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?ic.copy(e):ic.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(Ao,ic,this.up):xr.lookAt(ic,Ao,this.up),this.quaternion.setFromRotationMatrix(xr),a&&(xr.extractRotation(a.matrixWorld),ma.setFromRotationMatrix(xr),this.quaternion.premultiply(ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(lm),ga.child=e,this.dispatchEvent(ga),ga.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m_),Nh.child=e,this.dispatchEvent(Nh),Nh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(lm),ga.child=e,this.dispatchEvent(ga),ga.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,e,f_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,p_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const d=h.shapes;if(Array.isArray(d))for(let f=0,m=d.length;f<m;f++){const v=d[f];l(e.shapes,v)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let d=0,f=this.material.length;d<f;d++)h.push(l(e.materials,this.material[d]));a.material=h}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let h=0;h<this.children.length;h++)a.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let h=0;h<this.animations.length;h++){const d=this.animations[h];a.animations.push(l(e.animations,d))}}if(t){const h=c(e.geometries),d=c(e.materials),f=c(e.textures),m=c(e.images),v=c(e.shapes),_=c(e.skeletons),g=c(e.animations),E=c(e.nodes);h.length>0&&(r.geometries=h),d.length>0&&(r.materials=d),f.length>0&&(r.textures=f),m.length>0&&(r.images=m),v.length>0&&(r.shapes=v),_.length>0&&(r.skeletons=_),g.length>0&&(r.animations=g),E.length>0&&(r.nodes=E)}return r.object=a,r;function c(h){const d=[];for(const f in h){const m=h[f];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}dn.DEFAULT_UP=new j(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zi=new j,_r=new j,Uh=new j,yr=new j,va=new j,xa=new j,cm=new j,Fh=new j,zh=new j,Oh=new j,kh=new gn,Bh=new gn,Vh=new gn;class Ii{constructor(e=new j,t=new j,r=new j){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Zi.subVectors(e,t),a.cross(Zi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Zi.subVectors(a,t),_r.subVectors(r,t),Uh.subVectors(e,t);const c=Zi.dot(Zi),h=Zi.dot(_r),d=Zi.dot(Uh),f=_r.dot(_r),m=_r.dot(Uh),v=c*f-h*h;if(v===0)return l.set(0,0,0),null;const _=1/v,g=(f*d-h*m)*_,E=(c*m-h*d)*_;return l.set(1-g-E,E,g)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,r,a,l,c,h,d){return this.getBarycoord(e,t,r,a,yr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,yr.x),d.addScaledVector(c,yr.y),d.addScaledVector(h,yr.z),d)}static getInterpolatedAttribute(e,t,r,a,l,c){return kh.setScalar(0),Bh.setScalar(0),Vh.setScalar(0),kh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,r),Vh.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(kh,l.x),c.addScaledVector(Bh,l.y),c.addScaledVector(Vh,l.z),c}static isFrontFacing(e,t,r,a){return Zi.subVectors(r,t),_r.subVectors(e,t),Zi.cross(_r).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zi.subVectors(this.c,this.b),_r.subVectors(this.a,this.b),Zi.cross(_r).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ii.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ii.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return Ii.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return Ii.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ii.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let c,h;va.subVectors(a,r),xa.subVectors(l,r),Fh.subVectors(e,r);const d=va.dot(Fh),f=xa.dot(Fh);if(d<=0&&f<=0)return t.copy(r);zh.subVectors(e,a);const m=va.dot(zh),v=xa.dot(zh);if(m>=0&&v<=m)return t.copy(a);const _=d*v-m*f;if(_<=0&&d>=0&&m<=0)return c=d/(d-m),t.copy(r).addScaledVector(va,c);Oh.subVectors(e,l);const g=va.dot(Oh),E=xa.dot(Oh);if(E>=0&&g<=E)return t.copy(l);const w=g*f-d*E;if(w<=0&&f>=0&&E<=0)return h=f/(f-E),t.copy(r).addScaledVector(xa,h);const x=m*E-g*v;if(x<=0&&v-m>=0&&g-E>=0)return cm.subVectors(l,a),h=(v-m)/(v-m+(g-E)),t.copy(a).addScaledVector(cm,h);const y=1/(x+w+_);return c=w*y,h=_*y,t.copy(r).addScaledVector(va,c).addScaledVector(xa,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kr={h:0,s:0,l:0},rc={h:0,s:0,l:0};function Hh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class Qe{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Gt.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Gt.workingColorSpace){if(e=cf(e,1),t=In(t,0,1),r=In(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=Hh(c,l,e+1/3),this.g=Hh(c,l,e),this.b=Hh(c,l,e-1/3)}return Gt.toWorkingColorSpace(this,a),this}setStyle(e,t=Sn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=a[1],h=a[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){const r=rg[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rr(e.r),this.g=Rr(e.g),this.b=Rr(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return Gt.fromWorkingColorSpace(Gn.copy(this),e),Math.round(In(Gn.r*255,0,255))*65536+Math.round(In(Gn.g*255,0,255))*256+Math.round(In(Gn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.fromWorkingColorSpace(Gn.copy(this),t);const r=Gn.r,a=Gn.g,l=Gn.b,c=Math.max(r,a,l),h=Math.min(r,a,l);let d,f;const m=(h+c)/2;if(h===c)d=0,f=0;else{const v=c-h;switch(f=m<=.5?v/(c+h):v/(2-c-h),c){case r:d=(a-l)/v+(a<l?6:0);break;case a:d=(l-r)/v+2;break;case l:d=(r-a)/v+4;break}d/=6}return e.h=d,e.s=f,e.l=m,e}getRGB(e,t=Gt.workingColorSpace){return Gt.fromWorkingColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=Sn){Gt.fromWorkingColorSpace(Gn.copy(this),e);const t=Gn.r,r=Gn.g,a=Gn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(Kr),this.setHSL(Kr.h+e,Kr.s+t,Kr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Kr),e.getHSL(rc);const r=zo(Kr.h,rc.h,t),a=zo(Kr.s,rc.s,t),l=zo(Kr.l,rc.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new Qe;Qe.NAMES=rg;let g_=0;class Us extends Ha{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:g_++}),this.uuid=br(),this.name="",this.blending=Ra,this.side=Pr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ud,this.blendDst=hd,this.blendEquation=Ls,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ca,this.stencilZFail=ca,this.stencilZPass=ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Ra&&(r.blending=this.blending),this.side!==Pr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==ud&&(r.blendSrc=this.blendSrc),this.blendDst!==hd&&(r.blendDst=this.blendDst),this.blendEquation!==Ls&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Na&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ca&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ca&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ca&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const c=[];for(const h in l){const d=l[h];delete d.metadata,c.push(d)}return c}if(t){const l=a(e.textures),c=a(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Zn extends Us{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.combine=B1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wn=new j,sc=new Ge;class vn{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Yd,this.updateRanges=[],this.gpuType=sr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=ji(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Yt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),r=Yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),r=Yt(r,this.array),a=Yt(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),r=Yt(r,this.array),a=Yt(a,this.array),l=Yt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yd&&(e.usage=this.usage),e}}class sg extends vn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class ag extends vn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Vt extends vn{constructor(e,t,r){super(new Float32Array(e),t,r)}}let v_=0;const Di=new Kt,Gh=new dn,_a=new j,_i=new Ns,Co=new Ns,Dn=new j;class xn extends Ha{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q1(e)?ag:sg)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new Rt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Di.makeRotationFromQuaternion(e),this.applyMatrix4(Di),this}rotateX(e){return Di.makeRotationX(e),this.applyMatrix4(Di),this}rotateY(e){return Di.makeRotationY(e),this.applyMatrix4(Di),this}rotateZ(e){return Di.makeRotationZ(e),this.applyMatrix4(Di),this}translate(e,t,r){return Di.makeTranslation(e,t,r),this.applyMatrix4(Di),this}scale(e,t,r){return Di.makeScale(e,t,r),this.applyMatrix4(Di),this}lookAt(e){return Gh.lookAt(e),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Vt(r,3))}else{for(let r=0,a=t.count;r<a;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ns);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];_i.setFromBufferAttribute(l),this.morphTargetsRelative?(Dn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Dn),Dn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Dn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ga);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const r=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const h=t[l];Co.setFromBufferAttribute(h),this.morphTargetsRelative?(Dn.addVectors(_i.min,Co.min),_i.expandByPoint(Dn),Dn.addVectors(_i.max,Co.max),_i.expandByPoint(Dn)):(_i.expandByPoint(Co.min),_i.expandByPoint(Co.max))}_i.getCenter(r);let a=0;for(let l=0,c=e.count;l<c;l++)Dn.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(Dn));if(t)for(let l=0,c=t.length;l<c;l++){const h=t[l],d=this.morphTargetsRelative;for(let f=0,m=h.count;f<m;f++)Dn.fromBufferAttribute(h,f),d&&(_a.fromBufferAttribute(e,f),Dn.add(_a)),a=Math.max(a,r.distanceToSquared(Dn))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),h=[],d=[];for(let U=0;U<r.count;U++)h[U]=new j,d[U]=new j;const f=new j,m=new j,v=new j,_=new Ge,g=new Ge,E=new Ge,w=new j,x=new j;function y(U,b,R){f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,b),v.fromBufferAttribute(r,R),_.fromBufferAttribute(l,U),g.fromBufferAttribute(l,b),E.fromBufferAttribute(l,R),m.sub(f),v.sub(f),g.sub(_),E.sub(_);const F=1/(g.x*E.y-E.x*g.y);isFinite(F)&&(w.copy(m).multiplyScalar(E.y).addScaledVector(v,-g.y).multiplyScalar(F),x.copy(v).multiplyScalar(g.x).addScaledVector(m,-E.x).multiplyScalar(F),h[U].add(w),h[b].add(w),h[R].add(w),d[U].add(x),d[b].add(x),d[R].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let U=0,b=L.length;U<b;++U){const R=L[U],F=R.start,O=R.count;for(let V=F,Z=F+O;V<Z;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const T=new j,C=new j,G=new j,I=new j;function z(U){G.fromBufferAttribute(a,U),I.copy(G);const b=h[U];T.copy(b),T.sub(G.multiplyScalar(G.dot(b))).normalize(),C.crossVectors(I,b);const F=C.dot(d[U])<0?-1:1;c.setXYZW(U,T.x,T.y,T.z,F)}for(let U=0,b=L.length;U<b;++U){const R=L[U],F=R.start,O=R.count;for(let V=F,Z=F+O;V<Z;V+=3)z(e.getX(V+0)),z(e.getX(V+1)),z(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let _=0,g=r.count;_<g;_++)r.setXYZ(_,0,0,0);const a=new j,l=new j,c=new j,h=new j,d=new j,f=new j,m=new j,v=new j;if(e)for(let _=0,g=e.count;_<g;_+=3){const E=e.getX(_+0),w=e.getX(_+1),x=e.getX(_+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,w),c.fromBufferAttribute(t,x),m.subVectors(c,l),v.subVectors(a,l),m.cross(v),h.fromBufferAttribute(r,E),d.fromBufferAttribute(r,w),f.fromBufferAttribute(r,x),h.add(m),d.add(m),f.add(m),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(x,f.x,f.y,f.z)}else for(let _=0,g=t.count;_<g;_+=3)a.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),m.subVectors(c,l),v.subVectors(a,l),m.cross(v),r.setXYZ(_+0,m.x,m.y,m.z),r.setXYZ(_+1,m.x,m.y,m.z),r.setXYZ(_+2,m.x,m.y,m.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Dn.fromBufferAttribute(e,t),Dn.normalize(),e.setXYZ(t,Dn.x,Dn.y,Dn.z)}toNonIndexed(){function e(h,d){const f=h.array,m=h.itemSize,v=h.normalized,_=new f.constructor(d.length*m);let g=0,E=0;for(let w=0,x=d.length;w<x;w++){h.isInterleavedBufferAttribute?g=d[w]*h.data.stride+h.offset:g=d[w]*m;for(let y=0;y<m;y++)_[E++]=f[g++]}return new vn(_,m,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new xn,r=this.index.array,a=this.attributes;for(const h in a){const d=a[h],f=e(d,r);t.setAttribute(h,f)}const l=this.morphAttributes;for(const h in l){const d=[],f=l[h];for(let m=0,v=f.length;m<v;m++){const _=f[m],g=e(_,r);d.push(g)}t.morphAttributes[h]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let h=0,d=c.length;h<d;h++){const f=c[h];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const f=r[d];e.data.attributes[d]=f.toJSON(e.data)}const a={};let l=!1;for(const d in this.morphAttributes){const f=this.morphAttributes[d],m=[];for(let v=0,_=f.length;v<_;v++){const g=f[v];m.push(g.toJSON(e.data))}m.length>0&&(a[d]=m,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const f in a){const m=a[f];this.setAttribute(f,m.clone(t))}const l=e.morphAttributes;for(const f in l){const m=[],v=l[f];for(let _=0,g=v.length;_<g;_++)m.push(v[_].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let f=0,m=c.length;f<m;f++){const v=c[f];this.addGroup(v.start,v.count,v.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const um=new Kt,Ts=new ng,ac=new Ga,hm=new j,oc=new j,lc=new j,cc=new j,Wh=new j,uc=new j,dm=new j,hc=new j;class jt extends dn{constructor(e=new xn,t=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const h=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const h=this.morphTargetInfluences;if(l&&h){uc.set(0,0,0);for(let d=0,f=l.length;d<f;d++){const m=h[d],v=l[d];m!==0&&(Wh.fromBufferAttribute(v,e),c?uc.addScaledVector(Wh,m):uc.addScaledVector(Wh.sub(t),m))}t.add(uc)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),ac.copy(r.boundingSphere),ac.applyMatrix4(l),Ts.copy(e.ray).recast(e.near),!(ac.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(ac,hm)===null||Ts.origin.distanceToSquared(hm)>(e.far-e.near)**2))&&(um.copy(l).invert(),Ts.copy(e.ray).applyMatrix4(um),!(r.boundingBox!==null&&Ts.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,r){let a;const l=this.geometry,c=this.material,h=l.index,d=l.attributes.position,f=l.attributes.uv,m=l.attributes.uv1,v=l.attributes.normal,_=l.groups,g=l.drawRange;if(h!==null)if(Array.isArray(c))for(let E=0,w=_.length;E<w;E++){const x=_[E],y=c[x.materialIndex],L=Math.max(x.start,g.start),T=Math.min(h.count,Math.min(x.start+x.count,g.start+g.count));for(let C=L,G=T;C<G;C+=3){const I=h.getX(C),z=h.getX(C+1),U=h.getX(C+2);a=dc(this,y,e,r,f,m,v,I,z,U),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const E=Math.max(0,g.start),w=Math.min(h.count,g.start+g.count);for(let x=E,y=w;x<y;x+=3){const L=h.getX(x),T=h.getX(x+1),C=h.getX(x+2);a=dc(this,c,e,r,f,m,v,L,T,C),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(d!==void 0)if(Array.isArray(c))for(let E=0,w=_.length;E<w;E++){const x=_[E],y=c[x.materialIndex],L=Math.max(x.start,g.start),T=Math.min(d.count,Math.min(x.start+x.count,g.start+g.count));for(let C=L,G=T;C<G;C+=3){const I=C,z=C+1,U=C+2;a=dc(this,y,e,r,f,m,v,I,z,U),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const E=Math.max(0,g.start),w=Math.min(d.count,g.start+g.count);for(let x=E,y=w;x<y;x+=3){const L=x,T=x+1,C=x+2;a=dc(this,c,e,r,f,m,v,L,T,C),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}}function x_(s,e,t,r,a,l,c,h){let d;if(e.side===ni?d=r.intersectTriangle(c,l,a,!0,h):d=r.intersectTriangle(a,l,c,e.side===Pr,h),d===null)return null;hc.copy(h),hc.applyMatrix4(s.matrixWorld);const f=t.ray.origin.distanceTo(hc);return f<t.near||f>t.far?null:{distance:f,point:hc.clone(),object:s}}function dc(s,e,t,r,a,l,c,h,d,f){s.getVertexPosition(h,oc),s.getVertexPosition(d,lc),s.getVertexPosition(f,cc);const m=x_(s,e,t,r,oc,lc,cc,dm);if(m){const v=new j;Ii.getBarycoord(dm,oc,lc,cc,v),a&&(m.uv=Ii.getInterpolatedAttribute(a,h,d,f,v,new Ge)),l&&(m.uv1=Ii.getInterpolatedAttribute(l,h,d,f,v,new Ge)),c&&(m.normal=Ii.getInterpolatedAttribute(c,h,d,f,v,new j),m.normal.dot(r.direction)>0&&m.normal.multiplyScalar(-1));const _={a:h,b:d,c:f,normal:new j,materialIndex:0};Ii.getNormal(oc,lc,cc,_.normal),m.face=_,m.barycoord=v}return m}class jo extends xn{constructor(e=1,t=1,r=1,a=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:c};const h=this;a=Math.floor(a),l=Math.floor(l),c=Math.floor(c);const d=[],f=[],m=[],v=[];let _=0,g=0;E("z","y","x",-1,-1,r,t,e,c,l,0),E("z","y","x",1,-1,r,t,-e,c,l,1),E("x","z","y",1,1,e,r,t,a,c,2),E("x","z","y",1,-1,e,r,-t,a,c,3),E("x","y","z",1,-1,e,t,r,a,l,4),E("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(d),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(v,2));function E(w,x,y,L,T,C,G,I,z,U,b){const R=C/z,F=G/U,O=C/2,V=G/2,Z=I/2,te=z+1,Q=U+1;let oe=0,B=0;const ue=new j;for(let X=0;X<Q;X++){const k=X*F-V;for(let q=0;q<te;q++){const Ee=q*R-O;ue[w]=Ee*L,ue[x]=k*T,ue[y]=Z,f.push(ue.x,ue.y,ue.z),ue[w]=0,ue[x]=0,ue[y]=I>0?1:-1,m.push(ue.x,ue.y,ue.z),v.push(q/z),v.push(1-X/U),oe+=1}}for(let X=0;X<U;X++)for(let k=0;k<z;k++){const q=_+k+te*X,Ee=_+k+te*(X+1),Y=_+(k+1)+te*(X+1),ie=_+(k+1)+te*X;d.push(q,Ee,ie),d.push(Ee,Y,ie),B+=6}h.addGroup(g,B,b),g+=B,_+=oe}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ka(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function Kn(s){const e={};for(let t=0;t<s.length;t++){const r=ka(s[t]);for(const a in r)e[a]=r[a]}return e}function __(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function og(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}const Fc={clone:ka,merge:Kn};var y_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends Us{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y_,this.fragmentShader=M_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ka(e.uniforms),this.uniformsGroups=__(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class lg extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=wr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jr=new j,fm=new Ge,pm=new Ge;class Jn extends lg{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ho*2*Math.atan(Math.tan(Fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Jr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jr.x,Jr.y).multiplyScalar(-e/Jr.z),Jr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Jr.x,Jr.y).multiplyScalar(-e/Jr.z)}getViewSize(e,t){return this.getViewBounds(e,fm,pm),t.subVectors(pm,fm)}setViewOffset(e,t,r,a,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Fo*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,f=c.fullHeight;l+=c.offsetX*a/d,t-=c.offsetY*r/f,a*=c.width/d,r*=c.height/f}const h=this.filmOffset;h!==0&&(l+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ya=-90,Ma=1;class S_ extends dn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Jn(ya,Ma,e,t);a.layers=this.layers,this.add(a);const l=new Jn(ya,Ma,e,t);l.layers=this.layers,this.add(l);const c=new Jn(ya,Ma,e,t);c.layers=this.layers,this.add(c);const h=new Jn(ya,Ma,e,t);h.layers=this.layers,this.add(h);const d=new Jn(ya,Ma,e,t);d.layers=this.layers,this.add(d);const f=new Jn(ya,Ma,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,c,h,d]=t;for(const f of t)this.remove(f);if(e===wr)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Uc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,h,d,f,m]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,c),e.setRenderTarget(r,2,a),e.render(t,h),e.setRenderTarget(r,3,a),e.render(t,d),e.setRenderTarget(r,4,a),e.render(t,f),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(t,m),e.setRenderTarget(v,_,g),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class cg extends zn{constructor(e,t,r,a,l,c,h,d,f,m){e=e!==void 0?e:[],t=t!==void 0?t:Ua,super(e,t,r,a,l,c,h,d,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class E_ extends Ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new cg(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ei}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new jo(5,5,5),l=new on({name:"CubemapFromEquirect",uniforms:ka(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ni,blending:Tr});l.uniforms.tEquirect.value=t;const c=new jt(a,l),h=t.minFilter;return t.minFilter===ts&&(t.minFilter=ei),new S_(1,10,this).update(e,c),t.minFilter=h,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,a);e.setRenderTarget(l)}}const Zh=new j,w_=new j,T_=new Rt;class Rs{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=Zh.subVectors(r,t).cross(w_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Zh),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||T_.getNormalMatrix(e),a=this.coplanarPoint(Zh).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const As=new Ga,fc=new j;class uf{constructor(e=new Rs,t=new Rs,r=new Rs,a=new Rs,l=new Rs,c=new Rs){this.planes=[e,t,r,a,l,c]}set(e,t,r,a,l,c){const h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(r),h[3].copy(a),h[4].copy(l),h[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=wr){const r=this.planes,a=e.elements,l=a[0],c=a[1],h=a[2],d=a[3],f=a[4],m=a[5],v=a[6],_=a[7],g=a[8],E=a[9],w=a[10],x=a[11],y=a[12],L=a[13],T=a[14],C=a[15];if(r[0].setComponents(d-l,_-f,x-g,C-y).normalize(),r[1].setComponents(d+l,_+f,x+g,C+y).normalize(),r[2].setComponents(d+c,_+m,x+E,C+L).normalize(),r[3].setComponents(d-c,_-m,x-E,C-L).normalize(),r[4].setComponents(d-h,_-v,x-w,C-T).normalize(),t===wr)r[5].setComponents(d+h,_+v,x+w,C+T).normalize();else if(t===Uc)r[5].setComponents(h,v,w,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){return As.center.set(0,0,0),As.radius=.7071067811865476,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(fc.x=a.normal.x>0?e.max.x:e.min.x,fc.y=a.normal.y>0?e.max.y:e.min.y,fc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(fc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ug(){let s=null,e=!1,t=null,r=null;function a(l,c){t(l,c),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function A_(s){const e=new WeakMap;function t(h,d){const f=h.array,m=h.usage,v=f.byteLength,_=s.createBuffer();s.bindBuffer(d,_),s.bufferData(d,f,m),h.onUploadCallback();let g;if(f instanceof Float32Array)g=s.FLOAT;else if(f instanceof Uint16Array)h.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)g=s.SHORT;else if(f instanceof Uint32Array)g=s.UNSIGNED_INT;else if(f instanceof Int32Array)g=s.INT;else if(f instanceof Int8Array)g=s.BYTE;else if(f instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:_,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:v}}function r(h,d,f){const m=d.array,v=d.updateRanges;if(s.bindBuffer(f,h),v.length===0)s.bufferSubData(f,0,m);else{v.sort((g,E)=>g.start-E.start);let _=0;for(let g=1;g<v.length;g++){const E=v[_],w=v[g];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++_,v[_]=w)}v.length=_+1;for(let g=0,E=v.length;g<E;g++){const w=v[g];s.bufferSubData(f,w.start*m.BYTES_PER_ELEMENT,m,w.start,w.count)}d.clearUpdateRanges()}d.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function l(h){h.isInterleavedBufferAttribute&&(h=h.data);const d=e.get(h);d&&(s.deleteBuffer(d.buffer),e.delete(h))}function c(h,d){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const m=e.get(h);(!m||m.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const f=e.get(h);if(f===void 0)e.set(h,t(h,d));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,h,d),f.version=h.version}}return{get:a,remove:l,update:c}}class Qn extends xn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,c=t/2,h=Math.floor(r),d=Math.floor(a),f=h+1,m=d+1,v=e/h,_=t/d,g=[],E=[],w=[],x=[];for(let y=0;y<m;y++){const L=y*_-c;for(let T=0;T<f;T++){const C=T*v-l;E.push(C,-L,0),w.push(0,0,1),x.push(T/h),x.push(1-y/d)}}for(let y=0;y<d;y++)for(let L=0;L<h;L++){const T=L+f*y,C=L+f*(y+1),G=L+1+f*(y+1),I=L+1+f*y;g.push(T,C,I),g.push(C,G,I)}this.setIndex(g),this.setAttribute("position",new Vt(E,3)),this.setAttribute("normal",new Vt(w,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qn(e.width,e.height,e.widthSegments,e.heightSegments)}}var C_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b_=`#ifdef USE_ALPHAHASH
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
#endif`,R_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I_=`#ifdef USE_AOMAP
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
#endif`,N_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U_=`#ifdef USE_BATCHING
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
#endif`,F_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,O_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B_=`#ifdef USE_IRIDESCENCE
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
#endif`,V_=`#ifdef USE_BUMPMAP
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
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$_=`#define PI 3.141592653589793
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
} // validated`,K_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J_=`vec3 transformedNormal = objectNormal;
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
#endif`,Q_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ey=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ny=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iy="gl_FragColor = linearToOutputTexel( gl_FragColor );",ry=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sy=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,py=`#ifdef USE_GRADIENTMAP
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
}`,my=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xy=`uniform bool receiveShadow;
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
#endif`,_y=`#ifdef USE_ENVMAP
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
#endif`,yy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ey=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wy=`PhysicalMaterial material;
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
#endif`,Ty=`struct PhysicalMaterial {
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
}`,Ay=`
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
#endif`,Cy=`#if defined( RE_IndirectDiffuse )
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
#endif`,by=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ry=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Py=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ly=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Iy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ny=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Uy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fy=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Oy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ky=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,By=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`#ifdef USE_MORPHTARGETS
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
#endif`,Gy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qy=`#ifdef USE_NORMALMAP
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
#endif`,$y=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ky=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hM=`float getShadowMask() {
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
}`,dM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fM=`#ifdef USE_SKINNING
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
#endif`,pM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mM=`#ifdef USE_SKINNING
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
#endif`,gM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_M=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yM=`#ifdef USE_TRANSMISSION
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
#endif`,MM=`#ifdef USE_TRANSMISSION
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
#endif`,SM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const AM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,CM=`uniform sampler2D t2D;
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,RM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`#include <common>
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
}`,IM=`#if DEPTH_PACKING == 3200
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
}`,NM=`#define DISTANCE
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
}`,UM=`#define DISTANCE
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
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OM=`uniform float scale;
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
}`,kM=`uniform vec3 diffuse;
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
}`,BM=`#include <common>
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
}`,VM=`uniform vec3 diffuse;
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
}`,HM=`#define LAMBERT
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
}`,GM=`#define LAMBERT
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
}`,WM=`#define MATCAP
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
}`,ZM=`#define MATCAP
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
}`,jM=`#define NORMAL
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
}`,XM=`#define NORMAL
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
}`,YM=`#define PHONG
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
}`,qM=`#define PHONG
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
}`,$M=`#define STANDARD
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
}`,KM=`#define STANDARD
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
}`,JM=`#define TOON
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
}`,QM=`#define TOON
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
}`,e8=`uniform float size;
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
}`,t8=`uniform vec3 diffuse;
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
}`,n8=`#include <common>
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
}`,i8=`uniform vec3 color;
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
}`,r8=`uniform float rotation;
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
}`,s8=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:C_,alphahash_pars_fragment:b_,alphamap_fragment:R_,alphamap_pars_fragment:P_,alphatest_fragment:L_,alphatest_pars_fragment:D_,aomap_fragment:I_,aomap_pars_fragment:N_,batching_pars_vertex:U_,batching_vertex:F_,begin_vertex:z_,beginnormal_vertex:O_,bsdfs:k_,iridescence_fragment:B_,bumpmap_pars_fragment:V_,clipping_planes_fragment:H_,clipping_planes_pars_fragment:G_,clipping_planes_pars_vertex:W_,clipping_planes_vertex:Z_,color_fragment:j_,color_pars_fragment:X_,color_pars_vertex:Y_,color_vertex:q_,common:$_,cube_uv_reflection_fragment:K_,defaultnormal_vertex:J_,displacementmap_pars_vertex:Q_,displacementmap_vertex:ey,emissivemap_fragment:ty,emissivemap_pars_fragment:ny,colorspace_fragment:iy,colorspace_pars_fragment:ry,envmap_fragment:sy,envmap_common_pars_fragment:ay,envmap_pars_fragment:oy,envmap_pars_vertex:ly,envmap_physical_pars_fragment:_y,envmap_vertex:cy,fog_vertex:uy,fog_pars_vertex:hy,fog_fragment:dy,fog_pars_fragment:fy,gradientmap_pars_fragment:py,lightmap_pars_fragment:my,lights_lambert_fragment:gy,lights_lambert_pars_fragment:vy,lights_pars_begin:xy,lights_toon_fragment:yy,lights_toon_pars_fragment:My,lights_phong_fragment:Sy,lights_phong_pars_fragment:Ey,lights_physical_fragment:wy,lights_physical_pars_fragment:Ty,lights_fragment_begin:Ay,lights_fragment_maps:Cy,lights_fragment_end:by,logdepthbuf_fragment:Ry,logdepthbuf_pars_fragment:Py,logdepthbuf_pars_vertex:Ly,logdepthbuf_vertex:Dy,map_fragment:Iy,map_pars_fragment:Ny,map_particle_fragment:Uy,map_particle_pars_fragment:Fy,metalnessmap_fragment:zy,metalnessmap_pars_fragment:Oy,morphinstance_vertex:ky,morphcolor_vertex:By,morphnormal_vertex:Vy,morphtarget_pars_vertex:Hy,morphtarget_vertex:Gy,normal_fragment_begin:Wy,normal_fragment_maps:Zy,normal_pars_fragment:jy,normal_pars_vertex:Xy,normal_vertex:Yy,normalmap_pars_fragment:qy,clearcoat_normal_fragment_begin:$y,clearcoat_normal_fragment_maps:Ky,clearcoat_pars_fragment:Jy,iridescence_pars_fragment:Qy,opaque_fragment:eM,packing:tM,premultiplied_alpha_fragment:nM,project_vertex:iM,dithering_fragment:rM,dithering_pars_fragment:sM,roughnessmap_fragment:aM,roughnessmap_pars_fragment:oM,shadowmap_pars_fragment:lM,shadowmap_pars_vertex:cM,shadowmap_vertex:uM,shadowmask_pars_fragment:hM,skinbase_vertex:dM,skinning_pars_vertex:fM,skinning_vertex:pM,skinnormal_vertex:mM,specularmap_fragment:gM,specularmap_pars_fragment:vM,tonemapping_fragment:xM,tonemapping_pars_fragment:_M,transmission_fragment:yM,transmission_pars_fragment:MM,uv_pars_fragment:SM,uv_pars_vertex:EM,uv_vertex:wM,worldpos_vertex:TM,background_vert:AM,background_frag:CM,backgroundCube_vert:bM,backgroundCube_frag:RM,cube_vert:PM,cube_frag:LM,depth_vert:DM,depth_frag:IM,distanceRGBA_vert:NM,distanceRGBA_frag:UM,equirect_vert:FM,equirect_frag:zM,linedashed_vert:OM,linedashed_frag:kM,meshbasic_vert:BM,meshbasic_frag:VM,meshlambert_vert:HM,meshlambert_frag:GM,meshmatcap_vert:WM,meshmatcap_frag:ZM,meshnormal_vert:jM,meshnormal_frag:XM,meshphong_vert:YM,meshphong_frag:qM,meshphysical_vert:$M,meshphysical_frag:KM,meshtoon_vert:JM,meshtoon_frag:QM,points_vert:e8,points_frag:t8,shadow_vert:n8,shadow_frag:i8,sprite_vert:r8,sprite_frag:s8},Ke={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},rr={basic:{uniforms:Kn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:Kn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:Kn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:Kn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:Kn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new Qe(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:Kn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:Kn([Ke.points,Ke.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:Kn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:Kn([Ke.common,Ke.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:Kn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:Kn([Ke.sprite,Ke.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:Kn([Ke.common,Ke.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:Kn([Ke.lights,Ke.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};rr.physical={uniforms:Kn([rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};const pc={r:0,b:0,g:0},Cs=new ar,a8=new Kt;function o8(s,e,t,r,a,l,c){const h=new Qe(0);let d=l===!0?0:1,f,m,v=null,_=0,g=null;function E(L){let T=L.isScene===!0?L.background:null;return T&&T.isTexture&&(T=(L.backgroundBlurriness>0?t:e).get(T)),T}function w(L){let T=!1;const C=E(L);C===null?y(h,d):C&&C.isColor&&(y(C,1),T=!0);const G=s.xr.getEnvironmentBlendMode();G==="additive"?r.buffers.color.setClear(0,0,0,1,c):G==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(s.autoClear||T)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(L,T){const C=E(T);C&&(C.isCubeTexture||C.mapping===Bc)?(m===void 0&&(m=new jt(new jo(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:ka(rr.backgroundCube.uniforms),vertexShader:rr.backgroundCube.vertexShader,fragmentShader:rr.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(G,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(m)),Cs.copy(T.backgroundRotation),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),m.material.uniforms.envMap.value=C,m.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(a8.makeRotationFromEuler(Cs)),m.material.toneMapped=Gt.getTransfer(C.colorSpace)!==$t,(v!==C||_!==C.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,v=C,_=C.version,g=s.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null)):C&&C.isTexture&&(f===void 0&&(f=new jt(new Qn(2,2),new on({name:"BackgroundMaterial",uniforms:ka(rr.background.uniforms),vertexShader:rr.background.vertexShader,fragmentShader:rr.background.fragmentShader,side:Pr,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(f)),f.material.uniforms.t2D.value=C,f.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,f.material.toneMapped=Gt.getTransfer(C.colorSpace)!==$t,C.matrixAutoUpdate===!0&&C.updateMatrix(),f.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||_!==C.version||g!==s.toneMapping)&&(f.material.needsUpdate=!0,v=C,_=C.version,g=s.toneMapping),f.layers.enableAll(),L.unshift(f,f.geometry,f.material,0,0,null))}function y(L,T){L.getRGB(pc,og(s)),r.buffers.color.setClear(pc.r,pc.g,pc.b,T,c)}return{getClearColor:function(){return h},setClearColor:function(L,T=1){h.set(L),d=T,y(h,d)},getClearAlpha:function(){return d},setClearAlpha:function(L){d=L,y(h,d)},render:w,addToRenderList:x}}function l8(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=_(null);let l=a,c=!1;function h(R,F,O,V,Z){let te=!1;const Q=v(V,O,F);l!==Q&&(l=Q,f(l.object)),te=g(R,V,O,Z),te&&E(R,V,O,Z),Z!==null&&e.update(Z,s.ELEMENT_ARRAY_BUFFER),(te||c)&&(c=!1,C(R,F,O,V),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function d(){return s.createVertexArray()}function f(R){return s.bindVertexArray(R)}function m(R){return s.deleteVertexArray(R)}function v(R,F,O){const V=O.wireframe===!0;let Z=r[R.id];Z===void 0&&(Z={},r[R.id]=Z);let te=Z[F.id];te===void 0&&(te={},Z[F.id]=te);let Q=te[V];return Q===void 0&&(Q=_(d()),te[V]=Q),Q}function _(R){const F=[],O=[],V=[];for(let Z=0;Z<t;Z++)F[Z]=0,O[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:O,attributeDivisors:V,object:R,attributes:{},index:null}}function g(R,F,O,V){const Z=l.attributes,te=F.attributes;let Q=0;const oe=O.getAttributes();for(const B in oe)if(oe[B].location>=0){const X=Z[B];let k=te[B];if(k===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(k=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(k=R.instanceColor)),X===void 0||X.attribute!==k||k&&X.data!==k.data)return!0;Q++}return l.attributesNum!==Q||l.index!==V}function E(R,F,O,V){const Z={},te=F.attributes;let Q=0;const oe=O.getAttributes();for(const B in oe)if(oe[B].location>=0){let X=te[B];X===void 0&&(B==="instanceMatrix"&&R.instanceMatrix&&(X=R.instanceMatrix),B==="instanceColor"&&R.instanceColor&&(X=R.instanceColor));const k={};k.attribute=X,X&&X.data&&(k.data=X.data),Z[B]=k,Q++}l.attributes=Z,l.attributesNum=Q,l.index=V}function w(){const R=l.newAttributes;for(let F=0,O=R.length;F<O;F++)R[F]=0}function x(R){y(R,0)}function y(R,F){const O=l.newAttributes,V=l.enabledAttributes,Z=l.attributeDivisors;O[R]=1,V[R]===0&&(s.enableVertexAttribArray(R),V[R]=1),Z[R]!==F&&(s.vertexAttribDivisor(R,F),Z[R]=F)}function L(){const R=l.newAttributes,F=l.enabledAttributes;for(let O=0,V=F.length;O<V;O++)F[O]!==R[O]&&(s.disableVertexAttribArray(O),F[O]=0)}function T(R,F,O,V,Z,te,Q){Q===!0?s.vertexAttribIPointer(R,F,O,Z,te):s.vertexAttribPointer(R,F,O,V,Z,te)}function C(R,F,O,V){w();const Z=V.attributes,te=O.getAttributes(),Q=F.defaultAttributeValues;for(const oe in te){const B=te[oe];if(B.location>=0){let ue=Z[oe];if(ue===void 0&&(oe==="instanceMatrix"&&R.instanceMatrix&&(ue=R.instanceMatrix),oe==="instanceColor"&&R.instanceColor&&(ue=R.instanceColor)),ue!==void 0){const X=ue.normalized,k=ue.itemSize,q=e.get(ue);if(q===void 0)continue;const Ee=q.buffer,Y=q.type,ie=q.bytesPerElement,ge=Y===s.INT||Y===s.UNSIGNED_INT||ue.gpuType===tf;if(ue.isInterleavedBufferAttribute){const re=ue.data,K=re.stride,de=ue.offset;if(re.isInstancedInterleavedBuffer){for(let he=0;he<B.locationSize;he++)y(B.location+he,re.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let he=0;he<B.locationSize;he++)x(B.location+he);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let he=0;he<B.locationSize;he++)T(B.location+he,k/B.locationSize,Y,X,K*ie,(de+k/B.locationSize*he)*ie,ge)}else{if(ue.isInstancedBufferAttribute){for(let re=0;re<B.locationSize;re++)y(B.location+re,ue.meshPerAttribute);R.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let re=0;re<B.locationSize;re++)x(B.location+re);s.bindBuffer(s.ARRAY_BUFFER,Ee);for(let re=0;re<B.locationSize;re++)T(B.location+re,k/B.locationSize,Y,X,k*ie,k/B.locationSize*re*ie,ge)}}else if(Q!==void 0){const X=Q[oe];if(X!==void 0)switch(X.length){case 2:s.vertexAttrib2fv(B.location,X);break;case 3:s.vertexAttrib3fv(B.location,X);break;case 4:s.vertexAttrib4fv(B.location,X);break;default:s.vertexAttrib1fv(B.location,X)}}}}L()}function G(){U();for(const R in r){const F=r[R];for(const O in F){const V=F[O];for(const Z in V)m(V[Z].object),delete V[Z];delete F[O]}delete r[R]}}function I(R){if(r[R.id]===void 0)return;const F=r[R.id];for(const O in F){const V=F[O];for(const Z in V)m(V[Z].object),delete V[Z];delete F[O]}delete r[R.id]}function z(R){for(const F in r){const O=r[F];if(O[R.id]===void 0)continue;const V=O[R.id];for(const Z in V)m(V[Z].object),delete V[Z];delete O[R.id]}}function U(){b(),c=!0,l!==a&&(l=a,f(l.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:h,reset:U,resetDefaultState:b,dispose:G,releaseStatesOfGeometry:I,releaseStatesOfProgram:z,initAttributes:w,enableAttribute:x,disableUnusedAttributes:L}}function c8(s,e,t){let r;function a(f){r=f}function l(f,m){s.drawArrays(r,f,m),t.update(m,r,1)}function c(f,m,v){v!==0&&(s.drawArraysInstanced(r,f,m,v),t.update(m,r,v))}function h(f,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,m,0,v);let g=0;for(let E=0;E<v;E++)g+=m[E];t.update(g,r,1)}function d(f,m,v,_){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let E=0;E<f.length;E++)c(f[E],m[E],_[E]);else{g.multiDrawArraysInstancedWEBGL(r,f,0,m,0,_,0,v);let E=0;for(let w=0;w<v;w++)E+=m[w]*_[w];t.update(E,r,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function u8(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(z){return!(z!==Ni&&r.convert(z)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const U=z===Cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Lr&&r.convert(z)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==sr&&!U)}function d(z){if(z==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const m=d(f);m!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);const v=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),G=E>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:v,reverseDepthBuffer:_,maxTextures:g,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:L,maxVaryings:T,maxFragmentUniforms:C,vertexTextures:G,maxSamples:I}}function h8(s){const e=this;let t=null,r=0,a=!1,l=!1;const c=new Rs,h=new Rt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const g=v.length!==0||_||r!==0||a;return a=_,r=v.length,g},this.beginShadows=function(){l=!0,m(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,_){t=m(v,_,0)},this.setState=function(v,_,g){const E=v.clippingPlanes,w=v.clipIntersection,x=v.clipShadows,y=s.get(v);if(!a||E===null||E.length===0||l&&!x)l?m(null):f();else{const L=l?0:r,T=L*4;let C=y.clippingState||null;d.value=C,C=m(E,_,T,g);for(let G=0;G!==T;++G)C[G]=t[G];y.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=L}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function m(v,_,g,E){const w=v!==null?v.length:0;let x=null;if(w!==0){if(x=d.value,E!==!0||x===null){const y=g+w*4,L=_.matrixWorldInverse;h.getNormalMatrix(L),(x===null||x.length<y)&&(x=new Float32Array(y));for(let T=0,C=g;T!==w;++T,C+=4)c.copy(v[T]).applyMatrix4(L,h),c.normal.toArray(x,C),x[C+3]=c.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}function d8(s){let e=new WeakMap;function t(c,h){return h===_d?c.mapping=Ua:h===yd&&(c.mapping=Fa),c}function r(c){if(c&&c.isTexture){const h=c.mapping;if(h===_d||h===yd)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const f=new E_(d.height);return f.fromEquirectangularTexture(s,c),e.set(c,f),c.addEventListener("dispose",a),t(f.texture,c.mapping)}else return null}}return c}function a(c){const h=c.target;h.removeEventListener("dispose",a);const d=e.get(h);d!==void 0&&(e.delete(h),d.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class Hc extends lg{constructor(e=-1,t=1,r=1,a=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,c=r+e,h=a+t,d=a-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,c=l+f*this.view.width,h-=m*this.view.offsetY,d=h-m*this.view.height}this.projectionMatrix.makeOrthographic(l,c,h,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ba=4,mm=[.125,.215,.35,.446,.526,.582],Ds=20,jh=new Hc,gm=new Qe;let Xh=null,Yh=0,qh=0,$h=!1;const Ps=(1+Math.sqrt(5))/2,Sa=1/Ps,vm=[new j(-Ps,Sa,0),new j(Ps,Sa,0),new j(-Sa,0,Ps),new j(Sa,0,Ps),new j(0,Ps,-Sa),new j(0,Ps,Sa),new j(-1,1,-1),new j(1,1,-1),new j(-1,1,1),new j(1,1,1)];class xm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){Xh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ym(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xh,Yh,qh),this._renderer.xr.enabled=$h,e.scissorTest=!1,mc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ua||e.mapping===Fa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),qh=this._renderer.getActiveMipmapLevel(),$h=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ei,minFilter:ei,generateMipmaps:!1,type:Cr,format:Ni,colorSpace:Va,depthBuffer:!1},a=_m(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_m(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f8(l)),this._blurMaterial=p8(l,e,t)}return a}_compileMaterial(e){const t=new jt(this._lodPlanes[0],e);this._renderer.compile(t,jh)}_sceneToCubeUV(e,t,r,a){const h=new Jn(90,1,t,r),d=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],m=this._renderer,v=m.autoClear,_=m.toneMapping;m.getClearColor(gm),m.toneMapping=ns,m.autoClear=!1;const g=new Zn({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),E=new jt(new jo,g);let w=!1;const x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,w=!0):(g.color.copy(gm),w=!0);for(let y=0;y<6;y++){const L=y%3;L===0?(h.up.set(0,d[y],0),h.lookAt(f[y],0,0)):L===1?(h.up.set(0,0,d[y]),h.lookAt(0,f[y],0)):(h.up.set(0,d[y],0),h.lookAt(0,0,f[y]));const T=this._cubeSize;mc(a,L*T,y>2?T:0,T,T),m.setRenderTarget(a),w&&m.render(E,h),m.render(e,h)}E.geometry.dispose(),E.material.dispose(),m.toneMapping=_,m.autoClear=v,e.background=x}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Ua||e.mapping===Fa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ym());const l=a?this._cubemapMaterial:this._equirectMaterial,c=new jt(this._lodPlanes[0],l),h=l.uniforms;h.envMap.value=e;const d=this._cubeSize;mc(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(c,jh)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),h=vm[(a-l-1)%vm.length];this._blur(e,l-1,l,c,h)}t.autoClear=r}_blur(e,t,r,a,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,a,"latitudinal",l),this._halfBlur(c,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,c,h){const d=this._renderer,f=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const m=3,v=new jt(this._lodPlanes[a],f),_=f.uniforms,g=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*g):2*Math.PI/(2*Ds-1),w=l/E,x=isFinite(l)?1+Math.floor(m*w):Ds;x>Ds&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Ds}`);const y=[];let L=0;for(let z=0;z<Ds;++z){const U=z/w,b=Math.exp(-U*U/2);y.push(b),z===0?L+=b:z<x&&(L+=2*b)}for(let z=0;z<y.length;z++)y[z]=y[z]/L;_.envMap.value=e.texture,_.samples.value=x,_.weights.value=y,_.latitudinal.value=c==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:T}=this;_.dTheta.value=E,_.mipInt.value=T-r;const C=this._sizeLods[a],G=3*C*(a>T-ba?a-T+ba:0),I=4*(this._cubeSize-C);mc(t,G,I,3*C,2*C),d.setRenderTarget(t),d.render(v,jh)}}function f8(s){const e=[],t=[],r=[];let a=s;const l=s-ba+1+mm.length;for(let c=0;c<l;c++){const h=Math.pow(2,a);t.push(h);let d=1/h;c>s-ba?d=mm[c-s+ba-1]:c===0&&(d=0),r.push(d);const f=1/(h-2),m=-f,v=1+f,_=[m,m,v,m,v,v,m,m,v,v,m,v],g=6,E=6,w=3,x=2,y=1,L=new Float32Array(w*E*g),T=new Float32Array(x*E*g),C=new Float32Array(y*E*g);for(let I=0;I<g;I++){const z=I%3*2/3-1,U=I>2?0:-1,b=[z,U,0,z+2/3,U,0,z+2/3,U+1,0,z,U,0,z+2/3,U+1,0,z,U+1,0];L.set(b,w*E*I),T.set(_,x*E*I);const R=[I,I,I,I,I,I];C.set(R,y*E*I)}const G=new xn;G.setAttribute("position",new vn(L,w)),G.setAttribute("uv",new vn(T,x)),G.setAttribute("faceIndex",new vn(C,y)),e.push(G),a>ba&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function _m(s,e,t){const r=new Ui(s,e,t);return r.texture.mapping=Bc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function mc(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function p8(s,e,t){const r=new Float32Array(Ds),a=new j(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function ym(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hf(),fragmentShader:`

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
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function Mm(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Tr,depthTest:!1,depthWrite:!1})}function hf(){return`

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
	`}function m8(s){let e=new WeakMap,t=null;function r(h){if(h&&h.isTexture){const d=h.mapping,f=d===_d||d===yd,m=d===Ua||d===Fa;if(f||m){let v=e.get(h);const _=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return t===null&&(t=new xm(s)),v=f?t.fromEquirectangular(h,v):t.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),v.texture;if(v!==void 0)return v.texture;{const g=h.image;return f&&g&&g.height>0||m&&g&&a(g)?(t===null&&(t=new xm(s)),v=f?t.fromEquirectangular(h):t.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,e.set(h,v),h.addEventListener("dispose",l),v.texture):null}}}return h}function a(h){let d=0;const f=6;for(let m=0;m<f;m++)h[m]!==void 0&&d++;return d===f}function l(h){const d=h.target;d.removeEventListener("dispose",l);const f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function g8(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&No("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function v8(s,e,t,r){const a={},l=new WeakMap;function c(v){const _=v.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);for(const E in _.morphAttributes){const w=_.morphAttributes[E];for(let x=0,y=w.length;x<y;x++)e.remove(w[x])}_.removeEventListener("dispose",c),delete a[_.id];const g=l.get(_);g&&(e.remove(g),l.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function h(v,_){return a[_.id]===!0||(_.addEventListener("dispose",c),a[_.id]=!0,t.memory.geometries++),_}function d(v){const _=v.attributes;for(const E in _)e.update(_[E],s.ARRAY_BUFFER);const g=v.morphAttributes;for(const E in g){const w=g[E];for(let x=0,y=w.length;x<y;x++)e.update(w[x],s.ARRAY_BUFFER)}}function f(v){const _=[],g=v.index,E=v.attributes.position;let w=0;if(g!==null){const L=g.array;w=g.version;for(let T=0,C=L.length;T<C;T+=3){const G=L[T+0],I=L[T+1],z=L[T+2];_.push(G,I,I,z,z,G)}}else if(E!==void 0){const L=E.array;w=E.version;for(let T=0,C=L.length/3-1;T<C;T+=3){const G=T+0,I=T+1,z=T+2;_.push(G,I,I,z,z,G)}}else return;const x=new(Q1(_)?ag:sg)(_,1);x.version=w;const y=l.get(v);y&&e.remove(y),l.set(v,x)}function m(v){const _=l.get(v);if(_){const g=v.index;g!==null&&_.version<g.version&&f(v)}else f(v);return l.get(v)}return{get:h,update:d,getWireframeAttribute:m}}function x8(s,e,t){let r;function a(_){r=_}let l,c;function h(_){l=_.type,c=_.bytesPerElement}function d(_,g){s.drawElements(r,g,l,_*c),t.update(g,r,1)}function f(_,g,E){E!==0&&(s.drawElementsInstanced(r,g,l,_*c,E),t.update(g,r,E))}function m(_,g,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,l,_,0,E);let x=0;for(let y=0;y<E;y++)x+=g[y];t.update(x,r,1)}function v(_,g,E,w){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<_.length;y++)f(_[y]/c,g[y],w[y]);else{x.multiDrawElementsInstancedWEBGL(r,g,0,l,_,0,w,0,E);let y=0;for(let L=0;L<E;L++)y+=g[L]*w[L];t.update(y,r,1)}}this.setMode=a,this.setIndex=h,this.render=d,this.renderInstances=f,this.renderMultiDraw=m,this.renderMultiDrawInstances=v}function _8(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,h){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=h*(l/3);break;case s.LINES:t.lines+=h*(l/2);break;case s.LINE_STRIP:t.lines+=h*(l-1);break;case s.LINE_LOOP:t.lines+=h*l;break;case s.POINTS:t.points+=h*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function y8(s,e,t){const r=new WeakMap,a=new gn;function l(c,h,d){const f=c.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=m!==void 0?m.length:0;let _=r.get(h);if(_===void 0||_.count!==v){let R=function(){U.dispose(),r.delete(h),h.removeEventListener("dispose",R)};var g=R;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,x=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],L=h.morphAttributes.normal||[],T=h.morphAttributes.color||[];let C=0;E===!0&&(C=1),w===!0&&(C=2),x===!0&&(C=3);let G=h.attributes.position.count*C,I=1;G>e.maxTextureSize&&(I=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const z=new Float32Array(G*I*4*v),U=new tg(z,G,I,v);U.type=sr,U.needsUpdate=!0;const b=C*4;for(let F=0;F<v;F++){const O=y[F],V=L[F],Z=T[F],te=G*I*4*F;for(let Q=0;Q<O.count;Q++){const oe=Q*b;E===!0&&(a.fromBufferAttribute(O,Q),z[te+oe+0]=a.x,z[te+oe+1]=a.y,z[te+oe+2]=a.z,z[te+oe+3]=0),w===!0&&(a.fromBufferAttribute(V,Q),z[te+oe+4]=a.x,z[te+oe+5]=a.y,z[te+oe+6]=a.z,z[te+oe+7]=0),x===!0&&(a.fromBufferAttribute(Z,Q),z[te+oe+8]=a.x,z[te+oe+9]=a.y,z[te+oe+10]=a.z,z[te+oe+11]=Z.itemSize===4?a.w:1)}}_={count:v,texture:U,size:new Ge(G,I)},r.set(h,_),h.addEventListener("dispose",R)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let E=0;for(let x=0;x<f.length;x++)E+=f[x];const w=h.morphTargetsRelative?1:1-E;d.getUniforms().setValue(s,"morphTargetBaseInfluence",w),d.getUniforms().setValue(s,"morphTargetInfluences",f)}d.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:l}}function M8(s,e,t,r){let a=new WeakMap;function l(d){const f=r.render.frame,m=d.geometry,v=e.get(d,m);if(a.get(v)!==f&&(e.update(v),a.set(v,f)),d.isInstancedMesh&&(d.hasEventListener("dispose",h)===!1&&d.addEventListener("dispose",h),a.get(d)!==f&&(t.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,s.ARRAY_BUFFER),a.set(d,f))),d.isSkinnedMesh){const _=d.skeleton;a.get(_)!==f&&(_.update(),a.set(_,f))}return v}function c(){a=new WeakMap}function h(d){const f=d.target;f.removeEventListener("dispose",h),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:l,dispose:c}}class hg extends zn{constructor(e,t,r,a,l,c,h,d,f,m=Pa){if(m!==Pa&&m!==Oa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&m===Pa&&(r=Is),r===void 0&&m===Oa&&(r=za),super(null,a,l,c,h,d,m,r,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=h!==void 0?h:yi,this.minFilter=d!==void 0?d:yi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const dg=new zn,Sm=new hg(1,1),fg=new tg,pg=new l_,mg=new cg,Em=[],wm=[],Tm=new Float32Array(16),Am=new Float32Array(9),Cm=new Float32Array(4);function Wa(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=Em[a];if(l===void 0&&(l=new Float32Array(a),Em[a]=l),e!==0){r.toArray(l,0);for(let c=1,h=0;c!==e;++c)h+=t,s[c].toArray(l,h)}return l}function Cn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function bn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Gc(s,e){let t=wm[e];t===void 0&&(t=new Int32Array(e),wm[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function S8(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function E8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2fv(this.addr,e),bn(t,e)}}function w8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;s.uniform3fv(this.addr,e),bn(t,e)}}function T8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4fv(this.addr,e),bn(t,e)}}function A8(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Cn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(Cn(t,r))return;Cm.set(r),s.uniformMatrix2fv(this.addr,!1,Cm),bn(t,r)}}function C8(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Cn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(Cn(t,r))return;Am.set(r),s.uniformMatrix3fv(this.addr,!1,Am),bn(t,r)}}function b8(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(Cn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(Cn(t,r))return;Tm.set(r),s.uniformMatrix4fv(this.addr,!1,Tm),bn(t,r)}}function R8(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function P8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2iv(this.addr,e),bn(t,e)}}function L8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;s.uniform3iv(this.addr,e),bn(t,e)}}function D8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4iv(this.addr,e),bn(t,e)}}function I8(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function N8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;s.uniform2uiv(this.addr,e),bn(t,e)}}function U8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;s.uniform3uiv(this.addr,e),bn(t,e)}}function F8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;s.uniform4uiv(this.addr,e),bn(t,e)}}function z8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(Sm.compareFunction=J1,l=Sm):l=dg,t.setTexture2D(e||l,a)}function O8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||pg,a)}function k8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||mg,a)}function B8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||fg,a)}function V8(s){switch(s){case 5126:return S8;case 35664:return E8;case 35665:return w8;case 35666:return T8;case 35674:return A8;case 35675:return C8;case 35676:return b8;case 5124:case 35670:return R8;case 35667:case 35671:return P8;case 35668:case 35672:return L8;case 35669:case 35673:return D8;case 5125:return I8;case 36294:return N8;case 36295:return U8;case 36296:return F8;case 35678:case 36198:case 36298:case 36306:case 35682:return z8;case 35679:case 36299:case 36307:return O8;case 35680:case 36300:case 36308:case 36293:return k8;case 36289:case 36303:case 36311:case 36292:return B8}}function H8(s,e){s.uniform1fv(this.addr,e)}function G8(s,e){const t=Wa(e,this.size,2);s.uniform2fv(this.addr,t)}function W8(s,e){const t=Wa(e,this.size,3);s.uniform3fv(this.addr,t)}function Z8(s,e){const t=Wa(e,this.size,4);s.uniform4fv(this.addr,t)}function j8(s,e){const t=Wa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function X8(s,e){const t=Wa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Y8(s,e){const t=Wa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function q8(s,e){s.uniform1iv(this.addr,e)}function $8(s,e){s.uniform2iv(this.addr,e)}function K8(s,e){s.uniform3iv(this.addr,e)}function J8(s,e){s.uniform4iv(this.addr,e)}function Q8(s,e){s.uniform1uiv(this.addr,e)}function e3(s,e){s.uniform2uiv(this.addr,e)}function t3(s,e){s.uniform3uiv(this.addr,e)}function n3(s,e){s.uniform4uiv(this.addr,e)}function i3(s,e,t){const r=this.cache,a=e.length,l=Gc(t,a);Cn(r,l)||(s.uniform1iv(this.addr,l),bn(r,l));for(let c=0;c!==a;++c)t.setTexture2D(e[c]||dg,l[c])}function r3(s,e,t){const r=this.cache,a=e.length,l=Gc(t,a);Cn(r,l)||(s.uniform1iv(this.addr,l),bn(r,l));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||pg,l[c])}function s3(s,e,t){const r=this.cache,a=e.length,l=Gc(t,a);Cn(r,l)||(s.uniform1iv(this.addr,l),bn(r,l));for(let c=0;c!==a;++c)t.setTextureCube(e[c]||mg,l[c])}function a3(s,e,t){const r=this.cache,a=e.length,l=Gc(t,a);Cn(r,l)||(s.uniform1iv(this.addr,l),bn(r,l));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||fg,l[c])}function o3(s){switch(s){case 5126:return H8;case 35664:return G8;case 35665:return W8;case 35666:return Z8;case 35674:return j8;case 35675:return X8;case 35676:return Y8;case 5124:case 35670:return q8;case 35667:case 35671:return $8;case 35668:case 35672:return K8;case 35669:case 35673:return J8;case 5125:return Q8;case 36294:return e3;case 36295:return t3;case 36296:return n3;case 35678:case 36198:case 36298:case 36306:case 35682:return i3;case 35679:case 36299:case 36307:return r3;case 35680:case 36300:case 36308:case 36293:return s3;case 36289:case 36303:case 36311:case 36292:return a3}}class l3{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=V8(t.type)}}class c3{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o3(t.type)}}class u3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,c=a.length;l!==c;++l){const h=a[l];h.setValue(e,t[h.id],r)}}}const Kh=/(\w+)(\])?(\[|\.)?/g;function bm(s,e){s.seq.push(e),s.map[e.id]=e}function h3(s,e,t){const r=s.name,a=r.length;for(Kh.lastIndex=0;;){const l=Kh.exec(r),c=Kh.lastIndex;let h=l[1];const d=l[2]==="]",f=l[3];if(d&&(h=h|0),f===void 0||f==="["&&c+2===a){bm(t,f===void 0?new l3(h,s,e):new c3(h,s,e));break}else{let v=t.map[h];v===void 0&&(v=new u3(h),bm(t,v)),t=v}}}class Lc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);h3(l,c,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,c=t.length;l!==c;++l){const h=t[l],d=r[h.id];d.needsUpdate!==!1&&h.setValue(e,d.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const c=e[a];c.id in t&&r.push(c)}return r}}function Rm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const d3=37297;let f3=0;function p3(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=a;c<l;c++){const h=c+1;r.push(`${h===e?">":" "} ${h}: ${t[c]}`)}return r.join(`
`)}const Pm=new Rt;function m3(s){Gt._getMatrix(Pm,Gt.workingColorSpace,s);const e=`mat3( ${Pm.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(s)){case Vc:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Lm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+p3(s.getShaderSource(e),c)}else return a}function g3(s,e){const t=m3(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function v3(s,e){let t;switch(e){case Mx:t="Linear";break;case Sx:t="Reinhard";break;case Ex:t="Cineon";break;case kc:t="ACESFilmic";break;case Tx:t="AgX";break;case Ax:t="Neutral";break;case wx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gc=new j;function x3(){Gt.getLuminanceCoefficients(gc);const s=gc.x.toFixed(4),e=gc.y.toFixed(4),t=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _3(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function y3(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function M3(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),c=l.name;let h=1;l.type===s.FLOAT_MAT2&&(h=2),l.type===s.FLOAT_MAT3&&(h=3),l.type===s.FLOAT_MAT4&&(h=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:h}}return t}function Uo(s){return s!==""}function Dm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Im(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const S3=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(s){return s.replace(S3,w3)}const E3=new Map;function w3(s,e){let t=Pt[e];if(t===void 0){const r=E3.get(e);if(r!==void 0)t=Pt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return qd(t)}const T3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nm(s){return s.replace(T3,A3)}function A3(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Um(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function C3(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===k1?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===ex?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Mr&&(e="SHADOWMAP_TYPE_VSM"),e}function b3(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ua:case Fa:e="ENVMAP_TYPE_CUBE";break;case Bc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R3(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Fa:e="ENVMAP_MODE_REFRACTION";break}return e}function P3(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case B1:e="ENVMAP_BLENDING_MULTIPLY";break;case _x:e="ENVMAP_BLENDING_MIX";break;case yx:e="ENVMAP_BLENDING_ADD";break}return e}function L3(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function D3(s,e,t,r){const a=s.getContext(),l=t.defines;let c=t.vertexShader,h=t.fragmentShader;const d=C3(t),f=b3(t),m=R3(t),v=P3(t),_=L3(t),g=_3(t),E=y3(l),w=a.createProgram();let x,y,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Uo).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Uo).join(`
`),y.length>0&&(y+=`
`)):(x=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),y=[Um(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ns?"#define TONE_MAPPING":"",t.toneMapping!==ns?Pt.tonemapping_pars_fragment:"",t.toneMapping!==ns?v3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,g3("linearToOutputTexel",t.outputColorSpace),x3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),c=qd(c),c=Dm(c,t),c=Im(c,t),h=qd(h),h=Dm(h,t),h=Im(h,t),c=Nm(c),h=Nm(h),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",t.glslVersion===Xp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const T=L+x+c,C=L+y+h,G=Rm(a,a.VERTEX_SHADER,T),I=Rm(a,a.FRAGMENT_SHADER,C);a.attachShader(w,G),a.attachShader(w,I),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function z(F){if(s.debug.checkShaderErrors){const O=a.getProgramInfoLog(w).trim(),V=a.getShaderInfoLog(G).trim(),Z=a.getShaderInfoLog(I).trim();let te=!0,Q=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(te=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,G,I);else{const oe=Lm(a,G,"vertex"),B=Lm(a,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+O+`
`+oe+`
`+B)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(V===""||Z==="")&&(Q=!1);Q&&(F.diagnostics={runnable:te,programLog:O,vertexShader:{log:V,prefix:x},fragmentShader:{log:Z,prefix:y}})}a.deleteShader(G),a.deleteShader(I),U=new Lc(a,w),b=M3(a,w)}let U;this.getUniforms=function(){return U===void 0&&z(this),U};let b;this.getAttributes=function(){return b===void 0&&z(this),b};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=a.getProgramParameter(w,d3)),R},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=f3++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=G,this.fragmentShader=I,this}let I3=0;class N3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(a)===!1&&(c.add(a),a.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new U3(e),t.set(e,r)),r}}class U3{constructor(e){this.id=I3++,this.code=e,this.usedTimes=0}}function F3(s,e,t,r,a,l,c){const h=new ig,d=new N3,f=new Set,m=[],v=a.logarithmicDepthBuffer,_=a.vertexTextures;let g=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(b){return f.add(b),b===0?"uv":`uv${b}`}function x(b,R,F,O,V){const Z=O.fog,te=V.geometry,Q=b.isMeshStandardMaterial?O.environment:null,oe=(b.isMeshStandardMaterial?t:e).get(b.envMap||Q),B=oe&&oe.mapping===Bc?oe.image.height:null,ue=E[b.type];b.precision!==null&&(g=a.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const X=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,k=X!==void 0?X.length:0;let q=0;te.morphAttributes.position!==void 0&&(q=1),te.morphAttributes.normal!==void 0&&(q=2),te.morphAttributes.color!==void 0&&(q=3);let Ee,Y,ie,ge;if(ue){const st=rr[ue];Ee=st.vertexShader,Y=st.fragmentShader}else Ee=b.vertexShader,Y=b.fragmentShader,d.update(b),ie=d.getVertexShaderID(b),ge=d.getFragmentShaderID(b);const re=s.getRenderTarget(),K=s.state.buffers.depth.getReversed(),de=V.isInstancedMesh===!0,he=V.isBatchedMesh===!0,Le=!!b.map,Pe=!!b.matcap,Oe=!!oe,$=!!b.aoMap,it=!!b.lightMap,Ze=!!b.bumpMap,Ie=!!b.normalMap,ye=!!b.displacementMap,De=!!b.emissiveMap,Ce=!!b.metalnessMap,N=!!b.roughnessMap,A=b.anisotropy>0,ne=b.clearcoat>0,fe=b.dispersion>0,ce=b.iridescence>0,pe=b.sheen>0,Ue=b.transmission>0,Te=A&&!!b.anisotropyMap,we=ne&&!!b.clearcoatMap,Ye=ne&&!!b.clearcoatNormalMap,be=ne&&!!b.clearcoatRoughnessMap,je=ce&&!!b.iridescenceMap,tt=ce&&!!b.iridescenceThicknessMap,Je=pe&&!!b.sheenColorMap,We=pe&&!!b.sheenRoughnessMap,ot=!!b.specularMap,rt=!!b.specularColorMap,yt=!!b.specularIntensityMap,ee=Ue&&!!b.transmissionMap,Be=Ue&&!!b.thicknessMap,ve=!!b.gradientMap,Ae=!!b.alphaMap,Xe=b.alphaTest>0,qe=!!b.alphaHash,nt=!!b.extensions;let zt=ns;b.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(zt=s.toneMapping);const Zt={shaderID:ue,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:Y,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:ge,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:he,batchingColor:he&&V._colorsTexture!==null,instancing:de,instancingColor:de&&V.instanceColor!==null,instancingMorph:de&&V.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:re===null?s.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Va,alphaToCoverage:!!b.alphaToCoverage,map:Le,matcap:Pe,envMap:Oe,envMapMode:Oe&&oe.mapping,envMapCubeUVHeight:B,aoMap:$,lightMap:it,bumpMap:Ze,normalMap:Ie,displacementMap:_&&ye,emissiveMap:De,normalMapObjectSpace:Ie&&b.normalMapType===Px,normalMapTangentSpace:Ie&&b.normalMapType===K1,metalnessMap:Ce,roughnessMap:N,anisotropy:A,anisotropyMap:Te,clearcoat:ne,clearcoatMap:we,clearcoatNormalMap:Ye,clearcoatRoughnessMap:be,dispersion:fe,iridescence:ce,iridescenceMap:je,iridescenceThicknessMap:tt,sheen:pe,sheenColorMap:Je,sheenRoughnessMap:We,specularMap:ot,specularColorMap:rt,specularIntensityMap:yt,transmission:Ue,transmissionMap:ee,thicknessMap:Be,gradientMap:ve,opaque:b.transparent===!1&&b.blending===Ra&&b.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Xe,alphaHash:qe,combine:b.combine,mapUv:Le&&w(b.map.channel),aoMapUv:$&&w(b.aoMap.channel),lightMapUv:it&&w(b.lightMap.channel),bumpMapUv:Ze&&w(b.bumpMap.channel),normalMapUv:Ie&&w(b.normalMap.channel),displacementMapUv:ye&&w(b.displacementMap.channel),emissiveMapUv:De&&w(b.emissiveMap.channel),metalnessMapUv:Ce&&w(b.metalnessMap.channel),roughnessMapUv:N&&w(b.roughnessMap.channel),anisotropyMapUv:Te&&w(b.anisotropyMap.channel),clearcoatMapUv:we&&w(b.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&w(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&w(b.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&w(b.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&w(b.iridescenceThicknessMap.channel),sheenColorMapUv:Je&&w(b.sheenColorMap.channel),sheenRoughnessMapUv:We&&w(b.sheenRoughnessMap.channel),specularMapUv:ot&&w(b.specularMap.channel),specularColorMapUv:rt&&w(b.specularColorMap.channel),specularIntensityMapUv:yt&&w(b.specularIntensityMap.channel),transmissionMapUv:ee&&w(b.transmissionMap.channel),thicknessMapUv:Be&&w(b.thicknessMap.channel),alphaMapUv:Ae&&w(b.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Ie||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!te.attributes.uv&&(Le||Ae),fog:!!Z,useFog:b.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:K,skinning:V.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:q,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:zt,decodeVideoTexture:Le&&b.map.isVideoTexture===!0&&Gt.getTransfer(b.map.colorSpace)===$t,decodeVideoTextureEmissive:De&&b.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(b.emissiveMap.colorSpace)===$t,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wn,flipSided:b.side===ni,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:nt&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&b.extensions.multiDraw===!0||he)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Zt.vertexUv1s=f.has(1),Zt.vertexUv2s=f.has(2),Zt.vertexUv3s=f.has(3),f.clear(),Zt}function y(b){const R=[];if(b.shaderID?R.push(b.shaderID):(R.push(b.customVertexShaderID),R.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)R.push(F),R.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(L(R,b),T(R,b),R.push(s.outputColorSpace)),R.push(b.customProgramCacheKey),R.join()}function L(b,R){b.push(R.precision),b.push(R.outputColorSpace),b.push(R.envMapMode),b.push(R.envMapCubeUVHeight),b.push(R.mapUv),b.push(R.alphaMapUv),b.push(R.lightMapUv),b.push(R.aoMapUv),b.push(R.bumpMapUv),b.push(R.normalMapUv),b.push(R.displacementMapUv),b.push(R.emissiveMapUv),b.push(R.metalnessMapUv),b.push(R.roughnessMapUv),b.push(R.anisotropyMapUv),b.push(R.clearcoatMapUv),b.push(R.clearcoatNormalMapUv),b.push(R.clearcoatRoughnessMapUv),b.push(R.iridescenceMapUv),b.push(R.iridescenceThicknessMapUv),b.push(R.sheenColorMapUv),b.push(R.sheenRoughnessMapUv),b.push(R.specularMapUv),b.push(R.specularColorMapUv),b.push(R.specularIntensityMapUv),b.push(R.transmissionMapUv),b.push(R.thicknessMapUv),b.push(R.combine),b.push(R.fogExp2),b.push(R.sizeAttenuation),b.push(R.morphTargetsCount),b.push(R.morphAttributeCount),b.push(R.numDirLights),b.push(R.numPointLights),b.push(R.numSpotLights),b.push(R.numSpotLightMaps),b.push(R.numHemiLights),b.push(R.numRectAreaLights),b.push(R.numDirLightShadows),b.push(R.numPointLightShadows),b.push(R.numSpotLightShadows),b.push(R.numSpotLightShadowsWithMaps),b.push(R.numLightProbes),b.push(R.shadowMapType),b.push(R.toneMapping),b.push(R.numClippingPlanes),b.push(R.numClipIntersection),b.push(R.depthPacking)}function T(b,R){h.disableAll(),R.supportsVertexTextures&&h.enable(0),R.instancing&&h.enable(1),R.instancingColor&&h.enable(2),R.instancingMorph&&h.enable(3),R.matcap&&h.enable(4),R.envMap&&h.enable(5),R.normalMapObjectSpace&&h.enable(6),R.normalMapTangentSpace&&h.enable(7),R.clearcoat&&h.enable(8),R.iridescence&&h.enable(9),R.alphaTest&&h.enable(10),R.vertexColors&&h.enable(11),R.vertexAlphas&&h.enable(12),R.vertexUv1s&&h.enable(13),R.vertexUv2s&&h.enable(14),R.vertexUv3s&&h.enable(15),R.vertexTangents&&h.enable(16),R.anisotropy&&h.enable(17),R.alphaHash&&h.enable(18),R.batching&&h.enable(19),R.dispersion&&h.enable(20),R.batchingColor&&h.enable(21),b.push(h.mask),h.disableAll(),R.fog&&h.enable(0),R.useFog&&h.enable(1),R.flatShading&&h.enable(2),R.logarithmicDepthBuffer&&h.enable(3),R.reverseDepthBuffer&&h.enable(4),R.skinning&&h.enable(5),R.morphTargets&&h.enable(6),R.morphNormals&&h.enable(7),R.morphColors&&h.enable(8),R.premultipliedAlpha&&h.enable(9),R.shadowMapEnabled&&h.enable(10),R.doubleSided&&h.enable(11),R.flipSided&&h.enable(12),R.useDepthPacking&&h.enable(13),R.dithering&&h.enable(14),R.transmission&&h.enable(15),R.sheen&&h.enable(16),R.opaque&&h.enable(17),R.pointsUvs&&h.enable(18),R.decodeVideoTexture&&h.enable(19),R.decodeVideoTextureEmissive&&h.enable(20),R.alphaToCoverage&&h.enable(21),b.push(h.mask)}function C(b){const R=E[b.type];let F;if(R){const O=rr[R];F=Fc.clone(O.uniforms)}else F=b.uniforms;return F}function G(b,R){let F;for(let O=0,V=m.length;O<V;O++){const Z=m[O];if(Z.cacheKey===R){F=Z,++F.usedTimes;break}}return F===void 0&&(F=new D3(s,R,b,l),m.push(F)),F}function I(b){if(--b.usedTimes===0){const R=m.indexOf(b);m[R]=m[m.length-1],m.pop(),b.destroy()}}function z(b){d.remove(b)}function U(){d.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:C,acquireProgram:G,releaseProgram:I,releaseShaderCache:z,programs:m,dispose:U}}function z3(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let h=s.get(c);return h===void 0&&(h={},s.set(c,h)),h}function r(c){s.delete(c)}function a(c,h,d){s.get(c)[h]=d}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function O3(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Fm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zm(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function c(v,_,g,E,w,x){let y=s[e];return y===void 0?(y={id:v.id,object:v,geometry:_,material:g,groupOrder:E,renderOrder:v.renderOrder,z:w,group:x},s[e]=y):(y.id=v.id,y.object=v,y.geometry=_,y.material=g,y.groupOrder=E,y.renderOrder=v.renderOrder,y.z=w,y.group=x),e++,y}function h(v,_,g,E,w,x){const y=c(v,_,g,E,w,x);g.transmission>0?r.push(y):g.transparent===!0?a.push(y):t.push(y)}function d(v,_,g,E,w,x){const y=c(v,_,g,E,w,x);g.transmission>0?r.unshift(y):g.transparent===!0?a.unshift(y):t.unshift(y)}function f(v,_){t.length>1&&t.sort(v||O3),r.length>1&&r.sort(_||Fm),a.length>1&&a.sort(_||Fm)}function m(){for(let v=e,_=s.length;v<_;v++){const g=s[v];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:h,unshift:d,finish:m,sort:f}}function k3(){let s=new WeakMap;function e(r,a){const l=s.get(r);let c;return l===void 0?(c=new zm,s.set(r,[c])):a>=l.length?(c=new zm,l.push(c)):c=l[a],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function B3(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new j,color:new Qe};break;case"SpotLight":t={position:new j,direction:new j,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new j,halfWidth:new j,halfHeight:new j};break}return s[e.id]=t,t}}}function V3(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let H3=0;function G3(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function W3(s){const e=new B3,t=V3(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new j);const a=new j,l=new Kt,c=new Kt;function h(f){let m=0,v=0,_=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let g=0,E=0,w=0,x=0,y=0,L=0,T=0,C=0,G=0,I=0,z=0;f.sort(G3);for(let b=0,R=f.length;b<R;b++){const F=f[b],O=F.color,V=F.intensity,Z=F.distance,te=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)m+=O.r*V,v+=O.g*V,_+=O.b*V;else if(F.isLightProbe){for(let Q=0;Q<9;Q++)r.probe[Q].addScaledVector(F.sh.coefficients[Q],V);z++}else if(F.isDirectionalLight){const Q=e.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const oe=F.shadow,B=t.get(F);B.shadowIntensity=oe.intensity,B.shadowBias=oe.bias,B.shadowNormalBias=oe.normalBias,B.shadowRadius=oe.radius,B.shadowMapSize=oe.mapSize,r.directionalShadow[g]=B,r.directionalShadowMap[g]=te,r.directionalShadowMatrix[g]=F.shadow.matrix,L++}r.directional[g]=Q,g++}else if(F.isSpotLight){const Q=e.get(F);Q.position.setFromMatrixPosition(F.matrixWorld),Q.color.copy(O).multiplyScalar(V),Q.distance=Z,Q.coneCos=Math.cos(F.angle),Q.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Q.decay=F.decay,r.spot[w]=Q;const oe=F.shadow;if(F.map&&(r.spotLightMap[G]=F.map,G++,oe.updateMatrices(F),F.castShadow&&I++),r.spotLightMatrix[w]=oe.matrix,F.castShadow){const B=t.get(F);B.shadowIntensity=oe.intensity,B.shadowBias=oe.bias,B.shadowNormalBias=oe.normalBias,B.shadowRadius=oe.radius,B.shadowMapSize=oe.mapSize,r.spotShadow[w]=B,r.spotShadowMap[w]=te,C++}w++}else if(F.isRectAreaLight){const Q=e.get(F);Q.color.copy(O).multiplyScalar(V),Q.halfWidth.set(F.width*.5,0,0),Q.halfHeight.set(0,F.height*.5,0),r.rectArea[x]=Q,x++}else if(F.isPointLight){const Q=e.get(F);if(Q.color.copy(F.color).multiplyScalar(F.intensity),Q.distance=F.distance,Q.decay=F.decay,F.castShadow){const oe=F.shadow,B=t.get(F);B.shadowIntensity=oe.intensity,B.shadowBias=oe.bias,B.shadowNormalBias=oe.normalBias,B.shadowRadius=oe.radius,B.shadowMapSize=oe.mapSize,B.shadowCameraNear=oe.camera.near,B.shadowCameraFar=oe.camera.far,r.pointShadow[E]=B,r.pointShadowMap[E]=te,r.pointShadowMatrix[E]=F.shadow.matrix,T++}r.point[E]=Q,E++}else if(F.isHemisphereLight){const Q=e.get(F);Q.skyColor.copy(F.color).multiplyScalar(V),Q.groundColor.copy(F.groundColor).multiplyScalar(V),r.hemi[y]=Q,y++}}x>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ke.LTC_FLOAT_1,r.rectAreaLTC2=Ke.LTC_FLOAT_2):(r.rectAreaLTC1=Ke.LTC_HALF_1,r.rectAreaLTC2=Ke.LTC_HALF_2)),r.ambient[0]=m,r.ambient[1]=v,r.ambient[2]=_;const U=r.hash;(U.directionalLength!==g||U.pointLength!==E||U.spotLength!==w||U.rectAreaLength!==x||U.hemiLength!==y||U.numDirectionalShadows!==L||U.numPointShadows!==T||U.numSpotShadows!==C||U.numSpotMaps!==G||U.numLightProbes!==z)&&(r.directional.length=g,r.spot.length=w,r.rectArea.length=x,r.point.length=E,r.hemi.length=y,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=T,r.pointShadowMap.length=T,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=T,r.spotLightMatrix.length=C+G-I,r.spotLightMap.length=G,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=z,U.directionalLength=g,U.pointLength=E,U.spotLength=w,U.rectAreaLength=x,U.hemiLength=y,U.numDirectionalShadows=L,U.numPointShadows=T,U.numSpotShadows=C,U.numSpotMaps=G,U.numLightProbes=z,r.version=H3++)}function d(f,m){let v=0,_=0,g=0,E=0,w=0;const x=m.matrixWorldInverse;for(let y=0,L=f.length;y<L;y++){const T=f[y];if(T.isDirectionalLight){const C=r.directional[v];C.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(x),v++}else if(T.isSpotLight){const C=r.spot[g];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(x),g++}else if(T.isRectAreaLight){const C=r.rectArea[E];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(x),c.identity(),l.copy(T.matrixWorld),l.premultiply(x),c.extractRotation(l),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(c),C.halfHeight.applyMatrix4(c),E++}else if(T.isPointLight){const C=r.point[_];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(x),_++}else if(T.isHemisphereLight){const C=r.hemi[w];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(x),w++}}}return{setup:h,setupView:d,state:r}}function Om(s){const e=new W3(s),t=[],r=[];function a(m){f.camera=m,t.length=0,r.length=0}function l(m){t.push(m)}function c(m){r.push(m)}function h(){e.setup(t)}function d(m){e.setupView(t,m)}const f={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:f,setupLights:h,setupLightsView:d,pushLight:l,pushShadow:c}}function Z3(s){let e=new WeakMap;function t(a,l=0){const c=e.get(a);let h;return c===void 0?(h=new Om(s),e.set(a,[h])):l>=c.length?(h=new Om(s),c.push(h)):h=c[l],h}function r(){e=new WeakMap}return{get:t,dispose:r}}class j3 extends Us{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class X3 extends Us{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Y3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q3=`uniform sampler2D shadow_pass;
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
}`;function $3(s,e,t){let r=new uf;const a=new Ge,l=new Ge,c=new gn,h=new j3({depthPacking:Rx}),d=new X3,f={},m=t.maxTextureSize,v={[Pr]:ni,[ni]:Pr,[Wn]:Wn},_=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:Y3,fragmentShader:q3}),g=_.clone();g.defines.HORIZONTAL_PASS=1;const E=new xn;E.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new jt(E,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=k1;let y=this.type;this.render=function(I,z,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;const b=s.getRenderTarget(),R=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),O=s.state;O.setBlending(Tr),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const V=y!==Mr&&this.type===Mr,Z=y===Mr&&this.type!==Mr;for(let te=0,Q=I.length;te<Q;te++){const oe=I[te],B=oe.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",oe,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;a.copy(B.mapSize);const ue=B.getFrameExtents();if(a.multiply(ue),l.copy(B.mapSize),(a.x>m||a.y>m)&&(a.x>m&&(l.x=Math.floor(m/ue.x),a.x=l.x*ue.x,B.mapSize.x=l.x),a.y>m&&(l.y=Math.floor(m/ue.y),a.y=l.y*ue.y,B.mapSize.y=l.y)),B.map===null||V===!0||Z===!0){const k=this.type!==Mr?{minFilter:yi,magFilter:yi}:{};B.map!==null&&B.map.dispose(),B.map=new Ui(a.x,a.y,k),B.map.texture.name=oe.name+".shadowMap",B.camera.updateProjectionMatrix()}s.setRenderTarget(B.map),s.clear();const X=B.getViewportCount();for(let k=0;k<X;k++){const q=B.getViewport(k);c.set(l.x*q.x,l.y*q.y,l.x*q.z,l.y*q.w),O.viewport(c),B.updateMatrices(oe,k),r=B.getFrustum(),C(z,U,B.camera,oe,this.type)}B.isPointLightShadow!==!0&&this.type===Mr&&L(B,U),B.needsUpdate=!1}y=this.type,x.needsUpdate=!1,s.setRenderTarget(b,R,F)};function L(I,z){const U=e.update(w);_.defines.VSM_SAMPLES!==I.blurSamples&&(_.defines.VSM_SAMPLES=I.blurSamples,g.defines.VSM_SAMPLES=I.blurSamples,_.needsUpdate=!0,g.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ui(a.x,a.y)),_.uniforms.shadow_pass.value=I.map.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(z,null,U,_,w,null),g.uniforms.shadow_pass.value=I.mapPass.texture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(z,null,U,g,w,null)}function T(I,z,U,b){let R=null;const F=U.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)R=F;else if(R=U.isPointLight===!0?d:h,s.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const O=R.uuid,V=z.uuid;let Z=f[O];Z===void 0&&(Z={},f[O]=Z);let te=Z[V];te===void 0&&(te=R.clone(),Z[V]=te,z.addEventListener("dispose",G)),R=te}if(R.visible=z.visible,R.wireframe=z.wireframe,b===Mr?R.side=z.shadowSide!==null?z.shadowSide:z.side:R.side=z.shadowSide!==null?z.shadowSide:v[z.side],R.alphaMap=z.alphaMap,R.alphaTest=z.alphaTest,R.map=z.map,R.clipShadows=z.clipShadows,R.clippingPlanes=z.clippingPlanes,R.clipIntersection=z.clipIntersection,R.displacementMap=z.displacementMap,R.displacementScale=z.displacementScale,R.displacementBias=z.displacementBias,R.wireframeLinewidth=z.wireframeLinewidth,R.linewidth=z.linewidth,U.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const O=s.properties.get(R);O.light=U}return R}function C(I,z,U,b,R){if(I.visible===!1)return;if(I.layers.test(z.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&R===Mr)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,I.matrixWorld);const V=e.update(I),Z=I.material;if(Array.isArray(Z)){const te=V.groups;for(let Q=0,oe=te.length;Q<oe;Q++){const B=te[Q],ue=Z[B.materialIndex];if(ue&&ue.visible){const X=T(I,ue,b,R);I.onBeforeShadow(s,I,z,U,V,X,B),s.renderBufferDirect(U,null,V,X,I,B),I.onAfterShadow(s,I,z,U,V,X,B)}}}else if(Z.visible){const te=T(I,Z,b,R);I.onBeforeShadow(s,I,z,U,V,te,null),s.renderBufferDirect(U,null,V,te,I,null),I.onAfterShadow(s,I,z,U,V,te,null)}}const O=I.children;for(let V=0,Z=O.length;V<Z;V++)C(O[V],z,U,b,R)}function G(I){I.target.removeEventListener("dispose",G);for(const U in f){const b=f[U],R=I.target.uuid;R in b&&(b[R].dispose(),delete b[R])}}}const K3={[dd]:fd,[pd]:vd,[md]:xd,[Na]:gd,[fd]:dd,[vd]:pd,[xd]:md,[gd]:Na};function J3(s,e){function t(){let ee=!1;const Be=new gn;let ve=null;const Ae=new gn(0,0,0,0);return{setMask:function(Xe){ve!==Xe&&!ee&&(s.colorMask(Xe,Xe,Xe,Xe),ve=Xe)},setLocked:function(Xe){ee=Xe},setClear:function(Xe,qe,nt,zt,Zt){Zt===!0&&(Xe*=zt,qe*=zt,nt*=zt),Be.set(Xe,qe,nt,zt),Ae.equals(Be)===!1&&(s.clearColor(Xe,qe,nt,zt),Ae.copy(Be))},reset:function(){ee=!1,ve=null,Ae.set(-1,0,0,0)}}}function r(){let ee=!1,Be=!1,ve=null,Ae=null,Xe=null;return{setReversed:function(qe){if(Be!==qe){const nt=e.get("EXT_clip_control");Be?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);const zt=Xe;Xe=null,this.setClear(zt)}Be=qe},getReversed:function(){return Be},setTest:function(qe){qe?re(s.DEPTH_TEST):K(s.DEPTH_TEST)},setMask:function(qe){ve!==qe&&!ee&&(s.depthMask(qe),ve=qe)},setFunc:function(qe){if(Be&&(qe=K3[qe]),Ae!==qe){switch(qe){case dd:s.depthFunc(s.NEVER);break;case fd:s.depthFunc(s.ALWAYS);break;case pd:s.depthFunc(s.LESS);break;case Na:s.depthFunc(s.LEQUAL);break;case md:s.depthFunc(s.EQUAL);break;case gd:s.depthFunc(s.GEQUAL);break;case vd:s.depthFunc(s.GREATER);break;case xd:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ae=qe}},setLocked:function(qe){ee=qe},setClear:function(qe){Xe!==qe&&(Be&&(qe=1-qe),s.clearDepth(qe),Xe=qe)},reset:function(){ee=!1,ve=null,Ae=null,Xe=null,Be=!1}}}function a(){let ee=!1,Be=null,ve=null,Ae=null,Xe=null,qe=null,nt=null,zt=null,Zt=null;return{setTest:function(st){ee||(st?re(s.STENCIL_TEST):K(s.STENCIL_TEST))},setMask:function(st){Be!==st&&!ee&&(s.stencilMask(st),Be=st)},setFunc:function(st,Bt,At){(ve!==st||Ae!==Bt||Xe!==At)&&(s.stencilFunc(st,Bt,At),ve=st,Ae=Bt,Xe=At)},setOp:function(st,Bt,At){(qe!==st||nt!==Bt||zt!==At)&&(s.stencilOp(st,Bt,At),qe=st,nt=Bt,zt=At)},setLocked:function(st){ee=st},setClear:function(st){Zt!==st&&(s.clearStencil(st),Zt=st)},reset:function(){ee=!1,Be=null,ve=null,Ae=null,Xe=null,qe=null,nt=null,zt=null,Zt=null}}}const l=new t,c=new r,h=new a,d=new WeakMap,f=new WeakMap;let m={},v={},_=new WeakMap,g=[],E=null,w=!1,x=null,y=null,L=null,T=null,C=null,G=null,I=null,z=new Qe(0,0,0),U=0,b=!1,R=null,F=null,O=null,V=null,Z=null;const te=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,oe=0;const B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(oe=parseFloat(/^WebGL (\d)/.exec(B)[1]),Q=oe>=1):B.indexOf("OpenGL ES")!==-1&&(oe=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),Q=oe>=2);let ue=null,X={};const k=s.getParameter(s.SCISSOR_BOX),q=s.getParameter(s.VIEWPORT),Ee=new gn().fromArray(k),Y=new gn().fromArray(q);function ie(ee,Be,ve,Ae){const Xe=new Uint8Array(4),qe=s.createTexture();s.bindTexture(ee,qe),s.texParameteri(ee,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(ee,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let nt=0;nt<ve;nt++)ee===s.TEXTURE_3D||ee===s.TEXTURE_2D_ARRAY?s.texImage3D(Be,0,s.RGBA,1,1,Ae,0,s.RGBA,s.UNSIGNED_BYTE,Xe):s.texImage2D(Be+nt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Xe);return qe}const ge={};ge[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),ge[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ge[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),h.setClear(0),re(s.DEPTH_TEST),c.setFunc(Na),Ze(!1),Ie(Gp),re(s.CULL_FACE),$(Tr);function re(ee){m[ee]!==!0&&(s.enable(ee),m[ee]=!0)}function K(ee){m[ee]!==!1&&(s.disable(ee),m[ee]=!1)}function de(ee,Be){return v[ee]!==Be?(s.bindFramebuffer(ee,Be),v[ee]=Be,ee===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Be),ee===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Be),!0):!1}function he(ee,Be){let ve=g,Ae=!1;if(ee){ve=_.get(Be),ve===void 0&&(ve=[],_.set(Be,ve));const Xe=ee.textures;if(ve.length!==Xe.length||ve[0]!==s.COLOR_ATTACHMENT0){for(let qe=0,nt=Xe.length;qe<nt;qe++)ve[qe]=s.COLOR_ATTACHMENT0+qe;ve.length=Xe.length,Ae=!0}}else ve[0]!==s.BACK&&(ve[0]=s.BACK,Ae=!0);Ae&&s.drawBuffers(ve)}function Le(ee){return E!==ee?(s.useProgram(ee),E=ee,!0):!1}const Pe={[Ls]:s.FUNC_ADD,[nx]:s.FUNC_SUBTRACT,[ix]:s.FUNC_REVERSE_SUBTRACT};Pe[rx]=s.MIN,Pe[sx]=s.MAX;const Oe={[ax]:s.ZERO,[ox]:s.ONE,[lx]:s.SRC_COLOR,[ud]:s.SRC_ALPHA,[px]:s.SRC_ALPHA_SATURATE,[dx]:s.DST_COLOR,[ux]:s.DST_ALPHA,[cx]:s.ONE_MINUS_SRC_COLOR,[hd]:s.ONE_MINUS_SRC_ALPHA,[fx]:s.ONE_MINUS_DST_COLOR,[hx]:s.ONE_MINUS_DST_ALPHA,[mx]:s.CONSTANT_COLOR,[gx]:s.ONE_MINUS_CONSTANT_COLOR,[vx]:s.CONSTANT_ALPHA,[xx]:s.ONE_MINUS_CONSTANT_ALPHA};function $(ee,Be,ve,Ae,Xe,qe,nt,zt,Zt,st){if(ee===Tr){w===!0&&(K(s.BLEND),w=!1);return}if(w===!1&&(re(s.BLEND),w=!0),ee!==tx){if(ee!==x||st!==b){if((y!==Ls||C!==Ls)&&(s.blendEquation(s.FUNC_ADD),y=Ls,C=Ls),st)switch(ee){case Ra:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ar:s.blendFunc(s.ONE,s.ONE);break;case Wp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case Ra:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ar:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Wp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}L=null,T=null,G=null,I=null,z.set(0,0,0),U=0,x=ee,b=st}return}Xe=Xe||Be,qe=qe||ve,nt=nt||Ae,(Be!==y||Xe!==C)&&(s.blendEquationSeparate(Pe[Be],Pe[Xe]),y=Be,C=Xe),(ve!==L||Ae!==T||qe!==G||nt!==I)&&(s.blendFuncSeparate(Oe[ve],Oe[Ae],Oe[qe],Oe[nt]),L=ve,T=Ae,G=qe,I=nt),(zt.equals(z)===!1||Zt!==U)&&(s.blendColor(zt.r,zt.g,zt.b,Zt),z.copy(zt),U=Zt),x=ee,b=!1}function it(ee,Be){ee.side===Wn?K(s.CULL_FACE):re(s.CULL_FACE);let ve=ee.side===ni;Be&&(ve=!ve),Ze(ve),ee.blending===Ra&&ee.transparent===!1?$(Tr):$(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),c.setFunc(ee.depthFunc),c.setTest(ee.depthTest),c.setMask(ee.depthWrite),l.setMask(ee.colorWrite);const Ae=ee.stencilWrite;h.setTest(Ae),Ae&&(h.setMask(ee.stencilWriteMask),h.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),h.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),De(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?re(s.SAMPLE_ALPHA_TO_COVERAGE):K(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ze(ee){R!==ee&&(ee?s.frontFace(s.CW):s.frontFace(s.CCW),R=ee)}function Ie(ee){ee!==Jv?(re(s.CULL_FACE),ee!==F&&(ee===Gp?s.cullFace(s.BACK):ee===Qv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):K(s.CULL_FACE),F=ee}function ye(ee){ee!==O&&(Q&&s.lineWidth(ee),O=ee)}function De(ee,Be,ve){ee?(re(s.POLYGON_OFFSET_FILL),(V!==Be||Z!==ve)&&(s.polygonOffset(Be,ve),V=Be,Z=ve)):K(s.POLYGON_OFFSET_FILL)}function Ce(ee){ee?re(s.SCISSOR_TEST):K(s.SCISSOR_TEST)}function N(ee){ee===void 0&&(ee=s.TEXTURE0+te-1),ue!==ee&&(s.activeTexture(ee),ue=ee)}function A(ee,Be,ve){ve===void 0&&(ue===null?ve=s.TEXTURE0+te-1:ve=ue);let Ae=X[ve];Ae===void 0&&(Ae={type:void 0,texture:void 0},X[ve]=Ae),(Ae.type!==ee||Ae.texture!==Be)&&(ue!==ve&&(s.activeTexture(ve),ue=ve),s.bindTexture(ee,Be||ge[ee]),Ae.type=ee,Ae.texture=Be)}function ne(){const ee=X[ue];ee!==void 0&&ee.type!==void 0&&(s.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function fe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ce(){try{s.compressedTexImage3D.apply(s,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function pe(){try{s.texSubImage2D.apply(s,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ue(){try{s.texSubImage3D.apply(s,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Te(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function we(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Ye(){try{s.texStorage2D.apply(s,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function be(){try{s.texStorage3D.apply(s,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function je(){try{s.texImage2D.apply(s,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function tt(){try{s.texImage3D.apply(s,arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Je(ee){Ee.equals(ee)===!1&&(s.scissor(ee.x,ee.y,ee.z,ee.w),Ee.copy(ee))}function We(ee){Y.equals(ee)===!1&&(s.viewport(ee.x,ee.y,ee.z,ee.w),Y.copy(ee))}function ot(ee,Be){let ve=f.get(Be);ve===void 0&&(ve=new WeakMap,f.set(Be,ve));let Ae=ve.get(ee);Ae===void 0&&(Ae=s.getUniformBlockIndex(Be,ee.name),ve.set(ee,Ae))}function rt(ee,Be){const Ae=f.get(Be).get(ee);d.get(Be)!==Ae&&(s.uniformBlockBinding(Be,Ae,ee.__bindingPointIndex),d.set(Be,Ae))}function yt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),m={},ue=null,X={},v={},_=new WeakMap,g=[],E=null,w=!1,x=null,y=null,L=null,T=null,C=null,G=null,I=null,z=new Qe(0,0,0),U=0,b=!1,R=null,F=null,O=null,V=null,Z=null,Ee.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),h.reset()}return{buffers:{color:l,depth:c,stencil:h},enable:re,disable:K,bindFramebuffer:de,drawBuffers:he,useProgram:Le,setBlending:$,setMaterial:it,setFlipSided:Ze,setCullFace:Ie,setLineWidth:ye,setPolygonOffset:De,setScissorTest:Ce,activeTexture:N,bindTexture:A,unbindTexture:ne,compressedTexImage2D:fe,compressedTexImage3D:ce,texImage2D:je,texImage3D:tt,updateUBOMapping:ot,uniformBlockBinding:rt,texStorage2D:Ye,texStorage3D:be,texSubImage2D:pe,texSubImage3D:Ue,compressedTexSubImage2D:Te,compressedTexSubImage3D:we,scissor:Je,viewport:We,reset:yt}}function km(s,e,t,r){const a=Q3(r);switch(t){case Z1:return s*e;case X1:return s*e;case Y1:return s*e*2;case sf:return s*e/a.components*a.byteLength;case af:return s*e/a.components*a.byteLength;case q1:return s*e*2/a.components*a.byteLength;case of:return s*e*2/a.components*a.byteLength;case j1:return s*e*3/a.components*a.byteLength;case Ni:return s*e*4/a.components*a.byteLength;case lf:return s*e*4/a.components*a.byteLength;case Ac:case Cc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bc:case Rc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ed:case Td:return Math.max(s,16)*Math.max(e,8)/4;case Sd:case wd:return Math.max(s,8)*Math.max(e,8)/2;case Ad:case Cd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Dd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Id:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Nd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Fd:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case zd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Od:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case kd:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Vd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Hd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Gd:case Wd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case $1:case Zd:return Math.ceil(s/4)*Math.ceil(e/4)*8;case jd:case Xd:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Q3(s){switch(s){case Lr:case H1:return{byteLength:1,components:1};case Vo:case G1:case Cr:return{byteLength:2,components:1};case nf:case rf:return{byteLength:2,components:4};case Is:case tf:case sr:return{byteLength:4,components:1};case W1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function e4(s,e,t,r,a,l,c){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new Ge,m=new WeakMap;let v;const _=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,A){return g?new OffscreenCanvas(N,A):Go("canvas")}function w(N,A,ne){let fe=1;const ce=Ce(N);if((ce.width>ne||ce.height>ne)&&(fe=ne/Math.max(ce.width,ce.height)),fe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const pe=Math.floor(fe*ce.width),Ue=Math.floor(fe*ce.height);v===void 0&&(v=E(pe,Ue));const Te=A?E(pe,Ue):v;return Te.width=pe,Te.height=Ue,Te.getContext("2d").drawImage(N,0,0,pe,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+pe+"x"+Ue+")."),Te}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),N;return N}function x(N){return N.generateMipmaps}function y(N){s.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,A,ne,fe,ce=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let pe=A;if(A===s.RED&&(ne===s.FLOAT&&(pe=s.R32F),ne===s.HALF_FLOAT&&(pe=s.R16F),ne===s.UNSIGNED_BYTE&&(pe=s.R8)),A===s.RED_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.R8UI),ne===s.UNSIGNED_SHORT&&(pe=s.R16UI),ne===s.UNSIGNED_INT&&(pe=s.R32UI),ne===s.BYTE&&(pe=s.R8I),ne===s.SHORT&&(pe=s.R16I),ne===s.INT&&(pe=s.R32I)),A===s.RG&&(ne===s.FLOAT&&(pe=s.RG32F),ne===s.HALF_FLOAT&&(pe=s.RG16F),ne===s.UNSIGNED_BYTE&&(pe=s.RG8)),A===s.RG_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RG8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RG16UI),ne===s.UNSIGNED_INT&&(pe=s.RG32UI),ne===s.BYTE&&(pe=s.RG8I),ne===s.SHORT&&(pe=s.RG16I),ne===s.INT&&(pe=s.RG32I)),A===s.RGB_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RGB8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RGB16UI),ne===s.UNSIGNED_INT&&(pe=s.RGB32UI),ne===s.BYTE&&(pe=s.RGB8I),ne===s.SHORT&&(pe=s.RGB16I),ne===s.INT&&(pe=s.RGB32I)),A===s.RGBA_INTEGER&&(ne===s.UNSIGNED_BYTE&&(pe=s.RGBA8UI),ne===s.UNSIGNED_SHORT&&(pe=s.RGBA16UI),ne===s.UNSIGNED_INT&&(pe=s.RGBA32UI),ne===s.BYTE&&(pe=s.RGBA8I),ne===s.SHORT&&(pe=s.RGBA16I),ne===s.INT&&(pe=s.RGBA32I)),A===s.RGB&&ne===s.UNSIGNED_INT_5_9_9_9_REV&&(pe=s.RGB9_E5),A===s.RGBA){const Ue=ce?Vc:Gt.getTransfer(fe);ne===s.FLOAT&&(pe=s.RGBA32F),ne===s.HALF_FLOAT&&(pe=s.RGBA16F),ne===s.UNSIGNED_BYTE&&(pe=Ue===$t?s.SRGB8_ALPHA8:s.RGBA8),ne===s.UNSIGNED_SHORT_4_4_4_4&&(pe=s.RGBA4),ne===s.UNSIGNED_SHORT_5_5_5_1&&(pe=s.RGB5_A1)}return(pe===s.R16F||pe===s.R32F||pe===s.RG16F||pe===s.RG32F||pe===s.RGBA16F||pe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function C(N,A){let ne;return N?A===null||A===Is||A===za?ne=s.DEPTH24_STENCIL8:A===sr?ne=s.DEPTH32F_STENCIL8:A===Vo&&(ne=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Is||A===za?ne=s.DEPTH_COMPONENT24:A===sr?ne=s.DEPTH_COMPONENT32F:A===Vo&&(ne=s.DEPTH_COMPONENT16),ne}function G(N,A){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==yi&&N.minFilter!==ei?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function I(N){const A=N.target;A.removeEventListener("dispose",I),U(A),A.isVideoTexture&&m.delete(A)}function z(N){const A=N.target;A.removeEventListener("dispose",z),R(A)}function U(N){const A=r.get(N);if(A.__webglInit===void 0)return;const ne=N.source,fe=_.get(ne);if(fe){const ce=fe[A.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&b(N),Object.keys(fe).length===0&&_.delete(ne)}r.remove(N)}function b(N){const A=r.get(N);s.deleteTexture(A.__webglTexture);const ne=N.source,fe=_.get(ne);delete fe[A.__cacheKey],c.memory.textures--}function R(N){const A=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(A.__webglFramebuffer[fe]))for(let ce=0;ce<A.__webglFramebuffer[fe].length;ce++)s.deleteFramebuffer(A.__webglFramebuffer[fe][ce]);else s.deleteFramebuffer(A.__webglFramebuffer[fe]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[fe])}else{if(Array.isArray(A.__webglFramebuffer))for(let fe=0;fe<A.__webglFramebuffer.length;fe++)s.deleteFramebuffer(A.__webglFramebuffer[fe]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let fe=0;fe<A.__webglColorRenderbuffer.length;fe++)A.__webglColorRenderbuffer[fe]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[fe]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ne=N.textures;for(let fe=0,ce=ne.length;fe<ce;fe++){const pe=r.get(ne[fe]);pe.__webglTexture&&(s.deleteTexture(pe.__webglTexture),c.memory.textures--),r.remove(ne[fe])}r.remove(N)}let F=0;function O(){F=0}function V(){const N=F;return N>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures),F+=1,N}function Z(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function te(N,A){const ne=r.get(N);if(N.isVideoTexture&&ye(N),N.isRenderTargetTexture===!1&&N.version>0&&ne.__version!==N.version){const fe=N.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(ne,N,A);return}}t.bindTexture(s.TEXTURE_2D,ne.__webglTexture,s.TEXTURE0+A)}function Q(N,A){const ne=r.get(N);if(N.version>0&&ne.__version!==N.version){Y(ne,N,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ne.__webglTexture,s.TEXTURE0+A)}function oe(N,A){const ne=r.get(N);if(N.version>0&&ne.__version!==N.version){Y(ne,N,A);return}t.bindTexture(s.TEXTURE_3D,ne.__webglTexture,s.TEXTURE0+A)}function B(N,A){const ne=r.get(N);if(N.version>0&&ne.__version!==N.version){ie(ne,N,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ne.__webglTexture,s.TEXTURE0+A)}const ue={[Nc]:s.REPEAT,[Er]:s.CLAMP_TO_EDGE,[Md]:s.MIRRORED_REPEAT},X={[yi]:s.NEAREST,[Cx]:s.NEAREST_MIPMAP_NEAREST,[$l]:s.NEAREST_MIPMAP_LINEAR,[ei]:s.LINEAR,[Th]:s.LINEAR_MIPMAP_NEAREST,[ts]:s.LINEAR_MIPMAP_LINEAR},k={[Lx]:s.NEVER,[zx]:s.ALWAYS,[Dx]:s.LESS,[J1]:s.LEQUAL,[Ix]:s.EQUAL,[Fx]:s.GEQUAL,[Nx]:s.GREATER,[Ux]:s.NOTEQUAL};function q(N,A){if(A.type===sr&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===ei||A.magFilter===Th||A.magFilter===$l||A.magFilter===ts||A.minFilter===ei||A.minFilter===Th||A.minFilter===$l||A.minFilter===ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,ue[A.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,ue[A.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,ue[A.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,X[A.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,X[A.minFilter]),A.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,k[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===yi||A.minFilter!==$l&&A.minFilter!==ts||A.type===sr&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const ne=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Ee(N,A){let ne=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",I));const fe=A.source;let ce=_.get(fe);ce===void 0&&(ce={},_.set(fe,ce));const pe=Z(A);if(pe!==N.__cacheKey){ce[pe]===void 0&&(ce[pe]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,ne=!0),ce[pe].usedTimes++;const Ue=ce[N.__cacheKey];Ue!==void 0&&(ce[N.__cacheKey].usedTimes--,Ue.usedTimes===0&&b(A)),N.__cacheKey=pe,N.__webglTexture=ce[pe].texture}return ne}function Y(N,A,ne){let fe=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(fe=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(fe=s.TEXTURE_3D);const ce=Ee(N,A),pe=A.source;t.bindTexture(fe,N.__webglTexture,s.TEXTURE0+ne);const Ue=r.get(pe);if(pe.version!==Ue.__version||ce===!0){t.activeTexture(s.TEXTURE0+ne);const Te=Gt.getPrimaries(Gt.workingColorSpace),we=A.colorSpace===es?null:Gt.getPrimaries(A.colorSpace),Ye=A.colorSpace===es||Te===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let be=w(A.image,!1,a.maxTextureSize);be=De(A,be);const je=l.convert(A.format,A.colorSpace),tt=l.convert(A.type);let Je=T(A.internalFormat,je,tt,A.colorSpace,A.isVideoTexture);q(fe,A);let We;const ot=A.mipmaps,rt=A.isVideoTexture!==!0,yt=Ue.__version===void 0||ce===!0,ee=pe.dataReady,Be=G(A,be);if(A.isDepthTexture)Je=C(A.format===Oa,A.type),yt&&(rt?t.texStorage2D(s.TEXTURE_2D,1,Je,be.width,be.height):t.texImage2D(s.TEXTURE_2D,0,Je,be.width,be.height,0,je,tt,null));else if(A.isDataTexture)if(ot.length>0){rt&&yt&&t.texStorage2D(s.TEXTURE_2D,Be,Je,ot[0].width,ot[0].height);for(let ve=0,Ae=ot.length;ve<Ae;ve++)We=ot[ve],rt?ee&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,We.width,We.height,je,tt,We.data):t.texImage2D(s.TEXTURE_2D,ve,Je,We.width,We.height,0,je,tt,We.data);A.generateMipmaps=!1}else rt?(yt&&t.texStorage2D(s.TEXTURE_2D,Be,Je,be.width,be.height),ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be.width,be.height,je,tt,be.data)):t.texImage2D(s.TEXTURE_2D,0,Je,be.width,be.height,0,je,tt,be.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){rt&&yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Be,Je,ot[0].width,ot[0].height,be.depth);for(let ve=0,Ae=ot.length;ve<Ae;ve++)if(We=ot[ve],A.format!==Ni)if(je!==null)if(rt){if(ee)if(A.layerUpdates.size>0){const Xe=km(We.width,We.height,A.format,A.type);for(const qe of A.layerUpdates){const nt=We.data.subarray(qe*Xe/We.data.BYTES_PER_ELEMENT,(qe+1)*Xe/We.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,qe,We.width,We.height,1,je,nt)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,We.width,We.height,be.depth,je,We.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,Je,We.width,We.height,be.depth,0,We.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?ee&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,We.width,We.height,be.depth,je,tt,We.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,Je,We.width,We.height,be.depth,0,je,tt,We.data)}else{rt&&yt&&t.texStorage2D(s.TEXTURE_2D,Be,Je,ot[0].width,ot[0].height);for(let ve=0,Ae=ot.length;ve<Ae;ve++)We=ot[ve],A.format!==Ni?je!==null?rt?ee&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,We.width,We.height,je,We.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,Je,We.width,We.height,0,We.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?ee&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,We.width,We.height,je,tt,We.data):t.texImage2D(s.TEXTURE_2D,ve,Je,We.width,We.height,0,je,tt,We.data)}else if(A.isDataArrayTexture)if(rt){if(yt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Be,Je,be.width,be.height,be.depth),ee)if(A.layerUpdates.size>0){const ve=km(be.width,be.height,A.format,A.type);for(const Ae of A.layerUpdates){const Xe=be.data.subarray(Ae*ve/be.data.BYTES_PER_ELEMENT,(Ae+1)*ve/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ae,be.width,be.height,1,je,tt,Xe)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,je,tt,be.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Je,be.width,be.height,be.depth,0,je,tt,be.data);else if(A.isData3DTexture)rt?(yt&&t.texStorage3D(s.TEXTURE_3D,Be,Je,be.width,be.height,be.depth),ee&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,je,tt,be.data)):t.texImage3D(s.TEXTURE_3D,0,Je,be.width,be.height,be.depth,0,je,tt,be.data);else if(A.isFramebufferTexture){if(yt)if(rt)t.texStorage2D(s.TEXTURE_2D,Be,Je,be.width,be.height);else{let ve=be.width,Ae=be.height;for(let Xe=0;Xe<Be;Xe++)t.texImage2D(s.TEXTURE_2D,Xe,Je,ve,Ae,0,je,tt,null),ve>>=1,Ae>>=1}}else if(ot.length>0){if(rt&&yt){const ve=Ce(ot[0]);t.texStorage2D(s.TEXTURE_2D,Be,Je,ve.width,ve.height)}for(let ve=0,Ae=ot.length;ve<Ae;ve++)We=ot[ve],rt?ee&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,je,tt,We):t.texImage2D(s.TEXTURE_2D,ve,Je,je,tt,We);A.generateMipmaps=!1}else if(rt){if(yt){const ve=Ce(be);t.texStorage2D(s.TEXTURE_2D,Be,Je,ve.width,ve.height)}ee&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,je,tt,be)}else t.texImage2D(s.TEXTURE_2D,0,Je,je,tt,be);x(A)&&y(fe),Ue.__version=pe.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ie(N,A,ne){if(A.image.length!==6)return;const fe=Ee(N,A),ce=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+ne);const pe=r.get(ce);if(ce.version!==pe.__version||fe===!0){t.activeTexture(s.TEXTURE0+ne);const Ue=Gt.getPrimaries(Gt.workingColorSpace),Te=A.colorSpace===es?null:Gt.getPrimaries(A.colorSpace),we=A.colorSpace===es||Ue===Te?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);const Ye=A.isCompressedTexture||A.image[0].isCompressedTexture,be=A.image[0]&&A.image[0].isDataTexture,je=[];for(let Ae=0;Ae<6;Ae++)!Ye&&!be?je[Ae]=w(A.image[Ae],!0,a.maxCubemapSize):je[Ae]=be?A.image[Ae].image:A.image[Ae],je[Ae]=De(A,je[Ae]);const tt=je[0],Je=l.convert(A.format,A.colorSpace),We=l.convert(A.type),ot=T(A.internalFormat,Je,We,A.colorSpace),rt=A.isVideoTexture!==!0,yt=pe.__version===void 0||fe===!0,ee=ce.dataReady;let Be=G(A,tt);q(s.TEXTURE_CUBE_MAP,A);let ve;if(Ye){rt&&yt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Be,ot,tt.width,tt.height);for(let Ae=0;Ae<6;Ae++){ve=je[Ae].mipmaps;for(let Xe=0;Xe<ve.length;Xe++){const qe=ve[Xe];A.format!==Ni?Je!==null?rt?ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,0,0,qe.width,qe.height,Je,qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,ot,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,0,0,qe.width,qe.height,Je,We,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe,ot,qe.width,qe.height,0,Je,We,qe.data)}}}else{if(ve=A.mipmaps,rt&&yt){ve.length>0&&Be++;const Ae=Ce(je[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Be,ot,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(be){rt?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,je[Ae].width,je[Ae].height,Je,We,je[Ae].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ot,je[Ae].width,je[Ae].height,0,Je,We,je[Ae].data);for(let Xe=0;Xe<ve.length;Xe++){const nt=ve[Xe].image[Ae].image;rt?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,0,0,nt.width,nt.height,Je,We,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,ot,nt.width,nt.height,0,Je,We,nt.data)}}else{rt?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Je,We,je[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,ot,Je,We,je[Ae]);for(let Xe=0;Xe<ve.length;Xe++){const qe=ve[Xe];rt?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,0,0,Je,We,qe.image[Ae]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Xe+1,ot,Je,We,qe.image[Ae])}}}x(A)&&y(s.TEXTURE_CUBE_MAP),pe.__version=ce.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ge(N,A,ne,fe,ce,pe){const Ue=l.convert(ne.format,ne.colorSpace),Te=l.convert(ne.type),we=T(ne.internalFormat,Ue,Te,ne.colorSpace),Ye=r.get(A),be=r.get(ne);if(be.__renderTarget=A,!Ye.__hasExternalTextures){const je=Math.max(1,A.width>>pe),tt=Math.max(1,A.height>>pe);ce===s.TEXTURE_3D||ce===s.TEXTURE_2D_ARRAY?t.texImage3D(ce,pe,we,je,tt,A.depth,0,Ue,Te,null):t.texImage2D(ce,pe,we,je,tt,0,Ue,Te,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),Ie(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,ce,be.__webglTexture,0,Ze(A)):(ce===s.TEXTURE_2D||ce>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,fe,ce,be.__webglTexture,pe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function re(N,A,ne){if(s.bindRenderbuffer(s.RENDERBUFFER,N),A.depthBuffer){const fe=A.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,pe=C(A.stencilBuffer,ce),Ue=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=Ze(A);Ie(A)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Te,pe,A.width,A.height):ne?s.renderbufferStorageMultisample(s.RENDERBUFFER,Te,pe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,pe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ue,s.RENDERBUFFER,N)}else{const fe=A.textures;for(let ce=0;ce<fe.length;ce++){const pe=fe[ce],Ue=l.convert(pe.format,pe.colorSpace),Te=l.convert(pe.type),we=T(pe.internalFormat,Ue,Te,pe.colorSpace),Ye=Ze(A);ne&&Ie(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,we,A.width,A.height):Ie(A)?h.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,we,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,we,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function K(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const fe=r.get(A.depthTexture);fe.__renderTarget=A,(!fe.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),te(A.depthTexture,0);const ce=fe.__webglTexture,pe=Ze(A);if(A.depthTexture.format===Pa)Ie(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ce,0);else if(A.depthTexture.format===Oa)Ie(A)?h.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0,pe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function de(N){const A=r.get(N),ne=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const fe=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),fe){const ce=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),A.__depthDisposeCallback=ce}A.__boundDepthTexture=fe}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");K(A.__webglFramebuffer,N)}else if(ne){A.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[fe]),A.__webglDepthbuffer[fe]===void 0)A.__webglDepthbuffer[fe]=s.createRenderbuffer(),re(A.__webglDepthbuffer[fe],N,!1);else{const ce=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,pe=A.__webglDepthbuffer[fe];s.bindRenderbuffer(s.RENDERBUFFER,pe),s.framebufferRenderbuffer(s.FRAMEBUFFER,ce,s.RENDERBUFFER,pe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),re(A.__webglDepthbuffer,N,!1);else{const fe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ce),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,ce)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(N,A,ne){const fe=r.get(N);A!==void 0&&ge(fe.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ne!==void 0&&de(N)}function Le(N){const A=N.texture,ne=r.get(N),fe=r.get(A);N.addEventListener("dispose",z);const ce=N.textures,pe=N.isWebGLCubeRenderTarget===!0,Ue=ce.length>1;if(Ue||(fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture()),fe.__version=A.version,c.memory.textures++),pe){ne.__webglFramebuffer=[];for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer[Te]=[];for(let we=0;we<A.mipmaps.length;we++)ne.__webglFramebuffer[Te][we]=s.createFramebuffer()}else ne.__webglFramebuffer[Te]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ne.__webglFramebuffer=[];for(let Te=0;Te<A.mipmaps.length;Te++)ne.__webglFramebuffer[Te]=s.createFramebuffer()}else ne.__webglFramebuffer=s.createFramebuffer();if(Ue)for(let Te=0,we=ce.length;Te<we;Te++){const Ye=r.get(ce[Te]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=s.createTexture(),c.memory.textures++)}if(N.samples>0&&Ie(N)===!1){ne.__webglMultisampledFramebuffer=s.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let Te=0;Te<ce.length;Te++){const we=ce[Te];ne.__webglColorRenderbuffer[Te]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ne.__webglColorRenderbuffer[Te]);const Ye=l.convert(we.format,we.colorSpace),be=l.convert(we.type),je=T(we.internalFormat,Ye,be,we.colorSpace,N.isXRRenderTarget===!0),tt=Ze(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,je,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Te,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Te])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(ne.__webglDepthRenderbuffer=s.createRenderbuffer(),re(ne.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(pe){t.bindTexture(s.TEXTURE_CUBE_MAP,fe.__webglTexture),q(s.TEXTURE_CUBE_MAP,A);for(let Te=0;Te<6;Te++)if(A.mipmaps&&A.mipmaps.length>0)for(let we=0;we<A.mipmaps.length;we++)ge(ne.__webglFramebuffer[Te][we],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,we);else ge(ne.__webglFramebuffer[Te],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0);x(A)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ue){for(let Te=0,we=ce.length;Te<we;Te++){const Ye=ce[Te],be=r.get(Ye);t.bindTexture(s.TEXTURE_2D,be.__webglTexture),q(s.TEXTURE_2D,Ye),ge(ne.__webglFramebuffer,N,Ye,s.COLOR_ATTACHMENT0+Te,s.TEXTURE_2D,0),x(Ye)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let Te=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Te=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Te,fe.__webglTexture),q(Te,A),A.mipmaps&&A.mipmaps.length>0)for(let we=0;we<A.mipmaps.length;we++)ge(ne.__webglFramebuffer[we],N,A,s.COLOR_ATTACHMENT0,Te,we);else ge(ne.__webglFramebuffer,N,A,s.COLOR_ATTACHMENT0,Te,0);x(A)&&y(Te),t.unbindTexture()}N.depthBuffer&&de(N)}function Pe(N){const A=N.textures;for(let ne=0,fe=A.length;ne<fe;ne++){const ce=A[ne];if(x(ce)){const pe=L(N),Ue=r.get(ce).__webglTexture;t.bindTexture(pe,Ue),y(pe),t.unbindTexture()}}}const Oe=[],$=[];function it(N){if(N.samples>0){if(Ie(N)===!1){const A=N.textures,ne=N.width,fe=N.height;let ce=s.COLOR_BUFFER_BIT;const pe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ue=r.get(N),Te=A.length>1;if(Te)for(let we=0;we<A.length;we++)t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let we=0;we<A.length;we++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ce|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ce|=s.STENCIL_BUFFER_BIT)),Te){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[we]);const Ye=r.get(A[we]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,ne,fe,0,0,ne,fe,ce,s.NEAREST),d===!0&&(Oe.length=0,$.length=0,Oe.push(s.COLOR_ATTACHMENT0+we),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Oe.push(pe),$.push(pe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,$)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Oe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Te)for(let we=0;we<A.length;we++){t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,Ue.__webglColorRenderbuffer[we]);const Ye=r.get(A[we]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ue.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&d){const A=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Ze(N){return Math.min(a.maxSamples,N.samples)}function Ie(N){const A=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function ye(N){const A=c.render.frame;m.get(N)!==A&&(m.set(N,A),N.update())}function De(N,A){const ne=N.colorSpace,fe=N.format,ce=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ne!==Va&&ne!==es&&(Gt.getTransfer(ne)===$t?(fe!==Ni||ce!==Lr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),A}function Ce(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(f.width=N.naturalWidth||N.width,f.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(f.width=N.displayWidth,f.height=N.displayHeight):(f.width=N.width,f.height=N.height),f}this.allocateTextureUnit=V,this.resetTextureUnits=O,this.setTexture2D=te,this.setTexture2DArray=Q,this.setTexture3D=oe,this.setTextureCube=B,this.rebindTextures=he,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=Pe,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=de,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ie}function t4(s,e){function t(r,a=es){let l;const c=Gt.getTransfer(a);if(r===Lr)return s.UNSIGNED_BYTE;if(r===nf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===rf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===W1)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===H1)return s.BYTE;if(r===G1)return s.SHORT;if(r===Vo)return s.UNSIGNED_SHORT;if(r===tf)return s.INT;if(r===Is)return s.UNSIGNED_INT;if(r===sr)return s.FLOAT;if(r===Cr)return s.HALF_FLOAT;if(r===Z1)return s.ALPHA;if(r===j1)return s.RGB;if(r===Ni)return s.RGBA;if(r===X1)return s.LUMINANCE;if(r===Y1)return s.LUMINANCE_ALPHA;if(r===Pa)return s.DEPTH_COMPONENT;if(r===Oa)return s.DEPTH_STENCIL;if(r===sf)return s.RED;if(r===af)return s.RED_INTEGER;if(r===q1)return s.RG;if(r===of)return s.RG_INTEGER;if(r===lf)return s.RGBA_INTEGER;if(r===Ac||r===Cc||r===bc||r===Rc)if(c===$t)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Ac)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Cc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===bc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Rc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Ac)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Cc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===bc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Rc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Sd||r===Ed||r===wd||r===Td)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Sd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Ed)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===wd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Td)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ad||r===Cd||r===bd)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Ad||r===Cd)return c===$t?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===bd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Rd||r===Pd||r===Ld||r===Dd||r===Id||r===Nd||r===Ud||r===Fd||r===zd||r===Od||r===kd||r===Bd||r===Vd||r===Hd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Rd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Pd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ld)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Dd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Id)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Nd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ud)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===zd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Od)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===kd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Bd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Vd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Hd)return c===$t?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pc||r===Gd||r===Wd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Pc)return c===$t?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Gd)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Wd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$1||r===Zd||r===jd||r===Xd)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Pc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Zd)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jd)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Xd)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===za?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class n4 extends Jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class ti extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const i4={type:"move"};class Jh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,c=null;const h=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){c=!0;for(const w of e.hand.values()){const x=t.getJointPose(w,r),y=this._getHandJoint(f,w);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const m=f.joints["index-finger-tip"],v=f.joints["thumb-tip"],_=m.position.distanceTo(v.position),g=.02,E=.005;f.inputState.pinching&&_>g+E?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&_<=g-E&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1));h!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(h.matrix.fromArray(a.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,a.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(a.linearVelocity)):h.hasLinearVelocity=!1,a.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(a.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(i4)))}return h!==null&&(h.visible=a!==null),d!==null&&(d.visible=l!==null),f!==null&&(f.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new ti;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const r4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s4=`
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

}`;class a4{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new zn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new on({vertexShader:r4,fragmentShader:s4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Qn(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class o4 extends Ha{constructor(e,t){super();const r=this;let a=null,l=1,c=null,h="local-floor",d=1,f=null,m=null,v=null,_=null,g=null,E=null;const w=new a4,x=t.getContextAttributes();let y=null,L=null;const T=[],C=[],G=new Ge;let I=null;const z=new Jn;z.viewport=new gn;const U=new Jn;U.viewport=new gn;const b=[z,U],R=new n4;let F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=T[Y];return ie===void 0&&(ie=new Jh,T[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=T[Y];return ie===void 0&&(ie=new Jh,T[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=T[Y];return ie===void 0&&(ie=new Jh,T[Y]=ie),ie.getHandSpace()};function V(Y){const ie=C.indexOf(Y.inputSource);if(ie===-1)return;const ge=T[ie];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,f||c),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Z(){a.removeEventListener("select",V),a.removeEventListener("selectstart",V),a.removeEventListener("selectend",V),a.removeEventListener("squeeze",V),a.removeEventListener("squeezestart",V),a.removeEventListener("squeezeend",V),a.removeEventListener("end",Z),a.removeEventListener("inputsourceschange",te);for(let Y=0;Y<T.length;Y++){const ie=C[Y];ie!==null&&(C[Y]=null,T[Y].disconnect(ie))}F=null,O=null,w.reset(),e.setRenderTarget(y),g=null,_=null,v=null,a=null,L=null,Ee.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(G.width,G.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){l=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){h=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||c},this.setReferenceSpace=function(Y){f=Y},this.getBaseLayer=function(){return _!==null?_:g},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(y=e.getRenderTarget(),a.addEventListener("select",V),a.addEventListener("selectstart",V),a.addEventListener("selectend",V),a.addEventListener("squeeze",V),a.addEventListener("squeezestart",V),a.addEventListener("squeezeend",V),a.addEventListener("end",Z),a.addEventListener("inputsourceschange",te),x.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(G),a.renderState.layers===void 0){const ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};g=new XRWebGLLayer(a,t,ie),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),L=new Ui(g.framebufferWidth,g.framebufferHeight,{format:Ni,type:Lr,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ie=null,ge=null,re=null;x.depth&&(re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?Oa:Pa,ge=x.stencil?za:Is);const K={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:l};v=new XRWebGLBinding(a,t),_=v.createProjectionLayer(K),a.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),L=new Ui(_.textureWidth,_.textureHeight,{format:Ni,type:Lr,depthTexture:new hg(_.textureWidth,_.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(d),f=null,c=await a.requestReferenceSpace(h),Ee.setContext(a),Ee.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function te(Y){for(let ie=0;ie<Y.removed.length;ie++){const ge=Y.removed[ie],re=C.indexOf(ge);re>=0&&(C[re]=null,T[re].disconnect(ge))}for(let ie=0;ie<Y.added.length;ie++){const ge=Y.added[ie];let re=C.indexOf(ge);if(re===-1){for(let de=0;de<T.length;de++)if(de>=C.length){C.push(ge),re=de;break}else if(C[de]===null){C[de]=ge,re=de;break}if(re===-1)break}const K=T[re];K&&K.connect(ge)}}const Q=new j,oe=new j;function B(Y,ie,ge){Q.setFromMatrixPosition(ie.matrixWorld),oe.setFromMatrixPosition(ge.matrixWorld);const re=Q.distanceTo(oe),K=ie.projectionMatrix.elements,de=ge.projectionMatrix.elements,he=K[14]/(K[10]-1),Le=K[14]/(K[10]+1),Pe=(K[9]+1)/K[5],Oe=(K[9]-1)/K[5],$=(K[8]-1)/K[0],it=(de[8]+1)/de[0],Ze=he*$,Ie=he*it,ye=re/(-$+it),De=ye*-$;if(ie.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(De),Y.translateZ(ye),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),K[10]===-1)Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Ce=he+ye,N=Le+ye,A=Ze-De,ne=Ie+(re-De),fe=Pe*Le/N*Ce,ce=Oe*Le/N*Ce;Y.projectionMatrix.makePerspective(A,ne,fe,ce,Ce,N),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ue(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let ie=Y.near,ge=Y.far;w.texture!==null&&(w.depthNear>0&&(ie=w.depthNear),w.depthFar>0&&(ge=w.depthFar)),R.near=U.near=z.near=ie,R.far=U.far=z.far=ge,(F!==R.near||O!==R.far)&&(a.updateRenderState({depthNear:R.near,depthFar:R.far}),F=R.near,O=R.far),z.layers.mask=Y.layers.mask|2,U.layers.mask=Y.layers.mask|4,R.layers.mask=z.layers.mask|U.layers.mask;const re=Y.parent,K=R.cameras;ue(R,re);for(let de=0;de<K.length;de++)ue(K[de],re);K.length===2?B(R,z,U):R.projectionMatrix.copy(z.projectionMatrix),X(Y,R,re)};function X(Y,ie,ge){ge===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ho*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(_===null&&g===null))return d},this.setFoveation=function(Y){d=Y,_!==null&&(_.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(R)};let k=null;function q(Y,ie){if(m=ie.getViewerPose(f||c),E=ie,m!==null){const ge=m.views;g!==null&&(e.setRenderTargetFramebuffer(L,g.framebuffer),e.setRenderTarget(L));let re=!1;ge.length!==R.cameras.length&&(R.cameras.length=0,re=!0);for(let de=0;de<ge.length;de++){const he=ge[de];let Le=null;if(g!==null)Le=g.getViewport(he);else{const Oe=v.getViewSubImage(_,he);Le=Oe.viewport,de===0&&(e.setRenderTargetTextures(L,Oe.colorTexture,_.ignoreDepthValues?void 0:Oe.depthStencilTexture),e.setRenderTarget(L))}let Pe=b[de];Pe===void 0&&(Pe=new Jn,Pe.layers.enable(de),Pe.viewport=new gn,b[de]=Pe),Pe.matrix.fromArray(he.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(he.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Le.x,Le.y,Le.width,Le.height),de===0&&(R.matrix.copy(Pe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),re===!0&&R.cameras.push(Pe)}const K=a.enabledFeatures;if(K&&K.includes("depth-sensing")){const de=v.getDepthInformation(ge[0]);de&&de.isValid&&de.texture&&w.init(e,de,a.renderState)}}for(let ge=0;ge<T.length;ge++){const re=C[ge],K=T[ge];re!==null&&K!==void 0&&K.update(re,ie,f||c)}k&&k(Y,ie),ie.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ie}),E=null}const Ee=new ug;Ee.setAnimationLoop(q),this.setAnimationLoop=function(Y){k=Y},this.dispose=function(){}}}const bs=new ar,l4=new Kt;function c4(s,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function r(x,y){y.color.getRGB(x.fogColor.value,og(s)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function a(x,y,L,T,C){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(x,y):y.isMeshToonMaterial?(l(x,y),v(x,y)):y.isMeshPhongMaterial?(l(x,y),m(x,y)):y.isMeshStandardMaterial?(l(x,y),_(x,y),y.isMeshPhysicalMaterial&&g(x,y,C)):y.isMeshMatcapMaterial?(l(x,y),E(x,y)):y.isMeshDepthMaterial?l(x,y):y.isMeshDistanceMaterial?(l(x,y),w(x,y)):y.isMeshNormalMaterial?l(x,y):y.isLineBasicMaterial?(c(x,y),y.isLineDashedMaterial&&h(x,y)):y.isPointsMaterial?d(x,y,L,T):y.isSpriteMaterial?f(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===ni&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===ni&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const L=e.get(y),T=L.envMap,C=L.envMapRotation;T&&(x.envMap.value=T,bs.copy(C),bs.x*=-1,bs.y*=-1,bs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),x.envMapRotation.value.setFromMatrix4(l4.makeRotationFromEuler(bs)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function c(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function h(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function d(x,y,L,T){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*L,x.scale.value=T*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function f(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function m(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function v(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function _(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function g(x,y,L){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ni&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,y){y.matcap&&(x.matcap.value=y.matcap)}function w(x,y){const L=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function u4(s,e,t,r){let a={},l={},c=[];const h=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function d(L,T){const C=T.program;r.uniformBlockBinding(L,C)}function f(L,T){let C=a[L.id];C===void 0&&(E(L),C=m(L),a[L.id]=C,L.addEventListener("dispose",x));const G=T.program;r.updateUBOMapping(L,G);const I=e.render.frame;l[L.id]!==I&&(_(L),l[L.id]=I)}function m(L){const T=v();L.__bindingPointIndex=T;const C=s.createBuffer(),G=L.__size,I=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,G,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,C),C}function v(){for(let L=0;L<h;L++)if(c.indexOf(L)===-1)return c.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(L){const T=a[L.id],C=L.uniforms,G=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let I=0,z=C.length;I<z;I++){const U=Array.isArray(C[I])?C[I]:[C[I]];for(let b=0,R=U.length;b<R;b++){const F=U[b];if(g(F,I,b,G)===!0){const O=F.__offset,V=Array.isArray(F.value)?F.value:[F.value];let Z=0;for(let te=0;te<V.length;te++){const Q=V[te],oe=w(Q);typeof Q=="number"||typeof Q=="boolean"?(F.__data[0]=Q,s.bufferSubData(s.UNIFORM_BUFFER,O+Z,F.__data)):Q.isMatrix3?(F.__data[0]=Q.elements[0],F.__data[1]=Q.elements[1],F.__data[2]=Q.elements[2],F.__data[3]=0,F.__data[4]=Q.elements[3],F.__data[5]=Q.elements[4],F.__data[6]=Q.elements[5],F.__data[7]=0,F.__data[8]=Q.elements[6],F.__data[9]=Q.elements[7],F.__data[10]=Q.elements[8],F.__data[11]=0):(Q.toArray(F.__data,Z),Z+=oe.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(L,T,C,G){const I=L.value,z=T+"_"+C;if(G[z]===void 0)return typeof I=="number"||typeof I=="boolean"?G[z]=I:G[z]=I.clone(),!0;{const U=G[z];if(typeof I=="number"||typeof I=="boolean"){if(U!==I)return G[z]=I,!0}else if(U.equals(I)===!1)return U.copy(I),!0}return!1}function E(L){const T=L.uniforms;let C=0;const G=16;for(let z=0,U=T.length;z<U;z++){const b=Array.isArray(T[z])?T[z]:[T[z]];for(let R=0,F=b.length;R<F;R++){const O=b[R],V=Array.isArray(O.value)?O.value:[O.value];for(let Z=0,te=V.length;Z<te;Z++){const Q=V[Z],oe=w(Q),B=C%G,ue=B%oe.boundary,X=B+ue;C+=ue,X!==0&&G-X<oe.storage&&(C+=G-X),O.__data=new Float32Array(oe.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=C,C+=oe.storage}}}const I=C%G;return I>0&&(C+=G-I),L.__size=C,L.__cache={},this}function w(L){const T={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(T.boundary=4,T.storage=4):L.isVector2?(T.boundary=8,T.storage=8):L.isVector3||L.isColor?(T.boundary=16,T.storage=12):L.isVector4?(T.boundary=16,T.storage=16):L.isMatrix3?(T.boundary=48,T.storage=48):L.isMatrix4?(T.boundary=64,T.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),T}function x(L){const T=L.target;T.removeEventListener("dispose",x);const C=c.indexOf(T.__bindingPointIndex);c.splice(C,1),s.deleteBuffer(a[T.id]),delete a[T.id],delete l[T.id]}function y(){for(const L in a)s.deleteBuffer(a[L]);c=[],a={},l={}}return{bind:d,update:f,dispose:y}}class df{constructor(e={}){const{canvas:t=e_(),context:r=null,depth:a=!0,stencil:l=!1,alpha:c=!1,antialias:h=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=c;const E=new Uint32Array(4),w=new Int32Array(4);let x=null,y=null;const L=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Sn,this.toneMapping=ns,this.toneMappingExposure=1;const C=this;let G=!1,I=0,z=0,U=null,b=-1,R=null;const F=new gn,O=new gn;let V=null;const Z=new Qe(0);let te=0,Q=t.width,oe=t.height,B=1,ue=null,X=null;const k=new gn(0,0,Q,oe),q=new gn(0,0,Q,oe);let Ee=!1;const Y=new uf;let ie=!1,ge=!1;const re=new Kt,K=new Kt,de=new j,he=new gn,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pe=!1;function Oe(){return U===null?B:1}let $=r;function it(D,ae){return t.getContext(D,ae)}try{const D={alpha:!0,depth:a,stencil:l,antialias:h,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ef}`),t.addEventListener("webglcontextlost",Ae,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",qe,!1),$===null){const ae="webgl2";if($=it(ae,D),$===null)throw it(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ze,Ie,ye,De,Ce,N,A,ne,fe,ce,pe,Ue,Te,we,Ye,be,je,tt,Je,We,ot,rt,yt,ee;function Be(){Ze=new g8($),Ze.init(),rt=new t4($,Ze),Ie=new u8($,Ze,e,rt),ye=new J3($,Ze),Ie.reverseDepthBuffer&&_&&ye.buffers.depth.setReversed(!0),De=new _8($),Ce=new z3,N=new e4($,Ze,ye,Ce,Ie,rt,De),A=new d8(C),ne=new m8(C),fe=new A_($),yt=new l8($,fe),ce=new v8($,fe,De,yt),pe=new M8($,ce,fe,De),Je=new y8($,Ie,N),be=new h8(Ce),Ue=new F3(C,A,ne,Ze,Ie,yt,be),Te=new c4(C,Ce),we=new k3,Ye=new Z3(Ze),tt=new o8(C,A,ne,ye,pe,g,d),je=new $3(C,pe,Ie),ee=new u4($,De,Ie,ye),We=new c8($,Ze,De),ot=new x8($,Ze,De),De.programs=Ue.programs,C.capabilities=Ie,C.extensions=Ze,C.properties=Ce,C.renderLists=we,C.shadowMap=je,C.state=ye,C.info=De}Be();const ve=new o4(C,$);this.xr=ve,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const D=Ze.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Ze.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(D){D!==void 0&&(B=D,this.setSize(Q,oe,!1))},this.getSize=function(D){return D.set(Q,oe)},this.setSize=function(D,ae,_e=!0){if(ve.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=D,oe=ae,t.width=Math.floor(D*B),t.height=Math.floor(ae*B),_e===!0&&(t.style.width=D+"px",t.style.height=ae+"px"),this.setViewport(0,0,D,ae)},this.getDrawingBufferSize=function(D){return D.set(Q*B,oe*B).floor()},this.setDrawingBufferSize=function(D,ae,_e){Q=D,oe=ae,B=_e,t.width=Math.floor(D*_e),t.height=Math.floor(ae*_e),this.setViewport(0,0,D,ae)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(k)},this.setViewport=function(D,ae,_e,Me){D.isVector4?k.set(D.x,D.y,D.z,D.w):k.set(D,ae,_e,Me),ye.viewport(F.copy(k).multiplyScalar(B).round())},this.getScissor=function(D){return D.copy(q)},this.setScissor=function(D,ae,_e,Me){D.isVector4?q.set(D.x,D.y,D.z,D.w):q.set(D,ae,_e,Me),ye.scissor(O.copy(q).multiplyScalar(B).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(D){ye.setScissorTest(Ee=D)},this.setOpaqueSort=function(D){ue=D},this.setTransparentSort=function(D){X=D},this.getClearColor=function(D){return D.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(D=!0,ae=!0,_e=!0){let Me=0;if(D){let le=!1;if(U!==null){const Ve=U.texture.format;le=Ve===lf||Ve===of||Ve===af}if(le){const Ve=U.texture.type,ke=Ve===Lr||Ve===Is||Ve===Vo||Ve===za||Ve===nf||Ve===rf,ut=tt.getClearColor(),lt=tt.getClearAlpha(),Mt=ut.r,Et=ut.g,ht=ut.b;ke?(E[0]=Mt,E[1]=Et,E[2]=ht,E[3]=lt,$.clearBufferuiv($.COLOR,0,E)):(w[0]=Mt,w[1]=Et,w[2]=ht,w[3]=lt,$.clearBufferiv($.COLOR,0,w))}else Me|=$.COLOR_BUFFER_BIT}ae&&(Me|=$.DEPTH_BUFFER_BIT),_e&&(Me|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$.clear(Me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ae,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),we.dispose(),Ye.dispose(),Ce.dispose(),A.dispose(),ne.dispose(),pe.dispose(),yt.dispose(),ee.dispose(),Ue.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",di),ve.removeEventListener("sessionend",pn),jn.stop()};function Ae(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function Xe(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const D=De.autoReset,ae=je.enabled,_e=je.autoUpdate,Me=je.needsUpdate,le=je.type;Be(),De.autoReset=D,je.enabled=ae,je.autoUpdate=_e,je.needsUpdate=Me,je.type=le}function qe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function nt(D){const ae=D.target;ae.removeEventListener("dispose",nt),zt(ae)}function zt(D){Zt(D),Ce.remove(D)}function Zt(D){const ae=Ce.get(D).programs;ae!==void 0&&(ae.forEach(function(_e){Ue.releaseProgram(_e)}),D.isShaderMaterial&&Ue.releaseShaderCache(D))}this.renderBufferDirect=function(D,ae,_e,Me,le,Ve){ae===null&&(ae=Le);const ke=le.isMesh&&le.matrixWorld.determinant()<0,ut=Yi(D,ae,_e,Me,le);ye.setMaterial(Me,ke);let lt=_e.index,Mt=1;if(Me.wireframe===!0){if(lt=ce.getWireframeAttribute(_e),lt===void 0)return;Mt=2}const Et=_e.drawRange,ht=_e.attributes.position;let It=Et.start*Mt,Nt=(Et.start+Et.count)*Mt;Ve!==null&&(It=Math.max(It,Ve.start*Mt),Nt=Math.min(Nt,(Ve.start+Ve.count)*Mt)),lt!==null?(It=Math.max(It,0),Nt=Math.min(Nt,lt.count)):ht!=null&&(It=Math.max(It,0),Nt=Math.min(Nt,ht.count));const Ct=Nt-It;if(Ct<0||Ct===1/0)return;yt.setup(le,Me,ut,_e,lt);let Xt,St=We;if(lt!==null&&(Xt=fe.get(lt),St=ot,St.setIndex(Xt)),le.isMesh)Me.wireframe===!0?(ye.setLineWidth(Me.wireframeLinewidth*Oe()),St.setMode($.LINES)):St.setMode($.TRIANGLES);else if(le.isLine){let ft=Me.linewidth;ft===void 0&&(ft=1),ye.setLineWidth(ft*Oe()),le.isLineSegments?St.setMode($.LINES):le.isLineLoop?St.setMode($.LINE_LOOP):St.setMode($.LINE_STRIP)}else le.isPoints?St.setMode($.POINTS):le.isSprite&&St.setMode($.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)St.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(Ze.get("WEBGL_multi_draw"))St.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const ft=le._multiDrawStarts,en=le._multiDrawCounts,Ot=le._multiDrawCount,Re=lt?fe.get(lt).bytesPerElement:1,gt=Ce.get(Me).currentProgram.getUniforms();for(let vt=0;vt<Ot;vt++)gt.setValue($,"_gl_DrawID",vt),St.render(ft[vt]/Re,en[vt])}else if(le.isInstancedMesh)St.renderInstances(It,Ct,le.count);else if(_e.isInstancedBufferGeometry){const ft=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,en=Math.min(_e.instanceCount,ft);St.renderInstances(It,Ct,en)}else St.render(It,Ct)};function st(D,ae,_e){D.transparent===!0&&D.side===Wn&&D.forceSinglePass===!1?(D.side=ni,D.needsUpdate=!0,fi(D,ae,_e),D.side=Pr,D.needsUpdate=!0,fi(D,ae,_e),D.side=Wn):fi(D,ae,_e)}this.compile=function(D,ae,_e=null){_e===null&&(_e=D),y=Ye.get(_e),y.init(ae),T.push(y),_e.traverseVisible(function(le){le.isLight&&le.layers.test(ae.layers)&&(y.pushLight(le),le.castShadow&&y.pushShadow(le))}),D!==_e&&D.traverseVisible(function(le){le.isLight&&le.layers.test(ae.layers)&&(y.pushLight(le),le.castShadow&&y.pushShadow(le))}),y.setupLights();const Me=new Set;return D.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const Ve=le.material;if(Ve)if(Array.isArray(Ve))for(let ke=0;ke<Ve.length;ke++){const ut=Ve[ke];st(ut,_e,le),Me.add(ut)}else st(Ve,_e,le),Me.add(Ve)}),T.pop(),y=null,Me},this.compileAsync=function(D,ae,_e=null){const Me=this.compile(D,ae,_e);return new Promise(le=>{function Ve(){if(Me.forEach(function(ke){Ce.get(ke).currentProgram.isReady()&&Me.delete(ke)}),Me.size===0){le(D);return}setTimeout(Ve,10)}Ze.get("KHR_parallel_shader_compile")!==null?Ve():setTimeout(Ve,10)})};let Bt=null;function At(D){Bt&&Bt(D)}function di(){jn.stop()}function pn(){jn.start()}const jn=new ug;jn.setAnimationLoop(At),typeof self<"u"&&jn.setContext(self),this.setAnimationLoop=function(D){Bt=D,ve.setAnimationLoop(D),D===null?jn.stop():jn.start()},ve.addEventListener("sessionstart",di),ve.addEventListener("sessionend",pn),this.render=function(D,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(ae),ae=ve.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,ae,U),y=Ye.get(D,T.length),y.init(ae),T.push(y),K.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),Y.setFromProjectionMatrix(K),ge=this.localClippingEnabled,ie=be.init(this.clippingPlanes,ge),x=we.get(D,L.length),x.init(),L.push(x),ve.enabled===!0&&ve.isPresenting===!0){const Ve=C.xr.getDepthSensingMesh();Ve!==null&&Xn(Ve,ae,-1/0,C.sortObjects)}Xn(D,ae,0,C.sortObjects),x.finish(),C.sortObjects===!0&&x.sort(ue,X),Pe=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Pe&&tt.addToRenderList(x,D),this.info.render.frame++,ie===!0&&be.beginShadows();const _e=y.state.shadowsArray;je.render(_e,D,ae),ie===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const Me=x.opaque,le=x.transmissive;if(y.setupLights(),ae.isArrayCamera){const Ve=ae.cameras;if(le.length>0)for(let ke=0,ut=Ve.length;ke<ut;ke++){const lt=Ve[ke];Mi(Me,le,D,lt)}Pe&&tt.render(D);for(let ke=0,ut=Ve.length;ke<ut;ke++){const lt=Ve[ke];ii(x,D,lt,lt.viewport)}}else le.length>0&&Mi(Me,le,D,ae),Pe&&tt.render(D),ii(x,D,ae);U!==null&&(N.updateMultisampleRenderTarget(U),N.updateRenderTargetMipmap(U)),D.isScene===!0&&D.onAfterRender(C,D,ae),yt.resetDefaultState(),b=-1,R=null,T.pop(),T.length>0?(y=T[T.length-1],ie===!0&&be.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,L.pop(),L.length>0?x=L[L.length-1]:x=null};function Xn(D,ae,_e,Me){if(D.visible===!1)return;if(D.layers.test(ae.layers)){if(D.isGroup)_e=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ae);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Y.intersectsSprite(D)){Me&&he.setFromMatrixPosition(D.matrixWorld).applyMatrix4(K);const ke=pe.update(D),ut=D.material;ut.visible&&x.push(D,ke,ut,_e,he.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Y.intersectsObject(D))){const ke=pe.update(D),ut=D.material;if(Me&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),he.copy(D.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),he.copy(ke.boundingSphere.center)),he.applyMatrix4(D.matrixWorld).applyMatrix4(K)),Array.isArray(ut)){const lt=ke.groups;for(let Mt=0,Et=lt.length;Mt<Et;Mt++){const ht=lt[Mt],It=ut[ht.materialIndex];It&&It.visible&&x.push(D,ke,It,_e,he.z,ht)}}else ut.visible&&x.push(D,ke,ut,_e,he.z,null)}}const Ve=D.children;for(let ke=0,ut=Ve.length;ke<ut;ke++)Xn(Ve[ke],ae,_e,Me)}function ii(D,ae,_e,Me){const le=D.opaque,Ve=D.transmissive,ke=D.transparent;y.setupLightsView(_e),ie===!0&&be.setGlobalState(C.clippingPlanes,_e),Me&&ye.viewport(F.copy(Me)),le.length>0&&_n(le,ae,_e),Ve.length>0&&_n(Ve,ae,_e),ke.length>0&&_n(ke,ae,_e),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Mi(D,ae,_e,Me){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[Me.id]===void 0&&(y.state.transmissionRenderTarget[Me.id]=new Ui(1,1,{generateMipmaps:!0,type:Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float")?Cr:Lr,minFilter:ts,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Gt.workingColorSpace}));const Ve=y.state.transmissionRenderTarget[Me.id],ke=Me.viewport||F;Ve.setSize(ke.z,ke.w);const ut=C.getRenderTarget();C.setRenderTarget(Ve),C.getClearColor(Z),te=C.getClearAlpha(),te<1&&C.setClearColor(16777215,.5),C.clear(),Pe&&tt.render(_e);const lt=C.toneMapping;C.toneMapping=ns;const Mt=Me.viewport;if(Me.viewport!==void 0&&(Me.viewport=void 0),y.setupLightsView(Me),ie===!0&&be.setGlobalState(C.clippingPlanes,Me),_n(D,_e,Me),N.updateMultisampleRenderTarget(Ve),N.updateRenderTargetMipmap(Ve),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ht=0,It=ae.length;ht<It;ht++){const Nt=ae[ht],Ct=Nt.object,Xt=Nt.geometry,St=Nt.material,ft=Nt.group;if(St.side===Wn&&Ct.layers.test(Me.layers)){const en=St.side;St.side=ni,St.needsUpdate=!0,Xi(Ct,_e,Me,Xt,St,ft),St.side=en,St.needsUpdate=!0,Et=!0}}Et===!0&&(N.updateMultisampleRenderTarget(Ve),N.updateRenderTargetMipmap(Ve))}C.setRenderTarget(ut),C.setClearColor(Z,te),Mt!==void 0&&(Me.viewport=Mt),C.toneMapping=lt}function _n(D,ae,_e){const Me=ae.isScene===!0?ae.overrideMaterial:null;for(let le=0,Ve=D.length;le<Ve;le++){const ke=D[le],ut=ke.object,lt=ke.geometry,Mt=Me===null?ke.material:Me,Et=ke.group;ut.layers.test(_e.layers)&&Xi(ut,ae,_e,lt,Mt,Et)}}function Xi(D,ae,_e,Me,le,Ve){D.onBeforeRender(C,ae,_e,Me,le,Ve),D.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),le.onBeforeRender(C,ae,_e,Me,D,Ve),le.transparent===!0&&le.side===Wn&&le.forceSinglePass===!1?(le.side=ni,le.needsUpdate=!0,C.renderBufferDirect(_e,ae,Me,le,D,Ve),le.side=Pr,le.needsUpdate=!0,C.renderBufferDirect(_e,ae,Me,le,D,Ve),le.side=Wn):C.renderBufferDirect(_e,ae,Me,le,D,Ve),D.onAfterRender(C,ae,_e,Me,le,Ve)}function fi(D,ae,_e){ae.isScene!==!0&&(ae=Le);const Me=Ce.get(D),le=y.state.lights,Ve=y.state.shadowsArray,ke=le.state.version,ut=Ue.getParameters(D,le.state,Ve,ae,_e),lt=Ue.getProgramCacheKey(ut);let Mt=Me.programs;Me.environment=D.isMeshStandardMaterial?ae.environment:null,Me.fog=ae.fog,Me.envMap=(D.isMeshStandardMaterial?ne:A).get(D.envMap||Me.environment),Me.envMapRotation=Me.environment!==null&&D.envMap===null?ae.environmentRotation:D.envMapRotation,Mt===void 0&&(D.addEventListener("dispose",nt),Mt=new Map,Me.programs=Mt);let Et=Mt.get(lt);if(Et!==void 0){if(Me.currentProgram===Et&&Me.lightsStateVersion===ke)return Jt(D,ut),Et}else ut.uniforms=Ue.getUniforms(D),D.onBeforeCompile(ut,C),Et=Ue.acquireProgram(ut,lt),Mt.set(lt,Et),Me.uniforms=ut.uniforms;const ht=Me.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(ht.clippingPlanes=be.uniform),Jt(D,ut),Me.needsLights=cn(D),Me.lightsStateVersion=ke,Me.needsLights&&(ht.ambientLightColor.value=le.state.ambient,ht.lightProbe.value=le.state.probe,ht.directionalLights.value=le.state.directional,ht.directionalLightShadows.value=le.state.directionalShadow,ht.spotLights.value=le.state.spot,ht.spotLightShadows.value=le.state.spotShadow,ht.rectAreaLights.value=le.state.rectArea,ht.ltc_1.value=le.state.rectAreaLTC1,ht.ltc_2.value=le.state.rectAreaLTC2,ht.pointLights.value=le.state.point,ht.pointLightShadows.value=le.state.pointShadow,ht.hemisphereLights.value=le.state.hemi,ht.directionalShadowMap.value=le.state.directionalShadowMap,ht.directionalShadowMatrix.value=le.state.directionalShadowMatrix,ht.spotShadowMap.value=le.state.spotShadowMap,ht.spotLightMatrix.value=le.state.spotLightMatrix,ht.spotLightMap.value=le.state.spotLightMap,ht.pointShadowMap.value=le.state.pointShadowMap,ht.pointShadowMatrix.value=le.state.pointShadowMatrix),Me.currentProgram=Et,Me.uniformsList=null,Et}function Si(D){if(D.uniformsList===null){const ae=D.currentProgram.getUniforms();D.uniformsList=Lc.seqWithValue(ae.seq,D.uniforms)}return D.uniformsList}function Jt(D,ae){const _e=Ce.get(D);_e.outputColorSpace=ae.outputColorSpace,_e.batching=ae.batching,_e.batchingColor=ae.batchingColor,_e.instancing=ae.instancing,_e.instancingColor=ae.instancingColor,_e.instancingMorph=ae.instancingMorph,_e.skinning=ae.skinning,_e.morphTargets=ae.morphTargets,_e.morphNormals=ae.morphNormals,_e.morphColors=ae.morphColors,_e.morphTargetsCount=ae.morphTargetsCount,_e.numClippingPlanes=ae.numClippingPlanes,_e.numIntersection=ae.numClipIntersection,_e.vertexAlphas=ae.vertexAlphas,_e.vertexTangents=ae.vertexTangents,_e.toneMapping=ae.toneMapping}function Yi(D,ae,_e,Me,le){ae.isScene!==!0&&(ae=Le),N.resetTextureUnits();const Ve=ae.fog,ke=Me.isMeshStandardMaterial?ae.environment:null,ut=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Va,lt=(Me.isMeshStandardMaterial?ne:A).get(Me.envMap||ke),Mt=Me.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,Et=!!_e.attributes.tangent&&(!!Me.normalMap||Me.anisotropy>0),ht=!!_e.morphAttributes.position,It=!!_e.morphAttributes.normal,Nt=!!_e.morphAttributes.color;let Ct=ns;Me.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ct=C.toneMapping);const Xt=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,St=Xt!==void 0?Xt.length:0,ft=Ce.get(Me),en=y.state.lights;if(ie===!0&&(ge===!0||D!==R)){const Qt=D===R&&Me.id===b;be.setState(Me,D,Qt)}let Ot=!1;Me.version===ft.__version?(ft.needsLights&&ft.lightsStateVersion!==en.state.version||ft.outputColorSpace!==ut||le.isBatchedMesh&&ft.batching===!1||!le.isBatchedMesh&&ft.batching===!0||le.isBatchedMesh&&ft.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&ft.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&ft.instancing===!1||!le.isInstancedMesh&&ft.instancing===!0||le.isSkinnedMesh&&ft.skinning===!1||!le.isSkinnedMesh&&ft.skinning===!0||le.isInstancedMesh&&ft.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&ft.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&ft.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&ft.instancingMorph===!1&&le.morphTexture!==null||ft.envMap!==lt||Me.fog===!0&&ft.fog!==Ve||ft.numClippingPlanes!==void 0&&(ft.numClippingPlanes!==be.numPlanes||ft.numIntersection!==be.numIntersection)||ft.vertexAlphas!==Mt||ft.vertexTangents!==Et||ft.morphTargets!==ht||ft.morphNormals!==It||ft.morphColors!==Nt||ft.toneMapping!==Ct||ft.morphTargetsCount!==St)&&(Ot=!0):(Ot=!0,ft.__version=Me.version);let Re=ft.currentProgram;Ot===!0&&(Re=fi(Me,ae,le));let gt=!1,vt=!1,Lt=!1;const pt=Re.getUniforms(),bt=ft.uniforms;if(ye.useProgram(Re.program)&&(gt=!0,vt=!0,Lt=!0),Me.id!==b&&(b=Me.id,vt=!0),gt||R!==D){ye.buffers.depth.getReversed()?(re.copy(D.projectionMatrix),n_(re),i_(re),pt.setValue($,"projectionMatrix",re)):pt.setValue($,"projectionMatrix",D.projectionMatrix),pt.setValue($,"viewMatrix",D.matrixWorldInverse);const Tt=pt.map.cameraPosition;Tt!==void 0&&Tt.setValue($,de.setFromMatrixPosition(D.matrixWorld)),Ie.logarithmicDepthBuffer&&pt.setValue($,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(Me.isMeshPhongMaterial||Me.isMeshToonMaterial||Me.isMeshLambertMaterial||Me.isMeshBasicMaterial||Me.isMeshStandardMaterial||Me.isShaderMaterial)&&pt.setValue($,"isOrthographic",D.isOrthographicCamera===!0),R!==D&&(R=D,vt=!0,Lt=!0)}if(le.isSkinnedMesh){pt.setOptional($,le,"bindMatrix"),pt.setOptional($,le,"bindMatrixInverse");const Qt=le.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),pt.setValue($,"boneTexture",Qt.boneTexture,N))}le.isBatchedMesh&&(pt.setOptional($,le,"batchingTexture"),pt.setValue($,"batchingTexture",le._matricesTexture,N),pt.setOptional($,le,"batchingIdTexture"),pt.setValue($,"batchingIdTexture",le._indirectTexture,N),pt.setOptional($,le,"batchingColorTexture"),le._colorsTexture!==null&&pt.setValue($,"batchingColorTexture",le._colorsTexture,N));const kt=_e.morphAttributes;if((kt.position!==void 0||kt.normal!==void 0||kt.color!==void 0)&&Je.update(le,_e,Re),(vt||ft.receiveShadow!==le.receiveShadow)&&(ft.receiveShadow=le.receiveShadow,pt.setValue($,"receiveShadow",le.receiveShadow)),Me.isMeshGouraudMaterial&&Me.envMap!==null&&(bt.envMap.value=lt,bt.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),Me.isMeshStandardMaterial&&Me.envMap===null&&ae.environment!==null&&(bt.envMapIntensity.value=ae.environmentIntensity),vt&&(pt.setValue($,"toneMappingExposure",C.toneMappingExposure),ft.needsLights&&Ei(bt,Lt),Ve&&Me.fog===!0&&Te.refreshFogUniforms(bt,Ve),Te.refreshMaterialUniforms(bt,Me,B,oe,y.state.transmissionRenderTarget[D.id]),Lc.upload($,Si(ft),bt,N)),Me.isShaderMaterial&&Me.uniformsNeedUpdate===!0&&(Lc.upload($,Si(ft),bt,N),Me.uniformsNeedUpdate=!1),Me.isSpriteMaterial&&pt.setValue($,"center",le.center),pt.setValue($,"modelViewMatrix",le.modelViewMatrix),pt.setValue($,"normalMatrix",le.normalMatrix),pt.setValue($,"modelMatrix",le.matrixWorld),Me.isShaderMaterial||Me.isRawShaderMaterial){const Qt=Me.uniformsGroups;for(let Tt=0,qt=Qt.length;Tt<qt;Tt++){const ri=Qt[Tt];ee.update(ri,Re),ee.bind(ri,Re)}}return Re}function Ei(D,ae){D.ambientLightColor.needsUpdate=ae,D.lightProbe.needsUpdate=ae,D.directionalLights.needsUpdate=ae,D.directionalLightShadows.needsUpdate=ae,D.pointLights.needsUpdate=ae,D.pointLightShadows.needsUpdate=ae,D.spotLights.needsUpdate=ae,D.spotLightShadows.needsUpdate=ae,D.rectAreaLights.needsUpdate=ae,D.hemisphereLights.needsUpdate=ae}function cn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(D,ae,_e){Ce.get(D.texture).__webglTexture=ae,Ce.get(D.depthTexture).__webglTexture=_e;const Me=Ce.get(D);Me.__hasExternalTextures=!0,Me.__autoAllocateDepthBuffer=_e===void 0,Me.__autoAllocateDepthBuffer||Ze.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Me.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,ae){const _e=Ce.get(D);_e.__webglFramebuffer=ae,_e.__useDefaultFramebuffer=ae===void 0},this.setRenderTarget=function(D,ae=0,_e=0){U=D,I=ae,z=_e;let Me=!0,le=null,Ve=!1,ke=!1;if(D){const lt=Ce.get(D);if(lt.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer($.FRAMEBUFFER,null),Me=!1;else if(lt.__webglFramebuffer===void 0)N.setupRenderTarget(D);else if(lt.__hasExternalTextures)N.rebindTextures(D,Ce.get(D.texture).__webglTexture,Ce.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const ht=D.depthTexture;if(lt.__boundDepthTexture!==ht){if(ht!==null&&Ce.has(ht)&&(D.width!==ht.image.width||D.height!==ht.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(D)}}const Mt=D.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(ke=!0);const Et=Ce.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Et[ae])?le=Et[ae][_e]:le=Et[ae],Ve=!0):D.samples>0&&N.useMultisampledRTT(D)===!1?le=Ce.get(D).__webglMultisampledFramebuffer:Array.isArray(Et)?le=Et[_e]:le=Et,F.copy(D.viewport),O.copy(D.scissor),V=D.scissorTest}else F.copy(k).multiplyScalar(B).floor(),O.copy(q).multiplyScalar(B).floor(),V=Ee;if(ye.bindFramebuffer($.FRAMEBUFFER,le)&&Me&&ye.drawBuffers(D,le),ye.viewport(F),ye.scissor(O),ye.setScissorTest(V),Ve){const lt=Ce.get(D.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+ae,lt.__webglTexture,_e)}else if(ke){const lt=Ce.get(D.texture),Mt=ae||0;$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,lt.__webglTexture,_e||0,Mt)}b=-1},this.readRenderTargetPixels=function(D,ae,_e,Me,le,Ve,ke){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=Ce.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0&&(ut=ut[ke]),ut){ye.bindFramebuffer($.FRAMEBUFFER,ut);try{const lt=D.texture,Mt=lt.format,Et=lt.type;if(!Ie.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=D.width-Me&&_e>=0&&_e<=D.height-le&&$.readPixels(ae,_e,Me,le,rt.convert(Mt),rt.convert(Et),Ve)}finally{const lt=U!==null?Ce.get(U).__webglFramebuffer:null;ye.bindFramebuffer($.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(D,ae,_e,Me,le,Ve,ke){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=Ce.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ke!==void 0&&(ut=ut[ke]),ut){const lt=D.texture,Mt=lt.format,Et=lt.type;if(!Ie.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ae>=0&&ae<=D.width-Me&&_e>=0&&_e<=D.height-le){ye.bindFramebuffer($.FRAMEBUFFER,ut);const ht=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,ht),$.bufferData($.PIXEL_PACK_BUFFER,Ve.byteLength,$.STREAM_READ),$.readPixels(ae,_e,Me,le,rt.convert(Mt),rt.convert(Et),0);const It=U!==null?Ce.get(U).__webglFramebuffer:null;ye.bindFramebuffer($.FRAMEBUFFER,It);const Nt=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await t_($,Nt,4),$.bindBuffer($.PIXEL_PACK_BUFFER,ht),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,Ve),$.deleteBuffer(ht),$.deleteSync(Nt),Ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,ae=null,_e=0){D.isTexture!==!0&&(No("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ae=arguments[0]||null,D=arguments[1]);const Me=Math.pow(2,-_e),le=Math.floor(D.image.width*Me),Ve=Math.floor(D.image.height*Me),ke=ae!==null?ae.x:0,ut=ae!==null?ae.y:0;N.setTexture2D(D,0),$.copyTexSubImage2D($.TEXTURE_2D,_e,0,0,ke,ut,le,Ve),ye.unbindTexture()},this.copyTextureToTexture=function(D,ae,_e=null,Me=null,le=0){D.isTexture!==!0&&(No("WebGLRenderer: copyTextureToTexture function signature has changed."),Me=arguments[0]||null,D=arguments[1],ae=arguments[2],le=arguments[3]||0,_e=null);let Ve,ke,ut,lt,Mt,Et,ht,It,Nt;const Ct=D.isCompressedTexture?D.mipmaps[le]:D.image;_e!==null?(Ve=_e.max.x-_e.min.x,ke=_e.max.y-_e.min.y,ut=_e.isBox3?_e.max.z-_e.min.z:1,lt=_e.min.x,Mt=_e.min.y,Et=_e.isBox3?_e.min.z:0):(Ve=Ct.width,ke=Ct.height,ut=Ct.depth||1,lt=0,Mt=0,Et=0),Me!==null?(ht=Me.x,It=Me.y,Nt=Me.z):(ht=0,It=0,Nt=0);const Xt=rt.convert(ae.format),St=rt.convert(ae.type);let ft;ae.isData3DTexture?(N.setTexture3D(ae,0),ft=$.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(N.setTexture2DArray(ae,0),ft=$.TEXTURE_2D_ARRAY):(N.setTexture2D(ae,0),ft=$.TEXTURE_2D),$.pixelStorei($.UNPACK_FLIP_Y_WEBGL,ae.flipY),$.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),$.pixelStorei($.UNPACK_ALIGNMENT,ae.unpackAlignment);const en=$.getParameter($.UNPACK_ROW_LENGTH),Ot=$.getParameter($.UNPACK_IMAGE_HEIGHT),Re=$.getParameter($.UNPACK_SKIP_PIXELS),gt=$.getParameter($.UNPACK_SKIP_ROWS),vt=$.getParameter($.UNPACK_SKIP_IMAGES);$.pixelStorei($.UNPACK_ROW_LENGTH,Ct.width),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ct.height),$.pixelStorei($.UNPACK_SKIP_PIXELS,lt),$.pixelStorei($.UNPACK_SKIP_ROWS,Mt),$.pixelStorei($.UNPACK_SKIP_IMAGES,Et);const Lt=D.isDataArrayTexture||D.isData3DTexture,pt=ae.isDataArrayTexture||ae.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const bt=Ce.get(D),kt=Ce.get(ae),Qt=Ce.get(bt.__renderTarget),Tt=Ce.get(kt.__renderTarget);ye.bindFramebuffer($.READ_FRAMEBUFFER,Qt.__webglFramebuffer),ye.bindFramebuffer($.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let qt=0;qt<ut;qt++)Lt&&$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ce.get(D).__webglTexture,le,Et+qt),D.isDepthTexture?(pt&&$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Ce.get(ae).__webglTexture,le,Nt+qt),$.blitFramebuffer(lt,Mt,Ve,ke,ht,It,Ve,ke,$.DEPTH_BUFFER_BIT,$.NEAREST)):pt?$.copyTexSubImage3D(ft,le,ht,It,Nt+qt,lt,Mt,Ve,ke):$.copyTexSubImage2D(ft,le,ht,It,Nt+qt,lt,Mt,Ve,ke);ye.bindFramebuffer($.READ_FRAMEBUFFER,null),ye.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else pt?D.isDataTexture||D.isData3DTexture?$.texSubImage3D(ft,le,ht,It,Nt,Ve,ke,ut,Xt,St,Ct.data):ae.isCompressedArrayTexture?$.compressedTexSubImage3D(ft,le,ht,It,Nt,Ve,ke,ut,Xt,Ct.data):$.texSubImage3D(ft,le,ht,It,Nt,Ve,ke,ut,Xt,St,Ct):D.isDataTexture?$.texSubImage2D($.TEXTURE_2D,le,ht,It,Ve,ke,Xt,St,Ct.data):D.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,le,ht,It,Ct.width,Ct.height,Xt,Ct.data):$.texSubImage2D($.TEXTURE_2D,le,ht,It,Ve,ke,Xt,St,Ct);$.pixelStorei($.UNPACK_ROW_LENGTH,en),$.pixelStorei($.UNPACK_IMAGE_HEIGHT,Ot),$.pixelStorei($.UNPACK_SKIP_PIXELS,Re),$.pixelStorei($.UNPACK_SKIP_ROWS,gt),$.pixelStorei($.UNPACK_SKIP_IMAGES,vt),le===0&&ae.generateMipmaps&&$.generateMipmap(ft),ye.unbindTexture()},this.copyTextureToTexture3D=function(D,ae,_e=null,Me=null,le=0){return D.isTexture!==!0&&(No("WebGLRenderer: copyTextureToTexture3D function signature has changed."),_e=arguments[0]||null,Me=arguments[1]||null,D=arguments[2],ae=arguments[3],le=arguments[4]||0),No('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ae,_e,Me,le)},this.initRenderTarget=function(D){Ce.get(D).__webglFramebuffer===void 0&&N.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?N.setTextureCube(D,0):D.isData3DTexture?N.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?N.setTexture2DArray(D,0):N.setTexture2D(D,0),ye.unbindTexture()},this.resetState=function(){I=0,z=0,U=null,ye.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}}class ff{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Qe(e),this.density=t}clone(){return new ff(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}let Da=class extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ar,this.environmentIntensity=1,this.environmentRotation=new ar,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};class h4{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yd,this.updateRanges=[],this.version=0,this.uuid=br()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let a=0,l=this.stride;a<l;a++)this.array[e+a]=t.array[r+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=br()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=br()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $n=new j;class zc{constructor(e,t,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix4(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)$n.fromBufferAttribute(this,t),$n.applyNormalMatrix(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)$n.fromBufferAttribute(this,t),$n.transformDirection(e),this.setXYZ(t,$n.x,$n.y,$n.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=ji(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Yt(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ji(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ji(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ji(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ji(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),r=Yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),r=Yt(r,this.array),a=Yt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Yt(t,this.array),r=Yt(r,this.array),a=Yt(a,this.array),l=Yt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return new vn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new zc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gg extends Us{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ea;const bo=new j,wa=new j,Ta=new j,Aa=new Ge,Ro=new Ge,vg=new Kt,vc=new j,Po=new j,xc=new j,Bm=new Ge,Qh=new Ge,Vm=new Ge;class d4 extends dn{constructor(e=new gg){if(super(),this.isSprite=!0,this.type="Sprite",Ea===void 0){Ea=new xn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new h4(t,5);Ea.setIndex([0,1,2,0,2,3]),Ea.setAttribute("position",new zc(r,3,0,!1)),Ea.setAttribute("uv",new zc(r,2,3,!1))}this.geometry=Ea,this.material=e,this.center=new Ge(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wa.setFromMatrixScale(this.matrixWorld),vg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ta.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wa.multiplyScalar(-Ta.z);const r=this.material.rotation;let a,l;r!==0&&(l=Math.cos(r),a=Math.sin(r));const c=this.center;_c(vc.set(-.5,-.5,0),Ta,c,wa,a,l),_c(Po.set(.5,-.5,0),Ta,c,wa,a,l),_c(xc.set(.5,.5,0),Ta,c,wa,a,l),Bm.set(0,0),Qh.set(1,0),Vm.set(1,1);let h=e.ray.intersectTriangle(vc,Po,xc,!1,bo);if(h===null&&(_c(Po.set(-.5,.5,0),Ta,c,wa,a,l),Qh.set(0,1),h=e.ray.intersectTriangle(vc,xc,Po,!1,bo),h===null))return;const d=e.ray.origin.distanceTo(bo);d<e.near||d>e.far||t.push({distance:d,point:bo.clone(),uv:Ii.getInterpolation(bo,vc,Po,xc,Bm,Qh,Vm,new Ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function _c(s,e,t,r,a,l){Aa.subVectors(s,t).addScalar(.5).multiply(r),a!==void 0?(Ro.x=l*Aa.x-a*Aa.y,Ro.y=a*Aa.x+l*Aa.y):Ro.copy(Aa),s.copy(e),s.x+=Ro.x,s.y+=Ro.y,s.applyMatrix4(vg)}class f4 extends zn{constructor(e=null,t=1,r=1,a,l,c,h,d,f=yi,m=yi,v,_){super(null,c,h,d,f,m,a,l,v,_),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hm extends vn{constructor(e,t,r,a=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ca=new Kt,Gm=new Kt,yc=[],Wm=new Ns,p4=new Kt,Lo=new jt,Do=new Ga;class Ia extends jt{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hm(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<r;a++)this.setMatrixAt(a,p4)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ns),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Ca),Wm.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(Wm)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ga),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,Ca),Do.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(Do)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,a=this.morphTexture.source.data.data,l=r.length+1,c=e*l+1;for(let h=0;h<r.length;h++)r[h]=a[c+h]}raycast(e,t){const r=this.matrixWorld,a=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(r),e.ray.intersectsSphere(Do)!==!1))for(let l=0;l<a;l++){this.getMatrixAt(l,Ca),Gm.multiplyMatrices(r,Ca),Lo.matrixWorld=Gm,Lo.raycast(e,yc);for(let c=0,h=yc.length;c<h;c++){const d=yc[c];d.instanceId=l,d.object=this,t.push(d)}yc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Hm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const r=t.morphTargetInfluences,a=r.length+1;this.morphTexture===null&&(this.morphTexture=new f4(new Float32Array(a*this.count),a,this.count,sf,sr));const l=this.morphTexture.source.data.data;let c=0;for(let f=0;f<r.length;f++)c+=r[f];const h=this.geometry.morphTargetsRelative?1:1-c,d=a*e;l[d]=h,l.set(r,d+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class xg extends Us{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Zm=new Kt,$d=new ng,Mc=new Ga,Sc=new j;class Wo extends dn{constructor(e=new xn,t=new xg){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Mc.copy(r.boundingSphere),Mc.applyMatrix4(a),Mc.radius+=l,e.ray.intersectsSphere(Mc)===!1)return;Zm.copy(a).invert(),$d.copy(e.ray).applyMatrix4(Zm);const h=l/((this.scale.x+this.scale.y+this.scale.z)/3),d=h*h,f=r.index,v=r.attributes.position;if(f!==null){const _=Math.max(0,c.start),g=Math.min(f.count,c.start+c.count);for(let E=_,w=g;E<w;E++){const x=f.getX(E);Sc.fromBufferAttribute(v,x),jm(Sc,x,d,a,e,t,this)}}else{const _=Math.max(0,c.start),g=Math.min(v.count,c.start+c.count);for(let E=_,w=g;E<w;E++)Sc.fromBufferAttribute(v,E),jm(Sc,E,d,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const h=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=l}}}}}function jm(s,e,t,r,a,l,c){const h=$d.distanceSqToPoint(s);if(h<t){const d=new j;$d.closestPointToPoint(s,d),d.applyMatrix4(r);const f=a.ray.origin.distanceTo(d);if(f<a.near||f>a.far)return;l.push({distance:f,distanceToRay:Math.sqrt(h),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class rs extends zn{constructor(e,t,r,a,l,c,h,d,f){super(e,t,r,a,l,c,h,d,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class or{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let a=0;const l=r.length;let c;t?c=t:c=e*r[l-1];let h=0,d=l-1,f;for(;h<=d;)if(a=Math.floor(h+(d-h)/2),f=r[a]-c,f<0)h=a+1;else if(f>0)d=a-1;else{d=a;break}if(a=d,r[a]===c)return a/(l-1);const m=r[a],_=r[a+1]-m,g=(c-m)/_;return(a+g)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const c=this.getPoint(a),h=this.getPoint(l),d=t||(c.isVector2?new Ge:new j);return d.copy(h).sub(c).normalize(),d}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new j,a=[],l=[],c=[],h=new j,d=new Kt;for(let g=0;g<=e;g++){const E=g/e;a[g]=this.getTangentAt(E,new j)}l[0]=new j,c[0]=new j;let f=Number.MAX_VALUE;const m=Math.abs(a[0].x),v=Math.abs(a[0].y),_=Math.abs(a[0].z);m<=f&&(f=m,r.set(1,0,0)),v<=f&&(f=v,r.set(0,1,0)),_<=f&&r.set(0,0,1),h.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],h),c[0].crossVectors(a[0],l[0]);for(let g=1;g<=e;g++){if(l[g]=l[g-1].clone(),c[g]=c[g-1].clone(),h.crossVectors(a[g-1],a[g]),h.length()>Number.EPSILON){h.normalize();const E=Math.acos(In(a[g-1].dot(a[g]),-1,1));l[g].applyMatrix4(d.makeRotationAxis(h,E))}c[g].crossVectors(a[g],l[g])}if(t===!0){let g=Math.acos(In(l[0].dot(l[e]),-1,1));g/=e,a[0].dot(h.crossVectors(l[0],l[e]))>0&&(g=-g);for(let E=1;E<=e;E++)l[E].applyMatrix4(d.makeRotationAxis(a[E],g*E)),c[E].crossVectors(a[E],l[E])}return{tangents:a,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class pf extends or{constructor(e=0,t=0,r=1,a=1,l=0,c=Math.PI*2,h=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=h,this.aRotation=d}getPoint(e,t=new Ge){const r=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(c?l=0:l=a),this.aClockwise===!0&&!c&&(l===a?l=-a:l=l-a);const h=this.aStartAngle+e*l;let d=this.aX+this.xRadius*Math.cos(h),f=this.aY+this.yRadius*Math.sin(h);if(this.aRotation!==0){const m=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=d-this.aX,g=f-this.aY;d=_*m-g*v+this.aX,f=_*v+g*m+this.aY}return r.set(d,f)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class m4 extends pf{constructor(e,t,r,a,l,c){super(e,t,r,r,a,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function mf(){let s=0,e=0,t=0,r=0;function a(l,c,h,d){s=l,e=h,t=-3*l+3*c-2*h-d,r=2*l-2*c+h+d}return{initCatmullRom:function(l,c,h,d,f){a(c,h,f*(h-l),f*(d-c))},initNonuniformCatmullRom:function(l,c,h,d,f,m,v){let _=(c-l)/f-(h-l)/(f+m)+(h-c)/m,g=(h-c)/m-(d-c)/(m+v)+(d-h)/v;_*=m,g*=m,a(c,h,_,g)},calc:function(l){const c=l*l,h=c*l;return s+e*l+t*c+r*h}}}const Ec=new j,ed=new mf,td=new mf,nd=new mf;class Oo extends or{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new j){const r=t,a=this.points,l=a.length,c=(l-(this.closed?0:1))*e;let h=Math.floor(c),d=c-h;this.closed?h+=h>0?0:(Math.floor(Math.abs(h)/l)+1)*l:d===0&&h===l-1&&(h=l-2,d=1);let f,m;this.closed||h>0?f=a[(h-1)%l]:(Ec.subVectors(a[0],a[1]).add(a[0]),f=Ec);const v=a[h%l],_=a[(h+1)%l];if(this.closed||h+2<l?m=a[(h+2)%l]:(Ec.subVectors(a[l-1],a[l-2]).add(a[l-1]),m=Ec),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let E=Math.pow(f.distanceToSquared(v),g),w=Math.pow(v.distanceToSquared(_),g),x=Math.pow(_.distanceToSquared(m),g);w<1e-4&&(w=1),E<1e-4&&(E=w),x<1e-4&&(x=w),ed.initNonuniformCatmullRom(f.x,v.x,_.x,m.x,E,w,x),td.initNonuniformCatmullRom(f.y,v.y,_.y,m.y,E,w,x),nd.initNonuniformCatmullRom(f.z,v.z,_.z,m.z,E,w,x)}else this.curveType==="catmullrom"&&(ed.initCatmullRom(f.x,v.x,_.x,m.x,this.tension),td.initCatmullRom(f.y,v.y,_.y,m.y,this.tension),nd.initCatmullRom(f.z,v.z,_.z,m.z,this.tension));return r.set(ed.calc(d),td.calc(d),nd.calc(d)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new j().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Xm(s,e,t,r,a){const l=(r-e)*.5,c=(a-t)*.5,h=s*s,d=s*h;return(2*t-2*r+l+c)*d+(-3*t+3*r-2*l-c)*h+l*s+t}function g4(s,e){const t=1-s;return t*t*e}function v4(s,e){return 2*(1-s)*s*e}function x4(s,e){return s*s*e}function ko(s,e,t,r){return g4(s,e)+v4(s,t)+x4(s,r)}function _4(s,e){const t=1-s;return t*t*t*e}function y4(s,e){const t=1-s;return 3*t*t*s*e}function M4(s,e){return 3*(1-s)*s*s*e}function S4(s,e){return s*s*s*e}function Bo(s,e,t,r,a){return _4(s,e)+y4(s,t)+M4(s,r)+S4(s,a)}class _g extends or{constructor(e=new Ge,t=new Ge,r=new Ge,a=new Ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new Ge){const r=t,a=this.v0,l=this.v1,c=this.v2,h=this.v3;return r.set(Bo(e,a.x,l.x,c.x,h.x),Bo(e,a.y,l.y,c.y,h.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class E4 extends or{constructor(e=new j,t=new j,r=new j,a=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new j){const r=t,a=this.v0,l=this.v1,c=this.v2,h=this.v3;return r.set(Bo(e,a.x,l.x,c.x,h.x),Bo(e,a.y,l.y,c.y,h.y),Bo(e,a.z,l.z,c.z,h.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class yg extends or{constructor(e=new Ge,t=new Ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ge){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class w4 extends or{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Mg extends or{constructor(e=new Ge,t=new Ge,r=new Ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Ge){const r=t,a=this.v0,l=this.v1,c=this.v2;return r.set(ko(e,a.x,l.x,c.x),ko(e,a.y,l.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sg extends or{constructor(e=new j,t=new j,r=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new j){const r=t,a=this.v0,l=this.v1,c=this.v2;return r.set(ko(e,a.x,l.x,c.x),ko(e,a.y,l.y,c.y),ko(e,a.z,l.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eg extends or{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ge){const r=t,a=this.points,l=(a.length-1)*e,c=Math.floor(l),h=l-c,d=a[c===0?c:c-1],f=a[c],m=a[c>a.length-2?a.length-1:c+1],v=a[c>a.length-3?a.length-1:c+2];return r.set(Xm(h,d.x,f.x,m.x,v.x),Xm(h,d.y,f.y,m.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new Ge().fromArray(a))}return this}}var Kd=Object.freeze({__proto__:null,ArcCurve:m4,CatmullRomCurve3:Oo,CubicBezierCurve:_g,CubicBezierCurve3:E4,EllipseCurve:pf,LineCurve:yg,LineCurve3:w4,QuadraticBezierCurve:Mg,QuadraticBezierCurve3:Sg,SplineCurve:Eg});class T4 extends or{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kd[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),a=this.getCurveLengths();let l=0;for(;l<a.length;){if(a[l]>=r){const c=a[l]-r,h=this.curves[l],d=h.getLength(),f=d===0?0:1-c/d;return h.getPointAt(f,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,a=this.curves.length;r<a;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let a=0,l=this.curves;a<l.length;a++){const c=l[a],h=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,d=c.getPoints(h);for(let f=0;f<d.length;f++){const m=d[f];r&&r.equals(m)||(t.push(m),r=m)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const a=e.curves[t];this.curves.push(new Kd[a.type]().fromJSON(a))}return this}}class A4 extends T4{constructor(e){super(),this.type="Path",this.currentPoint=new Ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new yg(this.currentPoint.clone(),new Ge(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,a){const l=new Mg(this.currentPoint.clone(),new Ge(e,t),new Ge(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}bezierCurveTo(e,t,r,a,l,c){const h=new _g(this.currentPoint.clone(),new Ge(e,t),new Ge(r,a),new Ge(l,c));return this.curves.push(h),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new Eg(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,a,l,c){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+h,t+d,r,a,l,c),this}absarc(e,t,r,a,l,c){return this.absellipse(e,t,r,r,a,l,c),this}ellipse(e,t,r,a,l,c,h,d){const f=this.currentPoint.x,m=this.currentPoint.y;return this.absellipse(e+f,t+m,r,a,l,c,h,d),this}absellipse(e,t,r,a,l,c,h,d){const f=new pf(e,t,r,a,l,c,h,d);if(this.curves.length>0){const v=f.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(f);const m=f.getPoint(1);return this.currentPoint.copy(m),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class gf extends xn{constructor(e=[new Ge(0,-.5),new Ge(.5,0),new Ge(0,.5)],t=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:a},t=Math.floor(t),a=In(a,0,Math.PI*2);const l=[],c=[],h=[],d=[],f=[],m=1/t,v=new j,_=new Ge,g=new j,E=new j,w=new j;let x=0,y=0;for(let L=0;L<=e.length-1;L++)switch(L){case 0:x=e[L+1].x-e[L].x,y=e[L+1].y-e[L].y,g.x=y*1,g.y=-x,g.z=y*0,w.copy(g),g.normalize(),d.push(g.x,g.y,g.z);break;case e.length-1:d.push(w.x,w.y,w.z);break;default:x=e[L+1].x-e[L].x,y=e[L+1].y-e[L].y,g.x=y*1,g.y=-x,g.z=y*0,E.copy(g),g.x+=w.x,g.y+=w.y,g.z+=w.z,g.normalize(),d.push(g.x,g.y,g.z),w.copy(E)}for(let L=0;L<=t;L++){const T=r+L*m*a,C=Math.sin(T),G=Math.cos(T);for(let I=0;I<=e.length-1;I++){v.x=e[I].x*C,v.y=e[I].y,v.z=e[I].x*G,c.push(v.x,v.y,v.z),_.x=L/t,_.y=I/(e.length-1),h.push(_.x,_.y);const z=d[3*I+0]*C,U=d[3*I+1],b=d[3*I+0]*G;f.push(z,U,b)}}for(let L=0;L<t;L++)for(let T=0;T<e.length-1;T++){const C=T+L*e.length,G=C,I=C+e.length,z=C+e.length+1,U=C+1;l.push(G,I,U),l.push(z,U,I)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("uv",new Vt(h,2)),this.setAttribute("normal",new Vt(f,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gf(e.points,e.segments,e.phiStart,e.phiLength)}}class vf extends gf{constructor(e=1,t=1,r=4,a=8){const l=new A4;l.absarc(0,-t/2,e,Math.PI*1.5,0),l.absarc(0,t/2,e,0,Math.PI*.5),super(l.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:r,radialSegments:a}}static fromJSON(e){return new vf(e.radius,e.length,e.capSegments,e.radialSegments)}}class Xo extends xn{constructor(e=1,t=1,r=1,a=32,l=1,c=!1,h=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:c,thetaStart:h,thetaLength:d};const f=this;a=Math.floor(a),l=Math.floor(l);const m=[],v=[],_=[],g=[];let E=0;const w=[],x=r/2;let y=0;L(),c===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(m),this.setAttribute("position",new Vt(v,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2));function L(){const C=new j,G=new j;let I=0;const z=(t-e)/r;for(let U=0;U<=l;U++){const b=[],R=U/l,F=R*(t-e)+e;for(let O=0;O<=a;O++){const V=O/a,Z=V*d+h,te=Math.sin(Z),Q=Math.cos(Z);G.x=F*te,G.y=-R*r+x,G.z=F*Q,v.push(G.x,G.y,G.z),C.set(te,z,Q).normalize(),_.push(C.x,C.y,C.z),g.push(V,1-R),b.push(E++)}w.push(b)}for(let U=0;U<a;U++)for(let b=0;b<l;b++){const R=w[b][U],F=w[b+1][U],O=w[b+1][U+1],V=w[b][U+1];(e>0||b!==0)&&(m.push(R,F,V),I+=3),(t>0||b!==l-1)&&(m.push(F,O,V),I+=3)}f.addGroup(y,I,0),y+=I}function T(C){const G=E,I=new Ge,z=new j;let U=0;const b=C===!0?e:t,R=C===!0?1:-1;for(let O=1;O<=a;O++)v.push(0,x*R,0),_.push(0,R,0),g.push(.5,.5),E++;const F=E;for(let O=0;O<=a;O++){const Z=O/a*d+h,te=Math.cos(Z),Q=Math.sin(Z);z.x=b*Q,z.y=x*R,z.z=b*te,v.push(z.x,z.y,z.z),_.push(0,R,0),I.x=te*.5+.5,I.y=Q*.5*R+.5,g.push(I.x,I.y),E++}for(let O=0;O<a;O++){const V=G+O,Z=F+O;C===!0?m.push(Z,Z+1,V):m.push(Z+1,Z,V),U+=3}f.addGroup(y,U,C===!0?1:2),y+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xo(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xf extends Xo{constructor(e=1,t=1,r=32,a=1,l=!1,c=0,h=Math.PI*2){super(0,e,t,r,a,l,c,h),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:a,openEnded:l,thetaStart:c,thetaLength:h}}static fromJSON(e){return new xf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wc extends xn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,c=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:c,thetaLength:h},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const d=Math.min(c+h,Math.PI);let f=0;const m=[],v=new j,_=new j,g=[],E=[],w=[],x=[];for(let y=0;y<=r;y++){const L=[],T=y/r;let C=0;y===0&&c===0?C=.5/t:y===r&&d===Math.PI&&(C=-.5/t);for(let G=0;G<=t;G++){const I=G/t;v.x=-e*Math.cos(a+I*l)*Math.sin(c+T*h),v.y=e*Math.cos(c+T*h),v.z=e*Math.sin(a+I*l)*Math.sin(c+T*h),E.push(v.x,v.y,v.z),_.copy(v).normalize(),w.push(_.x,_.y,_.z),x.push(I+C,1-T),L.push(f++)}m.push(L)}for(let y=0;y<r;y++)for(let L=0;L<t;L++){const T=m[y][L+1],C=m[y][L],G=m[y+1][L],I=m[y+1][L+1];(y!==0||c>0)&&g.push(T,C,I),(y!==r-1||d<Math.PI)&&g.push(C,G,I)}this.setIndex(g),this.setAttribute("position",new Vt(E,3)),this.setAttribute("normal",new Vt(w,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zc extends xn{constructor(e=new Sg(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,r=1,a=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:a,closed:l};const c=e.computeFrenetFrames(t,l);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;const h=new j,d=new j,f=new Ge;let m=new j;const v=[],_=[],g=[],E=[];w(),this.setIndex(E),this.setAttribute("position",new Vt(v,3)),this.setAttribute("normal",new Vt(_,3)),this.setAttribute("uv",new Vt(g,2));function w(){for(let T=0;T<t;T++)x(T);x(l===!1?t:0),L(),y()}function x(T){m=e.getPointAt(T/t,m);const C=c.normals[T],G=c.binormals[T];for(let I=0;I<=a;I++){const z=I/a*Math.PI*2,U=Math.sin(z),b=-Math.cos(z);d.x=b*C.x+U*G.x,d.y=b*C.y+U*G.y,d.z=b*C.z+U*G.z,d.normalize(),_.push(d.x,d.y,d.z),h.x=m.x+r*d.x,h.y=m.y+r*d.y,h.z=m.z+r*d.z,v.push(h.x,h.y,h.z)}}function y(){for(let T=1;T<=t;T++)for(let C=1;C<=a;C++){const G=(a+1)*(T-1)+(C-1),I=(a+1)*T+(C-1),z=(a+1)*T+C,U=(a+1)*(T-1)+C;E.push(G,I,U),E.push(I,z,U)}}function L(){for(let T=0;T<=t;T++)for(let C=0;C<=a;C++)f.x=T/t,f.y=C/a,g.push(f.x,f.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Zc(new Kd[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class id extends Us{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=K1,this.normalScale=new Ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ar,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Ym={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class C4{constructor(e,t,r){const a=this;let l=!1,c=0,h=0,d;const f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(m){h++,l===!1&&a.onStart!==void 0&&a.onStart(m,c,h),l=!0},this.itemEnd=function(m){c++,a.onProgress!==void 0&&a.onProgress(m,c,h),c===h&&(l=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(m){a.onError!==void 0&&a.onError(m)},this.resolveURL=function(m){return d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,v){return f.push(m,v),this},this.removeHandler=function(m){const v=f.indexOf(m);return v!==-1&&f.splice(v,2),this},this.getHandler=function(m){for(let v=0,_=f.length;v<_;v+=2){const g=f[v],E=f[v+1];if(g.global&&(g.lastIndex=0),g.test(m))return E}return null}}}const b4=new C4;class _f{constructor(e){this.manager=e!==void 0?e:b4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(a,l){r.load(e,a,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}_f.DEFAULT_MATERIAL_NAME="__DEFAULT";class R4 extends _f{constructor(e){super(e)}load(e,t,r,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,c=Ym.get(e);if(c!==void 0)return l.manager.itemStart(e),setTimeout(function(){t&&t(c),l.manager.itemEnd(e)},0),c;const h=Go("img");function d(){m(),Ym.add(e,this),t&&t(this),l.manager.itemEnd(e)}function f(v){m(),a&&a(v),l.manager.itemError(e),l.manager.itemEnd(e)}function m(){h.removeEventListener("load",d,!1),h.removeEventListener("error",f,!1)}return h.addEventListener("load",d,!1),h.addEventListener("error",f,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),l.manager.itemStart(e),h.src=e,h}}class P4 extends _f{constructor(e){super(e)}load(e,t,r,a){const l=new zn,c=new R4(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(h){l.image=h,l.needsUpdate=!0,t!==void 0&&t(l)},r,a),l}}class wg extends dn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const rd=new Kt,qm=new j,$m=new j;class L4{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ge(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uf,this._frameExtents=new Ge(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;qm.setFromMatrixPosition(e.matrixWorld),t.position.copy(qm),$m.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($m),t.updateMatrixWorld(),rd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(rd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class D4 extends L4{constructor(){super(new Hc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Km extends wg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new D4}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class I4 extends wg{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class N4{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Jm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Jm(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ef}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ef);let sd=!1;function U4(s,e){const t=matchMedia("(prefers-reduced-motion: reduce)").matches;let r,a=null,l=sd;const c=e.closest(".cinema-stage");!sd&&nn.ctx&&fetch("./audio/rush.mp3").then(O=>O.arrayBuffer()).then(O=>nn.ctx.decodeAudioData(O)).then(O=>{r=O}).catch(()=>{});const h=new Da,d=new Jn(54,1,.04,40),f=new ti,m=new ti;h.add(f),f.add(m);const v=new Wc(1,28,18),_=new xf(1,1,7),g=new id({color:12433056,roughness:.36}),E=new id({color:1576729,roughness:.26}),w=new Zn({color:196867}),x=new Zn({color:16776161}),y=new Zn({color:11666445}),L=new id({color:5507091,roughness:.21});function T(O,V,Z,te,Q,oe,B,ue){const X=new jt(v,V);return X.position.set(Z,te,Q),X.scale.set(oe,B,ue),O.add(X),X}function C(O,V,Z,te){const Q=new Ia(_,V,Z),oe=new dn;for(let B=0;B<Z;B++)te(oe,B),oe.updateMatrix(),Q.setMatrixAt(B,oe.matrix);return O.add(Q),Q}const G=new jt(new Qn(30,30),new Zn({transparent:!0,color:327688,depthWrite:!1}));G.position.z=-12,h.add(G),T(f,E,0,.1,-.28,1.26,1.65,.83),T(f,g,0,.7,.06,1.02,.92,.72),T(f,w,0,-.56,.36,.95,1.18,.5),T(f,L,0,.09,.78,.85,.19,.24),T(m,E,0,0,.32,.94,.33,.72),T(m,L,0,.13,.69,.79,.18,.38);const I=[];for(const O of[-1,1]){T(f,E,O*.97,.12,.17,.23,.95,.46).rotation.z=-O*.22,T(f,w,O*.46,.65,.65,.43,.46,.23).rotation.z=-O*.25,T(f,y,O*.45,.63,.88,.084,.085,.044),T(f,w,O*.45,.63,.905,.074,.073,.038),T(f,x,O*.45,.63,.944,.029,.035,.015);for(let Z=0;Z<5;Z++)T(f,w,O*(.26+Z*.083),.33,.81-Z*.018,.011,.16+.12*Math.sin(Z*9),.012);T(f,w,O*.092,.28,.8,.059,.14,.08).rotation.z=O*.33;const V=new ti;I.push(V),f.add(V),V.position.set(O*1.08,-.5,-.4);for(let Z=0;Z<4;Z++)T(V,E,O*(.63+Z*.24),.32+Z*.29,.18,.144,1.46,.17).rotation.z=O*(.63+Z*.16),T(V,E,O*(1.55+Z*.33),.7+Z*.32,.94,.105,.95,.125).rotation.x=-.96}C(f,E,60,(O,V)=>{const Z=V*2.4,te=1.48+.38*Math.sin(V*31);O.position.set(te*Math.sin(Z),.25+te*Math.cos(Z),-.4),O.rotation.set(.37*Math.sin(V),0,-Z),O.scale.set(.18,1.1+.44*Math.sin(V*57),.22)});for(const O of[0,1])C(O?m:f,g,42,(V,Z)=>{const te=(Z%21-10)/13,Q=.31+.135*Math.cos(Z*2.7)+.17*Math.sin(Z*17)**2;V.position.set(te,O?.2+Q/2+te*te*.25:.04-Q/2+te*te*.14,1.03-te*te*.41-(Z>=21?.15:0)),V.rotation.set(.09*Math.cos(Z),0,(O?0:Math.PI)+te*(O?.32:-.32)+.12*Math.sin(Z*46)),V.scale.set(.061,Q,.072)});const z=new Km(16771799,1.4),U=new Km(15664933,5);z.position.set(-2,3,2),U.position.set(3,-1,-1),h.add(z,U,new I4(16758440,.32));function b(){l=!0,c==null||c.classList.remove("startled")}function R(O,V,Z){if(l)return;if(V){a!==null&&b();return}const te=performance.now();if(a===null){if(!O||document.hidden)return;a=te,sd=!0,c==null||c.classList.add("startled");const{ctx:Y,master:ie,muted:ge}=nn;if(r&&!ge&&(Y==null?void 0:Y.state)==="running"){const re=Y.createBufferSource();re.buffer=r,re.connect(ie),re.start()}}const Q=(te-a)/1e3;if(Q>1.35){b();return}const oe=Mn.smoothstep,B=t?1:oe(Q,.095,.32),ue=oe(Q,1.03,1.35),X=t?0:Math.sin(Q*56)*Math.exp(-Math.max(Q-.34,0)*3),k=B*(.91+.09*X);d.aspect=Z,d.updateProjectionMatrix(),G.material.opacity=(.28+.72*B)*(1-ue);const q=Math.min(1.25,Z*1.78);f.scale.setScalar(q*(1-ue)),f.position.set((1-B)*.43+X*.045,(B-1)*1.5+X*.028,-8+B*(8-3.85*q-.22)+X*.08),f.rotation.set(.13-.18*B,.09*X,.42*(1-B)-.11+X*.065),m.position.y=-.54-k*1.02,m.rotation.x=-k*.21,I.forEach((Y,ie)=>Y.rotation.z=(ie?1:-1)*(.65-k*.89));const Ee=s.autoClear;s.autoClear=!1,s.clearDepth(),s.render(h,d),s.autoClear=Ee}function F(){b(),h.traverse(O=>{O.isInstancedMesh&&O.dispose()});for(const O of[G.geometry,G.material,v,_,g,E,w,x,y,L])O.dispose()}return{draw:R,dispose:F}}function F4(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");e.beginPath(),e.moveTo(0,68),e.bezierCurveTo(25,34,111,-16,122,10),e.bezierCurveTo(129,41,95,67,68,72),e.bezierCurveTo(113,81,76,122,54,118),e.quadraticCurveTo(20,126,0,68),e.closePath();const t=e.createRadialGradient(14,68,2,34,62,90);t.addColorStop(0,"#452138"),t.addColorStop(.52,"#fffdfa"),t.addColorStop(.87,"#ebac96"),t.addColorStop(1,"#37162c"),e.fillStyle=t,e.fill(),e.lineWidth=5,e.strokeStyle="#421c38",e.stroke();for(const[a,l]of[[109,16],[109,28],[101,41],[90,52],[76,60],[76,87],[67,100],[54,107],[41,106]])e.beginPath(),e.moveTo(1,68),e.lineTo(a,l),e.lineWidth=1.6,e.strokeStyle="#4b1f4266",e.stroke(),e.beginPath(),e.arc(a,l,3,0,Math.PI*2),e.fillStyle="white",e.fill();const r=new rs(s);return r.colorSpace=Sn,r}function z4(s,e){const t=matchMedia("(prefers-reduced-motion: reduce)").matches,r=F4(),a=Array.from({length:t?0:96},(G,I)=>({perch:I<6?e[I*3]:e[(I*131+18)%e.length],phase:Math.random()*6.28,size:I<6?.34:.2+Math.random()*.18})),l=new Ia(new Qn(1,1).translate(.5,0,0),new Zn({map:r,side:Wn,alphaTest:.28}),a.length*2);l.frustumCulled=!1,a.forEach((G,I)=>{const z=new Qe(["#ffae46","#8feeff","#ffa1da","#fff8b6","#c4a0ff"][I%5]);l.setColorAt(2*I,z),l.setColorAt(2*I+1,z)});const c=new xn,h=390,d=22,f=new vn(new Float32Array((h+d)*3),3);c.setAttribute("position",f);const m=new Float32Array(h+d);m.fill(1,h),c.setAttribute("burst",new vn(m,1));const v=new on({transparent:!0,blending:Ar,depthWrite:!1,uniforms:{night:{value:0},time:{value:0},fade:{value:1},age:{value:5}},vertexShader:`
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
    }`}),_=new Wo(c,v);_.frustumCulled=!1,s.add(l,_);const g=new dn,E=new dn;g.add(E);let w=0,x=5;const y=new j;function L(G,I){t||(y.set(2*G.clientX/innerWidth-1,1-2*G.clientY/innerHeight,.5).unproject(I).sub(I.position).normalize().multiplyScalar(3).add(I.position),x=0)}function T(G,I,z){w+=t?0:G,x+=G,l.visible=I<.97&&z>.01&&!t,l.visible&&(a.forEach(({perch:U,phase:b,size:R},F)=>{const O=w*.86+b,V=Math.max(0,Math.sin(O*.66)+.24)/1.24;g.position.set(U.x+V*1.95*Math.sin(O),U.y+.35+V*(2.15+.35*Math.sin(4*O)),U.z+V*Math.cos(O)*1.6),g.rotation.set(-.65+.24*Math.cos(O),O,.42*Math.sin(O*2)),g.scale.setScalar(R*z*Math.min(1,(1-I)*2)),g.updateMatrixWorld();const Z=.54+.76*Math.sin(w*23+b);for(let te=0;te<2;te++)E.rotation.y=te?Math.PI-Z:Z,E.updateMatrixWorld(),l.setMatrixAt(2*F+te,E.matrixWorld)}),l.instanceMatrix.needsUpdate=!0);for(let U=0;U<h;U++){const b=e[(U*73+7)%e.length],R=U*3.4+w*.6;f.setXYZ(U,b.x+Math.sin(R),b.y+1.24+.92*Math.sin(R*1.65),b.z+Math.cos(R*.81))}for(let U=0;U<d;U++){const b=U*2.4,R=(1-Math.exp(-x*2))*(.32+U*.035);f.setXYZ(h+U,y.x+R*Math.cos(b),x<2?y.y+x*.63+R*Math.sin(b):-50,y.z+R*Math.sin(3*b))}f.needsUpdate=!0,v.uniforms.age.value=x,v.uniforms.time.value=w,v.uniforms.night.value=I,v.uniforms.fade.value=z}function C(){s.remove(l,_),l.dispose(),l.geometry.dispose(),l.material.dispose(),r.dispose(),c.dispose(),v.dispose()}return{update:T,scatter:L,dispose:C}}const Tg={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Yo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const O4=new Hc(-1,1,1,-1,0,1);class k4 extends xn{constructor(){super(),this.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Vt([0,2,0,0,2,0],2))}}const B4=new k4;class Ag{constructor(e){this._mesh=new jt(B4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,O4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class V4 extends Yo{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof on?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fc.clone(e.uniforms),this.material=new on({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ag(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Qm extends Yo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){const a=e.getContext(),l=e.state;l.buffers.color.setMask(!1),l.buffers.depth.setMask(!1),l.buffers.color.setLocked(!0),l.buffers.depth.setLocked(!0);let c,h;this.inverse?(c=0,h=1):(c=1,h=0),l.buffers.stencil.setTest(!0),l.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),l.buffers.stencil.setFunc(a.ALWAYS,c,4294967295),l.buffers.stencil.setClear(h),l.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),l.buffers.color.setLocked(!1),l.buffers.depth.setLocked(!1),l.buffers.color.setMask(!0),l.buffers.depth.setMask(!0),l.buffers.stencil.setLocked(!1),l.buffers.stencil.setFunc(a.EQUAL,1,4294967295),l.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),l.buffers.stencil.setLocked(!0)}}class H4 extends Yo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class G4{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const r=e.getSize(new Ge);this._width=r.width,this._height=r.height,t=new Ui(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new V4(Tg),this.copyPass.material.blending=Tr,this.clock=new N4}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let r=!1;for(let a=0,l=this.passes.length;a<l;a++){const c=this.passes[a];if(c.enabled!==!1){if(c.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),c.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),c.needsSwap){if(r){const h=this.renderer.getContext(),d=this.renderer.state.buffers.stencil;d.setFunc(h.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),d.setFunc(h.EQUAL,1,4294967295)}this.swapBuffers()}Qm!==void 0&&(c instanceof Qm?r=!0:c instanceof H4&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const r=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(r,a),this.renderTarget2.setSize(r,a);for(let l=0;l<this.passes.length;l++)this.passes[l].setSize(r,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class W4 extends Yo{constructor(e,t,r=null,a=null,l=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=a,this.clearAlpha=l,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Qe}render(e,t,r){const a=e.autoClear;e.autoClear=!1;let l,c;this.overrideMaterial!==null&&(c=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(l=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(l),this.overrideMaterial!==null&&(this.scene.overrideMaterial=c),e.autoClear=a}}const Z4={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ba extends Yo{constructor(e,t,r,a){super(),this.strength=t!==void 0?t:1,this.radius=r,this.threshold=a,this.resolution=e!==void 0?new Ge(e.x,e.y):new Ge(256,256),this.clearColor=new Qe(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let l=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);this.renderTargetBright=new Ui(l,c,{type:Cr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){const _=new Ui(l,c,{type:Cr});_.texture.name="UnrealBloomPass.h"+v,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);const g=new Ui(l,c,{type:Cr});g.texture.name="UnrealBloomPass.v"+v,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),l=Math.round(l/2),c=Math.round(c/2)}const h=Z4;this.highPassUniforms=Fc.clone(h.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader}),this.separableBlurMaterials=[];const d=[3,5,7,9,11];l=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(d[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new Ge(1/l,1/c),l=Math.round(l/2),c=Math.round(c/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const m=Tg;this.copyUniforms=Fc.clone(m.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:m.vertexShader,fragmentShader:m.fragmentShader,blending:Ar,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Qe,this.oldClearAlpha=1,this.basic=new Zn,this.fsQuad=new Ag(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let r=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(r,a);for(let l=0;l<this.nMips;l++)this.renderTargetsHorizontal[l].setSize(r,a),this.renderTargetsVertical[l].setSize(r,a),this.separableBlurMaterials[l].uniforms.invSize.value=new Ge(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(e,t,r,a,l){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const c=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),l&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let h=this.renderTargetBright;for(let d=0;d<this.nMips;d++)this.fsQuad.material=this.separableBlurMaterials[d],this.separableBlurMaterials[d].uniforms.colorTexture.value=h.texture,this.separableBlurMaterials[d].uniforms.direction.value=Ba.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[d]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[d].uniforms.colorTexture.value=this.renderTargetsHorizontal[d].texture,this.separableBlurMaterials[d].uniforms.direction.value=Ba.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[d]),e.clear(),this.fsQuad.render(e),h=this.renderTargetsVertical[d];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,l&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=c}getSeperableBlurMaterial(e){const t=[];for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new on({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Ge(.5,.5)},direction:{value:new Ge(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new on({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ba.BlurDirectionX=new Ge(1,0);Ba.BlurDirectionY=new Ge(0,1);function j4(){const s=document.createElement("canvas"),e=920,t=360;s.width=e,s.height=t;const r=s.getContext("2d");r.clearRect(0,0,e,t),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.font='italic 500 124px "Playfair Display", Georgia, serif',r.fillText("pour Jade",e*.5,t*.56);const a=(h,d,f)=>{r.beginPath();for(let m=0;m<=Math.PI*2;m+=.06){const v=16*Math.pow(Math.sin(m),3),_=-(13*Math.cos(m)-5*Math.cos(2*m)-2*Math.cos(3*m)-Math.cos(4*m)),g=h+v*f,E=d+_*f;m===0?r.moveTo(g,E):r.lineTo(g,E)}r.closePath(),r.lineWidth=4.5,r.strokeStyle="#ffffff",r.stroke()};a(e*.24,t*.24,2.3),a(e*.67,t*.22,1.9),a(e*.74,t*.27,1.3),a(e*.17,t*.58,1.45),a(e*.84,t*.56,1.6);const l=r.getImageData(0,0,e,t).data,c=[];for(let h=0;h<t;h+=4)for(let d=0;d<e;d+=4)l[(h*e+d)*4+3]>120&&c.push({nx:d/e-.5,ny:.5-h/t});for(let h=c.length-1;h>0;h--){const d=Math.floor(Math.random()*(h+1));[c[h],c[d]]=[c[d],c[h]]}return c.slice(0,700)}function X4(){const s=new Qn(.036,.9,1,5),e=s.attributes.position;for(let t=0;t<e.count;t++){const r=e.getY(t)+.45,a=r/.9;e.setX(t,e.getX(t)*(1-a*.95)),e.setY(t,r),e.setZ(t,a*a*.18)}return s.computeVertexNormals(),s}function Y4(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),r=512*.5,a=512*.5,l=t.createRadialGradient(r,a,512*.14,r,a,512*.5);l.addColorStop(0,"rgba(255, 250, 232, 0.96)"),l.addColorStop(.32,"rgba(255, 245, 220, 0.42)"),l.addColorStop(.62,"rgba(180, 205, 255, 0.14)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=l,t.fillRect(0,0,512,512);const c=512*.185,h=t.createRadialGradient(r-c*.22,a-c*.22,c*.1,r,a,c);h.addColorStop(0,"#fffef7"),h.addColorStop(.75,"#f7eed8"),h.addColorStop(1,"#dfd2b8"),t.beginPath(),t.arc(r,a,c,0,Math.PI*2),t.fillStyle=h,t.fill(),t.save(),t.beginPath(),t.arc(r,a,c,0,Math.PI*2),t.clip(),[[-.3,-.2,.34,.11],[.24,-.1,.28,.09],[-.1,.28,.38,.1],[.32,.32,.22,.08],[-.45,.22,.2,.07]].forEach(([f,m,v,_])=>{t.beginPath(),t.arc(r+f*c,a+m*c,v*c,0,Math.PI*2),t.fillStyle=`rgba(130, 118, 102, ${_})`,t.fill()}),t.restore();const d=new rs(e);return d.colorSpace=Sn,d.needsUpdate=!0,d}function q4({progressRef:s}){const e=S.useRef(null),t=S.useRef(null),r=S.useRef(null),a=S.useRef(null),l=S.useRef(null),c=S.useRef(null),h=S.useRef(null),d=S.useRef(null),f=S.useRef(null),m=S.useRef(null),v=S.useRef(null),_=S.useRef(null);return S.useEffect(()=>{const g=a.current;if(!g)return;const E=g.clientWidth,w=g.clientHeight,x=new Da,y=new ff("#8e4a44",.023);x.fog=y;const L=new Jn(50,E/w,.04,145),T=new j(0,1.38,6.2),C=new Oo([new j(-4.2,7.6,17.5),new j(1.8,3.35,13.4),new j(.25,2.2,11.3),new j(0,2.34,10.65)]),G=new Oo([new j(0,.5,-4),new j(0,1.4,-12),new j(0,2.6,-18),new j(0,4.45,-21)]),I=E<768||navigator.maxTouchPoints>0,z=new df({antialias:!I,alpha:!1,powerPreference:"high-performance"});z.setPixelRatio(Math.min(window.devicePixelRatio||1,Math.min(1.5,Math.sqrt(78e4/(E*w))))),z.setSize(E,w),z.toneMapping=kc,z.toneMappingExposure=1.02,g.appendChild(z.domElement);const U=U4(z,r.current),b=new G4(z);b.addPass(new W4(x,L));const R=new Ba(new Ge(E,w),.16,.55,.84);b.addPass(R);const F=new on({side:ni,depthWrite:!1,uniforms:{uNight:{value:0}},vertexShader:`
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
      `});x.add(new jt(new Wc(95,32,24),F));const O=new Zn({color:"#142b12"}),V=new jt(new Qn(120,95),O);V.rotation.x=-Math.PI/2,V.position.set(0,-.02,-18),x.add(V);const Z=8500,te=X4(),Q=new on({uniforms:{uTime:{value:0},uNight:{value:0}},vertexShader:`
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
      `,side:Wn}),oe=new Ia(te,Q,Z),B=new dn;for(let Re=0;Re<Z;Re++){const gt=10.6-Math.pow(Math.random(),.74)*45,vt=12+Math.max(0,(11-gt)*.85);let Lt=(Math.random()-.5)*vt*2;gt>5.7&&gt<8.8&&Math.abs(Lt)<1.25&&(Lt=(Lt<0?-1:1)*(1.25+Math.random()*2.5)),B.position.set(Lt,0,gt),B.rotation.set(0,Math.random()*Math.PI*2,(Math.random()-.5)*.25);const pt=.65+Math.random()*.85;B.scale.set(pt,pt*(.65+Math.random()*.55),pt),B.updateMatrix(),oe.setMatrixAt(Re,B.matrix)}oe.instanceMatrix.needsUpdate=!0,x.add(oe);const ue=new P4,X=ue.load("./assets/rose_pink.png");X.colorSpace=Sn,X.anisotropy=8;function k(Re,gt,vt){const Lt=document.createElement("canvas");Lt.width=Lt.height=256;const pt=Lt.getContext("2d");pt.translate(128,128);for(let kt=0;kt<2;kt++){for(let Qt=0;Qt<vt;Qt++){pt.rotate(2*Math.PI/vt);const Tt=pt.createLinearGradient(0,-118,0,-12);Tt.addColorStop(0,"#fff5db"),Tt.addColorStop(.24,Re),Tt.addColorStop(1,gt),pt.fillStyle=Tt,pt.shadowColor="#40062399",pt.shadowBlur=5,pt.beginPath(),pt.ellipse(0,-67,21,49+5*Math.sin(Qt*42),.07,0,Math.PI*2),pt.fill()}pt.scale(.74,.74),pt.rotate(.26)}pt.shadowBlur=0;for(let kt=0;kt<350;kt++){const Qt=kt*2.4,Tt=Math.sqrt(kt)*2.65;pt.fillStyle=kt%3?"#ffc135":"#aa5309",pt.beginPath(),pt.arc(Math.cos(Qt)*Tt,Math.sin(Qt)*Tt,3,0,Math.PI*2),pt.fill()}const bt=new rs(Lt);return bt.colorSpace=Sn,bt}const q=[{tex:k("#fff5ec","#fc986e",16),glow:new Qe("#ffe5a0"),count:480,scale:.98},{tex:k("#ff9175","#b41338",12),glow:new Qe("#ff5633"),count:380,scale:1.04},{tex:k("#f69cff","#943881",13),glow:new Qe("#fe66ff"),count:390,scale:.96},{url:"./assets/rose_pink.png",tex:X,glow:new Qe("#ff3d9a"),count:105,scale:1.42},{url:"./assets/rose_red.png",glow:new Qe("#ff2255"),count:95,scale:1.36},{url:"./assets/orchid_purple.png",glow:new Qe("#d946ef"),count:90,scale:1.58},{url:"./assets/rose_peach.png",glow:new Qe("#fb923c"),count:70,scale:1.32},{url:"./assets/orchid_pearl.png",glow:new Qe("#c084fc"),count:65,scale:1.48}],Ee=[],Y=q.map(Re=>Re.tex).filter(Boolean),ie=[300,260,265,110,95,90,80,75],ge=q.reduce((Re,gt,vt)=>Re+gt.count+ie[vt],0),re=new Ia(new Xo(.011,.022,1,4),new Zn({color:4349997}),ge),K=[];let de=0;const he=new Qn(1,1);q.forEach((Re,gt)=>{const vt=Re.tex||ue.load(Re.url);Re.tex||(vt.colorSpace=Sn,Y.push(vt));const Lt=new on({uniforms:{uMap:{value:vt},uTime:{value:0},uNight:{value:0},uGlowColor:{value:Re.glow}},vertexShader:`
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
        `,transparent:!0,depthWrite:!0,alphaTest:.16});Ee.push(Lt),Re.url&&(Re.count*=4);const pt=Re.count+ie[gt],bt=new Ia(he,Lt,pt);for(let kt=0;kt<pt;kt++){const Qt=kt/Re.count;let Tt=7.4-Math.pow(Qt,.85)*37.5+(Math.random()-.5)*1.3,qt=(Math.random()*2-1)*(5.2+(10-Tt)*.77);if(kt>=Re.count){const Dr=(kt-Re.count)/ie[gt];Dr<.4?(Tt=-30-Math.random()*9,qt=(Math.random()-.5)*82):Dr<.85?(Tt=8-Math.random()*38,qt=(Math.random()<.5?-1:1)*(5.2+(10-Tt)*.77+Math.random()*9)):(Tt=8+Math.random()*11,qt=(Math.random()-.5)*30,Tt<12&&Math.abs(qt)<4&&(qt+=qt<0?-4:4))}Tt>4.2&&Math.abs(qt)<.75&&(qt=(qt<0?-1:1)*(.75+Math.random()*2.4));const ri=Tt>4.2?.82:1,qi=Re.scale*(.68+Math.random()*.52)*ri,Ut=.55+Math.random()*1.05+gt%2*.12;K.push({x:qt,y:Ut,z:Tt}),B.position.set(qt,Ut,Tt),B.rotation.set(0,0,0),B.scale.set(qi,qi,1),B.updateMatrix(),bt.setMatrixAt(kt,B.matrix),B.position.set(qt,Ut*.5,Tt),B.scale.set(1,Ut,1),B.updateMatrix(),re.setMatrixAt(de++,B.matrix)}bt.instanceMatrix.needsUpdate=!0,x.add(bt)}),x.add(re);const Le=z4(x,K),Pe=new ti;Pe.position.set(T.x,0,T.z),x.add(Pe);const Oe=new Oo([new j(.03,-.05,-.22),new j(-.04,.36,-.2),new j(.02,.76,-.18),new j(0,T.y-.42,-.18)]),$=new Zc(Oe,18,.036,8,!1),it=new Zn({color:"#1b4d2e",transparent:!0,opacity:1}),Ze=new jt($,it);Pe.add(Ze);const Ie=new Qn(1.62,1.62),ye=new on({uniforms:{uMap:{value:X},uNight:{value:0},uTime:{value:0},uDive:{value:0}},vertexShader:`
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
      `,transparent:!0,depthWrite:!0,alphaTest:.14,side:Wn}),De=new jt(Ie,ye);De.position.set(0,T.y,0),Pe.add(De);const Ce=Y4(),N=new gg({map:Ce,transparent:!0,opacity:0,depthWrite:!1,blending:Ar}),A=new d4(N);A.scale.set(13.5,13.5,1),A.position.set(13.5,4.5,-45),x.add(A);const ne=1350,fe=new Float32Array(ne*3),ce=new Float32Array(ne);for(let Re=0;Re<ne;Re++){const gt=(Math.random()-.5)*Math.PI*1.25,vt=.08+Math.random()*.72,Lt=64;fe[Re*3]=Math.sin(gt)*Math.cos(vt)*Lt,fe[Re*3+1]=Math.sin(vt)*Lt+2,fe[Re*3+2]=-Math.cos(gt)*Math.cos(vt)*Lt,ce[Re]=Math.random()*Math.PI*2}const pe=new xn;pe.setAttribute("position",new vn(fe,3)),pe.setAttribute("aPhase",new vn(ce,1));const Ue=new on({uniforms:{uTime:{value:0},uNight:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Ar});x.add(new Wo(pe,Ue));const Te=j4(),we=Te.length,Ye=new Float32Array(we*3),be=new Float32Array(we*3),je=[],tt=new Qe;for(let Re=0;Re<we;Re++){const gt=(Math.random()-.5)*24,vt=.8+Math.random()*3.6,Lt=-4-Math.random()*18;Ye[Re*3]=gt,Ye[Re*3+1]=vt,Ye[Re*3+2]=Lt,tt.set(Re%5===0?"#f9a8d4":Re%7===0?"#ddd6fe":"#fff3c4"),be[Re*3]=tt.r,be[Re*3+1]=tt.g,be[Re*3+2]=tt.b,je.push({wx:gt,wy:vt,wz:Lt,nx:Te[Re].nx,ny:Te[Re].ny,tz:-21.5+(Math.random()-.5)*.5,phase:Math.random()*Math.PI*2})}const Je=new xn;Je.setAttribute("position",new vn(Ye,3)),Je.setAttribute("color",new vn(be,3));const We=new on({uniforms:{uTime:{value:0},uNight:{value:0},uFade:{value:1},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:Ar,vertexColors:!0});x.add(new Wo(Je,We));const ot=h.current,rt=e.current,yt=t.current,ee=new Set;let Be=0,ve=null,Ae=null,Xe=0,qe=0,nt=!1,zt=0,Zt=0,st=0,Bt=0,At=0,di=0,pn=0;const jn=Mn.clamp,Xn=Re=>Math.atan2(Math.sin(Re),Math.cos(Re));function ii(){nt||(nt=!0,st<.01&&(zt=Nt.x,Zt=10),r.current.classList.add("walking"))}function Mi(Re){if(Ae!==Re.pointerId)return;const gt=rt.getBoundingClientRect(),vt=gt.width*.34,Lt=Re.clientX-gt.left-gt.width/2,pt=Re.clientY-gt.top-gt.height/2,bt=Math.hypot(Lt,pt),kt=jn((bt/vt-.1)/.9,0,1);Xe=Lt/Math.max(1,bt)*kt,qe=-pt/Math.max(1,bt)*kt,rt.firstChild.style.transform="translate("+Xe*vt+"px,"+-qe*vt+"px)",kt&&ii()}function _n(Re){Re&&Ae!==Re.pointerId||(Ae=null,Xe=qe=0,rt.firstChild.style.transform="")}function Xi(){ee.clear(),_n(),ve=null}function fi(){Xi(),nt=!1,Bt=0,r.current.classList.remove("walking")}const Si=[];function Jt(Re,gt,vt){Re.addEventListener(gt,vt),Si.push(()=>Re.removeEventListener(gt,vt))}Jt(rt,"pointerdown",Re=>{Ae!==null||s.crossing||(Ae=Re.pointerId,rt.setPointerCapture(Ae),Mi(Re))}),Jt(rt,"pointermove",Mi);for(const Re of["pointerup","pointercancel","lostpointercapture"])Jt(rt,Re,_n);Jt(yt,"click",fi),Jt(window,"blur",Xi),Jt(document,"visibilitychange",Xi),Jt(window,"keydown",Re=>{if(s.sleep||s.crossing||Re.ctrlKey||Re.metaKey||Re.altKey)return;const gt=Re.key.toLowerCase();["z","w","s","a","q","d"].includes(gt)&&(ee.add(gt),ii())}),Jt(window,"keyup",Re=>ee.delete(Re.key.toLowerCase())),Jt(ot,"pointerdown",Re=>{s.crossing||ve||(ot.setPointerCapture(Re.pointerId),ve={id:Re.pointerId,x:Re.clientX,y:Re.clientY,axis:null})}),Jt(ot,"pointermove",Re=>{if(!ve||ve.id!==Re.pointerId||s.crossing)return;const gt=Re.clientX-ve.x,vt=Re.clientY-ve.y;if(!ve.axis){if(Math.hypot(gt,vt)<6)return;ve.axis=Math.abs(gt)>Math.abs(vt)?"x":"y"}ve.axis==="x"?(ii(),Bt=Xn(Bt-gt/Math.min(650,g.clientWidth)*Math.PI*.85)):Re.pointerType==="mouse"&&(ot.scrollTop-=vt),ve.x=Re.clientX,ve.y=Re.clientY}),Jt(ot,"pointerup",Re=>{(ve==null?void 0:ve.id)===Re.pointerId&&!ve.axis&&!s.crossing&&Le.scatter(Re,L)}),Jt(ot,"lostpointercapture",Re=>{(ve==null?void 0:ve.id)===Re.pointerId&&(ve=null)});function Yi(){ot.scrollTop=(s.day||0)*(ot.scrollHeight-ot.clientHeight)}Yi();let Ei=0,cn=0,D=!1,ae=50,_e=22.5,Me=9.8,le=null;const Ve=()=>{if(!g)return;const Re=g.clientWidth,gt=g.clientHeight;if(Re<=0||gt<=0)return;L.aspect=Re/gt,ae=Re<640?60:50,L.fov=ae,L.updateProjectionMatrix();const vt=32*Math.tan(Mn.degToRad(ae*.5))*L.aspect;_e=Math.min(22.5,Math.max(13.2,vt*1.66)),Me=_e*(360/920)*1.08,z.setPixelRatio(Math.min(window.devicePixelRatio||1,Math.min(1.5,Math.sqrt(78e4/(Re*gt))))),z.setSize(Re,gt);const Lt=D?Math.min(.84,Math.sqrt(295e3/(Re*gt))):z.getPixelRatio();b.setPixelRatio(Lt),b.setSize(Re,gt)},ke=()=>{Yi(),clearTimeout(le),le=setTimeout(Ve,140)};Ve(),window.addEventListener("resize",ke);const ut=new Qe("#9c5244"),lt=new Qe("#090d22"),Mt=new Qe("#142b12"),Et=new Qe("#050d14"),ht=new Qe("#1c5431"),It=new Qe("#09201b"),Nt=new j,Ct=new j,Xt=new j,St=new j;let ft,en=0;const Ot=()=>{if(ft=requestAnimationFrame(Ot),s.sleep||document.hidden){cn=0;return}const Re=performance.now(),gt=cn?Re-cn:16;if(cn=Re,!D&&!s.crossing&&(Ei=gt>49?Ei+1:Math.max(0,Ei-1),Ei>=5&&(D=!0,Ve())),!s.crossing){const Ft=ot.scrollTop/Math.max(1,ot.scrollHeight-ot.clientHeight);s.day=Ic(Ft),s.current+=(.107+s.day*.096-s.current)*(1-Math.exp(-gt/120));const rn=Ft>.92?"yes":"no";ot.dataset.end!==rn&&(ot.dataset.end=rn)}const vt=s.current,Lt=Sr(vt,.06,.095,.274,.285);if(r.current&&(r.current.style.opacity=Lt.toFixed(3),r.current.style.visibility=Lt>.004?"visible":"hidden"),Lt<=.004)return;en+=.016;const pt=Oc(vt,.068,.276),bt=$e(.19,.62,pt),kt=s.dive||0,Qt=Ic(pt/.68),Tt=Math.sin(Math.min(kt/.82,1)*Math.PI*.5),ri=$e(.32,1,kt);F.uniforms.uNight.value=bt,Q.uniforms.uTime.value=en,Q.uniforms.uNight.value=bt,Ue.uniforms.uTime.value=en,Ue.uniforms.uNight.value=bt,We.uniforms.uTime.value=en,We.uniforms.uNight.value=bt;const qi=$e(.02,.55,kt);We.uniforms.uFade.value=1-qi;for(let Ft=0;Ft<Ee.length;Ft++)Ee[Ft].uniforms.uTime.value=en,Ee[Ft].uniforms.uNight.value=bt;y.color.copy(ut).lerp(lt,bt),O.color.copy(Mt).lerp(Et,bt),it.color.copy(ht).lerp(It,bt),it.opacity=Math.max(0,1-Tt*1.4),Ze.visible=it.opacity>.01,R.strength=(.14+bt*.42)*(1-ri*.6),R.threshold=.84-bt*.34,A.position.y=3.2+bt*11.4,N.opacity=Math.max(0,Math.min(.95,(bt-.15)*2.1))*(1-Tt);const Ut=Math.sin(en*1.25)*.075*(1-Tt),Dr=Math.cos(en*.95)*.025*(1-Tt);De.position.set(Ut,T.y+Dr,0),ye.uniforms.uTime.value=en,ye.uniforms.uNight.value=bt,ye.uniforms.uDive.value=ri,C.getPoint(Qt,Nt),G.getPoint(Qt,Ct);const Za=1-Tt,$i=Math.min(.09,gt/1e3);s.crossing&&nt&&fi(),At+=Xn(Bt-At)*(1-Math.exp(-$i*15));const Fs=Xe+Number(ee.has("d"))-Number(ee.has("q")||ee.has("a")),zs=qe+Number(ee.has("z")||ee.has("w"))-Number(ee.has("s")),ja=nt?5.4/Math.max(1,Math.hypot(Fs,zs)):0,Os=1-Math.exp(-$i*10);di+=((Fs*Math.cos(At)+zs*Math.sin(At))*ja-di)*Os,pn+=((Fs*Math.sin(At)-zs*Math.cos(At))*ja-pn)*Os;const ks=zt,Ki=Zt;Zt=jn(Zt+pn*$i,-27,10);const Fi=3.7+.72*(10-Zt);zt=jn(zt+di*$i,-Fi,Fi),nt&&(Be+=Math.hypot(zt-ks,Zt-Ki)),st+=((nt?1:0)-st)*(1-Math.exp(-$i*(nt?3.4:2.6)));const Nn=st*(1-$e(0,.42,kt)),ss=Nt.x+Math.sin(en*.32)*.25*Za,as=Nt.y+Math.sin(en*.45)*.06*Za,Ji=Nt.z,jc=Mn.lerp(Ji,T.z+2.35,Tt),qo=Mn.lerp(jc,T.z+.18,ri),os=Mn.lerp(as,T.y+.22,Tt),Xc=Mn.lerp(os,T.y,ri),$o=Mn.lerp(ss,T.x,Math.max(Tt,ri));if(Xt.set($o,Xc,qo),St.set(Mn.lerp(Ct.x,T.x+Ut,Tt),Mn.lerp(Ct.y,T.y+Dr,Tt),Mn.lerp(Ct.z,T.z,Tt)),Nn>1e-4){const Ft=St.x-Xt.x,rn=St.z-Xt.z,Ti=Math.atan2(Ft,-rn),us=Ti+Xn(At-Ti)*Nn,Bs=Mn.lerp(Math.atan2(St.y-Xt.y,Math.hypot(Ft,rn)),-.295,Nn);Xt.x+=(zt-Xt.x)*Nn,Xt.z+=(Zt-Xt.z)*Nn,Xt.y+=(2.78-Xt.y)*Nn,St.set(Math.sin(us),Math.tan(Bs),-Math.cos(us)).add(Xt)}L.position.copy(Xt),De.scale.setScalar(1-Nn*(1-$e(.55,1.65,L.position.distanceTo(T)))),L.lookAt(St);const ls=ae+Nn*10+ri*24;Math.abs(L.fov-ls)>.05&&(L.fov=ls,L.updateProjectionMatrix()),De.lookAt(L.position),De.rotateZ(ri*.44);const cs=$e(.36,.57,pt),Xa=1-Math.exp(-gt/152),wi=Je.attributes.position.array;for(let Ft=0;Ft<we;Ft++){const rn=je[Ft],Ti=rn.wx+Math.sin(en*.9+rn.phase)*1.1,us=rn.wy+Math.cos(en*.75+rn.phase)*.65,Bs=rn.wz+Math.sin(en*.6+rn.phase)*.8,Ya=rn.nx*_e,Vs=6.9+rn.ny*Me+qi*4.5,qa=Ti+(Ya-Ti)*cs,Ko=us+(Vs-us)*cs+Math.sin(en*2.2+rn.phase)*.06*cs,Qi=Bs+(rn.tz-Bs)*cs;wi[Ft*3]+=(qa-wi[Ft*3])*Xa,wi[Ft*3+1]+=(Ko-wi[Ft*3+1])*Xa,wi[Ft*3+2]+=(Qi-wi[Ft*3+2])*Xa}if(Je.attributes.position.needsUpdate=!0,l.current){const Ft=$e(.86,1,kt)*.4;l.current.style.opacity=Ft.toFixed(3)}if(c.current&&(c.current.style.opacity=(1-Tt).toFixed(3)),d.current){const Ft=1-$e(.31,.36,pt);d.current.style.opacity=Ft.toFixed(3),d.current.style.transform=`translateY(${((1-Ft)*16).toFixed(1)}px)`}if(f.current){const Ft=$e(.36,.39,pt);f.current.style.opacity=Ft.toFixed(3),f.current.style.transform=`translateY(${((1-Ft)*16).toFixed(1)}px)`}if(m.current){const Ft=Math.round(1147+bt*107),rn=String(Math.floor(Ft/60)).padStart(2,"0"),Ti=String(Ft%60).padStart(2,"0");m.current.textContent=`${rn}:${Ti}`}v.current&&_.current&&(v.current.style.opacity=bt>.5?"0":"1",_.current.style.opacity=bt>.5?"1":"0"),Le.update($i,bt,1-qi),b.render(),U.draw(Be>9||s.day>.71,s.crossing,L.aspect)};return Ot(),()=>{cancelAnimationFrame(ft),clearTimeout(le),window.removeEventListener("resize",ke),Si.forEach(Re=>Re()),U.dispose(),Le.dispose(),re.geometry.dispose(),re.material.dispose(),re.dispose(),te.dispose(),Q.dispose(),F.dispose(),Ce.dispose(),N.dispose(),pe.dispose(),Ue.dispose(),Je.dispose(),We.dispose(),he.dispose(),$.dispose(),it.dispose(),Ie.dispose(),ye.dispose(),Ee.forEach(Re=>Re.dispose()),Y.forEach(Re=>Re.dispose()),R.dispose(),b.dispose(),z.dispose(),z.domElement.parentNode===g&&g.removeChild(z.domElement)}},[s]),H.jsxs("div",{ref:r,className:"stage-layer",style:{zIndex:20,opacity:0,visibility:"hidden",pointerEvents:"none"},children:[H.jsx("div",{className:"garden-scroll",tabIndex:0,"aria-label":"Fais défiler le jardin du jour à la nuit",ref:h,children:H.jsx("div",{})}),H.jsxs("div",{className:"sky-hint",children:["Fais défiler pour voir la nuit tomber ",H.jsx("span",{children:"↓"})]}),H.jsx("div",{ref:e,className:"garden-pad","aria-label":"Déplace le cercle pour marcher",role:"group",children:H.jsx("i",{})}),H.jsxs("div",{className:"walk-tip",children:["Déplace le cercle pour marcher",H.jsx("br",{}),"Glisse de côté pour tourner"]}),H.jsx("button",{ref:t,className:"garden-home","aria-label":"Retrouver la vue de départ",children:H.jsx("svg",{width:"23",height:"23",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:H.jsx("path",{d:"M3 5v6h6M3 11a9 9 0 1 1 2 7"})})}),H.jsx("div",{ref:a,className:"meadow",style:{position:"absolute",inset:0,width:"100%",height:"100%"}}),H.jsx("div",{style:{position:"absolute",bottom:0,left:0,right:0,height:"36vh",background:"linear-gradient(180deg, rgba(8, 6, 16, 0) 0%, rgba(8, 6, 16, 0.54) 62%, rgba(8, 6, 16, 0.78) 100%)",zIndex:8}}),H.jsxs("div",{className:"garden-clock",ref:c,style:{position:"absolute",top:"calc(1rem + env(safe-area-inset-top, 0px))",left:"calc(1.1rem + env(safe-area-inset-left, 0px))",zIndex:12,display:"inline-flex",alignItems:"center",gap:"0.5rem",padding:"0.42rem 0.88rem",borderRadius:"999px",background:"rgba(10, 10, 24, 0.44)",border:"1px solid rgba(255, 255, 255, 0.14)",backdropFilter:"blur(14px)",WebkitBackdropFilter:"blur(14px)",fontSize:"0.78rem",letterSpacing:"0.1em",color:"#fff6eb"},children:[H.jsxs("span",{style:{position:"relative",width:15,height:15,display:"inline-flex"},children:[H.jsx("span",{ref:v,style:{position:"absolute",inset:0,transition:"opacity 0.4s ease"},children:H.jsx(jv,{size:15,weight:"light",color:"#fbbf24"})}),H.jsx("span",{ref:_,style:{position:"absolute",inset:0,opacity:0,transition:"opacity 0.4s ease"},children:H.jsx(Vv,{size:15,weight:"light",color:"#c4b5fd"})})]}),H.jsx("span",{ref:m,style:{fontVariantNumeric:"tabular-nums"},children:"19:07"})]}),H.jsxs("div",{className:"garden-caption-dock",children:[H.jsx("div",{ref:d,style:{position:"absolute",inset:0,opacity:0},children:H.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.85rem, 4.4vw, 3.35rem)",color:"#fffaf4",textShadow:"0 8px 30px rgba(10, 4, 14, 0.72)"},children:["Tu m’as dit que ",H.jsx("span",{style:{fontStyle:"italic"},children:"les fleurs finissent par faner…"})]})}),H.jsx("div",{ref:f,style:{position:"absolute",inset:0,opacity:0},children:H.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.85rem, 4.4vw, 3.35rem)",color:"#fff8f2",textShadow:"0 8px 30px rgba(8, 6, 20, 0.8)"},children:["Alors je t’ai fait ce jardin"," ",H.jsx("span",{style:{fontStyle:"italic",color:"#f9b8d4"},children:"qui ne fane jamais."})]})})]}),H.jsx("div",{ref:l,style:{position:"absolute",inset:0,zIndex:18,opacity:0,pointerEvents:"none",background:"radial-gradient(ellipse at 50% 48%, rgb(34, 6, 20) 0%, rgb(16, 3, 12) 56%, rgb(9, 2, 8) 100%)"}})]})}const ad=[{id:"multicolore",label:"Multicolore",accent:"#ff4da6",aura:"rgba(225, 36, 112, 0.28)",wrapDark:"#78465a",wrapMid:"#bd7f96",wrapLight:"#f6d8e3",ribbon:"#f5eaf0",roses:[{shadow:"#4c0520",mid:"#df1c62",edge:"#ffb8d4"},{shadow:"#6b3a44",mid:"#c98896",edge:"#f7dde2"},{shadow:"#6c493a",mid:"#d9b59c",edge:"#fff3e6"},{shadow:"#5b0c2e",mid:"#ea3b7d",edge:"#ffd1e3"},{shadow:"#683430",mid:"#e2887d",edge:"#fde4da"},{shadow:"#541446",mid:"#c45ca8",edge:"#f8d8f0"}],lilies:[{throat:"#d6e36a",core:"#c7166e",mid:"#ec569d",edge:"#fff8fb",spot:"#520328"},{throat:"#d9e572",core:"#b61a6b",mid:"#e84c96",edge:"#ffffff",spot:"#4c0524"},{throat:"#d4e16c",core:"#93279c",mid:"#d16be2",edge:"#fdf5ff",spot:"#42084d"}]},{id:"rose-velours",label:"Velours",accent:"#ff2e7e",aura:"rgba(244, 36, 116, 0.34)",wrapDark:"#6b5e66",wrapMid:"#a899a2",wrapLight:"#ede4e9",ribbon:"#f7f2f5",roses:[{shadow:"#4e0320",mid:"#e51666",edge:"#ffb5d4"},{shadow:"#63062b",mid:"#f42c7c",edge:"#ffd2e6"},{shadow:"#45021b",mid:"#c91254",edge:"#fca5c6"},{shadow:"#680d33",mid:"#f24b8e",edge:"#ffe0ed"}],lilies:[{throat:"#dbe478",core:"#c4125e",mid:"#f23c8c",edge:"#fff2f8",spot:"#4c0519"},{throat:"#dbe478",core:"#a81052",mid:"#eb3885",edge:"#ffffff",spot:"#500724"}]},{id:"orchidee",label:"Orchidée",accent:"#c084fc",aura:"rgba(168, 85, 247, 0.28)",wrapDark:"#55406b",wrapMid:"#9174b0",wrapLight:"#e6dcf7",ribbon:"#f5f0fc",roses:[{shadow:"#3b0a66",mid:"#9333ea",edge:"#f3d6ff"},{shadow:"#58116e",mid:"#c048e8",edge:"#fae8ff"},{shadow:"#4c1d95",mid:"#a855f7",edge:"#ede9fe"},{shadow:"#6b165c",mid:"#e858c8",edge:"#fdf2f8"}],lilies:[{throat:"#e5e87a",core:"#6b21a8",mid:"#c084fc",edge:"#ffffff",spot:"#3b0764"},{throat:"#e5e87a",core:"#86198f",mid:"#e879f9",edge:"#fdf4ff",spot:"#4a044e"}]},{id:"nacre",label:"Nacré",accent:"#fbbf24",aura:"rgba(245, 188, 108, 0.24)",wrapDark:"#705e4c",wrapMid:"#b59d84",wrapLight:"#f7ecdd",ribbon:"#fffaf0",roses:[{shadow:"#724d2c",mid:"#e2c49e",edge:"#fffdf7"},{shadow:"#6b3e30",mid:"#e8a898",edge:"#fff4ee"},{shadow:"#7d5d32",mid:"#f0d5a4",edge:"#ffffff"}],lilies:[{throat:"#e8de78",core:"#c97b84",mid:"#f3c1c8",edge:"#ffffff",spot:"#7a2e3a"},{throat:"#e8de78",core:"#b8883b",mid:"#f5d9a6",edge:"#fffdf7",spot:"#6e4814"}]}];function $4(s){const e=Math.sin(s*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function K4(){const s=[".",":",",",";","-","+","r","o","s","e","j","a","d","m","M","#"],t=document.createElement("canvas");t.width=64*s.length,t.height=64;const r=t.getContext("2d");r.clearRect(0,0,t.width,t.height),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.font='700 50px ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace',s.forEach((l,c)=>{r.fillText(l,c*64+64*.5,64*.54)});const a=new rs(t);return a.minFilter=ei,a.magFilter=ei,a.needsUpdate=!0,{tex:a,count:s.length}}function e1(s){const e=[],t=[],r=[],a=[],l=[],c=[],h=[],d=[],f=[],m=new Qe,v=new Qe,_=new Qe,g=new Qe,E=new Qe,w=new Qe,x=new j,y=new j,L=new j,T=(X,k,q,Ee,Y,ie,ge,re,K)=>{const de=e.length/3,he=Y+1,Le=ie+1;for(let Pe=0;Pe<Le;Pe++)for(let Oe=0;Oe<he;Oe++){const $=Pe*he+Oe,it=X[$],Ze=X[Pe*he+Math.max(0,Oe-1)],Ie=X[Pe*he+Math.min(Y,Oe+1)],ye=X[Math.max(0,Pe-1)*he+Oe],De=X[Math.min(ie,Pe+1)*he+Oe];x.subVectors(Ie,Ze),y.subVectors(De,ye),L.crossVectors(x,y),L.lengthSq()<1e-10?L.set(0,1,0):L.normalize(),e.push(it.x,it.y,it.z),t.push(L.x,L.y,L.z);const Ce=k[$];r.push(Ce.r,Ce.g,Ce.b);const N=q[$];a.push(N.x,N.y),l.push(Ee[$]),c.push(ge),h.push(re),d.push(K.x,K.y,K.z)}for(let Pe=0;Pe<ie;Pe++)for(let Oe=0;Oe<Y;Oe++){const $=de+Pe*he+Oe,it=$+1,Ze=$+he,Ie=Ze+1;f.push($,it,Ie,$,Ie,Ze)}},C=(X,k)=>{const q=X.clone().normalize(),Ee=Math.abs(q.y)>.92?new j(1,0,0):new j(0,1,0),Y=new j().crossVectors(Ee,q).normalize(),ie=new j().crossVectors(q,Y).normalize(),ge=Math.cos(k),re=Math.sin(k),K=Y.clone().multiplyScalar(ge).addScaledVector(ie,re),de=ie.clone().multiplyScalar(ge).addScaledVector(Y,-re);return{rx:K,up:q,rz:de}},G=(X,k,q,Ee,Y)=>new j(Ee.x+Y.rx.x*X+Y.up.x*k+Y.rz.x*q,Ee.y+Y.rx.y*X+Y.up.y*k+Y.rz.y*q,Ee.z+Y.rx.z*X+Y.up.z*k+Y.rz.z*q),I=(X,k,q,Ee,Y,ie)=>{const ge=C(k,Ee);v.set(Y.shadow),_.set(Y.mid),g.set(Y.edge);const re=19,K=2.399963229728653;for(let de=0;de<re;de++){const he=de/(re-1),Le=q*(.95+.22*he),Pe=1.35-.5*he,Oe=Mn.degToRad(5+62*Math.pow(he,1.15)),$=7,it=7,Ze=[],Ie=[],ye=[],De=[];for(let Ce=0;Ce<=it;Ce++){const N=Ce/it,A=.25+N*.75,ne=.55*he*$e(.62,1,A);for(let fe=0;fe<=$;fe++){const ce=fe/$*2-1,pe=1-.2*Math.pow(Math.abs(ce),2.6);let Ue=(.035+.11*he)*q+Le*A*pe*Math.sin(Oe)*.8+.11*ne*q;Ue+=.03*ce*(1-.4*he)*q;const Te=Le*A*pe*Math.cos(Oe)*(1-.12*he)-.09*ne*q+.06*(1-he)*q,we=K*de+ce*Pe*.54;Ze.push(G(Ue*Math.cos(we),Te,Ue*Math.sin(we),X,ge));const Ye=$e(.32,1,A)*(.76+.24*he)+.06*Math.sin(de*2.1);m.copy(v).lerp(_,Math.max(0,Math.min(1,Ye*1.12))),m.lerp(g,Math.pow(N,1.9)*(.48+.44*he)),Ie.push(m.clone()),ye.push(new Ge(fe/$,N)),De.push(.34+.66*Math.min(1,N*.65+he*.45))}}T(Ze,Ie,ye,De,$,it,0,ie+he*.1,X)}},z=(X,k,q,Ee,Y,ie)=>{const ge=C(k,Ee);v.set(Y.throat),_.set(Y.core),g.set(Y.mid),E.set(Y.edge),w.set(Y.spot);for(let he=0;he<6;he++){const Le=he%2===0,Pe=he/6*Math.PI*2,Oe=q*(Le?1.08:1),$=q*(Le?.38:.31),it=10,Ze=12,Ie=[],ye=[],De=[],Ce=[],N=Math.cos(Pe),A=Math.sin(Pe);for(let ne=0;ne<=Ze;ne++){const fe=ne/Ze,ce=Math.sin(Math.pow(fe,.72)*Math.PI)*(.28+.86*Math.pow(fe,.35)),pe=Math.pow(fe,.92)*Oe,Ue=(Math.sin(fe*Math.PI*.78)*.46-Math.pow(Math.max(0,fe-.56)/.44,2)*.38)*q+(Le?.04:-.02)*q;for(let Te=0;Te<=it;Te++){const we=Te/it*2-1,Ye=we*ce*$,be=(Math.abs(we)*.085-(1-we*we)*.03)*q*Math.sin(fe*Math.PI),je=Math.sin(fe*14+he*2.1)*.024*q*Math.pow(Math.abs(we),1.8)*Math.sin(fe*Math.PI);Ie.push(G(N*pe-A*Ye,Ue+be+je,A*pe+N*Ye,X,ge));const tt=$e(.4,.88,Math.abs(we))*.92+$e(.84,1,fe)*.65;m.copy(_).lerp(g,$e(.14,.76,fe));const Je=1-$e(.04,.28,fe);m.lerp(v,Je*(1-Math.abs(we)*.35)),m.lerp(E,Math.min(1,tt)),fe>.15&&fe<.68&&Math.abs(we)<.55&&$4(he*97+ne*31+Te*17)>.74&&m.lerp(w,.82),ye.push(m.clone()),De.push(new Ge(Te/it,fe)),Ce.push(.48+.52*Math.min(1,fe*.8+Math.abs(we)*.35))}}T(Ie,ye,De,Ce,it,Ze,1,ie+.06,X)}const re=new Qe("#c2410c"),K=new Qe("#fb923c"),de=new Qe("#ecfccb");for(let he=0;he<6;he++){const Le=he/6*Math.PI*2+.52,Pe=Math.cos(Le),Oe=Math.sin(Le),$=[],it=[],Ze=[],Ie=[];for(let ye=0;ye<=6;ye++){const De=ye/6,Ce=(.04+De*.36)*q,N=(.06+Math.sin(De*Math.PI*.62)*.44)*q,A=(De>.74?.056:.016)*q;for(let ne=0;ne<=3;ne++){const fe=ne/3*Math.PI*2;$.push(G(Pe*Ce+Math.cos(fe)*A,N,Oe*Ce+Math.sin(fe)*A,X,ge)),m.copy(De>.74?De>.88?K:re:de),it.push(m.clone()),Ze.push(new Ge(ne/3,De)),Ie.push(.9)}}T($,it,Ze,Ie,3,6,1,ie+.08,X)}},U=(X,k,q,Ee,Y,ie)=>{const ge=C(k,Y),re=new Qe("#0c331c"),K=new Qe("#1f6b3f"),de=new Qe("#429c64"),he=4,Le=7,Pe=[],Oe=[],$=[],it=[];for(let Ze=0;Ze<=Le;Ze++){const Ie=Ze/Le,ye=Math.sin(Math.pow(Ie,.75)*Math.PI)*Ee,De=Math.sin(Ie*Math.PI*.72)*q*.36-Ie*Ie*q*.18;for(let Ce=0;Ce<=he;Ce++){const N=Ce/he*2-1;Pe.push(G(N*ye,De+Math.abs(N)*.05*q,Ie*q,X,ge)),m.copy(re).lerp(K,.28+Ie*.62),(Math.abs(N)<.25||Ie>.8)&&m.lerp(de,.38),Oe.push(m.clone()),$.push(new Ge(Ce/he,Ie)),it.push(.45+.55*Ie)}}T(Pe,Oe,$,it,he,Le,2,ie,X)},b=new j(0,.68,0);[[0,.96,.28,1.12,.86,0],[-.56,.78,.32,1.14,.7,.16],[.56,.78,.32,1.14,.7,.19],[0,.58,.81,1.18,.68,.22],[-.46,.52,.72,1.2,.66,.26],[.46,.52,.72,1.2,.66,.29],[-.84,.48,.24,1.22,.68,.33],[.84,.48,.24,1.22,.68,.36],[-.24,.86,.45,1.14,.62,.24],[.24,.86,.45,1.14,.62,.27],[-.46,.78,-.42,1.14,.68,.31],[.46,.78,-.42,1.14,.68,.34],[0,.74,-.68,1.16,.68,.38],[-.78,.48,-.4,1.22,.64,.41],[.78,.48,-.4,1.22,.64,.44],[0,.42,-.9,1.2,.64,.46],[-.92,.34,-.1,1.22,.62,.48],[.92,.34,-.1,1.22,.62,.5]].forEach(([X,k,q,Ee,Y,ie],ge)=>{const re=new j(X,k,q).normalize(),K=b.clone().addScaledVector(re,Ee);I(K,re,Y,ge*1.17,s.roses[ge%s.roses.length],ie)}),[[-.32,.64,.7,1.26,.88,.24],[.36,.68,.64,1.26,.88,.28],[-.86,.56,.16,1.28,.84,.34],[.86,.54,.2,1.28,.84,.38],[0,.9,-.32,1.24,.82,.42],[-.56,.64,-.52,1.26,.8,.46],[.56,.64,-.52,1.26,.8,.49]].forEach(([X,k,q,Ee,Y,ie],ge)=>{const re=new j(X,k,q).normalize(),K=b.clone().addScaledVector(re,Ee);z(K,re,Y,ge*.94+.4,s.lilies[ge%s.lilies.length],ie)});for(let X=0;X<34;X++){const k=X/34*Math.PI*2+X%2*.09,q=X%2===0,Ee=q?1.12:.88,Y=q?.72:.98,ie=new j(Math.cos(k)*Ee,Y,Math.sin(k)*Ee),ge=new j(Math.cos(k)*.78,q?.46:.78,Math.sin(k)*.78).normalize();U(ie,ge,q?1.05:.78,q?.32:.25,k+Math.PI*.5,.08+X/34*.16)}const O=new Qe(s.wrapDark),V=new Qe(s.wrapMid),Z=new Qe(s.wrapLight),te=new j(0,-.82,0);for(let X=0;X<2;X++){const Y=X*.52,ie=[],ge=[],re=[],K=[];for(let de=0;de<=24;de++){const he=de/24;for(let Le=0;Le<=84;Le++){const Pe=Le/84,Oe=Pe*Math.PI*2,$=(Oe/(Math.PI*2)*5+Y)%1,it=Math.abs($*2-1),Ze=Math.sin(Oe*5*3+1.4*X)*.55+Math.sin(Oe*5*5+2)*.28;let Ie,ye;if(he<.32){const Ce=he/.32;Ie=Mn.lerp(.76,.28,Math.pow(Ce,.85))+X*.03,ye=Mn.lerp(-1.82,-.84,Ce),Ie*=1+.06*Ze*(1-Ce*.7)}else{const Ce=(he-.32)/.68,N=Math.pow(it,1.35)*(.24+X*.05)*Math.pow(Ce,1.25);Ie=.28+Math.pow(Ce,1.06)*(1.56+X*.08)+N*.35,Ie*=1+.05*Ze*$e(.08,.5,Ce),ye=-.84+Ce*(1.68-X*.12)+N*.66}ie.push(new j(Math.cos(Oe)*Ie,ye,Math.sin(Oe)*Ie));const De=.54+.18*Ze+.3*$e(.3,1,he)-.14*X;m.copy(O).lerp(V,Math.max(0,Math.min(1,De))),m.lerp(Z,$e(.74,1,he)*.68+$e(.95,1,he)*.35),ge.push(m.clone()),re.push(new Ge(Pe*4,he)),K.push(he<.36?.58+.35*(1-he/.36):.52+.48*$e(.32,.95,he))}}T(ie,ge,re,K,84,24,3,.06+X*.04,te)}const Q=new Qe(s.wrapMid).lerp(new Qe(s.ribbon),.45),oe=new Qe(s.ribbon),B=new j(0,-.86,.34);{const q=[],Ee=[],Y=[],ie=[];for(let ge=0;ge<=6;ge++){const re=ge/6,K=-.94+re*.17,de=Math.sin(re*Math.PI)*.032;for(let he=0;he<=44;he++){const Le=he/44*Math.PI*2,Pe=.33+de;q.push(new j(Math.cos(Le)*Pe,K,Math.sin(Le)*Pe)),m.copy(Q).lerp(oe,.52+.44*Math.sin(re*Math.PI)),Ee.push(m.clone()),Y.push(new Ge(he/44,re)),ie.push(.92)}}T(q,Ee,Y,ie,44,6,4,.1,B)}{const q=[],Ee=[],Y=[],ie=[];for(let ge=0;ge<=10;ge++){const re=ge/10*Math.PI;for(let K=0;K<=16;K++){const de=K/16*Math.PI*2;q.push(new j(Math.sin(re)*Math.cos(de)*.13,-.86+Math.cos(re)*.12,.35+Math.sin(re)*Math.sin(de)*.09)),m.copy(Q).lerp(oe,.65+.32*Math.sin(re)),Ee.push(m.clone()),Y.push(new Ge(K/16,ge/10)),ie.push(.96)}}T(q,Ee,Y,ie,16,10,4,.12,B)}for(const X of[-1,1]){const Ee=[],Y=[],ie=[],ge=[];for(let re=0;re<=6;re++){const K=(re/6-.5)*.24;for(let de=0;de<=28;de++){const he=de/28*Math.PI*2,Le=X*(.05+Math.sin(he*.5)*.64),Pe=-.84+Math.sin(he)*.23+K*Math.cos(he*.5),Oe=.38+Math.sin(he*.5)*.22+Math.cos(he)*.08+Math.abs(K)*.18;Ee.push(new j(Le,Pe,Oe)),m.copy(Q).lerp(oe,.48+.48*Math.sin(he*.5)),Y.push(m.clone()),ie.push(new Ge(de/28,re/6)),ge.push(.75+.25*Math.sin(he*.5))}}T(Ee,Y,ie,ge,28,6,4,.13,B)}for(const X of[-1,1]){const Ee=[],Y=[],ie=[],ge=[];for(let re=0;re<=20;re++){const K=re/20,de=X*(.07+K*.48+Math.sin(K*4.2)*.04),he=-.92-K*1.02,Le=.41+Math.sin(K*3.4)*.08+K*.12,Pe=.095+K*.04;for(let Oe=0;Oe<=5;Oe++){const $=Oe/5*2-1,it=K>.92?(1-Math.abs($))*.065:0;Ee.push(new j(de+$*Pe,he+it,Le+Math.abs($)*.015)),m.copy(Q).lerp(oe,.66+.26*Math.cos(K*3)-Math.abs($)*.1),Y.push(m.clone()),ie.push(new Ge(Oe/5,K)),ge.push(.88)}}T(Ee,Y,ie,ge,5,20,4,.14,B)}const ue=new xn;return ue.setAttribute("position",new Vt(e,3)),ue.setAttribute("normal",new Vt(t,3)),ue.setAttribute("color",new Vt(r,3)),ue.setAttribute("uv",new Vt(a,2)),ue.setAttribute("aAo",new Vt(l,1)),ue.setAttribute("aMatType",new Vt(c,1)),ue.setAttribute("aBloomOrder",new Vt(h,1)),ue.setAttribute("aAnchor",new Vt(d,3)),ue.setIndex(f),ue}function J4(){const s=document.createElement("canvas");s.width=512,s.height=210;const e=s.getContext("2d");e.fillStyle="#14050c",e.fillRect(0,0,512,210),e.strokeStyle="rgba(255, 224, 236, 0.72)",e.lineWidth=4,e.strokeRect(12,12,488,186),e.beginPath(),e.arc(48,105,11,0,Math.PI*2),e.strokeStyle="#f5d093",e.lineWidth=4,e.stroke(),e.fillStyle="#fff5f8",e.font='italic 500 58px "Playfair Display", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.fillText("pour Jade",284,108);const t=new rs(s);return t.colorSpace=Sn,t.anisotropy=8,t}function Q4(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256);const t=e.createRadialGradient(34,128,12,130,108,215);t.addColorStop(0,"#e0f2fe"),t.addColorStop(.28,"#38bdf8"),t.addColorStop(.68,"#0284c7"),t.addColorStop(.9,"#1e3a8a"),t.addColorStop(1,"#0c1633"),e.beginPath(),e.moveTo(8,128),e.bezierCurveTo(40,22,222,14,240,82),e.bezierCurveTo(248,118,180,145,8,138),e.closePath(),e.fillStyle=t,e.fill(),e.beginPath(),e.moveTo(8,134),e.bezierCurveTo(135,134,210,162,182,218),e.bezierCurveTo(148,252,48,238,8,148),e.closePath(),e.fillStyle=t,e.fill();const r=new rs(s);return r.colorSpace=Sn,r}function eS(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d");e.clearRect(0,0,64,64);const t=e.createRadialGradient(32,28,4,32,32,28);t.addColorStop(0,"rgba(255,255,255,0.95)"),t.addColorStop(.65,"rgba(255,255,255,0.65)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.beginPath(),e.ellipse(32,32,26,17,0,0,Math.PI*2),e.fill();const r=new rs(s);return r.colorSpace=Sn,r}function tS({progressRef:s}){const e=S.useRef(null),t=S.useRef(null),r=S.useRef(0),[a,l]=S.useState(0),c=ad[a],h=S.useRef(null),d=S.useRef(null),f=S.useRef(null),m=S.useRef(null),v=S.useRef(null);return S.useEffect(()=>{const _=t.current;if(!_)return;let g=_.clientWidth,E=_.clientHeight,w=Math.min(window.devicePixelRatio||1,Math.min(1.65,Math.sqrt(125e4/(g*E))));const x=new df({antialias:!0,alpha:!0,powerPreference:"high-performance"});x.setPixelRatio(w),x.setSize(g,E),x.setClearColor(0,0),x.autoClear=!1,x.toneMapping=kc,x.toneMappingExposure=1.1,_.appendChild(x.domElement);const y=new Ui(Math.max(1,Math.floor(g*w)),Math.max(1,Math.floor(E*w)),{minFilter:ei,magFilter:ei,format:Ni}),L=new Da,T=new Jn(40,g/E,.08,100);let C=Math.max(E<645&&g<E?12.4:10.8,6.35*E/g);T.position.set(0,.42,C);const G=new ti;G.position.set(0,-.22,0),L.add(G);const I=new on({uniforms:{uTime:{value:0},uBloom:{value:.25},uScatter:{value:0}},vertexShader:`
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
      `,vertexColors:!0,side:Wn,transparent:!0}),z=e1(ad[0]),U=new jt(z,I);h.current=U,G.add(U);const b=new ti,R=Q4(),F=new Zn({map:R,transparent:!0,side:Wn,depthWrite:!1}),O=new Qn(.64,.64);O.translate(.32,0,0);const V=new Qn(.64,.64);V.scale(-1,1,1),V.translate(-.32,0,0);const Z=new jt(O,F),te=new jt(V,F),Q=new vf(.026,.26,4,8),oe=new Zn({color:"#0c1631"}),B=new jt(Q,oe);B.rotation.x=Math.PI*.5,b.add(Z,te,B),G.add(b);const{tex:ue,count:X}=K4(),k=new Da,q=new Hc(-1,1,1,-1,0,1),Ee=new on({uniforms:{tScene:{value:y.texture},tAtlas:{value:ue},uResolution:{value:new Ge(g*w,E*w)},uCellSize:{value:(g<768?5.2:6.2)*w},uGlyphCount:{value:X}},vertexShader:`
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
      `,transparent:!0,depthTest:!1,depthWrite:!1}),Y=new Qn(2,2);k.add(new jt(Y,Ee));const ie=new Da,ge=new ti;ge.position.copy(G.position),ie.add(ge);const re=new ti;re.position.set(.32,-.92,.52),ge.add(re);const K=new Xo(.0055,.0055,.44,6),de=new Zn({color:"#f3dce6",transparent:!0,opacity:.85}),he=new jt(K,de);he.position.set(.16,-.17,.02),he.rotation.z=.65,re.add(he);const Le=J4(),Pe=new Qn(.92,.38),Oe=new Zn({map:Le,side:Pr,transparent:!0,opacity:.96}),$=new jt(Pe,Oe);$.position.set(.56,-.42,.064),$.rotation.z=-.32;const it=new jt(Pe,Oe);it.position.set(.56,-.42,.056),it.rotation.set(0,Math.PI,.32),re.add($,it);const Ze=54,Ie=eS(),ye=new Qn(.18,.12),De=new Zn({map:Ie,color:"#ff96c4",side:Wn,transparent:!0,opacity:.58,depthWrite:!1}),Ce=new Ia(ye,De,Ze),N=[],A=new Qe,ne=["#ff5ca0","#fda4af","#f472b6","#fbcfe8","#f43f5e"];for(let st=0;st<Ze;st++){const Bt=Math.random()*Math.PI*2,At=2+Math.random()*2.8,di=-1.5+Math.random()*4;N.push({a:Bt,rad:At,y:di,speed:.14+Math.random()*.25,rotSpeed:(Math.random()-.5)*1.8,scale:.65+Math.random()*1.15,phase:Math.random()*Math.PI*2}),A.set(ne[st%ne.length]),Ce.setColorAt(st,A)}Ce.instanceColor.needsUpdate=!0,ge.add(Ce);const fe=new dn;let ce=!1,pe=0,Ue=0,Te=0,we=.24,Ye=0,be=1,je=1;const tt=st=>Math.hypot(st[0].clientX-st[1].clientX,st[0].clientY-st[1].clientY);function Je(st){st.preventDefault(),je=Mn.clamp(je-st.deltaY*.004,1,3.8)}const We=st=>{var At;if(((At=st.touches)==null?void 0:At.length)===2){Ye=tt(st.touches)/je,ce=!1;return}ce=!0;const Bt=st.touches?st.touches[0]:st;pe=Bt.clientX,Ue=Bt.clientY},ot=st=>{var At;if(((At=st.touches)==null?void 0:At.length)===2&&Ye){je=Mn.clamp(tt(st.touches)/Ye,1,3.8);return}if(!ce)return;const Bt=st.touches?st.touches[0]:st;Te+=(Bt.clientX-pe)*.009,we=Math.max(-.45,Math.min(.68,we+(Bt.clientY-Ue)*.0055)),pe=Bt.clientX,Ue=Bt.clientY},rt=()=>{Ye=0,ce=!1},yt=x.domElement;yt.addEventListener("wheel",Je,{passive:!1}),yt.addEventListener("dblclick",ee);function ee(){je=1}yt.addEventListener("mousedown",We),window.addEventListener("mousemove",ot),window.addEventListener("mouseup",rt),yt.addEventListener("touchstart",We,{passive:!0}),window.addEventListener("touchmove",ot,{passive:!0}),window.addEventListener("touchend",rt);let Be=null;const ve=()=>{_&&(g=_.clientWidth,E=_.clientHeight,!(g<=0||E<=0)&&(w=Math.min(window.devicePixelRatio||1,Math.min(1.65,Math.sqrt(125e4/(g*E)))),T.aspect=g/E,C=Math.max(E<645&&g<E?12.4:10.8,6.35*E/g),T.updateProjectionMatrix(),x.setPixelRatio(w),x.setSize(g,E),y.setSize(Math.max(1,Math.floor(g*w)),Math.max(1,Math.floor(E*w))),Ee.uniforms.uResolution.value.set(g*w,E*w),Ee.uniforms.uCellSize.value=(g<768?5.2:6.2)*w))},Ae=()=>{clearTimeout(Be),Be=setTimeout(ve,140)};window.addEventListener("resize",Ae);const Xe=new j;let qe,nt=0,zt=!1;const Zt=()=>{if(qe=requestAnimationFrame(Zt),zt&&s.sleep)return;zt=!0;const st=s.current,Bt=Sr(st,.27,.288,.436,.46);if(e.current&&(e.current.style.opacity=Bt.toFixed(3),e.current.style.visibility=Bt>.004?"visible":"hidden",e.current.style.pointerEvents=Bt>.45?"auto":"none"),Bt<=.004)return;nt+=.016;const At=Oc(st,.272,.456),pn=$e(0,.25,At),jn=Mn.lerp(2.15,C,pn),Xn=Mn.lerp(1.56,.48,pn);be+=(je-be)*.12;const ii=1+(be-1)*pn*(1-$e(.71,.95,At));Math.abs(T.zoom-ii)>.001&&(T.zoom=ii,T.updateProjectionMatrix()),T.position.set(0,Xn,jn),Xe.set(0,Mn.lerp(1.48,.24,pn),Mn.lerp(.32,0,pn)),T.lookAt(Xe);const Mi=.16+Math.min(1,At/.46)*.94,_n=$e(.76,1,At);I.uniforms.uTime.value=nt,I.uniforms.uBloom.value=Mi,I.uniforms.uScatter.value=_n,!ce&&be<1.1&&(Te+=.0022);const Xi=-.18+At*Math.PI*.52;G.rotation.y+=(Xi+Te-G.rotation.y)*.08,G.rotation.x+=(we*pn-G.rotation.x)*.08,G.rotation.z=(1-pn)*-.2,G.position.y=-.22+Math.sin(nt*1.1)*.045,ge.position.copy(G.position),ge.rotation.copy(G.rotation);const fi=$e(.14,.26,At)*(1-$e(.74,.88,At));re.visible=fi>.01,Oe.opacity=fi*.96,de.opacity=fi*.85,re.rotation.z=Math.sin(nt*1.6)*.055;const Si=$e(.18,.48,At),Jt=nt*.68,Yi=4.4-Si*2.75+_n*3.4+Math.sin(nt*1.4)*.2;b.visible=Si>.02,b.scale.setScalar((.48+Si*.65)*(1-_n*.45)),b.position.set(Math.cos(Jt)*Yi,2.12+(1-Si)*1.25+_n*1.9+Math.sin(nt*2)*.28,Math.sin(Jt)*Yi),b.rotation.y=-Jt+Math.PI*.5,b.rotation.x=.22,b.rotation.z=Math.sin(nt*2)*.16;const Ei=Math.sin(nt*13.5)*.85;Z.rotation.y=-Ei,te.rotation.y=Ei;for(let cn=0;cn<Ze;cn++){const D=N[cn],ae=D.a+nt*D.speed+_n*2.6,_e=D.rad*(1-_n*.45)+Math.sin(nt+D.phase)*.16,Me=D.y+Math.sin(nt*.9+D.phase)*.28+_n*.85;fe.position.set(Math.cos(ae)*_e,Me,Math.sin(ae)*_e),fe.rotation.set(nt*D.rotSpeed+D.phase,ae,nt*.7),fe.scale.setScalar(D.scale*(.45+pn*.55+_n*.75)),fe.updateMatrix(),Ce.setMatrixAt(cn,fe.matrix)}if(Ce.instanceMatrix.needsUpdate=!0,d.current&&(d.current.style.opacity=(pn*(1-_n*.8)).toFixed(3)),f.current){const cn=Sr(At,.14,.22,.44,.52);f.current.style.opacity=cn.toFixed(3),f.current.style.transform=`translateY(${((1-cn)*14).toFixed(1)}px)`}if(m.current){const cn=Sr(At,.48,.54,.77,.86);m.current.style.opacity=cn.toFixed(3),m.current.style.transform=`translateY(${((1-cn)*14).toFixed(1)}px)`}if(v.current){const cn=Sr(At,.17,.27,.74,.84);v.current.style.opacity=cn.toFixed(3),v.current.style.pointerEvents=cn>.35?"auto":"none",v.current.style.transform=`translateY(${((1-cn)*12).toFixed(1)}px)`}x.setRenderTarget(y),x.clear(),x.render(L,T),x.setRenderTarget(null),x.clear(),x.render(k,q),x.clearDepth(),x.render(ie,T),s.capture&&!s.points&&(s.points=s.capture(x.domElement))};return Zt(),()=>{cancelAnimationFrame(qe),clearTimeout(Be),window.removeEventListener("resize",Ae),yt.removeEventListener("wheel",Je),yt.removeEventListener("dblclick",ee),yt.removeEventListener("mousedown",We),window.removeEventListener("mousemove",ot),window.removeEventListener("mouseup",rt),yt.removeEventListener("touchstart",We),window.removeEventListener("touchmove",ot),window.removeEventListener("touchend",rt),h.current&&h.current.geometry.dispose(),I.dispose(),y.dispose(),ue.dispose(),Ee.dispose(),Y.dispose(),K.dispose(),de.dispose(),Pe.dispose(),Oe.dispose(),Le.dispose(),O.dispose(),V.dispose(),F.dispose(),R.dispose(),Q.dispose(),oe.dispose(),ye.dispose(),De.dispose(),Ie.dispose(),x.dispose(),yt.parentNode===_&&_.removeChild(yt)}},[s]),S.useEffect(()=>{const _=h.current;if(!_||r.current===a)return;r.current=a;const g=_.geometry;_.geometry=e1(c),g.dispose()},[c]),H.jsxs("div",{ref:e,className:"stage-layer",style:{zIndex:25,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[H.jsx("div",{ref:d,style:{position:"absolute",inset:0,pointerEvents:"none",zIndex:0,opacity:0,background:`radial-gradient(circle at 50% 42%, ${c.aura} 0%, rgba(14, 3, 10, 0) 56%)`,transition:"background 0.65s ease"}}),H.jsx("div",{ref:t,style:{position:"absolute",inset:0,width:"100%",height:"100%",cursor:"grab",zIndex:1}}),H.jsx("div",{className:"scene-top-header",style:{minHeight:"105px"},children:H.jsxs("div",{style:{position:"relative",maxWidth:"680px",margin:"0 auto",minHeight:"80px"},children:[H.jsx("div",{ref:f,style:{position:"absolute",inset:0,opacity:0},children:H.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.8rem, 4.4vw, 3.3rem)",color:"#fff9fc"},children:["Un bouquet ",H.jsx("span",{style:{fontStyle:"italic"},children:"pour ma Mimi."})]})}),H.jsx("div",{ref:m,style:{position:"absolute",inset:0,opacity:0},children:H.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.8rem, 4.4vw, 3.3rem)",color:"#fff9fc"},children:["Celui-ci gardera ses couleurs"," ",H.jsx("span",{style:{fontStyle:"italic",color:"#f9a8d4"},children:"pour toujours."})]})})]})}),H.jsxs("div",{ref:v,className:"scene-bottom-dock",style:{opacity:0},children:[H.jsx("div",{style:{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"0.45rem"},children:ad.map((_,g)=>H.jsxs("button",{type:"button",onClick:()=>l(g),className:`pill-control ${g===a?"active":""}`,children:[H.jsx("span",{style:{width:7,height:7,borderRadius:"50%",background:_.accent,display:"inline-block"}}),H.jsx("span",{children:_.label})]},_.id))}),H.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"0.42rem",fontSize:"0.72rem",color:"rgba(255,255,255,0.52)"},children:[H.jsx(M1,{size:14,weight:"light"}),H.jsx("span",{children:"Glisse pour tourner · Pince pour zoomer"})]})]})]})}const Io=[{id:"normal",label:"Mimi sage",headline:"Chaque fleur finit par dessiner ton visage.",src:"./photos/portrait_normal_1.jpg",accent:"#ff7eb3"},{id:"crazy1",label:"La vraie Mimi",headline:"Bon… on connaît surtout cette version-là.",src:"./photos/portrait_crazy_1.jpg",accent:"#fbbf24"},{id:"crazy2",label:"Mode chaos",headline:"Une tête de fou certifiée 100 % Mimi.",src:"./photos/portrait_crazy_2.jpg",accent:"#c084fc"}],hi=[{src:"./photos/couple_hoodies.jpg",caption:"Matchy-matchy en bleu ciel",rotate:-3.2},{src:"./photos/couple_horse_sn.jpg",caption:"The Horse & Mimi",rotate:2.5},{src:"./photos/couple_bisou.jpg",caption:"Juste nous deux",rotate:-1.8},{src:"./photos/portrait_normal_2.jpg",caption:"mimi'",rotate:3},{src:"./photos/couple_train_off.jpg",caption:"Mode off dans le train",rotate:-2.4},{src:"./photos/couple_cagoule_2.jpg",caption:"Duo de braqueurs",rotate:2.4},{src:"./photos/mimi_sourire.jpg",caption:"Ton vrai sourire",rotate:-3.2},{src:"./photos/couple_nuit_bisou.jpg",caption:"Au calme, la nuit",rotate:1.9},{src:"./photos/portrait_crazy_1.jpg",caption:"Tête de fou n°1",rotate:-3.1},{src:"./photos/couple_shoulder.jpg",caption:"Posée sur l’épaule",rotate:2.6},{src:"./photos/couple_lunettes.jpg",caption:"La moue avec les lunettes",rotate:2.1},{src:"./photos/couple_regard.jpg",caption:"Un regard qui veut tout dire",rotate:-2},{src:"./photos/couple_bouille.jpg",caption:"« Ma bouille »",rotate:-2.6},{src:"./photos/couple_train_chaud.jpg",caption:"« Le boug me donne chaud »",rotate:1.8},{src:"./photos/couple_upsidedown.jpg",caption:"À l’envers comme d’hab",rotate:-2.8},{src:"./photos/portrait_crazy_2.jpg",caption:"Tête de fou n°2",rotate:2.7},{src:"./photos/couple_escalator.jpg",caption:"En mission dans l’escalator",rotate:-2.2},{src:"./photos/portrait_normal_3.jpg",caption:"Jade au travail",rotate:2.4},{src:"./photos/couple_pieds.jpg",caption:"Attaque surprise",rotate:-1.9},{src:"./photos/mimi_miroir_chambre.jpg",caption:"Mimi dans son élément",rotate:-2.6},{src:"./photos/couple_bus.jpg",caption:"Ambiance bus de nuit",rotate:2.5},{src:"./photos/couple_verriere.jpg",caption:"Sortie du soir",rotate:2.1},{src:"./photos/mimi_cagoule_bw.jpg",caption:"Mode bandit noir & blanc",rotate:-2.9},{src:"./photos/couple_closeup_soiree.jpg",caption:"De très près",rotate:-1.8},{src:"./photos/couple_cagoule_1.jpg",caption:"« Tout ça me fume »",rotate:1.7},{src:"./photos/couple_ceiling.jpg",caption:"Pris sur le fait",rotate:2.9},{src:"./photos/couple_cou.jpg",caption:"Câlin & grimace",rotate:-2.3},{src:"./photos/couple_miroir_valise.jpg",caption:"Miroir avant de bouger",rotate:1.9},{src:"./photos/couple_lit_fun.jpg",caption:"Moments en famille",rotate:-2.1}],Qr={greeting:"Pour toi, Jade,",audioSrc:"./audio/lettre-jade.mp3",audioDuration:114.43,syncedParagraphs:[[{start:.45,end:2.35,text:"Juste cette fois-ci, je vais t’aimer à MA"},{start:2.55,end:2.98,text:"manière."},{start:4.02,end:5.05,text:"Celle d’un geek"},{start:5.65,end:6.24,text:"amoureux."},{start:7.45,end:11.28,text:"Tu m’as toujours dit que tu n’aimais pas les fleurs parce qu’elles finissent toujours par faner,"},{start:11.74,end:12.5,text:"par mourir."},{start:13.45,end:14.62,text:"Alors, je t’ai fait ce jardin."},{start:15.12,end:16.73,text:"Je voulais quelque chose qui reste,"},{start:17.28,end:18.8,text:"qui ne perde jamais de ses couleurs"},{start:19.9,end:20.98,text:"et que tu pourras ouvrir"},{start:21.22,end:21.82,text:"quand tu veux."}],[{start:23.12,end:25.36,text:"On le sait tous les deux, notre histoire n’a pas été facile."},{start:26.23,end:28.09,text:"On a eu nos peines, mais nos moments de joie,"},{start:28.9,end:31.36,text:"nos hauts comme nos bas aussi. Mais personnellement,"},{start:32.05,end:34.95,text:"depuis le collège et jusqu’à maintenant, je n’ai jamais cessé de te le dire :"},{start:36.4,end:37.06,text:"tu avais"},{start:37.4,end:38.5,text:"et tu as toujours eu"},{start:38.95,end:39.94,text:"une place dans mon cœur."},{start:40.45,end:41.81,text:"Et tu l’auras toujours,"},{start:42.25,end:43.68,text:"personne ne pourra te la retirer."}],[{start:44.96,end:45.38,text:"J’aime"},{start:45.66,end:46.79,text:"ce côté fou de toi,"},{start:47.05,end:48.33,text:"le fait que tu sois naturelle,"},{start:49.05,end:50.6,text:"que tu arrives même à péter devant moi,"},{start:51.3,end:52.86,text:"que tu fasses toutes tes conneries,"},{start:53.46,end:54.31,text:"tes têtes de con…"},{start:54.6,end:55.1,text:"Et puis,"},{start:55.95,end:57.36,text:"il y a moi qui reste sérieux"},{start:57.9,end:58.38,text:"à chaque fois."},{start:58.95,end:59.56,text:"Ça me fait rire."}],[{start:60.82,end:63.27,text:"Pour cette année, et comme pour toutes en fait,"},{start:64.12,end:64.9,text:"je te souhaite le meilleur,"},{start:65.35,end:65.94,text:"sincèrement."},{start:66.93,end:67.57,text:"Beaucoup de paix,"},{start:67.9,end:69.03,text:"énormément de paix,"},{start:69.75,end:70.56,text:"mais de la joie surtout."},{start:71.18,end:72.62,text:"J’espère que tu avanceras,"},{start:72.83,end:74.87,text:"que tu seras fière de tout ce que tu fais."},{start:75.7,end:77.2,text:"Moi, je suis déjà fier de toi,"},{start:77.57,end:81.02,text:"de tout le parcours que tu as accompli, de ce que tu as traversé."},{start:81.7,end:83.1,text:"Et j’espère que tu riras"},{start:83.52,end:83.88,text:"autant"},{start:84.57,end:87.12,text:"qu’il y a de fleurs et de pétales dans ce jardin que j’ai fait."}],[{start:87.72,end:89.85,text:"Je ne sais pas ce que l’avenir nous réserve,"},{start:90.24,end:92.63,text:"mais je sais que dans n’importe lequel des futurs,"},{start:93.16,end:94.38,text:"je continuerai de t’aimer."}],[{start:95.28,end:96.52,text:"Demain tu bosses mais…"},{start:97.12,end:98.26,text:"enfin, demain… aujourd’hui,"},{start:98.27,end:99.34,text:"tu bosses"},{start:99.6,end:101.68,text:"mais profite à fond de ta journée."},{start:102.2,end:104.07,text:"Tu brillais déjà avant,"},{start:104.7,end:106.17,text:"tu mérites de briller aujourd’hui"},{start:108.6,end:109.9,text:"et tu continueras de briller"},{start:110.92,end:111.55,text:"pour toujours."}]],verses:["Quand les pétales d’ailleurs s’effacent au matin,","Les nôtres restent ouverts au creux de ce jardin.","Qu’importe le chemin, la distance ou les jours,","Ta lumière demeure, aujourd’hui et toujours."],closing:"Joyeux anniversaire Jade",signature:"de Babere, juste un homme qui t’aime"};function t1(s,e,t,r,a){const h=document.createElement("canvas");h.width=110,h.height=120;const d=h.getContext("2d",{willReadFrequently:!0}),f=s.width/s.height,m=110/120;let v=0,_=0,g=s.width,E=s.height;f>m?(g=s.height*m,v=(s.width-g)*.5):(E=s.width/m,_=(s.height-E)*.16),d.drawImage(s,v,_,g,E,0,0,110,120);const w=d.getImageData(0,0,110,120).data,x=[],y=110*.5,L=120*.48,T=e/110,C=t/120,G=[[255,62,144],[214,96,255],[255,198,88],[255,118,178],[168,85,247]];for(let I=0;I<120;I++)for(let z=0;z<110;z++){const U=(z-y)/50.6,b=(I-L)/(120*.47),R=Math.sqrt(U*U+b*b);if(R>1.08)continue;if(R>.86){const X=1-(R-.86)/.24;if(Math.random()>X)continue}const F=(I*110+z)*4;let O=w[F],V=w[F+1],Z=w[F+2];const te=(.299*O+.587*V+.114*Z)/255;let Q=!1;if(R>.78){Q=!0;const X=Math.min(1,(R-.78)/.28),k=G[Math.floor(Math.random()*G.length)],q=Math.pow(X,.85)*.88;O=Math.min(255,Math.round(O*(1-q)+k[0]*q)),V=Math.min(255,Math.round(V*(1-q)+k[1]*q)),Z=Math.min(255,Math.round(Z*(1-q)+k[2]*q))}else O=Math.min(255,Math.max(0,Math.round((O-128)*1.08+134))),V=Math.min(255,Math.max(0,Math.round((V-128)*1.06+130))),Z=Math.min(255,Math.max(0,Math.round((Z-128)*1.05+131)));const oe=r+z*T+(Math.random()-.5)*T*.38,B=a+I*C+(Math.random()-.5)*C*.38,ue=Math.max(2.1,T*(Q?1.23:1.18+te*.25));x.push({tx:oe,ty:B,r:O,g:V,b:Z,size:ue,rot:Math.atan2(b,U)+(Math.random()-.5)*.9,phase:Math.random()*Math.PI*2,isRim:Q,vortexAngle:Math.atan2(b,U)+R*3.8,vortexRad:150+R*370+Math.random()*110})}return x}function nS({progressRef:s}){const e=S.useRef(null),t=S.useRef(null),r=S.useRef(null),a=S.useRef(null),[l,c]=S.useState(0),h=Io[l],d=S.useRef([]),f=S.useRef({}),m=S.useRef(0),v=S.useRef(!1),_=(w,x=!0)=>{c(w),m.current=w;const y=t.current;if(!y)return;const L=f.current[Io[w].id];if(!L)return;const T=y.clientWidth,C=y.clientHeight,G=Math.min(C*.54,T*.94,560),I=Math.min(T*.86,G*(110/120)),z=(T-I)*.5,U=(C-G)*.47,b=t1(L,I,G,z,U),R=d.current,F=T*.5,O=C*.5;x&&nn.playChime(w===0?[523.25,659.25,783.99]:[587.33,739.99,880,1174.66]),d.current=b.map((V,Z)=>{const te=R[Z%Math.max(1,R.length)],Q=Math.atan2((te?te.y:O)-O,(te?te.x:F)-F)+1.05,oe=x?130+Math.random()*260:0;return{x:te?te.x:F+Math.cos(V.vortexAngle)*V.vortexRad,y:te?te.y:O+Math.sin(V.vortexAngle)*V.vortexRad,vx:Math.cos(Q)*oe*.16,vy:Math.sin(Q)*oe*.16,tx:V.tx,ty:V.ty,r:te?te.r:V.r,g:te?te.g:V.g,b:te?te.b:V.b,tr:V.r,tg:V.g,tb:V.b,size:V.size,rot:V.rot,phase:V.phase,isRim:V.isRim,vortexAngle:V.vortexAngle,vortexRad:V.vortexRad}})},g=w=>{v.current=!0,_(w,!0)},E=()=>{const w=t.current;if(!w)return;nn.playChime([659.25,783.99,987.77]);const x=w.clientWidth*.5,y=w.clientHeight*.5;d.current.forEach(L=>{const T=Math.atan2(L.y-y,L.x-x)+1.18,C=16+Math.random()*30;L.vx+=Math.cos(T)*C,L.vy+=Math.sin(T)*C})};return S.useEffect(()=>{const w=t.current;if(!w)return;const x=w.getContext("2d");let y,L=w.clientWidth,T=w.clientHeight;const C={x:-9999,y:-9999,active:!1},G=Q=>{const oe=w.getBoundingClientRect(),B=Q.touches?Q.touches[0]:Q;C.x=B.clientX-oe.left,C.y=B.clientY-oe.top,C.active=!0},I=()=>{C.active=!1};w.addEventListener("mousemove",G),w.addEventListener("mouseleave",I),w.addEventListener("touchmove",G,{passive:!0}),w.addEventListener("touchend",I);const z=Array.from({length:32},(Q,oe)=>({angle:oe/32*Math.PI*2,radiusX:.28+Math.random()*.24,radiusY:.3+Math.random()*.22,speed:(.22+Math.random()*.36)*(oe%2===0?1:-1),flapSpeed:8+Math.random()*6,size:7+Math.random()*9,color:["#ff5ca8","#e879f9","#fde047","#38bdf8","#fb7185"][oe%5],phase:Math.random()*Math.PI*2})),U=()=>{const Q=Io[m.current],oe=f.current[Q.id];if(!oe)return;const B=Math.min(T*.54,L*.94,560),ue=Math.min(L*.86,B*(110/120)),X=(L-ue)*.5,k=(T-B)*.47,q=t1(oe,ue,B,X,k),Ee=L*.5,Y=T*.5;d.current=q.map(ie=>({x:Ee+Math.cos(ie.vortexAngle)*ie.vortexRad,y:Y+Math.sin(ie.vortexAngle)*ie.vortexRad,vx:0,vy:0,tx:ie.tx,ty:ie.ty,r:ie.r,g:ie.g,b:ie.b,tr:ie.r,tg:ie.g,tb:ie.b,size:ie.size,rot:ie.rot,phase:ie.phase,isRim:ie.isRim,vortexAngle:ie.vortexAngle,vortexRad:ie.vortexRad}))};let b=0,R=0,F=null;const O=()=>{const Q=w.clientWidth,oe=w.clientHeight;if(Q<=0||oe<=0||b>0&&Math.abs(Q-b)<2&&Math.abs(oe-R)<120)return;b=Q,R=oe;const B=Math.min(window.devicePixelRatio||1,Q<768?1.5:2);L=Q,T=oe,w.width=L*B,w.height=T*B,x.setTransform(B,0,0,B,0,0),U()},V=()=>{clearTimeout(F),F=setTimeout(O,160)};Io.forEach((Q,oe)=>{const B=new Image;B.crossOrigin="anonymous",B.onload=()=>{f.current[Q.id]=B,oe===m.current&&d.current.length===0&&U()},B.src=Q.src}),O(),window.addEventListener("resize",V);let Z=0;const te=()=>{y=requestAnimationFrame(te);const Q=s.current,oe=Sr(Q,.436,.466,.588,.61);if(e.current&&(e.current.style.opacity=oe.toFixed(3),e.current.style.visibility=oe>.004?"visible":"hidden",e.current.style.pointerEvents=oe>.45?"auto":"none"),oe<=.004)return;Z+=.016;const B=Oc(Q,.44,.606),ue=Sr(B,.1,.22,.8,.9);r.current&&(r.current.style.opacity=ue.toFixed(3),r.current.style.transform=`translateY(${((1-ue)*10).toFixed(1)}px)`),a.current&&(a.current.style.opacity=ue.toFixed(3),a.current.style.pointerEvents=ue>.35?"auto":"none",a.current.style.transform=`translateY(${((1-ue)*10).toFixed(1)}px)`);const X=$e(0,.22,B),k=$e(.84,1,B),q=v.current?1-k:X*(1-k);x.clearRect(0,0,L,T);const Ee=L*.5,Y=T*.5,ie=x.createRadialGradient(Ee,Y,30,Ee,Y,Math.min(L,T)*.56);ie.addColorStop(0,"rgba(244, 114, 182, 0.18)"),ie.addColorStop(.45,"rgba(168, 85, 247, 0.12)"),ie.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=ie,x.fillRect(0,0,L,T);const ge=d.current;for(let re=0;re<ge.length;re++){const K=ge[re],de=K.vortexAngle+Z*.55,he=Ee+Math.cos(de)*K.vortexRad,Le=Y+Math.sin(de)*K.vortexRad,Pe=K.isRim?2.4:.34,Oe=he+(K.tx+Math.sin(Z*1.4+K.phase)*Pe-he)*q,$=Le+(K.ty+Math.cos(Z*1.15+K.phase)*Pe-Le)*q;if(K.vx=(K.vx+(Oe-K.x)*.1)*.76,K.vy=(K.vy+($-K.y)*.1)*.76,C.active){const it=K.x-C.x,Ze=K.y-C.y,Ie=it*it+Ze*Ze;if(Ie<6400&&Ie>1){const ye=Math.sqrt(Ie),De=(80-ye)/80*7.8;K.vx+=it/ye*De,K.vy+=Ze/ye*De}}K.x+=K.vx,K.y+=K.vy,K.r+=(K.tr-K.r)*.12,K.g+=(K.tg-K.g)*.12,K.b+=(K.tb-K.b)*.12,x.fillStyle=`rgb(${K.r|0},${K.g|0},${K.b|0})`,x.beginPath(),x.ellipse(K.x,K.y,K.size*.74,K.size*.5,K.rot+Math.sin(Z+K.phase)*.12,0,Math.PI*2),x.fill()}s.capture&&ge.length&&!s.points&&(s.points=ge.map(re=>({x:re.tx/L-.5,y:re.ty/T-.5,hue:"rgb("+re.tr+","+re.tg+","+re.tb+")"})),s.points.sort((re,K)=>Math.atan2(re.y,re.x)-Math.atan2(K.y,K.x))),z.forEach(re=>{re.angle+=re.speed*.012;const K=Ee+Math.cos(re.angle)*L*re.radiusX+Math.sin(Z*2+re.phase)*14,de=Y+Math.sin(re.angle)*T*re.radiusY+Math.cos(Z*1.7+re.phase)*12,he=.22+Math.abs(Math.sin(Z*re.flapSpeed+re.phase))*.88;x.save(),x.translate(K,de),x.rotate(re.angle+Math.PI*.5),x.scale(re.size*he,re.size),x.globalAlpha=.89,x.shadowColor=re.color,x.shadowBlur=6;for(let Le of[-1,1]){x.save(),x.scale(Le,1);const Pe=x.createRadialGradient(.1,.05,0,.4,-.17,1.15);Pe.addColorStop(0,"#ffecdb"),Pe.addColorStop(.52,re.color),Pe.addColorStop(1,"#3b0f4e"),x.fillStyle=Pe,x.strokeStyle=re.color,x.lineWidth=.065,x.beginPath(),x.moveTo(0,.15),x.bezierCurveTo(.12,-.56,.86,-1.16,1.24,-1.02),x.bezierCurveTo(1.33,-.74,1.06,-.12,.66,.08),x.bezierCurveTo(1.28,.6,.35,1.27,0,.15),x.fill(),x.stroke(),x.beginPath(),x.moveTo(.04,.1),x.lineTo(1.02,-.8),x.moveTo(.04,.1),x.lineTo(.79,-.23),x.moveTo(.04,.1),x.lineTo(.6,.59),x.strokeStyle="#6b1a695e",x.lineWidth=.04,x.stroke(),x.restore()}x.fillStyle="#4d1434",x.beginPath(),x.ellipse(0,0,.075,.49,0,0,Math.PI*2),x.fill(),x.restore()})};return te(),()=>{cancelAnimationFrame(y),clearTimeout(F),window.removeEventListener("resize",V),w.removeEventListener("mousemove",G),w.removeEventListener("mouseleave",I),w.removeEventListener("touchmove",G),w.removeEventListener("touchend",I)}},[s]),H.jsxs("div",{ref:e,className:"stage-layer",style:{zIndex:30,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[H.jsx("canvas",{ref:t,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",cursor:"crosshair",zIndex:2}}),H.jsx("div",{ref:r,className:"scene-top-header",style:{opacity:0},children:H.jsx("h2",{className:"story-display",style:{fontSize:"clamp(1.75rem, 4.3vw, 3.15rem)",color:"#fff8ff",textShadow:"0 8px 28px rgba(8, 3, 16, 0.72)",maxWidth:"680px",margin:"0 auto"},children:h.headline})}),H.jsxs("div",{ref:a,className:"scene-bottom-dock",style:{opacity:0},children:[H.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",flexWrap:"wrap",gap:"0.5rem"},children:[Io.map((w,x)=>H.jsxs("button",{type:"button",onClick:()=>g(x),className:`pill-control ${x===l?"active":""}`,children:[x===0?H.jsx(Gv,{size:14,weight:"light"}):x===1?H.jsx(Hv,{size:14,weight:"light"}):H.jsx(Ov,{size:14,weight:"light"}),H.jsx("span",{children:w.label})]},w.id)),H.jsxs("button",{type:"button",onClick:E,className:"pill-control",style:{borderColor:"rgba(192, 132, 252, 0.4)",color:"#e9d5ff"},children:[H.jsx(Yv,{size:14,weight:"light"}),H.jsx("span",{children:"Tourbillon"})]})]}),H.jsx("p",{style:{fontSize:"0.74rem",color:"rgba(255,255,255,0.48)"},children:"Effleure les pétales pour les faire danser"})]})]})}const is=[{lang:"Français",text:"Je t'aime"},{lang:"Wolof",text:"Dama la nob"},{lang:"Anglais",text:"I love you"},{lang:"Espagnol",text:"Te amo"},{lang:"Italien",text:"Ti amo"},{lang:"Portugais",text:"Eu te amo"},{lang:"Créole haïtien",text:"Mwen renmen ou"},{lang:"Créole guadeloupéen",text:"Mwen enmé-w"},{lang:"Créole martiniquais",text:"Man enmen-w"},{lang:"Arabe",text:"أحبك"},{lang:"Darija",text:"Kanbghik"},{lang:"Allemand",text:"Ich liebe dich"},{lang:"Japonais",text:"愛してる"},{lang:"Coréen",text:"사랑해"},{lang:"Chinois (Mandarin)",text:"我爱你"},{lang:"Cantonais",text:"我愛你"},{lang:"Russe",text:"Я тебя люблю"},{lang:"Grec",text:"Σ’αγαπώ"},{lang:"Turc",text:"Seni seviyorum"},{lang:"Hindi",text:"मैं तुमसे प्यार करता हूँ"},{lang:"Ourdou",text:"میں تم سے پیار کرتا ہوں"},{lang:"Bengali",text:"আমি তোমাকে ভালোবাসি"},{lang:"Tamoul",text:"நான் உன்னை காதலிக்கிறேன்"},{lang:"Télougou",text:"నేను నిన్ను ప్రేమిస్తున్నాను"},{lang:"Persan",text:"دوستت دارم"},{lang:"Hébreu",text:"אני אוהב אותך"},{lang:"Swahili",text:"Nakupenda"},{lang:"Lingala",text:"Nalingi yo"},{lang:"Yoruba",text:"Mo nifẹ rẹ"},{lang:"Igbo",text:"A hụrụ m gị n’anya"},{lang:"Haoussa",text:"Ina son ka"},{lang:"Zoulou",text:"Ngiyakuthanda"},{lang:"Xhosa",text:"Ndiyakuthanda"},{lang:"Amharique",text:"እወድሻለሁ"},{lang:"Somali",text:"Waan ku jeclahay"},{lang:"Bambara",text:"N bɛ i fɛ"},{lang:"Peul",text:"Miɗo yiɗi ma"},{lang:"Malgache",text:"Tiako ianao"},{lang:"Kinyarwanda",text:"Ndagukunda"},{lang:"Shona",text:"Ndinokuda"},{lang:"Sotho du Sud",text:"Ke a go rata"},{lang:"Twi",text:"Me dɔ wo"},{lang:"Néerlandais",text:"Ik hou van jou"},{lang:"Suédois",text:"Jag älskar dig"},{lang:"Norvégien",text:"Jeg elsker deg"},{lang:"Danois",text:"Jeg elsker dig"},{lang:"Finnois",text:"Minä rakastan sinua"},{lang:"Islandais",text:"Ég elska þig"},{lang:"Polonais",text:"Kocham cię"},{lang:"Tchèque",text:"Miluji tě"},{lang:"Slovaque",text:"Ľúbim ťa"},{lang:"Hongrois",text:"Szeretlek"},{lang:"Roumain",text:"Te iubesc"},{lang:"Bulgare",text:"Обичам те"},{lang:"Serbe",text:"Волим те"},{lang:"Croate",text:"Volim te"},{lang:"Slovène",text:"Ljubim te"},{lang:"Ukrainien",text:"Я тебе кохаю"},{lang:"Biélorusse",text:"Я цябе кахаю"},{lang:"Lituanien",text:"Aš tave myliu"},{lang:"Letton",text:"Es tevi mīlu"},{lang:"Estonien",text:"Ma armastan sind"},{lang:"Irlandais",text:"Tá grá agam duit"},{lang:"Écossais (Gaélique)",text:"Tha gaol agam ort"},{lang:"Gallois",text:"Rwy’n dy garu di"},{lang:"Breton",text:"Da garout a ran"},{lang:"Basque",text:"Maite zaitut"},{lang:"Catalan",text:"T’estimo"},{lang:"Galicien",text:"Quérote"},{lang:"Corse",text:"Ti tengu caru"},{lang:"Occitan",text:"T’aimi"},{lang:"Maltais",text:"Inħobbok"},{lang:"Albanais",text:"Të dua"},{lang:"Macédonien",text:"Те сакам"},{lang:"Bosnien",text:"Volim te"},{lang:"Luxembourgeois",text:"Ech hunn dech gär"},{lang:"Frison occidental",text:"Ik hâld fan dy"},{lang:"Féroïen",text:"Eg elski teg"},{lang:"Géorgien",text:"მიყვარხარ"},{lang:"Arménien",text:"Ես քեզ սիրում եմ"},{lang:"Azéri",text:"Mən səni sevirəm"},{lang:"Kazakh",text:"Мен сені сүйемін"},{lang:"Ouzbek",text:"Men seni sevaman"},{lang:"Kirghize",text:"Мен сени сүйөм"},{lang:"Mongol",text:"Би чамд хайртай"},{lang:"Tadjik",text:"Ман туро дӯст медорам"},{lang:"Turkmène",text:"Men seni söýýärin"},{lang:"Kurde",text:"Ez ji te hez dikim"},{lang:"Pachto",text:"زه تا سره مینه لرم"},{lang:"Népalais",text:"म तिमीलाई माया गर्छु"},{lang:"Cingalais",text:"මම ඔයාට ආදරෙයි"},{lang:"Thaï",text:"ฉันรักคุณ"},{lang:"Vietnamien",text:"Anh yêu em"},{lang:"Khmer",text:"បងស្រឡាញ់អូន"},{lang:"Lao",text:"ຂ້ອຍຮັກເຈົ້າ"},{lang:"Birman",text:"မင်းကိုချစ်တယ်"},{lang:"Indonésien",text:"Aku cinta kamu"},{lang:"Malais",text:"Saya cintakan awak"},{lang:"Tagalog",text:"Mahal kita"},{lang:"Cebuano",text:"Gihigugma tika"},{lang:"Javanais",text:"Aku tresna sampeyan"},{lang:"Soundanais",text:"Abdi bogoh ka anjeun"},{lang:"Hawaïen",text:"Aloha au iā ʻoe"},{lang:"Maori",text:"Kei te aroha au ki a koe"},{lang:"Samoan",text:"Ou te alofa ia te oe"},{lang:"Tahitien",text:"Ua here vau ia oe"},{lang:"Tongien",text:"ʻOku ou ʻofa atu"},{lang:"Fidjien",text:"Au domoni iko"},{lang:"Quechua",text:"Kuyayki"},{lang:"Guarani",text:"Rohayhu"},{lang:"Nahuatl",text:"Nimitztlazohtla"},{lang:"Navajo",text:"Ayóóʼánííníshʼní"},{lang:"Inuktitut",text:"Nagligivagit"},{lang:"Espéranto",text:"Mi amas vin"},{lang:"Latin",text:"Te amo"},{lang:"Yiddish",text:"איך האָב דיך ליב"},{lang:"Kabyle",text:"Ḥemmleɣ-kem"}];function n1(s,e,t){const l=document.createElement("canvas");l.width=1280,l.height=1280;const c=l.getContext("2d");if(c.clearRect(0,0,1280,1280),e){const m=c.createLinearGradient(0,1280,0,0);m.addColorStop(0,"rgba(6, 28, 14, 0.96)"),m.addColorStop(.55,"rgba(11, 46, 25, 0.93)"),m.addColorStop(1,"rgba(18, 72, 39, 0.88)"),c.fillStyle=m,c.fillRect(0,0,1280,1280)}else{c.save(),c.beginPath(),c.moveTo(1280*.5,1280*.98),c.bezierCurveTo(1280*.14,1280*.94,1280*.02,1280*.56,1280*.08,1280*.24),c.bezierCurveTo(1280*.14,1280*.03,1280*.36,1280*.01,1280*.5,1280*.065),c.bezierCurveTo(1280*.64,1280*.01,1280*.86,1280*.03,1280*.92,1280*.24),c.bezierCurveTo(1280*.98,1280*.56,1280*.86,1280*.94,1280*.5,1280*.98),c.closePath(),c.clip();const m=c.createLinearGradient(0,1280,0,0);m.addColorStop(0,"rgba(46, 3, 20, 0.97)"),m.addColorStop(.38,"rgba(98, 9, 44, 0.94)"),m.addColorStop(.76,"rgba(154, 22, 74, 0.91)"),m.addColorStop(1,"rgba(204, 52, 114, 0.89)"),c.fillStyle=m,c.fillRect(0,0,1280,1280)}c.textBaseline="middle";const h=e?35:34;let d=s*37;for(let m=16;m<1268;m+=h){const v=1-m/1280;let _=-((m*23+s*127)%190);for(;_<1440;){const g=is[d%is.length];d++;const E=g.text,w=e?21+d%3*2.5:26+d%4*1.8,x=d%4===0?"italic ":"";if(c.font=`${x}600 ${w}px "Playfair Display", Georgia, serif`,e){const y=198+Math.round(v*52),L=74+Math.round(v*82),T=128+Math.round(v*62);c.fillStyle=`rgba(${L}, ${y}, ${T}, 0.98)`}else v>.82?c.fillStyle=`rgba(255, ${212+d%3*14}, ${234+d%2*14}, 0.99)`:v>.34?c.fillStyle=`rgba(255, ${138+d%4*18}, ${188+d%3*16}, 0.97)`:c.fillStyle=`rgba(244, ${82+d%3*16}, ${140+d%3*14}, 0.95)`;c.fillText(E,_,m),_+=c.measureText(E).width+(e?16:13)}}e||(c.strokeStyle="rgba(255, 206, 228, 0.62)",c.lineWidth=10,c.stroke(),c.restore());const f=new rs(l);return f.colorSpace=Sn,f.anisotropy=Math.min(4,t||8),f.minFilter=ts,f.magFilter=ei,f.wrapS=e?Nc:Er,f.wrapT=Er,f.needsUpdate=!0,f}function iS(s){const r=new xn,a=[],l=[],c=[],h=.62+Math.pow(s,.72)*1.82,d=.78+Math.pow(s,.65)*1.12,f=1.65-s*.72,m=.08+Math.pow(s,1.15)*.72,v=.06+Math.pow(s,1.28)*1.25,_=.06+Math.pow(s,1.45)*.62;for(let g=0;g<=18;g++){const E=g/18,w=Math.sin(Math.pow(E,.64)*Math.PI)*(.45+.68*Math.pow(E,.4)),x=E>.76?Math.pow((E-.76)/.24,1.6)*.08:0;for(let y=0;y<=18;y++){const L=y/18,T=L*2-1,C=T*f*.5*(.55+.55*w),G=m+E*v+Math.sin(E*Math.PI)*(.14+.24*s)*(1-T*T*.45),I=Math.pow(Math.max(0,E-.56)/.44,2.1)*_,z=G+I*(.72+.28*(1-T*T)),U=Math.sin(T*Math.PI*2+s*9)*.032*s*Math.pow(E,1.6),b=Math.sin(C)*z*(.75+h*.28),R=Math.cos(C)*z-m,F=E*d*(1-Math.pow(s,1.4)*.22)-I*.46-x*(1-Math.abs(T))*d+U;a.push(b,F,R),l.push(L,1-E)}}for(let g=0;g<18;g++)for(let E=0;E<18;E++){const w=g*19+E,x=w+1,y=w+19,L=y+1;c.push(w,x,L,w,L,y)}return r.setAttribute("position",new Vt(a,3)),r.setAttribute("uv",new Vt(l,2)),r.setIndex(c),r.computeVertexNormals(),r}function i1(s,e){const a=new xn,l=[],c=[],h=[];for(let d=0;d<=16;d++){const f=d/16,m=Math.sin(Math.pow(f,.78)*Math.PI)*(1-f*.15),v=Math.sin(f*Math.PI*.72)*.22-f*f*.34;for(let _=0;_<=12;_++){const g=_/12,E=g*2-1,w=E*s*.5*m,x=f*e,y=v+Math.abs(E)*.08*Math.sin(f*Math.PI);l.push(w,x,y),c.push(g,1-f)}}for(let d=0;d<16;d++)for(let f=0;f<12;f++){const m=d*13+f,v=m+1,_=m+13,g=_+1;h.push(m,v,g,m,g,_)}return a.setAttribute("position",new Vt(l,3)),a.setAttribute("uv",new Vt(c,2)),a.setIndex(h),a.computeVertexNormals(),a}function wc(s,e,t){return new on({uniforms:{uMap:{value:s},uWrite:{value:0},uOpacity:{value:.98},uLayerQ:{value:t}},vertexShader:`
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
    `,transparent:!1,side:Wn,depthTest:!0,depthWrite:!0})}function rS(s,e){const t=new ti,r=2.399963229728653,a=[],l=[],c=[],h=[];for(let F=0;F<24;F++){const O=F/24*Math.PI*2,V=.02+F%4*.024;h.push(Math.cos(O)*V,.14+F%3*.02,Math.sin(O)*V)}const d=new xn;d.setAttribute("position",new Vt(h,3));const f=new xg({color:"#6ee7b7",size:.055,transparent:!0,opacity:.72,depthWrite:!1,blending:Ar}),m=new Wo(d,f);t.add(m),l.push(d),c.push(f);const v=54;for(let F=0;F<v;F++){const O=F/(v-1),V=F*r,Z=iS(O),te=s[F%s.length],Q=wc(te,!1,O),oe=new jt(Z,Q),B=new ti;B.rotation.y=V;const ue=.04+O*.14,X=.03+Math.pow(O,1.48)*.59,k=.16-Math.pow(O,1.32)*.36,q=.02+Math.pow(O,1.05)*.2;oe.position.set(0,k,q),oe.rotation.x=ue,oe.scale.setScalar(.001),B.add(oe),t.add(B),l.push(Z),c.push(Q),a.push({mesh:oe,mat:Q,q:O,closedTilt:ue,openTilt:X,baseZ:q})}const _=[];for(let F=0;F<5;F++){const O=i1(.42,.92),V=wc(e,!0,.5),Z=new jt(O,V),te=new ti;te.rotation.y=F/5*Math.PI*2+.3,Z.position.set(0,-.22,.12),Z.rotation.x=1.95,Z.scale.setScalar(.01),te.add(Z),t.add(te),l.push(O),c.push(V),_.push({mesh:Z,mat:V})}const g=new Oo([new j(.06,-3.1,.05),new j(-.1,-2.05,-.06),new j(.12,-1.02,.07),new j(0,-.18,0)]),E=new Zc(g,56,.115,16,!1),w=E.index.count;E.setDrawRange(0,0);const x=wc(e,!0,.8);x.uniforms.uWrite.value=1;const y=new jt(E,x);t.add(y),l.push(E),c.push(x);const L=[];[{side:-1,y:-1.65,rotZ:1.15,rotY:-.35,startAt:.08,w:.95,len:1.55},{side:1,y:-1.18,rotZ:-1.12,rotY:.38,startAt:.13,w:.88,len:1.42},{side:-1,y:-1.35,rotZ:.88,rotY:.45,startAt:.15,w:.62,len:1.08}].forEach(F=>{const O=i1(F.w,F.len),V=wc(e,!0,.9),Z=new jt(O,V);Z.position.set(F.side*.09,F.y,.04),Z.rotation.set(.24,F.rotY,F.rotZ),Z.scale.setScalar(.01),t.add(Z),l.push(O),c.push(V),L.push({mesh:Z,mat:V,startAt:F.startAt})});const T=520,C=new Float32Array(T*3),G=new Float32Array(T*3),I=new Float32Array(T*3),z=new Float32Array(T),U=new Qe;for(let F=0;F<T;F++){const O=F<110,V=Math.random()*Math.PI*2,Z=2.6+Math.random()*3.8;if(C[F*3]=Math.cos(V)*Z,C[F*3+1]=-2.2+Math.random()*4.8,C[F*3+2]=Math.sin(V)*Z,O){const te=Math.random();G[F*3]=(Math.random()-.5)*.8,G[F*3+1]=-2.8+te*2.6,G[F*3+2]=(Math.random()-.5)*.5,U.set(F%2===0?"#4ade80":"#86efac")}else{const te=.25+Math.random()*1.9;G[F*3]=Math.cos(V)*te,G[F*3+1]=.1+Math.random()*1.35,G[F*3+2]=Math.sin(V)*te,U.set(F%3===0?"#ff6ba8":F%3===1?"#fbcfe8":"#f43f5e")}I[F*3]=U.r,I[F*3+1]=U.g,I[F*3+2]=U.b,z[F]=Math.random()}const b=new xn;b.setAttribute("position",new vn(C,3)),b.setAttribute("aEnd",new vn(G,3)),b.setAttribute("color",new vn(I,3)),b.setAttribute("aPhase",new vn(z,1));const R=new on({uniforms:{uBuild:{value:0},uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Ar,vertexColors:!0});return t.add(new Wo(b,R)),l.push(b),c.push(R),t.position.y=.25,{group:t,petals:a,sepals:_,stemGeom:E,stemTotalIndices:w,leaves:L,swarmMat:R,heartCore:m,dispose:()=>{l.forEach(F=>F.dispose()),c.forEach(F=>F.dispose())}}}function sS({active:s,progressRef:e}){const t=S.useRef(null),[r,a]=S.useState(null),[l,c]=S.useState(1),h=S.useRef({zoom:1,targetZoom:1,panX:0,panY:0,targetPanX:0,targetPanY:0}),d=S.useRef(-1),f=(g,E,w,x,y)=>{const L=Math.max(0,(w-1)*x*.42),T=Math.max(0,(w-1)*y*.42);return[Math.max(-L,Math.min(L,g)),Math.max(-T,Math.min(T,E))]},m=g=>{const E=t.current,w=h.current,x=Math.max(1,Math.min(4.5,Number((w.targetZoom+g).toFixed(2))));if(w.targetZoom=x,x<=1.02)w.targetPanX=0,w.targetPanY=0;else if(E){const[y,L]=f(w.targetPanX,w.targetPanY,x,E.clientWidth,E.clientHeight);w.targetPanX=y,w.targetPanY=L}c(x)},v=()=>{const g=h.current;g.targetZoom=1,g.targetPanX=0,g.targetPanY=0,d.current=-1,a(null),c(1)},_=()=>{v(),e.birth=performance.now(),nn.playChime([523.25,659.25,783.99,1046.5])};return S.useEffect(()=>{const g=t.current;if(!g||!s)return;const E=g.getContext("2d");let w;d.current=-1,a(null);let x=g.clientWidth,y=g.clientHeight,L=[];const T=(K,de)=>{const he=de-(innerHeight<=540&&innerWidth>innerHeight?4:94),Le=K<640||he<420;return{cx:K*.5,cy:he*(Le?.51:.47),usableH:he,isMob:Le}},C=()=>{L=[];const{cx:K,cy:de,usableH:he,isMob:Le}=T(x,y),Pe=Le?Math.min(x*.92/32,he*.88/29.5):Math.min(x*.86/32,he*.88/30),Oe=[];for(let ce=0;ce<240;ce++){const pe=ce/240*Math.PI*2,Ue=16*Math.pow(Math.sin(pe),3),Te=13*Math.cos(pe)-5*Math.cos(2*pe)-2*Math.cos(3*pe)-Math.cos(4*pe);Oe.push({x:K+Ue*Pe,y:de-Te*Pe,t:pe})}const $=ce=>{const pe=[];for(let Te=0;Te<Oe.length;Te++){const we=Oe[Te],Ye=Oe[(Te+1)%Oe.length];if(we.y<=ce&&Ye.y>ce||Ye.y<=ce&&we.y>ce){const be=(ce-we.y)/(Ye.y-we.y);pe.push(we.x+be*(Ye.x-we.x))}}pe.sort((Te,we)=>Te-we);const Ue=[];for(let Te=0;Te+1<pe.length;Te+=2)Ue.push([pe[Te],pe[Te+1]]);return Ue},it=de-(Le?11.45:12.6)*Pe,Ze=de+(Le?16.55:16.4)*Pe,Ie=Le?Math.max(10.6,Math.min(13.8,Pe*1.14)):Math.max(14.5,Math.min(19.5,he/26)),ye=Le?16:26,De=Le?2:3,Ce=Le?5.2:8,N=Le?22:9;let A=0;const ne=[];for(let ce=it;ce<=Ze;ce+=Ie){const pe=$(ce);for(const[Ue,Te]of pe){const we=Te-Ue;if(we<ye)continue;const Ye=[];let be=Ue+De;for(;be<Te-(Le?6:10);){let Je=null,We=0,ot=Le?8.6:11.5;for(let rt=0;rt<N;rt++){const yt=is[(A+rt)%is.length],ee=Le?Math.max(7.6,Math.min(9.8,Pe*.76)):Math.max(10.2,Math.min(13.2,Pe*.78));E.font=`500 ${ee}px "Playfair Display", Georgia, serif`;const Be=E.measureText(yt.text).width;if(be+Be<=Te-De){Je=yt,We=Be,ot=ee,A=(A+rt+1)%is.length;break}}if(!Je)break;Ye.push({item:Je,w:We,fs:ot}),be+=We+Ce}if(Ye.length===0)continue;const je=Ye.reduce((Je,We)=>Je+We.w,0)+(Ye.length-1)*Ce;let tt=Ue+(we-je)*.5;Ye.forEach(Je=>{const We=tt+Je.w*.5,ot=ce;let rt=1/0,yt=0;for(let Be=0;Be<Oe.length;Be+=2){const ve=We-Oe[Be].x,Ae=ot-Oe[Be].y,Xe=ve*ve+Ae*Ae;Xe<rt&&(rt=Xe,yt=Oe[Be].t)}const ee=Math.sqrt(rt)/Math.max(1,Pe*10);ne.push({x:We,y:ot,w:Je.w,item:Je.item,fontSize:Je.fs,distToEdge:ee,outline:Je===Ye[0]||Je===Ye[Ye.length-1]||ce-it<Ie,contourT:yt,phase:Math.random()*Math.PI*2}),tt+=Je.w+Ce})}}ne.forEach(ce=>{ce.ring=ce.outline?0:1+Math.floor(ce.distToEdge*5.7),ce.sortKey=ce.ring*7+ce.contourT}),ne.sort((ce,pe)=>ce.sortKey-pe.sortKey);const fe=ne.filter(ce=>!ce.ring).length;L=ne.map((ce,pe)=>({...ce,revealAt:pe<fe?2.95*ce.contourT/(Math.PI*2):3+3.45*(pe-fe)/Math.max(1,ne.length-fe)}))};let G=0,I=0,z=null;const U=()=>{const K=g.clientWidth,de=g.clientHeight;if(K<=0||de<=0||G>0&&Math.abs(K-G)<2&&Math.abs(de-I)<120)return;G=K,I=de;const he=Math.min(window.devicePixelRatio||1,2.5);x=K,y=de,g.width=x*he,g.height=y*he,E.setTransform(he,0,0,he,0,0),C()},b=()=>{clearTimeout(z),z=setTimeout(U,160)};U(),window.addEventListener("resize",b);const R=(K,de)=>{const he=g.getBoundingClientRect(),Le=K-he.left,Pe=de-he.top,Oe=h.current,{cx:$,cy:it}=T(x,y),Ze=(Le-($+Oe.panX))/Oe.zoom+$,Ie=(Pe-(it+Oe.panY))/Oe.zoom+it;let ye=-1,De=1/0;const Ce=12/Oe.zoom,N=14/Oe.zoom;for(let A=0;A<L.length;A++){const ne=L[A],fe=ne.w*.55+Ce,ce=Math.abs(Ze-ne.x),pe=Math.abs(Ie-ne.y);if(ce<=fe&&pe<=N){const Ue=ce/fe*.6+pe/N;Ue<De&&(De=Ue,ye=A)}}ye!==d.current&&(d.current=ye,a(ye>=0?L[ye].item:null))};let F=!1,O=0,V=0,Z=0,te=0,Q=0,oe=1;const B=K=>{if(F&&h.current.targetZoom>1.02){const de=h.current,[he,Le]=f(Z+(K.clientX-O),te+(K.clientY-V),de.targetZoom,x,y);de.targetPanX=he,de.targetPanY=Le}R(K.clientX,K.clientY)},ue=K=>{R(K.clientX,K.clientY),h.current.targetZoom>1.02&&(F=!0,O=K.clientX,V=K.clientY,Z=h.current.targetPanX,te=h.current.targetPanY)},X=()=>{F=!1},k=()=>{F=!1,d.current=-1,a(null)},q=K=>{if(s){K.preventDefault();const de=-K.deltaY*.004;m(de)}},Ee=K=>{if(K.touches.length===2){const de=K.touches[0].clientX-K.touches[1].clientX,he=K.touches[0].clientY-K.touches[1].clientY;Q=Math.hypot(de,he),oe=h.current.targetZoom}else if(K.touches.length===1){const de=K.touches[0];R(de.clientX,de.clientY),F=!0,O=de.clientX,V=de.clientY,Z=h.current.targetPanX,te=h.current.targetPanY}},Y=K=>{if(K.touches.length===2&&Q>10){K.preventDefault();const de=K.touches[0].clientX-K.touches[1].clientX,he=K.touches[0].clientY-K.touches[1].clientY,Le=Math.hypot(de,he)/Q,Pe=Math.max(1,Math.min(4.5,Number((oe*Le).toFixed(2))));h.current.targetZoom=Pe,Pe<=1.02&&(h.current.targetPanX=0,h.current.targetPanY=0),c(Pe)}else if(K.touches.length===1){const de=K.touches[0];if(h.current.targetZoom>1.02){K.preventDefault();const he=h.current,[Le,Pe]=f(Z+(de.clientX-O),te+(de.clientY-V),he.targetZoom,x,y);he.targetPanX=Le,he.targetPanY=Pe}R(de.clientX,de.clientY)}},ie=()=>{F=!1,Q=0};g.addEventListener("mousemove",B),g.addEventListener("mousedown",ue),window.addEventListener("mouseup",X),g.addEventListener("mouseleave",k),g.addEventListener("wheel",q,{passive:!1}),g.addEventListener("touchstart",Ee,{passive:!0}),g.addEventListener("touchmove",Y,{passive:!1}),g.addEventListener("touchend",ie);let ge=0;const re=()=>{w=requestAnimationFrame(re),ge+=.016;const K=e.birth===0?-1:e.birth>0?(performance.now()-e.birth)/1e3:10,de=h.current;de.zoom+=(de.targetZoom-de.zoom)*.14,de.panX+=(de.targetPanX-de.panX)*.16,de.panY+=(de.targetPanY-de.panY)*.16,E.clearRect(0,0,x,y);const{cx:he,cy:Le}=T(x,y),Pe=de.zoom>1.2?1:1+Math.pow(Math.max(0,Math.sin(ge*2.4)),8)*.028,Oe=E.createRadialGradient(he+de.panX,Le+de.panY,16,he+de.panX,Le+de.panY,Math.min(x,y)*.46*Math.min(2.2,de.zoom));Oe.addColorStop(0,"rgba(255, 28, 78, 0.24)"),Oe.addColorStop(.55,"rgba(225, 29, 72, 0.07)"),Oe.addColorStop(1,"rgba(0,0,0,0)"),E.fillStyle=Oe,E.fillRect(0,0,x,y),E.save(),E.translate(he+de.panX,Le+de.panY),E.scale(de.zoom*Pe,de.zoom*Pe),E.translate(-he,-Le),E.textAlign="center",E.textBaseline="middle";const $=d.current,it=e.spread;for(let Ze=0;Ze<L.length;Ze++){const Ie=L[Ze];let ye=Ie.x,De=Ie.y;if(it){const Ue=it*(1.3+Math.sin(Ie.phase)*.45);ye+=(ye-he)*Ue*2+Math.sin(Ie.phase)*Ue*130,De+=(De-Le)*Ue*2+Math.cos(Ie.phase)*Ue*160}const Ce=K-Ie.revealAt;if(Ce<0)continue;const N=1-$e(0,.42,Ce);ye+=Math.sin(Ie.contourT)*N*6,De-=Math.cos(Ie.contourT)*N*6;const A=Math.min(1,Ce*4.5),ne=Math.max(0,1-Ce*1.65),fe=1+ne*.24,ce=Ze===$,pe=.84+.16*Math.sin(ge*2+Ie.phase);if(ce)E.font=`700 ${(Ie.fontSize*1.24).toFixed(2)}px "Playfair Display", Georgia, serif`,E.fillStyle="#fff8dc",E.shadowColor="rgba(255, 224, 130, 1)",E.shadowBlur=18,E.fillText(Ie.item.text,ye,De);else{E.font=`500 ${(Ie.fontSize*fe).toFixed(2)}px "Playfair Display", Georgia, serif`;const Ue=255,Te=Math.round((Ie.ring===0?128:96)+ne*110),we=Math.round((Ie.ring===0?162:139)+ne*90),Ye=$>=0?.62:1;E.fillStyle=`rgba(${Ue}, ${Te}, ${we}, ${(A*pe*Ye).toFixed(3)})`,E.shadowColor=ne>.15?"rgba(255, 220, 232, 0.95)":"rgba(244, 38, 92, 0.78)",E.shadowBlur=it?0:ne>.15?12:Ie.ring===0?6:1,E.fillText(Ie.item.text,ye,De)}}E.restore()};return re(),()=>{cancelAnimationFrame(w),clearTimeout(z),window.removeEventListener("resize",b),g.removeEventListener("mousemove",B),g.removeEventListener("mousedown",ue),window.removeEventListener("mouseup",X),g.removeEventListener("mouseleave",k),g.removeEventListener("wheel",q),g.removeEventListener("touchstart",Ee),g.removeEventListener("touchmove",Y),g.removeEventListener("touchend",ie)}},[s]),H.jsxs("div",{"data-lenis-prevent":l>1.02?"":void 0,style:{position:"relative",width:"100%",height:"100%"},children:[H.jsx("canvas",{ref:t,style:{width:"100%",height:"100%",display:"block",cursor:l>1.02?"grab":"pointer",touchAction:l>1.02?"none":"pan-y"}}),H.jsxs("div",{style:{position:"absolute",bottom:"0.35rem",left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:"0.45rem",width:"min(94vw, 520px)",pointerEvents:"none"},children:[H.jsx("div",{style:{padding:"0.4rem 1.05rem",borderRadius:"999px",background:r?"rgba(42, 8, 22, 0.88)":"rgba(20, 6, 12, 0.72)",border:r?"1px solid rgba(253, 230, 138, 0.55)":"1px solid rgba(255, 180, 200, 0.22)",backdropFilter:"blur(14px)",WebkitBackdropFilter:"blur(14px)",fontSize:"0.8rem",color:"#ffe4ef",whiteSpace:"nowrap",maxWidth:"92vw",overflow:"hidden",textOverflow:"ellipsis",transition:"border-color 0.25s ease, background-color 0.25s ease"},children:r?H.jsxs(H.Fragment,{children:[H.jsx("strong",{style:{color:"#fde68a",fontWeight:500},children:r.lang})," — « ",r.text," »"]}):H.jsx("span",{style:{color:"rgba(255, 228, 239, 0.78)"},children:"Zoome et touche un mot pour l’illuminer"})}),H.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:"0.42rem",pointerEvents:"auto"},children:[H.jsx("button",{type:"button",onClick:()=>m(-.7),className:"pill-control","aria-label":"Dézoomer le cœur",disabled:l<=1.01,style:{opacity:l<=1.01?.45:1},children:H.jsx(w1,{size:14,weight:"light"})}),H.jsxs("button",{type:"button",onClick:()=>l>1.05?v():m(1.2),className:"pill-control",children:[H.jsx(A1,{size:14,weight:"light"}),H.jsx("span",{children:l>1.05?`${l.toFixed(1)}× · Retour`:"Zoomer"})]}),H.jsx("button",{type:"button",onClick:()=>m(.75),className:"pill-control","aria-label":"Zoomer davantage",children:H.jsx("span",{children:"+"})}),H.jsxs("button",{type:"button",onClick:_,className:"pill-control","aria-label":"Revoir l'animation du cœur",children:[H.jsx(Qd,{size:14,weight:"light"}),H.jsx("span",{children:"Revoir"})]})]})]})]})}function r1({progressRef:s,chapter:e}){const t=S.useRef(null),r=S.useRef(null),a=e===4?"heart":"rose",[l,c]=S.useState(1),[h,d]=S.useState("rotate"),f=S.useRef(a),m=S.useRef(null),v=S.useRef(null);S.useEffect(()=>{x()},[e]);const _=S.useRef("rotate"),g=S.useRef({zoom:1,targetZoom:1,panX:0,panY:-.35,targetPanX:0,targetPanY:-.35}),E=(L,T)=>[Math.max(-2.1,Math.min(2.1,L)),Math.max(-2.85,Math.min(1.65,T))],w=L=>{const T=g.current,C=Math.max(1,Math.min(16,Number((T.targetZoom+L).toFixed(2))));T.targetZoom=C,C<=1.02?(T.targetPanX=0,T.targetPanY=-.35,_.current="rotate",d("rotate")):C>1.35&&T.zoom<=1.35&&(T.targetPanY=.46,_.current="pan",d("pan")),c(C)},x=()=>{const L=g.current;L.targetZoom=1,L.targetPanX=0,L.targetPanY=-.35,_.current="rotate",d("rotate"),c(1)},y=()=>{const L=_.current==="pan"?"rotate":"pan";_.current=L,d(L)};return S.useEffect(()=>{if(e===4)return;const L=r.current;if(!L)return;const T=L.clientWidth,C=L.clientHeight,G=new Da,I=new Jn(40,T/C,.06,100);let z=Math.max(10.2,6.6*C/T);I.position.set(0,-.15,z);const U=new df({antialias:!0,alpha:!0,powerPreference:"high-performance"});U.setPixelRatio(Math.min(window.devicePixelRatio||1,T<768?1.5:2)),U.setSize(T,C),U.setClearColor(0,0),U.toneMapping=kc,U.toneMappingExposure=1.06,L.appendChild(U.domElement);const b=U.capabilities.getMaxAnisotropy(),R=[0,1,2,3].map(ye=>n1(ye,!1,b)),F=n1(7,!0,b),O=rS(R,F);G.add(O.group);let V=!1,Z=0,te=0,Q=0,oe=.43,B=0,ue=1,X=0,k=0;const q=ye=>{if(ye.touches&&ye.touches.length===2){V=!1,B=Math.hypot(ye.touches[0].clientX-ye.touches[1].clientX,ye.touches[0].clientY-ye.touches[1].clientY),ue=g.current.targetZoom,X=(ye.touches[0].clientX+ye.touches[1].clientX)*.5,k=(ye.touches[0].clientY+ye.touches[1].clientY)*.5;return}V=!0;const De=ye.touches?ye.touches[0]:ye;Z=De.clientX,te=De.clientY},Ee=ye=>{const De=g.current;if(ye.touches&&ye.touches.length===2&&B>10){ye.preventDefault();const fe=Math.hypot(ye.touches[0].clientX-ye.touches[1].clientX,ye.touches[0].clientY-ye.touches[1].clientY),ce=(ye.touches[0].clientX+ye.touches[1].clientX)*.5,pe=(ye.touches[0].clientY+ye.touches[1].clientY)*.5,Ue=Math.max(1,Math.min(16,Number((ue*(fe/B)).toFixed(2))));w(Ue-De.targetZoom);const Te=.0065/Math.max(1,De.zoom*.65),[we,Ye]=E(De.targetPanX-(ce-X)*Te,De.targetPanY+(pe-k)*Te);De.targetPanX=we,De.targetPanY=Ye,X=ce,k=pe;return}if(!V)return;const Ce=ye.touches?ye.touches[0]:ye,N=Ce.clientX-Z,A=Ce.clientY-te;if(Z=Ce.clientX,te=Ce.clientY,_.current==="pan"||ye.shiftKey){ye.cancelable&&ye.preventDefault();const fe=.0085/Math.max(.85,De.zoom*.65),[ce,pe]=E(De.targetPanX-N*fe,De.targetPanY+A*fe);De.targetPanX=ce,De.targetPanY=pe}else Q+=N*.009,oe=Math.max(-.55,Math.min(1.15,oe+A*.007))},Y=()=>{V=!1,B=0},ie=ye=>{f.current==="rose"&&(ye.preventDefault(),w(-ye.deltaY*.0045))},ge=U.domElement;ge.addEventListener("mousedown",q),window.addEventListener("mousemove",Ee),window.addEventListener("mouseup",Y),ge.addEventListener("wheel",ie,{passive:!1}),ge.addEventListener("touchstart",q,{passive:!0}),ge.addEventListener("touchmove",Ee,{passive:!1}),window.addEventListener("touchend",Y);let re=null;const K=()=>{if(!L)return;const ye=L.clientWidth,De=L.clientHeight;ye<=0||De<=0||(z=Math.max(10.2,6.6*De/ye),I.aspect=ye/De,I.updateProjectionMatrix(),U.setPixelRatio(Math.min(window.devicePixelRatio||1,ye<768?1.5:2)),U.setSize(ye,De))},de=()=>{clearTimeout(re),re=setTimeout(K,140)};window.addEventListener("resize",de);const he=v.current,Le=he.getContext("2d"),Pe=new j,Oe=is.map(({text:ye},De)=>({text:ye,phase:De*2.39996,speed:1.55+De%9*.13,green:De%5===0,seed:De*71%117/117}));function $(ye){if(ye>=6.8||ye<0){he.hidden||(he.hidden=!0);return}he.hidden=!1;const De=L.clientWidth,Ce=L.clientHeight,N=Math.min(1.6,devicePixelRatio);(he.width!==Math.floor(De*N)||he.height!==Math.floor(Ce*N))&&(he.width=De*N,he.height=Ce*N),Le.setTransform(N,0,0,N,0,0),Le.clearRect(0,0,De,Ce),Le.textAlign="center",Le.textBaseline="middle",Le.font="italic "+Math.max(10,Math.min(De*.033,17))+"px Georgia,serif";for(const A of Oe){const ne=A.green?2.45:6.48,fe=(ye-A.seed*(ne-A.speed))/A.speed;if(fe<=0||fe>=1)continue;const pe=1-$e(0,1,fe),Ue=A.phase+pe*1.85;if(A.green)Pe.set(.1*Math.sin(A.phase),-3.1+A.seed*2.85,0);else{const Ye=O.petals[Math.min(53,Math.floor(A.seed*54))],be=Ye.mesh.geometry.attributes.position;Pe.fromBufferAttribute(be,Math.floor(be.count*(.48+.38*Math.abs(Math.sin(A.phase))))),Pe.applyMatrix4(Ye.mesh.matrixWorld).project(I)}A.green&&Pe.applyMatrix4(O.group.matrixWorld).project(I);const Te=(Pe.x+1)*De/2+Math.cos(Ue)*De*.73*pe,we=(1-Pe.y)*Ce/2+Math.sin(Ue)*Ce*.41*pe;Le.globalAlpha=$e(0,.24,fe)*(1-$e(.72,1,fe))*.97*$e(Ce*.14,Ce*.23,we)*(1-$e(Ce*.68,Ce*.8,we)),Le.fillStyle=A.green?"#7decb4":A.phase%3>1?"#ff8bcb":"#ffd9ea",Le.fillText(A.text,Te,we)}}let it,Ze=0;const Ie=()=>{it=requestAnimationFrame(Ie);const ye=s.current,De=Sr(ye,.654,.672,.79,.808);if(t.current&&(t.current.style.opacity=De.toFixed(3),t.current.style.visibility=De>.004?"visible":"hidden",t.current.style.pointerEvents=De>.45?"auto":"none"),De<=.004)return;Ze+=.016;const Ce=s.birth===0?-1:s.birth>0?(performance.now()-s.birth)/1e3:10,A=.54*Math.min(1,Math.max(0,Ce/7.6));if(m.current&&(Ce<7||m.current.textContent!=="117")){const Te=Oe.filter(we=>Ce>=we.seed*((we.green?2.45:6.48)-we.speed)+.75*we.speed).length;m.current.textContent!==String(Te)&&(m.current.textContent=String(Te))}const ne=$e(.04,.505,A),fe=$e(.005,.162,A);O.stemGeom.setDrawRange(0,Math.floor(O.stemTotalIndices*fe)),O.leaves.forEach(Te=>{const we=Math.max(0,Math.min(1,(A-Te.startAt)/.1)),Ye=1-Math.pow(1-we,3);Te.mesh.scale.setScalar(Math.max(.001,Ye)),Te.mat.uniforms.uWrite.value=Ye}),O.sepals.forEach((Te,we)=>{const Ye=Math.max(0,Math.min(1,(A-.1-we*.012)/.1)),be=1-Math.pow(1-Ye,3);Te.mesh.scale.setScalar(Math.max(.001,be)),Te.mat.uniforms.uWrite.value=be}),O.heartCore.scale.setScalar(Math.max(.01,$e(.04,.18,ne)));for(let Te=0;Te<O.petals.length;Te++){const we=O.petals[Te],Ye=we.q*.56,be=Math.max(0,Math.min(1,(ne-Ye)/.44)),je=1-Math.pow(1-be,3);we.mesh.scale.setScalar(Math.max(.001,.25+je*.75));const tt=$e(.02+.28*(1-we.q),.84,s.flightOut||0);we.mesh.rotation.x=we.closedTilt+(we.openTilt-we.closedTilt)*$e(.18,1,be)+tt*.43,we.mesh.position.y=.16-Math.pow(we.q,1.32)*.36+tt*(.3+we.q*1.1),we.mesh.position.z=we.baseZ*(.45+.55*je)+tt*(.15+we.q*.87),we.mat.uniforms.uWrite.value=je*(1-tt),we.mat.uniforms.uOpacity.value=$e(0,.14,be)}O.swarmMat.uniforms.uBuild.value=ne,O.swarmMat.uniforms.uTime.value=Ze;const ce=g.current;ce.zoom+=(ce.targetZoom-ce.zoom)*.14,ce.panX+=(ce.targetPanX-ce.panX)*.14,ce.panY+=(ce.targetPanY-ce.panY)*.14;const pe=z;s.flightOut&&(ce.targetZoom=1,ce.targetPanX=0,ce.targetPanY=-.35),Math.abs(I.zoom-ce.zoom)>5e-4&&(I.zoom=ce.zoom,I.updateProjectionMatrix()),I.position.set(ce.panX,ce.panY+.22/ce.zoom,pe),I.lookAt(ce.panX,ce.panY,0),!V&&ce.zoom<1.25&&(Q+=.0028);const Ue=A*Math.PI*1.85;O.group.rotation.y+=(Ue+Q-O.group.rotation.y)*.08,O.group.rotation.x+=(oe-O.group.rotation.x)*.08,O.group.position.y=.28+Math.sin(Ze*1.1)*.035,U.render(G,I),$(Ce),s.capture&&!s.points&&(s.points=s.capture(U.domElement))};return Ie(),()=>{cancelAnimationFrame(it),clearTimeout(re),window.removeEventListener("resize",de),ge.removeEventListener("mousedown",q),window.removeEventListener("mousemove",Ee),window.removeEventListener("mouseup",Y),ge.removeEventListener("wheel",ie),ge.removeEventListener("touchstart",q),ge.removeEventListener("touchmove",Ee),window.removeEventListener("touchend",Y),O.dispose(),R.forEach(ye=>ye.dispose()),F.dispose(),U.dispose(),ge.parentNode===L&&L.removeChild(ge)}},[s]),H.jsxs("div",{ref:t,className:"stage-layer love "+a+(l>1.3?" macro":""),style:{zIndex:32,opacity:e===4?1:0,visibility:e===4?"visible":"hidden",pointerEvents:e===4?"auto":"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[H.jsx("div",{ref:r,"data-lenis-prevent":a==="rose"&&(l>1.02||h==="pan")?"":void 0,style:{position:"absolute",inset:0,width:"100%",height:"100%",cursor:h==="pan"?"move":"grab",touchAction:a==="rose"&&(l>1.02||h==="pan")?"none":"pan-y",zIndex:1,opacity:a==="rose"?1:0,pointerEvents:a==="rose"?"auto":"none",transition:"opacity 0.75s cubic-bezier(0.32, 0.72, 0, 1)"}}),H.jsx("canvas",{className:"swarm",ref:v,"aria-hidden":"true"}),H.jsxs("div",{className:"scene-top-header",children:[H.jsx("div",{style:{fontSize:"0.76rem",letterSpacing:"0.14em",color:"rgba(255, 204, 224, 0.8)",marginBottom:"0.4rem",fontVariantNumeric:"tabular-nums"},children:e===3?H.jsxs(H.Fragment,{children:[H.jsx("span",{ref:m,children:"117"})," langues"]}):"117 langues"}),H.jsx("h2",{className:"story-display",style:{fontSize:"clamp(1.75rem, 4.3vw, 3.15rem)",color:"#fff6f9",maxWidth:"680px",margin:"0 auto"},children:a==="rose"?H.jsxs(H.Fragment,{children:["Une rose tissée de"," ",H.jsx("span",{style:{fontStyle:"italic",color:"#fda4af",whiteSpace:"nowrap"},children:"« Je t’aime »"})]}):H.jsxs(H.Fragment,{children:["Et mon cœur ",H.jsx("span",{style:{fontStyle:"italic",color:"#fde68a"},children:"qui bat pour toi."})]})})]}),H.jsx("div",{style:{position:"relative",width:"100%",height:"100%",minHeight:0,flex:1,zIndex:5,display:a==="heart"?"block":"none",pointerEvents:a==="heart"?"auto":"none",transition:"opacity 0.75s cubic-bezier(0.32, 0.72, 0, 1)"},children:a==="heart"&&H.jsx(sS,{active:!0,progressRef:s})}),H.jsx("div",{className:"scene-bottom-dock",children:a==="rose"&&H.jsxs("div",{style:{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"0.42rem"},children:[H.jsx("button",{type:"button",onClick:()=>w(-.75),className:"pill-control","aria-label":"Dézoomer la rose",disabled:l<=1.01,style:{opacity:l<=1.01?.45:1},children:H.jsx(w1,{size:14,weight:"light"})}),H.jsxs("button",{type:"button",onClick:()=>l>1.05?x():w(7.5),className:"pill-control",children:[H.jsx(A1,{size:14,weight:"light"}),H.jsx("span",{children:l>1.05?`${l.toFixed(1)}× · Retour`:"Zoomer"})]}),H.jsx("button",{type:"button",onClick:()=>w(1.75),className:"pill-control","aria-label":"Zoomer davantage",children:H.jsx("span",{children:"+"})}),H.jsx("button",{className:"pill-control replay-rose","aria-label":"Revoir l’éclosion",onClick:()=>{x(),s.birth=performance.now()},children:H.jsx(Qd,{size:16})}),H.jsx("button",{type:"button",onClick:y,className:`pill-control ${h==="pan"?"active":""}`,"aria-label":"Basculer entre déplacer et tourner",children:h==="pan"?H.jsxs(H.Fragment,{children:[H.jsx(zv,{size:14,weight:"light"}),H.jsx("span",{children:"Déplacer"})]}):H.jsxs(H.Fragment,{children:[H.jsx(M1,{size:14,weight:"light"}),H.jsx("span",{children:"Tourner"})]})})]})})]})}const aS=["rose_red","orchid_pearl","rose_peach","rose_pink","orchid_purple"];function Tc(s,e,t,r){const a=document.createElement("canvas");a.width=a.height=216;const l=a.getContext("2d");l.translate(108,108);for(let c=0;c<3;c++){const h=l.createRadialGradient(0,0,9,0,0,103);h.addColorStop(0,t),h.addColorStop(.48,s),h.addColorStop(.9,e),h.addColorStop(1,"#fff6de");for(let d=0;d<r;d++){l.rotate(Math.PI*2/r),l.beginPath(),l.moveTo(0,0);const f=168/r+5,m=89+11*Math.sin(d*7.9+c);l.bezierCurveTo(-f,-25,-f*1.6,-m-9,0,-m),l.bezierCurveTo(f,-m-12,f*1.7,-m*.63,0,0),l.shadowColor="#56123170",l.shadowBlur=2,l.fillStyle=h,l.fill(),l.shadowBlur=0,l.strokeStyle="#fff9eb47",l.lineWidth=.85,l.stroke();for(let v=-2;v<=2;v++)l.beginPath(),l.moveTo(0,-12),l.quadraticCurveTo(v*5,-52,v*4,-m+6),l.stroke()}l.scale(.83,.83),l.rotate(.26)}for(let c=0;c<320;c++){const h=2.4*c,d=Math.sqrt(c)*2.1;l.fillStyle=["#984025","#ed832d","#ffd44d","#fff3bd"][c%4],l.beginPath(),l.arc(Math.cos(h)*d,Math.sin(h)*d,2.7,0,7),l.fill()}return a}function oS({open:s,enter:e}){const t=S.useRef(),r=S.useRef(null);return S.useEffect(()=>{r.current=s?performance.now():null},[s]),S.useEffect(()=>{const a=t.current,l=a.getContext("2d"),c=aS.map(I=>{const z=new Image;return z.src="./assets/"+I+".png",z});c.push(Tc("#e35855","#ffbbb5","#a80f4f",13),Tc("#f79b45","#ffe4a8","#ac383a",16),Tc("#ae719d","#ffe7f9","#881e58",11),Tc("#fff2d6","#fff","#f8975d",15));let h,d,f,m,v,_,g=0;const E={x:-1e3,y:-1e3},w=performance.now(),x=I=>(Math.sin(I*15.422+7.13)*48372.07%1+1)%1;function y(){h=a.clientWidth,d=a.clientHeight,f=Math.min(h,d),m=Math.min(devicePixelRatio,1.8,Math.sqrt(19e5/(h*d))),a.width=h*m,a.height=d*m,v=[];const I=f*.124;for(let z=-1;z<=d/I+1;z++)for(let U=-1;U<=h/I+1;U++){const b=(z+3)*199+U+77,R=(U+x(b)*.78)*I-h/2,F=(z+x(b+11)*.75)*I-d/2,O=Math.hypot(R,F),V=Math.hypot(R/Math.min(h*.49,410),F/Math.min(d*.28,245));v.push({x:R,y:F,d:O,hole:V,k:x(b+7),seed:x(b+9),img:Math.floor(x(b+21)*c.length)})}v.sort((z,U)=>z.k-U.k)}const L=I=>{E.x=I.clientX-h/2,E.y=I.clientY-d/2},T=()=>{E.x=E.y=-1e3};window.addEventListener("pointermove",L),window.addEventListener("pointerdown",L),window.addEventListener("pointerup",T),window.addEventListener("resize",y),y();const C=matchMedia("(prefers-reduced-motion: reduce)").matches;function G(I){_=requestAnimationFrame(G);const z=r.current===null?0:(I-r.current)/1e3;if(g&&I-g<30&&!z)return;g=I;const U=C?4:.29+(I-w)/1e3;l.setTransform(m,0,0,m,h*m/2,d*m/2),l.clearRect(-h/2,-d/2,h,d);for(const b of v){const{x:R,y:F,k:O,d:V,seed:Z,hole:te}=b,Q=$e(0,.61,U-V/Math.hypot(h,d)*1.75-Z*.24),B=1-$e(1.02,1.9,U-.15*Z)*(1-$e(.86,1.27,te)),ue=C?0:$e(0,.44,z-.12*O),X=C?0:$e(.42,1.46,z-.18*Z),k=(B+(1-B)*ue)*Q;if(k<.16)continue;const q=b.img,Ee=c[q].width?c[q]:c[6],Y=Math.hypot(h,d)*X*(.7+O*.39),ie=Math.atan2(F,R)+.36*X+.19*(1-Q),ge=R-E.x,re=F-E.y,K=Math.hypot(ge,re),de=C||z?0:Math.max(0,1-K/(f*.29))**2*f*.115,he=C?0:Math.sin(U*1.08+Z*9),Le=f*(.178+O*.115)*k*(1+.04*he+ue*.3);l.save(),l.translate(Math.cos(ie)*(V*(.66+.34*Q)+Y)+ge*de/(K+1),Math.sin(ie)*(V*(.66+.34*Q)+Y)+re*de/(K+1)+he*3),l.rotate(Z*6+.14*he-.91*(1-Q)+X*(O-.5)*5),l.drawImage(Ee,-Le*.5,-Le*.5,Le,Le),l.restore()}}return G(w),()=>{cancelAnimationFrame(_),window.removeEventListener("resize",y),window.removeEventListener("pointermove",L),window.removeEventListener("pointerdown",L),window.removeEventListener("pointerup",T)}},[]),H.jsxs("div",{className:"blooms"+(s?" part":""),onClick:s?void 0:e,children:[H.jsx("canvas",{"aria-hidden":"true",ref:t}),H.jsxs("div",{className:"dedication",children:[H.jsx("small",{children:"Joyeux anniversaire"}),H.jsxs("h1",{children:["Pour ",H.jsx("i",{children:"Jade"})]}),H.jsx("p",{children:"Un jardin qui ne fane jamais."}),H.jsxs("button",{className:"start",disabled:s,children:["Viens, je t’emmène ",H.jsx(f1,{})]}),H.jsx("span",{children:"De Babere, avec amour"})]})]})}const s1=(s,e,t)=>s+(e-s)*t,Cg=s=>Math.max(0,Math.min(1,s)),Dc=s=>(Math.sin(s*17.217)*4397.43%1+1)%1;function lS(s){const e=document.createElement("canvas"),t=100/Math.min(s.width,s.height);e.width=Math.floor(s.width*t),e.height=Math.floor(s.height*t);const r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(s,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height).data,l=[];for(let c=0;c<a.length;c+=4){const h=a[c],d=a[c+2],f=a[c+1];if(a[c+3]<38||Math.max(h,f,d)<31)continue;const m=(c/4%e.width+.5)/e.width-.5,v=(Math.floor(c/4/e.width)+.5)/e.height-.5;l.push({x:m,y:v,hue:"rgb("+Math.min(255,h*1.4+30)+","+Math.min(255,f*1.25+15)+","+Math.min(255,d*1.3+18)+")",angle:Math.atan2(v,m)})}return l.sort((c,h)=>c.angle-h.angle)}function cS(s,e,t,r){const a=s.getContext("2d"),l=1550;let c,h,d;const f=Array.from({length:l},(v,_)=>({k:Dc(_+51),j:Dc(_+291),a:Dc(_+46)*6.283}));function m(v,_,g){return v!=null&&v.length?v[Math.floor(Cg(_)*.999*v.length)]:{x:.26*Math.cos(g.a)*g.k,y:.21*Math.sin(g.a)*g.k,hue:"#ffbd93"}}return v=>{if(c!==s.clientWidth||h!==s.clientHeight){c=s.clientWidth,h=s.clientHeight,d=Math.min(c,h);const g=Math.min(devicePixelRatio,1.5);s.width=c*g,s.height=h*g,a.setTransform(g,0,0,g,c*g/2,h*g/2)}a.clearRect(-c/2,-h/2,c,h);const _=$e(.03,.31,v)*(1-$e(.68,.98,v));if(_)for(let g=0;g<l;g++){const E=f[g],w=E.k,x=$e(.08+.17*w,.82+w*.14,v),y=Math.sin(Math.PI*x),L=m(e.points,g/l,E),T=m(t.points,(g/l+.08*E.j)%1,E);let C=s1(L.x,T.x,x)*c,G=s1(L.y,T.y,x)*h;const I=y*(.6+w*2.7)*(r===1?1:-1),z=y*d*(r===1?.06+.32*E.j:.05+.16*E.j),U=C*Math.cos(I)-G*Math.sin(I)+z*Math.cos(E.a+I),b=G*Math.cos(I)+C*Math.sin(I)+z*Math.sin(E.a+I)-y*d*(r===2?.18:.04),R=d*.006*(1+1.6*y*w);a.globalAlpha=_*(.5+.5*w),a.fillStyle=x>E.j?T.hue:L.hue,r===1&&x<.36?a.fillRect(U,b,R*1.9,R*1.9):(a.beginPath(),a.ellipse(U,b,R*1.35,R*.55,E.a+I,0,6.284),a.fill())}}}function uS(s,e){const t=[...s.querySelectorAll(".cascade-polaroid")],r=s.querySelector(".envelope-shell"),a=r==null?void 0:r.getBoundingClientRect(),l=a?a.left+a.width/2:innerWidth/2,c=a?a.top+a.height/2:innerHeight*.45,h=t.map((f,m)=>{const v=f.getBoundingClientRect();return v.right<-50||v.left>innerWidth+50||!v.width?null:{card:f,x:l-v.left-v.width/2,y:c-v.top-v.height/2,k:Dc(m+5),a:f.style.transform}}).filter(Boolean);return{reset:()=>h.forEach(({card:f,a:m})=>{f.style.transform=m,f.style.opacity=""}),draw(f){if(h.forEach(({card:m,x:v,y:_,k:g,a:E})=>{const w=e===4?1-$e(.24+g*.22,.83+.17*g,f):$e(g*.19,.68+g*.16,f),x=Math.sin(w*Math.PI);m.style.transform="translate3d("+(v*w+(g-.5)*x*112)+"px,"+(_*w-x*innerHeight*(e===4?.14:.05))+"px,0) rotate("+(g-.5)*x*90+"deg) scale("+(1-w*(e===4?.98:.32))+") "+E,m.style.opacity=1-$e(.79,1,w)}),r){const m=$e(.44,.9,f);r.style.transform="perspective(800px) rotateX("+-69*(1-m)+"deg) rotate("+-5*m+"deg) scale("+(.52+m*.48)+")",r.style.opacity=m}}}}function hS(s,e,t,r,a,l){const c=Math.min(r,a),h=a<r,d=s.querySelector(".chapter"+c),f=s.querySelector(".chapter"+(c+1)),m=t[c],v=t[c+1],_=matchMedia("(prefers-reduced-motion: reduce)").matches,g=_?340:[2700,2140,2360,2110,2090,2020][c],E=m.current,w=c===1||c===2?cS(e,m,v,c):null,x=c>=4?uS(s,c):null;w&&c===1&&(m.capture=v.capture=lS,m.points=v.points=null);const y=s.querySelector(".whisper");function L(U){!h&&v.birth===0&&U>=(c===2?.37:.25)&&(v.birth=performance.now());let b=1-$e(.28,.65,U),R=$e(.35,.76,U);if(!_)switch(c){case 0:{m.dive=$e(0,.61,U),m.sleep=U>.57,v.sleep=U<.31;const F=$e(.3,1,U);v.current=.287+.098*F,b=1-$e(.4,.6,U),R=$e(.34,.56,U);const O=1-$e(.33,.86,U);f.style.transform="scale("+(1+1.12*O)+") rotate("+-8*O+"deg)";break}case 1:case 2:{w(U),b=1-$e(.11,.44,U),R=$e(.57,.91,U),c===2&&(R=$e(.33,.69,U),b=1-$e(.09,.47,U));break}case 3:{b=1-$e(.12,.77,U),R=$e(.22,.51,U),m.flightOut=U,d.style.transform="scale("+(1-.53*$e(0,.8,U))+") rotate("+-28*$e(0,.8,U)+"deg)";break}case 4:{m.spread=$e(.03,.67,U),b=1-$e(.25,.68,U),R=$e(.2,.48,U),x.draw(U);break}case 5:{b=1-$e(.64,.86,U),R=$e(.32,.54,U),x.draw(U);break}}if(d.style.opacity=b,f.style.opacity=R,d.style.setProperty("--ui",1-$e(0,.19,U)),f.style.setProperty("--ui",$e(.78,1,U)),y){const F=$e(.14,.37,U)*(1-$e(.61,.85,U));y.style.opacity=_?0:F,y.style.transform="translateY("+(.5-U)*34+"px) scale("+(.92+.08*F)+")"}}let T,C=0,G=0;function I(){cancelAnimationFrame(T);for(const b of[m,v])b.capture=null,b.points=null,b.flightOut=0,b.dive=0,b.sleep=!1,b.flight=1,b.spread=0;m.current=E,v.current=v.rest,x==null||x.reset();for(const b of[d,f])b.style.opacity="",b.style.transform="",b.style.filter="",b.style.removeProperty("--ui");const U=s.querySelector(".envelope-shell");U&&(U.style.opacity="",U.style.transform=""),e.width=1}function z(U){G&&!document.hidden&&(C+=Math.min(U-G,400)),G=U;const b=Cg(C/g);L(h?1-b:b),b<1?T=requestAnimationFrame(z):l()}return L(h?1:0),T=requestAnimationFrame(z),I}const a1=hi.slice(0,15),o1=hi.slice(15);function dS({progressRef:s,onZoom:e}){const t=S.useRef(null),r=S.useRef(null),a=S.useRef(null),[l,c]=S.useState(!1),[h,d]=S.useState(null),[f,m]=S.useState(!1);S.useEffect(()=>{let g;const E=()=>{g=requestAnimationFrame(E);const w=s.current,x=Sr(w,.866,.884,.924,.942);if(r.current&&(r.current.style.opacity=x.toFixed(3),r.current.style.visibility=x>.004?"visible":"hidden",r.current.style.pointerEvents=x>.45?"auto":"none"),!(x<=.004)&&a.current){const y=Oc(w,.866,.942),L=.94+Math.min(1,y/.25)*.06+Math.max(0,(y-.78)/.22)*.08;a.current.style.transform=`scale(${L.toFixed(3)})`}};return E(),()=>cancelAnimationFrame(g)},[s]),S.useEffect(()=>{if(h===null||!f)return;const g=setInterval(()=>{d(E=>E===null?null:(E+1)%hi.length)},2800);return()=>clearInterval(g)},[h,f]),S.useEffect(()=>{if(h===null)return;const g=E=>{E.key==="Escape"&&(d(null),m(!1)),E.key==="ArrowRight"&&d(w=>(w+1)%hi.length),E.key==="ArrowLeft"&&d(w=>(w-1+hi.length)%hi.length)};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[h]),S.useEffect(()=>(e(h!==null),()=>e(!1)),[h,e]);const v=h!==null?hi[h]:null,_=g=>{const E=hi.findIndex(w=>w.src===g);d(E>=0?E:0),m(!1)};return H.jsxs("div",{ref:r,className:"stage-layer",style:{zIndex:35,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[H.jsx("div",{className:"scene-top-header",style:{zIndex:12,paddingBottom:"0.5rem"},children:H.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.85rem, 4.1vw, 3rem)",color:"#f8fafc"},children:["Toi, moi ",H.jsx("span",{style:{fontStyle:"italic",color:"#bae6fd"},children:"et nos bêtises."})]})}),H.jsxs("div",{ref:a,className:l?"lane-paused":"",style:{position:"relative",flex:1,display:"flex",flexDirection:"column",justifyContent:"center",gap:"clamp(1rem, 2.4vh, 1.8rem)",overflow:"hidden",padding:"0.5rem 0",maskImage:"linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",WebkitMaskImage:"linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",willChange:"transform"},children:[H.jsx("div",{className:"lane-track-left",children:[...a1,...a1].map((g,E)=>H.jsxs("div",{className:"cascade-polaroid",onClick:()=>_(g.src),style:{width:"clamp(146px, 15.5vw, 196px)",transform:`rotate(${g.rotate}deg)`},children:[H.jsx("div",{className:"cascade-photo",children:H.jsx("img",{src:g.src,alt:g.caption,loading:"lazy"})}),H.jsx("div",{className:"cascade-note",children:g.caption})]},`top-${E}`))}),H.jsx("div",{className:"lane-track-right",children:[...o1,...o1].map((g,E)=>H.jsxs("div",{className:"cascade-polaroid",onClick:()=>_(g.src),style:{width:"clamp(146px, 15.5vw, 196px)",transform:`rotate(${-g.rotate}deg)`},children:[H.jsx("div",{className:"cascade-photo",children:H.jsx("img",{src:g.src,alt:g.caption,loading:"lazy"})}),H.jsx("div",{className:"cascade-note",children:g.caption})]},`bot-${E}`))})]}),H.jsxs("div",{className:"scene-bottom-dock row",style:{zIndex:12,paddingTop:"0.4rem"},children:[H.jsxs("button",{type:"button",onClick:()=>c(g=>!g),className:"pill-control",children:[l?H.jsx(cd,{size:14,weight:"light"}):H.jsx(R1,{size:14,weight:"light"}),H.jsx("span",{children:l?"Reprendre le défilé":"Pause"})]}),H.jsxs("button",{type:"button",onClick:()=>{d(0),m(!0)},className:"pill-control",children:[H.jsx(cd,{size:14,weight:"light"}),H.jsx("span",{children:"Diaporama"})]})]}),v&&H.jsxs("div",{onClick:()=>{d(null),m(!1)},style:{position:"fixed",inset:0,zIndex:130,background:"rgba(5, 6, 14, 0.94)",backdropFilter:"blur(18px)",WebkitBackdropFilter:"blur(18px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.5rem"},children:[H.jsx("button",{type:"button",onClick:()=>{d(null),m(!1)},"aria-label":"Fermer",style:{position:"fixed",top:"1.25rem",right:"1.25rem",width:44,height:44,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.08)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:H.jsx(qv,{size:20,weight:"light"})}),H.jsx("button",{type:"button","aria-label":"Photo précédente",onClick:g=>{g.stopPropagation(),m(!1),d(E=>(E-1+hi.length)%hi.length)},style:{position:"fixed",left:"1rem",top:"50%",transform:"translateY(-50%)",width:46,height:46,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.2)",background:"rgba(15, 20, 38, 0.72)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:H.jsx(x1,{size:22,weight:"light"})}),H.jsxs("div",{onClick:g=>g.stopPropagation(),style:{background:"linear-gradient(180deg, #fcf9f4, #f4ede3)",padding:"10px 10px 16px",borderRadius:"4px",maxWidth:"min(90vw, 450px)",maxHeight:"86vh",boxShadow:"0 34px 80px rgba(0,0,0,0.7)",display:"flex",flexDirection:"column",alignItems:"center"},children:[H.jsx("img",{src:v.src,onTouchStart:g=>{t.current=g.touches.length===1?g.touches[0].clientX:null},onTouchEnd:g=>{if(t.current===null)return;const E=t.current-g.changedTouches[0].clientX;Math.abs(E)>45&&(m(!1),d(w=>(w+Math.sign(E)+hi.length)%hi.length))},alt:v.caption,style:{maxWidth:"100%",maxHeight:"min(66dvh,calc(85dvh - 100px))",objectFit:"contain",borderRadius:"2px",display:"block"}}),H.jsx("div",{style:{fontFamily:"var(--font-hand)",fontSize:"clamp(16px,3dvh,24px)",fontWeight:600,color:"#26171d",marginTop:"12px",textAlign:"center"},children:v.caption}),H.jsxs("div",{style:{fontSize:"0.72rem",color:"#7c6570",marginTop:"4px"},children:[h+1," / ",hi.length]})]}),H.jsx("button",{type:"button","aria-label":"Photo suivante",onClick:g=>{g.stopPropagation(),m(!1),d(E=>(E+1)%hi.length)},style:{position:"fixed",right:"1rem",top:"50%",transform:"translateY(-50%)",width:46,height:46,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.2)",background:"rgba(15, 20, 38, 0.72)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:H.jsx(kv,{size:22,weight:"light"})})]})]})}function l1(s){const e=Math.max(0,Math.floor(s||0)),t=Math.floor(e/60),r=e%60;return`${t}:${String(r).padStart(2,"0")}`}function fS(s){let e=0;return s.map(t=>{const r=[];return t.forEach(a=>{const l=a.text.split(/\s+/).filter(Boolean),c=l.map(m=>Math.max(2,m.replace(/[.,…:;!?’'«»-]/g,"").length)),h=c.reduce((m,v)=>m+v,0),d=Math.max(.15,a.end-a.start);let f=a.start;l.forEach((m,v)=>{const _=c[v]/h*d;r.push({idx:e++,text:m,start:f,end:f+_,segStart:a.start}),f+=_})}),r})}function pS({activeRef:s}){const e=S.useRef(null);return S.useEffect(()=>{const t=e.current;if(!t)return;const r=t.getContext("2d");let a,l=t.clientWidth,c=t.clientHeight;const h=Array.from({length:58},(_,g)=>({x:Math.random(),y:Math.random(),size:7+Math.random()*16,vy:24e-5+Math.random()*45e-5,sway:Math.random()*Math.PI*2,swaySpeed:.55+Math.random()*.85,alpha:.14+Math.random()*.3,color:["#fb7185","#f43f5e","#fda4af","#ffe4e6","#e11d48"][g%5]})),d=(_,g,E,w,x)=>{r.save(),r.translate(_,g),r.globalAlpha=x,r.fillStyle=w,r.shadowColor=w,r.shadowBlur=12,r.beginPath(),r.moveTo(0,E*.3),r.bezierCurveTo(-E,-E*.35,-E*.55,-E*1.1,0,-E*.45),r.bezierCurveTo(E*.55,-E*1.1,E,-E*.35,0,E*.3),r.fill(),r.restore()},f=()=>{const _=Math.min(window.devicePixelRatio||1,2);l=t.clientWidth,c=t.clientHeight,t.width=l*_,t.height=c*_,r.setTransform(_,0,0,_,0,0)};f(),window.addEventListener("resize",f);let m=0;const v=()=>{if(a=requestAnimationFrame(v),!!s.current){m+=.016,r.clearRect(0,0,l,c);for(let _=0;_<h.length;_++){const g=h[_];g.y-=g.vy,g.y<-.05&&(g.y=1.05,g.x=Math.random());const E=Math.min(1,Math.max(0,g.y/.14)),w=g.x*l+Math.sin(m*g.swaySpeed+g.sway)*18,x=g.y*c,y=.88+.16*Math.sin(m*2.1+g.sway);d(w,x,g.size*y,g.color,g.alpha*E)}}};return v(),()=>{cancelAnimationFrame(a),window.removeEventListener("resize",f)}},[s]),H.jsx("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:2}})}function mS({progressRef:s,onReplay:e,onLetterOpenChange:t,onSoundStateChange:r}){const a=S.useRef(null),l=S.useRef(null),c=S.useRef(!1),h=S.useRef(null),d=S.useRef([]),f=S.useRef(-1),m=S.useRef(0),[v,_]=S.useState("sealed"),[g,E]=S.useState(!1),[w,x]=S.useState(!1),[y,L]=S.useState(0),[T,C]=S.useState(Qr.audioDuration),G=S.useMemo(()=>fS(Qr.syncedParagraphs),[]),I=S.useMemo(()=>G.flat(),[G]);S.useEffect(()=>{t==null||t(v==="open"),v!=="open"&&h.current&&!h.current.paused&&(h.current.pause(),nn.setVoiceDuck(!1),E(!1))},[v,t]),S.useEffect(()=>{let O;const V=()=>{O=requestAnimationFrame(V);const Z=s.current,te=$e(.958,.978,Z);c.current=te>.004,a.current&&(a.current.style.opacity=te.toFixed(3),a.current.style.visibility=te>.004?"visible":"hidden",a.current.style.pointerEvents=te>.45?"auto":"none"),l.current&&te>.004&&(l.current.style.transform=`translate3d(0, ${((1-te)*28).toFixed(1)}px, 0)`)};return V(),()=>cancelAnimationFrame(O)},[s]),S.useEffect(()=>{if(!w)return;let O,V=0;const Z=te=>{O=requestAnimationFrame(Z);const Q=h.current;if(!Q)return;const oe=Q.currentTime;te-V>90&&(V=te,L(oe));let B=-1;for(let ue=0;ue<I.length;ue++){const X=I[ue],k=d.current[X.idx];k&&(oe>=X.start&&oe<=X.end+.14?(B=X.idx,k.style.color="#be123c",k.style.textShadow="0 0 18px rgba(225, 29, 72, 0.28)",k.style.backgroundColor="rgba(225, 29, 72, 0.10)"):oe>X.end+.14?(k.style.color="#320b18",k.style.textShadow="none",k.style.backgroundColor="transparent"):(k.style.color="rgba(72, 34, 48, 0.36)",k.style.textShadow="none",k.style.backgroundColor="transparent"))}if(g&&B>=0&&B!==f.current&&performance.now()>m.current){f.current=B;const ue=d.current[B],X=l.current;if(ue&&X){const k=ue.getBoundingClientRect(),q=X.getBoundingClientRect(),Ee=k.top-q.top;if(Ee>q.height*.62||Ee<q.height*.22){const Y=X.scrollTop+Ee-q.height*.42;X.scrollTo({top:Math.max(0,Y),behavior:"smooth"})}}}};return O=requestAnimationFrame(Z),()=>cancelAnimationFrame(O)},[w,g,I]),S.useEffect(()=>()=>{nn.setVoiceDuck(!1)},[]);const z=()=>{v==="sealed"&&(nn.playChime([392,493.88,587.33,783.99,987.77]),_("opening"),setTimeout(()=>_("open"),780))},U=async()=>{const O=h.current;if(O)if(O.paused){nn.muted&&(nn.start(),r==null||r(!0)),nn.setVoiceDuck(!0),O.volume=.84;try{await O.play(),x(!0),E(!0)}catch{nn.setVoiceDuck(!1)}}else O.pause(),nn.setVoiceDuck(!1),E(!1)},b=async O=>{const V=h.current;if(!V)return;const Z=Math.max(0,Math.min(T,O));if(V.currentTime=Z,L(Z),x(!0),V.paused){nn.muted&&(nn.start(),r==null||r(!0)),nn.setVoiceDuck(!0),V.volume=.84;try{await V.play(),E(!0)}catch{}}},R=O=>{const V=O.currentTarget.getBoundingClientRect(),Z=Math.max(0,Math.min(1,(O.clientX-V.left)/V.width));b(Z*T)},F=T>0?Math.min(100,y/T*100):0;return H.jsxs("div",{ref:a,className:"stage-layer",style:{zIndex:40,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",alignItems:"center",justifyContent:"center"},children:[H.jsx(pS,{activeRef:c}),H.jsx("audio",{ref:h,src:Qr.audioSrc,preload:"metadata",playsInline:!0,onLoadedMetadata:O=>{O.currentTarget.duration&&Number.isFinite(O.currentTarget.duration)&&C(O.currentTarget.duration)},onEnded:()=>{var O;E(!1),nn.setVoiceDuck(!1),(O=l.current)==null||O.scrollTo({top:l.current.scrollHeight,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"}),I.forEach(V=>{const Z=d.current[V.idx];Z&&(Z.style.color="#2d141d",Z.style.backgroundColor="transparent",Z.style.textShadow="none")})},onPause:()=>{E(!1),nn.setVoiceDuck(!1)}}),H.jsx("div",{ref:l,"data-lenis-prevent":v==="open"?"":void 0,onTouchStart:()=>{m.current=performance.now()+3600},onWheel:()=>{m.current=performance.now()+3600},style:{position:"relative",zIndex:10,width:"100%",height:v==="open"?"100dvh":"auto",maxHeight:"100dvh",overflowX:"hidden",overflowY:v==="open"?"auto":"hidden",overscrollBehaviorY:"contain",WebkitOverflowScrolling:"touch",padding:v==="open"?"calc(4.5rem + env(safe-area-inset-top, 0px)) 1.1rem calc(3.6rem + env(safe-area-inset-bottom, 0px))":"2.2rem 1.25rem calc(4.2rem + env(safe-area-inset-bottom, 0px))",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:v==="open"?"flex-start":"center",textAlign:"center",willChange:"transform"},children:v!=="open"?H.jsxs(H.Fragment,{children:[H.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(2.1rem, 4.8vw, 3.5rem)",color:"#fff9f2",marginBottom:"2.2rem"},children:["Ma lettre ",H.jsx("span",{style:{fontStyle:"italic",color:"#f7d6a6"},children:"pour toi"})]}),H.jsx("div",{className:"envelope-stage",children:H.jsxs("div",{className:`envelope-shell ${v==="opening"?"opening":""}`,onClick:z,role:"button",tabIndex:0,onKeyDown:O=>{(O.key==="Enter"||O.key===" ")&&z()},children:[H.jsx("div",{className:"envelope-peek-card",children:H.jsx("span",{style:{fontFamily:"var(--font-hand)",fontSize:"1.9rem",fontWeight:600,color:"#5b0c23"},children:"Pour toi, Jade…"})}),H.jsx("div",{className:"envelope-pocket-left"}),H.jsx("div",{className:"envelope-pocket-right"}),H.jsx("div",{className:"envelope-pocket-bottom"}),H.jsx("div",{className:"envelope-flap"}),H.jsx("div",{className:"wax-seal",children:"J"}),H.jsxs("div",{style:{position:"absolute",bottom:"1.1rem",left:0,right:0,zIndex:8,textAlign:"center",pointerEvents:"none"},children:[H.jsx("div",{style:{fontFamily:"var(--font-hand)",fontSize:"1.5rem",color:"#ffefd6"},children:"Pour Jade (Mimi)"}),H.jsx("div",{style:{fontSize:"0.68rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"rgba(255, 224, 190, 0.72)",marginTop:"2px"},children:"Appuie sur le sceau pour ouvrir"})]})]})})]}):H.jsxs("div",{style:{width:"100%",maxWidth:"720px",margin:"0 auto"},children:[H.jsxs("article",{className:"animate-fade-up",style:{textAlign:"left",padding:"clamp(1.6rem, 4.2vw, 3rem)",borderRadius:"18px",background:"linear-gradient(165deg, rgba(253, 249, 243, 0.98) 0%, rgba(246, 236, 224, 0.96) 100%)",color:"#2a1019",boxShadow:"0 36px 90px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 230, 195, 0.45)",position:"relative",marginBottom:"2rem"},children:[H.jsx("img",{src:"./assets/rose_pink.png",alt:"",style:{position:"absolute",top:"-24px",right:"-14px",width:"80px",height:"80px",objectFit:"contain",pointerEvents:"none",filter:"drop-shadow(0 12px 22px rgba(45, 5, 18, 0.35))"}}),H.jsx("div",{style:{fontFamily:"var(--font-hand)",fontSize:"clamp(1.85rem, 3.8vw, 2.5rem)",fontWeight:600,color:"#7c1230",marginBottom:"1rem"},children:Qr.greeting}),H.jsxs("div",{style:{marginBottom:"1.55rem",padding:"0.88rem 1rem",borderRadius:"14px",background:"rgba(124, 18, 48, 0.065)",border:"1px solid rgba(124, 18, 48, 0.16)",display:"flex",flexDirection:"column",gap:"0.68rem"},children:[H.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"0.75rem",flexWrap:"wrap"},children:[H.jsxs("button",{type:"button",onClick:U,"aria-label":g?"Mettre la voix en pause":"Écouter ma voix",style:{display:"inline-flex",alignItems:"center",gap:"0.5rem",padding:"0.54rem 1.08rem",borderRadius:"999px",border:"none",background:g?"linear-gradient(135deg, #9f1239 0%, #be123c 100%)":"linear-gradient(135deg, #6b0f2a 0%, #881337 100%)",color:"#fff9f2",fontFamily:"var(--font-sans)",fontSize:"0.82rem",fontWeight:500,letterSpacing:"0.02em",cursor:"pointer",boxShadow:"0 8px 20px rgba(107, 15, 42, 0.28)",flexShrink:0,transition:"transform 0.2s ease, box-shadow 0.2s ease"},children:[g?H.jsx(R1,{size:15,weight:"fill"}):H.jsx(cd,{size:15,weight:"fill"}),H.jsx("span",{children:g?"Pause":w?"Reprendre":"Écouter ma voix"})]}),H.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"0.42rem",fontSize:"0.76rem",color:"#6e283d",fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:[H.jsx(Xv,{size:15,weight:"light"}),H.jsxs("span",{children:[l1(y)," / ",l1(T)]})]})]}),H.jsx("div",{role:"slider",tabIndex:0,"aria-label":"Avancement du message vocal","aria-valuemin":0,"aria-valuemax":Math.round(T),"aria-valuenow":Math.round(y),onClick:R,style:{position:"relative",height:"6px",borderRadius:"999px",background:"rgba(124, 18, 48, 0.16)",cursor:"pointer",overflow:"hidden"},children:H.jsx("div",{style:{height:"100%",width:`${F.toFixed(2)}%`,borderRadius:"999px",background:"linear-gradient(90deg, #9f1239 0%, #e11d48 100%)",transition:g?"width 0.1s linear":"width 0.2s ease"}})})]}),H.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1.08rem",fontFamily:"var(--font-display)",fontSize:"clamp(1.04rem, 1.9vw, 1.24rem)",lineHeight:1.72,color:"#2d141d"},children:G.map((O,V)=>H.jsx("p",{children:O.map((Z,te)=>H.jsxs(u1.Fragment,{children:[H.jsx("span",{ref:Q=>{d.current[Z.idx]=Q},onClick:()=>b(Z.segStart),style:{borderRadius:"4px",padding:"0 1.5px",cursor:"pointer",transition:"color 0.2s ease, background-color 0.22s ease, text-shadow 0.22s ease"},children:Z.text}),te<O.length-1?" ":""]},Z.idx))},V))}),Qr.verses&&H.jsx("div",{style:{marginTop:"1.75rem",padding:"1.2rem 1.35rem",borderLeft:"2px solid rgba(159, 18, 57, 0.36)",background:"rgba(159, 18, 57, 0.04)",borderRadius:"0 10px 10px 0",fontFamily:"var(--font-display)",fontStyle:"italic",fontSize:"clamp(0.98rem, 1.75vw, 1.14rem)",lineHeight:1.72,color:"#5b132a"},children:Qr.verses.map((O,V)=>H.jsx("div",{children:O},V))}),H.jsxs("div",{style:{marginTop:"1.85rem",paddingTop:"1.25rem",borderTop:"1px solid rgba(124, 18, 48, 0.16)",display:"flex",flexDirection:"column",alignItems:"flex-end",textAlign:"right",gap:"0.28rem"},children:[H.jsx("div",{className:"story-display",style:{fontSize:"clamp(1.3rem, 2.5vw, 1.65rem)",fontStyle:"italic",color:"#881337"},children:Qr.closing}),H.jsxs("div",{style:{fontFamily:"var(--font-hand)",fontSize:"clamp(1.65rem, 3.4vw, 2.1rem)",fontWeight:600,color:"#4c0519"},children:["- ",Qr.signature]})]})]}),H.jsx("p",{className:"january",children:"ce n'est que la première étape. Le mois de janvier, tu vas kiffer"}),H.jsxs("button",{type:"button",onClick:()=>{h.current&&(h.current.pause(),h.current.currentTime=0),nn.setVoiceDuck(!1),E(!1),x(!1),L(0),_("sealed"),e()},className:"pill-control",style:{marginTop:"0.2rem"},children:[H.jsx(Fv,{size:15,weight:"light"}),H.jsx("span",{children:"Revoir depuis le début"})]})]})})]})}const gS=["rose_pink","orchid_pearl","rose_peach","rose_red","orchid_purple"];function vS(){return H.jsx("div",{className:"sparks","aria-hidden":"true",children:Array.from({length:48},(s,e)=>H.jsx("i",{style:{left:e*37.42%100+"%",animationDelay:-(e*7%16)+"s",animationDuration:8+e%9+"s",width:1+e%4}},e))})}function xS({kind:s,progressRef:e}){const t=S.useRef(),[r,a]=S.useState(0);return S.useEffect(()=>{let l;function c(){const h=e.current,[d,f]=[[.065,.28],[.28,.45],[.655,.806]][s];t.current.hidden=h<d||h>=f,t.current.style.setProperty("--night",Math.min(1,Math.max(0,(h-.08)*9))),t.current.dataset.heart=h>.744,l=requestAnimationFrame(c)}return c(),()=>cancelAnimationFrame(l)},[s]),H.jsx("div",{ref:t,className:"soft soft"+s,children:s<2?H.jsxs(H.Fragment,{children:[H.jsx("h2",{children:s?"Des fleurs pour toi, Mimi.":"Alors je t’ai fait ce jardin…"}),H.jsx("div",{children:Array.from({length:s?12:95},(l,c)=>H.jsx("img",{alt:"",src:"./assets/"+gS[c%5]+".png",style:{width:s?"38%":8+c*.23+"%",left:(s?50+Math.cos(c*2.4)*Math.sqrt(c)*8:c*37.3%110-5)+"%",top:(s?45+Math.sin(c*2.4)*Math.sqrt(c)*7:40+c*.7)+"%",rotate:c*36+"deg"}},c))})]}):H.jsxs("button",{onClick:()=>a((r+1)%117),children:[H.jsx("img",{alt:"",src:"./assets/rose_pink.png"}),H.jsx(Bv,{weight:"fill"}),H.jsx("i",{children:is[r].text}),H.jsxs("small",{children:[is[r].lang," · 117 langues"]})]})})}class od extends u1.Component{constructor(){super(...arguments);Ip(this,"state",{fallback:!1})}static getDerivedStateFromError(){return{fallback:!0}}render(){return this.state.fallback?H.jsx(xS,{...this.props}):this.props.children}}const ld=[.107,.385,.505,.737,.779,.9,1],_S=["Je t’ai cueilli quelque chose","Tu reconnais ce sourire ?","Une rose pour te le dire","Regarde mon cœur battre","Tu te rappelles nos fous rires ?","J’ai encore un mot pour toi"],yS=["Le jardin","Le bouquet","Mimi","La rose","Le cœur","Nos souvenirs","Ma lettre"],c1=["","","Je t’aime.","","Depuis la 4ᵉ, j’ai toujours eu des sentiments pour toi.","Pour aujourd’hui, et tout ce qui vient après…"];function MS({index:s,model:e,zoom:t,home:r,toggle:a,standby:l}){const c=[H.jsx(od,{kind:0,progressRef:e,children:H.jsx(q4,{progressRef:e})}),H.jsx(od,{kind:1,progressRef:e,children:H.jsx(tS,{progressRef:e})}),H.jsx(nS,{progressRef:e}),H.jsx(od,{kind:2,progressRef:e,children:H.jsx(r1,{progressRef:e,chapter:3})}),H.jsx(r1,{progressRef:e,chapter:4}),H.jsx(dS,{progressRef:e,onZoom:t}),H.jsx(mS,{progressRef:e,onReplay:r,onSoundStateChange:a})][s];return H.jsx("section",{"aria-label":yS[s],"aria-hidden":l||void 0,className:"world chapter"+s+(l?" standby":""),children:c})}function SS(){const[s,e]=S.useState(-1),[t,r]=S.useState(null),[a,l]=S.useState(!1),[c,h]=S.useState(!1),d=S.useRef(),f=S.useRef(),m=S.useRef(!1),[v,_]=S.useState(!1),g=S.useRef(ld.map(T=>({rest:T,current:T,flight:1,spread:0}))).current;S.useEffect(()=>{if(s!==0){_(!1);return}const T=setTimeout(()=>{m.current||_(!0)},380);return()=>clearTimeout(T)},[s]),S.useLayoutEffect(()=>{g[1].sleep=s===0&&t===null,g[0].crossing=t!==null},[s,t]);function E(T){var C;if(!(m.current||c||T>6||T===s)){if(T<0){d.current.querySelector(".world").animate([{opacity:1},{opacity:0}],{duration:420,fill:"forwards"}),m.current=!0,setTimeout(()=>{nn.muted||l(nn.toggle()),g[0].current=ld[0],g[0].day=0,e(-1),m.current=!1},420);return}s===-1&&(nn.start(),nn.playChime(),l(!nn.muted)),(C=d.current.querySelector("audio"))==null||C.pause(),(T===3||T===4)&&(g[T].birth=T>s&&!matchMedia("(prefers-reduced-motion: reduce)").matches?0:-1),m.current=!0,r(T)}}S.useLayoutEffect(()=>{if(t===null)return;const T=()=>{e(t),r(null),m.current=!1};if(s===-1){const C=setTimeout(T,matchMedia("(prefers-reduced-motion: reduce)").matches?350:1640);return()=>clearTimeout(C)}return hS(d.current,f.current,g,s,t,T)},[s,t]),S.useEffect(()=>{function T(C){s<0||c||C.target.matches("input,select")||(C.key==="ArrowRight"&&E(s+1),C.key==="ArrowLeft"&&E(s-1))}return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[s,c]);const w=t??s,x=t!==null,y=x?Math.min(s,t):-1,L=()=>E(-1);return H.jsxs("main",{ref:d,className:"cinema-stage"+(x?" crossing":""),children:[ld.slice(0,5).map((T,C)=>H.jsx("div",{className:"backdrop",style:{background:Kv(T),opacity:C===Math.max(0,w)?.88:0}},C)),H.jsx("div",{className:"wine"+(w>=5?" warm":"")}),H.jsx(vS,{}),H.jsx("div",{className:"scenes",inert:x?"":void 0,children:g.map((T,C)=>{const G=C===1&&s===0&&t===null&&v;return(C===s||C===t||G)&&H.jsx(MS,{index:C,model:T,zoom:h,home:L,toggle:l,standby:G},C)})}),H.jsx("canvas",{ref:f,className:"drift","aria-hidden":"true"}),c1[y]&&H.jsx("p",{className:"whisper edge"+y,children:c1[y]}),s===-1&&H.jsx(oS,{open:x,enter:()=>E(0)}),s>=0&&!c&&H.jsxs(H.Fragment,{children:[H.jsx("button",{className:"audio","aria-label":"Ambiance sonore","aria-pressed":a,onClick:()=>l(nn.toggle()),children:a?H.jsx(Wv,{}):H.jsx(Zv,{})}),H.jsxs("nav",{className:"steps","aria-label":"Navigation",children:[H.jsx("button",{className:"previous",disabled:x,"aria-label":"Précédent",onClick:()=>E(s-1),children:H.jsx(x1,{})}),s<6?H.jsxs("button",{className:"next",disabled:x,onClick:()=>E(s+1),children:[_S[s]," ",H.jsx(f1,{})]}):H.jsxs("button",{className:"next",disabled:x,onClick:L,children:[H.jsx(Qd,{})," Revoir le jardin"]})]})]})]})}dv.createRoot(document.getElementById("root")).render(H.jsx(SS,{}));
