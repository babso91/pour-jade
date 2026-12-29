var j2=Object.defineProperty;var X2=(s,e,t)=>e in s?j2(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var bp=(s,e,t)=>X2(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function Y2(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var vd={exports:{}},yo={},xd={exports:{}},Ut={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rp;function q2(){if(Rp)return Ut;Rp=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),v=Symbol.iterator;function _(O){return O===null||typeof O!="object"?null:(O=v&&O[v]||O["@@iterator"],typeof O=="function"?O:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,w={};function x(O,j,Te){this.props=O,this.context=j,this.refs=w,this.updater=Te||g}x.prototype.isReactComponent={},x.prototype.setState=function(O,j){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,j,"setState")},x.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function y(){}y.prototype=x.prototype;function L(O,j,Te){this.props=O,this.context=j,this.refs=w,this.updater=Te||g}var T=L.prototype=new y;T.constructor=L,E(T,x.prototype),T.isPureReactComponent=!0;var C=Array.isArray,W=Object.prototype.hasOwnProperty,I={current:null},z={key:!0,ref:!0,__self:!0,__source:!0};function U(O,j,Te){var Y,ie={},pe=null,se=null;if(j!=null)for(Y in j.ref!==void 0&&(se=j.ref),j.key!==void 0&&(pe=""+j.key),j)W.call(j,Y)&&!z.hasOwnProperty(Y)&&(ie[Y]=j[Y]);var $=arguments.length-2;if($===1)ie.children=Te;else if(1<$){for(var he=Array($),ue=0;ue<$;ue++)he[ue]=arguments[ue+2];ie.children=he}if(O&&O.defaultProps)for(Y in $=O.defaultProps,$)ie[Y]===void 0&&(ie[Y]=$[Y]);return{$$typeof:s,type:O,key:pe,ref:se,props:ie,_owner:I.current}}function b(O,j){return{$$typeof:s,type:O.type,key:j,ref:O.ref,props:O.props,_owner:O._owner}}function P(O){return typeof O=="object"&&O!==null&&O.$$typeof===s}function F(O){var j={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Te){return j[Te]})}var B=/\/+/g;function V(O,j){return typeof O=="object"&&O!==null&&O.key!=null?F(""+O.key):j.toString(36)}function Q(O,j,Te,Y,ie){var pe=typeof O;(pe==="undefined"||pe==="boolean")&&(O=null);var se=!1;if(O===null)se=!0;else switch(pe){case"string":case"number":se=!0;break;case"object":switch(O.$$typeof){case s:case e:se=!0}}if(se)return se=O,ie=ie(se),O=Y===""?"."+V(se,0):Y,C(ie)?(Te="",O!=null&&(Te=O.replace(B,"$&/")+"/"),Q(ie,j,Te,"",function(ue){return ue})):ie!=null&&(P(ie)&&(ie=b(ie,Te+(!ie.key||se&&se.key===ie.key?"":(""+ie.key).replace(B,"$&/")+"/")+O)),j.push(ie)),1;if(se=0,Y=Y===""?".":Y+":",C(O))for(var $=0;$<O.length;$++){pe=O[$];var he=Y+V(pe,$);se+=Q(pe,j,Te,he,ie)}else if(he=_(O),typeof he=="function")for(O=he.call(O),$=0;!(pe=O.next()).done;)pe=pe.value,he=Y+V(pe,$++),se+=Q(pe,j,Te,he,ie);else if(pe==="object")throw j=String(O),Error("Objects are not valid as a React child (found: "+(j==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":j)+"). If you meant to render a collection of children, use an array instead.");return se}function oe(O,j,Te){if(O==null)return O;var Y=[],ie=0;return Q(O,Y,"","",function(pe){return j.call(Te,pe,ie++)}),Y}function ne(O){if(O._status===-1){var j=O._result;j=j(),j.then(function(Te){(O._status===0||O._status===-1)&&(O._status=1,O._result=Te)},function(Te){(O._status===0||O._status===-1)&&(O._status=2,O._result=Te)}),O._status===-1&&(O._status=0,O._result=j)}if(O._status===1)return O._result.default;throw O._result}var re={current:null},H={transition:null},de={ReactCurrentDispatcher:re,ReactCurrentBatchConfig:H,ReactCurrentOwner:I};function q(){throw Error("act(...) is not supported in production builds of React.")}return Ut.Children={map:oe,forEach:function(O,j,Te){oe(O,function(){j.apply(this,arguments)},Te)},count:function(O){var j=0;return oe(O,function(){j++}),j},toArray:function(O){return oe(O,function(j){return j})||[]},only:function(O){if(!P(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},Ut.Component=x,Ut.Fragment=t,Ut.Profiler=a,Ut.PureComponent=L,Ut.StrictMode=r,Ut.Suspense=h,Ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=de,Ut.act=q,Ut.cloneElement=function(O,j,Te){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var Y=E({},O.props),ie=O.key,pe=O.ref,se=O._owner;if(j!=null){if(j.ref!==void 0&&(pe=j.ref,se=I.current),j.key!==void 0&&(ie=""+j.key),O.type&&O.type.defaultProps)var $=O.type.defaultProps;for(he in j)W.call(j,he)&&!z.hasOwnProperty(he)&&(Y[he]=j[he]===void 0&&$!==void 0?$[he]:j[he])}var he=arguments.length-2;if(he===1)Y.children=Te;else if(1<he){$=Array(he);for(var ue=0;ue<he;ue++)$[ue]=arguments[ue+2];Y.children=$}return{$$typeof:s,type:O.type,key:ie,ref:pe,props:Y,_owner:se}},Ut.createContext=function(O){return O={$$typeof:c,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:l,_context:O},O.Consumer=O},Ut.createElement=U,Ut.createFactory=function(O){var j=U.bind(null,O);return j.type=O,j},Ut.createRef=function(){return{current:null}},Ut.forwardRef=function(O){return{$$typeof:d,render:O}},Ut.isValidElement=P,Ut.lazy=function(O){return{$$typeof:p,_payload:{_status:-1,_result:O},_init:ne}},Ut.memo=function(O,j){return{$$typeof:m,type:O,compare:j===void 0?null:j}},Ut.startTransition=function(O){var j=H.transition;H.transition={};try{O()}finally{H.transition=j}},Ut.unstable_act=q,Ut.useCallback=function(O,j){return re.current.useCallback(O,j)},Ut.useContext=function(O){return re.current.useContext(O)},Ut.useDebugValue=function(){},Ut.useDeferredValue=function(O){return re.current.useDeferredValue(O)},Ut.useEffect=function(O,j){return re.current.useEffect(O,j)},Ut.useId=function(){return re.current.useId()},Ut.useImperativeHandle=function(O,j,Te){return re.current.useImperativeHandle(O,j,Te)},Ut.useInsertionEffect=function(O,j){return re.current.useInsertionEffect(O,j)},Ut.useLayoutEffect=function(O,j){return re.current.useLayoutEffect(O,j)},Ut.useMemo=function(O,j){return re.current.useMemo(O,j)},Ut.useReducer=function(O,j,Te){return re.current.useReducer(O,j,Te)},Ut.useRef=function(O){return re.current.useRef(O)},Ut.useState=function(O){return re.current.useState(O)},Ut.useSyncExternalStore=function(O,j,Te){return re.current.useSyncExternalStore(O,j,Te)},Ut.useTransition=function(){return re.current.useTransition()},Ut.version="18.3.1",Ut}var Pp;function jh(){return Pp||(Pp=1,xd.exports=q2()),xd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Lp;function $2(){if(Lp)return yo;Lp=1;var s=jh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(d,h,m){var p,v={},_=null,g=null;m!==void 0&&(_=""+m),h.key!==void 0&&(_=""+h.key),h.ref!==void 0&&(g=h.ref);for(p in h)r.call(h,p)&&!l.hasOwnProperty(p)&&(v[p]=h[p]);if(d&&d.defaultProps)for(p in h=d.defaultProps,h)v[p]===void 0&&(v[p]=h[p]);return{$$typeof:e,type:d,key:_,ref:g,props:v,_owner:a.current}}return yo.Fragment=t,yo.jsx=c,yo.jsxs=c,yo}var Dp;function K2(){return Dp||(Dp=1,vd.exports=$2()),vd.exports}var k=K2(),S=jh();const n1=Y2(S);var Wl={},_d={exports:{}},ri={},yd={exports:{}},Md={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ip;function J2(){return Ip||(Ip=1,(function(s){function e(H,de){var q=H.length;H.push(de);e:for(;0<q;){var O=q-1>>>1,j=H[O];if(0<a(j,de))H[O]=de,H[q]=j,q=O;else break e}}function t(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var de=H[0],q=H.pop();if(q!==de){H[0]=q;e:for(var O=0,j=H.length,Te=j>>>1;O<Te;){var Y=2*(O+1)-1,ie=H[Y],pe=Y+1,se=H[pe];if(0>a(ie,q))pe<j&&0>a(se,ie)?(H[O]=se,H[pe]=q,O=pe):(H[O]=ie,H[Y]=q,O=Y);else if(pe<j&&0>a(se,q))H[O]=se,H[pe]=q,O=pe;else break e}}return de}function a(H,de){var q=H.sortIndex-de.sortIndex;return q!==0?q:H.id-de.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,d=c.now();s.unstable_now=function(){return c.now()-d}}var h=[],m=[],p=1,v=null,_=3,g=!1,E=!1,w=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function T(H){for(var de=t(m);de!==null;){if(de.callback===null)r(m);else if(de.startTime<=H)r(m),de.sortIndex=de.expirationTime,e(h,de);else break;de=t(m)}}function C(H){if(w=!1,T(H),!E)if(t(h)!==null)E=!0,ne(W);else{var de=t(m);de!==null&&re(C,de.startTime-H)}}function W(H,de){E=!1,w&&(w=!1,y(U),U=-1),g=!0;var q=_;try{for(T(de),v=t(h);v!==null&&(!(v.expirationTime>de)||H&&!F());){var O=v.callback;if(typeof O=="function"){v.callback=null,_=v.priorityLevel;var j=O(v.expirationTime<=de);de=s.unstable_now(),typeof j=="function"?v.callback=j:v===t(h)&&r(h),T(de)}else r(h);v=t(h)}if(v!==null)var Te=!0;else{var Y=t(m);Y!==null&&re(C,Y.startTime-de),Te=!1}return Te}finally{v=null,_=q,g=!1}}var I=!1,z=null,U=-1,b=5,P=-1;function F(){return!(s.unstable_now()-P<b)}function B(){if(z!==null){var H=s.unstable_now();P=H;var de=!0;try{de=z(!0,H)}finally{de?V():(I=!1,z=null)}}else I=!1}var V;if(typeof L=="function")V=function(){L(B)};else if(typeof MessageChannel<"u"){var Q=new MessageChannel,oe=Q.port2;Q.port1.onmessage=B,V=function(){oe.postMessage(null)}}else V=function(){x(B,0)};function ne(H){z=H,I||(I=!0,V())}function re(H,de){U=x(function(){H(s.unstable_now())},de)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(H){H.callback=null},s.unstable_continueExecution=function(){E||g||(E=!0,ne(W))},s.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):b=0<H?Math.floor(1e3/H):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(H){switch(_){case 1:case 2:case 3:var de=3;break;default:de=_}var q=_;_=de;try{return H()}finally{_=q}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(H,de){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var q=_;_=H;try{return de()}finally{_=q}},s.unstable_scheduleCallback=function(H,de,q){var O=s.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?O+q:O):q=O,H){case 1:var j=-1;break;case 2:j=250;break;case 5:j=1073741823;break;case 4:j=1e4;break;default:j=5e3}return j=q+j,H={id:p++,callback:de,priorityLevel:H,startTime:q,expirationTime:j,sortIndex:-1},q>O?(H.sortIndex=q,e(m,H),t(h)===null&&H===t(m)&&(w?(y(U),U=-1):w=!0,re(C,q-O))):(H.sortIndex=j,e(h,H),E||g||(E=!0,ne(W))),H},s.unstable_shouldYield=F,s.unstable_wrapCallback=function(H){var de=_;return function(){var q=_;_=de;try{return H.apply(this,arguments)}finally{_=q}}}})(Md)),Md}var Np;function Q2(){return Np||(Np=1,yd.exports=J2()),yd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up;function ev(){if(Up)return ri;Up=1;var s=jh(),e=Q2();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},v={};function _(n){return h.call(v,n)?!0:h.call(p,n)?!1:m.test(n)?v[n]=!0:(p[n]=!0,!1)}function g(n,i,o,u){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,o,u){if(i===null||typeof i>"u"||g(n,i,o,u))return!0;if(u)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function w(n,i,o,u,f,M,R){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=f,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=M,this.removeEmptyString=R}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new w(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new w(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new w(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new w(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new w(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new w(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new w(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new w(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new w(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,L);x[i]=new w(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,L);x[i]=new w(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,L);x[i]=new w(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new w("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new w(n,1,!1,n.toLowerCase(),null,!0,!0)});function T(n,i,o,u){var f=x.hasOwnProperty(i)?x[i]:null;(f!==null?f.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,o,f,u)&&(o=null),u||f===null?_(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):f.mustUseProperty?n[f.propertyName]=o===null?f.type===3?!1:"":o:(i=f.attributeName,u=f.attributeNamespace,o===null?n.removeAttribute(i):(f=f.type,o=f===3||f===4&&o===!0?"":""+o,u?n.setAttributeNS(u,i,o):n.setAttribute(i,o))))}var C=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,W=Symbol.for("react.element"),I=Symbol.for("react.portal"),z=Symbol.for("react.fragment"),U=Symbol.for("react.strict_mode"),b=Symbol.for("react.profiler"),P=Symbol.for("react.provider"),F=Symbol.for("react.context"),B=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),oe=Symbol.for("react.memo"),ne=Symbol.for("react.lazy"),re=Symbol.for("react.offscreen"),H=Symbol.iterator;function de(n){return n===null||typeof n!="object"?null:(n=H&&n[H]||n["@@iterator"],typeof n=="function"?n:null)}var q=Object.assign,O;function j(n){if(O===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);O=i&&i[1]||""}return`
`+O+n}var Te=!1;function Y(n,i){if(!n||Te)return"";Te=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(Me){var u=Me}Reflect.construct(n,[],i)}else{try{i.call()}catch(Me){u=Me}n.call(i.prototype)}else{try{throw Error()}catch(Me){u=Me}n()}}catch(Me){if(Me&&u&&typeof Me.stack=="string"){for(var f=Me.stack.split(`
`),M=u.stack.split(`
`),R=f.length-1,G=M.length-1;1<=R&&0<=G&&f[R]!==M[G];)G--;for(;1<=R&&0<=G;R--,G--)if(f[R]!==M[G]){if(R!==1||G!==1)do if(R--,G--,0>G||f[R]!==M[G]){var J=`
`+f[R].replace(" at new "," at ");return n.displayName&&J.includes("<anonymous>")&&(J=J.replace("<anonymous>",n.displayName)),J}while(1<=R&&0<=G);break}}}finally{Te=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?j(n):""}function ie(n){switch(n.tag){case 5:return j(n.type);case 16:return j("Lazy");case 13:return j("Suspense");case 19:return j("SuspenseList");case 0:case 2:case 15:return n=Y(n.type,!1),n;case 11:return n=Y(n.type.render,!1),n;case 1:return n=Y(n.type,!0),n;default:return""}}function pe(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case z:return"Fragment";case I:return"Portal";case b:return"Profiler";case U:return"StrictMode";case V:return"Suspense";case Q:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case P:return(n._context.displayName||"Context")+".Provider";case B:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case oe:return i=n.displayName||null,i!==null?i:pe(n.type)||"Memo";case ne:i=n._payload,n=n._init;try{return pe(n(i))}catch{}}return null}function se(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return pe(i);case 8:return i===U?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function $(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function he(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function ue(n){var i=he(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var f=o.get,M=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(R){u=""+R,M.call(this,R)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return u},setValue:function(R){u=""+R},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Pe(n){n._valueTracker||(n._valueTracker=ue(n))}function Le(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),u="";return n&&(u=he(n)?n.checked?"true":"false":n.value),n=u,n!==o?(i.setValue(n),!0):!1}function ze(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function X(n,i){var o=i.checked;return q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function ot(n,i){var o=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;o=$(i.value!=null?i.value:o),n._wrapperState={initialChecked:u,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Xe(n,i){i=i.checked,i!=null&&T(n,"checked",i,!1)}function De(n,i){Xe(n,i);var o=$(i.value),u=i.type;if(o!=null)u==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Ie(n,i.type,o):i.hasOwnProperty("defaultValue")&&Ie(n,i.type,$(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function _e(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Ie(n,i,o){(i!=="number"||ze(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Ae=Array.isArray;function N(n,i,o,u){if(n=n.options,i){i={};for(var f=0;f<o.length;f++)i["$"+o[f]]=!0;for(o=0;o<n.length;o++)f=i.hasOwnProperty("$"+n[o].value),n[o].selected!==f&&(n[o].selected=f),f&&u&&(n[o].defaultSelected=!0)}else{for(o=""+$(o),i=null,f=0;f<n.length;f++){if(n[f].value===o){n[f].selected=!0,u&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function A(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return q({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function ee(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Ae(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:$(o)}}function me(n,i){var o=$(i.value),u=$(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),u!=null&&(n.defaultValue=""+u)}function le(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function fe(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Fe(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?fe(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var we,Ee=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,u,f){MSApp.execUnsafeLocalFunction(function(){return n(i,o,u,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(we=we||document.createElement("div"),we.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=we.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Ye(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var be={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ze=["Webkit","ms","Moz","O"];Object.keys(be).forEach(function(n){Ze.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),be[i]=be[n]})});function et(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||be.hasOwnProperty(n)&&be[n]?(""+i).trim():i+"px"}function Qe(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var u=o.indexOf("--")===0,f=et(o,i[o],u);o==="float"&&(o="cssFloat"),u?n.setProperty(o,f):n[o]=f}}var Be=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function mt(n,i){if(i){if(Be[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function ft(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gt=null;function K(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Oe=null,Se=null,Ce=null;function We(n){if(n=ro(n)){if(typeof Oe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=sl(i),Oe(n.stateNode,n.type,i))}}function qe(n){Se?Ce?Ce.push(n):Ce=[n]:Se=n}function at(){if(Se){var n=Se,i=Ce;if(Ce=Se=null,We(n),i)for(n=0;n<i.length;n++)We(i[n])}}function Ot(n,i){return n(i)}function Yt(){}var it=!1;function kt(n,i,o){if(it)return n(i,o);it=!0;try{return Ot(n,i,o)}finally{it=!1,(Se!==null||Ce!==null)&&(Yt(),at())}}function It(n,i){var o=n.stateNode;if(o===null)return null;var u=sl(o);if(u===null)return null;o=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var li=!1;if(d)try{var cn={};Object.defineProperty(cn,"passive",{get:function(){li=!0}}),window.addEventListener("test",cn,cn),window.removeEventListener("test",cn,cn)}catch{li=!1}function Zn(n,i,o,u,f,M,R,G,J){var Me=Array.prototype.slice.call(arguments,3);try{i.apply(o,Me)}catch(Ue){this.onError(Ue)}}var Jn=!1,ci=null,ui=!1,pn=null,sr={onError:function(n){Jn=!0,ci=n}};function nn(n,i,o,u,f,M,R,G,J){Jn=!1,ci=null,Zn.apply(sr,arguments)}function xi(n,i,o,u,f,M,R,G,J){if(nn.apply(this,arguments),Jn){if(Jn){var Me=ci;Jn=!1,ci=null}else throw Error(t(198));ui||(ui=!0,pn=Me)}}function En(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function _i(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Ni(n){if(En(n)!==n)throw Error(t(188))}function rn(n){var i=n.alternate;if(!i){if(i=En(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,u=i;;){var f=o.return;if(f===null)break;var M=f.alternate;if(M===null){if(u=f.return,u!==null){o=u;continue}break}if(f.child===M.child){for(M=f.child;M;){if(M===o)return Ni(f),n;if(M===u)return Ni(f),i;M=M.sibling}throw Error(t(188))}if(o.return!==u.return)o=f,u=M;else{for(var R=!1,G=f.child;G;){if(G===o){R=!0,o=f,u=M;break}if(G===u){R=!0,u=f,o=M;break}G=G.sibling}if(!R){for(G=M.child;G;){if(G===o){R=!0,o=M,u=f;break}if(G===u){R=!0,u=M,o=f;break}G=G.sibling}if(!R)throw Error(t(189))}}if(o.alternate!==u)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function D(n){return n=rn(n),n!==null?ae(n):null}function ae(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=ae(n);if(i!==null)return i;n=n.sibling}return null}var xe=e.unstable_scheduleCallback,ye=e.unstable_cancelCallback,ce=e.unstable_shouldYield,He=e.unstable_requestPaint,Ve=e.unstable_now,ut=e.unstable_getCurrentPriorityLevel,lt=e.unstable_ImmediatePriority,Et=e.unstable_UserBlockingPriority,wt=e.unstable_NormalPriority,rt=e.unstable_LowPriority,Pt=e.unstable_IdlePriority,At=null,Ct=null;function wn(n){if(Ct&&typeof Ct.onCommitFiberRoot=="function")try{Ct.onCommitFiberRoot(At,n,void 0,(n.current.flags&128)===128)}catch{}}var vt=Math.clz32?Math.clz32:Ke,ht=Math.log,Re=Math.LN2;function Ke(n){return n>>>=0,n===0?32:31-(ht(n)/Re|0)|0}var St=64,Lt=4194304;function _t(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Nt(n,i){var o=n.pendingLanes;if(o===0)return 0;var u=0,f=n.suspendedLanes,M=n.pingedLanes,R=o&268435455;if(R!==0){var G=R&~f;G!==0?u=_t(G):(M&=R,M!==0&&(u=_t(M)))}else R=o&~f,R!==0?u=_t(R):M!==0&&(u=_t(M));if(u===0)return 0;if(i!==0&&i!==u&&(i&f)===0&&(f=u&-u,M=i&-i,f>=M||f===16&&(M&4194240)!==0))return i;if((u&4)!==0&&(u|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)o=31-vt(i),f=1<<o,u|=n[o],i&=~f;return u}function xt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function en(n,i){for(var o=n.suspendedLanes,u=n.pingedLanes,f=n.expirationTimes,M=n.pendingLanes;0<M;){var R=31-vt(M),G=1<<R,J=f[R];J===-1?((G&o)===0||(G&u)!==0)&&(f[R]=xt(G,i)):J<=i&&(n.expiredLanes|=G),M&=~G}}function bt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Wt(){var n=St;return St<<=1,(St&4194240)===0&&(St=64),n}function un(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function mn(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-vt(i),n[i]=o}function yi(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<o;){var f=31-vt(o),M=1<<f;i[f]=0,u[f]=-1,n[f]=-1,o&=~M}}function ar(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var u=31-vt(o),f=1<<u;f&i|n[u]&i&&(n[u]|=i),o&=~f}}var Ht=0;function or(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Fs,cs,Va,Ha,Ga,Mi=!1,zs=[],ji=null,Xi=null,Yi=null,us=new Map,ds=new Map,qi=[],Vc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wa(n,i){switch(n){case"focusin":case"focusout":ji=null;break;case"dragenter":case"dragleave":Xi=null;break;case"mouseover":case"mouseout":Yi=null;break;case"pointerover":case"pointerout":us.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ds.delete(i.pointerId)}}function $i(n,i,o,u,f,M){return n===null||n.nativeEvent!==M?(n={blockedOn:i,domEventName:o,eventSystemFlags:u,nativeEvent:M,targetContainers:[f]},i!==null&&(i=ro(i),i!==null&&cs(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function Za(n,i,o,u,f){switch(i){case"focusin":return ji=$i(ji,n,i,o,u,f),!0;case"dragenter":return Xi=$i(Xi,n,i,o,u,f),!0;case"mouseover":return Yi=$i(Yi,n,i,o,u,f),!0;case"pointerover":var M=f.pointerId;return us.set(M,$i(us.get(M)||null,n,i,o,u,f)),!0;case"gotpointercapture":return M=f.pointerId,ds.set(M,$i(ds.get(M)||null,n,i,o,u,f)),!0}return!1}function lr(n){var i=hs(n.target);if(i!==null){var o=En(i);if(o!==null){if(i=o.tag,i===13){if(i=_i(o),i!==null){n.blockedOn=i,Ga(n.priority,function(){Va(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ft(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=Wc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var u=new o.constructor(o.type,o);gt=u,o.target.dispatchEvent(u),gt=null}else return i=ro(o),i!==null&&cs(i),n.blockedOn=o,!1;i.shift()}return!0}function gn(n,i,o){Ft(n)&&o.delete(i)}function cr(){Mi=!1,ji!==null&&Ft(ji)&&(ji=null),Xi!==null&&Ft(Xi)&&(Xi=null),Yi!==null&&Ft(Yi)&&(Yi=null),us.forEach(gn),ds.forEach(gn)}function Ui(n,i){n.blockedOn===i&&(n.blockedOn=null,Mi||(Mi=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,cr)))}function Ki(n){function i(f){return Ui(f,n)}if(0<zs.length){Ui(zs[0],n);for(var o=1;o<zs.length;o++){var u=zs[o];u.blockedOn===n&&(u.blockedOn=null)}}for(ji!==null&&Ui(ji,n),Xi!==null&&Ui(Xi,n),Yi!==null&&Ui(Yi,n),us.forEach(i),ds.forEach(i),o=0;o<qi.length;o++)u=qi[o],u.blockedOn===n&&(u.blockedOn=null);for(;0<qi.length&&(o=qi[0],o.blockedOn===null);)lr(o),o.blockedOn===null&&qi.shift()}var Ur=C.ReactCurrentBatchConfig,Os=!0;function Hc(n,i,o,u){var f=Ht,M=Ur.transition;Ur.transition=null;try{Ht=1,ja(n,i,o,u)}finally{Ht=f,Ur.transition=M}}function Gc(n,i,o,u){var f=Ht,M=Ur.transition;Ur.transition=null;try{Ht=4,ja(n,i,o,u)}finally{Ht=f,Ur.transition=M}}function ja(n,i,o,u){if(Os){var f=Wc(n,i,o,u);if(f===null)ou(n,i,u,Xo,o),Wa(n,u);else if(Za(f,n,i,o,u))u.stopPropagation();else if(Wa(n,u),i&4&&-1<Vc.indexOf(n)){for(;f!==null;){var M=ro(f);if(M!==null&&Fs(M),M=Wc(n,i,o,u),M===null&&ou(n,i,u,Xo,o),M===f)break;f=M}f!==null&&u.stopPropagation()}else ou(n,i,u,null,o)}}var Xo=null;function Wc(n,i,o,u){if(Xo=null,n=K(u),n=hs(n),n!==null)if(i=En(n),i===null)n=null;else if(o=i.tag,o===13){if(n=_i(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Xo=n,null}function pf(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ut()){case lt:return 1;case Et:return 4;case wt:case rt:return 16;case Pt:return 536870912;default:return 16}default:return 16}}var Fr=null,Zc=null,Yo=null;function mf(){if(Yo)return Yo;var n,i=Zc,o=i.length,u,f="value"in Fr?Fr.value:Fr.textContent,M=f.length;for(n=0;n<o&&i[n]===f[n];n++);var R=o-n;for(u=1;u<=R&&i[o-u]===f[M-u];u++);return Yo=f.slice(n,1<u?1-u:void 0)}function qo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function $o(){return!0}function gf(){return!1}function di(n){function i(o,u,f,M,R){this._reactName=o,this._targetInst=f,this.type=u,this.nativeEvent=M,this.target=R,this.currentTarget=null;for(var G in n)n.hasOwnProperty(G)&&(o=n[G],this[G]=o?o(M):M[G]);return this.isDefaultPrevented=(M.defaultPrevented!=null?M.defaultPrevented:M.returnValue===!1)?$o:gf,this.isPropagationStopped=gf,this}return q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=$o)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=$o)},persist:function(){},isPersistent:$o}),i}var ks={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jc=di(ks),Xa=q({},ks,{view:0,detail:0}),_g=di(Xa),Xc,Yc,Ya,Ko=q({},Xa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$c,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ya&&(Ya&&n.type==="mousemove"?(Xc=n.screenX-Ya.screenX,Yc=n.screenY-Ya.screenY):Yc=Xc=0,Ya=n),Xc)},movementY:function(n){return"movementY"in n?n.movementY:Yc}}),vf=di(Ko),yg=q({},Ko,{dataTransfer:0}),Mg=di(yg),Sg=q({},Xa,{relatedTarget:0}),qc=di(Sg),Eg=q({},ks,{animationName:0,elapsedTime:0,pseudoElement:0}),wg=di(Eg),Tg=q({},ks,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Ag=di(Tg),Cg=q({},ks,{data:0}),xf=di(Cg),bg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Rg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Pg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Lg(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=Pg[n])?!!i[n]:!1}function $c(){return Lg}var Dg=q({},Xa,{key:function(n){if(n.key){var i=bg[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=qo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Rg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$c,charCode:function(n){return n.type==="keypress"?qo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?qo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Ig=di(Dg),Ng=q({},Ko,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),_f=di(Ng),Ug=q({},Xa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$c}),Fg=di(Ug),zg=q({},ks,{propertyName:0,elapsedTime:0,pseudoElement:0}),Og=di(zg),kg=q({},Ko,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Bg=di(kg),Vg=[9,13,27,32],Kc=d&&"CompositionEvent"in window,qa=null;d&&"documentMode"in document&&(qa=document.documentMode);var Hg=d&&"TextEvent"in window&&!qa,yf=d&&(!Kc||qa&&8<qa&&11>=qa),Mf=" ",Sf=!1;function Ef(n,i){switch(n){case"keyup":return Vg.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function wf(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Bs=!1;function Gg(n,i){switch(n){case"compositionend":return wf(i);case"keypress":return i.which!==32?null:(Sf=!0,Mf);case"textInput":return n=i.data,n===Mf&&Sf?null:n;default:return null}}function Wg(n,i){if(Bs)return n==="compositionend"||!Kc&&Ef(n,i)?(n=mf(),Yo=Zc=Fr=null,Bs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return yf&&i.locale!=="ko"?null:i.data;default:return null}}var Zg={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tf(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Zg[n.type]:i==="textarea"}function Af(n,i,o,u){qe(u),i=nl(i,"onChange"),0<i.length&&(o=new jc("onChange","change",null,o,u),n.push({event:o,listeners:i}))}var $a=null,Ka=null;function jg(n){Wf(n,0)}function Jo(n){var i=Zs(n);if(Le(i))return n}function Xg(n,i){if(n==="change")return i}var Cf=!1;if(d){var Jc;if(d){var Qc="oninput"in document;if(!Qc){var bf=document.createElement("div");bf.setAttribute("oninput","return;"),Qc=typeof bf.oninput=="function"}Jc=Qc}else Jc=!1;Cf=Jc&&(!document.documentMode||9<document.documentMode)}function Rf(){$a&&($a.detachEvent("onpropertychange",Pf),Ka=$a=null)}function Pf(n){if(n.propertyName==="value"&&Jo(Ka)){var i=[];Af(i,Ka,n,K(n)),kt(jg,i)}}function Yg(n,i,o){n==="focusin"?(Rf(),$a=i,Ka=o,$a.attachEvent("onpropertychange",Pf)):n==="focusout"&&Rf()}function qg(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Jo(Ka)}function $g(n,i){if(n==="click")return Jo(i)}function Kg(n,i){if(n==="input"||n==="change")return Jo(i)}function Jg(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Fi=typeof Object.is=="function"?Object.is:Jg;function Ja(n,i){if(Fi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),u=Object.keys(i);if(o.length!==u.length)return!1;for(u=0;u<o.length;u++){var f=o[u];if(!h.call(i,f)||!Fi(n[f],i[f]))return!1}return!0}function Lf(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Df(n,i){var o=Lf(n);n=0;for(var u;o;){if(o.nodeType===3){if(u=n+o.textContent.length,n<=i&&u>=i)return{node:o,offset:i-n};n=u}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=Lf(o)}}function If(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?If(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Nf(){for(var n=window,i=ze();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=ze(n.document)}return i}function eu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Qg(n){var i=Nf(),o=n.focusedElem,u=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&If(o.ownerDocument.documentElement,o)){if(u!==null&&eu(o)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=o.textContent.length,M=Math.min(u.start,f);u=u.end===void 0?M:Math.min(u.end,f),!n.extend&&M>u&&(f=u,u=M,M=f),f=Df(o,M);var R=Df(o,u);f&&R&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==R.node||n.focusOffset!==R.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),M>u?(n.addRange(i),n.extend(R.node,R.offset)):(i.setEnd(R.node,R.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var e2=d&&"documentMode"in document&&11>=document.documentMode,Vs=null,tu=null,Qa=null,nu=!1;function Uf(n,i,o){var u=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;nu||Vs==null||Vs!==ze(u)||(u=Vs,"selectionStart"in u&&eu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Qa&&Ja(Qa,u)||(Qa=u,u=nl(tu,"onSelect"),0<u.length&&(i=new jc("onSelect","select",null,i,o),n.push({event:i,listeners:u}),i.target=Vs)))}function Qo(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var Hs={animationend:Qo("Animation","AnimationEnd"),animationiteration:Qo("Animation","AnimationIteration"),animationstart:Qo("Animation","AnimationStart"),transitionend:Qo("Transition","TransitionEnd")},iu={},Ff={};d&&(Ff=document.createElement("div").style,"AnimationEvent"in window||(delete Hs.animationend.animation,delete Hs.animationiteration.animation,delete Hs.animationstart.animation),"TransitionEvent"in window||delete Hs.transitionend.transition);function el(n){if(iu[n])return iu[n];if(!Hs[n])return n;var i=Hs[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in Ff)return iu[n]=i[o];return n}var zf=el("animationend"),Of=el("animationiteration"),kf=el("animationstart"),Bf=el("transitionend"),Vf=new Map,Hf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function zr(n,i){Vf.set(n,i),l(i,[n])}for(var ru=0;ru<Hf.length;ru++){var su=Hf[ru],t2=su.toLowerCase(),n2=su[0].toUpperCase()+su.slice(1);zr(t2,"on"+n2)}zr(zf,"onAnimationEnd"),zr(Of,"onAnimationIteration"),zr(kf,"onAnimationStart"),zr("dblclick","onDoubleClick"),zr("focusin","onFocus"),zr("focusout","onBlur"),zr(Bf,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var eo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),i2=new Set("cancel close invalid load scroll toggle".split(" ").concat(eo));function Gf(n,i,o){var u=n.type||"unknown-event";n.currentTarget=o,xi(u,i,void 0,n),n.currentTarget=null}function Wf(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var u=n[o],f=u.event;u=u.listeners;e:{var M=void 0;if(i)for(var R=u.length-1;0<=R;R--){var G=u[R],J=G.instance,Me=G.currentTarget;if(G=G.listener,J!==M&&f.isPropagationStopped())break e;Gf(f,G,Me),M=J}else for(R=0;R<u.length;R++){if(G=u[R],J=G.instance,Me=G.currentTarget,G=G.listener,J!==M&&f.isPropagationStopped())break e;Gf(f,G,Me),M=J}}}if(ui)throw n=pn,ui=!1,pn=null,n}function Kt(n,i){var o=i[fu];o===void 0&&(o=i[fu]=new Set);var u=n+"__bubble";o.has(u)||(Zf(i,n,2,!1),o.add(u))}function au(n,i,o){var u=0;i&&(u|=4),Zf(o,n,u,i)}var tl="_reactListening"+Math.random().toString(36).slice(2);function to(n){if(!n[tl]){n[tl]=!0,r.forEach(function(o){o!=="selectionchange"&&(i2.has(o)||au(o,!1,n),au(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[tl]||(i[tl]=!0,au("selectionchange",!1,i))}}function Zf(n,i,o,u){switch(pf(i)){case 1:var f=Hc;break;case 4:f=Gc;break;default:f=ja}o=f.bind(null,i,o,n),f=void 0,!li||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),u?f!==void 0?n.addEventListener(i,o,{capture:!0,passive:f}):n.addEventListener(i,o,!0):f!==void 0?n.addEventListener(i,o,{passive:f}):n.addEventListener(i,o,!1)}function ou(n,i,o,u,f){var M=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var R=u.tag;if(R===3||R===4){var G=u.stateNode.containerInfo;if(G===f||G.nodeType===8&&G.parentNode===f)break;if(R===4)for(R=u.return;R!==null;){var J=R.tag;if((J===3||J===4)&&(J=R.stateNode.containerInfo,J===f||J.nodeType===8&&J.parentNode===f))return;R=R.return}for(;G!==null;){if(R=hs(G),R===null)return;if(J=R.tag,J===5||J===6){u=M=R;continue e}G=G.parentNode}}u=u.return}kt(function(){var Me=M,Ue=K(o),ke=[];e:{var Ne=Vf.get(n);if(Ne!==void 0){var nt=jc,ct=n;switch(n){case"keypress":if(qo(o)===0)break e;case"keydown":case"keyup":nt=Ig;break;case"focusin":ct="focus",nt=qc;break;case"focusout":ct="blur",nt=qc;break;case"beforeblur":case"afterblur":nt=qc;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":nt=vf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":nt=Mg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":nt=Fg;break;case zf:case Of:case kf:nt=wg;break;case Bf:nt=Og;break;case"scroll":nt=_g;break;case"wheel":nt=Bg;break;case"copy":case"cut":case"paste":nt=Ag;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":nt=_f}var dt=(i&4)!==0,vn=!dt&&n==="scroll",ge=dt?Ne!==null?Ne+"Capture":null:Ne;dt=[];for(var te=Me,ve;te!==null;){ve=te;var Ge=ve.stateNode;if(ve.tag===5&&Ge!==null&&(ve=Ge,ge!==null&&(Ge=It(te,ge),Ge!=null&&dt.push(no(te,Ge,ve)))),vn)break;te=te.return}0<dt.length&&(Ne=new nt(Ne,ct,null,o,Ue),ke.push({event:Ne,listeners:dt}))}}if((i&7)===0){e:{if(Ne=n==="mouseover"||n==="pointerover",nt=n==="mouseout"||n==="pointerout",Ne&&o!==gt&&(ct=o.relatedTarget||o.fromElement)&&(hs(ct)||ct[ur]))break e;if((nt||Ne)&&(Ne=Ue.window===Ue?Ue:(Ne=Ue.ownerDocument)?Ne.defaultView||Ne.parentWindow:window,nt?(ct=o.relatedTarget||o.toElement,nt=Me,ct=ct?hs(ct):null,ct!==null&&(vn=En(ct),ct!==vn||ct.tag!==5&&ct.tag!==6)&&(ct=null)):(nt=null,ct=Me),nt!==ct)){if(dt=vf,Ge="onMouseLeave",ge="onMouseEnter",te="mouse",(n==="pointerout"||n==="pointerover")&&(dt=_f,Ge="onPointerLeave",ge="onPointerEnter",te="pointer"),vn=nt==null?Ne:Zs(nt),ve=ct==null?Ne:Zs(ct),Ne=new dt(Ge,te+"leave",nt,o,Ue),Ne.target=vn,Ne.relatedTarget=ve,Ge=null,hs(Ue)===Me&&(dt=new dt(ge,te+"enter",ct,o,Ue),dt.target=ve,dt.relatedTarget=vn,Ge=dt),vn=Ge,nt&&ct)t:{for(dt=nt,ge=ct,te=0,ve=dt;ve;ve=Gs(ve))te++;for(ve=0,Ge=ge;Ge;Ge=Gs(Ge))ve++;for(;0<te-ve;)dt=Gs(dt),te--;for(;0<ve-te;)ge=Gs(ge),ve--;for(;te--;){if(dt===ge||ge!==null&&dt===ge.alternate)break t;dt=Gs(dt),ge=Gs(ge)}dt=null}else dt=null;nt!==null&&jf(ke,Ne,nt,dt,!1),ct!==null&&vn!==null&&jf(ke,vn,ct,dt,!0)}}e:{if(Ne=Me?Zs(Me):window,nt=Ne.nodeName&&Ne.nodeName.toLowerCase(),nt==="select"||nt==="input"&&Ne.type==="file")var pt=Xg;else if(Tf(Ne))if(Cf)pt=Kg;else{pt=qg;var yt=Yg}else(nt=Ne.nodeName)&&nt.toLowerCase()==="input"&&(Ne.type==="checkbox"||Ne.type==="radio")&&(pt=$g);if(pt&&(pt=pt(n,Me))){Af(ke,pt,o,Ue);break e}yt&&yt(n,Ne,Me),n==="focusout"&&(yt=Ne._wrapperState)&&yt.controlled&&Ne.type==="number"&&Ie(Ne,"number",Ne.value)}switch(yt=Me?Zs(Me):window,n){case"focusin":(Tf(yt)||yt.contentEditable==="true")&&(Vs=yt,tu=Me,Qa=null);break;case"focusout":Qa=tu=Vs=null;break;case"mousedown":nu=!0;break;case"contextmenu":case"mouseup":case"dragend":nu=!1,Uf(ke,o,Ue);break;case"selectionchange":if(e2)break;case"keydown":case"keyup":Uf(ke,o,Ue)}var Mt;if(Kc)e:{switch(n){case"compositionstart":var Tt="onCompositionStart";break e;case"compositionend":Tt="onCompositionEnd";break e;case"compositionupdate":Tt="onCompositionUpdate";break e}Tt=void 0}else Bs?Ef(n,o)&&(Tt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(Tt="onCompositionStart");Tt&&(yf&&o.locale!=="ko"&&(Bs||Tt!=="onCompositionStart"?Tt==="onCompositionEnd"&&Bs&&(Mt=mf()):(Fr=Ue,Zc="value"in Fr?Fr.value:Fr.textContent,Bs=!0)),yt=nl(Me,Tt),0<yt.length&&(Tt=new xf(Tt,n,null,o,Ue),ke.push({event:Tt,listeners:yt}),Mt?Tt.data=Mt:(Mt=wf(o),Mt!==null&&(Tt.data=Mt)))),(Mt=Hg?Gg(n,o):Wg(n,o))&&(Me=nl(Me,"onBeforeInput"),0<Me.length&&(Ue=new xf("onBeforeInput","beforeinput",null,o,Ue),ke.push({event:Ue,listeners:Me}),Ue.data=Mt))}Wf(ke,i)})}function no(n,i,o){return{instance:n,listener:i,currentTarget:o}}function nl(n,i){for(var o=i+"Capture",u=[];n!==null;){var f=n,M=f.stateNode;f.tag===5&&M!==null&&(f=M,M=It(n,o),M!=null&&u.unshift(no(n,M,f)),M=It(n,i),M!=null&&u.push(no(n,M,f))),n=n.return}return u}function Gs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function jf(n,i,o,u,f){for(var M=i._reactName,R=[];o!==null&&o!==u;){var G=o,J=G.alternate,Me=G.stateNode;if(J!==null&&J===u)break;G.tag===5&&Me!==null&&(G=Me,f?(J=It(o,M),J!=null&&R.unshift(no(o,J,G))):f||(J=It(o,M),J!=null&&R.push(no(o,J,G)))),o=o.return}R.length!==0&&n.push({event:i,listeners:R})}var r2=/\r\n?/g,s2=/\u0000|\uFFFD/g;function Xf(n){return(typeof n=="string"?n:""+n).replace(r2,`
`).replace(s2,"")}function il(n,i,o){if(i=Xf(i),Xf(n)!==i&&o)throw Error(t(425))}function rl(){}var lu=null,cu=null;function uu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var du=typeof setTimeout=="function"?setTimeout:void 0,a2=typeof clearTimeout=="function"?clearTimeout:void 0,Yf=typeof Promise=="function"?Promise:void 0,o2=typeof queueMicrotask=="function"?queueMicrotask:typeof Yf<"u"?function(n){return Yf.resolve(null).then(n).catch(l2)}:du;function l2(n){setTimeout(function(){throw n})}function hu(n,i){var o=i,u=0;do{var f=o.nextSibling;if(n.removeChild(o),f&&f.nodeType===8)if(o=f.data,o==="/$"){if(u===0){n.removeChild(f),Ki(i);return}u--}else o!=="$"&&o!=="$?"&&o!=="$!"||u++;o=f}while(o);Ki(i)}function Or(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function qf(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var Ws=Math.random().toString(36).slice(2),Ji="__reactFiber$"+Ws,io="__reactProps$"+Ws,ur="__reactContainer$"+Ws,fu="__reactEvents$"+Ws,c2="__reactListeners$"+Ws,u2="__reactHandles$"+Ws;function hs(n){var i=n[Ji];if(i)return i;for(var o=n.parentNode;o;){if(i=o[ur]||o[Ji]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=qf(n);n!==null;){if(o=n[Ji])return o;n=qf(n)}return i}n=o,o=n.parentNode}return null}function ro(n){return n=n[Ji]||n[ur],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Zs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function sl(n){return n[io]||null}var pu=[],js=-1;function kr(n){return{current:n}}function Jt(n){0>js||(n.current=pu[js],pu[js]=null,js--)}function qt(n,i){js++,pu[js]=n.current,n.current=i}var Br={},On=kr(Br),Qn=kr(!1),fs=Br;function Xs(n,i){var o=n.type.contextTypes;if(!o)return Br;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var f={},M;for(M in o)f[M]=i[M];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function ei(n){return n=n.childContextTypes,n!=null}function al(){Jt(Qn),Jt(On)}function $f(n,i,o){if(On.current!==Br)throw Error(t(168));qt(On,i),qt(Qn,o)}function Kf(n,i,o){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return o;u=u.getChildContext();for(var f in u)if(!(f in i))throw Error(t(108,se(n)||"Unknown",f));return q({},o,u)}function ol(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Br,fs=On.current,qt(On,n),qt(Qn,Qn.current),!0}function Jf(n,i,o){var u=n.stateNode;if(!u)throw Error(t(169));o?(n=Kf(n,i,fs),u.__reactInternalMemoizedMergedChildContext=n,Jt(Qn),Jt(On),qt(On,n)):Jt(Qn),qt(Qn,o)}var dr=null,ll=!1,mu=!1;function Qf(n){dr===null?dr=[n]:dr.push(n)}function d2(n){ll=!0,Qf(n)}function Vr(){if(!mu&&dr!==null){mu=!0;var n=0,i=Ht;try{var o=dr;for(Ht=1;n<o.length;n++){var u=o[n];do u=u(!0);while(u!==null)}dr=null,ll=!1}catch(f){throw dr!==null&&(dr=dr.slice(n+1)),xe(lt,Vr),f}finally{Ht=i,mu=!1}}return null}var Ys=[],qs=0,cl=null,ul=0,Si=[],Ei=0,ps=null,hr=1,fr="";function ms(n,i){Ys[qs++]=ul,Ys[qs++]=cl,cl=n,ul=i}function e0(n,i,o){Si[Ei++]=hr,Si[Ei++]=fr,Si[Ei++]=ps,ps=n;var u=hr;n=fr;var f=32-vt(u)-1;u&=~(1<<f),o+=1;var M=32-vt(i)+f;if(30<M){var R=f-f%5;M=(u&(1<<R)-1).toString(32),u>>=R,f-=R,hr=1<<32-vt(i)+f|o<<f|u,fr=M+n}else hr=1<<M|o<<f|u,fr=n}function gu(n){n.return!==null&&(ms(n,1),e0(n,1,0))}function vu(n){for(;n===cl;)cl=Ys[--qs],Ys[qs]=null,ul=Ys[--qs],Ys[qs]=null;for(;n===ps;)ps=Si[--Ei],Si[Ei]=null,fr=Si[--Ei],Si[Ei]=null,hr=Si[--Ei],Si[Ei]=null}var hi=null,fi=null,tn=!1,zi=null;function t0(n,i){var o=Ci(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function n0(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,hi=n,fi=Or(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,hi=n,fi=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=ps!==null?{id:hr,overflow:fr}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=Ci(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,hi=n,fi=null,!0):!1;default:return!1}}function xu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function _u(n){if(tn){var i=fi;if(i){var o=i;if(!n0(n,i)){if(xu(n))throw Error(t(418));i=Or(o.nextSibling);var u=hi;i&&n0(n,i)?t0(u,o):(n.flags=n.flags&-4097|2,tn=!1,hi=n)}}else{if(xu(n))throw Error(t(418));n.flags=n.flags&-4097|2,tn=!1,hi=n}}}function i0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;hi=n}function dl(n){if(n!==hi)return!1;if(!tn)return i0(n),tn=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!uu(n.type,n.memoizedProps)),i&&(i=fi)){if(xu(n))throw r0(),Error(t(418));for(;i;)t0(n,i),i=Or(i.nextSibling)}if(i0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){fi=Or(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}fi=null}}else fi=hi?Or(n.stateNode.nextSibling):null;return!0}function r0(){for(var n=fi;n;)n=Or(n.nextSibling)}function $s(){fi=hi=null,tn=!1}function yu(n){zi===null?zi=[n]:zi.push(n)}var h2=C.ReactCurrentBatchConfig;function so(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var u=o.stateNode}if(!u)throw Error(t(147,n));var f=u,M=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===M?i.ref:(i=function(R){var G=f.refs;R===null?delete G[M]:G[M]=R},i._stringRef=M,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function hl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function s0(n){var i=n._init;return i(n._payload)}function a0(n){function i(ge,te){if(n){var ve=ge.deletions;ve===null?(ge.deletions=[te],ge.flags|=16):ve.push(te)}}function o(ge,te){if(!n)return null;for(;te!==null;)i(ge,te),te=te.sibling;return null}function u(ge,te){for(ge=new Map;te!==null;)te.key!==null?ge.set(te.key,te):ge.set(te.index,te),te=te.sibling;return ge}function f(ge,te){return ge=qr(ge,te),ge.index=0,ge.sibling=null,ge}function M(ge,te,ve){return ge.index=ve,n?(ve=ge.alternate,ve!==null?(ve=ve.index,ve<te?(ge.flags|=2,te):ve):(ge.flags|=2,te)):(ge.flags|=1048576,te)}function R(ge){return n&&ge.alternate===null&&(ge.flags|=2),ge}function G(ge,te,ve,Ge){return te===null||te.tag!==6?(te=dd(ve,ge.mode,Ge),te.return=ge,te):(te=f(te,ve),te.return=ge,te)}function J(ge,te,ve,Ge){var pt=ve.type;return pt===z?Ue(ge,te,ve.props.children,Ge,ve.key):te!==null&&(te.elementType===pt||typeof pt=="object"&&pt!==null&&pt.$$typeof===ne&&s0(pt)===te.type)?(Ge=f(te,ve.props),Ge.ref=so(ge,te,ve),Ge.return=ge,Ge):(Ge=Fl(ve.type,ve.key,ve.props,null,ge.mode,Ge),Ge.ref=so(ge,te,ve),Ge.return=ge,Ge)}function Me(ge,te,ve,Ge){return te===null||te.tag!==4||te.stateNode.containerInfo!==ve.containerInfo||te.stateNode.implementation!==ve.implementation?(te=hd(ve,ge.mode,Ge),te.return=ge,te):(te=f(te,ve.children||[]),te.return=ge,te)}function Ue(ge,te,ve,Ge,pt){return te===null||te.tag!==7?(te=Es(ve,ge.mode,Ge,pt),te.return=ge,te):(te=f(te,ve),te.return=ge,te)}function ke(ge,te,ve){if(typeof te=="string"&&te!==""||typeof te=="number")return te=dd(""+te,ge.mode,ve),te.return=ge,te;if(typeof te=="object"&&te!==null){switch(te.$$typeof){case W:return ve=Fl(te.type,te.key,te.props,null,ge.mode,ve),ve.ref=so(ge,null,te),ve.return=ge,ve;case I:return te=hd(te,ge.mode,ve),te.return=ge,te;case ne:var Ge=te._init;return ke(ge,Ge(te._payload),ve)}if(Ae(te)||de(te))return te=Es(te,ge.mode,ve,null),te.return=ge,te;hl(ge,te)}return null}function Ne(ge,te,ve,Ge){var pt=te!==null?te.key:null;if(typeof ve=="string"&&ve!==""||typeof ve=="number")return pt!==null?null:G(ge,te,""+ve,Ge);if(typeof ve=="object"&&ve!==null){switch(ve.$$typeof){case W:return ve.key===pt?J(ge,te,ve,Ge):null;case I:return ve.key===pt?Me(ge,te,ve,Ge):null;case ne:return pt=ve._init,Ne(ge,te,pt(ve._payload),Ge)}if(Ae(ve)||de(ve))return pt!==null?null:Ue(ge,te,ve,Ge,null);hl(ge,ve)}return null}function nt(ge,te,ve,Ge,pt){if(typeof Ge=="string"&&Ge!==""||typeof Ge=="number")return ge=ge.get(ve)||null,G(te,ge,""+Ge,pt);if(typeof Ge=="object"&&Ge!==null){switch(Ge.$$typeof){case W:return ge=ge.get(Ge.key===null?ve:Ge.key)||null,J(te,ge,Ge,pt);case I:return ge=ge.get(Ge.key===null?ve:Ge.key)||null,Me(te,ge,Ge,pt);case ne:var yt=Ge._init;return nt(ge,te,ve,yt(Ge._payload),pt)}if(Ae(Ge)||de(Ge))return ge=ge.get(ve)||null,Ue(te,ge,Ge,pt,null);hl(te,Ge)}return null}function ct(ge,te,ve,Ge){for(var pt=null,yt=null,Mt=te,Tt=te=0,Dn=null;Mt!==null&&Tt<ve.length;Tt++){Mt.index>Tt?(Dn=Mt,Mt=null):Dn=Mt.sibling;var Gt=Ne(ge,Mt,ve[Tt],Ge);if(Gt===null){Mt===null&&(Mt=Dn);break}n&&Mt&&Gt.alternate===null&&i(ge,Mt),te=M(Gt,te,Tt),yt===null?pt=Gt:yt.sibling=Gt,yt=Gt,Mt=Dn}if(Tt===ve.length)return o(ge,Mt),tn&&ms(ge,Tt),pt;if(Mt===null){for(;Tt<ve.length;Tt++)Mt=ke(ge,ve[Tt],Ge),Mt!==null&&(te=M(Mt,te,Tt),yt===null?pt=Mt:yt.sibling=Mt,yt=Mt);return tn&&ms(ge,Tt),pt}for(Mt=u(ge,Mt);Tt<ve.length;Tt++)Dn=nt(Mt,ge,Tt,ve[Tt],Ge),Dn!==null&&(n&&Dn.alternate!==null&&Mt.delete(Dn.key===null?Tt:Dn.key),te=M(Dn,te,Tt),yt===null?pt=Dn:yt.sibling=Dn,yt=Dn);return n&&Mt.forEach(function($r){return i(ge,$r)}),tn&&ms(ge,Tt),pt}function dt(ge,te,ve,Ge){var pt=de(ve);if(typeof pt!="function")throw Error(t(150));if(ve=pt.call(ve),ve==null)throw Error(t(151));for(var yt=pt=null,Mt=te,Tt=te=0,Dn=null,Gt=ve.next();Mt!==null&&!Gt.done;Tt++,Gt=ve.next()){Mt.index>Tt?(Dn=Mt,Mt=null):Dn=Mt.sibling;var $r=Ne(ge,Mt,Gt.value,Ge);if($r===null){Mt===null&&(Mt=Dn);break}n&&Mt&&$r.alternate===null&&i(ge,Mt),te=M($r,te,Tt),yt===null?pt=$r:yt.sibling=$r,yt=$r,Mt=Dn}if(Gt.done)return o(ge,Mt),tn&&ms(ge,Tt),pt;if(Mt===null){for(;!Gt.done;Tt++,Gt=ve.next())Gt=ke(ge,Gt.value,Ge),Gt!==null&&(te=M(Gt,te,Tt),yt===null?pt=Gt:yt.sibling=Gt,yt=Gt);return tn&&ms(ge,Tt),pt}for(Mt=u(ge,Mt);!Gt.done;Tt++,Gt=ve.next())Gt=nt(Mt,ge,Tt,Gt.value,Ge),Gt!==null&&(n&&Gt.alternate!==null&&Mt.delete(Gt.key===null?Tt:Gt.key),te=M(Gt,te,Tt),yt===null?pt=Gt:yt.sibling=Gt,yt=Gt);return n&&Mt.forEach(function(Z2){return i(ge,Z2)}),tn&&ms(ge,Tt),pt}function vn(ge,te,ve,Ge){if(typeof ve=="object"&&ve!==null&&ve.type===z&&ve.key===null&&(ve=ve.props.children),typeof ve=="object"&&ve!==null){switch(ve.$$typeof){case W:e:{for(var pt=ve.key,yt=te;yt!==null;){if(yt.key===pt){if(pt=ve.type,pt===z){if(yt.tag===7){o(ge,yt.sibling),te=f(yt,ve.props.children),te.return=ge,ge=te;break e}}else if(yt.elementType===pt||typeof pt=="object"&&pt!==null&&pt.$$typeof===ne&&s0(pt)===yt.type){o(ge,yt.sibling),te=f(yt,ve.props),te.ref=so(ge,yt,ve),te.return=ge,ge=te;break e}o(ge,yt);break}else i(ge,yt);yt=yt.sibling}ve.type===z?(te=Es(ve.props.children,ge.mode,Ge,ve.key),te.return=ge,ge=te):(Ge=Fl(ve.type,ve.key,ve.props,null,ge.mode,Ge),Ge.ref=so(ge,te,ve),Ge.return=ge,ge=Ge)}return R(ge);case I:e:{for(yt=ve.key;te!==null;){if(te.key===yt)if(te.tag===4&&te.stateNode.containerInfo===ve.containerInfo&&te.stateNode.implementation===ve.implementation){o(ge,te.sibling),te=f(te,ve.children||[]),te.return=ge,ge=te;break e}else{o(ge,te);break}else i(ge,te);te=te.sibling}te=hd(ve,ge.mode,Ge),te.return=ge,ge=te}return R(ge);case ne:return yt=ve._init,vn(ge,te,yt(ve._payload),Ge)}if(Ae(ve))return ct(ge,te,ve,Ge);if(de(ve))return dt(ge,te,ve,Ge);hl(ge,ve)}return typeof ve=="string"&&ve!==""||typeof ve=="number"?(ve=""+ve,te!==null&&te.tag===6?(o(ge,te.sibling),te=f(te,ve),te.return=ge,ge=te):(o(ge,te),te=dd(ve,ge.mode,Ge),te.return=ge,ge=te),R(ge)):o(ge,te)}return vn}var Ks=a0(!0),o0=a0(!1),fl=kr(null),pl=null,Js=null,Mu=null;function Su(){Mu=Js=pl=null}function Eu(n){var i=fl.current;Jt(fl),n._currentValue=i}function wu(n,i,o){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===o)break;n=n.return}}function Qs(n,i){pl=n,Mu=Js=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(ti=!0),n.firstContext=null)}function wi(n){var i=n._currentValue;if(Mu!==n)if(n={context:n,memoizedValue:i,next:null},Js===null){if(pl===null)throw Error(t(308));Js=n,pl.dependencies={lanes:0,firstContext:n}}else Js=Js.next=n;return i}var gs=null;function Tu(n){gs===null?gs=[n]:gs.push(n)}function l0(n,i,o,u){var f=i.interleaved;return f===null?(o.next=o,Tu(i)):(o.next=f.next,f.next=o),i.interleaved=o,pr(n,u)}function pr(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var Hr=!1;function Au(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function c0(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function mr(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Gr(n,i,o){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Bt&2)!==0){var f=u.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),u.pending=i,pr(n,o)}return f=u.interleaved,f===null?(i.next=i,Tu(u)):(i.next=f.next,f.next=i),u.interleaved=i,pr(n,o)}function ml(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,ar(n,o)}}function u0(n,i){var o=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,o===u)){var f=null,M=null;if(o=o.firstBaseUpdate,o!==null){do{var R={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};M===null?f=M=R:M=M.next=R,o=o.next}while(o!==null);M===null?f=M=i:M=M.next=i}else f=M=i;o={baseState:u.baseState,firstBaseUpdate:f,lastBaseUpdate:M,shared:u.shared,effects:u.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function gl(n,i,o,u){var f=n.updateQueue;Hr=!1;var M=f.firstBaseUpdate,R=f.lastBaseUpdate,G=f.shared.pending;if(G!==null){f.shared.pending=null;var J=G,Me=J.next;J.next=null,R===null?M=Me:R.next=Me,R=J;var Ue=n.alternate;Ue!==null&&(Ue=Ue.updateQueue,G=Ue.lastBaseUpdate,G!==R&&(G===null?Ue.firstBaseUpdate=Me:G.next=Me,Ue.lastBaseUpdate=J))}if(M!==null){var ke=f.baseState;R=0,Ue=Me=J=null,G=M;do{var Ne=G.lane,nt=G.eventTime;if((u&Ne)===Ne){Ue!==null&&(Ue=Ue.next={eventTime:nt,lane:0,tag:G.tag,payload:G.payload,callback:G.callback,next:null});e:{var ct=n,dt=G;switch(Ne=i,nt=o,dt.tag){case 1:if(ct=dt.payload,typeof ct=="function"){ke=ct.call(nt,ke,Ne);break e}ke=ct;break e;case 3:ct.flags=ct.flags&-65537|128;case 0:if(ct=dt.payload,Ne=typeof ct=="function"?ct.call(nt,ke,Ne):ct,Ne==null)break e;ke=q({},ke,Ne);break e;case 2:Hr=!0}}G.callback!==null&&G.lane!==0&&(n.flags|=64,Ne=f.effects,Ne===null?f.effects=[G]:Ne.push(G))}else nt={eventTime:nt,lane:Ne,tag:G.tag,payload:G.payload,callback:G.callback,next:null},Ue===null?(Me=Ue=nt,J=ke):Ue=Ue.next=nt,R|=Ne;if(G=G.next,G===null){if(G=f.shared.pending,G===null)break;Ne=G,G=Ne.next,Ne.next=null,f.lastBaseUpdate=Ne,f.shared.pending=null}}while(!0);if(Ue===null&&(J=ke),f.baseState=J,f.firstBaseUpdate=Me,f.lastBaseUpdate=Ue,i=f.shared.interleaved,i!==null){f=i;do R|=f.lane,f=f.next;while(f!==i)}else M===null&&(f.shared.lanes=0);_s|=R,n.lanes=R,n.memoizedState=ke}}function d0(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],f=u.callback;if(f!==null){if(u.callback=null,u=o,typeof f!="function")throw Error(t(191,f));f.call(u)}}}var ao={},Qi=kr(ao),oo=kr(ao),lo=kr(ao);function vs(n){if(n===ao)throw Error(t(174));return n}function Cu(n,i){switch(qt(lo,i),qt(oo,n),qt(Qi,ao),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Fe(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Fe(i,n)}Jt(Qi),qt(Qi,i)}function ea(){Jt(Qi),Jt(oo),Jt(lo)}function h0(n){vs(lo.current);var i=vs(Qi.current),o=Fe(i,n.type);i!==o&&(qt(oo,n),qt(Qi,o))}function bu(n){oo.current===n&&(Jt(Qi),Jt(oo))}var sn=kr(0);function vl(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Ru=[];function Pu(){for(var n=0;n<Ru.length;n++)Ru[n]._workInProgressVersionPrimary=null;Ru.length=0}var xl=C.ReactCurrentDispatcher,Lu=C.ReactCurrentBatchConfig,xs=0,an=null,Tn=null,Pn=null,_l=!1,co=!1,uo=0,f2=0;function kn(){throw Error(t(321))}function Du(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!Fi(n[o],i[o]))return!1;return!0}function Iu(n,i,o,u,f,M){if(xs=M,an=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,xl.current=n===null||n.memoizedState===null?v2:x2,n=o(u,f),co){M=0;do{if(co=!1,uo=0,25<=M)throw Error(t(301));M+=1,Pn=Tn=null,i.updateQueue=null,xl.current=_2,n=o(u,f)}while(co)}if(xl.current=Sl,i=Tn!==null&&Tn.next!==null,xs=0,Pn=Tn=an=null,_l=!1,i)throw Error(t(300));return n}function Nu(){var n=uo!==0;return uo=0,n}function er(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Pn===null?an.memoizedState=Pn=n:Pn=Pn.next=n,Pn}function Ti(){if(Tn===null){var n=an.alternate;n=n!==null?n.memoizedState:null}else n=Tn.next;var i=Pn===null?an.memoizedState:Pn.next;if(i!==null)Pn=i,Tn=n;else{if(n===null)throw Error(t(310));Tn=n,n={memoizedState:Tn.memoizedState,baseState:Tn.baseState,baseQueue:Tn.baseQueue,queue:Tn.queue,next:null},Pn===null?an.memoizedState=Pn=n:Pn=Pn.next=n}return Pn}function ho(n,i){return typeof i=="function"?i(n):i}function Uu(n){var i=Ti(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=Tn,f=u.baseQueue,M=o.pending;if(M!==null){if(f!==null){var R=f.next;f.next=M.next,M.next=R}u.baseQueue=f=M,o.pending=null}if(f!==null){M=f.next,u=u.baseState;var G=R=null,J=null,Me=M;do{var Ue=Me.lane;if((xs&Ue)===Ue)J!==null&&(J=J.next={lane:0,action:Me.action,hasEagerState:Me.hasEagerState,eagerState:Me.eagerState,next:null}),u=Me.hasEagerState?Me.eagerState:n(u,Me.action);else{var ke={lane:Ue,action:Me.action,hasEagerState:Me.hasEagerState,eagerState:Me.eagerState,next:null};J===null?(G=J=ke,R=u):J=J.next=ke,an.lanes|=Ue,_s|=Ue}Me=Me.next}while(Me!==null&&Me!==M);J===null?R=u:J.next=G,Fi(u,i.memoizedState)||(ti=!0),i.memoizedState=u,i.baseState=R,i.baseQueue=J,o.lastRenderedState=u}if(n=o.interleaved,n!==null){f=n;do M=f.lane,an.lanes|=M,_s|=M,f=f.next;while(f!==n)}else f===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function Fu(n){var i=Ti(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=o.dispatch,f=o.pending,M=i.memoizedState;if(f!==null){o.pending=null;var R=f=f.next;do M=n(M,R.action),R=R.next;while(R!==f);Fi(M,i.memoizedState)||(ti=!0),i.memoizedState=M,i.baseQueue===null&&(i.baseState=M),o.lastRenderedState=M}return[M,u]}function f0(){}function p0(n,i){var o=an,u=Ti(),f=i(),M=!Fi(u.memoizedState,f);if(M&&(u.memoizedState=f,ti=!0),u=u.queue,zu(v0.bind(null,o,u,n),[n]),u.getSnapshot!==i||M||Pn!==null&&Pn.memoizedState.tag&1){if(o.flags|=2048,fo(9,g0.bind(null,o,u,f,i),void 0,null),Ln===null)throw Error(t(349));(xs&30)!==0||m0(o,i,f)}return f}function m0(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=an.updateQueue,i===null?(i={lastEffect:null,stores:null},an.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function g0(n,i,o,u){i.value=o,i.getSnapshot=u,x0(i)&&_0(n)}function v0(n,i,o){return o(function(){x0(i)&&_0(n)})}function x0(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!Fi(n,o)}catch{return!0}}function _0(n){var i=pr(n,1);i!==null&&Vi(i,n,1,-1)}function y0(n){var i=er();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ho,lastRenderedState:n},i.queue=n,n=n.dispatch=g2.bind(null,an,n),[i.memoizedState,n]}function fo(n,i,o,u){return n={tag:n,create:i,destroy:o,deps:u,next:null},i=an.updateQueue,i===null?(i={lastEffect:null,stores:null},an.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(u=o.next,o.next=n,n.next=u,i.lastEffect=n)),n}function M0(){return Ti().memoizedState}function yl(n,i,o,u){var f=er();an.flags|=n,f.memoizedState=fo(1|i,o,void 0,u===void 0?null:u)}function Ml(n,i,o,u){var f=Ti();u=u===void 0?null:u;var M=void 0;if(Tn!==null){var R=Tn.memoizedState;if(M=R.destroy,u!==null&&Du(u,R.deps)){f.memoizedState=fo(i,o,M,u);return}}an.flags|=n,f.memoizedState=fo(1|i,o,M,u)}function S0(n,i){return yl(8390656,8,n,i)}function zu(n,i){return Ml(2048,8,n,i)}function E0(n,i){return Ml(4,2,n,i)}function w0(n,i){return Ml(4,4,n,i)}function T0(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function A0(n,i,o){return o=o!=null?o.concat([n]):null,Ml(4,4,T0.bind(null,i,n),o)}function Ou(){}function C0(n,i){var o=Ti();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&Du(i,u[1])?u[0]:(o.memoizedState=[n,i],n)}function b0(n,i){var o=Ti();i=i===void 0?null:i;var u=o.memoizedState;return u!==null&&i!==null&&Du(i,u[1])?u[0]:(n=n(),o.memoizedState=[n,i],n)}function R0(n,i,o){return(xs&21)===0?(n.baseState&&(n.baseState=!1,ti=!0),n.memoizedState=o):(Fi(o,i)||(o=Wt(),an.lanes|=o,_s|=o,n.baseState=!0),i)}function p2(n,i){var o=Ht;Ht=o!==0&&4>o?o:4,n(!0);var u=Lu.transition;Lu.transition={};try{n(!1),i()}finally{Ht=o,Lu.transition=u}}function P0(){return Ti().memoizedState}function m2(n,i,o){var u=Xr(n);if(o={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null},L0(n))D0(i,o);else if(o=l0(n,i,o,u),o!==null){var f=Xn();Vi(o,n,u,f),I0(o,i,u)}}function g2(n,i,o){var u=Xr(n),f={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null};if(L0(n))D0(i,f);else{var M=n.alternate;if(n.lanes===0&&(M===null||M.lanes===0)&&(M=i.lastRenderedReducer,M!==null))try{var R=i.lastRenderedState,G=M(R,o);if(f.hasEagerState=!0,f.eagerState=G,Fi(G,R)){var J=i.interleaved;J===null?(f.next=f,Tu(i)):(f.next=J.next,J.next=f),i.interleaved=f;return}}catch{}finally{}o=l0(n,i,f,u),o!==null&&(f=Xn(),Vi(o,n,u,f),I0(o,i,u))}}function L0(n){var i=n.alternate;return n===an||i!==null&&i===an}function D0(n,i){co=_l=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function I0(n,i,o){if((o&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,o|=u,i.lanes=o,ar(n,o)}}var Sl={readContext:wi,useCallback:kn,useContext:kn,useEffect:kn,useImperativeHandle:kn,useInsertionEffect:kn,useLayoutEffect:kn,useMemo:kn,useReducer:kn,useRef:kn,useState:kn,useDebugValue:kn,useDeferredValue:kn,useTransition:kn,useMutableSource:kn,useSyncExternalStore:kn,useId:kn,unstable_isNewReconciler:!1},v2={readContext:wi,useCallback:function(n,i){return er().memoizedState=[n,i===void 0?null:i],n},useContext:wi,useEffect:S0,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,yl(4194308,4,T0.bind(null,i,n),o)},useLayoutEffect:function(n,i){return yl(4194308,4,n,i)},useInsertionEffect:function(n,i){return yl(4,2,n,i)},useMemo:function(n,i){var o=er();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var u=er();return i=o!==void 0?o(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=m2.bind(null,an,n),[u.memoizedState,n]},useRef:function(n){var i=er();return n={current:n},i.memoizedState=n},useState:y0,useDebugValue:Ou,useDeferredValue:function(n){return er().memoizedState=n},useTransition:function(){var n=y0(!1),i=n[0];return n=p2.bind(null,n[1]),er().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var u=an,f=er();if(tn){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),Ln===null)throw Error(t(349));(xs&30)!==0||m0(u,i,o)}f.memoizedState=o;var M={value:o,getSnapshot:i};return f.queue=M,S0(v0.bind(null,u,M,n),[n]),u.flags|=2048,fo(9,g0.bind(null,u,M,o,i),void 0,null),o},useId:function(){var n=er(),i=Ln.identifierPrefix;if(tn){var o=fr,u=hr;o=(u&~(1<<32-vt(u)-1)).toString(32)+o,i=":"+i+"R"+o,o=uo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=f2++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},x2={readContext:wi,useCallback:C0,useContext:wi,useEffect:zu,useImperativeHandle:A0,useInsertionEffect:E0,useLayoutEffect:w0,useMemo:b0,useReducer:Uu,useRef:M0,useState:function(){return Uu(ho)},useDebugValue:Ou,useDeferredValue:function(n){var i=Ti();return R0(i,Tn.memoizedState,n)},useTransition:function(){var n=Uu(ho)[0],i=Ti().memoizedState;return[n,i]},useMutableSource:f0,useSyncExternalStore:p0,useId:P0,unstable_isNewReconciler:!1},_2={readContext:wi,useCallback:C0,useContext:wi,useEffect:zu,useImperativeHandle:A0,useInsertionEffect:E0,useLayoutEffect:w0,useMemo:b0,useReducer:Fu,useRef:M0,useState:function(){return Fu(ho)},useDebugValue:Ou,useDeferredValue:function(n){var i=Ti();return Tn===null?i.memoizedState=n:R0(i,Tn.memoizedState,n)},useTransition:function(){var n=Fu(ho)[0],i=Ti().memoizedState;return[n,i]},useMutableSource:f0,useSyncExternalStore:p0,useId:P0,unstable_isNewReconciler:!1};function Oi(n,i){if(n&&n.defaultProps){i=q({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function ku(n,i,o,u){i=n.memoizedState,o=o(u,i),o=o==null?i:q({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var El={isMounted:function(n){return(n=n._reactInternals)?En(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var u=Xn(),f=Xr(n),M=mr(u,f);M.payload=i,o!=null&&(M.callback=o),i=Gr(n,M,f),i!==null&&(Vi(i,n,f,u),ml(i,n,f))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var u=Xn(),f=Xr(n),M=mr(u,f);M.tag=1,M.payload=i,o!=null&&(M.callback=o),i=Gr(n,M,f),i!==null&&(Vi(i,n,f,u),ml(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Xn(),u=Xr(n),f=mr(o,u);f.tag=2,i!=null&&(f.callback=i),i=Gr(n,f,u),i!==null&&(Vi(i,n,u,o),ml(i,n,u))}};function N0(n,i,o,u,f,M,R){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,M,R):i.prototype&&i.prototype.isPureReactComponent?!Ja(o,u)||!Ja(f,M):!0}function U0(n,i,o){var u=!1,f=Br,M=i.contextType;return typeof M=="object"&&M!==null?M=wi(M):(f=ei(i)?fs:On.current,u=i.contextTypes,M=(u=u!=null)?Xs(n,f):Br),i=new i(o,M),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=El,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=M),i}function F0(n,i,o,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,u),i.state!==n&&El.enqueueReplaceState(i,i.state,null)}function Bu(n,i,o,u){var f=n.stateNode;f.props=o,f.state=n.memoizedState,f.refs={},Au(n);var M=i.contextType;typeof M=="object"&&M!==null?f.context=wi(M):(M=ei(i)?fs:On.current,f.context=Xs(n,M)),f.state=n.memoizedState,M=i.getDerivedStateFromProps,typeof M=="function"&&(ku(n,i,M,o),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&El.enqueueReplaceState(f,f.state,null),gl(n,o,f,u),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function ta(n,i){try{var o="",u=i;do o+=ie(u),u=u.return;while(u);var f=o}catch(M){f=`
Error generating stack: `+M.message+`
`+M.stack}return{value:n,source:i,stack:f,digest:null}}function Vu(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function Hu(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var y2=typeof WeakMap=="function"?WeakMap:Map;function z0(n,i,o){o=mr(-1,o),o.tag=3,o.payload={element:null};var u=i.value;return o.callback=function(){Pl||(Pl=!0,id=u),Hu(n,i)},o}function O0(n,i,o){o=mr(-1,o),o.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var f=i.value;o.payload=function(){return u(f)},o.callback=function(){Hu(n,i)}}var M=n.stateNode;return M!==null&&typeof M.componentDidCatch=="function"&&(o.callback=function(){Hu(n,i),typeof u!="function"&&(Zr===null?Zr=new Set([this]):Zr.add(this));var R=i.stack;this.componentDidCatch(i.value,{componentStack:R!==null?R:""})}),o}function k0(n,i,o){var u=n.pingCache;if(u===null){u=n.pingCache=new y2;var f=new Set;u.set(i,f)}else f=u.get(i),f===void 0&&(f=new Set,u.set(i,f));f.has(o)||(f.add(o),n=N2.bind(null,n,i,o),i.then(n,n))}function B0(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function V0(n,i,o,u,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=mr(-1,1),i.tag=2,Gr(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var M2=C.ReactCurrentOwner,ti=!1;function jn(n,i,o,u){i.child=n===null?o0(i,null,o,u):Ks(i,n.child,o,u)}function H0(n,i,o,u,f){o=o.render;var M=i.ref;return Qs(i,f),u=Iu(n,i,o,u,M,f),o=Nu(),n!==null&&!ti?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,gr(n,i,f)):(tn&&o&&gu(i),i.flags|=1,jn(n,i,u,f),i.child)}function G0(n,i,o,u,f){if(n===null){var M=o.type;return typeof M=="function"&&!ud(M)&&M.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=M,W0(n,i,M,u,f)):(n=Fl(o.type,null,u,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(M=n.child,(n.lanes&f)===0){var R=M.memoizedProps;if(o=o.compare,o=o!==null?o:Ja,o(R,u)&&n.ref===i.ref)return gr(n,i,f)}return i.flags|=1,n=qr(M,u),n.ref=i.ref,n.return=i,i.child=n}function W0(n,i,o,u,f){if(n!==null){var M=n.memoizedProps;if(Ja(M,u)&&n.ref===i.ref)if(ti=!1,i.pendingProps=u=M,(n.lanes&f)!==0)(n.flags&131072)!==0&&(ti=!0);else return i.lanes=n.lanes,gr(n,i,f)}return Gu(n,i,o,u,f)}function Z0(n,i,o){var u=i.pendingProps,f=u.children,M=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},qt(ia,pi),pi|=o;else{if((o&1073741824)===0)return n=M!==null?M.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,qt(ia,pi),pi|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=M!==null?M.baseLanes:o,qt(ia,pi),pi|=u}else M!==null?(u=M.baseLanes|o,i.memoizedState=null):u=o,qt(ia,pi),pi|=u;return jn(n,i,f,o),i.child}function j0(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function Gu(n,i,o,u,f){var M=ei(o)?fs:On.current;return M=Xs(i,M),Qs(i,f),o=Iu(n,i,o,u,M,f),u=Nu(),n!==null&&!ti?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,gr(n,i,f)):(tn&&u&&gu(i),i.flags|=1,jn(n,i,o,f),i.child)}function X0(n,i,o,u,f){if(ei(o)){var M=!0;ol(i)}else M=!1;if(Qs(i,f),i.stateNode===null)Tl(n,i),U0(i,o,u),Bu(i,o,u,f),u=!0;else if(n===null){var R=i.stateNode,G=i.memoizedProps;R.props=G;var J=R.context,Me=o.contextType;typeof Me=="object"&&Me!==null?Me=wi(Me):(Me=ei(o)?fs:On.current,Me=Xs(i,Me));var Ue=o.getDerivedStateFromProps,ke=typeof Ue=="function"||typeof R.getSnapshotBeforeUpdate=="function";ke||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(G!==u||J!==Me)&&F0(i,R,u,Me),Hr=!1;var Ne=i.memoizedState;R.state=Ne,gl(i,u,R,f),J=i.memoizedState,G!==u||Ne!==J||Qn.current||Hr?(typeof Ue=="function"&&(ku(i,o,Ue,u),J=i.memoizedState),(G=Hr||N0(i,o,G,u,Ne,J,Me))?(ke||typeof R.UNSAFE_componentWillMount!="function"&&typeof R.componentWillMount!="function"||(typeof R.componentWillMount=="function"&&R.componentWillMount(),typeof R.UNSAFE_componentWillMount=="function"&&R.UNSAFE_componentWillMount()),typeof R.componentDidMount=="function"&&(i.flags|=4194308)):(typeof R.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=J),R.props=u,R.state=J,R.context=Me,u=G):(typeof R.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{R=i.stateNode,c0(n,i),G=i.memoizedProps,Me=i.type===i.elementType?G:Oi(i.type,G),R.props=Me,ke=i.pendingProps,Ne=R.context,J=o.contextType,typeof J=="object"&&J!==null?J=wi(J):(J=ei(o)?fs:On.current,J=Xs(i,J));var nt=o.getDerivedStateFromProps;(Ue=typeof nt=="function"||typeof R.getSnapshotBeforeUpdate=="function")||typeof R.UNSAFE_componentWillReceiveProps!="function"&&typeof R.componentWillReceiveProps!="function"||(G!==ke||Ne!==J)&&F0(i,R,u,J),Hr=!1,Ne=i.memoizedState,R.state=Ne,gl(i,u,R,f);var ct=i.memoizedState;G!==ke||Ne!==ct||Qn.current||Hr?(typeof nt=="function"&&(ku(i,o,nt,u),ct=i.memoizedState),(Me=Hr||N0(i,o,Me,u,Ne,ct,J)||!1)?(Ue||typeof R.UNSAFE_componentWillUpdate!="function"&&typeof R.componentWillUpdate!="function"||(typeof R.componentWillUpdate=="function"&&R.componentWillUpdate(u,ct,J),typeof R.UNSAFE_componentWillUpdate=="function"&&R.UNSAFE_componentWillUpdate(u,ct,J)),typeof R.componentDidUpdate=="function"&&(i.flags|=4),typeof R.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof R.componentDidUpdate!="function"||G===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=ct),R.props=u,R.state=ct,R.context=J,u=Me):(typeof R.componentDidUpdate!="function"||G===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=4),typeof R.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&Ne===n.memoizedState||(i.flags|=1024),u=!1)}return Wu(n,i,o,u,M,f)}function Wu(n,i,o,u,f,M){j0(n,i);var R=(i.flags&128)!==0;if(!u&&!R)return f&&Jf(i,o,!1),gr(n,i,M);u=i.stateNode,M2.current=i;var G=R&&typeof o.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&R?(i.child=Ks(i,n.child,null,M),i.child=Ks(i,null,G,M)):jn(n,i,G,M),i.memoizedState=u.state,f&&Jf(i,o,!0),i.child}function Y0(n){var i=n.stateNode;i.pendingContext?$f(n,i.pendingContext,i.pendingContext!==i.context):i.context&&$f(n,i.context,!1),Cu(n,i.containerInfo)}function q0(n,i,o,u,f){return $s(),yu(f),i.flags|=256,jn(n,i,o,u),i.child}var Zu={dehydrated:null,treeContext:null,retryLane:0};function ju(n){return{baseLanes:n,cachePool:null,transitions:null}}function $0(n,i,o){var u=i.pendingProps,f=sn.current,M=!1,R=(i.flags&128)!==0,G;if((G=R)||(G=n!==null&&n.memoizedState===null?!1:(f&2)!==0),G?(M=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),qt(sn,f&1),n===null)return _u(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(R=u.children,n=u.fallback,M?(u=i.mode,M=i.child,R={mode:"hidden",children:R},(u&1)===0&&M!==null?(M.childLanes=0,M.pendingProps=R):M=zl(R,u,0,null),n=Es(n,u,o,null),M.return=i,n.return=i,M.sibling=n,i.child=M,i.child.memoizedState=ju(o),i.memoizedState=Zu,n):Xu(i,R));if(f=n.memoizedState,f!==null&&(G=f.dehydrated,G!==null))return S2(n,i,R,u,G,f,o);if(M){M=u.fallback,R=i.mode,f=n.child,G=f.sibling;var J={mode:"hidden",children:u.children};return(R&1)===0&&i.child!==f?(u=i.child,u.childLanes=0,u.pendingProps=J,i.deletions=null):(u=qr(f,J),u.subtreeFlags=f.subtreeFlags&14680064),G!==null?M=qr(G,M):(M=Es(M,R,o,null),M.flags|=2),M.return=i,u.return=i,u.sibling=M,i.child=u,u=M,M=i.child,R=n.child.memoizedState,R=R===null?ju(o):{baseLanes:R.baseLanes|o,cachePool:null,transitions:R.transitions},M.memoizedState=R,M.childLanes=n.childLanes&~o,i.memoizedState=Zu,u}return M=n.child,n=M.sibling,u=qr(M,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=o),u.return=i,u.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=u,i.memoizedState=null,u}function Xu(n,i){return i=zl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function wl(n,i,o,u){return u!==null&&yu(u),Ks(i,n.child,null,o),n=Xu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function S2(n,i,o,u,f,M,R){if(o)return i.flags&256?(i.flags&=-257,u=Vu(Error(t(422))),wl(n,i,R,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(M=u.fallback,f=i.mode,u=zl({mode:"visible",children:u.children},f,0,null),M=Es(M,f,R,null),M.flags|=2,u.return=i,M.return=i,u.sibling=M,i.child=u,(i.mode&1)!==0&&Ks(i,n.child,null,R),i.child.memoizedState=ju(R),i.memoizedState=Zu,M);if((i.mode&1)===0)return wl(n,i,R,null);if(f.data==="$!"){if(u=f.nextSibling&&f.nextSibling.dataset,u)var G=u.dgst;return u=G,M=Error(t(419)),u=Vu(M,u,void 0),wl(n,i,R,u)}if(G=(R&n.childLanes)!==0,ti||G){if(u=Ln,u!==null){switch(R&-R){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(u.suspendedLanes|R))!==0?0:f,f!==0&&f!==M.retryLane&&(M.retryLane=f,pr(n,f),Vi(u,n,f,-1))}return cd(),u=Vu(Error(t(421))),wl(n,i,R,u)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=U2.bind(null,n),f._reactRetry=i,null):(n=M.treeContext,fi=Or(f.nextSibling),hi=i,tn=!0,zi=null,n!==null&&(Si[Ei++]=hr,Si[Ei++]=fr,Si[Ei++]=ps,hr=n.id,fr=n.overflow,ps=i),i=Xu(i,u.children),i.flags|=4096,i)}function K0(n,i,o){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),wu(n.return,i,o)}function Yu(n,i,o,u,f){var M=n.memoizedState;M===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:o,tailMode:f}:(M.isBackwards=i,M.rendering=null,M.renderingStartTime=0,M.last=u,M.tail=o,M.tailMode=f)}function J0(n,i,o){var u=i.pendingProps,f=u.revealOrder,M=u.tail;if(jn(n,i,u.children,o),u=sn.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&K0(n,o,i);else if(n.tag===19)K0(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(qt(sn,u),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(o=i.child,f=null;o!==null;)n=o.alternate,n!==null&&vl(n)===null&&(f=o),o=o.sibling;o=f,o===null?(f=i.child,i.child=null):(f=o.sibling,o.sibling=null),Yu(i,!1,f,o,M);break;case"backwards":for(o=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&vl(n)===null){i.child=f;break}n=f.sibling,f.sibling=o,o=f,f=n}Yu(i,!0,o,null,M);break;case"together":Yu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Tl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function gr(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),_s|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=qr(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=qr(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function E2(n,i,o){switch(i.tag){case 3:Y0(i),$s();break;case 5:h0(i);break;case 1:ei(i.type)&&ol(i);break;case 4:Cu(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,f=i.memoizedProps.value;qt(fl,u._currentValue),u._currentValue=f;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(qt(sn,sn.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?$0(n,i,o):(qt(sn,sn.current&1),n=gr(n,i,o),n!==null?n.sibling:null);qt(sn,sn.current&1);break;case 19:if(u=(o&i.childLanes)!==0,(n.flags&128)!==0){if(u)return J0(n,i,o);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),qt(sn,sn.current),u)break;return null;case 22:case 23:return i.lanes=0,Z0(n,i,o)}return gr(n,i,o)}var Q0,qu,ep,tp;Q0=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},qu=function(){},ep=function(n,i,o,u){var f=n.memoizedProps;if(f!==u){n=i.stateNode,vs(Qi.current);var M=null;switch(o){case"input":f=X(n,f),u=X(n,u),M=[];break;case"select":f=q({},f,{value:void 0}),u=q({},u,{value:void 0}),M=[];break;case"textarea":f=A(n,f),u=A(n,u),M=[];break;default:typeof f.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=rl)}mt(o,u);var R;o=null;for(Me in f)if(!u.hasOwnProperty(Me)&&f.hasOwnProperty(Me)&&f[Me]!=null)if(Me==="style"){var G=f[Me];for(R in G)G.hasOwnProperty(R)&&(o||(o={}),o[R]="")}else Me!=="dangerouslySetInnerHTML"&&Me!=="children"&&Me!=="suppressContentEditableWarning"&&Me!=="suppressHydrationWarning"&&Me!=="autoFocus"&&(a.hasOwnProperty(Me)?M||(M=[]):(M=M||[]).push(Me,null));for(Me in u){var J=u[Me];if(G=f!=null?f[Me]:void 0,u.hasOwnProperty(Me)&&J!==G&&(J!=null||G!=null))if(Me==="style")if(G){for(R in G)!G.hasOwnProperty(R)||J&&J.hasOwnProperty(R)||(o||(o={}),o[R]="");for(R in J)J.hasOwnProperty(R)&&G[R]!==J[R]&&(o||(o={}),o[R]=J[R])}else o||(M||(M=[]),M.push(Me,o)),o=J;else Me==="dangerouslySetInnerHTML"?(J=J?J.__html:void 0,G=G?G.__html:void 0,J!=null&&G!==J&&(M=M||[]).push(Me,J)):Me==="children"?typeof J!="string"&&typeof J!="number"||(M=M||[]).push(Me,""+J):Me!=="suppressContentEditableWarning"&&Me!=="suppressHydrationWarning"&&(a.hasOwnProperty(Me)?(J!=null&&Me==="onScroll"&&Kt("scroll",n),M||G===J||(M=[])):(M=M||[]).push(Me,J))}o&&(M=M||[]).push("style",o);var Me=M;(i.updateQueue=Me)&&(i.flags|=4)}},tp=function(n,i,o,u){o!==u&&(i.flags|=4)};function po(n,i){if(!tn)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var u=null;o!==null;)o.alternate!==null&&(u=o),o=o.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Bn(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,u=0;if(i)for(var f=n.child;f!==null;)o|=f.lanes|f.childLanes,u|=f.subtreeFlags&14680064,u|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)o|=f.lanes|f.childLanes,u|=f.subtreeFlags,u|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=u,n.childLanes=o,i}function w2(n,i,o){var u=i.pendingProps;switch(vu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bn(i),null;case 1:return ei(i.type)&&al(),Bn(i),null;case 3:return u=i.stateNode,ea(),Jt(Qn),Jt(On),Pu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(dl(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,zi!==null&&(ad(zi),zi=null))),qu(n,i),Bn(i),null;case 5:bu(i);var f=vs(lo.current);if(o=i.type,n!==null&&i.stateNode!=null)ep(n,i,o,u,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return Bn(i),null}if(n=vs(Qi.current),dl(i)){u=i.stateNode,o=i.type;var M=i.memoizedProps;switch(u[Ji]=i,u[io]=M,n=(i.mode&1)!==0,o){case"dialog":Kt("cancel",u),Kt("close",u);break;case"iframe":case"object":case"embed":Kt("load",u);break;case"video":case"audio":for(f=0;f<eo.length;f++)Kt(eo[f],u);break;case"source":Kt("error",u);break;case"img":case"image":case"link":Kt("error",u),Kt("load",u);break;case"details":Kt("toggle",u);break;case"input":ot(u,M),Kt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!M.multiple},Kt("invalid",u);break;case"textarea":ee(u,M),Kt("invalid",u)}mt(o,M),f=null;for(var R in M)if(M.hasOwnProperty(R)){var G=M[R];R==="children"?typeof G=="string"?u.textContent!==G&&(M.suppressHydrationWarning!==!0&&il(u.textContent,G,n),f=["children",G]):typeof G=="number"&&u.textContent!==""+G&&(M.suppressHydrationWarning!==!0&&il(u.textContent,G,n),f=["children",""+G]):a.hasOwnProperty(R)&&G!=null&&R==="onScroll"&&Kt("scroll",u)}switch(o){case"input":Pe(u),_e(u,M,!0);break;case"textarea":Pe(u),le(u);break;case"select":case"option":break;default:typeof M.onClick=="function"&&(u.onclick=rl)}u=f,i.updateQueue=u,u!==null&&(i.flags|=4)}else{R=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=fe(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=R.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=R.createElement(o,{is:u.is}):(n=R.createElement(o),o==="select"&&(R=n,u.multiple?R.multiple=!0:u.size&&(R.size=u.size))):n=R.createElementNS(n,o),n[Ji]=i,n[io]=u,Q0(n,i,!1,!1),i.stateNode=n;e:{switch(R=ft(o,u),o){case"dialog":Kt("cancel",n),Kt("close",n),f=u;break;case"iframe":case"object":case"embed":Kt("load",n),f=u;break;case"video":case"audio":for(f=0;f<eo.length;f++)Kt(eo[f],n);f=u;break;case"source":Kt("error",n),f=u;break;case"img":case"image":case"link":Kt("error",n),Kt("load",n),f=u;break;case"details":Kt("toggle",n),f=u;break;case"input":ot(n,u),f=X(n,u),Kt("invalid",n);break;case"option":f=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},f=q({},u,{value:void 0}),Kt("invalid",n);break;case"textarea":ee(n,u),f=A(n,u),Kt("invalid",n);break;default:f=u}mt(o,f),G=f;for(M in G)if(G.hasOwnProperty(M)){var J=G[M];M==="style"?Qe(n,J):M==="dangerouslySetInnerHTML"?(J=J?J.__html:void 0,J!=null&&Ee(n,J)):M==="children"?typeof J=="string"?(o!=="textarea"||J!=="")&&Ye(n,J):typeof J=="number"&&Ye(n,""+J):M!=="suppressContentEditableWarning"&&M!=="suppressHydrationWarning"&&M!=="autoFocus"&&(a.hasOwnProperty(M)?J!=null&&M==="onScroll"&&Kt("scroll",n):J!=null&&T(n,M,J,R))}switch(o){case"input":Pe(n),_e(n,u,!1);break;case"textarea":Pe(n),le(n);break;case"option":u.value!=null&&n.setAttribute("value",""+$(u.value));break;case"select":n.multiple=!!u.multiple,M=u.value,M!=null?N(n,!!u.multiple,M,!1):u.defaultValue!=null&&N(n,!!u.multiple,u.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=rl)}switch(o){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Bn(i),null;case 6:if(n&&i.stateNode!=null)tp(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(o=vs(lo.current),vs(Qi.current),dl(i)){if(u=i.stateNode,o=i.memoizedProps,u[Ji]=i,(M=u.nodeValue!==o)&&(n=hi,n!==null))switch(n.tag){case 3:il(u.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&il(u.nodeValue,o,(n.mode&1)!==0)}M&&(i.flags|=4)}else u=(o.nodeType===9?o:o.ownerDocument).createTextNode(u),u[Ji]=i,i.stateNode=u}return Bn(i),null;case 13:if(Jt(sn),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(tn&&fi!==null&&(i.mode&1)!==0&&(i.flags&128)===0)r0(),$s(),i.flags|=98560,M=!1;else if(M=dl(i),u!==null&&u.dehydrated!==null){if(n===null){if(!M)throw Error(t(318));if(M=i.memoizedState,M=M!==null?M.dehydrated:null,!M)throw Error(t(317));M[Ji]=i}else $s(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Bn(i),M=!1}else zi!==null&&(ad(zi),zi=null),M=!0;if(!M)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(sn.current&1)!==0?An===0&&(An=3):cd())),i.updateQueue!==null&&(i.flags|=4),Bn(i),null);case 4:return ea(),qu(n,i),n===null&&to(i.stateNode.containerInfo),Bn(i),null;case 10:return Eu(i.type._context),Bn(i),null;case 17:return ei(i.type)&&al(),Bn(i),null;case 19:if(Jt(sn),M=i.memoizedState,M===null)return Bn(i),null;if(u=(i.flags&128)!==0,R=M.rendering,R===null)if(u)po(M,!1);else{if(An!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(R=vl(n),R!==null){for(i.flags|=128,po(M,!1),u=R.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=o,o=i.child;o!==null;)M=o,n=u,M.flags&=14680066,R=M.alternate,R===null?(M.childLanes=0,M.lanes=n,M.child=null,M.subtreeFlags=0,M.memoizedProps=null,M.memoizedState=null,M.updateQueue=null,M.dependencies=null,M.stateNode=null):(M.childLanes=R.childLanes,M.lanes=R.lanes,M.child=R.child,M.subtreeFlags=0,M.deletions=null,M.memoizedProps=R.memoizedProps,M.memoizedState=R.memoizedState,M.updateQueue=R.updateQueue,M.type=R.type,n=R.dependencies,M.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return qt(sn,sn.current&1|2),i.child}n=n.sibling}M.tail!==null&&Ve()>ra&&(i.flags|=128,u=!0,po(M,!1),i.lanes=4194304)}else{if(!u)if(n=vl(R),n!==null){if(i.flags|=128,u=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),po(M,!0),M.tail===null&&M.tailMode==="hidden"&&!R.alternate&&!tn)return Bn(i),null}else 2*Ve()-M.renderingStartTime>ra&&o!==1073741824&&(i.flags|=128,u=!0,po(M,!1),i.lanes=4194304);M.isBackwards?(R.sibling=i.child,i.child=R):(o=M.last,o!==null?o.sibling=R:i.child=R,M.last=R)}return M.tail!==null?(i=M.tail,M.rendering=i,M.tail=i.sibling,M.renderingStartTime=Ve(),i.sibling=null,o=sn.current,qt(sn,u?o&1|2:o&1),i):(Bn(i),null);case 22:case 23:return ld(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(pi&1073741824)!==0&&(Bn(i),i.subtreeFlags&6&&(i.flags|=8192)):Bn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function T2(n,i){switch(vu(i),i.tag){case 1:return ei(i.type)&&al(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return ea(),Jt(Qn),Jt(On),Pu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return bu(i),null;case 13:if(Jt(sn),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));$s()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Jt(sn),null;case 4:return ea(),null;case 10:return Eu(i.type._context),null;case 22:case 23:return ld(),null;case 24:return null;default:return null}}var Al=!1,Vn=!1,A2=typeof WeakSet=="function"?WeakSet:Set,st=null;function na(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(u){dn(n,i,u)}else o.current=null}function $u(n,i,o){try{o()}catch(u){dn(n,i,u)}}var np=!1;function C2(n,i){if(lu=Os,n=Nf(),eu(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var f=u.anchorOffset,M=u.focusNode;u=u.focusOffset;try{o.nodeType,M.nodeType}catch{o=null;break e}var R=0,G=-1,J=-1,Me=0,Ue=0,ke=n,Ne=null;t:for(;;){for(var nt;ke!==o||f!==0&&ke.nodeType!==3||(G=R+f),ke!==M||u!==0&&ke.nodeType!==3||(J=R+u),ke.nodeType===3&&(R+=ke.nodeValue.length),(nt=ke.firstChild)!==null;)Ne=ke,ke=nt;for(;;){if(ke===n)break t;if(Ne===o&&++Me===f&&(G=R),Ne===M&&++Ue===u&&(J=R),(nt=ke.nextSibling)!==null)break;ke=Ne,Ne=ke.parentNode}ke=nt}o=G===-1||J===-1?null:{start:G,end:J}}else o=null}o=o||{start:0,end:0}}else o=null;for(cu={focusedElem:n,selectionRange:o},Os=!1,st=i;st!==null;)if(i=st,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,st=n;else for(;st!==null;){i=st;try{var ct=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(ct!==null){var dt=ct.memoizedProps,vn=ct.memoizedState,ge=i.stateNode,te=ge.getSnapshotBeforeUpdate(i.elementType===i.type?dt:Oi(i.type,dt),vn);ge.__reactInternalSnapshotBeforeUpdate=te}break;case 3:var ve=i.stateNode.containerInfo;ve.nodeType===1?ve.textContent="":ve.nodeType===9&&ve.documentElement&&ve.removeChild(ve.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ge){dn(i,i.return,Ge)}if(n=i.sibling,n!==null){n.return=i.return,st=n;break}st=i.return}return ct=np,np=!1,ct}function mo(n,i,o){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var f=u=u.next;do{if((f.tag&n)===n){var M=f.destroy;f.destroy=void 0,M!==void 0&&$u(i,o,M)}f=f.next}while(f!==u)}}function Cl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var u=o.create;o.destroy=u()}o=o.next}while(o!==i)}}function Ku(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function ip(n){var i=n.alternate;i!==null&&(n.alternate=null,ip(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ji],delete i[io],delete i[fu],delete i[c2],delete i[u2])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function rp(n){return n.tag===5||n.tag===3||n.tag===4}function sp(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||rp(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Ju(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=rl));else if(u!==4&&(n=n.child,n!==null))for(Ju(n,i,o),n=n.sibling;n!==null;)Ju(n,i,o),n=n.sibling}function Qu(n,i,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(Qu(n,i,o),n=n.sibling;n!==null;)Qu(n,i,o),n=n.sibling}var Un=null,ki=!1;function Wr(n,i,o){for(o=o.child;o!==null;)ap(n,i,o),o=o.sibling}function ap(n,i,o){if(Ct&&typeof Ct.onCommitFiberUnmount=="function")try{Ct.onCommitFiberUnmount(At,o)}catch{}switch(o.tag){case 5:Vn||na(o,i);case 6:var u=Un,f=ki;Un=null,Wr(n,i,o),Un=u,ki=f,Un!==null&&(ki?(n=Un,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):Un.removeChild(o.stateNode));break;case 18:Un!==null&&(ki?(n=Un,o=o.stateNode,n.nodeType===8?hu(n.parentNode,o):n.nodeType===1&&hu(n,o),Ki(n)):hu(Un,o.stateNode));break;case 4:u=Un,f=ki,Un=o.stateNode.containerInfo,ki=!0,Wr(n,i,o),Un=u,ki=f;break;case 0:case 11:case 14:case 15:if(!Vn&&(u=o.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){f=u=u.next;do{var M=f,R=M.destroy;M=M.tag,R!==void 0&&((M&2)!==0||(M&4)!==0)&&$u(o,i,R),f=f.next}while(f!==u)}Wr(n,i,o);break;case 1:if(!Vn&&(na(o,i),u=o.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=o.memoizedProps,u.state=o.memoizedState,u.componentWillUnmount()}catch(G){dn(o,i,G)}Wr(n,i,o);break;case 21:Wr(n,i,o);break;case 22:o.mode&1?(Vn=(u=Vn)||o.memoizedState!==null,Wr(n,i,o),Vn=u):Wr(n,i,o);break;default:Wr(n,i,o)}}function op(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new A2),i.forEach(function(u){var f=F2.bind(null,n,u);o.has(u)||(o.add(u),u.then(f,f))})}}function Bi(n,i){var o=i.deletions;if(o!==null)for(var u=0;u<o.length;u++){var f=o[u];try{var M=n,R=i,G=R;e:for(;G!==null;){switch(G.tag){case 5:Un=G.stateNode,ki=!1;break e;case 3:Un=G.stateNode.containerInfo,ki=!0;break e;case 4:Un=G.stateNode.containerInfo,ki=!0;break e}G=G.return}if(Un===null)throw Error(t(160));ap(M,R,f),Un=null,ki=!1;var J=f.alternate;J!==null&&(J.return=null),f.return=null}catch(Me){dn(f,i,Me)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)lp(i,n),i=i.sibling}function lp(n,i){var o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Bi(i,n),tr(n),u&4){try{mo(3,n,n.return),Cl(3,n)}catch(dt){dn(n,n.return,dt)}try{mo(5,n,n.return)}catch(dt){dn(n,n.return,dt)}}break;case 1:Bi(i,n),tr(n),u&512&&o!==null&&na(o,o.return);break;case 5:if(Bi(i,n),tr(n),u&512&&o!==null&&na(o,o.return),n.flags&32){var f=n.stateNode;try{Ye(f,"")}catch(dt){dn(n,n.return,dt)}}if(u&4&&(f=n.stateNode,f!=null)){var M=n.memoizedProps,R=o!==null?o.memoizedProps:M,G=n.type,J=n.updateQueue;if(n.updateQueue=null,J!==null)try{G==="input"&&M.type==="radio"&&M.name!=null&&Xe(f,M),ft(G,R);var Me=ft(G,M);for(R=0;R<J.length;R+=2){var Ue=J[R],ke=J[R+1];Ue==="style"?Qe(f,ke):Ue==="dangerouslySetInnerHTML"?Ee(f,ke):Ue==="children"?Ye(f,ke):T(f,Ue,ke,Me)}switch(G){case"input":De(f,M);break;case"textarea":me(f,M);break;case"select":var Ne=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!M.multiple;var nt=M.value;nt!=null?N(f,!!M.multiple,nt,!1):Ne!==!!M.multiple&&(M.defaultValue!=null?N(f,!!M.multiple,M.defaultValue,!0):N(f,!!M.multiple,M.multiple?[]:"",!1))}f[io]=M}catch(dt){dn(n,n.return,dt)}}break;case 6:if(Bi(i,n),tr(n),u&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,M=n.memoizedProps;try{f.nodeValue=M}catch(dt){dn(n,n.return,dt)}}break;case 3:if(Bi(i,n),tr(n),u&4&&o!==null&&o.memoizedState.isDehydrated)try{Ki(i.containerInfo)}catch(dt){dn(n,n.return,dt)}break;case 4:Bi(i,n),tr(n);break;case 13:Bi(i,n),tr(n),f=n.child,f.flags&8192&&(M=f.memoizedState!==null,f.stateNode.isHidden=M,!M||f.alternate!==null&&f.alternate.memoizedState!==null||(nd=Ve())),u&4&&op(n);break;case 22:if(Ue=o!==null&&o.memoizedState!==null,n.mode&1?(Vn=(Me=Vn)||Ue,Bi(i,n),Vn=Me):Bi(i,n),tr(n),u&8192){if(Me=n.memoizedState!==null,(n.stateNode.isHidden=Me)&&!Ue&&(n.mode&1)!==0)for(st=n,Ue=n.child;Ue!==null;){for(ke=st=Ue;st!==null;){switch(Ne=st,nt=Ne.child,Ne.tag){case 0:case 11:case 14:case 15:mo(4,Ne,Ne.return);break;case 1:na(Ne,Ne.return);var ct=Ne.stateNode;if(typeof ct.componentWillUnmount=="function"){u=Ne,o=Ne.return;try{i=u,ct.props=i.memoizedProps,ct.state=i.memoizedState,ct.componentWillUnmount()}catch(dt){dn(u,o,dt)}}break;case 5:na(Ne,Ne.return);break;case 22:if(Ne.memoizedState!==null){dp(ke);continue}}nt!==null?(nt.return=Ne,st=nt):dp(ke)}Ue=Ue.sibling}e:for(Ue=null,ke=n;;){if(ke.tag===5){if(Ue===null){Ue=ke;try{f=ke.stateNode,Me?(M=f.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none"):(G=ke.stateNode,J=ke.memoizedProps.style,R=J!=null&&J.hasOwnProperty("display")?J.display:null,G.style.display=et("display",R))}catch(dt){dn(n,n.return,dt)}}}else if(ke.tag===6){if(Ue===null)try{ke.stateNode.nodeValue=Me?"":ke.memoizedProps}catch(dt){dn(n,n.return,dt)}}else if((ke.tag!==22&&ke.tag!==23||ke.memoizedState===null||ke===n)&&ke.child!==null){ke.child.return=ke,ke=ke.child;continue}if(ke===n)break e;for(;ke.sibling===null;){if(ke.return===null||ke.return===n)break e;Ue===ke&&(Ue=null),ke=ke.return}Ue===ke&&(Ue=null),ke.sibling.return=ke.return,ke=ke.sibling}}break;case 19:Bi(i,n),tr(n),u&4&&op(n);break;case 21:break;default:Bi(i,n),tr(n)}}function tr(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(rp(o)){var u=o;break e}o=o.return}throw Error(t(160))}switch(u.tag){case 5:var f=u.stateNode;u.flags&32&&(Ye(f,""),u.flags&=-33);var M=sp(n);Qu(n,M,f);break;case 3:case 4:var R=u.stateNode.containerInfo,G=sp(n);Ju(n,G,R);break;default:throw Error(t(161))}}catch(J){dn(n,n.return,J)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function b2(n,i,o){st=n,cp(n)}function cp(n,i,o){for(var u=(n.mode&1)!==0;st!==null;){var f=st,M=f.child;if(f.tag===22&&u){var R=f.memoizedState!==null||Al;if(!R){var G=f.alternate,J=G!==null&&G.memoizedState!==null||Vn;G=Al;var Me=Vn;if(Al=R,(Vn=J)&&!Me)for(st=f;st!==null;)R=st,J=R.child,R.tag===22&&R.memoizedState!==null?hp(f):J!==null?(J.return=R,st=J):hp(f);for(;M!==null;)st=M,cp(M),M=M.sibling;st=f,Al=G,Vn=Me}up(n)}else(f.subtreeFlags&8772)!==0&&M!==null?(M.return=f,st=M):up(n)}}function up(n){for(;st!==null;){var i=st;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Vn||Cl(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!Vn)if(o===null)u.componentDidMount();else{var f=i.elementType===i.type?o.memoizedProps:Oi(i.type,o.memoizedProps);u.componentDidUpdate(f,o.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var M=i.updateQueue;M!==null&&d0(i,M,u);break;case 3:var R=i.updateQueue;if(R!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}d0(i,R,o)}break;case 5:var G=i.stateNode;if(o===null&&i.flags&4){o=G;var J=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":J.autoFocus&&o.focus();break;case"img":J.src&&(o.src=J.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var Me=i.alternate;if(Me!==null){var Ue=Me.memoizedState;if(Ue!==null){var ke=Ue.dehydrated;ke!==null&&Ki(ke)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Vn||i.flags&512&&Ku(i)}catch(Ne){dn(i,i.return,Ne)}}if(i===n){st=null;break}if(o=i.sibling,o!==null){o.return=i.return,st=o;break}st=i.return}}function dp(n){for(;st!==null;){var i=st;if(i===n){st=null;break}var o=i.sibling;if(o!==null){o.return=i.return,st=o;break}st=i.return}}function hp(n){for(;st!==null;){var i=st;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Cl(4,i)}catch(J){dn(i,o,J)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var f=i.return;try{u.componentDidMount()}catch(J){dn(i,f,J)}}var M=i.return;try{Ku(i)}catch(J){dn(i,M,J)}break;case 5:var R=i.return;try{Ku(i)}catch(J){dn(i,R,J)}}}catch(J){dn(i,i.return,J)}if(i===n){st=null;break}var G=i.sibling;if(G!==null){G.return=i.return,st=G;break}st=i.return}}var R2=Math.ceil,bl=C.ReactCurrentDispatcher,ed=C.ReactCurrentOwner,Ai=C.ReactCurrentBatchConfig,Bt=0,Ln=null,yn=null,Fn=0,pi=0,ia=kr(0),An=0,go=null,_s=0,Rl=0,td=0,vo=null,ni=null,nd=0,ra=1/0,vr=null,Pl=!1,id=null,Zr=null,Ll=!1,jr=null,Dl=0,xo=0,rd=null,Il=-1,Nl=0;function Xn(){return(Bt&6)!==0?Ve():Il!==-1?Il:Il=Ve()}function Xr(n){return(n.mode&1)===0?1:(Bt&2)!==0&&Fn!==0?Fn&-Fn:h2.transition!==null?(Nl===0&&(Nl=Wt()),Nl):(n=Ht,n!==0||(n=window.event,n=n===void 0?16:pf(n.type)),n)}function Vi(n,i,o,u){if(50<xo)throw xo=0,rd=null,Error(t(185));mn(n,o,u),((Bt&2)===0||n!==Ln)&&(n===Ln&&((Bt&2)===0&&(Rl|=o),An===4&&Yr(n,Fn)),ii(n,u),o===1&&Bt===0&&(i.mode&1)===0&&(ra=Ve()+500,ll&&Vr()))}function ii(n,i){var o=n.callbackNode;en(n,i);var u=Nt(n,n===Ln?Fn:0);if(u===0)o!==null&&ye(o),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(o!=null&&ye(o),i===1)n.tag===0?d2(pp.bind(null,n)):Qf(pp.bind(null,n)),o2(function(){(Bt&6)===0&&Vr()}),o=null;else{switch(or(u)){case 1:o=lt;break;case 4:o=Et;break;case 16:o=wt;break;case 536870912:o=Pt;break;default:o=wt}o=Sp(o,fp.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function fp(n,i){if(Il=-1,Nl=0,(Bt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(sa()&&n.callbackNode!==o)return null;var u=Nt(n,n===Ln?Fn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=Ul(n,u);else{i=u;var f=Bt;Bt|=2;var M=gp();(Ln!==n||Fn!==i)&&(vr=null,ra=Ve()+500,Ms(n,i));do try{D2();break}catch(G){mp(n,G)}while(!0);Su(),bl.current=M,Bt=f,yn!==null?i=0:(Ln=null,Fn=0,i=An)}if(i!==0){if(i===2&&(f=bt(n),f!==0&&(u=f,i=sd(n,f))),i===1)throw o=go,Ms(n,0),Yr(n,u),ii(n,Ve()),o;if(i===6)Yr(n,u);else{if(f=n.current.alternate,(u&30)===0&&!P2(f)&&(i=Ul(n,u),i===2&&(M=bt(n),M!==0&&(u=M,i=sd(n,M))),i===1))throw o=go,Ms(n,0),Yr(n,u),ii(n,Ve()),o;switch(n.finishedWork=f,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:Ss(n,ni,vr);break;case 3:if(Yr(n,u),(u&130023424)===u&&(i=nd+500-Ve(),10<i)){if(Nt(n,0)!==0)break;if(f=n.suspendedLanes,(f&u)!==u){Xn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=du(Ss.bind(null,n,ni,vr),i);break}Ss(n,ni,vr);break;case 4:if(Yr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,f=-1;0<u;){var R=31-vt(u);M=1<<R,R=i[R],R>f&&(f=R),u&=~M}if(u=f,u=Ve()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*R2(u/1960))-u,10<u){n.timeoutHandle=du(Ss.bind(null,n,ni,vr),u);break}Ss(n,ni,vr);break;case 5:Ss(n,ni,vr);break;default:throw Error(t(329))}}}return ii(n,Ve()),n.callbackNode===o?fp.bind(null,n):null}function sd(n,i){var o=vo;return n.current.memoizedState.isDehydrated&&(Ms(n,i).flags|=256),n=Ul(n,i),n!==2&&(i=ni,ni=o,i!==null&&ad(i)),n}function ad(n){ni===null?ni=n:ni.push.apply(ni,n)}function P2(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var u=0;u<o.length;u++){var f=o[u],M=f.getSnapshot;f=f.value;try{if(!Fi(M(),f))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Yr(n,i){for(i&=~td,i&=~Rl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-vt(i),u=1<<o;n[o]=-1,i&=~u}}function pp(n){if((Bt&6)!==0)throw Error(t(327));sa();var i=Nt(n,0);if((i&1)===0)return ii(n,Ve()),null;var o=Ul(n,i);if(n.tag!==0&&o===2){var u=bt(n);u!==0&&(i=u,o=sd(n,u))}if(o===1)throw o=go,Ms(n,0),Yr(n,i),ii(n,Ve()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,Ss(n,ni,vr),ii(n,Ve()),null}function od(n,i){var o=Bt;Bt|=1;try{return n(i)}finally{Bt=o,Bt===0&&(ra=Ve()+500,ll&&Vr())}}function ys(n){jr!==null&&jr.tag===0&&(Bt&6)===0&&sa();var i=Bt;Bt|=1;var o=Ai.transition,u=Ht;try{if(Ai.transition=null,Ht=1,n)return n()}finally{Ht=u,Ai.transition=o,Bt=i,(Bt&6)===0&&Vr()}}function ld(){pi=ia.current,Jt(ia)}function Ms(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,a2(o)),yn!==null)for(o=yn.return;o!==null;){var u=o;switch(vu(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&al();break;case 3:ea(),Jt(Qn),Jt(On),Pu();break;case 5:bu(u);break;case 4:ea();break;case 13:Jt(sn);break;case 19:Jt(sn);break;case 10:Eu(u.type._context);break;case 22:case 23:ld()}o=o.return}if(Ln=n,yn=n=qr(n.current,null),Fn=pi=i,An=0,go=null,td=Rl=_s=0,ni=vo=null,gs!==null){for(i=0;i<gs.length;i++)if(o=gs[i],u=o.interleaved,u!==null){o.interleaved=null;var f=u.next,M=o.pending;if(M!==null){var R=M.next;M.next=f,u.next=R}o.pending=u}gs=null}return n}function mp(n,i){do{var o=yn;try{if(Su(),xl.current=Sl,_l){for(var u=an.memoizedState;u!==null;){var f=u.queue;f!==null&&(f.pending=null),u=u.next}_l=!1}if(xs=0,Pn=Tn=an=null,co=!1,uo=0,ed.current=null,o===null||o.return===null){An=1,go=i,yn=null;break}e:{var M=n,R=o.return,G=o,J=i;if(i=Fn,G.flags|=32768,J!==null&&typeof J=="object"&&typeof J.then=="function"){var Me=J,Ue=G,ke=Ue.tag;if((Ue.mode&1)===0&&(ke===0||ke===11||ke===15)){var Ne=Ue.alternate;Ne?(Ue.updateQueue=Ne.updateQueue,Ue.memoizedState=Ne.memoizedState,Ue.lanes=Ne.lanes):(Ue.updateQueue=null,Ue.memoizedState=null)}var nt=B0(R);if(nt!==null){nt.flags&=-257,V0(nt,R,G,M,i),nt.mode&1&&k0(M,Me,i),i=nt,J=Me;var ct=i.updateQueue;if(ct===null){var dt=new Set;dt.add(J),i.updateQueue=dt}else ct.add(J);break e}else{if((i&1)===0){k0(M,Me,i),cd();break e}J=Error(t(426))}}else if(tn&&G.mode&1){var vn=B0(R);if(vn!==null){(vn.flags&65536)===0&&(vn.flags|=256),V0(vn,R,G,M,i),yu(ta(J,G));break e}}M=J=ta(J,G),An!==4&&(An=2),vo===null?vo=[M]:vo.push(M),M=R;do{switch(M.tag){case 3:M.flags|=65536,i&=-i,M.lanes|=i;var ge=z0(M,J,i);u0(M,ge);break e;case 1:G=J;var te=M.type,ve=M.stateNode;if((M.flags&128)===0&&(typeof te.getDerivedStateFromError=="function"||ve!==null&&typeof ve.componentDidCatch=="function"&&(Zr===null||!Zr.has(ve)))){M.flags|=65536,i&=-i,M.lanes|=i;var Ge=O0(M,G,i);u0(M,Ge);break e}}M=M.return}while(M!==null)}xp(o)}catch(pt){i=pt,yn===o&&o!==null&&(yn=o=o.return);continue}break}while(!0)}function gp(){var n=bl.current;return bl.current=Sl,n===null?Sl:n}function cd(){(An===0||An===3||An===2)&&(An=4),Ln===null||(_s&268435455)===0&&(Rl&268435455)===0||Yr(Ln,Fn)}function Ul(n,i){var o=Bt;Bt|=2;var u=gp();(Ln!==n||Fn!==i)&&(vr=null,Ms(n,i));do try{L2();break}catch(f){mp(n,f)}while(!0);if(Su(),Bt=o,bl.current=u,yn!==null)throw Error(t(261));return Ln=null,Fn=0,An}function L2(){for(;yn!==null;)vp(yn)}function D2(){for(;yn!==null&&!ce();)vp(yn)}function vp(n){var i=Mp(n.alternate,n,pi);n.memoizedProps=n.pendingProps,i===null?xp(n):yn=i,ed.current=null}function xp(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=w2(o,i,pi),o!==null){yn=o;return}}else{if(o=T2(o,i),o!==null){o.flags&=32767,yn=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{An=6,yn=null;return}}if(i=i.sibling,i!==null){yn=i;return}yn=i=n}while(i!==null);An===0&&(An=5)}function Ss(n,i,o){var u=Ht,f=Ai.transition;try{Ai.transition=null,Ht=1,I2(n,i,o,u)}finally{Ai.transition=f,Ht=u}return null}function I2(n,i,o,u){do sa();while(jr!==null);if((Bt&6)!==0)throw Error(t(327));o=n.finishedWork;var f=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var M=o.lanes|o.childLanes;if(yi(n,M),n===Ln&&(yn=Ln=null,Fn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ll||(Ll=!0,Sp(wt,function(){return sa(),null})),M=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||M){M=Ai.transition,Ai.transition=null;var R=Ht;Ht=1;var G=Bt;Bt|=4,ed.current=null,C2(n,o),lp(o,n),Qg(cu),Os=!!lu,cu=lu=null,n.current=o,b2(o),He(),Bt=G,Ht=R,Ai.transition=M}else n.current=o;if(Ll&&(Ll=!1,jr=n,Dl=f),M=n.pendingLanes,M===0&&(Zr=null),wn(o.stateNode),ii(n,Ve()),i!==null)for(u=n.onRecoverableError,o=0;o<i.length;o++)f=i[o],u(f.value,{componentStack:f.stack,digest:f.digest});if(Pl)throw Pl=!1,n=id,id=null,n;return(Dl&1)!==0&&n.tag!==0&&sa(),M=n.pendingLanes,(M&1)!==0?n===rd?xo++:(xo=0,rd=n):xo=0,Vr(),null}function sa(){if(jr!==null){var n=or(Dl),i=Ai.transition,o=Ht;try{if(Ai.transition=null,Ht=16>n?16:n,jr===null)var u=!1;else{if(n=jr,jr=null,Dl=0,(Bt&6)!==0)throw Error(t(331));var f=Bt;for(Bt|=4,st=n.current;st!==null;){var M=st,R=M.child;if((st.flags&16)!==0){var G=M.deletions;if(G!==null){for(var J=0;J<G.length;J++){var Me=G[J];for(st=Me;st!==null;){var Ue=st;switch(Ue.tag){case 0:case 11:case 15:mo(8,Ue,M)}var ke=Ue.child;if(ke!==null)ke.return=Ue,st=ke;else for(;st!==null;){Ue=st;var Ne=Ue.sibling,nt=Ue.return;if(ip(Ue),Ue===Me){st=null;break}if(Ne!==null){Ne.return=nt,st=Ne;break}st=nt}}}var ct=M.alternate;if(ct!==null){var dt=ct.child;if(dt!==null){ct.child=null;do{var vn=dt.sibling;dt.sibling=null,dt=vn}while(dt!==null)}}st=M}}if((M.subtreeFlags&2064)!==0&&R!==null)R.return=M,st=R;else e:for(;st!==null;){if(M=st,(M.flags&2048)!==0)switch(M.tag){case 0:case 11:case 15:mo(9,M,M.return)}var ge=M.sibling;if(ge!==null){ge.return=M.return,st=ge;break e}st=M.return}}var te=n.current;for(st=te;st!==null;){R=st;var ve=R.child;if((R.subtreeFlags&2064)!==0&&ve!==null)ve.return=R,st=ve;else e:for(R=te;st!==null;){if(G=st,(G.flags&2048)!==0)try{switch(G.tag){case 0:case 11:case 15:Cl(9,G)}}catch(pt){dn(G,G.return,pt)}if(G===R){st=null;break e}var Ge=G.sibling;if(Ge!==null){Ge.return=G.return,st=Ge;break e}st=G.return}}if(Bt=f,Vr(),Ct&&typeof Ct.onPostCommitFiberRoot=="function")try{Ct.onPostCommitFiberRoot(At,n)}catch{}u=!0}return u}finally{Ht=o,Ai.transition=i}}return!1}function _p(n,i,o){i=ta(o,i),i=z0(n,i,1),n=Gr(n,i,1),i=Xn(),n!==null&&(mn(n,1,i),ii(n,i))}function dn(n,i,o){if(n.tag===3)_p(n,n,o);else for(;i!==null;){if(i.tag===3){_p(i,n,o);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Zr===null||!Zr.has(u))){n=ta(o,n),n=O0(i,n,1),i=Gr(i,n,1),n=Xn(),i!==null&&(mn(i,1,n),ii(i,n));break}}i=i.return}}function N2(n,i,o){var u=n.pingCache;u!==null&&u.delete(i),i=Xn(),n.pingedLanes|=n.suspendedLanes&o,Ln===n&&(Fn&o)===o&&(An===4||An===3&&(Fn&130023424)===Fn&&500>Ve()-nd?Ms(n,0):td|=o),ii(n,i)}function yp(n,i){i===0&&((n.mode&1)===0?i=1:(i=Lt,Lt<<=1,(Lt&130023424)===0&&(Lt=4194304)));var o=Xn();n=pr(n,i),n!==null&&(mn(n,i,o),ii(n,o))}function U2(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),yp(n,o)}function F2(n,i){var o=0;switch(n.tag){case 13:var u=n.stateNode,f=n.memoizedState;f!==null&&(o=f.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),yp(n,o)}var Mp;Mp=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Qn.current)ti=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return ti=!1,E2(n,i,o);ti=(n.flags&131072)!==0}else ti=!1,tn&&(i.flags&1048576)!==0&&e0(i,ul,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;Tl(n,i),n=i.pendingProps;var f=Xs(i,On.current);Qs(i,o),f=Iu(null,i,u,n,f,o);var M=Nu();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,ei(u)?(M=!0,ol(i)):M=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Au(i),f.updater=El,i.stateNode=f,f._reactInternals=i,Bu(i,u,n,o),i=Wu(null,i,u,!0,M,o)):(i.tag=0,tn&&M&&gu(i),jn(null,i,f,o),i=i.child),i;case 16:u=i.elementType;e:{switch(Tl(n,i),n=i.pendingProps,f=u._init,u=f(u._payload),i.type=u,f=i.tag=O2(u),n=Oi(u,n),f){case 0:i=Gu(null,i,u,n,o);break e;case 1:i=X0(null,i,u,n,o);break e;case 11:i=H0(null,i,u,n,o);break e;case 14:i=G0(null,i,u,Oi(u.type,n),o);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Oi(u,f),Gu(n,i,u,f,o);case 1:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Oi(u,f),X0(n,i,u,f,o);case 3:e:{if(Y0(i),n===null)throw Error(t(387));u=i.pendingProps,M=i.memoizedState,f=M.element,c0(n,i),gl(i,u,null,o);var R=i.memoizedState;if(u=R.element,M.isDehydrated)if(M={element:u,isDehydrated:!1,cache:R.cache,pendingSuspenseBoundaries:R.pendingSuspenseBoundaries,transitions:R.transitions},i.updateQueue.baseState=M,i.memoizedState=M,i.flags&256){f=ta(Error(t(423)),i),i=q0(n,i,u,o,f);break e}else if(u!==f){f=ta(Error(t(424)),i),i=q0(n,i,u,o,f);break e}else for(fi=Or(i.stateNode.containerInfo.firstChild),hi=i,tn=!0,zi=null,o=o0(i,null,u,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if($s(),u===f){i=gr(n,i,o);break e}jn(n,i,u,o)}i=i.child}return i;case 5:return h0(i),n===null&&_u(i),u=i.type,f=i.pendingProps,M=n!==null?n.memoizedProps:null,R=f.children,uu(u,f)?R=null:M!==null&&uu(u,M)&&(i.flags|=32),j0(n,i),jn(n,i,R,o),i.child;case 6:return n===null&&_u(i),null;case 13:return $0(n,i,o);case 4:return Cu(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Ks(i,null,u,o):jn(n,i,u,o),i.child;case 11:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Oi(u,f),H0(n,i,u,f,o);case 7:return jn(n,i,i.pendingProps,o),i.child;case 8:return jn(n,i,i.pendingProps.children,o),i.child;case 12:return jn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(u=i.type._context,f=i.pendingProps,M=i.memoizedProps,R=f.value,qt(fl,u._currentValue),u._currentValue=R,M!==null)if(Fi(M.value,R)){if(M.children===f.children&&!Qn.current){i=gr(n,i,o);break e}}else for(M=i.child,M!==null&&(M.return=i);M!==null;){var G=M.dependencies;if(G!==null){R=M.child;for(var J=G.firstContext;J!==null;){if(J.context===u){if(M.tag===1){J=mr(-1,o&-o),J.tag=2;var Me=M.updateQueue;if(Me!==null){Me=Me.shared;var Ue=Me.pending;Ue===null?J.next=J:(J.next=Ue.next,Ue.next=J),Me.pending=J}}M.lanes|=o,J=M.alternate,J!==null&&(J.lanes|=o),wu(M.return,o,i),G.lanes|=o;break}J=J.next}}else if(M.tag===10)R=M.type===i.type?null:M.child;else if(M.tag===18){if(R=M.return,R===null)throw Error(t(341));R.lanes|=o,G=R.alternate,G!==null&&(G.lanes|=o),wu(R,o,i),R=M.sibling}else R=M.child;if(R!==null)R.return=M;else for(R=M;R!==null;){if(R===i){R=null;break}if(M=R.sibling,M!==null){M.return=R.return,R=M;break}R=R.return}M=R}jn(n,i,f.children,o),i=i.child}return i;case 9:return f=i.type,u=i.pendingProps.children,Qs(i,o),f=wi(f),u=u(f),i.flags|=1,jn(n,i,u,o),i.child;case 14:return u=i.type,f=Oi(u,i.pendingProps),f=Oi(u.type,f),G0(n,i,u,f,o);case 15:return W0(n,i,i.type,i.pendingProps,o);case 17:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:Oi(u,f),Tl(n,i),i.tag=1,ei(u)?(n=!0,ol(i)):n=!1,Qs(i,o),U0(i,u,f),Bu(i,u,f,o),Wu(null,i,u,!0,n,o);case 19:return J0(n,i,o);case 22:return Z0(n,i,o)}throw Error(t(156,i.tag))};function Sp(n,i){return xe(n,i)}function z2(n,i,o,u){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ci(n,i,o,u){return new z2(n,i,o,u)}function ud(n){return n=n.prototype,!(!n||!n.isReactComponent)}function O2(n){if(typeof n=="function")return ud(n)?1:0;if(n!=null){if(n=n.$$typeof,n===B)return 11;if(n===oe)return 14}return 2}function qr(n,i){var o=n.alternate;return o===null?(o=Ci(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function Fl(n,i,o,u,f,M){var R=2;if(u=n,typeof n=="function")ud(n)&&(R=1);else if(typeof n=="string")R=5;else e:switch(n){case z:return Es(o.children,f,M,i);case U:R=8,f|=8;break;case b:return n=Ci(12,o,i,f|2),n.elementType=b,n.lanes=M,n;case V:return n=Ci(13,o,i,f),n.elementType=V,n.lanes=M,n;case Q:return n=Ci(19,o,i,f),n.elementType=Q,n.lanes=M,n;case re:return zl(o,f,M,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case P:R=10;break e;case F:R=9;break e;case B:R=11;break e;case oe:R=14;break e;case ne:R=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Ci(R,o,i,f),i.elementType=n,i.type=u,i.lanes=M,i}function Es(n,i,o,u){return n=Ci(7,n,u,i),n.lanes=o,n}function zl(n,i,o,u){return n=Ci(22,n,u,i),n.elementType=re,n.lanes=o,n.stateNode={isHidden:!1},n}function dd(n,i,o){return n=Ci(6,n,null,i),n.lanes=o,n}function hd(n,i,o){return i=Ci(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function k2(n,i,o,u,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=un(0),this.expirationTimes=un(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=un(0),this.identifierPrefix=u,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function fd(n,i,o,u,f,M,R,G,J){return n=new k2(n,i,o,G,J),i===1?(i=1,M===!0&&(i|=8)):i=0,M=Ci(3,null,null,i),n.current=M,M.stateNode=n,M.memoizedState={element:u,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Au(M),n}function B2(n,i,o){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:I,key:u==null?null:""+u,children:n,containerInfo:i,implementation:o}}function Ep(n){if(!n)return Br;n=n._reactInternals;e:{if(En(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(ei(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(ei(o))return Kf(n,o,i)}return i}function wp(n,i,o,u,f,M,R,G,J){return n=fd(o,u,!0,n,f,M,R,G,J),n.context=Ep(null),o=n.current,u=Xn(),f=Xr(o),M=mr(u,f),M.callback=i??null,Gr(o,M,f),n.current.lanes=f,mn(n,f,u),ii(n,u),n}function Ol(n,i,o,u){var f=i.current,M=Xn(),R=Xr(f);return o=Ep(o),i.context===null?i.context=o:i.pendingContext=o,i=mr(M,R),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=Gr(f,i,R),n!==null&&(Vi(n,f,R,M),ml(n,f,R)),R}function kl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Tp(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function pd(n,i){Tp(n,i),(n=n.alternate)&&Tp(n,i)}function V2(){return null}var Ap=typeof reportError=="function"?reportError:function(n){console.error(n)};function md(n){this._internalRoot=n}Bl.prototype.render=md.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Ol(n,i,null,null)},Bl.prototype.unmount=md.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;ys(function(){Ol(null,n,null,null)}),i[ur]=null}};function Bl(n){this._internalRoot=n}Bl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ha();n={blockedOn:null,target:n,priority:i};for(var o=0;o<qi.length&&i!==0&&i<qi[o].priority;o++);qi.splice(o,0,n),o===0&&lr(n)}};function gd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Vl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Cp(){}function H2(n,i,o,u,f){if(f){if(typeof u=="function"){var M=u;u=function(){var Me=kl(R);M.call(Me)}}var R=wp(i,u,n,0,null,!1,!1,"",Cp);return n._reactRootContainer=R,n[ur]=R.current,to(n.nodeType===8?n.parentNode:n),ys(),R}for(;f=n.lastChild;)n.removeChild(f);if(typeof u=="function"){var G=u;u=function(){var Me=kl(J);G.call(Me)}}var J=fd(n,0,!1,null,null,!1,!1,"",Cp);return n._reactRootContainer=J,n[ur]=J.current,to(n.nodeType===8?n.parentNode:n),ys(function(){Ol(i,J,o,u)}),J}function Hl(n,i,o,u,f){var M=o._reactRootContainer;if(M){var R=M;if(typeof f=="function"){var G=f;f=function(){var J=kl(R);G.call(J)}}Ol(i,R,n,f)}else R=H2(o,i,n,f,u);return kl(R)}Fs=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=_t(i.pendingLanes);o!==0&&(ar(i,o|1),ii(i,Ve()),(Bt&6)===0&&(ra=Ve()+500,Vr()))}break;case 13:ys(function(){var u=pr(n,1);if(u!==null){var f=Xn();Vi(u,n,1,f)}}),pd(n,1)}},cs=function(n){if(n.tag===13){var i=pr(n,134217728);if(i!==null){var o=Xn();Vi(i,n,134217728,o)}pd(n,134217728)}},Va=function(n){if(n.tag===13){var i=Xr(n),o=pr(n,i);if(o!==null){var u=Xn();Vi(o,n,i,u)}pd(n,i)}},Ha=function(){return Ht},Ga=function(n,i){var o=Ht;try{return Ht=n,i()}finally{Ht=o}},Oe=function(n,i,o){switch(i){case"input":if(De(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var u=o[i];if(u!==n&&u.form===n.form){var f=sl(u);if(!f)throw Error(t(90));Le(u),De(u,f)}}}break;case"textarea":me(n,o);break;case"select":i=o.value,i!=null&&N(n,!!o.multiple,i,!1)}},Ot=od,Yt=ys;var G2={usingClientEntryPoint:!1,Events:[ro,Zs,sl,qe,at,od]},_o={findFiberByHostInstance:hs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},W2={bundleType:_o.bundleType,version:_o.version,rendererPackageName:_o.rendererPackageName,rendererConfig:_o.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=D(n),n===null?null:n.stateNode},findFiberByHostInstance:_o.findFiberByHostInstance||V2,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gl.isDisabled&&Gl.supportsFiber)try{At=Gl.inject(W2),Ct=Gl}catch{}}return ri.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=G2,ri.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!gd(i))throw Error(t(200));return B2(n,i,null,o)},ri.createRoot=function(n,i){if(!gd(n))throw Error(t(299));var o=!1,u="",f=Ap;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=fd(n,1,!1,null,null,o,!1,u,f),n[ur]=i.current,to(n.nodeType===8?n.parentNode:n),new md(i)},ri.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=D(i),n=n===null?null:n.stateNode,n},ri.flushSync=function(n){return ys(n)},ri.hydrate=function(n,i,o){if(!Vl(i))throw Error(t(200));return Hl(null,n,i,!0,o)},ri.hydrateRoot=function(n,i,o){if(!gd(n))throw Error(t(405));var u=o!=null&&o.hydratedSources||null,f=!1,M="",R=Ap;if(o!=null&&(o.unstable_strictMode===!0&&(f=!0),o.identifierPrefix!==void 0&&(M=o.identifierPrefix),o.onRecoverableError!==void 0&&(R=o.onRecoverableError)),i=wp(i,null,n,1,o??null,f,!1,M,R),n[ur]=i.current,to(n),u)for(n=0;n<u.length;n++)o=u[n],f=o._getVersion,f=f(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,f]:i.mutableSourceEagerHydrationData.push(o,f);return new Bl(i)},ri.render=function(n,i,o){if(!Vl(i))throw Error(t(200));return Hl(null,n,i,!1,o)},ri.unmountComponentAtNode=function(n){if(!Vl(n))throw Error(t(40));return n._reactRootContainer?(ys(function(){Hl(null,null,n,!1,function(){n._reactRootContainer=null,n[ur]=null})}),!0):!1},ri.unstable_batchedUpdates=od,ri.unstable_renderSubtreeIntoContainer=function(n,i,o,u){if(!Vl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Hl(n,i,o,!1,u)},ri.version="18.3.1-next-f1338f8080-20240426",ri}var Fp;function tv(){if(Fp)return _d.exports;Fp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),_d.exports=ev(),_d.exports}var zp;function nv(){if(zp)return Wl;zp=1;var s=tv();return Wl.createRoot=s.createRoot,Wl.hydrateRoot=s.hydrateRoot,Wl}var iv=nv();const rv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z",opacity:"0.2"}),S.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L60.63,81.29l17,17A8,8,0,0,1,72,112H24a8,8,0,0,1-8-8V56A8,8,0,0,1,29.66,50.3L49.31,70,60.25,60A96,96,0,0,1,224,128Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M222,128a94,94,0,0,1-92.74,94H128a93.43,93.43,0,0,1-64.5-25.65,6,6,0,1,1,8.24-8.72A82,82,0,1,0,70,70l-.19.19L39.44,98H72a6,6,0,0,1,0,12H24a6,6,0,0,1-6-6V56a6,6,0,0,1,12,0V90.34L61.63,61.4A94,94,0,0,1,222,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M220,128a92,92,0,0,1-90.77,92H128a91.47,91.47,0,0,1-63.13-25.1,4,4,0,1,1,5.5-5.82A84,84,0,1,0,68.6,68.57l-.13.12L34.3,100H72a4,4,0,0,1,0,8H24a4,4,0,0,1-4-4V56a4,4,0,0,1,8,0V94.89l35-32A92,92,0,0,1,220,128Z"}))]]),sv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,128l-72,72V56Z",opacity:"0.2"}),S.createElement("path",{d:"M221.66,122.34l-72-72A8,8,0,0,0,136,56v64H40a8,8,0,0,0,0,16h96v64a8,8,0,0,0,13.66,5.66l72-72A8,8,0,0,0,221.66,122.34ZM152,180.69V75.31L204.69,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M218.83,130.83l-72,72a4,4,0,0,1-5.66-5.66L206.34,132H40a4,4,0,0,1,0-8H206.34L141.17,58.83a4,4,0,0,1,5.66-5.66l72,72A4,4,0,0,1,218.83,130.83Z"}))]]),av=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208.49,120.49a12,12,0,0,1-17,0L140,69V216a12,12,0,0,1-24,0V69L64.49,120.49a12,12,0,0,1-17-17l72-72a12,12,0,0,1,17,0l72,72A12,12,0,0,1,208.49,120.49Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,112H56l72-72Z",opacity:"0.2"}),S.createElement("path",{d:"M205.66,106.34l-72-72a8,8,0,0,0-11.32,0l-72,72A8,8,0,0,0,56,120h64v96a8,8,0,0,0,16,0V120h64a8,8,0,0,0,5.66-13.66ZM75.31,104,128,51.31,180.69,104Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M207.39,115.06A8,8,0,0,1,200,120H136v96a8,8,0,0,1-16,0V120H56a8,8,0,0,1-5.66-13.66l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,207.39,115.06Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M204.24,116.24a6,6,0,0,1-8.48,0L134,54.49V216a6,6,0,0,1-12,0V54.49L60.24,116.24a6,6,0,0,1-8.48-8.48l72-72a6,6,0,0,1,8.48,0l72,72A6,6,0,0,1,204.24,116.24Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M205.66,117.66a8,8,0,0,1-11.32,0L136,59.31V216a8,8,0,0,1-16,0V59.31L61.66,117.66a8,8,0,0,1-11.32-11.32l72-72a8,8,0,0,1,11.32,0l72,72A8,8,0,0,1,205.66,117.66Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M202.83,114.83a4,4,0,0,1-5.66,0L132,49.66V216a4,4,0,0,1-8,0V49.66L58.83,114.83a4,4,0,0,1-5.66-5.66l72-72a4,4,0,0,1,5.66,0l72,72A4,4,0,0,1,202.83,114.83Z"}))]]),ov=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M87.51,64.49a12,12,0,0,1,0-17l32-32a12,12,0,0,1,17,0l32,32a12,12,0,0,1-17,17L140,53V96a12,12,0,0,1-24,0V53L104.49,64.49A12,12,0,0,1,87.51,64.49Zm64,127L140,203V160a12,12,0,0,0-24,0v43l-11.51-11.52a12,12,0,0,0-17,17l32,32a12,12,0,0,0,17,0l32-32a12,12,0,0,0-17-17Zm89-72-32-32a12,12,0,0,0-17,17L203,116H160a12,12,0,0,0,0,24h43l-11.52,11.51a12,12,0,0,0,17,17l32-32A12,12,0,0,0,240.49,119.51ZM53,140H96a12,12,0,0,0,0-24H53l11.52-11.51a12,12,0,1,0-17-17l-32,32a12,12,0,0,0,0,17l32,32a12,12,0,1,0,17-17Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232,128,128,232,24,128,128,24Z",opacity:"0.2"}),S.createElement("path",{d:"M90.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L136,43.31V96a8,8,0,0,1-16,0V43.31L101.66,61.66A8,8,0,0,1,90.34,61.66Zm64,132.68L136,212.69V160a8,8,0,0,0-16,0v52.69l-18.34-18.35a8,8,0,0,0-11.32,11.32l32,32a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm83.32-72-32-32a8,8,0,0,0-11.32,11.32L212.69,120H160a8,8,0,0,0,0,16h52.69l-18.35,18.34a8,8,0,0,0,11.32,11.32l32-32A8,8,0,0,0,237.66,122.34ZM43.31,136H96a8,8,0,0,0,0-16H43.31l18.35-18.34A8,8,0,0,0,50.34,90.34l-32,32a8,8,0,0,0,0,11.32l32,32a8,8,0,0,0,11.32-11.32Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M96,136H64v24a8,8,0,0,1-13.66,5.66l-32-32a8,8,0,0,1,0-11.32l32-32A8,8,0,0,1,64,96v24H96a8,8,0,0,1,0,16Zm0-72h24V96a8,8,0,0,0,16,0V64h24a8,8,0,0,0,5.66-13.66l-32-32a8,8,0,0,0-11.32,0l-32,32A8,8,0,0,0,96,64Zm141.66,58.34-32-32A8,8,0,0,0,192,96v24H160a8,8,0,0,0,0,16h32v24a8,8,0,0,0,13.66,5.66l32-32A8,8,0,0,0,237.66,122.34ZM160,192H136V160a8,8,0,0,0-16,0v32H96a8,8,0,0,0-5.66,13.66l32,32a8,8,0,0,0,11.32,0l32-32A8,8,0,0,0,160,192Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M91.76,60.24a6,6,0,0,1,0-8.48l32-32a6,6,0,0,1,8.48,0l32,32a6,6,0,1,1-8.48,8.48L134,38.49V96a6,6,0,0,1-12,0V38.49L100.24,60.24A6,6,0,0,1,91.76,60.24Zm64,135.52L134,217.51V160a6,6,0,0,0-12,0v57.51l-21.76-21.75a6,6,0,0,0-8.48,8.48l32,32a6,6,0,0,0,8.48,0l32-32a6,6,0,0,0-8.48-8.48Zm80.48-72-32-32a6,6,0,0,0-8.48,8.48L217.51,122H160a6,6,0,0,0,0,12h57.51l-21.75,21.76a6,6,0,1,0,8.48,8.48l32-32A6,6,0,0,0,236.24,123.76ZM38.49,134H96a6,6,0,0,0,0-12H38.49l21.75-21.76a6,6,0,0,0-8.48-8.48l-32,32a6,6,0,0,0,0,8.48l32,32a6,6,0,0,0,8.48-8.48Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M90.34,61.66a8,8,0,0,1,0-11.32l32-32a8,8,0,0,1,11.32,0l32,32a8,8,0,0,1-11.32,11.32L136,43.31V96a8,8,0,0,1-16,0V43.31L101.66,61.66A8,8,0,0,1,90.34,61.66Zm64,132.68L136,212.69V160a8,8,0,0,0-16,0v52.69l-18.34-18.35a8,8,0,0,0-11.32,11.32l32,32a8,8,0,0,0,11.32,0l32-32a8,8,0,0,0-11.32-11.32Zm83.32-72-32-32a8,8,0,0,0-11.32,11.32L212.69,120H160a8,8,0,0,0,0,16h52.69l-18.35,18.34a8,8,0,0,0,11.32,11.32l32-32A8,8,0,0,0,237.66,122.34ZM43.31,136H96a8,8,0,0,0,0-16H43.31l18.35-18.34A8,8,0,0,0,50.34,90.34l-32,32a8,8,0,0,0,0,11.32l32,32a8,8,0,0,0,11.32-11.32Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M93.17,58.83a4,4,0,0,1,0-5.66l32-32a4,4,0,0,1,5.66,0l32,32a4,4,0,0,1-5.66,5.66L132,33.66V96a4,4,0,0,1-8,0V33.66L98.83,58.83A4,4,0,0,1,93.17,58.83Zm64,138.34L132,222.34V160a4,4,0,0,0-8,0v62.34L98.83,197.17a4,4,0,0,0-5.66,5.66l32,32a4,4,0,0,0,5.66,0l32-32a4,4,0,0,0-5.66-5.66Zm77.66-72-32-32a4,4,0,0,0-5.66,5.66L222.34,124H160a4,4,0,0,0,0,8h62.34l-25.17,25.17a4,4,0,0,0,5.66,5.66l32-32A4,4,0,0,0,234.83,125.17ZM33.66,132H96a4,4,0,0,0,0-8H33.66L58.83,98.83a4,4,0,0,0-5.66-5.66l-32,32a4,4,0,0,0,0,5.66l32,32a4,4,0,1,0,5.66-5.66Z"}))]]),lv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M235.79,48c-4.27-5.48-12.4-12-26.88-12-17.86,0-40.5,11.7-60.57,31.3-3,2.89-5.74,5.85-8.34,8.84V56a12,12,0,0,0-24,0V76.14c-2.6-3-5.38-6-8.34-8.84C87.59,47.7,65,36,47.09,36c-14.48,0-22.61,6.54-26.88,12C7,65,12,93.91,19.28,122.66c5.75,22.64,17.8,33,28.88,37.69A48.12,48.12,0,0,0,92,228a47.87,47.87,0,0,0,36-16.28A48,48,0,0,0,212,180a48.51,48.51,0,0,0-4.14-19.65c11.08-4.67,23.13-15,28.88-37.69C244,93.91,249,65,235.79,48ZM92,204a24,24,0,0,1-24-24,24.36,24.36,0,0,1,21.31-24.07,12,12,0,0,0-2.64-23.86A47.63,47.63,0,0,0,65.17,140c-8.19-.29-18-4.92-22.63-23.24-7.41-29.18-8.55-47.35-3.39-54C39.74,62,41.3,60,47.09,60,58.3,60,75.91,69.83,90.9,84.47c15.25,14.9,25.1,31.86,25.1,43.2V180A24,24,0,0,1,92,204Zm121.45-87.25C208.81,135.07,199,139.7,190.82,140a47.54,47.54,0,0,0-21.51-7.92,12,12,0,1,0-2.64,23.86A24.36,24.36,0,0,1,188,180a24,24,0,1,1-48,0V127.67c0-11.34,9.85-28.3,25.1-43.2C180.09,69.83,197.7,60,208.91,60c5.79,0,7.35,2,7.94,2.76C222,69.4,220.87,87.57,213.46,116.75Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M225.12,119.71c-7.86,30.94-29.31,32.71-37.36,32.23h-1A36,36,0,1,1,128,180a36,36,0,1,1-58.72-28.06h-1c-8,.48-29.5-1.29-37.36-32.23C22.79,87.84,15.78,48,47.07,48S128,95.8,128,127.67C128,95.8,177.64,48,208.93,48S233.21,87.84,225.12,119.71Z",opacity:"0.2"}),S.createElement("path",{d:"M232.7,50.48C229,45.7,221.84,40,209,40c-16.85,0-38.46,11.28-57.81,30.16A140.07,140.07,0,0,0,136,87.53V56a8,8,0,0,0-16,0V87.53a140.07,140.07,0,0,0-15.15-17.37C85.49,51.28,63.88,40,47,40,34.16,40,27,45.7,23.3,50.48c-6.82,8.77-12.18,24.08-.21,71.2,6.05,23.83,19.51,33,30.63,36.42A44,44,0,0,0,128,205.27a44,44,0,0,0,74.28-47.17c11.12-3.4,24.57-12.59,30.63-36.42C239.63,95.24,244.85,66.1,232.7,50.48ZM92,208A28.12,28.12,0,0,1,88.86,152a8,8,0,1,0-1.76-15.9A43.64,43.64,0,0,0,66.36,144c-8.43.09-22-3.57-27.76-26.26C35.72,106.39,27,71.86,35.94,60.3,37.37,58.46,40.09,56,47,56c27.27,0,73,44.88,73,71.67V180A28,28,0,0,1,92,208ZM217.4,117.74c-5.77,22.69-19.33,26.34-27.77,26.26a43.6,43.6,0,0,0-20.74-7.95,8,8,0,1,0-1.76,15.9A28.11,28.11,0,1,1,136,180V127.67C136,100.88,181.69,56,209,56c6.95,0,9.66,2.46,11.1,4.3C229.05,71.86,220.28,106.39,217.4,117.74Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,100.17a108.42,108.42,0,0,0-8-12.64V56a8,8,0,0,1,16,0V87.53A108.42,108.42,0,0,0,128,100.17ZM232.7,50.48C229,45.7,221.84,40,209,40c-16.85,0-38.46,11.28-57.81,30.16A140.07,140.07,0,0,0,136,87.53V180a8,8,0,0,1-16,0V87.53a140.07,140.07,0,0,0-15.15-17.37C85.49,51.28,63.88,40,47,40,34.16,40,27,45.7,23.3,50.48c-6.82,8.77-12.18,24.08-.21,71.2,6.05,23.83,19.51,33,30.63,36.42A44,44,0,0,0,128,205.27a44,44,0,0,0,74.28-47.17c11.12-3.4,24.57-12.59,30.63-36.42C239.63,95.24,244.85,66.1,232.7,50.48Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M231.1,51.71C226.09,45.27,218.64,42,209,42c-16.33,0-37.41,11.06-56.4,29.59A132,132,0,0,0,134,93.94V56a6,6,0,0,0-12,0V93.94a132,132,0,0,0-18.54-22.35C84.49,53.06,63.4,42,47.07,42c-9.69,0-17.14,3.27-22.15,9.71-5.53,7.11-7.71,17.69-6.66,32.34.91,12.73,4.12,26.53,6.81,37.13,6.28,24.74,20.77,33,31.78,35.68A42,42,0,1,0,128,201.62a42,42,0,1,0,71.16-44.76c11-2.63,25.5-10.94,31.78-35.68C237.55,95.21,242.72,66.65,231.1,51.71ZM92,210a30.12,30.12,0,0,1-3.34-60A6,6,0,0,0,87.35,138a41.71,41.71,0,0,0-20.28,8c-9,.31-24.12-3.16-30.37-27.76-3.25-12.81-11.89-46.83-2.31-59.15C37.05,55.66,41.2,54,47.07,54c12.88,0,31.72,10.28,48,26.18C111.69,96.39,122,114.59,122,127.67V180A30,30,0,0,1,92,210Zm127.31-91.77C213.07,142.83,198,146.29,189,146a41.62,41.62,0,0,0-20.28-8A6,6,0,1,0,167.36,150,30.11,30.11,0,1,1,134,180V127.67c0-13.08,10.32-31.28,26.93-47.49C177.23,64.28,196.07,54,209,54c5.87,0,10,1.66,12.68,5.08C231.21,71.4,222.57,105.42,219.32,118.23Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232.7,50.48C229,45.7,221.84,40,209,40c-16.85,0-38.46,11.28-57.81,30.16A140.07,140.07,0,0,0,136,87.53V56a8,8,0,0,0-16,0V87.53a140.07,140.07,0,0,0-15.15-17.37C85.49,51.28,63.88,40,47,40,34.16,40,27,45.7,23.3,50.48c-6.82,8.77-12.18,24.08-.21,71.2,6.05,23.83,19.51,33,30.63,36.42A44,44,0,0,0,128,205.27a44,44,0,0,0,74.28-47.17c11.12-3.4,24.57-12.59,30.63-36.42C239.63,95.24,244.85,66.1,232.7,50.48ZM92,208A28.12,28.12,0,0,1,88.86,152a8,8,0,1,0-1.76-15.9A43.64,43.64,0,0,0,66.36,144c-8.43.09-22-3.57-27.76-26.26C35.72,106.39,27,71.86,35.94,60.3,37.37,58.46,40.09,56,47,56c27.27,0,73,44.88,73,71.67V180A28,28,0,0,1,92,208ZM217.4,117.74c-5.77,22.69-19.33,26.34-27.77,26.26a43.6,43.6,0,0,0-20.74-7.95,8,8,0,1,0-1.76,15.9A28.11,28.11,0,1,1,136,180V127.67C136,100.88,181.69,56,209,56c6.95,0,9.66,2.46,11.1,4.3C229.05,71.86,220.28,106.39,217.4,117.74Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M229.5,52.94C224.89,47,218,44,208.93,44c-25.86,0-61.28,28.73-76.93,57.28V56a4,4,0,0,0-8,0v45.28C108.35,72.73,72.93,44,47.07,44c-9,0-16,3-20.57,8.94-11.1,14.26-6,42.25.5,67.75,3.67,14.42,10.55,24.64,20.48,30.38a36.79,36.79,0,0,0,12.75,4.45A40,40,0,1,0,128,197.43a40,40,0,1,0,67.77-41.9,36.82,36.82,0,0,0,12.75-4.46c9.93-5.74,16.81-16,20.48-30.38C235.47,95.19,240.6,67.2,229.5,52.94ZM92,212a32.12,32.12,0,0,1-3.56-64,4,4,0,0,0-.88-8A39.64,39.64,0,0,0,67.78,148c-22.8,1.24-30.68-20-33-29.24-5.65-22.24-11-49.26-1.95-60.87C35.87,53.91,40.54,52,47.07,52,76.55,52,124,98.68,124,127.67V180A32,32,0,0,1,92,212Zm129.24-93.28c-2.34,9.22-10.22,30.47-33,29.24A39.68,39.68,0,0,0,168.44,140a4,4,0,0,0-.88,8A32.1,32.1,0,1,1,132,180V127.67c0-29,47.45-75.67,76.93-75.67,6.53,0,11.2,1.91,14.26,5.85C232.22,69.46,226.89,96.48,221.24,118.72Z"}))]]),cv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M168.49,199.51a12,12,0,0,1-17,17l-80-80a12,12,0,0,1,0-17l80-80a12,12,0,0,1,17,17L97,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M160,48V208L80,128Z",opacity:"0.2"}),S.createElement("path",{d:"M163.06,40.61a8,8,0,0,0-8.72,1.73l-80,80a8,8,0,0,0,0,11.32l80,80A8,8,0,0,0,168,208V48A8,8,0,0,0,163.06,40.61ZM152,188.69,91.31,128,152,67.31Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M168,48V208a8,8,0,0,1-13.66,5.66l-80-80a8,8,0,0,1,0-11.32l80-80A8,8,0,0,1,168,48Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M164.24,203.76a6,6,0,1,1-8.48,8.48l-80-80a6,6,0,0,1,0-8.48l80-80a6,6,0,0,1,8.48,8.48L88.49,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M165.66,202.34a8,8,0,0,1-11.32,11.32l-80-80a8,8,0,0,1,0-11.32l80-80a8,8,0,0,1,11.32,11.32L91.31,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M162.83,205.17a4,4,0,0,1-5.66,5.66l-80-80a4,4,0,0,1,0-5.66l80-80a4,4,0,1,1,5.66,5.66L85.66,128Z"}))]]),uv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M184.49,136.49l-80,80a12,12,0,0,1-17-17L159,128,87.51,56.49a12,12,0,1,1,17-17l80,80A12,12,0,0,1,184.49,136.49Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M176,128,96,208V48Z",opacity:"0.2"}),S.createElement("path",{d:"M181.66,122.34l-80-80A8,8,0,0,0,88,48V208a8,8,0,0,0,13.66,5.66l80-80A8,8,0,0,0,181.66,122.34ZM104,188.69V67.31L164.69,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M181.66,133.66l-80,80A8,8,0,0,1,88,208V48a8,8,0,0,1,13.66-5.66l80,80A8,8,0,0,1,181.66,133.66Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M180.24,132.24l-80,80a6,6,0,0,1-8.48-8.48L167.51,128,91.76,52.24a6,6,0,0,1,8.48-8.48l80,80A6,6,0,0,1,180.24,132.24Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178.83,130.83l-80,80a4,4,0,0,1-5.66-5.66L170.34,128,93.17,50.83a4,4,0,0,1,5.66-5.66l80,80A4,4,0,0,1,178.83,130.83Z"}))]]),dv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,76a31.85,31.85,0,0,0-11.21,2,32,32,0,0,0-48.79-11A32,32,0,0,0,76,92v16H68a32,32,0,0,0-32,32v12a92,92,0,0,0,184,0V108A32,32,0,0,0,188,76Zm8,76a68,68,0,0,1-136,0V140a8,8,0,0,1,8-8h8v20a12,12,0,0,0,24,0V92a8,8,0,0,1,16,0v28a12,12,0,0,0,24,0V92a8,8,0,0,1,16,0v28a12,12,0,0,0,24,0V108a8,8,0,0,1,16,0Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,108v44a80,80,0,0,1-160,0V140a20,20,0,0,1,20-20H88V92a20,20,0,0,1,40,0,20,20,0,0,1,40,0v16a20,20,0,0,1,40,0Z",opacity:"0.2"}),S.createElement("path",{d:"M188,80a27.79,27.79,0,0,0-13.36,3.4,28,28,0,0,0-46.64-11A28,28,0,0,0,80,92v20H68a28,28,0,0,0-28,28v12a88,88,0,0,0,176,0V108A28,28,0,0,0,188,80Zm12,72a72,72,0,0,1-144,0V140a12,12,0,0,1,12-12H80v24a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V108a12,12,0,0,1,24,0Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,104v48a88,88,0,0,1-176,0V136a16,16,0,0,1,32,0v8a8,8,0,0,0,16,0V88a16,16,0,0,1,32,0v16a8,8,0,0,0,16,0V88a16,16,0,0,1,32,0v16a8,8,0,0,0,16,0,16,16,0,0,1,32,0Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,82a25.85,25.85,0,0,0-14.59,4.49A26,26,0,0,0,128,75.41,26,26,0,0,0,82,92v22H68a26,26,0,0,0-26,26v12a86,86,0,0,0,172,0V108A26,26,0,0,0,188,82Zm14,70a74,74,0,0,1-148,0V140a14,14,0,0,1,14-14H82v26a6,6,0,0,0,12,0V92a14,14,0,0,1,28,0v28a6,6,0,0,0,12,0V92a14,14,0,0,1,28,0v28a6,6,0,0,0,12,0V108a14,14,0,0,1,28,0Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,80a27.79,27.79,0,0,0-13.36,3.4,28,28,0,0,0-46.64-11A28,28,0,0,0,80,92v20H68a28,28,0,0,0-28,28v12a88,88,0,0,0,176,0V108A28,28,0,0,0,188,80Zm12,72a72,72,0,0,1-144,0V140a12,12,0,0,1,12-12H80v24a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V92a12,12,0,0,1,24,0v28a8,8,0,0,0,16,0V108a12,12,0,0,1,24,0Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M188,84a23.87,23.87,0,0,0-16.07,6.2A24,24,0,0,0,128,78.75,24,24,0,0,0,84,92v24H68a24,24,0,0,0-24,24v12a84,84,0,0,0,168,0V108A24,24,0,0,0,188,84Zm16,68a76,76,0,0,1-152,0V140a16,16,0,0,1,16-16H84v28a4,4,0,0,0,8,0V92a16,16,0,0,1,32,0v28a4,4,0,0,0,8,0V92a16,16,0,0,1,32,0v28a4,4,0,0,0,8,0V108a16,16,0,0,1,32,0Z"}))]]),hv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,36c-20.09,0-37.92,7.93-50,21.56C115.92,43.93,98.09,36,78,36a66.08,66.08,0,0,0-66,66c0,72.34,105.81,130.14,110.31,132.57a12,12,0,0,0,11.38,0C138.19,232.14,244,174.34,244,102A66.08,66.08,0,0,0,178,36Zm-5.49,142.36A328.69,328.69,0,0,1,128,210.16a328.69,328.69,0,0,1-44.51-31.8C61.82,159.77,36,131.42,36,102A42,42,0,0,1,78,60c17.8,0,32.7,9.4,38.89,24.54a12,12,0,0,0,22.22,0C145.3,69.4,160.2,60,178,60a42,42,0,0,1,42,42C220,131.42,194.18,159.77,172.51,178.36Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232,102c0,66-104,122-104,122S24,168,24,102A54,54,0,0,1,78,48c22.59,0,41.94,12.31,50,32,8.06-19.69,27.41-32,50-32A54,54,0,0,1,232,102Z",opacity:"0.2"}),S.createElement("path",{d:"M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,42c-21,0-39.26,9.47-50,25.34C117.26,51.47,99,42,78,42a60.07,60.07,0,0,0-60,60c0,29.2,18.2,59.59,54.1,90.31a334.68,334.68,0,0,0,53.06,37,6,6,0,0,0,5.68,0,334.68,334.68,0,0,0,53.06-37C219.8,161.59,238,131.2,238,102A60.07,60.07,0,0,0,178,42ZM128,217.11C111.59,207.64,30,157.72,30,102A48.05,48.05,0,0,1,78,54c20.28,0,37.31,10.83,44.45,28.27a6,6,0,0,0,11.1,0C140.69,64.83,157.72,54,178,54a48.05,48.05,0,0,1,48,48C226,157.72,144.41,207.64,128,217.11Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,40c-20.65,0-38.73,8.88-50,23.89C116.73,48.88,98.65,40,78,40a62.07,62.07,0,0,0-62,62c0,70,103.79,126.66,108.21,129a8,8,0,0,0,7.58,0C136.21,228.66,240,172,240,102A62.07,62.07,0,0,0,178,40ZM128,214.8C109.74,204.16,32,155.69,32,102A46.06,46.06,0,0,1,78,56c19.45,0,35.78,10.36,42.6,27a8,8,0,0,0,14.8,0c6.82-16.67,23.15-27,42.6-27a46.06,46.06,0,0,1,46,46C224,155.61,146.24,204.15,128,214.8Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M178,44c-21.44,0-39.92,10.19-50,27.07C117.92,54.19,99.44,44,78,44a58.07,58.07,0,0,0-58,58c0,28.59,18,58.47,53.4,88.79a333.81,333.81,0,0,0,52.7,36.73,4,4,0,0,0,3.8,0,333.81,333.81,0,0,0,52.7-36.73C218,160.47,236,130.59,236,102A58.07,58.07,0,0,0,178,44ZM128,219.42c-14-8-100-59.35-100-117.42A50.06,50.06,0,0,1,78,52c21.11,0,38.85,11.31,46.3,29.51a4,4,0,0,0,7.4,0C139.15,63.31,156.89,52,178,52a50.06,50.06,0,0,1,50,50C228,160,142,211.46,128,219.42Z"}))]]),fv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M156,112a12,12,0,0,1-12,12H80a12,12,0,0,1,0-24h64A12,12,0,0,1,156,112Zm76.49,120.49a12,12,0,0,1-17,0L168,185a92.12,92.12,0,1,1,17-17l47.54,47.53A12,12,0,0,1,232.49,232.49ZM112,180a68,68,0,1,0-68-68A68.08,68.08,0,0,0,112,180Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z",opacity:"0.2"}),S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Zm112,0a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM144,120H80a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M150,112a6,6,0,0,1-6,6H80a6,6,0,0,1,0-12h64A6,6,0,0,1,150,112Zm78.24,116.24a6,6,0,0,1-8.48,0l-51.38-51.38a86.15,86.15,0,1,1,8.48-8.48l51.38,51.38A6,6,0,0,1,228.24,228.24ZM112,186a74,74,0,1,0-74-74A74.09,74.09,0,0,0,112,186Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M152,112a8,8,0,0,1-8,8H80a8,8,0,0,1,0-16h64A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M148,112a4,4,0,0,1-4,4H80a4,4,0,0,1,0-8h64A4,4,0,0,1,148,112Zm78.83,114.83a4,4,0,0,1-5.66,0l-52.7-52.7a84.1,84.1,0,1,1,5.66-5.66l52.7,52.7A4,4,0,0,1,226.83,226.83ZM112,188a76,76,0,1,0-76-76A76.08,76.08,0,0,0,112,188Z"}))]]),pv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M156,112a12,12,0,0,1-12,12H124v20a12,12,0,0,1-24,0V124H80a12,12,0,0,1,0-24h20V80a12,12,0,0,1,24,0v20h20A12,12,0,0,1,156,112Zm76.49,120.49a12,12,0,0,1-17,0L168,185a92.12,92.12,0,1,1,17-17l47.54,47.53A12,12,0,0,1,232.49,232.49ZM112,180a68,68,0,1,0-68-68A68.08,68.08,0,0,0,112,180Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z",opacity:"0.2"}),S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Zm112,0a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM144,120H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24a8,8,0,0,1,0,16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M150,112a6,6,0,0,1-6,6H118v26a6,6,0,0,1-12,0V118H80a6,6,0,0,1,0-12h26V80a6,6,0,0,1,12,0v26h26A6,6,0,0,1,150,112Zm78.24,116.24a6,6,0,0,1-8.48,0l-51.38-51.38a86.15,86.15,0,1,1,8.48-8.48l51.38,51.38A6,6,0,0,1,228.24,228.24ZM112,186a74,74,0,1,0-74-74A74.09,74.09,0,0,0,112,186Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M152,112a8,8,0,0,1-8,8H120v24a8,8,0,0,1-16,0V120H80a8,8,0,0,1,0-16h24V80a8,8,0,0,1,16,0v24h24A8,8,0,0,1,152,112Zm77.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88.11,88.11,0,1,1,11.31-11.31l50.07,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M148,112a4,4,0,0,1-4,4H116v28a4,4,0,0,1-8,0V116H80a4,4,0,0,1,0-8h28V80a4,4,0,0,1,8,0v28h28A4,4,0,0,1,148,112Zm78.83,114.83a4,4,0,0,1-5.66,0l-52.7-52.7a84.1,84.1,0,1,1,5.66-5.66l52.7,52.7A4,4,0,0,1,226.83,226.83ZM112,188a76,76,0,1,0-76-76A76.08,76.08,0,0,0,112,188Z"}))]]),mv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M236.37,139.4a12,12,0,0,0-12-3A84.07,84.07,0,0,1,119.6,31.59a12,12,0,0,0-15-15A108.86,108.86,0,0,0,49.69,55.07,108,108,0,0,0,136,228a107.09,107.09,0,0,0,64.93-21.69,108.86,108.86,0,0,0,38.44-54.94A12,12,0,0,0,236.37,139.4Zm-49.88,47.74A84,84,0,0,1,68.86,69.51,84.93,84.93,0,0,1,92.27,48.29Q92,52.13,92,56A108.12,108.12,0,0,0,200,164q3.87,0,7.71-.27A84.79,84.79,0,0,1,186.49,187.14Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M227.89,147.89A96,96,0,1,1,108.11,28.11,96.09,96.09,0,0,0,227.89,147.89Z",opacity:"0.2"}),S.createElement("path",{d:"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232.13,143.64a6,6,0,0,0-6-1.49A90.07,90.07,0,0,1,113.86,29.85a6,6,0,0,0-7.49-7.48A102.88,102.88,0,0,0,54.48,58.68,102,102,0,0,0,197.32,201.52a102.88,102.88,0,0,0,36.31-51.89A6,6,0,0,0,232.13,143.64Zm-42,48.29a90,90,0,0,1-126-126A90.9,90.9,0,0,1,99.65,37.66,102.06,102.06,0,0,0,218.34,156.35,90.9,90.9,0,0,1,190.1,191.93Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M230.72,145.06a4,4,0,0,0-4-1A92.08,92.08,0,0,1,111.94,29.27a4,4,0,0,0-5-5A100.78,100.78,0,0,0,56.08,59.88a100,100,0,0,0,140,140,100.78,100.78,0,0,0,35.59-50.87A4,4,0,0,0,230.72,145.06ZM191.3,193.53A92,92,0,0,1,62.47,64.7a93,93,0,0,1,39.88-30.35,100.09,100.09,0,0,0,119.3,119.3A93,93,0,0,1,191.3,193.53Z"}))]]),gv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,28H160a20,20,0,0,0-20,20V208a20,20,0,0,0,20,20h40a20,20,0,0,0,20-20V48A20,20,0,0,0,200,28Zm-4,176H164V52h32ZM96,28H56A20,20,0,0,0,36,48V208a20,20,0,0,0,20,20H96a20,20,0,0,0,20-20V48A20,20,0,0,0,96,28ZM92,204H60V52H92Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,48V208a8,8,0,0,1-8,8H160a8,8,0,0,1-8-8V48a8,8,0,0,1,8-8h40A8,8,0,0,1,208,48ZM96,40H56a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8H96a8,8,0,0,0,8-8V48A8,8,0,0,0,96,40Z",opacity:"0.2"}),S.createElement("path",{d:"M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,34H160a14,14,0,0,0-14,14V208a14,14,0,0,0,14,14h40a14,14,0,0,0,14-14V48A14,14,0,0,0,200,34Zm2,174a2,2,0,0,1-2,2H160a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2h40a2,2,0,0,1,2,2ZM96,34H56A14,14,0,0,0,42,48V208a14,14,0,0,0,14,14H96a14,14,0,0,0,14-14V48A14,14,0,0,0,96,34Zm2,174a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V48a2,2,0,0,1,2-2H96a2,2,0,0,1,2,2Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,32H160a16,16,0,0,0-16,16V208a16,16,0,0,0,16,16h40a16,16,0,0,0,16-16V48A16,16,0,0,0,200,32Zm0,176H160V48h40ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Zm0,176H56V48H96Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M200,36H160a12,12,0,0,0-12,12V208a12,12,0,0,0,12,12h40a12,12,0,0,0,12-12V48A12,12,0,0,0,200,36Zm4,172a4,4,0,0,1-4,4H160a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4h40a4,4,0,0,1,4,4ZM96,36H56A12,12,0,0,0,44,48V208a12,12,0,0,0,12,12H96a12,12,0,0,0,12-12V48A12,12,0,0,0,96,36Zm4,172a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V48a4,4,0,0,1,4-4H96a4,4,0,0,1,4,4Z"}))]]),vv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M234.49,111.07,90.41,22.94A20,20,0,0,0,60,39.87V216.13a20,20,0,0,0,30.41,16.93l144.08-88.13a19.82,19.82,0,0,0,0-33.86ZM84,208.85V47.15L216.16,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M228.23,134.69,84.15,222.81A8,8,0,0,1,72,216.12V39.88a8,8,0,0,1,12.15-6.69l144.08,88.12A7.82,7.82,0,0,1,228.23,134.69Z",opacity:"0.2"}),S.createElement("path",{d:"M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M231.36,116.19,87.28,28.06a14,14,0,0,0-14.18-.27A13.69,13.69,0,0,0,66,39.87V216.13a13.69,13.69,0,0,0,7.1,12.08,14,14,0,0,0,14.18-.27l144.08-88.13a13.82,13.82,0,0,0,0-23.62Zm-6.26,13.38L81,217.7a2,2,0,0,1-2.06,0,1.78,1.78,0,0,1-1-1.61V39.87a1.78,1.78,0,0,1,1-1.61A2.06,2.06,0,0,1,80,38a2,2,0,0,1,1,.31L225.1,126.43a1.82,1.82,0,0,1,0,3.14Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M232.4,114.49,88.32,26.35a16,16,0,0,0-16.2-.3A15.86,15.86,0,0,0,64,39.87V216.13A15.94,15.94,0,0,0,80,232a16.07,16.07,0,0,0,8.36-2.35L232.4,141.51a15.81,15.81,0,0,0,0-27ZM80,215.94V40l143.83,88Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M230.32,117.9,86.24,29.79a11.91,11.91,0,0,0-12.17-.23A11.71,11.71,0,0,0,68,39.89V216.11a11.71,11.71,0,0,0,6.07,10.33,11.91,11.91,0,0,0,12.17-.23L230.32,138.1a11.82,11.82,0,0,0,0-20.2Zm-4.18,13.37L82.06,219.39a4,4,0,0,1-4.07.07,3.77,3.77,0,0,1-2-3.35V39.89a3.77,3.77,0,0,1,2-3.35,4,4,0,0,1,4.07.07l144.08,88.12a3.8,3.8,0,0,1,0,6.54Z"}))]]),xv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212ZM76,108a16,16,0,1,1,16,16A16,16,0,0,1,76,108Zm112,0a12,12,0,0,1-12,12H152a12,12,0,0,1,0-24h24A12,12,0,0,1,188,108Zm-9.61,50c-11,19.06-29.39,30-50.39,30s-39.36-10.93-50.39-30a12,12,0,0,1,20.78-12c3.89,6.73,12.91,18,29.61,18s25.72-11.28,29.61-18a12,12,0,1,1,20.78,12Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z",opacity:"0.2"}),S.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm104,0a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h24A8,8,0,0,1,184,108Zm-9.08,48c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24ZM92,96a12,12,0,1,1-12,12A12,12,0,0,1,92,96Zm82.92,60c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8ZM184,116H152a8,8,0,0,1,0-16h32a8,8,0,0,1,0,16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218ZM82,108a10,10,0,1,1,10,10A10,10,0,0,1,82,108Zm100,0a6,6,0,0,1-6,6H152a6,6,0,0,1,0-12h24A6,6,0,0,1,182,108Zm-8.81,47c-9.92,17.16-26.39,27-45.19,27s-35.27-9.84-45.19-27a6,6,0,0,1,10.38-6c7.84,13.54,20.2,21,34.81,21s27-7.46,34.81-21a6,6,0,1,1,10.38,6Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm104,0a8,8,0,0,1-8,8H152a8,8,0,0,1,0-16h24A8,8,0,0,1,184,108Zm-9.08,48c-10.29,17.79-27.39,28-46.92,28s-36.63-10.2-46.93-28a8,8,0,1,1,13.86-8c7.46,12.91,19.2,20,33.07,20s25.61-7.1,33.08-20a8,8,0,1,1,13.84,8Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28Zm0,192a92,92,0,1,1,92-92A92.1,92.1,0,0,1,128,220ZM84,108a8,8,0,1,1,8,8A8,8,0,0,1,84,108Zm96,0a4,4,0,0,1-4,4H152a4,4,0,0,1,0-8h24A4,4,0,0,1,180,108Zm-8.54,46c-9.55,16.52-25.39,26-43.46,26s-33.91-9.48-43.46-26a4,4,0,0,1,6.92-4c8.21,14.19,21.19,22,36.54,22s28.33-7.81,36.54-22a4,4,0,1,1,6.92,4Z"}))]]),_v=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M199,125.31l-49.88-18.39L130.69,57a19.92,19.92,0,0,0-37.38,0L74.92,106.92,25,125.31a19.92,19.92,0,0,0,0,37.38l49.88,18.39L93.31,231a19.92,19.92,0,0,0,37.38,0l18.39-49.88L199,162.69a19.92,19.92,0,0,0,0-37.38Zm-63.38,35.16a12,12,0,0,0-7.11,7.11L112,212.28l-16.47-44.7a12,12,0,0,0-7.11-7.11L43.72,144l44.7-16.47a12,12,0,0,0,7.11-7.11L112,75.72l16.47,44.7a12,12,0,0,0,7.11,7.11L180.28,144ZM140,40a12,12,0,0,1,12-12h12V16a12,12,0,0,1,24,0V28h12a12,12,0,0,1,0,24H188V64a12,12,0,0,1-24,0V52H152A12,12,0,0,1,140,40ZM252,88a12,12,0,0,1-12,12h-4v4a12,12,0,0,1-24,0v-4h-4a12,12,0,0,1,0-24h4V72a12,12,0,0,1,24,0v4h4A12,12,0,0,1,252,88Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z",opacity:"0.2"}),S.createElement("path",{d:"M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,144a15.78,15.78,0,0,1-10.42,14.94L146,178l-19,51.62a15.92,15.92,0,0,1-29.88,0L78,178l-51.62-19a15.92,15.92,0,0,1,0-29.88L78,110l19-51.62a15.92,15.92,0,0,1,29.88,0L146,110l51.62,19A15.78,15.78,0,0,1,208,144ZM152,48h16V64a8,8,0,0,0,16,0V48h16a8,8,0,0,0,0-16H184V16a8,8,0,0,0-16,0V32H152a8,8,0,0,0,0,16Zm88,32h-8V72a8,8,0,0,0-16,0v8h-8a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0V96h8a8,8,0,0,0,0-16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M196.89,130.94,144.4,111.6,125.06,59.11a13.92,13.92,0,0,0-26.12,0L79.6,111.6,27.11,130.94a13.92,13.92,0,0,0,0,26.12L79.6,176.4l19.34,52.49a13.92,13.92,0,0,0,26.12,0L144.4,176.4l52.49-19.34a13.92,13.92,0,0,0,0-26.12Zm-4.15,14.86-55.08,20.3a6,6,0,0,0-3.56,3.56l-20.3,55.08a1.92,1.92,0,0,1-3.6,0L89.9,169.66a6,6,0,0,0-3.56-3.56L31.26,145.8a1.92,1.92,0,0,1,0-3.6l55.08-20.3a6,6,0,0,0,3.56-3.56l20.3-55.08a1.92,1.92,0,0,1,3.6,0l20.3,55.08a6,6,0,0,0,3.56,3.56l55.08,20.3a1.92,1.92,0,0,1,0,3.6ZM146,40a6,6,0,0,1,6-6h18V16a6,6,0,0,1,12,0V34h18a6,6,0,0,1,0,12H182V64a6,6,0,0,1-12,0V46H152A6,6,0,0,1,146,40ZM246,88a6,6,0,0,1-6,6H230v10a6,6,0,0,1-12,0V94H208a6,6,0,0,1,0-12h10V72a6,6,0,0,1,12,0V82h10A6,6,0,0,1,246,88Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M196.2,132.81l-53.36-19.65L123.19,59.8a11.93,11.93,0,0,0-22.38,0L81.16,113.16,27.8,132.81a11.93,11.93,0,0,0,0,22.38l53.36,19.65,19.65,53.36a11.93,11.93,0,0,0,22.38,0l19.65-53.36,53.36-19.65a11.93,11.93,0,0,0,0-22.38Zm-2.77,14.87L138.35,168a4,4,0,0,0-2.37,2.37l-20.3,55.08a3.92,3.92,0,0,1-7.36,0L88,170.35A4,4,0,0,0,85.65,168l-55.08-20.3a3.92,3.92,0,0,1,0-7.36L85.65,120A4,4,0,0,0,88,117.65l20.3-55.08a3.92,3.92,0,0,1,7.36,0L136,117.65a4,4,0,0,0,2.37,2.37l55.08,20.3a3.92,3.92,0,0,1,0,7.36ZM148,40a4,4,0,0,1,4-4h20V16a4,4,0,0,1,8,0V36h20a4,4,0,0,1,0,8H180V64a4,4,0,0,1-8,0V44H152A4,4,0,0,1,148,40Zm96,48a4,4,0,0,1-4,4H228v12a4,4,0,0,1-8,0V92H208a4,4,0,0,1,0-8h12V72a4,4,0,0,1,8,0V84h12A4,4,0,0,1,244,88Z"}))]]),yv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M157.27,21.22a12,12,0,0,0-12.64,1.31L75.88,76H32A20,20,0,0,0,12,96v64a20,20,0,0,0,20,20H75.88l68.75,53.47A12,12,0,0,0,164,224V32A12,12,0,0,0,157.27,21.22ZM36,100H68v56H36Zm104,99.46L92,162.13V93.87l48-37.33ZM212,128a44,44,0,0,1-11,29.11,12,12,0,1,1-18-15.88,20,20,0,0,0,0-26.43,12,12,0,0,1,18-15.86A43.94,43.94,0,0,1,212,128Zm40,0a83.87,83.87,0,0,1-21.39,56,12,12,0,0,1-17.89-16,60,60,0,0,0,0-80,12,12,0,1,1,17.88-16A83.87,83.87,0,0,1,252,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M80,88v80H32a8,8,0,0,1-8-8V96a8,8,0,0,1,8-8Z",opacity:"0.2"}),S.createElement("path",{d:"M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M160,32.25V223.69a8.29,8.29,0,0,1-3.91,7.18,8,8,0,0,1-9-.56l-65.57-51A4,4,0,0,1,80,176.16V79.84a4,4,0,0,1,1.55-3.15l65.57-51a8,8,0,0,1,10,.16A8.27,8.27,0,0,1,160,32.25ZM60,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H60a4,4,0,0,0,4-4V84A4,4,0,0,0,60,80Zm126.77,20.84a8,8,0,0,0-.72,11.3,24,24,0,0,1,0,31.72,8,8,0,1,0,12,10.58,40,40,0,0,0,0-52.88A8,8,0,0,0,186.74,100.84Zm40.89-26.17a8,8,0,1,0-11.92,10.66,64,64,0,0,1,0,85.34,8,8,0,1,0,11.92,10.66,80,80,0,0,0,0-106.66Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M154.64,26.61a6,6,0,0,0-6.32.65L77.94,82H32A14,14,0,0,0,18,96v64a14,14,0,0,0,14,14H77.94l70.38,54.74A6,6,0,0,0,158,224V32A6,6,0,0,0,154.64,26.61ZM30,160V96a2,2,0,0,1,2-2H74v68H32A2,2,0,0,1,30,160Zm116,51.73L86,165.07V90.93l60-46.66Zm50.53-108.85a38,38,0,0,1,0,50.24,6,6,0,1,1-9-7.94,26,26,0,0,0,0-34.37,6,6,0,0,1,9-7.93ZM246,128a77.86,77.86,0,0,1-19.86,52,6,6,0,1,1-8.94-8,66,66,0,0,0,0-88,6,6,0,1,1,8.94-8A77.86,77.86,0,0,1,246,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M155.51,24.81a8,8,0,0,0-8.42.88L77.25,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V32A8,8,0,0,0,155.51,24.81ZM32,96H72v64H32ZM144,207.64,88,164.09V91.91l56-43.55Zm54-106.08a40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.58,24,24,0,0,0,0-31.72,8,8,0,0,1,12-10.58ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M153.76,28.41a4,4,0,0,0-4.22.43L78.63,84H32A12,12,0,0,0,20,96v64a12,12,0,0,0,12,12H78.63l70.91,55.16A4.07,4.07,0,0,0,152,228a3.92,3.92,0,0,0,1.76-.41A4,4,0,0,0,156,224V32A4,4,0,0,0,153.76,28.41ZM28,160V96a4,4,0,0,1,4-4H76v72H32A4,4,0,0,1,28,160Zm120,55.82L84,166V90l64-49.78Zm47-111.61a36,36,0,0,1,0,47.59,4,4,0,1,1-6-5.3,28,28,0,0,0,0-37,4,4,0,0,1,6-5.28ZM244,128a75.88,75.88,0,0,1-19.35,50.67,4,4,0,0,1-6-5.34,68,68,0,0,0,0-90.66,4,4,0,0,1,6-5.34A75.88,75.88,0,0,1,244,128Z"}))]]),Mv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M56.88,31.93A12,12,0,1,0,39.12,48.07L64.51,76H32A20,20,0,0,0,12,96v64a20,20,0,0,0,20,20H75.88l68.75,53.47A12,12,0,0,0,164,224V185.44l35.12,38.63a12,12,0,0,0,17.76-16.14ZM36,100H68v56H36Zm104,99.46L92,162.13V106.24L140,159Zm-31-134a12,12,0,0,1,2.11-16.84l33.51-26.07A12,12,0,0,1,164,32V94.94a12,12,0,0,1-24,0V56.54l-14.15,11A12,12,0,0,1,109,65.44Zm74,49.35a12,12,0,0,1,18-15.85,44,44,0,0,1,5.55,50.21,12,12,0,0,1-21-11.55A19.67,19.67,0,0,0,188,128,20,20,0,0,0,183,114.79ZM252,128a84.18,84.18,0,0,1-19.11,53.35,12,12,0,1,1-18.53-15.25A60,60,0,0,0,212.73,88a12,12,0,1,1,17.88-16A83.87,83.87,0,0,1,252,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M80,88v80H32a8,8,0,0,1-8-8V96a8,8,0,0,1,8-8Z",opacity:"0.2"}),S.createElement("path",{d:"M53.92,34.62A8,8,0,1,0,42.08,45.38L73.55,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V175.09l42.08,46.29a8,8,0,1,0,11.84-10.76ZM32,96H72v64H32ZM144,207.64,88,164.09V95.89l56,61.6Zm42-63.77a24,24,0,0,0,0-31.72,8,8,0,1,1,12-10.57,40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.59Zm-80.16-76a8,8,0,0,1,1.4-11.23l39.85-31A8,8,0,0,1,160,32v74.83a8,8,0,0,1-16,0V48.36l-26.94,21A8,8,0,0,1,105.84,67.91ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M213.92,210.62a8,8,0,1,1-11.84,10.76L160,175.09v48.6a8.29,8.29,0,0,1-3.91,7.18,8,8,0,0,1-9-.56l-65.55-51A4,4,0,0,1,80,176.18V87.09L42.08,45.38A8,8,0,1,1,53.92,34.62Zm-27.21-55.46a8,8,0,0,0,11.29-.7,40,40,0,0,0,0-52.88,8,8,0,1,0-12,10.57,24,24,0,0,1,0,31.72A8,8,0,0,0,186.71,155.16Zm40.92-80.49a8,8,0,1,0-11.92,10.66,64,64,0,0,1,0,85.34,8,8,0,1,0,11.92,10.66,80,80,0,0,0,0-106.66ZM153,119.87a4,4,0,0,0,7-2.7V32.25a8.27,8.27,0,0,0-2.88-6.4,8,8,0,0,0-10-.16L103.83,59.33a4,4,0,0,0-.5,5.85ZM60,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H60a4,4,0,0,0,4-4V84A4,4,0,0,0,60,80Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M52.44,36A6,6,0,0,0,43.56,44L78,81.94l-.08.06H32A14,14,0,0,0,18,96v64a14,14,0,0,0,14,14H77.94l70.38,54.74A6,6,0,0,0,158,224V169.92L203.56,220a6,6,0,0,0,8.88-8.08ZM30,160V96a2,2,0,0,1,2-2H74v68H32A2,2,0,0,1,30,160Zm116,51.73L86,165.07V90.93l.11-.08L146,156.72Zm41.5-66.53a26,26,0,0,0,0-34.37,6,6,0,1,1,9-7.93,38,38,0,0,1,0,50.24,6,6,0,0,1-9-7.94ZM107.41,66.68a6,6,0,0,1,1.06-8.42l39.85-31A6,6,0,0,1,158,32v74.83a6,6,0,0,1-12,0V44.27L115.83,67.73A6,6,0,0,1,107.41,66.68ZM246,128a77.86,77.86,0,0,1-19.86,52,6,6,0,1,1-8.94-8,66,66,0,0,0,0-88,6,6,0,1,1,8.94-8A77.86,77.86,0,0,1,246,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M53.92,34.62A8,8,0,1,0,42.08,45.38L73.55,80H32A16,16,0,0,0,16,96v64a16,16,0,0,0,16,16H77.25l69.84,54.31A8,8,0,0,0,160,224V175.09l42.08,46.29a8,8,0,1,0,11.84-10.76ZM32,96H72v64H32ZM144,207.64,88,164.09V95.89l56,61.6Zm42-63.77a24,24,0,0,0,0-31.72,8,8,0,1,1,12-10.57,40,40,0,0,1,0,52.88,8,8,0,0,1-12-10.59Zm-80.16-76a8,8,0,0,1,1.4-11.23l39.85-31A8,8,0,0,1,160,32v74.83a8,8,0,0,1-16,0V48.36l-26.94,21A8,8,0,0,1,105.84,67.91ZM248,128a79.9,79.9,0,0,1-20.37,53.34,8,8,0,0,1-11.92-10.67,64,64,0,0,0,0-85.33,8,8,0,1,1,11.92-10.67A79.83,79.83,0,0,1,248,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M51,37.31A4,4,0,0,0,45,42.69L81,82.19,78.63,84H32A12,12,0,0,0,20,96v64a12,12,0,0,0,12,12H78.63l70.91,55.16A4.07,4.07,0,0,0,152,228a3.92,3.92,0,0,0,1.76-.41A4,4,0,0,0,156,224V164.75l49,53.94a4,4,0,1,0,5.92-5.38ZM28,160V96a4,4,0,0,1,4-4H76v72H32A4,4,0,0,1,28,160Zm120,55.82L84,166V90l2.35-1.83L148,156Zm41-69.3a28,28,0,0,0,0-37,4,4,0,1,1,6-5.29,36,36,0,0,1,0,47.59,4,4,0,1,1-6-5.29ZM109,65.45a4,4,0,0,1,.7-5.61l39.85-31A4,4,0,0,1,156,32v74.83a4,4,0,0,1-8,0V40.18l-33.39,26A4,4,0,0,1,109,65.45ZM244,128a75.88,75.88,0,0,1-19.35,50.67,4,4,0,0,1-6-5.34,68,68,0,0,0,0-90.66,4,4,0,0,1,6-5.34A75.88,75.88,0,0,1,244,128Z"}))]]),Sv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M184,128a56,56,0,1,1-56-56A56,56,0,0,1,184,128Z",opacity:"0.2"}),S.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M122,40V16a6,6,0,0,1,12,0V40a6,6,0,0,1-12,0Zm68,88a62,62,0,1,1-62-62A62.07,62.07,0,0,1,190,128Zm-12,0a50,50,0,1,0-50,50A50.06,50.06,0,0,0,178,128ZM59.76,68.24a6,6,0,1,0,8.48-8.48l-16-16a6,6,0,0,0-8.48,8.48Zm0,119.52-16,16a6,6,0,1,0,8.48,8.48l16-16a6,6,0,1,0-8.48-8.48ZM192,70a6,6,0,0,0,4.24-1.76l16-16a6,6,0,0,0-8.48-8.48l-16,16A6,6,0,0,0,192,70Zm4.24,117.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48-8.48ZM46,128a6,6,0,0,0-6-6H16a6,6,0,0,0,0,12H40A6,6,0,0,0,46,128Zm82,82a6,6,0,0,0-6,6v24a6,6,0,0,0,12,0V216A6,6,0,0,0,128,210Zm112-88H216a6,6,0,0,0,0,12h24a6,6,0,0,0,0-12Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M124,40V16a4,4,0,0,1,8,0V40a4,4,0,0,1-8,0Zm64,88a60,60,0,1,1-60-60A60.07,60.07,0,0,1,188,128Zm-8,0a52,52,0,1,0-52,52A52.06,52.06,0,0,0,180,128ZM61.17,66.83a4,4,0,0,0,5.66-5.66l-16-16a4,4,0,0,0-5.66,5.66Zm0,122.34-16,16a4,4,0,0,0,5.66,5.66l16-16a4,4,0,0,0-5.66-5.66ZM192,68a4,4,0,0,0,2.83-1.17l16-16a4,4,0,1,0-5.66-5.66l-16,16A4,4,0,0,0,192,68Zm2.83,121.17a4,4,0,0,0-5.66,5.66l16,16a4,4,0,0,0,5.66-5.66ZM40,124H16a4,4,0,0,0,0,8H40a4,4,0,0,0,0-8Zm88,88a4,4,0,0,0-4,4v24a4,4,0,0,0,8,0V216A4,4,0,0,0,128,212Zm112-88H216a4,4,0,0,0,0,8h24a4,4,0,0,0,0-8Z"}))]]),Ev=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M60,96v64a12,12,0,0,1-24,0V96a12,12,0,0,1,24,0ZM88,20A12,12,0,0,0,76,32V224a12,12,0,0,0,24,0V32A12,12,0,0,0,88,20Zm40,32a12,12,0,0,0-12,12V192a12,12,0,0,0,24,0V64A12,12,0,0,0,128,52Zm40,32a12,12,0,0,0-12,12v64a12,12,0,0,0,24,0V96A12,12,0,0,0,168,84Zm40-16a12,12,0,0,0-12,12v96a12,12,0,0,0,24,0V80A12,12,0,0,0,208,68Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,96v64H48V96Z",opacity:"0.2"}),S.createElement("path",{d:"M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM72,152a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,32a8,8,0,0,1-16,0V72a8,8,0,0,1,16,0Zm32-16a8,8,0,0,1-16,0V88a8,8,0,0,1,16,0Zm32-16a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm32,8a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M54,96v64a6,6,0,0,1-12,0V96a6,6,0,0,1,12,0ZM88,26a6,6,0,0,0-6,6V224a6,6,0,0,0,12,0V32A6,6,0,0,0,88,26Zm40,32a6,6,0,0,0-6,6V192a6,6,0,0,0,12,0V64A6,6,0,0,0,128,58Zm40,32a6,6,0,0,0-6,6v64a6,6,0,0,0,12,0V96A6,6,0,0,0,168,90Zm40-16a6,6,0,0,0-6,6v96a6,6,0,0,0,12,0V80A6,6,0,0,0,208,74Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M56,96v64a8,8,0,0,1-16,0V96a8,8,0,0,1,16,0ZM88,24a8,8,0,0,0-8,8V224a8,8,0,0,0,16,0V32A8,8,0,0,0,88,24Zm40,32a8,8,0,0,0-8,8V192a8,8,0,0,0,16,0V64A8,8,0,0,0,128,56Zm40,32a8,8,0,0,0-8,8v64a8,8,0,0,0,16,0V96A8,8,0,0,0,168,88Zm40-16a8,8,0,0,0-8,8v96a8,8,0,0,0,16,0V80A8,8,0,0,0,208,72Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M52,96v64a4,4,0,0,1-8,0V96a4,4,0,0,1,8,0ZM88,28a4,4,0,0,0-4,4V224a4,4,0,0,0,8,0V32A4,4,0,0,0,88,28Zm40,32a4,4,0,0,0-4,4V192a4,4,0,0,0,8,0V64A4,4,0,0,0,128,60Zm40,32a4,4,0,0,0-4,4v64a4,4,0,0,0,8,0V96A4,4,0,0,0,168,92Zm40-16a4,4,0,0,0-4,4v96a4,4,0,0,0,8,0V80A4,4,0,0,0,208,76Z"}))]]),wv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M24,104a12,12,0,0,1,0-24h96a12,12,0,0,0,0-24,15.07,15.07,0,0,0-10.26,4.45,12,12,0,0,1-17-16.9A39.34,39.34,0,0,1,120,32a36,36,0,0,1,0,72ZM208,68a39.34,39.34,0,0,0-27.3,11.55,12,12,0,0,0,17,16.9A15.07,15.07,0,0,1,208,92a12,12,0,0,1,0,24H32a12,12,0,0,0,0,24H208a36,36,0,0,0,0-72Zm-56,84H40a12,12,0,0,0,0,24H152a12,12,0,0,1,0,24,15.11,15.11,0,0,1-10.27-4.45,12,12,0,1,0-17,16.9A39.34,39.34,0,0,0,152,224a36,36,0,0,0,0-72Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,96a24,24,0,1,1,24-24A24,24,0,0,1,120,96Zm88-16a24,24,0,1,0,24,24A24,24,0,0,0,208,80Zm-56,80a24,24,0,1,0,24,24A24,24,0,0,0,152,160Z",opacity:"0.2"}),S.createElement("path",{d:"M184,184a32,32,0,0,1-32,32c-13.7,0-26.95-8.93-31.5-21.22a8,8,0,0,1,15-5.56C137.74,195.27,145,200,152,200a16,16,0,0,0,0-32H40a8,8,0,0,1,0-16H152A32,32,0,0,1,184,184Zm-64-80a32,32,0,0,0,0-64c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C105.74,60.73,113,56,120,56a16,16,0,0,1,0,32H24a8,8,0,0,0,0,16Zm88-32c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C193.74,92.73,201,88,208,88a16,16,0,0,1,0,32H32a8,8,0,0,0,0,16H208a32,32,0,0,0,0-64Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M120,104H24a8,8,0,0,1-8-8.53A8.17,8.17,0,0,1,24.27,88H112a8,8,0,0,0,8-8.53A8.17,8.17,0,0,0,111.73,72H92.29a4,4,0,0,1-4-4.58A32,32,0,1,1,120,104Zm119.92-2.29a32,32,0,0,0-63.59-2.29,4,4,0,0,0,4,4.58h19.44a8.17,8.17,0,0,1,8.25,7.47,8,8,0,0,1-8,8.53H32.27A8.17,8.17,0,0,0,24,127.47,8,8,0,0,0,32,136H208A32,32,0,0,0,239.92,101.71ZM152,152H40.27A8.17,8.17,0,0,0,32,159.47,8,8,0,0,0,40,168H143.73a8.17,8.17,0,0,1,8.25,7.47,8,8,0,0,1-8,8.53H124.29a4,4,0,0,0-4,4.58A32,32,0,1,0,152,152Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M182,184a30,30,0,0,1-30,30c-12.9,0-25.36-8.38-29.63-19.92a6,6,0,0,1,11.26-4.16C136.13,196.69,144.2,202,152,202a18,18,0,0,0,0-36H40a6,6,0,0,1,0-12H152A30,30,0,0,1,182,184ZM150,72a30,30,0,0,0-30-30c-12.9,0-25.36,8.38-29.63,19.92a6,6,0,1,0,11.26,4.16C104.13,59.31,112.2,54,120,54a18,18,0,0,1,0,36H24a6,6,0,0,0,0,12h96A30,30,0,0,0,150,72Zm58,2c-12.9,0-25.36,8.38-29.63,19.92a6,6,0,1,0,11.26,4.16C192.13,91.31,200.2,86,208,86a18,18,0,0,1,0,36H32a6,6,0,0,0,0,12H208a30,30,0,0,0,0-60Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M184,184a32,32,0,0,1-32,32c-13.7,0-26.95-8.93-31.5-21.22a8,8,0,0,1,15-5.56C137.74,195.27,145,200,152,200a16,16,0,0,0,0-32H40a8,8,0,0,1,0-16H152A32,32,0,0,1,184,184Zm-64-80a32,32,0,0,0,0-64c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C105.74,60.73,113,56,120,56a16,16,0,0,1,0,32H24a8,8,0,0,0,0,16Zm88-32c-13.7,0-26.95,8.93-31.5,21.22a8,8,0,0,0,15,5.56C193.74,92.73,201,88,208,88a16,16,0,0,1,0,32H32a8,8,0,0,0,0,16H208a32,32,0,0,0,0-64Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M180,184a28,28,0,0,1-28,28c-12.09,0-23.76-7.83-27.75-18.61a4,4,0,1,1,7.5-2.78C134.58,198.24,143.28,204,152,204a20,20,0,0,0,0-40H40a4,4,0,0,1,0-8H152A28,28,0,0,1,180,184ZM148,72a28,28,0,0,0-28-28c-12.09,0-23.76,7.83-27.75,18.61a4,4,0,0,0,7.5,2.78C102.58,57.76,111.28,52,120,52a20,20,0,0,1,0,40H24a4,4,0,0,0,0,8h96A28,28,0,0,0,148,72Zm60,4c-12.09,0-23.76,7.83-27.75,18.61a4,4,0,1,0,7.5,2.78C190.58,89.76,199.28,84,208,84a20,20,0,0,1,0,40H32a4,4,0,0,0,0,8H208a28,28,0,0,0,0-56Z"}))]]),Tv=new Map([["bold",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"}))],["duotone",S.createElement(S.Fragment,null,S.createElement("path",{d:"M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",opacity:"0.2"}),S.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["fill",S.createElement(S.Fragment,null,S.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["light",S.createElement(S.Fragment,null,S.createElement("path",{d:"M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z"}))],["regular",S.createElement(S.Fragment,null,S.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["thin",S.createElement(S.Fragment,null,S.createElement("path",{d:"M202.83,197.17a4,4,0,0,1-5.66,5.66L128,133.66,58.83,202.83a4,4,0,0,1-5.66-5.66L122.34,128,53.17,58.83a4,4,0,0,1,5.66-5.66L128,122.34l69.17-69.17a4,4,0,1,1,5.66,5.66L133.66,128Z"}))]]),Av=S.createContext({color:"currentColor",size:"1em",weight:"regular",mirrored:!1}),ln=S.forwardRef((s,e)=>{const{alt:t,color:r,size:a,weight:l,mirrored:c,children:d,weights:h,...m}=s,{color:p="currentColor",size:v,weight:_="regular",mirrored:g=!1,...E}=S.useContext(Av);return S.createElement("svg",{ref:e,xmlns:"http://www.w3.org/2000/svg",width:a??v,height:a??v,fill:r??p,viewBox:"0 0 256 256",transform:c||g?"scale(-1, 1)":void 0,...E,...m},!!t&&S.createElement("title",null,t),d,h.get(l??_))});ln.displayName="IconBase";const i1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:rv}));i1.displayName="ArrowCounterClockwiseIcon";const Xh=i1,r1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:sv}));r1.displayName="ArrowRightIcon";const s1=r1,a1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:av}));a1.displayName="ArrowUpIcon";const Cv=a1,o1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:ov}));o1.displayName="ArrowsOutCardinalIcon";const bv=o1,l1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:lv}));l1.displayName="ButterflyIcon";const Rv=l1,c1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:cv}));c1.displayName="CaretLeftIcon";const u1=c1,d1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:uv}));d1.displayName="CaretRightIcon";const Pv=d1,h1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:dv}));h1.displayName="HandGrabbingIcon";const f1=h1,p1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:hv}));p1.displayName="HeartIcon";const Lv=p1,m1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:fv}));m1.displayName="MagnifyingGlassMinusIcon";const g1=m1,v1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:pv}));v1.displayName="MagnifyingGlassPlusIcon";const x1=v1,_1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:mv}));_1.displayName="MoonIcon";const Dv=_1,y1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:gv}));y1.displayName="PauseIcon";const M1=y1,S1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:vv}));S1.displayName="PlayIcon";const ih=S1,E1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:xv}));E1.displayName="SmileyWinkIcon";const Iv=E1,w1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:_v}));w1.displayName="SparkleIcon";const Nv=w1,T1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:yv}));T1.displayName="SpeakerHighIcon";const Uv=T1,A1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:Mv}));A1.displayName="SpeakerSlashIcon";const Fv=A1,C1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:Sv}));C1.displayName="SunIcon";const zv=C1,b1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:Ev}));b1.displayName="WaveformIcon";const Ov=b1,R1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:wv}));R1.displayName="WindIcon";const kv=R1,P1=S.forwardRef((s,e)=>S.createElement(ln,{ref:e,...s,weights:Tv}));P1.displayName="XIcon";const Bv=P1;class Vv{constructor(){this.ctx=null,this.master=null,this.muted=!0,this.voiceDucking=!1,this.chordInterval=null,this.chordIdx=0,this.chords=[[174.61,220,261.63,329.63],[146.83,220,261.63,329.63],[220,261.63,329.63,392],[196,246.94,293.66,392]]}init(){if(this.ctx)return;const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.setValueAtTime(1e-4,this.ctx.currentTime),this.master.connect(this.ctx.destination))}start(){if(this.init(),!this.ctx)return;this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.muted=!1;const e=this.ctx.currentTime,t=this.voiceDucking?.135:.16;this.master.gain.cancelScheduledValues(e),this.master.gain.setTargetAtTime(t,e,.7),this.playPadChord(),this.chordInterval||(this.chordInterval=setInterval(()=>{this.muted||this.playPadChord()},6400))}setVoiceDuck(e){if(this.voiceDucking=!!e,!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime;this.master.gain.cancelScheduledValues(t),this.master.gain.setTargetAtTime(this.voiceDucking?.135:.16,t,.55)}toggle(){return this.muted?(this.start(),!0):(this.muted=!0,this.ctx&&this.master&&this.master.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.35),!1)}playPadChord(){if(!this.ctx||!this.master||this.muted)return;const e=this.ctx.currentTime,t=this.chords[this.chordIdx%this.chords.length];this.chordIdx++;const r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(this.voiceDucking?510:680,e),r.connect(this.master),t.forEach((a,l)=>{const c=this.ctx.createOscillator(),d=this.ctx.createGain();c.type=l%2===0?"sine":"triangle",c.frequency.setValueAtTime(a,e),d.gain.setValueAtTime(1e-4,e),d.gain.linearRampToValueAtTime(.085,e+1.8),d.gain.exponentialRampToValueAtTime(8e-4,e+7.2),c.connect(d),d.connect(r),c.start(e+l*.08),c.stop(e+7.4)})}playChime(e=[523.25,659.25,783.99,1046.5]){if(!this.ctx||!this.master||this.muted)return;const t=this.ctx.currentTime;e.forEach((r,a)=>{const l=this.ctx.createOscillator(),c=this.ctx.createGain();l.type="sine",l.frequency.setValueAtTime(r,t+a*.09),c.gain.setValueAtTime(1e-4,t+a*.09),c.gain.linearRampToValueAtTime(.11,t+a*.09+.04),c.gain.exponentialRampToValueAtTime(5e-4,t+a*.09+2.4),l.connect(c),c.connect(this.master),l.start(t+a*.09),l.stop(t+a*.09+2.6)})}}const on=new Vv;function Rc(s){return s<0?0:s>1?1:s}function $e(s,e,t){const r=Rc((t-s)/(e-s));return r*r*(3-2*r)}function Nc(s,e,t){return Rc((s-e)/(t-e))}function wr(s,e,t,r,a){const l=t<=e?1:$e(e,t,s),c=a<=r?1:1-$e(r,a,s);return l*c}const Zl=[{p:0,top:[92,14,37],bot:[28,4,12]},{p:.08,top:[72,28,46],bot:[28,12,24]},{p:.21,top:[10,14,34],bot:[6,8,22]},{p:.275,top:[34,6,20],bot:[10,2,8]},{p:.34,top:[38,10,28],bot:[8,3,12]},{p:.46,top:[34,14,56],bot:[8,3,16]},{p:.62,top:[34,5,16],bot:[8,2,7]},{p:.8,top:[38,6,16],bot:[10,2,8]},{p:.85,top:[10,18,38],bot:[6,11,26]},{p:.91,top:[26,15,42],bot:[14,8,28]},{p:.96,top:[88,13,34],bot:[34,4,14]},{p:1,top:[98,14,38],bot:[30,3,12]}];function Hv(s){let e=0;for(;e<Zl.length-2&&s>Zl[e+1].p;)e++;const t=Zl[e],r=Zl[e+1],a=$e(t.p,r.p,s),l=(h,m)=>Math.round(h+(m-h)*a),c=`rgb(${l(t.top[0],r.top[0])}, ${l(t.top[1],r.top[1])}, ${l(t.top[2],r.top[2])})`,d=`rgb(${l(t.bot[0],r.bot[0])}, ${l(t.bot[1],r.bot[1])}, ${l(t.bot[2],r.bot[2])})`;return`radial-gradient(ellipse at 50% 42%, ${c} 0%, ${d} 86%)`}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yh="170",Gv=0,Op=1,Wv=2,L1=1,Zv=2,Er=3,Dr=0,Kn=1,Wn=2,Cr=0,Aa=1,br=2,kp=3,Bp=4,jv=5,Ds=100,Xv=101,Yv=102,qv=103,$v=104,Kv=200,Jv=201,Qv=202,ex=203,rh=204,sh=205,tx=206,nx=207,ix=208,rx=209,sx=210,ax=211,ox=212,lx=213,cx=214,ah=0,oh=1,lh=2,Ra=3,ch=4,uh=5,dh=6,hh=7,D1=0,ux=1,dx=2,as=0,hx=1,fx=2,px=3,Uc=4,mx=5,gx=6,vx=7,I1=300,Pa=301,La=302,fh=303,ph=304,Fc=306,Pc=1e3,Tr=1001,mh=1002,vi=1003,xx=1004,jl=1005,$n=1006,Sd=1007,ss=1008,Ir=1009,N1=1010,U1=1011,Bo=1012,qh=1013,Ns=1014,ir=1015,Rr=1016,$h=1017,Kh=1018,Da=1020,F1=35902,z1=1021,O1=1022,Li=1023,k1=1024,B1=1025,Ca=1026,Ia=1027,Jh=1028,Qh=1029,V1=1030,ef=1031,tf=1033,Sc=33776,Ec=33777,wc=33778,Tc=33779,gh=35840,vh=35841,xh=35842,_h=35843,yh=36196,Mh=37492,Sh=37496,Eh=37808,wh=37809,Th=37810,Ah=37811,Ch=37812,bh=37813,Rh=37814,Ph=37815,Lh=37816,Dh=37817,Ih=37818,Nh=37819,Uh=37820,Fh=37821,Ac=36492,zh=36494,Oh=36495,H1=36283,kh=36284,Bh=36285,Vh=36286,_x=3200,yx=3201,Mx=0,Sx=1,rs="",xn="srgb",Fa="srgb-linear",zc="linear",jt="srgb",aa=7680,Vp=519,Ex=512,wx=513,Tx=514,G1=515,Ax=516,Cx=517,bx=518,Rx=519,Hh=35044,Hp="300 es",Ar=2e3,Lc=2001;class za{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,c=a.length;l<c;l++)a[l].call(this,e);e.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gp=1234567;const Io=Math.PI/180,Vo=180/Math.PI;function Pr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Hn[s&255]+Hn[s>>8&255]+Hn[s>>16&255]+Hn[s>>24&255]+"-"+Hn[e&255]+Hn[e>>8&255]+"-"+Hn[e>>16&15|64]+Hn[e>>24&255]+"-"+Hn[t&63|128]+Hn[t>>8&255]+"-"+Hn[t>>16&255]+Hn[t>>24&255]+Hn[r&255]+Hn[r>>8&255]+Hn[r>>16&255]+Hn[r>>24&255]).toLowerCase()}function Nn(s,e,t){return Math.max(e,Math.min(t,s))}function nf(s,e){return(s%e+e)%e}function Px(s,e,t,r,a){return r+(s-e)*(a-r)/(t-e)}function Lx(s,e,t){return s!==e?(t-s)/(e-s):0}function No(s,e,t){return(1-t)*s+t*e}function Dx(s,e,t,r){return No(s,e,1-Math.exp(-t*r))}function Ix(s,e=1){return e-Math.abs(nf(s,e*2)-e)}function Nx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ux(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Fx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function zx(s,e){return s+Math.random()*(e-s)}function Ox(s){return s*(.5-Math.random())}function kx(s){s!==void 0&&(Gp=s);let e=Gp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bx(s){return s*Io}function Vx(s){return s*Vo}function Hx(s){return(s&s-1)===0&&s!==0}function Gx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Wx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Zx(s,e,t,r,a){const l=Math.cos,c=Math.sin,d=l(t/2),h=c(t/2),m=l((e+r)/2),p=c((e+r)/2),v=l((e-r)/2),_=c((e-r)/2),g=l((r-e)/2),E=c((r-e)/2);switch(a){case"XYX":s.set(d*p,h*v,h*_,d*m);break;case"YZY":s.set(h*_,d*p,h*v,d*m);break;case"ZXZ":s.set(h*v,h*_,d*p,d*m);break;case"XZX":s.set(d*p,h*E,h*g,d*m);break;case"YXY":s.set(h*g,d*p,h*E,d*m);break;case"ZYZ":s.set(h*E,h*g,d*p,d*m);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Zi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Zt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Sn={DEG2RAD:Io,RAD2DEG:Vo,generateUUID:Pr,clamp:Nn,euclideanModulo:nf,mapLinear:Px,inverseLerp:Lx,lerp:No,damp:Dx,pingpong:Ix,smoothstep:Nx,smootherstep:Ux,randInt:Fx,randFloat:zx,randFloatSpread:Ox,seededRandom:kx,degToRad:Bx,radToDeg:Vx,isPowerOfTwo:Hx,ceilPowerOfTwo:Gx,floorPowerOfTwo:Wx,setQuaternionFromProperEuler:Zx,normalize:Zt,denormalize:Zi};class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Nn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*a+e.x,this.y=l*a+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Rt{constructor(e,t,r,a,l,c,d,h,m){Rt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,d,h,m)}set(e,t,r,a,l,c,d,h,m){const p=this.elements;return p[0]=e,p[1]=a,p[2]=d,p[3]=t,p[4]=l,p[5]=h,p[6]=r,p[7]=c,p[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],d=r[3],h=r[6],m=r[1],p=r[4],v=r[7],_=r[2],g=r[5],E=r[8],w=a[0],x=a[3],y=a[6],L=a[1],T=a[4],C=a[7],W=a[2],I=a[5],z=a[8];return l[0]=c*w+d*L+h*W,l[3]=c*x+d*T+h*I,l[6]=c*y+d*C+h*z,l[1]=m*w+p*L+v*W,l[4]=m*x+p*T+v*I,l[7]=m*y+p*C+v*z,l[2]=_*w+g*L+E*W,l[5]=_*x+g*T+E*I,l[8]=_*y+g*C+E*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],m=e[7],p=e[8];return t*c*p-t*d*m-r*l*p+r*d*h+a*l*m-a*c*h}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],m=e[7],p=e[8],v=p*c-d*m,_=d*h-p*l,g=m*l-c*h,E=t*v+r*_+a*g;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/E;return e[0]=v*w,e[1]=(a*m-p*r)*w,e[2]=(d*r-a*c)*w,e[3]=_*w,e[4]=(p*t-a*h)*w,e[5]=(a*l-d*t)*w,e[6]=g*w,e[7]=(r*h-m*t)*w,e[8]=(c*t-r*l)*w,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,c,d){const h=Math.cos(l),m=Math.sin(l);return this.set(r*h,r*m,-r*(h*c+m*d)+c+e,-a*m,a*h,-a*(-m*c+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply(Ed.makeScale(e,t)),this}rotate(e){return this.premultiply(Ed.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ed.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ed=new Rt;function W1(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Ho(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function jx(){const s=Ho("canvas");return s.style.display="block",s}const Wp={};function Lo(s){s in Wp||(Wp[s]=!0,console.warn(s))}function Xx(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function Yx(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qx(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Vt={enabled:!0,workingColorSpace:Fa,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===jt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===jt&&(s.r=ba(s.r),s.g=ba(s.g),s.b=ba(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===rs?zc:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Lr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ba(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Zp=[.64,.33,.3,.6,.15,.06],jp=[.2126,.7152,.0722],Xp=[.3127,.329],Yp=new Rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qp=new Rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Vt.define({[Fa]:{primaries:Zp,whitePoint:Xp,transfer:zc,toXYZ:Yp,fromXYZ:qp,luminanceCoefficients:jp,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:Zp,whitePoint:Xp,transfer:jt,toXYZ:Yp,fromXYZ:qp,luminanceCoefficients:jp,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}});let oa;class $x{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{oa===void 0&&(oa=Ho("canvas")),oa.width=e.width,oa.height=e.height;const r=oa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=oa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ho("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let c=0;c<l.length;c++)l[c]=Lr(l[c]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Lr(t[r]/255)*255):t[r]=Lr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Kx=0;class Z1{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kx++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let c=0,d=a.length;c<d;c++)a[c].isDataTexture?l.push(wd(a[c].image)):l.push(wd(a[c]))}else l=wd(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function wd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?$x.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jx=0;class zn extends za{constructor(e=zn.DEFAULT_IMAGE,t=zn.DEFAULT_MAPPING,r=Tr,a=Tr,l=$n,c=ss,d=Li,h=Ir,m=zn.DEFAULT_ANISOTROPY,p=rs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Pr(),this.name="",this.source=new Z1(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=c,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=h,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==I1)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pc:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case mh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pc:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case mh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zn.DEFAULT_IMAGE=null;zn.DEFAULT_MAPPING=I1;zn.DEFAULT_ANISOTROPY=1;class _n{constructor(e=0,t=0,r=0,a=1){_n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*a+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*a+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*a+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*a+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const h=e.elements,m=h[0],p=h[4],v=h[8],_=h[1],g=h[5],E=h[9],w=h[2],x=h[6],y=h[10];if(Math.abs(p-_)<.01&&Math.abs(v-w)<.01&&Math.abs(E-x)<.01){if(Math.abs(p+_)<.1&&Math.abs(v+w)<.1&&Math.abs(E+x)<.1&&Math.abs(m+g+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const T=(m+1)/2,C=(g+1)/2,W=(y+1)/2,I=(p+_)/4,z=(v+w)/4,U=(E+x)/4;return T>C&&T>W?T<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(T),a=I/r,l=z/r):C>W?C<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(C),r=I/a,l=U/a):W<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(W),r=z/l,a=U/l),this.set(r,a,l,t),this}let L=Math.sqrt((x-E)*(x-E)+(v-w)*(v-w)+(_-p)*(_-p));return Math.abs(L)<.001&&(L=1),this.x=(x-E)/L,this.y=(v-w)/L,this.z=(_-p)/L,this.w=Math.acos((m+g+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Qx extends za{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _n(0,0,e,t),this.scissorTest=!1,this.viewport=new _n(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new zn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const c=r.count;for(let d=0;d<c;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Z1(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends Qx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class j1 extends zn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=vi,this.minFilter=vi,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class e_ extends zn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=vi,this.minFilter=vi,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wo{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,c,d){let h=r[a+0],m=r[a+1],p=r[a+2],v=r[a+3];const _=l[c+0],g=l[c+1],E=l[c+2],w=l[c+3];if(d===0){e[t+0]=h,e[t+1]=m,e[t+2]=p,e[t+3]=v;return}if(d===1){e[t+0]=_,e[t+1]=g,e[t+2]=E,e[t+3]=w;return}if(v!==w||h!==_||m!==g||p!==E){let x=1-d;const y=h*_+m*g+p*E+v*w,L=y>=0?1:-1,T=1-y*y;if(T>Number.EPSILON){const W=Math.sqrt(T),I=Math.atan2(W,y*L);x=Math.sin(x*I)/W,d=Math.sin(d*I)/W}const C=d*L;if(h=h*x+_*C,m=m*x+g*C,p=p*x+E*C,v=v*x+w*C,x===1-d){const W=1/Math.sqrt(h*h+m*m+p*p+v*v);h*=W,m*=W,p*=W,v*=W}}e[t]=h,e[t+1]=m,e[t+2]=p,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,a,l,c){const d=r[a],h=r[a+1],m=r[a+2],p=r[a+3],v=l[c],_=l[c+1],g=l[c+2],E=l[c+3];return e[t]=d*E+p*v+h*g-m*_,e[t+1]=h*E+p*_+m*v-d*g,e[t+2]=m*E+p*g+d*_-h*v,e[t+3]=p*E-d*v-h*_-m*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,c=e._order,d=Math.cos,h=Math.sin,m=d(r/2),p=d(a/2),v=d(l/2),_=h(r/2),g=h(a/2),E=h(l/2);switch(c){case"XYZ":this._x=_*p*v+m*g*E,this._y=m*g*v-_*p*E,this._z=m*p*E+_*g*v,this._w=m*p*v-_*g*E;break;case"YXZ":this._x=_*p*v+m*g*E,this._y=m*g*v-_*p*E,this._z=m*p*E-_*g*v,this._w=m*p*v+_*g*E;break;case"ZXY":this._x=_*p*v-m*g*E,this._y=m*g*v+_*p*E,this._z=m*p*E+_*g*v,this._w=m*p*v-_*g*E;break;case"ZYX":this._x=_*p*v-m*g*E,this._y=m*g*v+_*p*E,this._z=m*p*E-_*g*v,this._w=m*p*v+_*g*E;break;case"YZX":this._x=_*p*v+m*g*E,this._y=m*g*v+_*p*E,this._z=m*p*E-_*g*v,this._w=m*p*v-_*g*E;break;case"XZY":this._x=_*p*v-m*g*E,this._y=m*g*v-_*p*E,this._z=m*p*E+_*g*v,this._w=m*p*v+_*g*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],c=t[1],d=t[5],h=t[9],m=t[2],p=t[6],v=t[10],_=r+d+v;if(_>0){const g=.5/Math.sqrt(_+1);this._w=.25/g,this._x=(p-h)*g,this._y=(l-m)*g,this._z=(c-a)*g}else if(r>d&&r>v){const g=2*Math.sqrt(1+r-d-v);this._w=(p-h)/g,this._x=.25*g,this._y=(a+c)/g,this._z=(l+m)/g}else if(d>v){const g=2*Math.sqrt(1+d-r-v);this._w=(l-m)/g,this._x=(a+c)/g,this._y=.25*g,this._z=(h+p)/g}else{const g=2*Math.sqrt(1+v-r-d);this._w=(c-a)/g,this._x=(l+m)/g,this._y=(h+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,c=e._w,d=t._x,h=t._y,m=t._z,p=t._w;return this._x=r*p+c*d+a*m-l*h,this._y=a*p+c*h+l*d-r*m,this._z=l*p+c*m+r*h-a*d,this._w=c*p-r*d-a*h-l*m,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,c=this._w;let d=c*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=c,this._x=r,this._y=a,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const g=1-t;return this._w=g*c+t*this._w,this._x=g*r+t*this._x,this._y=g*a+t*this._y,this._z=g*l+t*this._z,this.normalize(),this}const m=Math.sqrt(h),p=Math.atan2(m,d),v=Math.sin((1-t)*p)/m,_=Math.sin(t*p)/m;return this._w=c*v+this._w*_,this._x=r*v+this._x*_,this._y=a*v+this._y*_,this._z=l*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,t=0,r=0){Z.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($p.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,c=e.y,d=e.z,h=e.w,m=2*(c*a-d*r),p=2*(d*t-l*a),v=2*(l*r-c*t);return this.x=t+h*m+c*v-d*p,this.y=r+h*p+d*m-l*v,this.z=a+h*v+l*p-c*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,c=t.x,d=t.y,h=t.z;return this.x=a*h-l*d,this.y=l*c-r*h,this.z=r*d-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Td.copy(this).projectOnVector(e),this.sub(Td)}reflect(e){return this.sub(Td.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Nn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Td=new Z,$p=new Wo;class Us{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,Hi):Hi.fromBufferAttribute(l,c),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Xl.copy(r.boundingBox)),Xl.applyMatrix4(e.matrixWorld),this.union(Xl)}const a=e.children;for(let l=0,c=a.length;l<c;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mo),Yl.subVectors(this.max,Mo),la.subVectors(e.a,Mo),ca.subVectors(e.b,Mo),ua.subVectors(e.c,Mo),Kr.subVectors(ca,la),Jr.subVectors(ua,ca),ws.subVectors(la,ua);let t=[0,-Kr.z,Kr.y,0,-Jr.z,Jr.y,0,-ws.z,ws.y,Kr.z,0,-Kr.x,Jr.z,0,-Jr.x,ws.z,0,-ws.x,-Kr.y,Kr.x,0,-Jr.y,Jr.x,0,-ws.y,ws.x,0];return!Ad(t,la,ca,ua,Yl)||(t=[1,0,0,0,1,0,0,0,1],!Ad(t,la,ca,ua,Yl))?!1:(ql.crossVectors(Kr,Jr),t=[ql.x,ql.y,ql.z],Ad(t,la,ca,ua,Yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xr=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Hi=new Z,Xl=new Us,la=new Z,ca=new Z,ua=new Z,Kr=new Z,Jr=new Z,ws=new Z,Mo=new Z,Yl=new Z,ql=new Z,Ts=new Z;function Ad(s,e,t,r,a){for(let l=0,c=s.length-3;l<=c;l+=3){Ts.fromArray(s,l);const d=a.x*Math.abs(Ts.x)+a.y*Math.abs(Ts.y)+a.z*Math.abs(Ts.z),h=e.dot(Ts),m=t.dot(Ts),p=r.dot(Ts);if(Math.max(-Math.max(h,m,p),Math.min(h,m,p))>d)return!1}return!0}const t_=new Us,So=new Z,Cd=new Z;class Oa{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):t_.setFromPoints(e).getCenter(r);let a=0;for(let l=0,c=e.length;l<c;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);const t=So.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(So,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Cd)),this.expandByPoint(So.copy(e.center).sub(Cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _r=new Z,bd=new Z,$l=new Z,Qr=new Z,Rd=new Z,Kl=new Z,Pd=new Z;class X1{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_r.copy(this.origin).addScaledVector(this.direction,t),_r.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){bd.copy(e).add(t).multiplyScalar(.5),$l.copy(t).sub(e).normalize(),Qr.copy(this.origin).sub(bd);const l=e.distanceTo(t)*.5,c=-this.direction.dot($l),d=Qr.dot(this.direction),h=-Qr.dot($l),m=Qr.lengthSq(),p=Math.abs(1-c*c);let v,_,g,E;if(p>0)if(v=c*h-d,_=c*d-h,E=l*p,v>=0)if(_>=-E)if(_<=E){const w=1/p;v*=w,_*=w,g=v*(v+c*_+2*d)+_*(c*v+_+2*h)+m}else _=l,v=Math.max(0,-(c*_+d)),g=-v*v+_*(_+2*h)+m;else _=-l,v=Math.max(0,-(c*_+d)),g=-v*v+_*(_+2*h)+m;else _<=-E?(v=Math.max(0,-(-c*l+d)),_=v>0?-l:Math.min(Math.max(-l,-h),l),g=-v*v+_*(_+2*h)+m):_<=E?(v=0,_=Math.min(Math.max(-l,-h),l),g=_*(_+2*h)+m):(v=Math.max(0,-(c*l+d)),_=v>0?l:Math.min(Math.max(-l,-h),l),g=-v*v+_*(_+2*h)+m);else _=c>0?-l:l,v=Math.max(0,-(c*_+d)),g=-v*v+_*(_+2*h)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,v),a&&a.copy(bd).addScaledVector($l,_),g}intersectSphere(e,t){_r.subVectors(e.center,this.origin);const r=_r.dot(this.direction),a=_r.dot(_r)-r*r,l=e.radius*e.radius;if(a>l)return null;const c=Math.sqrt(l-a),d=r-c,h=r+c;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,c,d,h;const m=1/this.direction.x,p=1/this.direction.y,v=1/this.direction.z,_=this.origin;return m>=0?(r=(e.min.x-_.x)*m,a=(e.max.x-_.x)*m):(r=(e.max.x-_.x)*m,a=(e.min.x-_.x)*m),p>=0?(l=(e.min.y-_.y)*p,c=(e.max.y-_.y)*p):(l=(e.max.y-_.y)*p,c=(e.min.y-_.y)*p),r>c||l>a||((l>r||isNaN(r))&&(r=l),(c<a||isNaN(a))&&(a=c),v>=0?(d=(e.min.z-_.z)*v,h=(e.max.z-_.z)*v):(d=(e.max.z-_.z)*v,h=(e.min.z-_.z)*v),r>h||d>a)||((d>r||r!==r)&&(r=d),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,_r)!==null}intersectTriangle(e,t,r,a,l){Rd.subVectors(t,e),Kl.subVectors(r,e),Pd.crossVectors(Rd,Kl);let c=this.direction.dot(Pd),d;if(c>0){if(a)return null;d=1}else if(c<0)d=-1,c=-c;else return null;Qr.subVectors(this.origin,e);const h=d*this.direction.dot(Kl.crossVectors(Qr,Kl));if(h<0)return null;const m=d*this.direction.dot(Rd.cross(Qr));if(m<0||h+m>c)return null;const p=-d*Qr.dot(Pd);return p<0?null:this.at(p/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(e,t,r,a,l,c,d,h,m,p,v,_,g,E,w,x){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,c,d,h,m,p,v,_,g,E,w,x)}set(e,t,r,a,l,c,d,h,m,p,v,_,g,E,w,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=a,y[1]=l,y[5]=c,y[9]=d,y[13]=h,y[2]=m,y[6]=p,y[10]=v,y[14]=_,y[3]=g,y[7]=E,y[11]=w,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/da.setFromMatrixColumn(e,0).length(),l=1/da.setFromMatrixColumn(e,1).length(),c=1/da.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,c=Math.cos(r),d=Math.sin(r),h=Math.cos(a),m=Math.sin(a),p=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const _=c*p,g=c*v,E=d*p,w=d*v;t[0]=h*p,t[4]=-h*v,t[8]=m,t[1]=g+E*m,t[5]=_-w*m,t[9]=-d*h,t[2]=w-_*m,t[6]=E+g*m,t[10]=c*h}else if(e.order==="YXZ"){const _=h*p,g=h*v,E=m*p,w=m*v;t[0]=_+w*d,t[4]=E*d-g,t[8]=c*m,t[1]=c*v,t[5]=c*p,t[9]=-d,t[2]=g*d-E,t[6]=w+_*d,t[10]=c*h}else if(e.order==="ZXY"){const _=h*p,g=h*v,E=m*p,w=m*v;t[0]=_-w*d,t[4]=-c*v,t[8]=E+g*d,t[1]=g+E*d,t[5]=c*p,t[9]=w-_*d,t[2]=-c*m,t[6]=d,t[10]=c*h}else if(e.order==="ZYX"){const _=c*p,g=c*v,E=d*p,w=d*v;t[0]=h*p,t[4]=E*m-g,t[8]=_*m+w,t[1]=h*v,t[5]=w*m+_,t[9]=g*m-E,t[2]=-m,t[6]=d*h,t[10]=c*h}else if(e.order==="YZX"){const _=c*h,g=c*m,E=d*h,w=d*m;t[0]=h*p,t[4]=w-_*v,t[8]=E*v+g,t[1]=v,t[5]=c*p,t[9]=-d*p,t[2]=-m*p,t[6]=g*v+E,t[10]=_-w*v}else if(e.order==="XZY"){const _=c*h,g=c*m,E=d*h,w=d*m;t[0]=h*p,t[4]=-v,t[8]=m*p,t[1]=_*v+w,t[5]=c*p,t[9]=g*v-E,t[2]=E*v-g,t[6]=d*p,t[10]=w*v+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(n_,e,i_)}lookAt(e,t,r){const a=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),es.crossVectors(r,mi),es.lengthSq()===0&&(Math.abs(r.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),es.crossVectors(r,mi)),es.normalize(),Jl.crossVectors(mi,es),a[0]=es.x,a[4]=Jl.x,a[8]=mi.x,a[1]=es.y,a[5]=Jl.y,a[9]=mi.y,a[2]=es.z,a[6]=Jl.z,a[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,c=r[0],d=r[4],h=r[8],m=r[12],p=r[1],v=r[5],_=r[9],g=r[13],E=r[2],w=r[6],x=r[10],y=r[14],L=r[3],T=r[7],C=r[11],W=r[15],I=a[0],z=a[4],U=a[8],b=a[12],P=a[1],F=a[5],B=a[9],V=a[13],Q=a[2],oe=a[6],ne=a[10],re=a[14],H=a[3],de=a[7],q=a[11],O=a[15];return l[0]=c*I+d*P+h*Q+m*H,l[4]=c*z+d*F+h*oe+m*de,l[8]=c*U+d*B+h*ne+m*q,l[12]=c*b+d*V+h*re+m*O,l[1]=p*I+v*P+_*Q+g*H,l[5]=p*z+v*F+_*oe+g*de,l[9]=p*U+v*B+_*ne+g*q,l[13]=p*b+v*V+_*re+g*O,l[2]=E*I+w*P+x*Q+y*H,l[6]=E*z+w*F+x*oe+y*de,l[10]=E*U+w*B+x*ne+y*q,l[14]=E*b+w*V+x*re+y*O,l[3]=L*I+T*P+C*Q+W*H,l[7]=L*z+T*F+C*oe+W*de,l[11]=L*U+T*B+C*ne+W*q,l[15]=L*b+T*V+C*re+W*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],c=e[1],d=e[5],h=e[9],m=e[13],p=e[2],v=e[6],_=e[10],g=e[14],E=e[3],w=e[7],x=e[11],y=e[15];return E*(+l*h*v-a*m*v-l*d*_+r*m*_+a*d*g-r*h*g)+w*(+t*h*g-t*m*_+l*c*_-a*c*g+a*m*p-l*h*p)+x*(+t*m*v-t*d*g-l*c*v+r*c*g+l*d*p-r*m*p)+y*(-a*d*p-t*h*v+t*d*_+a*c*v-r*c*_+r*h*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],c=e[4],d=e[5],h=e[6],m=e[7],p=e[8],v=e[9],_=e[10],g=e[11],E=e[12],w=e[13],x=e[14],y=e[15],L=v*x*m-w*_*m+w*h*g-d*x*g-v*h*y+d*_*y,T=E*_*m-p*x*m-E*h*g+c*x*g+p*h*y-c*_*y,C=p*w*m-E*v*m+E*d*g-c*w*g-p*d*y+c*v*y,W=E*v*h-p*w*h-E*d*_+c*w*_+p*d*x-c*v*x,I=t*L+r*T+a*C+l*W;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/I;return e[0]=L*z,e[1]=(w*_*l-v*x*l-w*a*g+r*x*g+v*a*y-r*_*y)*z,e[2]=(d*x*l-w*h*l+w*a*m-r*x*m-d*a*y+r*h*y)*z,e[3]=(v*h*l-d*_*l-v*a*m+r*_*m+d*a*g-r*h*g)*z,e[4]=T*z,e[5]=(p*x*l-E*_*l+E*a*g-t*x*g-p*a*y+t*_*y)*z,e[6]=(E*h*l-c*x*l-E*a*m+t*x*m+c*a*y-t*h*y)*z,e[7]=(c*_*l-p*h*l+p*a*m-t*_*m-c*a*g+t*h*g)*z,e[8]=C*z,e[9]=(E*v*l-p*w*l-E*r*g+t*w*g+p*r*y-t*v*y)*z,e[10]=(c*w*l-E*d*l+E*r*m-t*w*m-c*r*y+t*d*y)*z,e[11]=(p*d*l-c*v*l-p*r*m+t*v*m+c*r*g-t*d*g)*z,e[12]=W*z,e[13]=(p*w*a-E*v*a+E*r*_-t*w*_-p*r*x+t*v*x)*z,e[14]=(E*d*a-c*w*a-E*r*h+t*w*h+c*r*x-t*d*x)*z,e[15]=(c*v*a-p*d*a+p*r*h-t*v*h-c*r*_+t*d*_)*z,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,c=e.x,d=e.y,h=e.z,m=l*c,p=l*d;return this.set(m*c+r,m*d-a*h,m*h+a*d,0,m*d+a*h,p*d+r,p*h-a*c,0,m*h-a*d,p*h+a*c,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,c){return this.set(1,r,l,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,c=t._y,d=t._z,h=t._w,m=l+l,p=c+c,v=d+d,_=l*m,g=l*p,E=l*v,w=c*p,x=c*v,y=d*v,L=h*m,T=h*p,C=h*v,W=r.x,I=r.y,z=r.z;return a[0]=(1-(w+y))*W,a[1]=(g+C)*W,a[2]=(E-T)*W,a[3]=0,a[4]=(g-C)*I,a[5]=(1-(_+y))*I,a[6]=(x+L)*I,a[7]=0,a[8]=(E+T)*z,a[9]=(x-L)*z,a[10]=(1-(_+w))*z,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=da.set(a[0],a[1],a[2]).length();const c=da.set(a[4],a[5],a[6]).length(),d=da.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],Gi.copy(this);const m=1/l,p=1/c,v=1/d;return Gi.elements[0]*=m,Gi.elements[1]*=m,Gi.elements[2]*=m,Gi.elements[4]*=p,Gi.elements[5]*=p,Gi.elements[6]*=p,Gi.elements[8]*=v,Gi.elements[9]*=v,Gi.elements[10]*=v,t.setFromRotationMatrix(Gi),r.x=l,r.y=c,r.z=d,this}makePerspective(e,t,r,a,l,c,d=Ar){const h=this.elements,m=2*l/(t-e),p=2*l/(r-a),v=(t+e)/(t-e),_=(r+a)/(r-a);let g,E;if(d===Ar)g=-(c+l)/(c-l),E=-2*c*l/(c-l);else if(d===Lc)g=-c/(c-l),E=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=m,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=p,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=E,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,a,l,c,d=Ar){const h=this.elements,m=1/(t-e),p=1/(r-a),v=1/(c-l),_=(t+e)*m,g=(r+a)*p;let E,w;if(d===Ar)E=(c+l)*v,w=-2*v;else if(d===Lc)E=l*v,w=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*m,h[4]=0,h[8]=0,h[12]=-_,h[1]=0,h[5]=2*p,h[9]=0,h[13]=-g,h[2]=0,h[6]=0,h[10]=w,h[14]=-E,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const da=new Z,Gi=new $t,n_=new Z(0,0,0),i_=new Z(1,1,1),es=new Z,Jl=new Z,mi=new Z,Kp=new $t,Jp=new Wo;class Nr{constructor(e=0,t=0,r=0,a=Nr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],c=a[4],d=a[8],h=a[1],m=a[5],p=a[9],v=a[2],_=a[6],g=a[10];switch(t){case"XYZ":this._y=Math.asin(Nn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(d,g),this._z=Math.atan2(h,m)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,g),this._z=Math.atan2(-c,m)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Nn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,g),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,m));break;case"YZX":this._z=Math.asin(Nn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,m),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,g));break;case"XZY":this._z=Math.asin(-Nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-p,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Kp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kp,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jp.setFromEuler(this),this.setFromQuaternion(Jp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nr.DEFAULT_ORDER="XYZ";class Y1{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let r_=0;const Qp=new Z,ha=new Wo,yr=new $t,Ql=new Z,Eo=new Z,s_=new Z,a_=new Wo,em=new Z(1,0,0),tm=new Z(0,1,0),nm=new Z(0,0,1),im={type:"added"},o_={type:"removed"},fa={type:"childadded",child:null},Ld={type:"childremoved",child:null};class Cn extends za{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:r_++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cn.DEFAULT_UP.clone();const e=new Z,t=new Nr,r=new Wo,a=new Z(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new $t},normalMatrix:{value:new Rt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Y1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.multiply(ha),this}rotateOnWorldAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.premultiply(ha),this}rotateX(e){return this.rotateOnAxis(em,e)}rotateY(e){return this.rotateOnAxis(tm,e)}rotateZ(e){return this.rotateOnAxis(nm,e)}translateOnAxis(e,t){return Qp.copy(e).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(em,e)}translateY(e){return this.translateOnAxis(tm,e)}translateZ(e){return this.translateOnAxis(nm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?Ql.copy(e):Ql.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(Eo,Ql,this.up):yr.lookAt(Ql,Eo,this.up),this.quaternion.setFromRotationMatrix(yr),a&&(yr.extractRotation(a.matrixWorld),ha.setFromRotationMatrix(yr),this.quaternion.premultiply(ha.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(im),fa.child=e,this.dispatchEvent(fa),fa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(o_),Ld.child=e,this.dispatchEvent(Ld),Ld.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yr.multiply(e.parent.matrixWorld)),e.applyMatrix4(yr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(im),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,e,s_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Eo,a_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let m=0,p=h.length;m<p;m++){const v=h[m];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,m=this.material.length;h<m;h++)d.push(l(e.materials,this.material[h]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];a.animations.push(l(e.animations,h))}}if(t){const d=c(e.geometries),h=c(e.materials),m=c(e.textures),p=c(e.images),v=c(e.shapes),_=c(e.skeletons),g=c(e.animations),E=c(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),m.length>0&&(r.textures=m),p.length>0&&(r.images=p),v.length>0&&(r.shapes=v),_.length>0&&(r.skeletons=_),g.length>0&&(r.animations=g),E.length>0&&(r.nodes=E)}return r.object=a,r;function c(d){const h=[];for(const m in d){const p=d[m];delete p.metadata,h.push(p)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}Cn.DEFAULT_UP=new Z(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wi=new Z,Mr=new Z,Dd=new Z,Sr=new Z,pa=new Z,ma=new Z,rm=new Z,Id=new Z,Nd=new Z,Ud=new Z,Fd=new _n,zd=new _n,Od=new _n;class Ri{constructor(e=new Z,t=new Z,r=new Z){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Wi.subVectors(e,t),a.cross(Wi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Wi.subVectors(a,t),Mr.subVectors(r,t),Dd.subVectors(e,t);const c=Wi.dot(Wi),d=Wi.dot(Mr),h=Wi.dot(Dd),m=Mr.dot(Mr),p=Mr.dot(Dd),v=c*m-d*d;if(v===0)return l.set(0,0,0),null;const _=1/v,g=(m*h-d*p)*_,E=(c*p-d*h)*_;return l.set(1-g-E,E,g)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(e,t,r,a,l,c,d,h){return this.getBarycoord(e,t,r,a,Sr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Sr.x),h.addScaledVector(c,Sr.y),h.addScaledVector(d,Sr.z),h)}static getInterpolatedAttribute(e,t,r,a,l,c){return Fd.setScalar(0),zd.setScalar(0),Od.setScalar(0),Fd.fromBufferAttribute(e,t),zd.fromBufferAttribute(e,r),Od.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(Fd,l.x),c.addScaledVector(zd,l.y),c.addScaledVector(Od,l.z),c}static isFrontFacing(e,t,r,a){return Wi.subVectors(r,t),Mr.subVectors(e,t),Wi.cross(Mr).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),Mr.subVectors(this.a,this.b),Wi.cross(Mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return Ri.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let c,d;pa.subVectors(a,r),ma.subVectors(l,r),Id.subVectors(e,r);const h=pa.dot(Id),m=ma.dot(Id);if(h<=0&&m<=0)return t.copy(r);Nd.subVectors(e,a);const p=pa.dot(Nd),v=ma.dot(Nd);if(p>=0&&v<=p)return t.copy(a);const _=h*v-p*m;if(_<=0&&h>=0&&p<=0)return c=h/(h-p),t.copy(r).addScaledVector(pa,c);Ud.subVectors(e,l);const g=pa.dot(Ud),E=ma.dot(Ud);if(E>=0&&g<=E)return t.copy(l);const w=g*m-h*E;if(w<=0&&m>=0&&E<=0)return d=m/(m-E),t.copy(r).addScaledVector(ma,d);const x=p*E-g*v;if(x<=0&&v-p>=0&&g-E>=0)return rm.subVectors(l,a),d=(v-p)/(v-p+(g-E)),t.copy(a).addScaledVector(rm,d);const y=1/(x+w+_);return c=w*y,d=_*y,t.copy(r).addScaledVector(pa,c).addScaledVector(ma,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const q1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},ec={h:0,s:0,l:0};function kd(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class tt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Vt.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=Vt.workingColorSpace){if(e=nf(e,1),t=Nn(t,0,1),r=Nn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=kd(c,l,e+1/3),this.g=kd(c,l,e),this.b=kd(c,l,e-1/3)}return Vt.toWorkingColorSpace(this,a),this}setStyle(e,t=xn){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=a[1],d=a[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const r=q1[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return Vt.fromWorkingColorSpace(Gn.copy(this),e),Math.round(Nn(Gn.r*255,0,255))*65536+Math.round(Nn(Gn.g*255,0,255))*256+Math.round(Nn(Gn.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.fromWorkingColorSpace(Gn.copy(this),t);const r=Gn.r,a=Gn.g,l=Gn.b,c=Math.max(r,a,l),d=Math.min(r,a,l);let h,m;const p=(d+c)/2;if(d===c)h=0,m=0;else{const v=c-d;switch(m=p<=.5?v/(c+d):v/(2-c-d),c){case r:h=(a-l)/v+(a<l?6:0);break;case a:h=(l-r)/v+2;break;case l:h=(r-a)/v+4;break}h/=6}return e.h=h,e.s=m,e.l=p,e}getRGB(e,t=Vt.workingColorSpace){return Vt.fromWorkingColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=xn){Vt.fromWorkingColorSpace(Gn.copy(this),e);const t=Gn.r,r=Gn.g,a=Gn.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(ec);const r=No(ts.h,ec.h,t),a=No(ts.s,ec.s,t),l=No(ts.l,ec.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gn=new tt;tt.NAMES=q1;let l_=0;class ka extends za{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Pr(),this.name="",this.blending=Aa,this.side=Dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=sh,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=aa,this.stencilZFail=aa,this.stencilZPass=aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Aa&&(r.blending=this.blending),this.side!==Dr&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==rh&&(r.blendSrc=this.blendSrc),this.blendDst!==sh&&(r.blendDst=this.blendDst),this.blendEquation!==Ds&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ra&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==aa&&(r.stencilFail=this.stencilFail),this.stencilZFail!==aa&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==aa&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const c=[];for(const d in l){const h=l[d];delete h.metadata,c.push(h)}return c}if(t){const l=a(e.textures),c=a(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pi extends ka{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nr,this.combine=D1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Mn=new Z,tc=new je;class hn{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Hh,this.updateRanges=[],this.gpuType=ir,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)tc.fromBufferAttribute(this,t),tc.applyMatrix3(e),this.setXY(t,tc.x,tc.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix3(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Zi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Zt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),r=Zt(r,this.array),a=Zt(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),r=Zt(r,this.array),a=Zt(a,this.array),l=Zt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Hh&&(e.usage=this.usage),e}}class $1 extends hn{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class K1 extends hn{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class zt extends hn{constructor(e,t,r){super(new Float32Array(e),t,r)}}let c_=0;const bi=new $t,Bd=new Cn,ga=new Z,gi=new Us,wo=new Us,In=new Z;class fn extends za{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c_++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(W1(e)?K1:$1)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new Rt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,r){return bi.makeTranslation(e,t,r),this.applyMatrix4(bi),this}scale(e,t,r){return bi.makeScale(e,t,r),this.applyMatrix4(bi),this}lookAt(e){return Bd.lookAt(e),Bd.updateMatrix(),this.applyMatrix4(Bd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ga).negate(),this.translate(ga.x,ga.y,ga.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new zt(r,3))}else{for(let r=0,a=t.count;r<a;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];gi.setFromBufferAttribute(l),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Oa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const r=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const d=t[l];wo.setFromBufferAttribute(d),this.morphTargetsRelative?(In.addVectors(gi.min,wo.min),gi.expandByPoint(In),In.addVectors(gi.max,wo.max),gi.expandByPoint(In)):(gi.expandByPoint(wo.min),gi.expandByPoint(wo.max))}gi.getCenter(r);let a=0;for(let l=0,c=e.count;l<c;l++)In.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(In));if(t)for(let l=0,c=t.length;l<c;l++){const d=t[l],h=this.morphTargetsRelative;for(let m=0,p=d.count;m<p;m++)In.fromBufferAttribute(d,m),h&&(ga.fromBufferAttribute(e,m),In.add(ga)),a=Math.max(a,r.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),d=[],h=[];for(let U=0;U<r.count;U++)d[U]=new Z,h[U]=new Z;const m=new Z,p=new Z,v=new Z,_=new je,g=new je,E=new je,w=new Z,x=new Z;function y(U,b,P){m.fromBufferAttribute(r,U),p.fromBufferAttribute(r,b),v.fromBufferAttribute(r,P),_.fromBufferAttribute(l,U),g.fromBufferAttribute(l,b),E.fromBufferAttribute(l,P),p.sub(m),v.sub(m),g.sub(_),E.sub(_);const F=1/(g.x*E.y-E.x*g.y);isFinite(F)&&(w.copy(p).multiplyScalar(E.y).addScaledVector(v,-g.y).multiplyScalar(F),x.copy(v).multiplyScalar(g.x).addScaledVector(p,-E.x).multiplyScalar(F),d[U].add(w),d[b].add(w),d[P].add(w),h[U].add(x),h[b].add(x),h[P].add(x))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let U=0,b=L.length;U<b;++U){const P=L[U],F=P.start,B=P.count;for(let V=F,Q=F+B;V<Q;V+=3)y(e.getX(V+0),e.getX(V+1),e.getX(V+2))}const T=new Z,C=new Z,W=new Z,I=new Z;function z(U){W.fromBufferAttribute(a,U),I.copy(W);const b=d[U];T.copy(b),T.sub(W.multiplyScalar(W.dot(b))).normalize(),C.crossVectors(I,b);const F=C.dot(h[U])<0?-1:1;c.setXYZW(U,T.x,T.y,T.z,F)}for(let U=0,b=L.length;U<b;++U){const P=L[U],F=P.start,B=P.count;for(let V=F,Q=F+B;V<Q;V+=3)z(e.getX(V+0)),z(e.getX(V+1)),z(e.getX(V+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let _=0,g=r.count;_<g;_++)r.setXYZ(_,0,0,0);const a=new Z,l=new Z,c=new Z,d=new Z,h=new Z,m=new Z,p=new Z,v=new Z;if(e)for(let _=0,g=e.count;_<g;_+=3){const E=e.getX(_+0),w=e.getX(_+1),x=e.getX(_+2);a.fromBufferAttribute(t,E),l.fromBufferAttribute(t,w),c.fromBufferAttribute(t,x),p.subVectors(c,l),v.subVectors(a,l),p.cross(v),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,w),m.fromBufferAttribute(r,x),d.add(p),h.add(p),m.add(p),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(w,h.x,h.y,h.z),r.setXYZ(x,m.x,m.y,m.z)}else for(let _=0,g=t.count;_<g;_+=3)a.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),p.subVectors(c,l),v.subVectors(a,l),p.cross(v),r.setXYZ(_+0,p.x,p.y,p.z),r.setXYZ(_+1,p.x,p.y,p.z),r.setXYZ(_+2,p.x,p.y,p.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(d,h){const m=d.array,p=d.itemSize,v=d.normalized,_=new m.constructor(h.length*p);let g=0,E=0;for(let w=0,x=h.length;w<x;w++){d.isInterleavedBufferAttribute?g=h[w]*d.data.stride+d.offset:g=h[w]*p;for(let y=0;y<p;y++)_[E++]=m[g++]}return new hn(_,p,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fn,r=this.index.array,a=this.attributes;for(const d in a){const h=a[d],m=e(h,r);t.setAttribute(d,m)}const l=this.morphAttributes;for(const d in l){const h=[],m=l[d];for(let p=0,v=m.length;p<v;p++){const _=m[p],g=e(_,r);h.push(g)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,h=c.length;d<h;d++){const m=c[d];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const m in h)h[m]!==void 0&&(e[m]=h[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const m=r[h];e.data.attributes[h]=m.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const m=this.morphAttributes[h],p=[];for(let v=0,_=m.length;v<_;v++){const g=m[v];p.push(g.toJSON(e.data))}p.length>0&&(a[h]=p,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const m in a){const p=a[m];this.setAttribute(m,p.clone(t))}const l=e.morphAttributes;for(const m in l){const p=[],v=l[m];for(let _=0,g=v.length;_<g;_++)p.push(v[_].clone(t));this.morphAttributes[m]=p}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let m=0,p=c.length;m<p;m++){const v=c[m];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sm=new $t,As=new X1,nc=new Oa,am=new Z,ic=new Z,rc=new Z,sc=new Z,Vd=new Z,ac=new Z,om=new Z,oc=new Z;class Xt extends Cn{constructor(e=new fn,t=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){ac.set(0,0,0);for(let h=0,m=l.length;h<m;h++){const p=d[h],v=l[h];p!==0&&(Vd.fromBufferAttribute(v,e),c?ac.addScaledVector(Vd,p):ac.addScaledVector(Vd.sub(t),p))}t.add(ac)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),nc.copy(r.boundingSphere),nc.applyMatrix4(l),As.copy(e.ray).recast(e.near),!(nc.containsPoint(As.origin)===!1&&(As.intersectSphere(nc,am)===null||As.origin.distanceToSquared(am)>(e.far-e.near)**2))&&(sm.copy(l).invert(),As.copy(e.ray).applyMatrix4(sm),!(r.boundingBox!==null&&As.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,r){let a;const l=this.geometry,c=this.material,d=l.index,h=l.attributes.position,m=l.attributes.uv,p=l.attributes.uv1,v=l.attributes.normal,_=l.groups,g=l.drawRange;if(d!==null)if(Array.isArray(c))for(let E=0,w=_.length;E<w;E++){const x=_[E],y=c[x.materialIndex],L=Math.max(x.start,g.start),T=Math.min(d.count,Math.min(x.start+x.count,g.start+g.count));for(let C=L,W=T;C<W;C+=3){const I=d.getX(C),z=d.getX(C+1),U=d.getX(C+2);a=lc(this,y,e,r,m,p,v,I,z,U),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const E=Math.max(0,g.start),w=Math.min(d.count,g.start+g.count);for(let x=E,y=w;x<y;x+=3){const L=d.getX(x),T=d.getX(x+1),C=d.getX(x+2);a=lc(this,c,e,r,m,p,v,L,T,C),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(c))for(let E=0,w=_.length;E<w;E++){const x=_[E],y=c[x.materialIndex],L=Math.max(x.start,g.start),T=Math.min(h.count,Math.min(x.start+x.count,g.start+g.count));for(let C=L,W=T;C<W;C+=3){const I=C,z=C+1,U=C+2;a=lc(this,y,e,r,m,p,v,I,z,U),a&&(a.faceIndex=Math.floor(C/3),a.face.materialIndex=x.materialIndex,t.push(a))}}else{const E=Math.max(0,g.start),w=Math.min(h.count,g.start+g.count);for(let x=E,y=w;x<y;x+=3){const L=x,T=x+1,C=x+2;a=lc(this,c,e,r,m,p,v,L,T,C),a&&(a.faceIndex=Math.floor(x/3),t.push(a))}}}}function u_(s,e,t,r,a,l,c,d){let h;if(e.side===Kn?h=r.intersectTriangle(c,l,a,!0,d):h=r.intersectTriangle(a,l,c,e.side===Dr,d),h===null)return null;oc.copy(d),oc.applyMatrix4(s.matrixWorld);const m=t.ray.origin.distanceTo(oc);return m<t.near||m>t.far?null:{distance:m,point:oc.clone(),object:s}}function lc(s,e,t,r,a,l,c,d,h,m){s.getVertexPosition(d,ic),s.getVertexPosition(h,rc),s.getVertexPosition(m,sc);const p=u_(s,e,t,r,ic,rc,sc,om);if(p){const v=new Z;Ri.getBarycoord(om,ic,rc,sc,v),a&&(p.uv=Ri.getInterpolatedAttribute(a,d,h,m,v,new je)),l&&(p.uv1=Ri.getInterpolatedAttribute(l,d,h,m,v,new je)),c&&(p.normal=Ri.getInterpolatedAttribute(c,d,h,m,v,new Z),p.normal.dot(r.direction)>0&&p.normal.multiplyScalar(-1));const _={a:d,b:h,c:m,normal:new Z,materialIndex:0};Ri.getNormal(ic,rc,sc,_.normal),p.face=_,p.barycoord=v}return p}class Zo extends fn{constructor(e=1,t=1,r=1,a=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:c};const d=this;a=Math.floor(a),l=Math.floor(l),c=Math.floor(c);const h=[],m=[],p=[],v=[];let _=0,g=0;E("z","y","x",-1,-1,r,t,e,c,l,0),E("z","y","x",1,-1,r,t,-e,c,l,1),E("x","z","y",1,1,e,r,t,a,c,2),E("x","z","y",1,-1,e,r,-t,a,c,3),E("x","y","z",1,-1,e,t,r,a,l,4),E("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(h),this.setAttribute("position",new zt(m,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(v,2));function E(w,x,y,L,T,C,W,I,z,U,b){const P=C/z,F=W/U,B=C/2,V=W/2,Q=I/2,oe=z+1,ne=U+1;let re=0,H=0;const de=new Z;for(let q=0;q<ne;q++){const O=q*F-V;for(let j=0;j<oe;j++){const Te=j*P-B;de[w]=Te*L,de[x]=O*T,de[y]=Q,m.push(de.x,de.y,de.z),de[w]=0,de[x]=0,de[y]=I>0?1:-1,p.push(de.x,de.y,de.z),v.push(j/z),v.push(1-q/U),re+=1}}for(let q=0;q<U;q++)for(let O=0;O<z;O++){const j=_+O+oe*q,Te=_+O+oe*(q+1),Y=_+(O+1)+oe*(q+1),ie=_+(O+1)+oe*q;h.push(j,Te,ie),h.push(Te,Y,ie),H+=6}d.addGroup(g,H,b),g+=H,_+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Na(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function qn(s){const e={};for(let t=0;t<s.length;t++){const r=Na(s[t]);for(const a in r)e[a]=r[a]}return e}function d_(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function J1(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Vt.workingColorSpace}const Dc={clone:Na,merge:qn};var h_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends ka{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h_,this.fragmentShader=f_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=d_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Q1 extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=Ar}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ns=new Z,lm=new je,cm=new je;class ai extends Q1{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vo*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){ns.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ns.x,ns.y).multiplyScalar(-e/ns.z),ns.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ns.x,ns.y).multiplyScalar(-e/ns.z)}getViewSize(e,t){return this.getViewBounds(e,lm,cm),t.subVectors(cm,lm)}setViewOffset(e,t,r,a,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Io*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,m=c.fullHeight;l+=c.offsetX*a/h,t-=c.offsetY*r/m,a*=c.width/h,r*=c.height/m}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const va=-90,xa=1;class p_ extends Cn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new ai(va,xa,e,t);a.layers=this.layers,this.add(a);const l=new ai(va,xa,e,t);l.layers=this.layers,this.add(l);const c=new ai(va,xa,e,t);c.layers=this.layers,this.add(c);const d=new ai(va,xa,e,t);d.layers=this.layers,this.add(d);const h=new ai(va,xa,e,t);h.layers=this.layers,this.add(h);const m=new ai(va,xa,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,c,d,h]=t;for(const m of t)this.remove(m);if(e===Ar)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Lc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,d,h,m,p]=this.children,v=e.getRenderTarget(),_=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const w=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,c),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,h),e.setRenderTarget(r,4,a),e.render(t,m),r.texture.generateMipmaps=w,e.setRenderTarget(r,5,a),e.render(t,p),e.setRenderTarget(v,_,g),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class eg extends zn{constructor(e,t,r,a,l,c,d,h,m,p){e=e!==void 0?e:[],t=t!==void 0?t:Pa,super(e,t,r,a,l,c,d,h,m,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class m_ extends Ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new eg(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:$n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Zo(5,5,5),l=new Qt({name:"CubemapFromEquirect",uniforms:Na(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Kn,blending:Cr});l.uniforms.tEquirect.value=t;const c=new Xt(a,l),d=t.minFilter;return t.minFilter===ss&&(t.minFilter=$n),new p_(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,a);e.setRenderTarget(l)}}const Hd=new Z,g_=new Z,v_=new Rt;class Ps{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=Hd.subVectors(r,t).cross(g_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Hd),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||v_.getNormalMatrix(e),a=this.coplanarPoint(Hd).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cs=new Oa,cc=new Z;class tg{constructor(e=new Ps,t=new Ps,r=new Ps,a=new Ps,l=new Ps,c=new Ps){this.planes=[e,t,r,a,l,c]}set(e,t,r,a,l,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ar){const r=this.planes,a=e.elements,l=a[0],c=a[1],d=a[2],h=a[3],m=a[4],p=a[5],v=a[6],_=a[7],g=a[8],E=a[9],w=a[10],x=a[11],y=a[12],L=a[13],T=a[14],C=a[15];if(r[0].setComponents(h-l,_-m,x-g,C-y).normalize(),r[1].setComponents(h+l,_+m,x+g,C+y).normalize(),r[2].setComponents(h+c,_+p,x+E,C+L).normalize(),r[3].setComponents(h-c,_-p,x-E,C-L).normalize(),r[4].setComponents(h-d,_-v,x-w,C-T).normalize(),t===Ar)r[5].setComponents(h+d,_+v,x+w,C+T).normalize();else if(t===Lc)r[5].setComponents(d,v,w,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(cc.x=a.normal.x>0?e.max.x:e.min.x,cc.y=a.normal.y>0?e.max.y:e.min.y,cc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(cc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ng(){let s=null,e=!1,t=null,r=null;function a(l,c){t(l,c),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function x_(s){const e=new WeakMap;function t(d,h){const m=d.array,p=d.usage,v=m.byteLength,_=s.createBuffer();s.bindBuffer(h,_),s.bufferData(h,m,p),d.onUploadCallback();let g;if(m instanceof Float32Array)g=s.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?g=s.HALF_FLOAT:g=s.UNSIGNED_SHORT;else if(m instanceof Int16Array)g=s.SHORT;else if(m instanceof Uint32Array)g=s.UNSIGNED_INT;else if(m instanceof Int32Array)g=s.INT;else if(m instanceof Int8Array)g=s.BYTE;else if(m instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:_,type:g,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,h,m){const p=h.array,v=h.updateRanges;if(s.bindBuffer(m,d),v.length===0)s.bufferSubData(m,0,p);else{v.sort((g,E)=>g.start-E.start);let _=0;for(let g=1;g<v.length;g++){const E=v[_],w=v[g];w.start<=E.start+E.count+1?E.count=Math.max(E.count,w.start+w.count-E.start):(++_,v[_]=w)}v.length=_+1;for(let g=0,E=v.length;g<E;g++){const w=v[g];s.bufferSubData(m,w.start*p.BYTES_PER_ELEMENT,p,w.start,w.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function c(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const p=e.get(d);(!p||p.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,t(d,h));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,h),m.version=d.version}}return{get:a,remove:l,update:c}}class oi extends fn{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,c=t/2,d=Math.floor(r),h=Math.floor(a),m=d+1,p=h+1,v=e/d,_=t/h,g=[],E=[],w=[],x=[];for(let y=0;y<p;y++){const L=y*_-c;for(let T=0;T<m;T++){const C=T*v-l;E.push(C,-L,0),w.push(0,0,1),x.push(T/d),x.push(1-y/h)}}for(let y=0;y<h;y++)for(let L=0;L<d;L++){const T=L+m*y,C=L+m*(y+1),W=L+1+m*(y+1),I=L+1+m*y;g.push(T,C,I),g.push(C,W,I)}this.setIndex(g),this.setAttribute("position",new zt(E,3)),this.setAttribute("normal",new zt(w,3)),this.setAttribute("uv",new zt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new oi(e.width,e.height,e.widthSegments,e.heightSegments)}}var __=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y_=`#ifdef USE_ALPHAHASH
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
#endif`,M_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T_=`#ifdef USE_AOMAP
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
#endif`,A_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C_=`#ifdef USE_BATCHING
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
#endif`,b_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D_=`#ifdef USE_IRIDESCENCE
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
#endif`,I_=`#ifdef USE_BUMPMAP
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
#endif`,N_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,U_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,F_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,V_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,H_=`#define PI 3.141592653589793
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
} // validated`,G_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W_=`vec3 transformedNormal = objectNormal;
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
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Y_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q_="gl_FragColor = linearToOutputTexel( gl_FragColor );",$_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q_=`#ifdef USE_ENVMAP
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
#endif`,ey=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ty=`#ifdef USE_ENVMAP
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
#endif`,ny=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ry=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ay=`#ifdef USE_GRADIENTMAP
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
}`,oy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ly=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uy=`uniform bool receiveShadow;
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
#endif`,dy=`#ifdef USE_ENVMAP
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
#endif`,hy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,py=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gy=`PhysicalMaterial material;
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
#endif`,vy=`struct PhysicalMaterial {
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
}`,xy=`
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
#endif`,_y=`#if defined( RE_IndirectDiffuse )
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
#endif`,yy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,My=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ty=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ay=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,by=`#if defined( USE_POINTS_UV )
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
#endif`,Ry=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ly=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Iy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ny=`#ifdef USE_MORPHTARGETS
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
#endif`,Uy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Oy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,By=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,Hy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Yy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$y=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ky=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,eM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,iM=`float getShadowMask() {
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
}`,rM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sM=`#ifdef USE_SKINNING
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
#endif`,aM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,oM=`#ifdef USE_SKINNING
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
#endif`,lM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hM=`#ifdef USE_TRANSMISSION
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
#endif`,fM=`#ifdef USE_TRANSMISSION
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
#endif`,pM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_M=`uniform sampler2D t2D;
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
}`,yM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,MM=`#ifdef ENVMAP_TYPE_CUBE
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
}`,SM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wM=`#include <common>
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
}`,TM=`#if DEPTH_PACKING == 3200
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
}`,AM=`#define DISTANCE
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
}`,CM=`#define DISTANCE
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,RM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PM=`uniform float scale;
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
}`,LM=`uniform vec3 diffuse;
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
}`,DM=`#include <common>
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
}`,IM=`uniform vec3 diffuse;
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
}`,NM=`#define LAMBERT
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
}`,UM=`#define LAMBERT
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
}`,FM=`#define MATCAP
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
}`,zM=`#define MATCAP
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
}`,OM=`#define NORMAL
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
}`,kM=`#define NORMAL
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
}`,BM=`#define PHONG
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
}`,VM=`#define PHONG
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
}`,HM=`#define STANDARD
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
}`,GM=`#define STANDARD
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
}`,WM=`#define TOON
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
}`,ZM=`#define TOON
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
}`,jM=`uniform float size;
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
}`,XM=`uniform vec3 diffuse;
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
}`,YM=`#include <common>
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
}`,qM=`uniform vec3 color;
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
}`,$M=`uniform float rotation;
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
}`,KM=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:__,alphahash_pars_fragment:y_,alphamap_fragment:M_,alphamap_pars_fragment:S_,alphatest_fragment:E_,alphatest_pars_fragment:w_,aomap_fragment:T_,aomap_pars_fragment:A_,batching_pars_vertex:C_,batching_vertex:b_,begin_vertex:R_,beginnormal_vertex:P_,bsdfs:L_,iridescence_fragment:D_,bumpmap_pars_fragment:I_,clipping_planes_fragment:N_,clipping_planes_pars_fragment:U_,clipping_planes_pars_vertex:F_,clipping_planes_vertex:z_,color_fragment:O_,color_pars_fragment:k_,color_pars_vertex:B_,color_vertex:V_,common:H_,cube_uv_reflection_fragment:G_,defaultnormal_vertex:W_,displacementmap_pars_vertex:Z_,displacementmap_vertex:j_,emissivemap_fragment:X_,emissivemap_pars_fragment:Y_,colorspace_fragment:q_,colorspace_pars_fragment:$_,envmap_fragment:K_,envmap_common_pars_fragment:J_,envmap_pars_fragment:Q_,envmap_pars_vertex:ey,envmap_physical_pars_fragment:dy,envmap_vertex:ty,fog_vertex:ny,fog_pars_vertex:iy,fog_fragment:ry,fog_pars_fragment:sy,gradientmap_pars_fragment:ay,lightmap_pars_fragment:oy,lights_lambert_fragment:ly,lights_lambert_pars_fragment:cy,lights_pars_begin:uy,lights_toon_fragment:hy,lights_toon_pars_fragment:fy,lights_phong_fragment:py,lights_phong_pars_fragment:my,lights_physical_fragment:gy,lights_physical_pars_fragment:vy,lights_fragment_begin:xy,lights_fragment_maps:_y,lights_fragment_end:yy,logdepthbuf_fragment:My,logdepthbuf_pars_fragment:Sy,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:wy,map_fragment:Ty,map_pars_fragment:Ay,map_particle_fragment:Cy,map_particle_pars_fragment:by,metalnessmap_fragment:Ry,metalnessmap_pars_fragment:Py,morphinstance_vertex:Ly,morphcolor_vertex:Dy,morphnormal_vertex:Iy,morphtarget_pars_vertex:Ny,morphtarget_vertex:Uy,normal_fragment_begin:Fy,normal_fragment_maps:zy,normal_pars_fragment:Oy,normal_pars_vertex:ky,normal_vertex:By,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:Hy,clearcoat_normal_fragment_maps:Gy,clearcoat_pars_fragment:Wy,iridescence_pars_fragment:Zy,opaque_fragment:jy,packing:Xy,premultiplied_alpha_fragment:Yy,project_vertex:qy,dithering_fragment:$y,dithering_pars_fragment:Ky,roughnessmap_fragment:Jy,roughnessmap_pars_fragment:Qy,shadowmap_pars_fragment:eM,shadowmap_pars_vertex:tM,shadowmap_vertex:nM,shadowmask_pars_fragment:iM,skinbase_vertex:rM,skinning_pars_vertex:sM,skinning_vertex:aM,skinnormal_vertex:oM,specularmap_fragment:lM,specularmap_pars_fragment:cM,tonemapping_fragment:uM,tonemapping_pars_fragment:dM,transmission_fragment:hM,transmission_pars_fragment:fM,uv_pars_fragment:pM,uv_pars_vertex:mM,uv_vertex:gM,worldpos_vertex:vM,background_vert:xM,background_frag:_M,backgroundCube_vert:yM,backgroundCube_frag:MM,cube_vert:SM,cube_frag:EM,depth_vert:wM,depth_frag:TM,distanceRGBA_vert:AM,distanceRGBA_frag:CM,equirect_vert:bM,equirect_frag:RM,linedashed_vert:PM,linedashed_frag:LM,meshbasic_vert:DM,meshbasic_frag:IM,meshlambert_vert:NM,meshlambert_frag:UM,meshmatcap_vert:FM,meshmatcap_frag:zM,meshnormal_vert:OM,meshnormal_frag:kM,meshphong_vert:BM,meshphong_frag:VM,meshphysical_vert:HM,meshphysical_frag:GM,meshtoon_vert:WM,meshtoon_frag:ZM,points_vert:jM,points_frag:XM,shadow_vert:YM,shadow_frag:qM,sprite_vert:$M,sprite_frag:KM},Je={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Rt}},envmap:{envMap:{value:null},envMapRotation:{value:new Rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Rt},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0},uvTransform:{value:new Rt}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Rt},alphaMap:{value:null},alphaMapTransform:{value:new Rt},alphaTest:{value:0}}},nr={basic:{uniforms:qn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:qn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new tt(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:qn([Je.common,Je.specularmap,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,Je.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:qn([Je.common,Je.envmap,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.roughnessmap,Je.metalnessmap,Je.fog,Je.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:qn([Je.common,Je.aomap,Je.lightmap,Je.emissivemap,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.gradientmap,Je.fog,Je.lights,{emissive:{value:new tt(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:qn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,Je.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:qn([Je.points,Je.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:qn([Je.common,Je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:qn([Je.common,Je.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:qn([Je.common,Je.bumpmap,Je.normalmap,Je.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:qn([Je.sprite,Je.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Rt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:qn([Je.common,Je.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:qn([Je.lights,Je.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};nr.physical={uniforms:qn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Rt},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Rt},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Rt},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Rt},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Rt},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Rt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};const uc={r:0,b:0,g:0},bs=new Nr,JM=new $t;function QM(s,e,t,r,a,l,c){const d=new tt(0);let h=l===!0?0:1,m,p,v=null,_=0,g=null;function E(L){let T=L.isScene===!0?L.background:null;return T&&T.isTexture&&(T=(L.backgroundBlurriness>0?t:e).get(T)),T}function w(L){let T=!1;const C=E(L);C===null?y(d,h):C&&C.isColor&&(y(C,1),T=!0);const W=s.xr.getEnvironmentBlendMode();W==="additive"?r.buffers.color.setClear(0,0,0,1,c):W==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(s.autoClear||T)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(L,T){const C=E(T);C&&(C.isCubeTexture||C.mapping===Fc)?(p===void 0&&(p=new Xt(new Zo(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Na(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:Kn,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(W,I,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),bs.copy(T.backgroundRotation),bs.x*=-1,bs.y*=-1,bs.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(bs.y*=-1,bs.z*=-1),p.material.uniforms.envMap.value=C,p.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(JM.makeRotationFromEuler(bs)),p.material.toneMapped=Vt.getTransfer(C.colorSpace)!==jt,(v!==C||_!==C.version||g!==s.toneMapping)&&(p.material.needsUpdate=!0,v=C,_=C.version,g=s.toneMapping),p.layers.enableAll(),L.unshift(p,p.geometry,p.material,0,0,null)):C&&C.isTexture&&(m===void 0&&(m=new Xt(new oi(2,2),new Qt({name:"BackgroundMaterial",uniforms:Na(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(m)),m.material.uniforms.t2D.value=C,m.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,m.material.toneMapped=Vt.getTransfer(C.colorSpace)!==jt,C.matrixAutoUpdate===!0&&C.updateMatrix(),m.material.uniforms.uvTransform.value.copy(C.matrix),(v!==C||_!==C.version||g!==s.toneMapping)&&(m.material.needsUpdate=!0,v=C,_=C.version,g=s.toneMapping),m.layers.enableAll(),L.unshift(m,m.geometry,m.material,0,0,null))}function y(L,T){L.getRGB(uc,J1(s)),r.buffers.color.setClear(uc.r,uc.g,uc.b,T,c)}return{getClearColor:function(){return d},setClearColor:function(L,T=1){d.set(L),h=T,y(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(L){h=L,y(d,h)},render:w,addToRenderList:x}}function e8(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=_(null);let l=a,c=!1;function d(P,F,B,V,Q){let oe=!1;const ne=v(V,B,F);l!==ne&&(l=ne,m(l.object)),oe=g(P,V,B,Q),oe&&E(P,V,B,Q),Q!==null&&e.update(Q,s.ELEMENT_ARRAY_BUFFER),(oe||c)&&(c=!1,C(P,F,B,V),Q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(Q).buffer))}function h(){return s.createVertexArray()}function m(P){return s.bindVertexArray(P)}function p(P){return s.deleteVertexArray(P)}function v(P,F,B){const V=B.wireframe===!0;let Q=r[P.id];Q===void 0&&(Q={},r[P.id]=Q);let oe=Q[F.id];oe===void 0&&(oe={},Q[F.id]=oe);let ne=oe[V];return ne===void 0&&(ne=_(h()),oe[V]=ne),ne}function _(P){const F=[],B=[],V=[];for(let Q=0;Q<t;Q++)F[Q]=0,B[Q]=0,V[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:B,attributeDivisors:V,object:P,attributes:{},index:null}}function g(P,F,B,V){const Q=l.attributes,oe=F.attributes;let ne=0;const re=B.getAttributes();for(const H in re)if(re[H].location>=0){const q=Q[H];let O=oe[H];if(O===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(O=P.instanceColor)),q===void 0||q.attribute!==O||O&&q.data!==O.data)return!0;ne++}return l.attributesNum!==ne||l.index!==V}function E(P,F,B,V){const Q={},oe=F.attributes;let ne=0;const re=B.getAttributes();for(const H in re)if(re[H].location>=0){let q=oe[H];q===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));const O={};O.attribute=q,q&&q.data&&(O.data=q.data),Q[H]=O,ne++}l.attributes=Q,l.attributesNum=ne,l.index=V}function w(){const P=l.newAttributes;for(let F=0,B=P.length;F<B;F++)P[F]=0}function x(P){y(P,0)}function y(P,F){const B=l.newAttributes,V=l.enabledAttributes,Q=l.attributeDivisors;B[P]=1,V[P]===0&&(s.enableVertexAttribArray(P),V[P]=1),Q[P]!==F&&(s.vertexAttribDivisor(P,F),Q[P]=F)}function L(){const P=l.newAttributes,F=l.enabledAttributes;for(let B=0,V=F.length;B<V;B++)F[B]!==P[B]&&(s.disableVertexAttribArray(B),F[B]=0)}function T(P,F,B,V,Q,oe,ne){ne===!0?s.vertexAttribIPointer(P,F,B,Q,oe):s.vertexAttribPointer(P,F,B,V,Q,oe)}function C(P,F,B,V){w();const Q=V.attributes,oe=B.getAttributes(),ne=F.defaultAttributeValues;for(const re in oe){const H=oe[re];if(H.location>=0){let de=Q[re];if(de===void 0&&(re==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),re==="instanceColor"&&P.instanceColor&&(de=P.instanceColor)),de!==void 0){const q=de.normalized,O=de.itemSize,j=e.get(de);if(j===void 0)continue;const Te=j.buffer,Y=j.type,ie=j.bytesPerElement,pe=Y===s.INT||Y===s.UNSIGNED_INT||de.gpuType===qh;if(de.isInterleavedBufferAttribute){const se=de.data,$=se.stride,he=de.offset;if(se.isInstancedInterleavedBuffer){for(let ue=0;ue<H.locationSize;ue++)y(H.location+ue,se.meshPerAttribute);P.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ue=0;ue<H.locationSize;ue++)x(H.location+ue);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let ue=0;ue<H.locationSize;ue++)T(H.location+ue,O/H.locationSize,Y,q,$*ie,(he+O/H.locationSize*ue)*ie,pe)}else{if(de.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)y(H.location+se,de.meshPerAttribute);P.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let se=0;se<H.locationSize;se++)x(H.location+se);s.bindBuffer(s.ARRAY_BUFFER,Te);for(let se=0;se<H.locationSize;se++)T(H.location+se,O/H.locationSize,Y,q,O*ie,O/H.locationSize*se*ie,pe)}}else if(ne!==void 0){const q=ne[re];if(q!==void 0)switch(q.length){case 2:s.vertexAttrib2fv(H.location,q);break;case 3:s.vertexAttrib3fv(H.location,q);break;case 4:s.vertexAttrib4fv(H.location,q);break;default:s.vertexAttrib1fv(H.location,q)}}}}L()}function W(){U();for(const P in r){const F=r[P];for(const B in F){const V=F[B];for(const Q in V)p(V[Q].object),delete V[Q];delete F[B]}delete r[P]}}function I(P){if(r[P.id]===void 0)return;const F=r[P.id];for(const B in F){const V=F[B];for(const Q in V)p(V[Q].object),delete V[Q];delete F[B]}delete r[P.id]}function z(P){for(const F in r){const B=r[F];if(B[P.id]===void 0)continue;const V=B[P.id];for(const Q in V)p(V[Q].object),delete V[Q];delete B[P.id]}}function U(){b(),c=!0,l!==a&&(l=a,m(l.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:U,resetDefaultState:b,dispose:W,releaseStatesOfGeometry:I,releaseStatesOfProgram:z,initAttributes:w,enableAttribute:x,disableUnusedAttributes:L}}function t8(s,e,t){let r;function a(m){r=m}function l(m,p){s.drawArrays(r,m,p),t.update(p,r,1)}function c(m,p,v){v!==0&&(s.drawArraysInstanced(r,m,p,v),t.update(p,r,v))}function d(m,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,p,0,v);let g=0;for(let E=0;E<v;E++)g+=p[E];t.update(g,r,1)}function h(m,p,v,_){if(v===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let E=0;E<m.length;E++)c(m[E],p[E],_[E]);else{g.multiDrawArraysInstancedWEBGL(r,m,0,p,0,_,0,v);let E=0;for(let w=0;w<v;w++)E+=p[w]*_[w];t.update(E,r,1)}}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function n8(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(z){return!(z!==Li&&r.convert(z)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(z){const U=z===Rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Ir&&r.convert(z)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ir&&!U)}function h(z){if(z==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const p=h(m);p!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",p,"instead."),m=p);const v=t.logarithmicDepthBuffer===!0,_=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),C=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),W=E>0,I=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:v,reverseDepthBuffer:_,maxTextures:g,maxVertexTextures:E,maxTextureSize:w,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:L,maxVaryings:T,maxFragmentUniforms:C,vertexTextures:W,maxSamples:I}}function i8(s){const e=this;let t=null,r=0,a=!1,l=!1;const c=new Ps,d=new Rt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const g=v.length!==0||_||r!==0||a;return a=_,r=v.length,g},this.beginShadows=function(){l=!0,p(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,_){t=p(v,_,0)},this.setState=function(v,_,g){const E=v.clippingPlanes,w=v.clipIntersection,x=v.clipShadows,y=s.get(v);if(!a||E===null||E.length===0||l&&!x)l?p(null):m();else{const L=l?0:r,T=L*4;let C=y.clippingState||null;h.value=C,C=p(E,_,T,g);for(let W=0;W!==T;++W)C[W]=t[W];y.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=L}};function m(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function p(v,_,g,E){const w=v!==null?v.length:0;let x=null;if(w!==0){if(x=h.value,E!==!0||x===null){const y=g+w*4,L=_.matrixWorldInverse;d.getNormalMatrix(L),(x===null||x.length<y)&&(x=new Float32Array(y));for(let T=0,C=g;T!==w;++T,C+=4)c.copy(v[T]).applyMatrix4(L,d),c.normal.toArray(x,C),x[C+3]=c.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=w,e.numIntersection=0,x}}function r8(s){let e=new WeakMap;function t(c,d){return d===fh?c.mapping=Pa:d===ph&&(c.mapping=La),c}function r(c){if(c&&c.isTexture){const d=c.mapping;if(d===fh||d===ph)if(e.has(c)){const h=e.get(c).texture;return t(h,c.mapping)}else{const h=c.image;if(h&&h.height>0){const m=new m_(h.height);return m.fromEquirectangularTexture(s,c),e.set(c,m),c.addEventListener("dispose",a),t(m.texture,c.mapping)}else return null}}return c}function a(c){const d=c.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class rf extends Q1{constructor(e=-1,t=1,r=1,a=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,c=r+e,d=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,c=l+m*this.view.width,d-=p*this.view.offsetY,h=d-p*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ta=4,um=[.125,.215,.35,.446,.526,.582],Is=20,Gd=new rf,dm=new tt;let Wd=null,Zd=0,jd=0,Xd=!1;const Ls=(1+Math.sqrt(5))/2,_a=1/Ls,hm=[new Z(-Ls,_a,0),new Z(Ls,_a,0),new Z(-_a,0,Ls),new Z(_a,0,Ls),new Z(0,Ls,-_a),new Z(0,Ls,_a),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)];class fm{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){Wd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Wd,Zd,jd),this._renderer.xr.enabled=Xd,e.scissorTest=!1,dc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Pa||e.mapping===La?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Wd=this._renderer.getRenderTarget(),Zd=this._renderer.getActiveCubeFace(),jd=this._renderer.getActiveMipmapLevel(),Xd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:$n,minFilter:$n,generateMipmaps:!1,type:Rr,format:Li,colorSpace:Fa,depthBuffer:!1},a=pm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s8(l)),this._blurMaterial=a8(l,e,t)}return a}_compileMaterial(e){const t=new Xt(this._lodPlanes[0],e);this._renderer.compile(t,Gd)}_sceneToCubeUV(e,t,r,a){const d=new ai(90,1,t,r),h=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],p=this._renderer,v=p.autoClear,_=p.toneMapping;p.getClearColor(dm),p.toneMapping=as,p.autoClear=!1;const g=new Pi({name:"PMREM.Background",side:Kn,depthWrite:!1,depthTest:!1}),E=new Xt(new Zo,g);let w=!1;const x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,w=!0):(g.color.copy(dm),w=!0);for(let y=0;y<6;y++){const L=y%3;L===0?(d.up.set(0,h[y],0),d.lookAt(m[y],0,0)):L===1?(d.up.set(0,0,h[y]),d.lookAt(0,m[y],0)):(d.up.set(0,h[y],0),d.lookAt(0,0,m[y]));const T=this._cubeSize;dc(a,L*T,y>2?T:0,T,T),p.setRenderTarget(a),w&&p.render(E,d),p.render(e,d)}E.geometry.dispose(),E.material.dispose(),p.toneMapping=_,p.autoClear=v,e.background=x}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Pa||e.mapping===La;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mm());const l=a?this._cubemapMaterial:this._equirectMaterial,c=new Xt(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;dc(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(c,Gd)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=hm[(a-l-1)%hm.length];this._blur(e,l-1,l,c,d)}t.autoClear=r}_blur(e,t,r,a,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,a,"latitudinal",l),this._halfBlur(c,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,c,d){const h=this._renderer,m=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,v=new Xt(this._lodPlanes[a],m),_=m.uniforms,g=this._sizeLods[r]-1,E=isFinite(l)?Math.PI/(2*g):2*Math.PI/(2*Is-1),w=l/E,x=isFinite(l)?1+Math.floor(p*w):Is;x>Is&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Is}`);const y=[];let L=0;for(let z=0;z<Is;++z){const U=z/w,b=Math.exp(-U*U/2);y.push(b),z===0?L+=b:z<x&&(L+=2*b)}for(let z=0;z<y.length;z++)y[z]=y[z]/L;_.envMap.value=e.texture,_.samples.value=x,_.weights.value=y,_.latitudinal.value=c==="latitudinal",d&&(_.poleAxis.value=d);const{_lodMax:T}=this;_.dTheta.value=E,_.mipInt.value=T-r;const C=this._sizeLods[a],W=3*C*(a>T-Ta?a-T+Ta:0),I=4*(this._cubeSize-C);dc(t,W,I,3*C,2*C),h.setRenderTarget(t),h.render(v,Gd)}}function s8(s){const e=[],t=[],r=[];let a=s;const l=s-Ta+1+um.length;for(let c=0;c<l;c++){const d=Math.pow(2,a);t.push(d);let h=1/d;c>s-Ta?h=um[c-s+Ta-1]:c===0&&(h=0),r.push(h);const m=1/(d-2),p=-m,v=1+m,_=[p,p,v,p,v,v,p,p,v,v,p,v],g=6,E=6,w=3,x=2,y=1,L=new Float32Array(w*E*g),T=new Float32Array(x*E*g),C=new Float32Array(y*E*g);for(let I=0;I<g;I++){const z=I%3*2/3-1,U=I>2?0:-1,b=[z,U,0,z+2/3,U,0,z+2/3,U+1,0,z,U,0,z+2/3,U+1,0,z,U+1,0];L.set(b,w*E*I),T.set(_,x*E*I);const P=[I,I,I,I,I,I];C.set(P,y*E*I)}const W=new fn;W.setAttribute("position",new hn(L,w)),W.setAttribute("uv",new hn(T,x)),W.setAttribute("faceIndex",new hn(C,y)),e.push(W),a>Ta&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function pm(s,e,t){const r=new Ii(s,e,t);return r.texture.mapping=Fc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function dc(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function a8(s,e,t){const r=new Float32Array(Is),a=new Z(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:sf(),fragmentShader:`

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
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function mm(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sf(),fragmentShader:`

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
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function gm(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cr,depthTest:!1,depthWrite:!1})}function sf(){return`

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
	`}function o8(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,m=h===fh||h===ph,p=h===Pa||h===La;if(m||p){let v=e.get(d);const _=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return t===null&&(t=new fm(s)),v=m?t.fromEquirectangular(d,v):t.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const g=d.image;return m&&g&&g.height>0||p&&g&&a(g)?(t===null&&(t=new fm(s)),v=m?t.fromEquirectangular(d):t.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",l),v.texture):null}}}return d}function a(d){let h=0;const m=6;for(let p=0;p<m;p++)d[p]!==void 0&&h++;return h===m}function l(d){const h=d.target;h.removeEventListener("dispose",l);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function l8(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Lo("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function c8(s,e,t,r){const a={},l=new WeakMap;function c(v){const _=v.target;_.index!==null&&e.remove(_.index);for(const E in _.attributes)e.remove(_.attributes[E]);for(const E in _.morphAttributes){const w=_.morphAttributes[E];for(let x=0,y=w.length;x<y;x++)e.remove(w[x])}_.removeEventListener("dispose",c),delete a[_.id];const g=l.get(_);g&&(e.remove(g),l.delete(_)),r.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,t.memory.geometries--}function d(v,_){return a[_.id]===!0||(_.addEventListener("dispose",c),a[_.id]=!0,t.memory.geometries++),_}function h(v){const _=v.attributes;for(const E in _)e.update(_[E],s.ARRAY_BUFFER);const g=v.morphAttributes;for(const E in g){const w=g[E];for(let x=0,y=w.length;x<y;x++)e.update(w[x],s.ARRAY_BUFFER)}}function m(v){const _=[],g=v.index,E=v.attributes.position;let w=0;if(g!==null){const L=g.array;w=g.version;for(let T=0,C=L.length;T<C;T+=3){const W=L[T+0],I=L[T+1],z=L[T+2];_.push(W,I,I,z,z,W)}}else if(E!==void 0){const L=E.array;w=E.version;for(let T=0,C=L.length/3-1;T<C;T+=3){const W=T+0,I=T+1,z=T+2;_.push(W,I,I,z,z,W)}}else return;const x=new(W1(_)?K1:$1)(_,1);x.version=w;const y=l.get(v);y&&e.remove(y),l.set(v,x)}function p(v){const _=l.get(v);if(_){const g=v.index;g!==null&&_.version<g.version&&m(v)}else m(v);return l.get(v)}return{get:d,update:h,getWireframeAttribute:p}}function u8(s,e,t){let r;function a(_){r=_}let l,c;function d(_){l=_.type,c=_.bytesPerElement}function h(_,g){s.drawElements(r,g,l,_*c),t.update(g,r,1)}function m(_,g,E){E!==0&&(s.drawElementsInstanced(r,g,l,_*c,E),t.update(g,r,E))}function p(_,g,E){if(E===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,g,0,l,_,0,E);let x=0;for(let y=0;y<E;y++)x+=g[y];t.update(x,r,1)}function v(_,g,E,w){if(E===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let y=0;y<_.length;y++)m(_[y]/c,g[y],w[y]);else{x.multiDrawElementsInstancedWEBGL(r,g,0,l,_,0,w,0,E);let y=0;for(let L=0;L<E;L++)y+=g[L]*w[L];t.update(y,r,1)}}this.setMode=a,this.setIndex=d,this.render=h,this.renderInstances=m,this.renderMultiDraw=p,this.renderMultiDrawInstances=v}function d8(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,d){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function h8(s,e,t){const r=new WeakMap,a=new _n;function l(c,d,h){const m=c.morphTargetInfluences,p=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=p!==void 0?p.length:0;let _=r.get(d);if(_===void 0||_.count!==v){let P=function(){U.dispose(),r.delete(d),d.removeEventListener("dispose",P)};var g=P;_!==void 0&&_.texture.dispose();const E=d.morphAttributes.position!==void 0,w=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],T=d.morphAttributes.color||[];let C=0;E===!0&&(C=1),w===!0&&(C=2),x===!0&&(C=3);let W=d.attributes.position.count*C,I=1;W>e.maxTextureSize&&(I=Math.ceil(W/e.maxTextureSize),W=e.maxTextureSize);const z=new Float32Array(W*I*4*v),U=new j1(z,W,I,v);U.type=ir,U.needsUpdate=!0;const b=C*4;for(let F=0;F<v;F++){const B=y[F],V=L[F],Q=T[F],oe=W*I*4*F;for(let ne=0;ne<B.count;ne++){const re=ne*b;E===!0&&(a.fromBufferAttribute(B,ne),z[oe+re+0]=a.x,z[oe+re+1]=a.y,z[oe+re+2]=a.z,z[oe+re+3]=0),w===!0&&(a.fromBufferAttribute(V,ne),z[oe+re+4]=a.x,z[oe+re+5]=a.y,z[oe+re+6]=a.z,z[oe+re+7]=0),x===!0&&(a.fromBufferAttribute(Q,ne),z[oe+re+8]=a.x,z[oe+re+9]=a.y,z[oe+re+10]=a.z,z[oe+re+11]=Q.itemSize===4?a.w:1)}}_={count:v,texture:U,size:new je(W,I)},r.set(d,_),d.addEventListener("dispose",P)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let E=0;for(let x=0;x<m.length;x++)E+=m[x];const w=d.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",w),h.getUniforms().setValue(s,"morphTargetInfluences",m)}h.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:l}}function f8(s,e,t,r){let a=new WeakMap;function l(h){const m=r.render.frame,p=h.geometry,v=e.get(h,p);if(a.get(v)!==m&&(e.update(v),a.set(v,m)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==m&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,m))),h.isSkinnedMesh){const _=h.skeleton;a.get(_)!==m&&(_.update(),a.set(_,m))}return v}function c(){a=new WeakMap}function d(h){const m=h.target;m.removeEventListener("dispose",d),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:c}}class ig extends zn{constructor(e,t,r,a,l,c,d,h,m,p=Ca){if(p!==Ca&&p!==Ia)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&p===Ca&&(r=Ns),r===void 0&&p===Ia&&(r=Da),super(null,a,l,c,d,h,p,r,m),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:vi,this.minFilter=h!==void 0?h:vi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const rg=new zn,vm=new ig(1,1),sg=new j1,ag=new e_,og=new eg,xm=[],_m=[],ym=new Float32Array(16),Mm=new Float32Array(9),Sm=new Float32Array(4);function Ba(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=xm[a];if(l===void 0&&(l=new Float32Array(a),xm[a]=l),e!==0){r.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,s[c].toArray(l,d)}return l}function bn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function Rn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Oc(s,e){let t=_m[e];t===void 0&&(t=new Int32Array(e),_m[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function p8(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function m8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2fv(this.addr,e),Rn(t,e)}}function g8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bn(t,e))return;s.uniform3fv(this.addr,e),Rn(t,e)}}function v8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4fv(this.addr,e),Rn(t,e)}}function x8(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(bn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Rn(t,e)}else{if(bn(t,r))return;Sm.set(r),s.uniformMatrix2fv(this.addr,!1,Sm),Rn(t,r)}}function _8(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(bn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Rn(t,e)}else{if(bn(t,r))return;Mm.set(r),s.uniformMatrix3fv(this.addr,!1,Mm),Rn(t,r)}}function y8(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(bn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Rn(t,e)}else{if(bn(t,r))return;ym.set(r),s.uniformMatrix4fv(this.addr,!1,ym),Rn(t,r)}}function M8(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function S8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2iv(this.addr,e),Rn(t,e)}}function E8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;s.uniform3iv(this.addr,e),Rn(t,e)}}function w8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4iv(this.addr,e),Rn(t,e)}}function T8(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function A8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bn(t,e))return;s.uniform2uiv(this.addr,e),Rn(t,e)}}function C8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bn(t,e))return;s.uniform3uiv(this.addr,e),Rn(t,e)}}function b8(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bn(t,e))return;s.uniform4uiv(this.addr,e),Rn(t,e)}}function R8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(vm.compareFunction=G1,l=vm):l=rg,t.setTexture2D(e||l,a)}function P8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||ag,a)}function L8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||og,a)}function D8(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||sg,a)}function I8(s){switch(s){case 5126:return p8;case 35664:return m8;case 35665:return g8;case 35666:return v8;case 35674:return x8;case 35675:return _8;case 35676:return y8;case 5124:case 35670:return M8;case 35667:case 35671:return S8;case 35668:case 35672:return E8;case 35669:case 35673:return w8;case 5125:return T8;case 36294:return A8;case 36295:return C8;case 36296:return b8;case 35678:case 36198:case 36298:case 36306:case 35682:return R8;case 35679:case 36299:case 36307:return P8;case 35680:case 36300:case 36308:case 36293:return L8;case 36289:case 36303:case 36311:case 36292:return D8}}function N8(s,e){s.uniform1fv(this.addr,e)}function U8(s,e){const t=Ba(e,this.size,2);s.uniform2fv(this.addr,t)}function F8(s,e){const t=Ba(e,this.size,3);s.uniform3fv(this.addr,t)}function z8(s,e){const t=Ba(e,this.size,4);s.uniform4fv(this.addr,t)}function O8(s,e){const t=Ba(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function k8(s,e){const t=Ba(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function B8(s,e){const t=Ba(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function V8(s,e){s.uniform1iv(this.addr,e)}function H8(s,e){s.uniform2iv(this.addr,e)}function G8(s,e){s.uniform3iv(this.addr,e)}function W8(s,e){s.uniform4iv(this.addr,e)}function Z8(s,e){s.uniform1uiv(this.addr,e)}function j8(s,e){s.uniform2uiv(this.addr,e)}function X8(s,e){s.uniform3uiv(this.addr,e)}function Y8(s,e){s.uniform4uiv(this.addr,e)}function q8(s,e,t){const r=this.cache,a=e.length,l=Oc(t,a);bn(r,l)||(s.uniform1iv(this.addr,l),Rn(r,l));for(let c=0;c!==a;++c)t.setTexture2D(e[c]||rg,l[c])}function $8(s,e,t){const r=this.cache,a=e.length,l=Oc(t,a);bn(r,l)||(s.uniform1iv(this.addr,l),Rn(r,l));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||ag,l[c])}function K8(s,e,t){const r=this.cache,a=e.length,l=Oc(t,a);bn(r,l)||(s.uniform1iv(this.addr,l),Rn(r,l));for(let c=0;c!==a;++c)t.setTextureCube(e[c]||og,l[c])}function J8(s,e,t){const r=this.cache,a=e.length,l=Oc(t,a);bn(r,l)||(s.uniform1iv(this.addr,l),Rn(r,l));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||sg,l[c])}function Q8(s){switch(s){case 5126:return N8;case 35664:return U8;case 35665:return F8;case 35666:return z8;case 35674:return O8;case 35675:return k8;case 35676:return B8;case 5124:case 35670:return V8;case 35667:case 35671:return H8;case 35668:case 35672:return G8;case 35669:case 35673:return W8;case 5125:return Z8;case 36294:return j8;case 36295:return X8;case 36296:return Y8;case 35678:case 36198:case 36298:case 36306:case 35682:return q8;case 35679:case 36299:case 36307:return $8;case 35680:case 36300:case 36308:case 36293:return K8;case 36289:case 36303:case 36311:case 36292:return J8}}class e3{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=I8(t.type)}}class t3{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q8(t.type)}}class n3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,c=a.length;l!==c;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const Yd=/(\w+)(\])?(\[|\.)?/g;function Em(s,e){s.seq.push(e),s.map[e.id]=e}function i3(s,e,t){const r=s.name,a=r.length;for(Yd.lastIndex=0;;){const l=Yd.exec(r),c=Yd.lastIndex;let d=l[1];const h=l[2]==="]",m=l[3];if(h&&(d=d|0),m===void 0||m==="["&&c+2===a){Em(t,m===void 0?new e3(d,s,e):new t3(d,s,e));break}else{let v=t.map[d];v===void 0&&(v=new n3(d),Em(t,v)),t=v}}}class Cc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),c=e.getUniformLocation(t,l.name);i3(l,c,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,c=t.length;l!==c;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const c=e[a];c.id in t&&r.push(c)}return r}}function wm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const r3=37297;let s3=0;function a3(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=a;c<l;c++){const d=c+1;r.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return r.join(`
`)}const Tm=new Rt;function o3(s){Vt._getMatrix(Tm,Vt.workingColorSpace,s);const e=`mat3( ${Tm.elements.map(t=>t.toFixed(4))} )`;switch(Vt.getTransfer(s)){case zc:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Am(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+a3(s.getShaderSource(e),c)}else return a}function l3(s,e){const t=o3(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function c3(s,e){let t;switch(e){case hx:t="Linear";break;case fx:t="Reinhard";break;case px:t="Cineon";break;case Uc:t="ACESFilmic";break;case gx:t="AgX";break;case vx:t="Neutral";break;case mx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const hc=new Z;function u3(){Vt.getLuminanceCoefficients(hc);const s=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d3(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function h3(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function f3(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),c=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:d}}return t}function Do(s){return s!==""}function Cm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const p3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(s){return s.replace(p3,g3)}const m3=new Map;function g3(s,e){let t=Dt[e];if(t===void 0){const r=m3.get(e);if(r!==void 0)t=Dt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Gh(t)}const v3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(s){return s.replace(v3,x3)}function x3(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Pm(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function _3(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===L1?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Zv?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Er&&(e="SHADOWMAP_TYPE_VSM"),e}function y3(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Pa:case La:e="ENVMAP_TYPE_CUBE";break;case Fc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function M3(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case La:e="ENVMAP_MODE_REFRACTION";break}return e}function S3(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case D1:e="ENVMAP_BLENDING_MULTIPLY";break;case ux:e="ENVMAP_BLENDING_MIX";break;case dx:e="ENVMAP_BLENDING_ADD";break}return e}function E3(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function w3(s,e,t,r){const a=s.getContext(),l=t.defines;let c=t.vertexShader,d=t.fragmentShader;const h=_3(t),m=y3(t),p=M3(t),v=S3(t),_=E3(t),g=d3(t),E=h3(l),w=a.createProgram();let x,y,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Do).join(`
`),x.length>0&&(x+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(Do).join(`
`),y.length>0&&(y+=`
`)):(x=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),y=[Pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==as?"#define TONE_MAPPING":"",t.toneMapping!==as?Dt.tonemapping_pars_fragment:"",t.toneMapping!==as?c3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,l3("linearToOutputTexel",t.outputColorSpace),u3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Do).join(`
`)),c=Gh(c),c=Cm(c,t),c=bm(c,t),d=Gh(d),d=Cm(d,t),d=bm(d,t),c=Rm(c),d=Rm(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,x=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,y=["#define varying in",t.glslVersion===Hp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const T=L+x+c,C=L+y+d,W=wm(a,a.VERTEX_SHADER,T),I=wm(a,a.FRAGMENT_SHADER,C);a.attachShader(w,W),a.attachShader(w,I),t.index0AttributeName!==void 0?a.bindAttribLocation(w,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(w,0,"position"),a.linkProgram(w);function z(F){if(s.debug.checkShaderErrors){const B=a.getProgramInfoLog(w).trim(),V=a.getShaderInfoLog(W).trim(),Q=a.getShaderInfoLog(I).trim();let oe=!0,ne=!0;if(a.getProgramParameter(w,a.LINK_STATUS)===!1)if(oe=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,w,W,I);else{const re=Am(a,W,"vertex"),H=Am(a,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(w,a.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+B+`
`+re+`
`+H)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(V===""||Q==="")&&(ne=!1);ne&&(F.diagnostics={runnable:oe,programLog:B,vertexShader:{log:V,prefix:x},fragmentShader:{log:Q,prefix:y}})}a.deleteShader(W),a.deleteShader(I),U=new Cc(a,w),b=f3(a,w)}let U;this.getUniforms=function(){return U===void 0&&z(this),U};let b;this.getAttributes=function(){return b===void 0&&z(this),b};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=a.getProgramParameter(w,r3)),P},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s3++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=W,this.fragmentShader=I,this}let T3=0;class A3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(a)===!1&&(c.add(a),a.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new C3(e),t.set(e,r)),r}}class C3{constructor(e){this.id=T3++,this.code=e,this.usedTimes=0}}function b3(s,e,t,r,a,l,c){const d=new Y1,h=new A3,m=new Set,p=[],v=a.logarithmicDepthBuffer,_=a.vertexTextures;let g=a.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(b){return m.add(b),b===0?"uv":`uv${b}`}function x(b,P,F,B,V){const Q=B.fog,oe=V.geometry,ne=b.isMeshStandardMaterial?B.environment:null,re=(b.isMeshStandardMaterial?t:e).get(b.envMap||ne),H=re&&re.mapping===Fc?re.image.height:null,de=E[b.type];b.precision!==null&&(g=a.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const q=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,O=q!==void 0?q.length:0;let j=0;oe.morphAttributes.position!==void 0&&(j=1),oe.morphAttributes.normal!==void 0&&(j=2),oe.morphAttributes.color!==void 0&&(j=3);let Te,Y,ie,pe;if(de){const it=nr[de];Te=it.vertexShader,Y=it.fragmentShader}else Te=b.vertexShader,Y=b.fragmentShader,h.update(b),ie=h.getVertexShaderID(b),pe=h.getFragmentShaderID(b);const se=s.getRenderTarget(),$=s.state.buffers.depth.getReversed(),he=V.isInstancedMesh===!0,ue=V.isBatchedMesh===!0,Pe=!!b.map,Le=!!b.matcap,ze=!!re,X=!!b.aoMap,ot=!!b.lightMap,Xe=!!b.bumpMap,De=!!b.normalMap,_e=!!b.displacementMap,Ie=!!b.emissiveMap,Ae=!!b.metalnessMap,N=!!b.roughnessMap,A=b.anisotropy>0,ee=b.clearcoat>0,me=b.dispersion>0,le=b.iridescence>0,fe=b.sheen>0,Fe=b.transmission>0,we=A&&!!b.anisotropyMap,Ee=ee&&!!b.clearcoatMap,Ye=ee&&!!b.clearcoatNormalMap,be=ee&&!!b.clearcoatRoughnessMap,Ze=le&&!!b.iridescenceMap,et=le&&!!b.iridescenceThicknessMap,Qe=fe&&!!b.sheenColorMap,Be=fe&&!!b.sheenRoughnessMap,mt=!!b.specularMap,ft=!!b.specularColorMap,gt=!!b.specularIntensityMap,K=Fe&&!!b.transmissionMap,Oe=Fe&&!!b.thicknessMap,Se=!!b.gradientMap,Ce=!!b.alphaMap,We=b.alphaTest>0,qe=!!b.alphaHash,at=!!b.extensions;let Ot=as;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Ot=s.toneMapping);const Yt={shaderID:de,shaderType:b.type,shaderName:b.name,vertexShader:Te,fragmentShader:Y,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:pe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:ue,batchingColor:ue&&V._colorsTexture!==null,instancing:he,instancingColor:he&&V.instanceColor!==null,instancingMorph:he&&V.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:se===null?s.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Fa,alphaToCoverage:!!b.alphaToCoverage,map:Pe,matcap:Le,envMap:ze,envMapMode:ze&&re.mapping,envMapCubeUVHeight:H,aoMap:X,lightMap:ot,bumpMap:Xe,normalMap:De,displacementMap:_&&_e,emissiveMap:Ie,normalMapObjectSpace:De&&b.normalMapType===Sx,normalMapTangentSpace:De&&b.normalMapType===Mx,metalnessMap:Ae,roughnessMap:N,anisotropy:A,anisotropyMap:we,clearcoat:ee,clearcoatMap:Ee,clearcoatNormalMap:Ye,clearcoatRoughnessMap:be,dispersion:me,iridescence:le,iridescenceMap:Ze,iridescenceThicknessMap:et,sheen:fe,sheenColorMap:Qe,sheenRoughnessMap:Be,specularMap:mt,specularColorMap:ft,specularIntensityMap:gt,transmission:Fe,transmissionMap:K,thicknessMap:Oe,gradientMap:Se,opaque:b.transparent===!1&&b.blending===Aa&&b.alphaToCoverage===!1,alphaMap:Ce,alphaTest:We,alphaHash:qe,combine:b.combine,mapUv:Pe&&w(b.map.channel),aoMapUv:X&&w(b.aoMap.channel),lightMapUv:ot&&w(b.lightMap.channel),bumpMapUv:Xe&&w(b.bumpMap.channel),normalMapUv:De&&w(b.normalMap.channel),displacementMapUv:_e&&w(b.displacementMap.channel),emissiveMapUv:Ie&&w(b.emissiveMap.channel),metalnessMapUv:Ae&&w(b.metalnessMap.channel),roughnessMapUv:N&&w(b.roughnessMap.channel),anisotropyMapUv:we&&w(b.anisotropyMap.channel),clearcoatMapUv:Ee&&w(b.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&w(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&w(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ze&&w(b.iridescenceMap.channel),iridescenceThicknessMapUv:et&&w(b.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&w(b.sheenColorMap.channel),sheenRoughnessMapUv:Be&&w(b.sheenRoughnessMap.channel),specularMapUv:mt&&w(b.specularMap.channel),specularColorMapUv:ft&&w(b.specularColorMap.channel),specularIntensityMapUv:gt&&w(b.specularIntensityMap.channel),transmissionMapUv:K&&w(b.transmissionMap.channel),thicknessMapUv:Oe&&w(b.thicknessMap.channel),alphaMapUv:Ce&&w(b.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(De||A),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!oe.attributes.uv&&(Pe||Ce),fog:!!Q,useFog:b.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:$,skinning:V.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:j,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&F.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ot,decodeVideoTexture:Pe&&b.map.isVideoTexture===!0&&Vt.getTransfer(b.map.colorSpace)===jt,decodeVideoTextureEmissive:Ie&&b.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(b.emissiveMap.colorSpace)===jt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Wn,flipSided:b.side===Kn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:at&&b.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&b.extensions.multiDraw===!0||ue)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Yt.vertexUv1s=m.has(1),Yt.vertexUv2s=m.has(2),Yt.vertexUv3s=m.has(3),m.clear(),Yt}function y(b){const P=[];if(b.shaderID?P.push(b.shaderID):(P.push(b.customVertexShaderID),P.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)P.push(F),P.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(L(P,b),T(P,b),P.push(s.outputColorSpace)),P.push(b.customProgramCacheKey),P.join()}function L(b,P){b.push(P.precision),b.push(P.outputColorSpace),b.push(P.envMapMode),b.push(P.envMapCubeUVHeight),b.push(P.mapUv),b.push(P.alphaMapUv),b.push(P.lightMapUv),b.push(P.aoMapUv),b.push(P.bumpMapUv),b.push(P.normalMapUv),b.push(P.displacementMapUv),b.push(P.emissiveMapUv),b.push(P.metalnessMapUv),b.push(P.roughnessMapUv),b.push(P.anisotropyMapUv),b.push(P.clearcoatMapUv),b.push(P.clearcoatNormalMapUv),b.push(P.clearcoatRoughnessMapUv),b.push(P.iridescenceMapUv),b.push(P.iridescenceThicknessMapUv),b.push(P.sheenColorMapUv),b.push(P.sheenRoughnessMapUv),b.push(P.specularMapUv),b.push(P.specularColorMapUv),b.push(P.specularIntensityMapUv),b.push(P.transmissionMapUv),b.push(P.thicknessMapUv),b.push(P.combine),b.push(P.fogExp2),b.push(P.sizeAttenuation),b.push(P.morphTargetsCount),b.push(P.morphAttributeCount),b.push(P.numDirLights),b.push(P.numPointLights),b.push(P.numSpotLights),b.push(P.numSpotLightMaps),b.push(P.numHemiLights),b.push(P.numRectAreaLights),b.push(P.numDirLightShadows),b.push(P.numPointLightShadows),b.push(P.numSpotLightShadows),b.push(P.numSpotLightShadowsWithMaps),b.push(P.numLightProbes),b.push(P.shadowMapType),b.push(P.toneMapping),b.push(P.numClippingPlanes),b.push(P.numClipIntersection),b.push(P.depthPacking)}function T(b,P){d.disableAll(),P.supportsVertexTextures&&d.enable(0),P.instancing&&d.enable(1),P.instancingColor&&d.enable(2),P.instancingMorph&&d.enable(3),P.matcap&&d.enable(4),P.envMap&&d.enable(5),P.normalMapObjectSpace&&d.enable(6),P.normalMapTangentSpace&&d.enable(7),P.clearcoat&&d.enable(8),P.iridescence&&d.enable(9),P.alphaTest&&d.enable(10),P.vertexColors&&d.enable(11),P.vertexAlphas&&d.enable(12),P.vertexUv1s&&d.enable(13),P.vertexUv2s&&d.enable(14),P.vertexUv3s&&d.enable(15),P.vertexTangents&&d.enable(16),P.anisotropy&&d.enable(17),P.alphaHash&&d.enable(18),P.batching&&d.enable(19),P.dispersion&&d.enable(20),P.batchingColor&&d.enable(21),b.push(d.mask),d.disableAll(),P.fog&&d.enable(0),P.useFog&&d.enable(1),P.flatShading&&d.enable(2),P.logarithmicDepthBuffer&&d.enable(3),P.reverseDepthBuffer&&d.enable(4),P.skinning&&d.enable(5),P.morphTargets&&d.enable(6),P.morphNormals&&d.enable(7),P.morphColors&&d.enable(8),P.premultipliedAlpha&&d.enable(9),P.shadowMapEnabled&&d.enable(10),P.doubleSided&&d.enable(11),P.flipSided&&d.enable(12),P.useDepthPacking&&d.enable(13),P.dithering&&d.enable(14),P.transmission&&d.enable(15),P.sheen&&d.enable(16),P.opaque&&d.enable(17),P.pointsUvs&&d.enable(18),P.decodeVideoTexture&&d.enable(19),P.decodeVideoTextureEmissive&&d.enable(20),P.alphaToCoverage&&d.enable(21),b.push(d.mask)}function C(b){const P=E[b.type];let F;if(P){const B=nr[P];F=Dc.clone(B.uniforms)}else F=b.uniforms;return F}function W(b,P){let F;for(let B=0,V=p.length;B<V;B++){const Q=p[B];if(Q.cacheKey===P){F=Q,++F.usedTimes;break}}return F===void 0&&(F=new w3(s,P,b,l),p.push(F)),F}function I(b){if(--b.usedTimes===0){const P=p.indexOf(b);p[P]=p[p.length-1],p.pop(),b.destroy()}}function z(b){h.remove(b)}function U(){h.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:C,acquireProgram:W,releaseProgram:I,releaseShaderCache:z,programs:p,dispose:U}}function R3(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let d=s.get(c);return d===void 0&&(d={},s.set(c,d)),d}function r(c){s.delete(c)}function a(c,d,h){s.get(c)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function P3(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Lm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Dm(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function c(v,_,g,E,w,x){let y=s[e];return y===void 0?(y={id:v.id,object:v,geometry:_,material:g,groupOrder:E,renderOrder:v.renderOrder,z:w,group:x},s[e]=y):(y.id=v.id,y.object=v,y.geometry=_,y.material=g,y.groupOrder=E,y.renderOrder=v.renderOrder,y.z=w,y.group=x),e++,y}function d(v,_,g,E,w,x){const y=c(v,_,g,E,w,x);g.transmission>0?r.push(y):g.transparent===!0?a.push(y):t.push(y)}function h(v,_,g,E,w,x){const y=c(v,_,g,E,w,x);g.transmission>0?r.unshift(y):g.transparent===!0?a.unshift(y):t.unshift(y)}function m(v,_){t.length>1&&t.sort(v||P3),r.length>1&&r.sort(_||Lm),a.length>1&&a.sort(_||Lm)}function p(){for(let v=e,_=s.length;v<_;v++){const g=s[v];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:h,finish:p,sort:m}}function L3(){let s=new WeakMap;function e(r,a){const l=s.get(r);let c;return l===void 0?(c=new Dm,s.set(r,[c])):a>=l.length?(c=new Dm,l.push(c)):c=l[a],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function D3(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Z,color:new tt};break;case"SpotLight":t={position:new Z,direction:new Z,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Z,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Z,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return s[e.id]=t,t}}}function I3(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let N3=0;function U3(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function F3(s){const e=new D3,t=I3(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new Z);const a=new Z,l=new $t,c=new $t;function d(m){let p=0,v=0,_=0;for(let b=0;b<9;b++)r.probe[b].set(0,0,0);let g=0,E=0,w=0,x=0,y=0,L=0,T=0,C=0,W=0,I=0,z=0;m.sort(U3);for(let b=0,P=m.length;b<P;b++){const F=m[b],B=F.color,V=F.intensity,Q=F.distance,oe=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)p+=B.r*V,v+=B.g*V,_+=B.b*V;else if(F.isLightProbe){for(let ne=0;ne<9;ne++)r.probe[ne].addScaledVector(F.sh.coefficients[ne],V);z++}else if(F.isDirectionalLight){const ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const re=F.shadow,H=t.get(F);H.shadowIntensity=re.intensity,H.shadowBias=re.bias,H.shadowNormalBias=re.normalBias,H.shadowRadius=re.radius,H.shadowMapSize=re.mapSize,r.directionalShadow[g]=H,r.directionalShadowMap[g]=oe,r.directionalShadowMatrix[g]=F.shadow.matrix,L++}r.directional[g]=ne,g++}else if(F.isSpotLight){const ne=e.get(F);ne.position.setFromMatrixPosition(F.matrixWorld),ne.color.copy(B).multiplyScalar(V),ne.distance=Q,ne.coneCos=Math.cos(F.angle),ne.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ne.decay=F.decay,r.spot[w]=ne;const re=F.shadow;if(F.map&&(r.spotLightMap[W]=F.map,W++,re.updateMatrices(F),F.castShadow&&I++),r.spotLightMatrix[w]=re.matrix,F.castShadow){const H=t.get(F);H.shadowIntensity=re.intensity,H.shadowBias=re.bias,H.shadowNormalBias=re.normalBias,H.shadowRadius=re.radius,H.shadowMapSize=re.mapSize,r.spotShadow[w]=H,r.spotShadowMap[w]=oe,C++}w++}else if(F.isRectAreaLight){const ne=e.get(F);ne.color.copy(B).multiplyScalar(V),ne.halfWidth.set(F.width*.5,0,0),ne.halfHeight.set(0,F.height*.5,0),r.rectArea[x]=ne,x++}else if(F.isPointLight){const ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),ne.distance=F.distance,ne.decay=F.decay,F.castShadow){const re=F.shadow,H=t.get(F);H.shadowIntensity=re.intensity,H.shadowBias=re.bias,H.shadowNormalBias=re.normalBias,H.shadowRadius=re.radius,H.shadowMapSize=re.mapSize,H.shadowCameraNear=re.camera.near,H.shadowCameraFar=re.camera.far,r.pointShadow[E]=H,r.pointShadowMap[E]=oe,r.pointShadowMatrix[E]=F.shadow.matrix,T++}r.point[E]=ne,E++}else if(F.isHemisphereLight){const ne=e.get(F);ne.skyColor.copy(F.color).multiplyScalar(V),ne.groundColor.copy(F.groundColor).multiplyScalar(V),r.hemi[y]=ne,y++}}x>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Je.LTC_FLOAT_1,r.rectAreaLTC2=Je.LTC_FLOAT_2):(r.rectAreaLTC1=Je.LTC_HALF_1,r.rectAreaLTC2=Je.LTC_HALF_2)),r.ambient[0]=p,r.ambient[1]=v,r.ambient[2]=_;const U=r.hash;(U.directionalLength!==g||U.pointLength!==E||U.spotLength!==w||U.rectAreaLength!==x||U.hemiLength!==y||U.numDirectionalShadows!==L||U.numPointShadows!==T||U.numSpotShadows!==C||U.numSpotMaps!==W||U.numLightProbes!==z)&&(r.directional.length=g,r.spot.length=w,r.rectArea.length=x,r.point.length=E,r.hemi.length=y,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=T,r.pointShadowMap.length=T,r.spotShadow.length=C,r.spotShadowMap.length=C,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=T,r.spotLightMatrix.length=C+W-I,r.spotLightMap.length=W,r.numSpotLightShadowsWithMaps=I,r.numLightProbes=z,U.directionalLength=g,U.pointLength=E,U.spotLength=w,U.rectAreaLength=x,U.hemiLength=y,U.numDirectionalShadows=L,U.numPointShadows=T,U.numSpotShadows=C,U.numSpotMaps=W,U.numLightProbes=z,r.version=N3++)}function h(m,p){let v=0,_=0,g=0,E=0,w=0;const x=p.matrixWorldInverse;for(let y=0,L=m.length;y<L;y++){const T=m[y];if(T.isDirectionalLight){const C=r.directional[v];C.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(x),v++}else if(T.isSpotLight){const C=r.spot[g];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(T.matrixWorld),a.setFromMatrixPosition(T.target.matrixWorld),C.direction.sub(a),C.direction.transformDirection(x),g++}else if(T.isRectAreaLight){const C=r.rectArea[E];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(x),c.identity(),l.copy(T.matrixWorld),l.premultiply(x),c.extractRotation(l),C.halfWidth.set(T.width*.5,0,0),C.halfHeight.set(0,T.height*.5,0),C.halfWidth.applyMatrix4(c),C.halfHeight.applyMatrix4(c),E++}else if(T.isPointLight){const C=r.point[_];C.position.setFromMatrixPosition(T.matrixWorld),C.position.applyMatrix4(x),_++}else if(T.isHemisphereLight){const C=r.hemi[w];C.direction.setFromMatrixPosition(T.matrixWorld),C.direction.transformDirection(x),w++}}}return{setup:d,setupView:h,state:r}}function Im(s){const e=new F3(s),t=[],r=[];function a(p){m.camera=p,t.length=0,r.length=0}function l(p){t.push(p)}function c(p){r.push(p)}function d(){e.setup(t)}function h(p){e.setupView(t,p)}const m={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:m,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:c}}function z3(s){let e=new WeakMap;function t(a,l=0){const c=e.get(a);let d;return c===void 0?(d=new Im(s),e.set(a,[d])):l>=c.length?(d=new Im(s),c.push(d)):d=c[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class O3 extends ka{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=_x,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class k3 extends ka{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const B3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V3=`uniform sampler2D shadow_pass;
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
}`;function H3(s,e,t){let r=new tg;const a=new je,l=new je,c=new _n,d=new O3({depthPacking:yx}),h=new k3,m={},p=t.maxTextureSize,v={[Dr]:Kn,[Kn]:Dr,[Wn]:Wn},_=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:B3,fragmentShader:V3}),g=_.clone();g.defines.HORIZONTAL_PASS=1;const E=new fn;E.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new Xt(E,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=L1;let y=this.type;this.render=function(I,z,U){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||I.length===0)return;const b=s.getRenderTarget(),P=s.getActiveCubeFace(),F=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Cr),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const V=y!==Er&&this.type===Er,Q=y===Er&&this.type!==Er;for(let oe=0,ne=I.length;oe<ne;oe++){const re=I[oe],H=re.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;a.copy(H.mapSize);const de=H.getFrameExtents();if(a.multiply(de),l.copy(H.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(l.x=Math.floor(p/de.x),a.x=l.x*de.x,H.mapSize.x=l.x),a.y>p&&(l.y=Math.floor(p/de.y),a.y=l.y*de.y,H.mapSize.y=l.y)),H.map===null||V===!0||Q===!0){const O=this.type!==Er?{minFilter:vi,magFilter:vi}:{};H.map!==null&&H.map.dispose(),H.map=new Ii(a.x,a.y,O),H.map.texture.name=re.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const q=H.getViewportCount();for(let O=0;O<q;O++){const j=H.getViewport(O);c.set(l.x*j.x,l.y*j.y,l.x*j.z,l.y*j.w),B.viewport(c),H.updateMatrices(re,O),r=H.getFrustum(),C(z,U,H.camera,re,this.type)}H.isPointLightShadow!==!0&&this.type===Er&&L(H,U),H.needsUpdate=!1}y=this.type,x.needsUpdate=!1,s.setRenderTarget(b,P,F)};function L(I,z){const U=e.update(w);_.defines.VSM_SAMPLES!==I.blurSamples&&(_.defines.VSM_SAMPLES=I.blurSamples,g.defines.VSM_SAMPLES=I.blurSamples,_.needsUpdate=!0,g.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Ii(a.x,a.y)),_.uniforms.shadow_pass.value=I.map.texture,_.uniforms.resolution.value=I.mapSize,_.uniforms.radius.value=I.radius,s.setRenderTarget(I.mapPass),s.clear(),s.renderBufferDirect(z,null,U,_,w,null),g.uniforms.shadow_pass.value=I.mapPass.texture,g.uniforms.resolution.value=I.mapSize,g.uniforms.radius.value=I.radius,s.setRenderTarget(I.map),s.clear(),s.renderBufferDirect(z,null,U,g,w,null)}function T(I,z,U,b){let P=null;const F=U.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(F!==void 0)P=F;else if(P=U.isPointLight===!0?h:d,s.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const B=P.uuid,V=z.uuid;let Q=m[B];Q===void 0&&(Q={},m[B]=Q);let oe=Q[V];oe===void 0&&(oe=P.clone(),Q[V]=oe,z.addEventListener("dispose",W)),P=oe}if(P.visible=z.visible,P.wireframe=z.wireframe,b===Er?P.side=z.shadowSide!==null?z.shadowSide:z.side:P.side=z.shadowSide!==null?z.shadowSide:v[z.side],P.alphaMap=z.alphaMap,P.alphaTest=z.alphaTest,P.map=z.map,P.clipShadows=z.clipShadows,P.clippingPlanes=z.clippingPlanes,P.clipIntersection=z.clipIntersection,P.displacementMap=z.displacementMap,P.displacementScale=z.displacementScale,P.displacementBias=z.displacementBias,P.wireframeLinewidth=z.wireframeLinewidth,P.linewidth=z.linewidth,U.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const B=s.properties.get(P);B.light=U}return P}function C(I,z,U,b,P){if(I.visible===!1)return;if(I.layers.test(z.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&P===Er)&&(!I.frustumCulled||r.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,I.matrixWorld);const V=e.update(I),Q=I.material;if(Array.isArray(Q)){const oe=V.groups;for(let ne=0,re=oe.length;ne<re;ne++){const H=oe[ne],de=Q[H.materialIndex];if(de&&de.visible){const q=T(I,de,b,P);I.onBeforeShadow(s,I,z,U,V,q,H),s.renderBufferDirect(U,null,V,q,I,H),I.onAfterShadow(s,I,z,U,V,q,H)}}}else if(Q.visible){const oe=T(I,Q,b,P);I.onBeforeShadow(s,I,z,U,V,oe,null),s.renderBufferDirect(U,null,V,oe,I,null),I.onAfterShadow(s,I,z,U,V,oe,null)}}const B=I.children;for(let V=0,Q=B.length;V<Q;V++)C(B[V],z,U,b,P)}function W(I){I.target.removeEventListener("dispose",W);for(const U in m){const b=m[U],P=I.target.uuid;P in b&&(b[P].dispose(),delete b[P])}}}const G3={[ah]:oh,[lh]:dh,[ch]:hh,[Ra]:uh,[oh]:ah,[dh]:lh,[hh]:ch,[uh]:Ra};function W3(s,e){function t(){let K=!1;const Oe=new _n;let Se=null;const Ce=new _n(0,0,0,0);return{setMask:function(We){Se!==We&&!K&&(s.colorMask(We,We,We,We),Se=We)},setLocked:function(We){K=We},setClear:function(We,qe,at,Ot,Yt){Yt===!0&&(We*=Ot,qe*=Ot,at*=Ot),Oe.set(We,qe,at,Ot),Ce.equals(Oe)===!1&&(s.clearColor(We,qe,at,Ot),Ce.copy(Oe))},reset:function(){K=!1,Se=null,Ce.set(-1,0,0,0)}}}function r(){let K=!1,Oe=!1,Se=null,Ce=null,We=null;return{setReversed:function(qe){if(Oe!==qe){const at=e.get("EXT_clip_control");Oe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);const Ot=We;We=null,this.setClear(Ot)}Oe=qe},getReversed:function(){return Oe},setTest:function(qe){qe?se(s.DEPTH_TEST):$(s.DEPTH_TEST)},setMask:function(qe){Se!==qe&&!K&&(s.depthMask(qe),Se=qe)},setFunc:function(qe){if(Oe&&(qe=G3[qe]),Ce!==qe){switch(qe){case ah:s.depthFunc(s.NEVER);break;case oh:s.depthFunc(s.ALWAYS);break;case lh:s.depthFunc(s.LESS);break;case Ra:s.depthFunc(s.LEQUAL);break;case ch:s.depthFunc(s.EQUAL);break;case uh:s.depthFunc(s.GEQUAL);break;case dh:s.depthFunc(s.GREATER);break;case hh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=qe}},setLocked:function(qe){K=qe},setClear:function(qe){We!==qe&&(Oe&&(qe=1-qe),s.clearDepth(qe),We=qe)},reset:function(){K=!1,Se=null,Ce=null,We=null,Oe=!1}}}function a(){let K=!1,Oe=null,Se=null,Ce=null,We=null,qe=null,at=null,Ot=null,Yt=null;return{setTest:function(it){K||(it?se(s.STENCIL_TEST):$(s.STENCIL_TEST))},setMask:function(it){Oe!==it&&!K&&(s.stencilMask(it),Oe=it)},setFunc:function(it,kt,It){(Se!==it||Ce!==kt||We!==It)&&(s.stencilFunc(it,kt,It),Se=it,Ce=kt,We=It)},setOp:function(it,kt,It){(qe!==it||at!==kt||Ot!==It)&&(s.stencilOp(it,kt,It),qe=it,at=kt,Ot=It)},setLocked:function(it){K=it},setClear:function(it){Yt!==it&&(s.clearStencil(it),Yt=it)},reset:function(){K=!1,Oe=null,Se=null,Ce=null,We=null,qe=null,at=null,Ot=null,Yt=null}}}const l=new t,c=new r,d=new a,h=new WeakMap,m=new WeakMap;let p={},v={},_=new WeakMap,g=[],E=null,w=!1,x=null,y=null,L=null,T=null,C=null,W=null,I=null,z=new tt(0,0,0),U=0,b=!1,P=null,F=null,B=null,V=null,Q=null;const oe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,re=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(H)[1]),ne=re>=1):H.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),ne=re>=2);let de=null,q={};const O=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),Te=new _n().fromArray(O),Y=new _n().fromArray(j);function ie(K,Oe,Se,Ce){const We=new Uint8Array(4),qe=s.createTexture();s.bindTexture(K,qe),s.texParameteri(K,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(K,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let at=0;at<Se;at++)K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?s.texImage3D(Oe,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,We):s.texImage2D(Oe+at,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,We);return qe}const pe={};pe[s.TEXTURE_2D]=ie(s.TEXTURE_2D,s.TEXTURE_2D,1),pe[s.TEXTURE_CUBE_MAP]=ie(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[s.TEXTURE_2D_ARRAY]=ie(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pe[s.TEXTURE_3D]=ie(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),se(s.DEPTH_TEST),c.setFunc(Ra),Xe(!1),De(Op),se(s.CULL_FACE),X(Cr);function se(K){p[K]!==!0&&(s.enable(K),p[K]=!0)}function $(K){p[K]!==!1&&(s.disable(K),p[K]=!1)}function he(K,Oe){return v[K]!==Oe?(s.bindFramebuffer(K,Oe),v[K]=Oe,K===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=Oe),K===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=Oe),!0):!1}function ue(K,Oe){let Se=g,Ce=!1;if(K){Se=_.get(Oe),Se===void 0&&(Se=[],_.set(Oe,Se));const We=K.textures;if(Se.length!==We.length||Se[0]!==s.COLOR_ATTACHMENT0){for(let qe=0,at=We.length;qe<at;qe++)Se[qe]=s.COLOR_ATTACHMENT0+qe;Se.length=We.length,Ce=!0}}else Se[0]!==s.BACK&&(Se[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(Se)}function Pe(K){return E!==K?(s.useProgram(K),E=K,!0):!1}const Le={[Ds]:s.FUNC_ADD,[Xv]:s.FUNC_SUBTRACT,[Yv]:s.FUNC_REVERSE_SUBTRACT};Le[qv]=s.MIN,Le[$v]=s.MAX;const ze={[Kv]:s.ZERO,[Jv]:s.ONE,[Qv]:s.SRC_COLOR,[rh]:s.SRC_ALPHA,[sx]:s.SRC_ALPHA_SATURATE,[ix]:s.DST_COLOR,[tx]:s.DST_ALPHA,[ex]:s.ONE_MINUS_SRC_COLOR,[sh]:s.ONE_MINUS_SRC_ALPHA,[rx]:s.ONE_MINUS_DST_COLOR,[nx]:s.ONE_MINUS_DST_ALPHA,[ax]:s.CONSTANT_COLOR,[ox]:s.ONE_MINUS_CONSTANT_COLOR,[lx]:s.CONSTANT_ALPHA,[cx]:s.ONE_MINUS_CONSTANT_ALPHA};function X(K,Oe,Se,Ce,We,qe,at,Ot,Yt,it){if(K===Cr){w===!0&&($(s.BLEND),w=!1);return}if(w===!1&&(se(s.BLEND),w=!0),K!==jv){if(K!==x||it!==b){if((y!==Ds||C!==Ds)&&(s.blendEquation(s.FUNC_ADD),y=Ds,C=Ds),it)switch(K){case Aa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case br:s.blendFunc(s.ONE,s.ONE);break;case kp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bp:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}else switch(K){case Aa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case br:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case kp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Bp:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",K);break}L=null,T=null,W=null,I=null,z.set(0,0,0),U=0,x=K,b=it}return}We=We||Oe,qe=qe||Se,at=at||Ce,(Oe!==y||We!==C)&&(s.blendEquationSeparate(Le[Oe],Le[We]),y=Oe,C=We),(Se!==L||Ce!==T||qe!==W||at!==I)&&(s.blendFuncSeparate(ze[Se],ze[Ce],ze[qe],ze[at]),L=Se,T=Ce,W=qe,I=at),(Ot.equals(z)===!1||Yt!==U)&&(s.blendColor(Ot.r,Ot.g,Ot.b,Yt),z.copy(Ot),U=Yt),x=K,b=!1}function ot(K,Oe){K.side===Wn?$(s.CULL_FACE):se(s.CULL_FACE);let Se=K.side===Kn;Oe&&(Se=!Se),Xe(Se),K.blending===Aa&&K.transparent===!1?X(Cr):X(K.blending,K.blendEquation,K.blendSrc,K.blendDst,K.blendEquationAlpha,K.blendSrcAlpha,K.blendDstAlpha,K.blendColor,K.blendAlpha,K.premultipliedAlpha),c.setFunc(K.depthFunc),c.setTest(K.depthTest),c.setMask(K.depthWrite),l.setMask(K.colorWrite);const Ce=K.stencilWrite;d.setTest(Ce),Ce&&(d.setMask(K.stencilWriteMask),d.setFunc(K.stencilFunc,K.stencilRef,K.stencilFuncMask),d.setOp(K.stencilFail,K.stencilZFail,K.stencilZPass)),Ie(K.polygonOffset,K.polygonOffsetFactor,K.polygonOffsetUnits),K.alphaToCoverage===!0?se(s.SAMPLE_ALPHA_TO_COVERAGE):$(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(K){P!==K&&(K?s.frontFace(s.CW):s.frontFace(s.CCW),P=K)}function De(K){K!==Gv?(se(s.CULL_FACE),K!==F&&(K===Op?s.cullFace(s.BACK):K===Wv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):$(s.CULL_FACE),F=K}function _e(K){K!==B&&(ne&&s.lineWidth(K),B=K)}function Ie(K,Oe,Se){K?(se(s.POLYGON_OFFSET_FILL),(V!==Oe||Q!==Se)&&(s.polygonOffset(Oe,Se),V=Oe,Q=Se)):$(s.POLYGON_OFFSET_FILL)}function Ae(K){K?se(s.SCISSOR_TEST):$(s.SCISSOR_TEST)}function N(K){K===void 0&&(K=s.TEXTURE0+oe-1),de!==K&&(s.activeTexture(K),de=K)}function A(K,Oe,Se){Se===void 0&&(de===null?Se=s.TEXTURE0+oe-1:Se=de);let Ce=q[Se];Ce===void 0&&(Ce={type:void 0,texture:void 0},q[Se]=Ce),(Ce.type!==K||Ce.texture!==Oe)&&(de!==Se&&(s.activeTexture(Se),de=Se),s.bindTexture(K,Oe||pe[K]),Ce.type=K,Ce.texture=Oe)}function ee(){const K=q[de];K!==void 0&&K.type!==void 0&&(s.bindTexture(K.type,null),K.type=void 0,K.texture=void 0)}function me(){try{s.compressedTexImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function le(){try{s.compressedTexImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function fe(){try{s.texSubImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Fe(){try{s.texSubImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function we(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ee(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ye(){try{s.texStorage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function be(){try{s.texStorage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Ze(){try{s.texImage2D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function et(){try{s.texImage3D.apply(s,arguments)}catch(K){console.error("THREE.WebGLState:",K)}}function Qe(K){Te.equals(K)===!1&&(s.scissor(K.x,K.y,K.z,K.w),Te.copy(K))}function Be(K){Y.equals(K)===!1&&(s.viewport(K.x,K.y,K.z,K.w),Y.copy(K))}function mt(K,Oe){let Se=m.get(Oe);Se===void 0&&(Se=new WeakMap,m.set(Oe,Se));let Ce=Se.get(K);Ce===void 0&&(Ce=s.getUniformBlockIndex(Oe,K.name),Se.set(K,Ce))}function ft(K,Oe){const Ce=m.get(Oe).get(K);h.get(Oe)!==Ce&&(s.uniformBlockBinding(Oe,Ce,K.__bindingPointIndex),h.set(Oe,Ce))}function gt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),p={},de=null,q={},v={},_=new WeakMap,g=[],E=null,w=!1,x=null,y=null,L=null,T=null,C=null,W=null,I=null,z=new tt(0,0,0),U=0,b=!1,P=null,F=null,B=null,V=null,Q=null,Te.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:se,disable:$,bindFramebuffer:he,drawBuffers:ue,useProgram:Pe,setBlending:X,setMaterial:ot,setFlipSided:Xe,setCullFace:De,setLineWidth:_e,setPolygonOffset:Ie,setScissorTest:Ae,activeTexture:N,bindTexture:A,unbindTexture:ee,compressedTexImage2D:me,compressedTexImage3D:le,texImage2D:Ze,texImage3D:et,updateUBOMapping:mt,uniformBlockBinding:ft,texStorage2D:Ye,texStorage3D:be,texSubImage2D:fe,texSubImage3D:Fe,compressedTexSubImage2D:we,compressedTexSubImage3D:Ee,scissor:Qe,viewport:Be,reset:gt}}function Nm(s,e,t,r){const a=Z3(r);switch(t){case z1:return s*e;case k1:return s*e;case B1:return s*e*2;case Jh:return s*e/a.components*a.byteLength;case Qh:return s*e/a.components*a.byteLength;case V1:return s*e*2/a.components*a.byteLength;case ef:return s*e*2/a.components*a.byteLength;case O1:return s*e*3/a.components*a.byteLength;case Li:return s*e*4/a.components*a.byteLength;case tf:return s*e*4/a.components*a.byteLength;case Sc:case Ec:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case wc:case Tc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case vh:case _h:return Math.max(s,16)*Math.max(e,8)/4;case gh:case xh:return Math.max(s,8)*Math.max(e,8)/2;case yh:case Mh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Sh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case wh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Th:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case bh:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Rh:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ih:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ac:case zh:case Oh:return Math.ceil(s/4)*Math.ceil(e/4)*16;case H1:case kh:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Bh:case Vh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Z3(s){switch(s){case Ir:case N1:return{byteLength:1,components:1};case Bo:case U1:case Rr:return{byteLength:2,components:1};case $h:case Kh:return{byteLength:2,components:4};case Ns:case qh:case ir:return{byteLength:4,components:1};case F1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function j3(s,e,t,r,a,l,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new je,p=new WeakMap;let v;const _=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,A){return g?new OffscreenCanvas(N,A):Ho("canvas")}function w(N,A,ee){let me=1;const le=Ae(N);if((le.width>ee||le.height>ee)&&(me=ee/Math.max(le.width,le.height)),me<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const fe=Math.floor(me*le.width),Fe=Math.floor(me*le.height);v===void 0&&(v=E(fe,Fe));const we=A?E(fe,Fe):v;return we.width=fe,we.height=Fe,we.getContext("2d").drawImage(N,0,0,fe,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+fe+"x"+Fe+")."),we}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),N;return N}function x(N){return N.generateMipmaps}function y(N){s.generateMipmap(N)}function L(N){return N.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?s.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(N,A,ee,me,le=!1){if(N!==null){if(s[N]!==void 0)return s[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let fe=A;if(A===s.RED&&(ee===s.FLOAT&&(fe=s.R32F),ee===s.HALF_FLOAT&&(fe=s.R16F),ee===s.UNSIGNED_BYTE&&(fe=s.R8)),A===s.RED_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.R8UI),ee===s.UNSIGNED_SHORT&&(fe=s.R16UI),ee===s.UNSIGNED_INT&&(fe=s.R32UI),ee===s.BYTE&&(fe=s.R8I),ee===s.SHORT&&(fe=s.R16I),ee===s.INT&&(fe=s.R32I)),A===s.RG&&(ee===s.FLOAT&&(fe=s.RG32F),ee===s.HALF_FLOAT&&(fe=s.RG16F),ee===s.UNSIGNED_BYTE&&(fe=s.RG8)),A===s.RG_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RG8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RG16UI),ee===s.UNSIGNED_INT&&(fe=s.RG32UI),ee===s.BYTE&&(fe=s.RG8I),ee===s.SHORT&&(fe=s.RG16I),ee===s.INT&&(fe=s.RG32I)),A===s.RGB_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RGB8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RGB16UI),ee===s.UNSIGNED_INT&&(fe=s.RGB32UI),ee===s.BYTE&&(fe=s.RGB8I),ee===s.SHORT&&(fe=s.RGB16I),ee===s.INT&&(fe=s.RGB32I)),A===s.RGBA_INTEGER&&(ee===s.UNSIGNED_BYTE&&(fe=s.RGBA8UI),ee===s.UNSIGNED_SHORT&&(fe=s.RGBA16UI),ee===s.UNSIGNED_INT&&(fe=s.RGBA32UI),ee===s.BYTE&&(fe=s.RGBA8I),ee===s.SHORT&&(fe=s.RGBA16I),ee===s.INT&&(fe=s.RGBA32I)),A===s.RGB&&ee===s.UNSIGNED_INT_5_9_9_9_REV&&(fe=s.RGB9_E5),A===s.RGBA){const Fe=le?zc:Vt.getTransfer(me);ee===s.FLOAT&&(fe=s.RGBA32F),ee===s.HALF_FLOAT&&(fe=s.RGBA16F),ee===s.UNSIGNED_BYTE&&(fe=Fe===jt?s.SRGB8_ALPHA8:s.RGBA8),ee===s.UNSIGNED_SHORT_4_4_4_4&&(fe=s.RGBA4),ee===s.UNSIGNED_SHORT_5_5_5_1&&(fe=s.RGB5_A1)}return(fe===s.R16F||fe===s.R32F||fe===s.RG16F||fe===s.RG32F||fe===s.RGBA16F||fe===s.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function C(N,A){let ee;return N?A===null||A===Ns||A===Da?ee=s.DEPTH24_STENCIL8:A===ir?ee=s.DEPTH32F_STENCIL8:A===Bo&&(ee=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ns||A===Da?ee=s.DEPTH_COMPONENT24:A===ir?ee=s.DEPTH_COMPONENT32F:A===Bo&&(ee=s.DEPTH_COMPONENT16),ee}function W(N,A){return x(N)===!0||N.isFramebufferTexture&&N.minFilter!==vi&&N.minFilter!==$n?Math.log2(Math.max(A.width,A.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?A.mipmaps.length:1}function I(N){const A=N.target;A.removeEventListener("dispose",I),U(A),A.isVideoTexture&&p.delete(A)}function z(N){const A=N.target;A.removeEventListener("dispose",z),P(A)}function U(N){const A=r.get(N);if(A.__webglInit===void 0)return;const ee=N.source,me=_.get(ee);if(me){const le=me[A.__cacheKey];le.usedTimes--,le.usedTimes===0&&b(N),Object.keys(me).length===0&&_.delete(ee)}r.remove(N)}function b(N){const A=r.get(N);s.deleteTexture(A.__webglTexture);const ee=N.source,me=_.get(ee);delete me[A.__cacheKey],c.memory.textures--}function P(N){const A=r.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),r.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(A.__webglFramebuffer[me]))for(let le=0;le<A.__webglFramebuffer[me].length;le++)s.deleteFramebuffer(A.__webglFramebuffer[me][le]);else s.deleteFramebuffer(A.__webglFramebuffer[me]);A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer[me])}else{if(Array.isArray(A.__webglFramebuffer))for(let me=0;me<A.__webglFramebuffer.length;me++)s.deleteFramebuffer(A.__webglFramebuffer[me]);else s.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&s.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&s.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let me=0;me<A.__webglColorRenderbuffer.length;me++)A.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(A.__webglColorRenderbuffer[me]);A.__webglDepthRenderbuffer&&s.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const ee=N.textures;for(let me=0,le=ee.length;me<le;me++){const fe=r.get(ee[me]);fe.__webglTexture&&(s.deleteTexture(fe.__webglTexture),c.memory.textures--),r.remove(ee[me])}r.remove(N)}let F=0;function B(){F=0}function V(){const N=F;return N>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+a.maxTextures),F+=1,N}function Q(N){const A=[];return A.push(N.wrapS),A.push(N.wrapT),A.push(N.wrapR||0),A.push(N.magFilter),A.push(N.minFilter),A.push(N.anisotropy),A.push(N.internalFormat),A.push(N.format),A.push(N.type),A.push(N.generateMipmaps),A.push(N.premultiplyAlpha),A.push(N.flipY),A.push(N.unpackAlignment),A.push(N.colorSpace),A.join()}function oe(N,A){const ee=r.get(N);if(N.isVideoTexture&&_e(N),N.isRenderTargetTexture===!1&&N.version>0&&ee.__version!==N.version){const me=N.image;if(me===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(ee,N,A);return}}t.bindTexture(s.TEXTURE_2D,ee.__webglTexture,s.TEXTURE0+A)}function ne(N,A){const ee=r.get(N);if(N.version>0&&ee.__version!==N.version){Y(ee,N,A);return}t.bindTexture(s.TEXTURE_2D_ARRAY,ee.__webglTexture,s.TEXTURE0+A)}function re(N,A){const ee=r.get(N);if(N.version>0&&ee.__version!==N.version){Y(ee,N,A);return}t.bindTexture(s.TEXTURE_3D,ee.__webglTexture,s.TEXTURE0+A)}function H(N,A){const ee=r.get(N);if(N.version>0&&ee.__version!==N.version){ie(ee,N,A);return}t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture,s.TEXTURE0+A)}const de={[Pc]:s.REPEAT,[Tr]:s.CLAMP_TO_EDGE,[mh]:s.MIRRORED_REPEAT},q={[vi]:s.NEAREST,[xx]:s.NEAREST_MIPMAP_NEAREST,[jl]:s.NEAREST_MIPMAP_LINEAR,[$n]:s.LINEAR,[Sd]:s.LINEAR_MIPMAP_NEAREST,[ss]:s.LINEAR_MIPMAP_LINEAR},O={[Ex]:s.NEVER,[Rx]:s.ALWAYS,[wx]:s.LESS,[G1]:s.LEQUAL,[Tx]:s.EQUAL,[bx]:s.GEQUAL,[Ax]:s.GREATER,[Cx]:s.NOTEQUAL};function j(N,A){if(A.type===ir&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===$n||A.magFilter===Sd||A.magFilter===jl||A.magFilter===ss||A.minFilter===$n||A.minFilter===Sd||A.minFilter===jl||A.minFilter===ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(N,s.TEXTURE_WRAP_S,de[A.wrapS]),s.texParameteri(N,s.TEXTURE_WRAP_T,de[A.wrapT]),(N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY)&&s.texParameteri(N,s.TEXTURE_WRAP_R,de[A.wrapR]),s.texParameteri(N,s.TEXTURE_MAG_FILTER,q[A.magFilter]),s.texParameteri(N,s.TEXTURE_MIN_FILTER,q[A.minFilter]),A.compareFunction&&(s.texParameteri(N,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(N,s.TEXTURE_COMPARE_FUNC,O[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===vi||A.minFilter!==jl&&A.minFilter!==ss||A.type===ir&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||r.get(A).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");s.texParameterf(N,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,a.getMaxAnisotropy())),r.get(A).__currentAnisotropy=A.anisotropy}}}function Te(N,A){let ee=!1;N.__webglInit===void 0&&(N.__webglInit=!0,A.addEventListener("dispose",I));const me=A.source;let le=_.get(me);le===void 0&&(le={},_.set(me,le));const fe=Q(A);if(fe!==N.__cacheKey){le[fe]===void 0&&(le[fe]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,ee=!0),le[fe].usedTimes++;const Fe=le[N.__cacheKey];Fe!==void 0&&(le[N.__cacheKey].usedTimes--,Fe.usedTimes===0&&b(A)),N.__cacheKey=fe,N.__webglTexture=le[fe].texture}return ee}function Y(N,A,ee){let me=s.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=s.TEXTURE_3D);const le=Te(N,A),fe=A.source;t.bindTexture(me,N.__webglTexture,s.TEXTURE0+ee);const Fe=r.get(fe);if(fe.version!==Fe.__version||le===!0){t.activeTexture(s.TEXTURE0+ee);const we=Vt.getPrimaries(Vt.workingColorSpace),Ee=A.colorSpace===rs?null:Vt.getPrimaries(A.colorSpace),Ye=A.colorSpace===rs||we===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let be=w(A.image,!1,a.maxTextureSize);be=Ie(A,be);const Ze=l.convert(A.format,A.colorSpace),et=l.convert(A.type);let Qe=T(A.internalFormat,Ze,et,A.colorSpace,A.isVideoTexture);j(me,A);let Be;const mt=A.mipmaps,ft=A.isVideoTexture!==!0,gt=Fe.__version===void 0||le===!0,K=fe.dataReady,Oe=W(A,be);if(A.isDepthTexture)Qe=C(A.format===Ia,A.type),gt&&(ft?t.texStorage2D(s.TEXTURE_2D,1,Qe,be.width,be.height):t.texImage2D(s.TEXTURE_2D,0,Qe,be.width,be.height,0,Ze,et,null));else if(A.isDataTexture)if(mt.length>0){ft&&gt&&t.texStorage2D(s.TEXTURE_2D,Oe,Qe,mt[0].width,mt[0].height);for(let Se=0,Ce=mt.length;Se<Ce;Se++)Be=mt[Se],ft?K&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Be.width,Be.height,Ze,et,Be.data):t.texImage2D(s.TEXTURE_2D,Se,Qe,Be.width,Be.height,0,Ze,et,Be.data);A.generateMipmaps=!1}else ft?(gt&&t.texStorage2D(s.TEXTURE_2D,Oe,Qe,be.width,be.height),K&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,be.width,be.height,Ze,et,be.data)):t.texImage2D(s.TEXTURE_2D,0,Qe,be.width,be.height,0,Ze,et,be.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ft&&gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,Qe,mt[0].width,mt[0].height,be.depth);for(let Se=0,Ce=mt.length;Se<Ce;Se++)if(Be=mt[Se],A.format!==Li)if(Ze!==null)if(ft){if(K)if(A.layerUpdates.size>0){const We=Nm(Be.width,Be.height,A.format,A.type);for(const qe of A.layerUpdates){const at=Be.data.subarray(qe*We/Be.data.BYTES_PER_ELEMENT,(qe+1)*We/Be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,qe,Be.width,Be.height,1,Ze,at)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,Be.width,Be.height,be.depth,Ze,Be.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Se,Qe,Be.width,Be.height,be.depth,0,Be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?K&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Se,0,0,0,Be.width,Be.height,be.depth,Ze,et,Be.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Se,Qe,Be.width,Be.height,be.depth,0,Ze,et,Be.data)}else{ft&&gt&&t.texStorage2D(s.TEXTURE_2D,Oe,Qe,mt[0].width,mt[0].height);for(let Se=0,Ce=mt.length;Se<Ce;Se++)Be=mt[Se],A.format!==Li?Ze!==null?ft?K&&t.compressedTexSubImage2D(s.TEXTURE_2D,Se,0,0,Be.width,Be.height,Ze,Be.data):t.compressedTexImage2D(s.TEXTURE_2D,Se,Qe,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?K&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Be.width,Be.height,Ze,et,Be.data):t.texImage2D(s.TEXTURE_2D,Se,Qe,Be.width,Be.height,0,Ze,et,Be.data)}else if(A.isDataArrayTexture)if(ft){if(gt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,Qe,be.width,be.height,be.depth),K)if(A.layerUpdates.size>0){const Se=Nm(be.width,be.height,A.format,A.type);for(const Ce of A.layerUpdates){const We=be.data.subarray(Ce*Se/be.data.BYTES_PER_ELEMENT,(Ce+1)*Se/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Ce,be.width,be.height,1,Ze,et,We)}A.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ze,et,be.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Qe,be.width,be.height,be.depth,0,Ze,et,be.data);else if(A.isData3DTexture)ft?(gt&&t.texStorage3D(s.TEXTURE_3D,Oe,Qe,be.width,be.height,be.depth),K&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ze,et,be.data)):t.texImage3D(s.TEXTURE_3D,0,Qe,be.width,be.height,be.depth,0,Ze,et,be.data);else if(A.isFramebufferTexture){if(gt)if(ft)t.texStorage2D(s.TEXTURE_2D,Oe,Qe,be.width,be.height);else{let Se=be.width,Ce=be.height;for(let We=0;We<Oe;We++)t.texImage2D(s.TEXTURE_2D,We,Qe,Se,Ce,0,Ze,et,null),Se>>=1,Ce>>=1}}else if(mt.length>0){if(ft&&gt){const Se=Ae(mt[0]);t.texStorage2D(s.TEXTURE_2D,Oe,Qe,Se.width,Se.height)}for(let Se=0,Ce=mt.length;Se<Ce;Se++)Be=mt[Se],ft?K&&t.texSubImage2D(s.TEXTURE_2D,Se,0,0,Ze,et,Be):t.texImage2D(s.TEXTURE_2D,Se,Qe,Ze,et,Be);A.generateMipmaps=!1}else if(ft){if(gt){const Se=Ae(be);t.texStorage2D(s.TEXTURE_2D,Oe,Qe,Se.width,Se.height)}K&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ze,et,be)}else t.texImage2D(s.TEXTURE_2D,0,Qe,Ze,et,be);x(A)&&y(me),Fe.__version=fe.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function ie(N,A,ee){if(A.image.length!==6)return;const me=Te(N,A),le=A.source;t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+ee);const fe=r.get(le);if(le.version!==fe.__version||me===!0){t.activeTexture(s.TEXTURE0+ee);const Fe=Vt.getPrimaries(Vt.workingColorSpace),we=A.colorSpace===rs?null:Vt.getPrimaries(A.colorSpace),Ee=A.colorSpace===rs||Fe===we?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,A.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,A.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Ye=A.isCompressedTexture||A.image[0].isCompressedTexture,be=A.image[0]&&A.image[0].isDataTexture,Ze=[];for(let Ce=0;Ce<6;Ce++)!Ye&&!be?Ze[Ce]=w(A.image[Ce],!0,a.maxCubemapSize):Ze[Ce]=be?A.image[Ce].image:A.image[Ce],Ze[Ce]=Ie(A,Ze[Ce]);const et=Ze[0],Qe=l.convert(A.format,A.colorSpace),Be=l.convert(A.type),mt=T(A.internalFormat,Qe,Be,A.colorSpace),ft=A.isVideoTexture!==!0,gt=fe.__version===void 0||me===!0,K=le.dataReady;let Oe=W(A,et);j(s.TEXTURE_CUBE_MAP,A);let Se;if(Ye){ft&&gt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,mt,et.width,et.height);for(let Ce=0;Ce<6;Ce++){Se=Ze[Ce].mipmaps;for(let We=0;We<Se.length;We++){const qe=Se[We];A.format!==Li?Qe!==null?ft?K&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We,0,0,qe.width,qe.height,Qe,qe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We,mt,qe.width,qe.height,0,qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ft?K&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We,0,0,qe.width,qe.height,Qe,Be,qe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We,mt,qe.width,qe.height,0,Qe,Be,qe.data)}}}else{if(Se=A.mipmaps,ft&&gt){Se.length>0&&Oe++;const Ce=Ae(Ze[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,mt,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(be){ft?K&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Ze[Ce].width,Ze[Ce].height,Qe,Be,Ze[Ce].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,mt,Ze[Ce].width,Ze[Ce].height,0,Qe,Be,Ze[Ce].data);for(let We=0;We<Se.length;We++){const at=Se[We].image[Ce].image;ft?K&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We+1,0,0,at.width,at.height,Qe,Be,at.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We+1,mt,at.width,at.height,0,Qe,Be,at.data)}}else{ft?K&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Qe,Be,Ze[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,mt,Qe,Be,Ze[Ce]);for(let We=0;We<Se.length;We++){const qe=Se[We];ft?K&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We+1,0,0,Qe,Be,qe.image[Ce]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,We+1,mt,Qe,Be,qe.image[Ce])}}}x(A)&&y(s.TEXTURE_CUBE_MAP),fe.__version=le.version,A.onUpdate&&A.onUpdate(A)}N.__version=A.version}function pe(N,A,ee,me,le,fe){const Fe=l.convert(ee.format,ee.colorSpace),we=l.convert(ee.type),Ee=T(ee.internalFormat,Fe,we,ee.colorSpace),Ye=r.get(A),be=r.get(ee);if(be.__renderTarget=A,!Ye.__hasExternalTextures){const Ze=Math.max(1,A.width>>fe),et=Math.max(1,A.height>>fe);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,fe,Ee,Ze,et,A.depth,0,Fe,we,null):t.texImage2D(le,fe,Ee,Ze,et,0,Fe,we,null)}t.bindFramebuffer(s.FRAMEBUFFER,N),De(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,le,be.__webglTexture,0,Xe(A)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,le,be.__webglTexture,fe),t.bindFramebuffer(s.FRAMEBUFFER,null)}function se(N,A,ee){if(s.bindRenderbuffer(s.RENDERBUFFER,N),A.depthBuffer){const me=A.depthTexture,le=me&&me.isDepthTexture?me.type:null,fe=C(A.stencilBuffer,le),Fe=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,we=Xe(A);De(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,we,fe,A.width,A.height):ee?s.renderbufferStorageMultisample(s.RENDERBUFFER,we,fe,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,fe,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Fe,s.RENDERBUFFER,N)}else{const me=A.textures;for(let le=0;le<me.length;le++){const fe=me[le],Fe=l.convert(fe.format,fe.colorSpace),we=l.convert(fe.type),Ee=T(fe.internalFormat,Fe,we,fe.colorSpace),Ye=Xe(A);ee&&De(A)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ye,Ee,A.width,A.height):De(A)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ye,Ee,A.width,A.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,A.width,A.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function $(N,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,N),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const me=r.get(A.depthTexture);me.__renderTarget=A,(!me.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),oe(A.depthTexture,0);const le=me.__webglTexture,fe=Xe(A);if(A.depthTexture.format===Ca)De(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,le,0);else if(A.depthTexture.format===Ia)De(A)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0,fe):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function he(N){const A=r.get(N),ee=N.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==N.depthTexture){const me=N.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){const le=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",le)};me.addEventListener("dispose",le),A.__depthDisposeCallback=le}A.__boundDepthTexture=me}if(N.depthTexture&&!A.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");$(A.__webglFramebuffer,N)}else if(ee){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=s.createRenderbuffer(),se(A.__webglDepthbuffer[me],N,!1);else{const le=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,fe=A.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,fe),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,fe)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=s.createRenderbuffer(),se(A.__webglDepthbuffer,N,!1);else{const me=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,le=A.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,le),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,le)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(N,A,ee){const me=r.get(N);A!==void 0&&pe(me.__webglFramebuffer,N,N.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),ee!==void 0&&he(N)}function Pe(N){const A=N.texture,ee=r.get(N),me=r.get(A);N.addEventListener("dispose",z);const le=N.textures,fe=N.isWebGLCubeRenderTarget===!0,Fe=le.length>1;if(Fe||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=A.version,c.memory.textures++),fe){ee.__webglFramebuffer=[];for(let we=0;we<6;we++)if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer[we]=[];for(let Ee=0;Ee<A.mipmaps.length;Ee++)ee.__webglFramebuffer[we][Ee]=s.createFramebuffer()}else ee.__webglFramebuffer[we]=s.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){ee.__webglFramebuffer=[];for(let we=0;we<A.mipmaps.length;we++)ee.__webglFramebuffer[we]=s.createFramebuffer()}else ee.__webglFramebuffer=s.createFramebuffer();if(Fe)for(let we=0,Ee=le.length;we<Ee;we++){const Ye=r.get(le[we]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=s.createTexture(),c.memory.textures++)}if(N.samples>0&&De(N)===!1){ee.__webglMultisampledFramebuffer=s.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let we=0;we<le.length;we++){const Ee=le[we];ee.__webglColorRenderbuffer[we]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,ee.__webglColorRenderbuffer[we]);const Ye=l.convert(Ee.format,Ee.colorSpace),be=l.convert(Ee.type),Ze=T(Ee.internalFormat,Ye,be,Ee.colorSpace,N.isXRRenderTarget===!0),et=Xe(N);s.renderbufferStorageMultisample(s.RENDERBUFFER,et,Ze,N.width,N.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+we,s.RENDERBUFFER,ee.__webglColorRenderbuffer[we])}s.bindRenderbuffer(s.RENDERBUFFER,null),N.depthBuffer&&(ee.__webglDepthRenderbuffer=s.createRenderbuffer(),se(ee.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(fe){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),j(s.TEXTURE_CUBE_MAP,A);for(let we=0;we<6;we++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)pe(ee.__webglFramebuffer[we][Ee],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+we,Ee);else pe(ee.__webglFramebuffer[we],N,A,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+we,0);x(A)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let we=0,Ee=le.length;we<Ee;we++){const Ye=le[we],be=r.get(Ye);t.bindTexture(s.TEXTURE_2D,be.__webglTexture),j(s.TEXTURE_2D,Ye),pe(ee.__webglFramebuffer,N,Ye,s.COLOR_ATTACHMENT0+we,s.TEXTURE_2D,0),x(Ye)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let we=s.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(we=N.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(we,me.__webglTexture),j(we,A),A.mipmaps&&A.mipmaps.length>0)for(let Ee=0;Ee<A.mipmaps.length;Ee++)pe(ee.__webglFramebuffer[Ee],N,A,s.COLOR_ATTACHMENT0,we,Ee);else pe(ee.__webglFramebuffer,N,A,s.COLOR_ATTACHMENT0,we,0);x(A)&&y(we),t.unbindTexture()}N.depthBuffer&&he(N)}function Le(N){const A=N.textures;for(let ee=0,me=A.length;ee<me;ee++){const le=A[ee];if(x(le)){const fe=L(N),Fe=r.get(le).__webglTexture;t.bindTexture(fe,Fe),y(fe),t.unbindTexture()}}}const ze=[],X=[];function ot(N){if(N.samples>0){if(De(N)===!1){const A=N.textures,ee=N.width,me=N.height;let le=s.COLOR_BUFFER_BIT;const fe=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Fe=r.get(N),we=A.length>1;if(we)for(let Ee=0;Ee<A.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ee=0;Ee<A.length;Ee++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),we){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ee]);const Ye=r.get(A[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ye,0)}s.blitFramebuffer(0,0,ee,me,0,0,ee,me,le,s.NEAREST),h===!0&&(ze.length=0,X.length=0,ze.push(s.COLOR_ATTACHMENT0+Ee),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ze.push(fe),X.push(fe),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,X)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),we)for(let Ee=0;Ee<A.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ee]);const Ye=r.get(A[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Fe.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,Ye,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&h){const A=N.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[A])}}}function Xe(N){return Math.min(a.maxSamples,N.samples)}function De(N){const A=r.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _e(N){const A=c.render.frame;p.get(N)!==A&&(p.set(N,A),N.update())}function Ie(N,A){const ee=N.colorSpace,me=N.format,le=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ee!==Fa&&ee!==rs&&(Vt.getTransfer(ee)===jt?(me!==Li||le!==Ir)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),A}function Ae(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(m.width=N.naturalWidth||N.width,m.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(m.width=N.displayWidth,m.height=N.displayHeight):(m.width=N.width,m.height=N.height),m}this.allocateTextureUnit=V,this.resetTextureUnits=B,this.setTexture2D=oe,this.setTexture2DArray=ne,this.setTexture3D=re,this.setTextureCube=H,this.rebindTextures=ue,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=Le,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=De}function X3(s,e){function t(r,a=rs){let l;const c=Vt.getTransfer(a);if(r===Ir)return s.UNSIGNED_BYTE;if(r===$h)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Kh)return s.UNSIGNED_SHORT_5_5_5_1;if(r===F1)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===N1)return s.BYTE;if(r===U1)return s.SHORT;if(r===Bo)return s.UNSIGNED_SHORT;if(r===qh)return s.INT;if(r===Ns)return s.UNSIGNED_INT;if(r===ir)return s.FLOAT;if(r===Rr)return s.HALF_FLOAT;if(r===z1)return s.ALPHA;if(r===O1)return s.RGB;if(r===Li)return s.RGBA;if(r===k1)return s.LUMINANCE;if(r===B1)return s.LUMINANCE_ALPHA;if(r===Ca)return s.DEPTH_COMPONENT;if(r===Ia)return s.DEPTH_STENCIL;if(r===Jh)return s.RED;if(r===Qh)return s.RED_INTEGER;if(r===V1)return s.RG;if(r===ef)return s.RG_INTEGER;if(r===tf)return s.RGBA_INTEGER;if(r===Sc||r===Ec||r===wc||r===Tc)if(c===jt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Sc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ec)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Tc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Sc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ec)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Tc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===gh||r===vh||r===xh||r===_h)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===gh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===xh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===_h)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===yh||r===Mh||r===Sh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===yh||r===Mh)return c===jt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Sh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Eh||r===wh||r===Th||r===Ah||r===Ch||r===bh||r===Rh||r===Ph||r===Lh||r===Dh||r===Ih||r===Nh||r===Uh||r===Fh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Eh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===wh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Th)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ah)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ch)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===bh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Rh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ph)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Lh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ih)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Nh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Uh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Fh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ac||r===zh||r===Oh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Ac)return c===jt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===zh)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Oh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===H1||r===kh||r===Bh||r===Vh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Ac)return l.COMPRESSED_RED_RGTC1_EXT;if(r===kh)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Bh)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Vh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Da?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class Y3 extends ai{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Di extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const q3={type:"move"};class qd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Di,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Di,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Di,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,c=null;const d=this._targetRay,h=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){c=!0;for(const w of e.hand.values()){const x=t.getJointPose(w,r),y=this._getHandJoint(m,w);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const p=m.joints["index-finger-tip"],v=m.joints["thumb-tip"],_=p.position.distanceTo(v.position),g=.02,E=.005;m.inputState.pinching&&_>g+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&_<=g-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(q3)))}return d!==null&&(d.visible=a!==null),h!==null&&(h.visible=l!==null),m!==null&&(m.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Di;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const $3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K3=`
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

}`;class J3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new zn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new Qt({vertexShader:$3,fragmentShader:K3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new oi(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q3 extends za{constructor(e,t){super();const r=this;let a=null,l=1,c=null,d="local-floor",h=1,m=null,p=null,v=null,_=null,g=null,E=null;const w=new J3,x=t.getContextAttributes();let y=null,L=null;const T=[],C=[],W=new je;let I=null;const z=new ai;z.viewport=new _n;const U=new ai;U.viewport=new _n;const b=[z,U],P=new Y3;let F=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ie=T[Y];return ie===void 0&&(ie=new qd,T[Y]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(Y){let ie=T[Y];return ie===void 0&&(ie=new qd,T[Y]=ie),ie.getGripSpace()},this.getHand=function(Y){let ie=T[Y];return ie===void 0&&(ie=new qd,T[Y]=ie),ie.getHandSpace()};function V(Y){const ie=C.indexOf(Y.inputSource);if(ie===-1)return;const pe=T[ie];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,m||c),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function Q(){a.removeEventListener("select",V),a.removeEventListener("selectstart",V),a.removeEventListener("selectend",V),a.removeEventListener("squeeze",V),a.removeEventListener("squeezestart",V),a.removeEventListener("squeezeend",V),a.removeEventListener("end",Q),a.removeEventListener("inputsourceschange",oe);for(let Y=0;Y<T.length;Y++){const ie=C[Y];ie!==null&&(C[Y]=null,T[Y].disconnect(ie))}F=null,B=null,w.reset(),e.setRenderTarget(y),g=null,_=null,v=null,a=null,L=null,Te.stop(),r.isPresenting=!1,e.setPixelRatio(I),e.setSize(W.width,W.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){l=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){d=Y,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||c},this.setReferenceSpace=function(Y){m=Y},this.getBaseLayer=function(){return _!==null?_:g},this.getBinding=function(){return v},this.getFrame=function(){return E},this.getSession=function(){return a},this.setSession=async function(Y){if(a=Y,a!==null){if(y=e.getRenderTarget(),a.addEventListener("select",V),a.addEventListener("selectstart",V),a.addEventListener("selectend",V),a.addEventListener("squeeze",V),a.addEventListener("squeezestart",V),a.addEventListener("squeezeend",V),a.addEventListener("end",Q),a.addEventListener("inputsourceschange",oe),x.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(W),a.renderState.layers===void 0){const ie={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:l};g=new XRWebGLLayer(a,t,ie),a.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),L=new Ii(g.framebufferWidth,g.framebufferHeight,{format:Li,type:Ir,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ie=null,pe=null,se=null;x.depth&&(se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=x.stencil?Ia:Ca,pe=x.stencil?Da:Ns);const $={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:l};v=new XRWebGLBinding(a,t),_=v.createProjectionLayer($),a.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),L=new Ii(_.textureWidth,_.textureHeight,{format:Li,type:Ir,depthTexture:new ig(_.textureWidth,_.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),m=null,c=await a.requestReferenceSpace(d),Te.setContext(a),Te.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function oe(Y){for(let ie=0;ie<Y.removed.length;ie++){const pe=Y.removed[ie],se=C.indexOf(pe);se>=0&&(C[se]=null,T[se].disconnect(pe))}for(let ie=0;ie<Y.added.length;ie++){const pe=Y.added[ie];let se=C.indexOf(pe);if(se===-1){for(let he=0;he<T.length;he++)if(he>=C.length){C.push(pe),se=he;break}else if(C[he]===null){C[he]=pe,se=he;break}if(se===-1)break}const $=T[se];$&&$.connect(pe)}}const ne=new Z,re=new Z;function H(Y,ie,pe){ne.setFromMatrixPosition(ie.matrixWorld),re.setFromMatrixPosition(pe.matrixWorld);const se=ne.distanceTo(re),$=ie.projectionMatrix.elements,he=pe.projectionMatrix.elements,ue=$[14]/($[10]-1),Pe=$[14]/($[10]+1),Le=($[9]+1)/$[5],ze=($[9]-1)/$[5],X=($[8]-1)/$[0],ot=(he[8]+1)/he[0],Xe=ue*X,De=ue*ot,_e=se/(-X+ot),Ie=_e*-X;if(ie.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ie),Y.translateZ(_e),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),$[10]===-1)Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Ae=ue+_e,N=Pe+_e,A=Xe-Ie,ee=De+(se-Ie),me=Le*Pe/N*Ae,le=ze*Pe/N*Ae;Y.projectionMatrix.makePerspective(A,ee,me,le,Ae,N),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function de(Y,ie){ie===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ie.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(a===null)return;let ie=Y.near,pe=Y.far;w.texture!==null&&(w.depthNear>0&&(ie=w.depthNear),w.depthFar>0&&(pe=w.depthFar)),P.near=U.near=z.near=ie,P.far=U.far=z.far=pe,(F!==P.near||B!==P.far)&&(a.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,B=P.far),z.layers.mask=Y.layers.mask|2,U.layers.mask=Y.layers.mask|4,P.layers.mask=z.layers.mask|U.layers.mask;const se=Y.parent,$=P.cameras;de(P,se);for(let he=0;he<$.length;he++)de($[he],se);$.length===2?H(P,z,U):P.projectionMatrix.copy(z.projectionMatrix),q(Y,P,se)};function q(Y,ie,pe){pe===null?Y.matrix.copy(ie.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ie.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ie.projectionMatrix),Y.projectionMatrixInverse.copy(ie.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Vo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(_===null&&g===null))return h},this.setFoveation=function(Y){h=Y,_!==null&&(_.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(P)};let O=null;function j(Y,ie){if(p=ie.getViewerPose(m||c),E=ie,p!==null){const pe=p.views;g!==null&&(e.setRenderTargetFramebuffer(L,g.framebuffer),e.setRenderTarget(L));let se=!1;pe.length!==P.cameras.length&&(P.cameras.length=0,se=!0);for(let he=0;he<pe.length;he++){const ue=pe[he];let Pe=null;if(g!==null)Pe=g.getViewport(ue);else{const ze=v.getViewSubImage(_,ue);Pe=ze.viewport,he===0&&(e.setRenderTargetTextures(L,ze.colorTexture,_.ignoreDepthValues?void 0:ze.depthStencilTexture),e.setRenderTarget(L))}let Le=b[he];Le===void 0&&(Le=new ai,Le.layers.enable(he),Le.viewport=new _n,b[he]=Le),Le.matrix.fromArray(ue.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(ue.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),he===0&&(P.matrix.copy(Le.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),se===!0&&P.cameras.push(Le)}const $=a.enabledFeatures;if($&&$.includes("depth-sensing")){const he=v.getDepthInformation(pe[0]);he&&he.isValid&&he.texture&&w.init(e,he,a.renderState)}}for(let pe=0;pe<T.length;pe++){const se=C[pe],$=T[pe];se!==null&&$!==void 0&&$.update(se,ie,m||c)}O&&O(Y,ie),ie.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ie}),E=null}const Te=new ng;Te.setAnimationLoop(j),this.setAnimationLoop=function(Y){O=Y},this.dispose=function(){}}}const Rs=new Nr,e4=new $t;function t4(s,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function r(x,y){y.color.getRGB(x.fogColor.value,J1(s)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function a(x,y,L,T,C){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(x,y):y.isMeshToonMaterial?(l(x,y),v(x,y)):y.isMeshPhongMaterial?(l(x,y),p(x,y)):y.isMeshStandardMaterial?(l(x,y),_(x,y),y.isMeshPhysicalMaterial&&g(x,y,C)):y.isMeshMatcapMaterial?(l(x,y),E(x,y)):y.isMeshDepthMaterial?l(x,y):y.isMeshDistanceMaterial?(l(x,y),w(x,y)):y.isMeshNormalMaterial?l(x,y):y.isLineBasicMaterial?(c(x,y),y.isLineDashedMaterial&&d(x,y)):y.isPointsMaterial?h(x,y,L,T):y.isSpriteMaterial?m(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Kn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Kn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const L=e.get(y),T=L.envMap,C=L.envMapRotation;T&&(x.envMap.value=T,Rs.copy(C),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),x.envMapRotation.value.setFromMatrix4(e4.makeRotationFromEuler(Rs)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function c(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function d(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function h(x,y,L,T){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*L,x.scale.value=T*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function m(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function p(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function v(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function _(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function g(x,y,L){x.ior.value=y.ior,y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Kn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=L.texture,x.transmissionSamplerSize.value.set(L.width,L.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,y){y.matcap&&(x.matcap.value=y.matcap)}function w(x,y){const L=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(L.matrixWorld),x.nearDistance.value=L.shadow.camera.near,x.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function n4(s,e,t,r){let a={},l={},c=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,T){const C=T.program;r.uniformBlockBinding(L,C)}function m(L,T){let C=a[L.id];C===void 0&&(E(L),C=p(L),a[L.id]=C,L.addEventListener("dispose",x));const W=T.program;r.updateUBOMapping(L,W);const I=e.render.frame;l[L.id]!==I&&(_(L),l[L.id]=I)}function p(L){const T=v();L.__bindingPointIndex=T;const C=s.createBuffer(),W=L.__size,I=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,C),s.bufferData(s.UNIFORM_BUFFER,W,I),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,C),C}function v(){for(let L=0;L<d;L++)if(c.indexOf(L)===-1)return c.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(L){const T=a[L.id],C=L.uniforms,W=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let I=0,z=C.length;I<z;I++){const U=Array.isArray(C[I])?C[I]:[C[I]];for(let b=0,P=U.length;b<P;b++){const F=U[b];if(g(F,I,b,W)===!0){const B=F.__offset,V=Array.isArray(F.value)?F.value:[F.value];let Q=0;for(let oe=0;oe<V.length;oe++){const ne=V[oe],re=w(ne);typeof ne=="number"||typeof ne=="boolean"?(F.__data[0]=ne,s.bufferSubData(s.UNIFORM_BUFFER,B+Q,F.__data)):ne.isMatrix3?(F.__data[0]=ne.elements[0],F.__data[1]=ne.elements[1],F.__data[2]=ne.elements[2],F.__data[3]=0,F.__data[4]=ne.elements[3],F.__data[5]=ne.elements[4],F.__data[6]=ne.elements[5],F.__data[7]=0,F.__data[8]=ne.elements[6],F.__data[9]=ne.elements[7],F.__data[10]=ne.elements[8],F.__data[11]=0):(ne.toArray(F.__data,Q),Q+=re.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,F.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function g(L,T,C,W){const I=L.value,z=T+"_"+C;if(W[z]===void 0)return typeof I=="number"||typeof I=="boolean"?W[z]=I:W[z]=I.clone(),!0;{const U=W[z];if(typeof I=="number"||typeof I=="boolean"){if(U!==I)return W[z]=I,!0}else if(U.equals(I)===!1)return U.copy(I),!0}return!1}function E(L){const T=L.uniforms;let C=0;const W=16;for(let z=0,U=T.length;z<U;z++){const b=Array.isArray(T[z])?T[z]:[T[z]];for(let P=0,F=b.length;P<F;P++){const B=b[P],V=Array.isArray(B.value)?B.value:[B.value];for(let Q=0,oe=V.length;Q<oe;Q++){const ne=V[Q],re=w(ne),H=C%W,de=H%re.boundary,q=H+de;C+=de,q!==0&&W-q<re.storage&&(C+=W-q),B.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=C,C+=re.storage}}}const I=C%W;return I>0&&(C+=W-I),L.__size=C,L.__cache={},this}function w(L){const T={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(T.boundary=4,T.storage=4):L.isVector2?(T.boundary=8,T.storage=8):L.isVector3||L.isColor?(T.boundary=16,T.storage=12):L.isVector4?(T.boundary=16,T.storage=16):L.isMatrix3?(T.boundary=48,T.storage=48):L.isMatrix4?(T.boundary=64,T.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),T}function x(L){const T=L.target;T.removeEventListener("dispose",x);const C=c.indexOf(T.__bindingPointIndex);c.splice(C,1),s.deleteBuffer(a[T.id]),delete a[T.id],delete l[T.id]}function y(){for(const L in a)s.deleteBuffer(a[L]);c=[],a={},l={}}return{bind:h,update:m,dispose:y}}class af{constructor(e={}){const{canvas:t=jx(),context:r=null,depth:a=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:m=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:_=!1}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=r.getContextAttributes().alpha}else g=c;const E=new Uint32Array(4),w=new Int32Array(4);let x=null,y=null;const L=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=as,this.toneMappingExposure=1;const C=this;let W=!1,I=0,z=0,U=null,b=-1,P=null;const F=new _n,B=new _n;let V=null;const Q=new tt(0);let oe=0,ne=t.width,re=t.height,H=1,de=null,q=null;const O=new _n(0,0,ne,re),j=new _n(0,0,ne,re);let Te=!1;const Y=new tg;let ie=!1,pe=!1;const se=new $t,$=new $t,he=new Z,ue=new _n,Pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Le=!1;function ze(){return U===null?H:1}let X=r;function ot(D,ae){return t.getContext(D,ae)}try{const D={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:m,powerPreference:p,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yh}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",qe,!1),X===null){const ae="webgl2";if(X=ot(ae,D),X===null)throw ot(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Xe,De,_e,Ie,Ae,N,A,ee,me,le,fe,Fe,we,Ee,Ye,be,Ze,et,Qe,Be,mt,ft,gt,K;function Oe(){Xe=new l8(X),Xe.init(),ft=new X3(X,Xe),De=new n8(X,Xe,e,ft),_e=new W3(X,Xe),De.reverseDepthBuffer&&_&&_e.buffers.depth.setReversed(!0),Ie=new d8(X),Ae=new R3,N=new j3(X,Xe,_e,Ae,De,ft,Ie),A=new r8(C),ee=new o8(C),me=new x_(X),gt=new e8(X,me),le=new c8(X,me,Ie,gt),fe=new f8(X,le,me,Ie),Qe=new h8(X,De,N),be=new i8(Ae),Fe=new b3(C,A,ee,Xe,De,gt,be),we=new t4(C,Ae),Ee=new L3,Ye=new z3(Xe),et=new QM(C,A,ee,_e,fe,g,h),Ze=new H3(C,fe,De),K=new n4(X,Ie,De,_e),Be=new t8(X,Xe,Ie),mt=new u8(X,Xe,Ie),Ie.programs=Fe.programs,C.capabilities=De,C.extensions=Xe,C.properties=Ae,C.renderLists=Ee,C.shadowMap=Ze,C.state=_e,C.info=Ie}Oe();const Se=new Q3(C,X);this.xr=Se,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const D=Xe.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=Xe.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(D){D!==void 0&&(H=D,this.setSize(ne,re,!1))},this.getSize=function(D){return D.set(ne,re)},this.setSize=function(D,ae,xe=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=D,re=ae,t.width=Math.floor(D*H),t.height=Math.floor(ae*H),xe===!0&&(t.style.width=D+"px",t.style.height=ae+"px"),this.setViewport(0,0,D,ae)},this.getDrawingBufferSize=function(D){return D.set(ne*H,re*H).floor()},this.setDrawingBufferSize=function(D,ae,xe){ne=D,re=ae,H=xe,t.width=Math.floor(D*xe),t.height=Math.floor(ae*xe),this.setViewport(0,0,D,ae)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(O)},this.setViewport=function(D,ae,xe,ye){D.isVector4?O.set(D.x,D.y,D.z,D.w):O.set(D,ae,xe,ye),_e.viewport(F.copy(O).multiplyScalar(H).round())},this.getScissor=function(D){return D.copy(j)},this.setScissor=function(D,ae,xe,ye){D.isVector4?j.set(D.x,D.y,D.z,D.w):j.set(D,ae,xe,ye),_e.scissor(B.copy(j).multiplyScalar(H).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(D){_e.setScissorTest(Te=D)},this.setOpaqueSort=function(D){de=D},this.setTransparentSort=function(D){q=D},this.getClearColor=function(D){return D.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor.apply(et,arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha.apply(et,arguments)},this.clear=function(D=!0,ae=!0,xe=!0){let ye=0;if(D){let ce=!1;if(U!==null){const He=U.texture.format;ce=He===tf||He===ef||He===Qh}if(ce){const He=U.texture.type,Ve=He===Ir||He===Ns||He===Bo||He===Da||He===$h||He===Kh,ut=et.getClearColor(),lt=et.getClearAlpha(),Et=ut.r,wt=ut.g,rt=ut.b;Ve?(E[0]=Et,E[1]=wt,E[2]=rt,E[3]=lt,X.clearBufferuiv(X.COLOR,0,E)):(w[0]=Et,w[1]=wt,w[2]=rt,w[3]=lt,X.clearBufferiv(X.COLOR,0,w))}else ye|=X.COLOR_BUFFER_BIT}ae&&(ye|=X.DEPTH_BUFFER_BIT),xe&&(ye|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",qe,!1),Ee.dispose(),Ye.dispose(),Ae.dispose(),A.dispose(),ee.dispose(),fe.dispose(),gt.dispose(),K.dispose(),Fe.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",li),Se.removeEventListener("sessionend",cn),Zn.stop()};function Ce(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;const D=Ie.autoReset,ae=Ze.enabled,xe=Ze.autoUpdate,ye=Ze.needsUpdate,ce=Ze.type;Oe(),Ie.autoReset=D,Ze.enabled=ae,Ze.autoUpdate=xe,Ze.needsUpdate=ye,Ze.type=ce}function qe(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function at(D){const ae=D.target;ae.removeEventListener("dispose",at),Ot(ae)}function Ot(D){Yt(D),Ae.remove(D)}function Yt(D){const ae=Ae.get(D).programs;ae!==void 0&&(ae.forEach(function(xe){Fe.releaseProgram(xe)}),D.isShaderMaterial&&Fe.releaseShaderCache(D))}this.renderBufferDirect=function(D,ae,xe,ye,ce,He){ae===null&&(ae=Pe);const Ve=ce.isMesh&&ce.matrixWorld.determinant()<0,ut=_i(D,ae,xe,ye,ce);_e.setMaterial(ye,Ve);let lt=xe.index,Et=1;if(ye.wireframe===!0){if(lt=le.getWireframeAttribute(xe),lt===void 0)return;Et=2}const wt=xe.drawRange,rt=xe.attributes.position;let Pt=wt.start*Et,At=(wt.start+wt.count)*Et;He!==null&&(Pt=Math.max(Pt,He.start*Et),At=Math.min(At,(He.start+He.count)*Et)),lt!==null?(Pt=Math.max(Pt,0),At=Math.min(At,lt.count)):rt!=null&&(Pt=Math.max(Pt,0),At=Math.min(At,rt.count));const Ct=At-Pt;if(Ct<0||Ct===1/0)return;gt.setup(ce,ye,ut,xe,lt);let wn,vt=Be;if(lt!==null&&(wn=me.get(lt),vt=mt,vt.setIndex(wn)),ce.isMesh)ye.wireframe===!0?(_e.setLineWidth(ye.wireframeLinewidth*ze()),vt.setMode(X.LINES)):vt.setMode(X.TRIANGLES);else if(ce.isLine){let ht=ye.linewidth;ht===void 0&&(ht=1),_e.setLineWidth(ht*ze()),ce.isLineSegments?vt.setMode(X.LINES):ce.isLineLoop?vt.setMode(X.LINE_LOOP):vt.setMode(X.LINE_STRIP)}else ce.isPoints?vt.setMode(X.POINTS):ce.isSprite&&vt.setMode(X.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)vt.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))vt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{const ht=ce._multiDrawStarts,Re=ce._multiDrawCounts,Ke=ce._multiDrawCount,St=lt?me.get(lt).bytesPerElement:1,Lt=Ae.get(ye).currentProgram.getUniforms();for(let _t=0;_t<Ke;_t++)Lt.setValue(X,"_gl_DrawID",_t),vt.render(ht[_t]/St,Re[_t])}else if(ce.isInstancedMesh)vt.renderInstances(Pt,Ct,ce.count);else if(xe.isInstancedBufferGeometry){const ht=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,Re=Math.min(xe.instanceCount,ht);vt.renderInstances(Pt,Ct,Re)}else vt.render(Pt,Ct)};function it(D,ae,xe){D.transparent===!0&&D.side===Wn&&D.forceSinglePass===!1?(D.side=Kn,D.needsUpdate=!0,nn(D,ae,xe),D.side=Dr,D.needsUpdate=!0,nn(D,ae,xe),D.side=Wn):nn(D,ae,xe)}this.compile=function(D,ae,xe=null){xe===null&&(xe=D),y=Ye.get(xe),y.init(ae),T.push(y),xe.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ae.layers)&&(y.pushLight(ce),ce.castShadow&&y.pushShadow(ce))}),D!==xe&&D.traverseVisible(function(ce){ce.isLight&&ce.layers.test(ae.layers)&&(y.pushLight(ce),ce.castShadow&&y.pushShadow(ce))}),y.setupLights();const ye=new Set;return D.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;const He=ce.material;if(He)if(Array.isArray(He))for(let Ve=0;Ve<He.length;Ve++){const ut=He[Ve];it(ut,xe,ce),ye.add(ut)}else it(He,xe,ce),ye.add(He)}),T.pop(),y=null,ye},this.compileAsync=function(D,ae,xe=null){const ye=this.compile(D,ae,xe);return new Promise(ce=>{function He(){if(ye.forEach(function(Ve){Ae.get(Ve).currentProgram.isReady()&&ye.delete(Ve)}),ye.size===0){ce(D);return}setTimeout(He,10)}Xe.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let kt=null;function It(D){kt&&kt(D)}function li(){Zn.stop()}function cn(){Zn.start()}const Zn=new ng;Zn.setAnimationLoop(It),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(D){kt=D,Se.setAnimationLoop(D),D===null?Zn.stop():Zn.start()},Se.addEventListener("sessionstart",li),Se.addEventListener("sessionend",cn),this.render=function(D,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(ae),ae=Se.getCamera()),D.isScene===!0&&D.onBeforeRender(C,D,ae,U),y=Ye.get(D,T.length),y.init(ae),T.push(y),$.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),Y.setFromProjectionMatrix($),pe=this.localClippingEnabled,ie=be.init(this.clippingPlanes,pe),x=Ee.get(D,L.length),x.init(),L.push(x),Se.enabled===!0&&Se.isPresenting===!0){const He=C.xr.getDepthSensingMesh();He!==null&&Jn(He,ae,-1/0,C.sortObjects)}Jn(D,ae,0,C.sortObjects),x.finish(),C.sortObjects===!0&&x.sort(de,q),Le=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Le&&et.addToRenderList(x,D),this.info.render.frame++,ie===!0&&be.beginShadows();const xe=y.state.shadowsArray;Ze.render(xe,D,ae),ie===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();const ye=x.opaque,ce=x.transmissive;if(y.setupLights(),ae.isArrayCamera){const He=ae.cameras;if(ce.length>0)for(let Ve=0,ut=He.length;Ve<ut;Ve++){const lt=He[Ve];ui(ye,ce,D,lt)}Le&&et.render(D);for(let Ve=0,ut=He.length;Ve<ut;Ve++){const lt=He[Ve];ci(x,D,lt,lt.viewport)}}else ce.length>0&&ui(ye,ce,D,ae),Le&&et.render(D),ci(x,D,ae);U!==null&&(N.updateMultisampleRenderTarget(U),N.updateRenderTargetMipmap(U)),D.isScene===!0&&D.onAfterRender(C,D,ae),gt.resetDefaultState(),b=-1,P=null,T.pop(),T.length>0?(y=T[T.length-1],ie===!0&&be.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,L.pop(),L.length>0?x=L[L.length-1]:x=null};function Jn(D,ae,xe,ye){if(D.visible===!1)return;if(D.layers.test(ae.layers)){if(D.isGroup)xe=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(ae);else if(D.isLight)y.pushLight(D),D.castShadow&&y.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||Y.intersectsSprite(D)){ye&&ue.setFromMatrixPosition(D.matrixWorld).applyMatrix4($);const Ve=fe.update(D),ut=D.material;ut.visible&&x.push(D,Ve,ut,xe,ue.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||Y.intersectsObject(D))){const Ve=fe.update(D),ut=D.material;if(ye&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),ue.copy(D.boundingSphere.center)):(Ve.boundingSphere===null&&Ve.computeBoundingSphere(),ue.copy(Ve.boundingSphere.center)),ue.applyMatrix4(D.matrixWorld).applyMatrix4($)),Array.isArray(ut)){const lt=Ve.groups;for(let Et=0,wt=lt.length;Et<wt;Et++){const rt=lt[Et],Pt=ut[rt.materialIndex];Pt&&Pt.visible&&x.push(D,Ve,Pt,xe,ue.z,rt)}}else ut.visible&&x.push(D,Ve,ut,xe,ue.z,null)}}const He=D.children;for(let Ve=0,ut=He.length;Ve<ut;Ve++)Jn(He[Ve],ae,xe,ye)}function ci(D,ae,xe,ye){const ce=D.opaque,He=D.transmissive,Ve=D.transparent;y.setupLightsView(xe),ie===!0&&be.setGlobalState(C.clippingPlanes,xe),ye&&_e.viewport(F.copy(ye)),ce.length>0&&pn(ce,ae,xe),He.length>0&&pn(He,ae,xe),Ve.length>0&&pn(Ve,ae,xe),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ui(D,ae,xe,ye){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ye.id]===void 0&&(y.state.transmissionRenderTarget[ye.id]=new Ii(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?Rr:Ir,minFilter:ss,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Vt.workingColorSpace}));const He=y.state.transmissionRenderTarget[ye.id],Ve=ye.viewport||F;He.setSize(Ve.z,Ve.w);const ut=C.getRenderTarget();C.setRenderTarget(He),C.getClearColor(Q),oe=C.getClearAlpha(),oe<1&&C.setClearColor(16777215,.5),C.clear(),Le&&et.render(xe);const lt=C.toneMapping;C.toneMapping=as;const Et=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),y.setupLightsView(ye),ie===!0&&be.setGlobalState(C.clippingPlanes,ye),pn(D,xe,ye),N.updateMultisampleRenderTarget(He),N.updateRenderTargetMipmap(He),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let rt=0,Pt=ae.length;rt<Pt;rt++){const At=ae[rt],Ct=At.object,wn=At.geometry,vt=At.material,ht=At.group;if(vt.side===Wn&&Ct.layers.test(ye.layers)){const Re=vt.side;vt.side=Kn,vt.needsUpdate=!0,sr(Ct,xe,ye,wn,vt,ht),vt.side=Re,vt.needsUpdate=!0,wt=!0}}wt===!0&&(N.updateMultisampleRenderTarget(He),N.updateRenderTargetMipmap(He))}C.setRenderTarget(ut),C.setClearColor(Q,oe),Et!==void 0&&(ye.viewport=Et),C.toneMapping=lt}function pn(D,ae,xe){const ye=ae.isScene===!0?ae.overrideMaterial:null;for(let ce=0,He=D.length;ce<He;ce++){const Ve=D[ce],ut=Ve.object,lt=Ve.geometry,Et=ye===null?Ve.material:ye,wt=Ve.group;ut.layers.test(xe.layers)&&sr(ut,ae,xe,lt,Et,wt)}}function sr(D,ae,xe,ye,ce,He){D.onBeforeRender(C,ae,xe,ye,ce,He),D.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ce.onBeforeRender(C,ae,xe,ye,D,He),ce.transparent===!0&&ce.side===Wn&&ce.forceSinglePass===!1?(ce.side=Kn,ce.needsUpdate=!0,C.renderBufferDirect(xe,ae,ye,ce,D,He),ce.side=Dr,ce.needsUpdate=!0,C.renderBufferDirect(xe,ae,ye,ce,D,He),ce.side=Wn):C.renderBufferDirect(xe,ae,ye,ce,D,He),D.onAfterRender(C,ae,xe,ye,ce,He)}function nn(D,ae,xe){ae.isScene!==!0&&(ae=Pe);const ye=Ae.get(D),ce=y.state.lights,He=y.state.shadowsArray,Ve=ce.state.version,ut=Fe.getParameters(D,ce.state,He,ae,xe),lt=Fe.getProgramCacheKey(ut);let Et=ye.programs;ye.environment=D.isMeshStandardMaterial?ae.environment:null,ye.fog=ae.fog,ye.envMap=(D.isMeshStandardMaterial?ee:A).get(D.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&D.envMap===null?ae.environmentRotation:D.envMapRotation,Et===void 0&&(D.addEventListener("dispose",at),Et=new Map,ye.programs=Et);let wt=Et.get(lt);if(wt!==void 0){if(ye.currentProgram===wt&&ye.lightsStateVersion===Ve)return En(D,ut),wt}else ut.uniforms=Fe.getUniforms(D),D.onBeforeCompile(ut,C),wt=Fe.acquireProgram(ut,lt),Et.set(lt,wt),ye.uniforms=ut.uniforms;const rt=ye.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(rt.clippingPlanes=be.uniform),En(D,ut),ye.needsLights=rn(D),ye.lightsStateVersion=Ve,ye.needsLights&&(rt.ambientLightColor.value=ce.state.ambient,rt.lightProbe.value=ce.state.probe,rt.directionalLights.value=ce.state.directional,rt.directionalLightShadows.value=ce.state.directionalShadow,rt.spotLights.value=ce.state.spot,rt.spotLightShadows.value=ce.state.spotShadow,rt.rectAreaLights.value=ce.state.rectArea,rt.ltc_1.value=ce.state.rectAreaLTC1,rt.ltc_2.value=ce.state.rectAreaLTC2,rt.pointLights.value=ce.state.point,rt.pointLightShadows.value=ce.state.pointShadow,rt.hemisphereLights.value=ce.state.hemi,rt.directionalShadowMap.value=ce.state.directionalShadowMap,rt.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,rt.spotShadowMap.value=ce.state.spotShadowMap,rt.spotLightMatrix.value=ce.state.spotLightMatrix,rt.spotLightMap.value=ce.state.spotLightMap,rt.pointShadowMap.value=ce.state.pointShadowMap,rt.pointShadowMatrix.value=ce.state.pointShadowMatrix),ye.currentProgram=wt,ye.uniformsList=null,wt}function xi(D){if(D.uniformsList===null){const ae=D.currentProgram.getUniforms();D.uniformsList=Cc.seqWithValue(ae.seq,D.uniforms)}return D.uniformsList}function En(D,ae){const xe=Ae.get(D);xe.outputColorSpace=ae.outputColorSpace,xe.batching=ae.batching,xe.batchingColor=ae.batchingColor,xe.instancing=ae.instancing,xe.instancingColor=ae.instancingColor,xe.instancingMorph=ae.instancingMorph,xe.skinning=ae.skinning,xe.morphTargets=ae.morphTargets,xe.morphNormals=ae.morphNormals,xe.morphColors=ae.morphColors,xe.morphTargetsCount=ae.morphTargetsCount,xe.numClippingPlanes=ae.numClippingPlanes,xe.numIntersection=ae.numClipIntersection,xe.vertexAlphas=ae.vertexAlphas,xe.vertexTangents=ae.vertexTangents,xe.toneMapping=ae.toneMapping}function _i(D,ae,xe,ye,ce){ae.isScene!==!0&&(ae=Pe),N.resetTextureUnits();const He=ae.fog,Ve=ye.isMeshStandardMaterial?ae.environment:null,ut=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Fa,lt=(ye.isMeshStandardMaterial?ee:A).get(ye.envMap||Ve),Et=ye.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,wt=!!xe.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),rt=!!xe.morphAttributes.position,Pt=!!xe.morphAttributes.normal,At=!!xe.morphAttributes.color;let Ct=as;ye.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ct=C.toneMapping);const wn=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,vt=wn!==void 0?wn.length:0,ht=Ae.get(ye),Re=y.state.lights;if(ie===!0&&(pe===!0||D!==P)){const Wt=D===P&&ye.id===b;be.setState(ye,D,Wt)}let Ke=!1;ye.version===ht.__version?(ht.needsLights&&ht.lightsStateVersion!==Re.state.version||ht.outputColorSpace!==ut||ce.isBatchedMesh&&ht.batching===!1||!ce.isBatchedMesh&&ht.batching===!0||ce.isBatchedMesh&&ht.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&ht.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&ht.instancing===!1||!ce.isInstancedMesh&&ht.instancing===!0||ce.isSkinnedMesh&&ht.skinning===!1||!ce.isSkinnedMesh&&ht.skinning===!0||ce.isInstancedMesh&&ht.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&ht.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&ht.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&ht.instancingMorph===!1&&ce.morphTexture!==null||ht.envMap!==lt||ye.fog===!0&&ht.fog!==He||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==be.numPlanes||ht.numIntersection!==be.numIntersection)||ht.vertexAlphas!==Et||ht.vertexTangents!==wt||ht.morphTargets!==rt||ht.morphNormals!==Pt||ht.morphColors!==At||ht.toneMapping!==Ct||ht.morphTargetsCount!==vt)&&(Ke=!0):(Ke=!0,ht.__version=ye.version);let St=ht.currentProgram;Ke===!0&&(St=nn(ye,ae,ce));let Lt=!1,_t=!1,Nt=!1;const xt=St.getUniforms(),en=ht.uniforms;if(_e.useProgram(St.program)&&(Lt=!0,_t=!0,Nt=!0),ye.id!==b&&(b=ye.id,_t=!0),Lt||P!==D){_e.buffers.depth.getReversed()?(se.copy(D.projectionMatrix),Yx(se),qx(se),xt.setValue(X,"projectionMatrix",se)):xt.setValue(X,"projectionMatrix",D.projectionMatrix),xt.setValue(X,"viewMatrix",D.matrixWorldInverse);const un=xt.map.cameraPosition;un!==void 0&&un.setValue(X,he.setFromMatrixPosition(D.matrixWorld)),De.logarithmicDepthBuffer&&xt.setValue(X,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&xt.setValue(X,"isOrthographic",D.isOrthographicCamera===!0),P!==D&&(P=D,_t=!0,Nt=!0)}if(ce.isSkinnedMesh){xt.setOptional(X,ce,"bindMatrix"),xt.setOptional(X,ce,"bindMatrixInverse");const Wt=ce.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),xt.setValue(X,"boneTexture",Wt.boneTexture,N))}ce.isBatchedMesh&&(xt.setOptional(X,ce,"batchingTexture"),xt.setValue(X,"batchingTexture",ce._matricesTexture,N),xt.setOptional(X,ce,"batchingIdTexture"),xt.setValue(X,"batchingIdTexture",ce._indirectTexture,N),xt.setOptional(X,ce,"batchingColorTexture"),ce._colorsTexture!==null&&xt.setValue(X,"batchingColorTexture",ce._colorsTexture,N));const bt=xe.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&Qe.update(ce,xe,St),(_t||ht.receiveShadow!==ce.receiveShadow)&&(ht.receiveShadow=ce.receiveShadow,xt.setValue(X,"receiveShadow",ce.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(en.envMap.value=lt,en.flipEnvMap.value=lt.isCubeTexture&&lt.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&ae.environment!==null&&(en.envMapIntensity.value=ae.environmentIntensity),_t&&(xt.setValue(X,"toneMappingExposure",C.toneMappingExposure),ht.needsLights&&Ni(en,Nt),He&&ye.fog===!0&&we.refreshFogUniforms(en,He),we.refreshMaterialUniforms(en,ye,H,re,y.state.transmissionRenderTarget[D.id]),Cc.upload(X,xi(ht),en,N)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Cc.upload(X,xi(ht),en,N),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&xt.setValue(X,"center",ce.center),xt.setValue(X,"modelViewMatrix",ce.modelViewMatrix),xt.setValue(X,"normalMatrix",ce.normalMatrix),xt.setValue(X,"modelMatrix",ce.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){const Wt=ye.uniformsGroups;for(let un=0,mn=Wt.length;un<mn;un++){const yi=Wt[un];K.update(yi,St),K.bind(yi,St)}}return St}function Ni(D,ae){D.ambientLightColor.needsUpdate=ae,D.lightProbe.needsUpdate=ae,D.directionalLights.needsUpdate=ae,D.directionalLightShadows.needsUpdate=ae,D.pointLights.needsUpdate=ae,D.pointLightShadows.needsUpdate=ae,D.spotLights.needsUpdate=ae,D.spotLightShadows.needsUpdate=ae,D.rectAreaLights.needsUpdate=ae,D.hemisphereLights.needsUpdate=ae}function rn(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(D,ae,xe){Ae.get(D.texture).__webglTexture=ae,Ae.get(D.depthTexture).__webglTexture=xe;const ye=Ae.get(D);ye.__hasExternalTextures=!0,ye.__autoAllocateDepthBuffer=xe===void 0,ye.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ye.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,ae){const xe=Ae.get(D);xe.__webglFramebuffer=ae,xe.__useDefaultFramebuffer=ae===void 0},this.setRenderTarget=function(D,ae=0,xe=0){U=D,I=ae,z=xe;let ye=!0,ce=null,He=!1,Ve=!1;if(D){const lt=Ae.get(D);if(lt.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(X.FRAMEBUFFER,null),ye=!1;else if(lt.__webglFramebuffer===void 0)N.setupRenderTarget(D);else if(lt.__hasExternalTextures)N.rebindTextures(D,Ae.get(D.texture).__webglTexture,Ae.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const rt=D.depthTexture;if(lt.__boundDepthTexture!==rt){if(rt!==null&&Ae.has(rt)&&(D.width!==rt.image.width||D.height!==rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(D)}}const Et=D.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(Ve=!0);const wt=Ae.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(wt[ae])?ce=wt[ae][xe]:ce=wt[ae],He=!0):D.samples>0&&N.useMultisampledRTT(D)===!1?ce=Ae.get(D).__webglMultisampledFramebuffer:Array.isArray(wt)?ce=wt[xe]:ce=wt,F.copy(D.viewport),B.copy(D.scissor),V=D.scissorTest}else F.copy(O).multiplyScalar(H).floor(),B.copy(j).multiplyScalar(H).floor(),V=Te;if(_e.bindFramebuffer(X.FRAMEBUFFER,ce)&&ye&&_e.drawBuffers(D,ce),_e.viewport(F),_e.scissor(B),_e.setScissorTest(V),He){const lt=Ae.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+ae,lt.__webglTexture,xe)}else if(Ve){const lt=Ae.get(D.texture),Et=ae||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,lt.__webglTexture,xe||0,Et)}b=-1},this.readRenderTargetPixels=function(D,ae,xe,ye,ce,He,Ve){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ut=Ae.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(ut=ut[Ve]),ut){_e.bindFramebuffer(X.FRAMEBUFFER,ut);try{const lt=D.texture,Et=lt.format,wt=lt.type;if(!De.textureFormatReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=D.width-ye&&xe>=0&&xe<=D.height-ce&&X.readPixels(ae,xe,ye,ce,ft.convert(Et),ft.convert(wt),He)}finally{const lt=U!==null?Ae.get(U).__webglFramebuffer:null;_e.bindFramebuffer(X.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(D,ae,xe,ye,ce,He,Ve){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ut=Ae.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Ve!==void 0&&(ut=ut[Ve]),ut){const lt=D.texture,Et=lt.format,wt=lt.type;if(!De.textureFormatReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ae>=0&&ae<=D.width-ye&&xe>=0&&xe<=D.height-ce){_e.bindFramebuffer(X.FRAMEBUFFER,ut);const rt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,rt),X.bufferData(X.PIXEL_PACK_BUFFER,He.byteLength,X.STREAM_READ),X.readPixels(ae,xe,ye,ce,ft.convert(Et),ft.convert(wt),0);const Pt=U!==null?Ae.get(U).__webglFramebuffer:null;_e.bindFramebuffer(X.FRAMEBUFFER,Pt);const At=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Xx(X,At,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,rt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,He),X.deleteBuffer(rt),X.deleteSync(At),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,ae=null,xe=0){D.isTexture!==!0&&(Lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ae=arguments[0]||null,D=arguments[1]);const ye=Math.pow(2,-xe),ce=Math.floor(D.image.width*ye),He=Math.floor(D.image.height*ye),Ve=ae!==null?ae.x:0,ut=ae!==null?ae.y:0;N.setTexture2D(D,0),X.copyTexSubImage2D(X.TEXTURE_2D,xe,0,0,Ve,ut,ce,He),_e.unbindTexture()},this.copyTextureToTexture=function(D,ae,xe=null,ye=null,ce=0){D.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture function signature has changed."),ye=arguments[0]||null,D=arguments[1],ae=arguments[2],ce=arguments[3]||0,xe=null);let He,Ve,ut,lt,Et,wt,rt,Pt,At;const Ct=D.isCompressedTexture?D.mipmaps[ce]:D.image;xe!==null?(He=xe.max.x-xe.min.x,Ve=xe.max.y-xe.min.y,ut=xe.isBox3?xe.max.z-xe.min.z:1,lt=xe.min.x,Et=xe.min.y,wt=xe.isBox3?xe.min.z:0):(He=Ct.width,Ve=Ct.height,ut=Ct.depth||1,lt=0,Et=0,wt=0),ye!==null?(rt=ye.x,Pt=ye.y,At=ye.z):(rt=0,Pt=0,At=0);const wn=ft.convert(ae.format),vt=ft.convert(ae.type);let ht;ae.isData3DTexture?(N.setTexture3D(ae,0),ht=X.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(N.setTexture2DArray(ae,0),ht=X.TEXTURE_2D_ARRAY):(N.setTexture2D(ae,0),ht=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,ae.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,ae.unpackAlignment);const Re=X.getParameter(X.UNPACK_ROW_LENGTH),Ke=X.getParameter(X.UNPACK_IMAGE_HEIGHT),St=X.getParameter(X.UNPACK_SKIP_PIXELS),Lt=X.getParameter(X.UNPACK_SKIP_ROWS),_t=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ct.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ct.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,lt),X.pixelStorei(X.UNPACK_SKIP_ROWS,Et),X.pixelStorei(X.UNPACK_SKIP_IMAGES,wt);const Nt=D.isDataArrayTexture||D.isData3DTexture,xt=ae.isDataArrayTexture||ae.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const en=Ae.get(D),bt=Ae.get(ae),Wt=Ae.get(en.__renderTarget),un=Ae.get(bt.__renderTarget);_e.bindFramebuffer(X.READ_FRAMEBUFFER,Wt.__webglFramebuffer),_e.bindFramebuffer(X.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let mn=0;mn<ut;mn++)Nt&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ae.get(D).__webglTexture,ce,wt+mn),D.isDepthTexture?(xt&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ae.get(ae).__webglTexture,ce,At+mn),X.blitFramebuffer(lt,Et,He,Ve,rt,Pt,He,Ve,X.DEPTH_BUFFER_BIT,X.NEAREST)):xt?X.copyTexSubImage3D(ht,ce,rt,Pt,At+mn,lt,Et,He,Ve):X.copyTexSubImage2D(ht,ce,rt,Pt,At+mn,lt,Et,He,Ve);_e.bindFramebuffer(X.READ_FRAMEBUFFER,null),_e.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else xt?D.isDataTexture||D.isData3DTexture?X.texSubImage3D(ht,ce,rt,Pt,At,He,Ve,ut,wn,vt,Ct.data):ae.isCompressedArrayTexture?X.compressedTexSubImage3D(ht,ce,rt,Pt,At,He,Ve,ut,wn,Ct.data):X.texSubImage3D(ht,ce,rt,Pt,At,He,Ve,ut,wn,vt,Ct):D.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,ce,rt,Pt,He,Ve,wn,vt,Ct.data):D.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,ce,rt,Pt,Ct.width,Ct.height,wn,Ct.data):X.texSubImage2D(X.TEXTURE_2D,ce,rt,Pt,He,Ve,wn,vt,Ct);X.pixelStorei(X.UNPACK_ROW_LENGTH,Re),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ke),X.pixelStorei(X.UNPACK_SKIP_PIXELS,St),X.pixelStorei(X.UNPACK_SKIP_ROWS,Lt),X.pixelStorei(X.UNPACK_SKIP_IMAGES,_t),ce===0&&ae.generateMipmaps&&X.generateMipmap(ht),_e.unbindTexture()},this.copyTextureToTexture3D=function(D,ae,xe=null,ye=null,ce=0){return D.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),xe=arguments[0]||null,ye=arguments[1]||null,D=arguments[2],ae=arguments[3],ce=arguments[4]||0),Lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,ae,xe,ye,ce)},this.initRenderTarget=function(D){Ae.get(D).__webglFramebuffer===void 0&&N.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?N.setTextureCube(D,0):D.isData3DTexture?N.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?N.setTexture2DArray(D,0):N.setTexture2D(D,0),_e.unbindTexture()},this.resetState=function(){I=0,z=0,U=null,_e.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ar}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}}class of{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new tt(e),this.density=t}clone(){return new of(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}let Uo=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nr,this.environmentIntensity=1,this.environmentRotation=new Nr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};class i4{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Hh,this.updateRanges=[],this.version=0,this.uuid=Pr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let a=0,l=this.stride;a<l;a++)this.array[e+a]=t.array[r+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Yn=new Z;class Ic{constructor(e,t,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Yn.fromBufferAttribute(this,t),Yn.applyMatrix4(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Yn.fromBufferAttribute(this,t),Yn.applyNormalMatrix(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Yn.fromBufferAttribute(this,t),Yn.transformDirection(e),this.setXYZ(t,Yn.x,Yn.y,Yn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=Zi(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Zt(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zi(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),r=Zt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),r=Zt(r,this.array),a=Zt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Zt(t,this.array),r=Zt(r,this.array),a=Zt(a,this.array),l=Zt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ic(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lg extends ka{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ya;const To=new Z,Ma=new Z,Sa=new Z,Ea=new je,Ao=new je,cg=new $t,fc=new Z,Co=new Z,pc=new Z,Um=new je,$d=new je,Fm=new je;class r4 extends Cn{constructor(e=new lg){if(super(),this.isSprite=!0,this.type="Sprite",ya===void 0){ya=new fn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new i4(t,5);ya.setIndex([0,1,2,0,2,3]),ya.setAttribute("position",new Ic(r,3,0,!1)),ya.setAttribute("uv",new Ic(r,2,3,!1))}this.geometry=ya,this.material=e,this.center=new je(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ma.setFromMatrixScale(this.matrixWorld),cg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Sa.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ma.multiplyScalar(-Sa.z);const r=this.material.rotation;let a,l;r!==0&&(l=Math.cos(r),a=Math.sin(r));const c=this.center;mc(fc.set(-.5,-.5,0),Sa,c,Ma,a,l),mc(Co.set(.5,-.5,0),Sa,c,Ma,a,l),mc(pc.set(.5,.5,0),Sa,c,Ma,a,l),Um.set(0,0),$d.set(1,0),Fm.set(1,1);let d=e.ray.intersectTriangle(fc,Co,pc,!1,To);if(d===null&&(mc(Co.set(-.5,.5,0),Sa,c,Ma,a,l),$d.set(0,1),d=e.ray.intersectTriangle(fc,pc,Co,!1,To),d===null))return;const h=e.ray.origin.distanceTo(To);h<e.near||h>e.far||t.push({distance:h,point:To.clone(),uv:Ri.getInterpolation(To,fc,Co,pc,Um,$d,Fm,new je),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function mc(s,e,t,r,a,l){Ea.subVectors(s,t).addScalar(.5).multiply(r),a!==void 0?(Ao.x=l*Ea.x-a*Ea.y,Ao.y=a*Ea.x+l*Ea.y):Ao.copy(Ea),s.copy(e),s.x+=Ao.x,s.y+=Ao.y,s.applyMatrix4(cg)}class s4 extends zn{constructor(e=null,t=1,r=1,a,l,c,d,h,m=vi,p=vi,v,_){super(null,c,d,h,m,p,a,l,v,_),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zm extends hn{constructor(e,t,r,a=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const wa=new $t,Om=new $t,gc=[],km=new Us,a4=new $t,bo=new Xt,Ro=new Oa;class Fo extends Xt{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new zm(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<r;a++)this.setMatrixAt(a,a4)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Us),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,wa),km.copy(e.boundingBox).applyMatrix4(wa),this.boundingBox.union(km)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Oa),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,wa),Ro.copy(e.boundingSphere).applyMatrix4(wa),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,a=this.morphTexture.source.data.data,l=r.length+1,c=e*l+1;for(let d=0;d<r.length;d++)r[d]=a[c+d]}raycast(e,t){const r=this.matrixWorld,a=this.count;if(bo.geometry=this.geometry,bo.material=this.material,bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(r),e.ray.intersectsSphere(Ro)!==!1))for(let l=0;l<a;l++){this.getMatrixAt(l,wa),Om.multiplyMatrices(r,wa),bo.matrixWorld=Om,bo.raycast(e,gc);for(let c=0,d=gc.length;c<d;c++){const h=gc[c];h.instanceId=l,h.object=this,t.push(h)}gc.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new zm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const r=t.morphTargetInfluences,a=r.length+1;this.morphTexture===null&&(this.morphTexture=new s4(new Float32Array(a*this.count),a,this.count,Jh,ir));const l=this.morphTexture.source.data.data;let c=0;for(let m=0;m<r.length;m++)c+=r[m];const d=this.geometry.morphTargetsRelative?1:1-c,h=a*e;l[h]=d,l.set(r,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ug extends ka{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bm=new $t,Wh=new X1,vc=new Oa,xc=new Z;class Go extends Cn{constructor(e=new fn,t=new ug){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),vc.copy(r.boundingSphere),vc.applyMatrix4(a),vc.radius+=l,e.ray.intersectsSphere(vc)===!1)return;Bm.copy(a).invert(),Wh.copy(e.ray).applyMatrix4(Bm);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,m=r.index,v=r.attributes.position;if(m!==null){const _=Math.max(0,c.start),g=Math.min(m.count,c.start+c.count);for(let E=_,w=g;E<w;E++){const x=m.getX(E);xc.fromBufferAttribute(v,x),Vm(xc,x,h,a,e,t,this)}}else{const _=Math.max(0,c.start),g=Math.min(v.count,c.start+c.count);for(let E=_,w=g;E<w;E++)xc.fromBufferAttribute(v,E),Vm(xc,E,h,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Vm(s,e,t,r,a,l,c){const d=Wh.distanceSqToPoint(s);if(d<t){const h=new Z;Wh.closestPointToPoint(s,h),h.applyMatrix4(r);const m=a.ray.origin.distanceTo(h);if(m<a.near||m>a.far)return;l.push({distance:m,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class ls extends zn{constructor(e,t,r,a,l,c,d,h,m){super(e,t,r,a,l,c,d,h,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rr{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,a=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),l+=r.distanceTo(a),t.push(l),a=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let a=0;const l=r.length;let c;t?c=t:c=e*r[l-1];let d=0,h=l-1,m;for(;d<=h;)if(a=Math.floor(d+(h-d)/2),m=r[a]-c,m<0)d=a+1;else if(m>0)h=a-1;else{h=a;break}if(a=h,r[a]===c)return a/(l-1);const p=r[a],_=r[a+1]-p,g=(c-p)/_;return(a+g)/(l-1)}getTangent(e,t){let a=e-1e-4,l=e+1e-4;a<0&&(a=0),l>1&&(l=1);const c=this.getPoint(a),d=this.getPoint(l),h=t||(c.isVector2?new je:new Z);return h.copy(d).sub(c).normalize(),h}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new Z,a=[],l=[],c=[],d=new Z,h=new $t;for(let g=0;g<=e;g++){const E=g/e;a[g]=this.getTangentAt(E,new Z)}l[0]=new Z,c[0]=new Z;let m=Number.MAX_VALUE;const p=Math.abs(a[0].x),v=Math.abs(a[0].y),_=Math.abs(a[0].z);p<=m&&(m=p,r.set(1,0,0)),v<=m&&(m=v,r.set(0,1,0)),_<=m&&r.set(0,0,1),d.crossVectors(a[0],r).normalize(),l[0].crossVectors(a[0],d),c[0].crossVectors(a[0],l[0]);for(let g=1;g<=e;g++){if(l[g]=l[g-1].clone(),c[g]=c[g-1].clone(),d.crossVectors(a[g-1],a[g]),d.length()>Number.EPSILON){d.normalize();const E=Math.acos(Nn(a[g-1].dot(a[g]),-1,1));l[g].applyMatrix4(h.makeRotationAxis(d,E))}c[g].crossVectors(a[g],l[g])}if(t===!0){let g=Math.acos(Nn(l[0].dot(l[e]),-1,1));g/=e,a[0].dot(d.crossVectors(l[0],l[e]))>0&&(g=-g);for(let E=1;E<=e;E++)l[E].applyMatrix4(h.makeRotationAxis(a[E],g*E)),c[E].crossVectors(a[E],l[E])}return{tangents:a,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class lf extends rr{constructor(e=0,t=0,r=1,a=1,l=0,c=Math.PI*2,d=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=a,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=d,this.aRotation=h}getPoint(e,t=new je){const r=t,a=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=a;for(;l>a;)l-=a;l<Number.EPSILON&&(c?l=0:l=a),this.aClockwise===!0&&!c&&(l===a?l=-a:l=l-a);const d=this.aStartAngle+e*l;let h=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const p=Math.cos(this.aRotation),v=Math.sin(this.aRotation),_=h-this.aX,g=m-this.aY;h=_*p-g*v+this.aX,m=_*v+g*p+this.aY}return r.set(h,m)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class o4 extends lf{constructor(e,t,r,a,l,c){super(e,t,r,r,a,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function cf(){let s=0,e=0,t=0,r=0;function a(l,c,d,h){s=l,e=d,t=-3*l+3*c-2*d-h,r=2*l-2*c+d+h}return{initCatmullRom:function(l,c,d,h,m){a(c,d,m*(d-l),m*(h-c))},initNonuniformCatmullRom:function(l,c,d,h,m,p,v){let _=(c-l)/m-(d-l)/(m+p)+(d-c)/p,g=(d-c)/p-(h-c)/(p+v)+(h-d)/v;_*=p,g*=p,a(c,d,_,g)},calc:function(l){const c=l*l,d=c*l;return s+e*l+t*c+r*d}}}const _c=new Z,Kd=new cf,Jd=new cf,Qd=new cf;class zo extends rr{constructor(e=[],t=!1,r="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=a}getPoint(e,t=new Z){const r=t,a=this.points,l=a.length,c=(l-(this.closed?0:1))*e;let d=Math.floor(c),h=c-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/l)+1)*l:h===0&&d===l-1&&(d=l-2,h=1);let m,p;this.closed||d>0?m=a[(d-1)%l]:(_c.subVectors(a[0],a[1]).add(a[0]),m=_c);const v=a[d%l],_=a[(d+1)%l];if(this.closed||d+2<l?p=a[(d+2)%l]:(_c.subVectors(a[l-1],a[l-2]).add(a[l-1]),p=_c),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let E=Math.pow(m.distanceToSquared(v),g),w=Math.pow(v.distanceToSquared(_),g),x=Math.pow(_.distanceToSquared(p),g);w<1e-4&&(w=1),E<1e-4&&(E=w),x<1e-4&&(x=w),Kd.initNonuniformCatmullRom(m.x,v.x,_.x,p.x,E,w,x),Jd.initNonuniformCatmullRom(m.y,v.y,_.y,p.y,E,w,x),Qd.initNonuniformCatmullRom(m.z,v.z,_.z,p.z,E,w,x)}else this.curveType==="catmullrom"&&(Kd.initCatmullRom(m.x,v.x,_.x,p.x,this.tension),Jd.initCatmullRom(m.y,v.y,_.y,p.y,this.tension),Qd.initCatmullRom(m.z,v.z,_.z,p.z,this.tension));return r.set(Kd.calc(h),Jd.calc(h),Qd.calc(h)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new Z().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Hm(s,e,t,r,a){const l=(r-e)*.5,c=(a-t)*.5,d=s*s,h=s*d;return(2*t-2*r+l+c)*h+(-3*t+3*r-2*l-c)*d+l*s+t}function l4(s,e){const t=1-s;return t*t*e}function c4(s,e){return 2*(1-s)*s*e}function u4(s,e){return s*s*e}function Oo(s,e,t,r){return l4(s,e)+c4(s,t)+u4(s,r)}function d4(s,e){const t=1-s;return t*t*t*e}function h4(s,e){const t=1-s;return 3*t*t*s*e}function f4(s,e){return 3*(1-s)*s*s*e}function p4(s,e){return s*s*s*e}function ko(s,e,t,r,a){return d4(s,e)+h4(s,t)+f4(s,r)+p4(s,a)}class dg extends rr{constructor(e=new je,t=new je,r=new je,a=new je){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new je){const r=t,a=this.v0,l=this.v1,c=this.v2,d=this.v3;return r.set(ko(e,a.x,l.x,c.x,d.x),ko(e,a.y,l.y,c.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class m4 extends rr{constructor(e=new Z,t=new Z,r=new Z,a=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=a}getPoint(e,t=new Z){const r=t,a=this.v0,l=this.v1,c=this.v2,d=this.v3;return r.set(ko(e,a.x,l.x,c.x,d.x),ko(e,a.y,l.y,c.y,d.y),ko(e,a.z,l.z,c.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hg extends rr{constructor(e=new je,t=new je){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new je){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new je){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class g4 extends rr{constructor(e=new Z,t=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Z){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class fg extends rr{constructor(e=new je,t=new je,r=new je){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new je){const r=t,a=this.v0,l=this.v1,c=this.v2;return r.set(Oo(e,a.x,l.x,c.x),Oo(e,a.y,l.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pg extends rr{constructor(e=new Z,t=new Z,r=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new Z){const r=t,a=this.v0,l=this.v1,c=this.v2;return r.set(Oo(e,a.x,l.x,c.x),Oo(e,a.y,l.y,c.y),Oo(e,a.z,l.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mg extends rr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new je){const r=t,a=this.points,l=(a.length-1)*e,c=Math.floor(l),d=l-c,h=a[c===0?c:c-1],m=a[c],p=a[c>a.length-2?a.length-1:c+1],v=a[c>a.length-3?a.length-1:c+2];return r.set(Hm(d,h.x,m.x,p.x,v.x),Hm(d,h.y,m.y,p.y,v.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const a=e.points[t];this.points.push(new je().fromArray(a))}return this}}var Zh=Object.freeze({__proto__:null,ArcCurve:o4,CatmullRomCurve3:zo,CubicBezierCurve:dg,CubicBezierCurve3:m4,EllipseCurve:lf,LineCurve:hg,LineCurve3:g4,QuadraticBezierCurve:fg,QuadraticBezierCurve3:pg,SplineCurve:mg});class v4 extends rr{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Zh[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),a=this.getCurveLengths();let l=0;for(;l<a.length;){if(a[l]>=r){const c=a[l]-r,d=this.curves[l],h=d.getLength(),m=h===0?0:1-c/h;return d.getPointAt(m,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,a=this.curves.length;r<a;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let a=0,l=this.curves;a<l.length;a++){const c=l[a],d=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,h=c.getPoints(d);for(let m=0;m<h.length;m++){const p=h[m];r&&r.equals(p)||(t.push(p),r=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const a=e.curves[t];this.curves.push(a.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const a=this.curves[t];e.curves.push(a.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const a=e.curves[t];this.curves.push(new Zh[a.type]().fromJSON(a))}return this}}class x4 extends v4{constructor(e){super(),this.type="Path",this.currentPoint=new je,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new hg(this.currentPoint.clone(),new je(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,a){const l=new fg(this.currentPoint.clone(),new je(e,t),new je(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}bezierCurveTo(e,t,r,a,l,c){const d=new dg(this.currentPoint.clone(),new je(e,t),new je(r,a),new je(l,c));return this.curves.push(d),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new mg(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,a,l,c){const d=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(e+d,t+h,r,a,l,c),this}absarc(e,t,r,a,l,c){return this.absellipse(e,t,r,r,a,l,c),this}ellipse(e,t,r,a,l,c,d,h){const m=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+m,t+p,r,a,l,c,d,h),this}absellipse(e,t,r,a,l,c,d,h){const m=new lf(e,t,r,a,l,c,d,h);if(this.curves.length>0){const v=m.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(m);const p=m.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class uf extends fn{constructor(e=[new je(0,-.5),new je(.5,0),new je(0,.5)],t=12,r=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:a},t=Math.floor(t),a=Nn(a,0,Math.PI*2);const l=[],c=[],d=[],h=[],m=[],p=1/t,v=new Z,_=new je,g=new Z,E=new Z,w=new Z;let x=0,y=0;for(let L=0;L<=e.length-1;L++)switch(L){case 0:x=e[L+1].x-e[L].x,y=e[L+1].y-e[L].y,g.x=y*1,g.y=-x,g.z=y*0,w.copy(g),g.normalize(),h.push(g.x,g.y,g.z);break;case e.length-1:h.push(w.x,w.y,w.z);break;default:x=e[L+1].x-e[L].x,y=e[L+1].y-e[L].y,g.x=y*1,g.y=-x,g.z=y*0,E.copy(g),g.x+=w.x,g.y+=w.y,g.z+=w.z,g.normalize(),h.push(g.x,g.y,g.z),w.copy(E)}for(let L=0;L<=t;L++){const T=r+L*p*a,C=Math.sin(T),W=Math.cos(T);for(let I=0;I<=e.length-1;I++){v.x=e[I].x*C,v.y=e[I].y,v.z=e[I].x*W,c.push(v.x,v.y,v.z),_.x=L/t,_.y=I/(e.length-1),d.push(_.x,_.y);const z=h[3*I+0]*C,U=h[3*I+1],b=h[3*I+0]*W;m.push(z,U,b)}}for(let L=0;L<t;L++)for(let T=0;T<e.length-1;T++){const C=T+L*e.length,W=C,I=C+e.length,z=C+e.length+1,U=C+1;l.push(W,I,U),l.push(z,U,I)}this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("uv",new zt(d,2)),this.setAttribute("normal",new zt(m,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new uf(e.points,e.segments,e.phiStart,e.phiLength)}}class df extends uf{constructor(e=1,t=1,r=4,a=8){const l=new x4;l.absarc(0,-t/2,e,Math.PI*1.5,0),l.absarc(0,t/2,e,0,Math.PI*.5),super(l.getPoints(r),a),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:r,radialSegments:a}}static fromJSON(e){return new df(e.radius,e.length,e.capSegments,e.radialSegments)}}class kc extends fn{constructor(e=1,t=1,r=1,a=32,l=1,c=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:h};const m=this;a=Math.floor(a),l=Math.floor(l);const p=[],v=[],_=[],g=[];let E=0;const w=[],x=r/2;let y=0;L(),c===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(p),this.setAttribute("position",new zt(v,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(g,2));function L(){const C=new Z,W=new Z;let I=0;const z=(t-e)/r;for(let U=0;U<=l;U++){const b=[],P=U/l,F=P*(t-e)+e;for(let B=0;B<=a;B++){const V=B/a,Q=V*h+d,oe=Math.sin(Q),ne=Math.cos(Q);W.x=F*oe,W.y=-P*r+x,W.z=F*ne,v.push(W.x,W.y,W.z),C.set(oe,z,ne).normalize(),_.push(C.x,C.y,C.z),g.push(V,1-P),b.push(E++)}w.push(b)}for(let U=0;U<a;U++)for(let b=0;b<l;b++){const P=w[b][U],F=w[b+1][U],B=w[b+1][U+1],V=w[b][U+1];(e>0||b!==0)&&(p.push(P,F,V),I+=3),(t>0||b!==l-1)&&(p.push(F,B,V),I+=3)}m.addGroup(y,I,0),y+=I}function T(C){const W=E,I=new je,z=new Z;let U=0;const b=C===!0?e:t,P=C===!0?1:-1;for(let B=1;B<=a;B++)v.push(0,x*P,0),_.push(0,P,0),g.push(.5,.5),E++;const F=E;for(let B=0;B<=a;B++){const Q=B/a*h+d,oe=Math.cos(Q),ne=Math.sin(Q);z.x=b*ne,z.y=x*P,z.z=b*oe,v.push(z.x,z.y,z.z),_.push(0,P,0),I.x=oe*.5+.5,I.y=ne*.5*P+.5,g.push(I.x,I.y),E++}for(let B=0;B<a;B++){const V=W+B,Q=F+B;C===!0?p.push(Q,Q+1,V):p.push(Q+1,Q,V),U+=3}m.addGroup(y,U,C===!0?1:2),y+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hf extends fn{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,c=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:c,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(c+d,Math.PI);let m=0;const p=[],v=new Z,_=new Z,g=[],E=[],w=[],x=[];for(let y=0;y<=r;y++){const L=[],T=y/r;let C=0;y===0&&c===0?C=.5/t:y===r&&h===Math.PI&&(C=-.5/t);for(let W=0;W<=t;W++){const I=W/t;v.x=-e*Math.cos(a+I*l)*Math.sin(c+T*d),v.y=e*Math.cos(c+T*d),v.z=e*Math.sin(a+I*l)*Math.sin(c+T*d),E.push(v.x,v.y,v.z),_.copy(v).normalize(),w.push(_.x,_.y,_.z),x.push(I+C,1-T),L.push(m++)}p.push(L)}for(let y=0;y<r;y++)for(let L=0;L<t;L++){const T=p[y][L+1],C=p[y][L],W=p[y+1][L],I=p[y+1][L+1];(y!==0||c>0)&&g.push(T,C,I),(y!==r-1||h<Math.PI)&&g.push(C,W,I)}this.setIndex(g),this.setAttribute("position",new zt(E,3)),this.setAttribute("normal",new zt(w,3)),this.setAttribute("uv",new zt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bc extends fn{constructor(e=new pg(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),t=64,r=1,a=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:a,closed:l};const c=e.computeFrenetFrames(t,l);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;const d=new Z,h=new Z,m=new je;let p=new Z;const v=[],_=[],g=[],E=[];w(),this.setIndex(E),this.setAttribute("position",new zt(v,3)),this.setAttribute("normal",new zt(_,3)),this.setAttribute("uv",new zt(g,2));function w(){for(let T=0;T<t;T++)x(T);x(l===!1?t:0),L(),y()}function x(T){p=e.getPointAt(T/t,p);const C=c.normals[T],W=c.binormals[T];for(let I=0;I<=a;I++){const z=I/a*Math.PI*2,U=Math.sin(z),b=-Math.cos(z);h.x=b*C.x+U*W.x,h.y=b*C.y+U*W.y,h.z=b*C.z+U*W.z,h.normalize(),_.push(h.x,h.y,h.z),d.x=p.x+r*h.x,d.y=p.y+r*h.y,d.z=p.z+r*h.z,v.push(d.x,d.y,d.z)}}function y(){for(let T=1;T<=t;T++)for(let C=1;C<=a;C++){const W=(a+1)*(T-1)+(C-1),I=(a+1)*T+(C-1),z=(a+1)*T+C,U=(a+1)*(T-1)+C;E.push(W,I,U),E.push(I,z,U)}}function L(){for(let T=0;T<=t;T++)for(let C=0;C<=a;C++)m.x=T/t,m.y=C/a,g.push(m.x,m.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Bc(new Zh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}const Gm={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class _4{constructor(e,t,r){const a=this;let l=!1,c=0,d=0,h;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(p){d++,l===!1&&a.onStart!==void 0&&a.onStart(p,c,d),l=!0},this.itemEnd=function(p){c++,a.onProgress!==void 0&&a.onProgress(p,c,d),c===d&&(l=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(p){a.onError!==void 0&&a.onError(p)},this.resolveURL=function(p){return h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,v){return m.push(p,v),this},this.removeHandler=function(p){const v=m.indexOf(p);return v!==-1&&m.splice(v,2),this},this.getHandler=function(p){for(let v=0,_=m.length;v<_;v+=2){const g=m[v],E=m[v+1];if(g.global&&(g.lastIndex=0),g.test(p))return E}return null}}}const y4=new _4;class ff{constructor(e){this.manager=e!==void 0?e:y4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(a,l){r.load(e,a,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ff.DEFAULT_MATERIAL_NAME="__DEFAULT";class M4 extends ff{constructor(e){super(e)}load(e,t,r,a){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,c=Gm.get(e);if(c!==void 0)return l.manager.itemStart(e),setTimeout(function(){t&&t(c),l.manager.itemEnd(e)},0),c;const d=Ho("img");function h(){p(),Gm.add(e,this),t&&t(this),l.manager.itemEnd(e)}function m(v){p(),a&&a(v),l.manager.itemError(e),l.manager.itemEnd(e)}function p(){d.removeEventListener("load",h,!1),d.removeEventListener("error",m,!1)}return d.addEventListener("load",h,!1),d.addEventListener("error",m,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(d.crossOrigin=this.crossOrigin),l.manager.itemStart(e),d.src=e,d}}class S4 extends ff{constructor(e){super(e)}load(e,t,r,a){const l=new zn,c=new M4(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(d){l.image=d,l.needsUpdate=!0,t!==void 0&&t(l)},r,a),l}}class E4{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Wm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Wm(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yh);function w4(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");e.beginPath(),e.moveTo(0,68),e.bezierCurveTo(25,34,111,-16,122,10),e.bezierCurveTo(129,41,95,67,68,72),e.bezierCurveTo(113,81,76,122,54,118),e.quadraticCurveTo(20,126,0,68),e.closePath();const t=e.createRadialGradient(14,68,2,34,62,90);t.addColorStop(0,"#452138"),t.addColorStop(.52,"#fffdfa"),t.addColorStop(.87,"#ebac96"),t.addColorStop(1,"#37162c"),e.fillStyle=t,e.fill(),e.lineWidth=5,e.strokeStyle="#421c38",e.stroke();for(const[a,l]of[[109,16],[109,28],[101,41],[90,52],[76,60],[76,87],[67,100],[54,107],[41,106]])e.beginPath(),e.moveTo(1,68),e.lineTo(a,l),e.lineWidth=1.6,e.strokeStyle="#4b1f4266",e.stroke(),e.beginPath(),e.arc(a,l,3,0,Math.PI*2),e.fillStyle="white",e.fill();const r=new ls(s);return r.colorSpace=xn,r}function T4(s,e){const t=matchMedia("(prefers-reduced-motion: reduce)").matches,r=w4(),a=Array.from({length:t?0:96},(W,I)=>({perch:I<6?e[I*3]:e[(I*131+18)%e.length],phase:Math.random()*6.28,size:I<6?.34:.2+Math.random()*.18})),l=new Fo(new oi(1,1).translate(.5,0,0),new Pi({map:r,side:Wn,alphaTest:.28}),a.length*2);l.frustumCulled=!1,a.forEach((W,I)=>{const z=new tt(["#ffae46","#8feeff","#ffa1da","#fff8b6","#c4a0ff"][I%5]);l.setColorAt(2*I,z),l.setColorAt(2*I+1,z)});const c=new fn,d=390,h=22,m=new hn(new Float32Array((d+h)*3),3);c.setAttribute("position",m);const p=new Float32Array(d+h);p.fill(1,d),c.setAttribute("burst",new hn(p,1));const v=new Qt({transparent:!0,blending:br,depthWrite:!1,uniforms:{night:{value:0},time:{value:0},fade:{value:1},age:{value:5}},vertexShader:`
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
    }`}),_=new Go(c,v);_.frustumCulled=!1,s.add(l,_);const g=new Cn,E=new Cn;g.add(E);let w=0,x=5;const y=new Z;function L(W,I){t||(y.set(2*W.clientX/innerWidth-1,1-2*W.clientY/innerHeight,.5).unproject(I).sub(I.position).normalize().multiplyScalar(3).add(I.position),x=0)}function T(W,I,z){w+=t?0:W,x+=W,l.visible=I<.97&&z>.01&&!t,l.visible&&(a.forEach(({perch:U,phase:b,size:P},F)=>{const B=w*.86+b,V=Math.max(0,Math.sin(B*.66)+.24)/1.24;g.position.set(U.x+V*1.95*Math.sin(B),U.y+.35+V*(2.15+.35*Math.sin(4*B)),U.z+V*Math.cos(B)*1.6),g.rotation.set(-.65+.24*Math.cos(B),B,.42*Math.sin(B*2)),g.scale.setScalar(P*z*Math.min(1,(1-I)*2)),g.updateMatrixWorld();const Q=.54+.76*Math.sin(w*23+b);for(let oe=0;oe<2;oe++)E.rotation.y=oe?Math.PI-Q:Q,E.updateMatrixWorld(),l.setMatrixAt(2*F+oe,E.matrixWorld)}),l.instanceMatrix.needsUpdate=!0);for(let U=0;U<d;U++){const b=e[(U*73+7)%e.length],P=U*3.4+w*.6;m.setXYZ(U,b.x+Math.sin(P),b.y+1.24+.92*Math.sin(P*1.65),b.z+Math.cos(P*.81))}for(let U=0;U<h;U++){const b=U*2.4,P=(1-Math.exp(-x*2))*(.32+U*.035);m.setXYZ(d+U,y.x+P*Math.cos(b),x<2?y.y+x*.63+P*Math.sin(b):-50,y.z+P*Math.sin(3*b))}m.needsUpdate=!0,v.uniforms.age.value=x,v.uniforms.time.value=w,v.uniforms.night.value=I,v.uniforms.fade.value=z}function C(){s.remove(l,_),l.dispose(),l.geometry.dispose(),l.material.dispose(),r.dispose(),c.dispose(),v.dispose()}return{update:T,scatter:L,dispose:C}}const gg={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class jo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const A4=new rf(-1,1,1,-1,0,1);class C4 extends fn{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}}const b4=new C4;class vg{constructor(e){this._mesh=new Xt(b4,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,A4)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class R4 extends jo{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Qt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Dc.clone(e.uniforms),this.material=new Qt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new vg(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Zm extends jo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){const a=e.getContext(),l=e.state;l.buffers.color.setMask(!1),l.buffers.depth.setMask(!1),l.buffers.color.setLocked(!0),l.buffers.depth.setLocked(!0);let c,d;this.inverse?(c=0,d=1):(c=1,d=0),l.buffers.stencil.setTest(!0),l.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),l.buffers.stencil.setFunc(a.ALWAYS,c,4294967295),l.buffers.stencil.setClear(d),l.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),l.buffers.color.setLocked(!1),l.buffers.depth.setLocked(!1),l.buffers.color.setMask(!0),l.buffers.depth.setMask(!0),l.buffers.stencil.setLocked(!1),l.buffers.stencil.setFunc(a.EQUAL,1,4294967295),l.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),l.buffers.stencil.setLocked(!0)}}class P4 extends jo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class L4{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const r=e.getSize(new je);this._width=r.width,this._height=r.height,t=new Ii(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rr}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new R4(gg),this.copyPass.material.blending=Cr,this.clock=new E4}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let r=!1;for(let a=0,l=this.passes.length;a<l;a++){const c=this.passes[a];if(c.enabled!==!1){if(c.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),c.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),c.needsSwap){if(r){const d=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(d.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(d.EQUAL,1,4294967295)}this.swapBuffers()}Zm!==void 0&&(c instanceof Zm?r=!0:c instanceof P4&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new je);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const r=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(r,a),this.renderTarget2.setSize(r,a);for(let l=0;l<this.passes.length;l++)this.passes[l].setSize(r,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class D4 extends jo{constructor(e,t,r=null,a=null,l=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=a,this.clearAlpha=l,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new tt}render(e,t,r){const a=e.autoClear;e.autoClear=!1;let l,c;this.overrideMaterial!==null&&(c=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(l=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(l),this.overrideMaterial!==null&&(this.scene.overrideMaterial=c),e.autoClear=a}}const I4={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new tt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ua extends jo{constructor(e,t,r,a){super(),this.strength=t!==void 0?t:1,this.radius=r,this.threshold=a,this.resolution=e!==void 0?new je(e.x,e.y):new je(256,256),this.clearColor=new tt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let l=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);this.renderTargetBright=new Ii(l,c,{type:Rr}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let v=0;v<this.nMips;v++){const _=new Ii(l,c,{type:Rr});_.texture.name="UnrealBloomPass.h"+v,_.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(_);const g=new Ii(l,c,{type:Rr});g.texture.name="UnrealBloomPass.v"+v,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),l=Math.round(l/2),c=Math.round(c/2)}const d=I4;this.highPassUniforms=Dc.clone(d.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qt({uniforms:this.highPassUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader}),this.separableBlurMaterials=[];const h=[3,5,7,9,11];l=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);for(let v=0;v<this.nMips;v++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(h[v])),this.separableBlurMaterials[v].uniforms.invSize.value=new je(1/l,1/c),l=Math.round(l/2),c=Math.round(c/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const m=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=m,this.bloomTintColors=[new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1),new Z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const p=gg;this.copyUniforms=Dc.clone(p.uniforms),this.blendMaterial=new Qt({uniforms:this.copyUniforms,vertexShader:p.vertexShader,fragmentShader:p.fragmentShader,blending:br,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new tt,this.oldClearAlpha=1,this.basic=new Pi,this.fsQuad=new vg(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let r=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(r,a);for(let l=0;l<this.nMips;l++)this.renderTargetsHorizontal[l].setSize(r,a),this.renderTargetsVertical[l].setSize(r,a),this.separableBlurMaterials[l].uniforms.invSize.value=new je(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2)}render(e,t,r,a,l){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const c=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),l&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let d=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this.fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=d.texture,this.separableBlurMaterials[h].uniforms.direction.value=Ua.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=Ua.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this.fsQuad.render(e),d=this.renderTargetsVertical[h];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,l&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(r),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=c}getSeperableBlurMaterial(e){const t=[];for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(e*e))/e);return new Qt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new je(.5,.5)},direction:{value:new je(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new Qt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}}Ua.BlurDirectionX=new je(1,0);Ua.BlurDirectionY=new je(0,1);function N4(){const s=document.createElement("canvas"),e=920,t=360;s.width=e,s.height=t;const r=s.getContext("2d");r.clearRect(0,0,e,t),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.font='italic 500 124px "Playfair Display", Georgia, serif',r.fillText("pour Jade",e*.5,t*.56);const a=(d,h,m)=>{r.beginPath();for(let p=0;p<=Math.PI*2;p+=.06){const v=16*Math.pow(Math.sin(p),3),_=-(13*Math.cos(p)-5*Math.cos(2*p)-2*Math.cos(3*p)-Math.cos(4*p)),g=d+v*m,E=h+_*m;p===0?r.moveTo(g,E):r.lineTo(g,E)}r.closePath(),r.lineWidth=4.5,r.strokeStyle="#ffffff",r.stroke()};a(e*.24,t*.24,2.3),a(e*.67,t*.22,1.9),a(e*.74,t*.27,1.3),a(e*.17,t*.58,1.45),a(e*.84,t*.56,1.6);const l=r.getImageData(0,0,e,t).data,c=[];for(let d=0;d<t;d+=4)for(let h=0;h<e;h+=4)l[(d*e+h)*4+3]>120&&c.push({nx:h/e-.5,ny:.5-d/t});for(let d=c.length-1;d>0;d--){const h=Math.floor(Math.random()*(d+1));[c[d],c[h]]=[c[h],c[d]]}return c.slice(0,700)}function U4(){const s=new oi(.036,.9,1,5),e=s.attributes.position;for(let t=0;t<e.count;t++){const r=e.getY(t)+.45,a=r/.9;e.setX(t,e.getX(t)*(1-a*.95)),e.setY(t,r),e.setZ(t,a*a*.18)}return s.computeVertexNormals(),s}function F4(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),r=512*.5,a=512*.5,l=t.createRadialGradient(r,a,512*.14,r,a,512*.5);l.addColorStop(0,"rgba(255, 250, 232, 0.96)"),l.addColorStop(.32,"rgba(255, 245, 220, 0.42)"),l.addColorStop(.62,"rgba(180, 205, 255, 0.14)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=l,t.fillRect(0,0,512,512);const c=512*.185,d=t.createRadialGradient(r-c*.22,a-c*.22,c*.1,r,a,c);d.addColorStop(0,"#fffef7"),d.addColorStop(.75,"#f7eed8"),d.addColorStop(1,"#dfd2b8"),t.beginPath(),t.arc(r,a,c,0,Math.PI*2),t.fillStyle=d,t.fill(),t.save(),t.beginPath(),t.arc(r,a,c,0,Math.PI*2),t.clip(),[[-.3,-.2,.34,.11],[.24,-.1,.28,.09],[-.1,.28,.38,.1],[.32,.32,.22,.08],[-.45,.22,.2,.07]].forEach(([m,p,v,_])=>{t.beginPath(),t.arc(r+m*c,a+p*c,v*c,0,Math.PI*2),t.fillStyle=`rgba(130, 118, 102, ${_})`,t.fill()}),t.restore();const h=new ls(e);return h.colorSpace=xn,h.needsUpdate=!0,h}function z4({progressRef:s}){const e=S.useRef(null),t=S.useRef(null),r=S.useRef(null),a=S.useRef(null),l=S.useRef(null),c=S.useRef(null),d=S.useRef(null),h=S.useRef(null),m=S.useRef(null),p=S.useRef(null),v=S.useRef(null),_=S.useRef(null);return S.useEffect(()=>{const g=a.current;if(!g)return;const E=g.clientWidth,w=g.clientHeight,x=new Uo,y=new of("#8e4a44",.023);x.fog=y;const L=new ai(50,E/w,.04,145),T=new Z(0,1.38,6.2),C=new zo([new Z(-4.2,7.6,17.5),new Z(1.8,3.35,13.4),new Z(.25,2.2,11.3),new Z(0,2.34,10.65)]),W=new zo([new Z(0,.5,-4),new Z(0,1.4,-12),new Z(0,2.6,-18),new Z(0,4.45,-21)]),I=E<768||navigator.maxTouchPoints>0,z=new af({antialias:!I,alpha:!1,powerPreference:"high-performance"});z.setPixelRatio(Math.min(window.devicePixelRatio||1,Math.min(1.5,Math.sqrt(78e4/(E*w))))),z.setSize(E,w),z.toneMapping=Uc,z.toneMappingExposure=1.02,g.appendChild(z.domElement);const U=new L4(z);U.addPass(new D4(x,L));const b=new Ua(new je(E,w),.16,.55,.84);U.addPass(b);const P=new Qt({side:Kn,depthWrite:!1,uniforms:{uNight:{value:0}},vertexShader:`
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
      `});x.add(new Xt(new hf(95,32,24),P));const F=new Pi({color:"#142b12"}),B=new Xt(new oi(120,95),F);B.rotation.x=-Math.PI/2,B.position.set(0,-.02,-18),x.add(B);const V=8500,Q=U4(),oe=new Qt({uniforms:{uTime:{value:0},uNight:{value:0}},vertexShader:`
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
      `,side:Wn}),ne=new Fo(Q,oe,V),re=new Cn;for(let Re=0;Re<V;Re++){const Ke=10.6-Math.pow(Math.random(),.74)*45,St=12+Math.max(0,(11-Ke)*.85);let Lt=(Math.random()-.5)*St*2;Ke>5.7&&Ke<8.8&&Math.abs(Lt)<1.25&&(Lt=(Lt<0?-1:1)*(1.25+Math.random()*2.5)),re.position.set(Lt,0,Ke),re.rotation.set(0,Math.random()*Math.PI*2,(Math.random()-.5)*.25);const _t=.65+Math.random()*.85;re.scale.set(_t,_t*(.65+Math.random()*.55),_t),re.updateMatrix(),ne.setMatrixAt(Re,re.matrix)}ne.instanceMatrix.needsUpdate=!0,x.add(ne);const H=new S4,de=H.load("./assets/rose_pink.png");de.colorSpace=xn,de.anisotropy=8;function q(Re,Ke,St){const Lt=document.createElement("canvas");Lt.width=Lt.height=256;const _t=Lt.getContext("2d");_t.translate(128,128);for(let xt=0;xt<2;xt++){for(let en=0;en<St;en++){_t.rotate(2*Math.PI/St);const bt=_t.createLinearGradient(0,-118,0,-12);bt.addColorStop(0,"#fff5db"),bt.addColorStop(.24,Re),bt.addColorStop(1,Ke),_t.fillStyle=bt,_t.shadowColor="#40062399",_t.shadowBlur=5,_t.beginPath(),_t.ellipse(0,-67,21,49+5*Math.sin(en*42),.07,0,Math.PI*2),_t.fill()}_t.scale(.74,.74),_t.rotate(.26)}_t.shadowBlur=0;for(let xt=0;xt<350;xt++){const en=xt*2.4,bt=Math.sqrt(xt)*2.65;_t.fillStyle=xt%3?"#ffc135":"#aa5309",_t.beginPath(),_t.arc(Math.cos(en)*bt,Math.sin(en)*bt,3,0,Math.PI*2),_t.fill()}const Nt=new ls(Lt);return Nt.colorSpace=xn,Nt}const O=[{tex:q("#fff5ec","#fc986e",16),glow:new tt("#ffe5a0"),count:480,scale:.98},{tex:q("#ff9175","#b41338",12),glow:new tt("#ff5633"),count:380,scale:1.04},{tex:q("#f69cff","#943881",13),glow:new tt("#fe66ff"),count:390,scale:.96},{url:"./assets/rose_pink.png",tex:de,glow:new tt("#ff3d9a"),count:105,scale:1.42},{url:"./assets/rose_red.png",glow:new tt("#ff2255"),count:95,scale:1.36},{url:"./assets/orchid_purple.png",glow:new tt("#d946ef"),count:90,scale:1.58},{url:"./assets/rose_peach.png",glow:new tt("#fb923c"),count:70,scale:1.32},{url:"./assets/orchid_pearl.png",glow:new tt("#c084fc"),count:65,scale:1.48}],j=[],Te=O.map(Re=>Re.tex).filter(Boolean),Y=[300,260,265,110,95,90,80,75],ie=O.reduce((Re,Ke,St)=>Re+Ke.count+Y[St],0),pe=new Fo(new kc(.011,.022,1,4),new Pi({color:4349997}),ie),se=[];let $=0;const he=new oi(1,1);O.forEach((Re,Ke)=>{const St=Re.tex||H.load(Re.url);Re.tex||(St.colorSpace=xn,Te.push(St));const Lt=new Qt({uniforms:{uMap:{value:St},uTime:{value:0},uNight:{value:0},uGlowColor:{value:Re.glow}},vertexShader:`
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
        `,transparent:!0,depthWrite:!0,alphaTest:.16});j.push(Lt),Re.url&&(Re.count*=4);const _t=Re.count+Y[Ke],Nt=new Fo(he,Lt,_t);for(let xt=0;xt<_t;xt++){const en=xt/Re.count;let bt=7.4-Math.pow(en,.85)*37.5+(Math.random()-.5)*1.3,Wt=(Math.random()*2-1)*(5.2+(10-bt)*.77);if(xt>=Re.count){const ar=(xt-Re.count)/Y[Ke];ar<.4?(bt=-30-Math.random()*9,Wt=(Math.random()-.5)*82):ar<.85?(bt=8-Math.random()*38,Wt=(Math.random()<.5?-1:1)*(5.2+(10-bt)*.77+Math.random()*9)):(bt=8+Math.random()*11,Wt=(Math.random()-.5)*30,bt<12&&Math.abs(Wt)<4&&(Wt+=Wt<0?-4:4))}bt>4.2&&Math.abs(Wt)<.75&&(Wt=(Wt<0?-1:1)*(.75+Math.random()*2.4));const un=bt>4.2?.82:1,mn=Re.scale*(.68+Math.random()*.52)*un,yi=.55+Math.random()*1.05+Ke%2*.12;se.push({x:Wt,y:yi,z:bt}),re.position.set(Wt,yi,bt),re.rotation.set(0,0,0),re.scale.set(mn,mn,1),re.updateMatrix(),Nt.setMatrixAt(xt,re.matrix),re.position.set(Wt,yi*.5,bt),re.scale.set(1,yi,1),re.updateMatrix(),pe.setMatrixAt($++,re.matrix)}Nt.instanceMatrix.needsUpdate=!0,x.add(Nt)}),x.add(pe);const ue=T4(x,se),Pe=new Di;Pe.position.set(T.x,0,T.z),x.add(Pe);const Le=new zo([new Z(.03,-.05,-.22),new Z(-.04,.36,-.2),new Z(.02,.76,-.18),new Z(0,T.y-.42,-.18)]),ze=new Bc(Le,18,.036,8,!1),X=new Pi({color:"#1b4d2e",transparent:!0,opacity:1}),ot=new Xt(ze,X);Pe.add(ot);const Xe=new oi(1.62,1.62),De=new Qt({uniforms:{uMap:{value:de},uNight:{value:0},uTime:{value:0},uDive:{value:0}},vertexShader:`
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
      `,transparent:!0,depthWrite:!0,alphaTest:.14,side:Wn}),_e=new Xt(Xe,De);_e.position.set(0,T.y,0),Pe.add(_e);const Ie=F4(),Ae=new lg({map:Ie,transparent:!0,opacity:0,depthWrite:!1,blending:br}),N=new r4(Ae);N.scale.set(13.5,13.5,1),N.position.set(13.5,4.5,-45),x.add(N);const A=1350,ee=new Float32Array(A*3),me=new Float32Array(A);for(let Re=0;Re<A;Re++){const Ke=(Math.random()-.5)*Math.PI*1.25,St=.08+Math.random()*.72,Lt=64;ee[Re*3]=Math.sin(Ke)*Math.cos(St)*Lt,ee[Re*3+1]=Math.sin(St)*Lt+2,ee[Re*3+2]=-Math.cos(Ke)*Math.cos(St)*Lt,me[Re]=Math.random()*Math.PI*2}const le=new fn;le.setAttribute("position",new hn(ee,3)),le.setAttribute("aPhase",new hn(me,1));const fe=new Qt({uniforms:{uTime:{value:0},uNight:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:br});x.add(new Go(le,fe));const Fe=N4(),we=Fe.length,Ee=new Float32Array(we*3),Ye=new Float32Array(we*3),be=[],Ze=new tt;for(let Re=0;Re<we;Re++){const Ke=(Math.random()-.5)*24,St=.8+Math.random()*3.6,Lt=-4-Math.random()*18;Ee[Re*3]=Ke,Ee[Re*3+1]=St,Ee[Re*3+2]=Lt,Ze.set(Re%5===0?"#f9a8d4":Re%7===0?"#ddd6fe":"#fff3c4"),Ye[Re*3]=Ze.r,Ye[Re*3+1]=Ze.g,Ye[Re*3+2]=Ze.b,be.push({wx:Ke,wy:St,wz:Lt,nx:Fe[Re].nx,ny:Fe[Re].ny,tz:-21.5+(Math.random()-.5)*.5,phase:Math.random()*Math.PI*2})}const et=new fn;et.setAttribute("position",new hn(Ee,3)),et.setAttribute("color",new hn(Ye,3));const Qe=new Qt({uniforms:{uTime:{value:0},uNight:{value:0},uFade:{value:1},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
      `,transparent:!0,depthWrite:!1,blending:br,vertexColors:!0});x.add(new Go(et,Qe));const Be=d.current,mt=e.current,ft=t.current,gt=new Set;let K=null,Oe=null,Se=0,Ce=0,We=!1,qe=0,at=0,Ot=0,Yt=0,it=0,kt=0,It=0;const li=Sn.clamp,cn=Re=>Math.atan2(Math.sin(Re),Math.cos(Re));function Zn(){We||(We=!0,Ot<.01&&(qe=rt.x,at=10),r.current.classList.add("walking"))}function Jn(Re){if(Oe!==Re.pointerId)return;const Ke=mt.getBoundingClientRect(),St=Ke.width*.34,Lt=Re.clientX-Ke.left-Ke.width/2,_t=Re.clientY-Ke.top-Ke.height/2,Nt=Math.hypot(Lt,_t),xt=li((Nt/St-.1)/.9,0,1);Se=Lt/Math.max(1,Nt)*xt,Ce=-_t/Math.max(1,Nt)*xt,mt.firstChild.style.transform="translate("+Se*St+"px,"+-Ce*St+"px)",xt&&Zn()}function ci(Re){Re&&Oe!==Re.pointerId||(Oe=null,Se=Ce=0,mt.firstChild.style.transform="")}function ui(){gt.clear(),ci(),K=null}function pn(){ui(),We=!1,Yt=0,r.current.classList.remove("walking")}const sr=[];function nn(Re,Ke,St){Re.addEventListener(Ke,St),sr.push(()=>Re.removeEventListener(Ke,St))}nn(mt,"pointerdown",Re=>{Oe!==null||s.crossing||(Oe=Re.pointerId,mt.setPointerCapture(Oe),Jn(Re))}),nn(mt,"pointermove",Jn);for(const Re of["pointerup","pointercancel","lostpointercapture"])nn(mt,Re,ci);nn(ft,"click",pn),nn(window,"blur",ui),nn(document,"visibilitychange",ui),nn(window,"keydown",Re=>{if(s.sleep||s.crossing||Re.ctrlKey||Re.metaKey||Re.altKey)return;const Ke=Re.key.toLowerCase();["z","w","s","a","q","d"].includes(Ke)&&(gt.add(Ke),Zn())}),nn(window,"keyup",Re=>gt.delete(Re.key.toLowerCase())),nn(Be,"pointerdown",Re=>{s.crossing||K||(Be.setPointerCapture(Re.pointerId),K={id:Re.pointerId,x:Re.clientX,y:Re.clientY,axis:null})}),nn(Be,"pointermove",Re=>{if(!K||K.id!==Re.pointerId||s.crossing)return;const Ke=Re.clientX-K.x,St=Re.clientY-K.y;if(!K.axis){if(Math.hypot(Ke,St)<6)return;K.axis=Math.abs(Ke)>Math.abs(St)?"x":"y"}K.axis==="x"?(Zn(),Yt=cn(Yt-Ke/Math.min(650,g.clientWidth)*Math.PI*.85)):Re.pointerType==="mouse"&&(Be.scrollTop-=St),K.x=Re.clientX,K.y=Re.clientY}),nn(Be,"pointerup",Re=>{(K==null?void 0:K.id)===Re.pointerId&&!K.axis&&!s.crossing&&ue.scatter(Re,L)}),nn(Be,"lostpointercapture",Re=>{(K==null?void 0:K.id)===Re.pointerId&&(K=null)});function xi(){Be.scrollTop=(s.day||0)*(Be.scrollHeight-Be.clientHeight)}xi();let En=0,_i=0,Ni=!1,rn=50,D=22.5,ae=9.8,xe=null;const ye=()=>{if(!g)return;const Re=g.clientWidth,Ke=g.clientHeight;if(Re<=0||Ke<=0)return;L.aspect=Re/Ke,rn=Re<640?60:50,L.fov=rn,L.updateProjectionMatrix();const St=32*Math.tan(Sn.degToRad(rn*.5))*L.aspect;D=Math.min(22.5,Math.max(13.2,St*1.66)),ae=D*(360/920)*1.08,z.setPixelRatio(Math.min(window.devicePixelRatio||1,Math.min(1.5,Math.sqrt(78e4/(Re*Ke))))),z.setSize(Re,Ke);const Lt=Ni?Math.min(.84,Math.sqrt(295e3/(Re*Ke))):z.getPixelRatio();U.setPixelRatio(Lt),U.setSize(Re,Ke)},ce=()=>{xi(),clearTimeout(xe),xe=setTimeout(ye,140)};ye(),window.addEventListener("resize",ce);const He=new tt("#9c5244"),Ve=new tt("#090d22"),ut=new tt("#142b12"),lt=new tt("#050d14"),Et=new tt("#1c5431"),wt=new tt("#09201b"),rt=new Z,Pt=new Z,At=new Z,Ct=new Z;let wn,vt=0;const ht=()=>{if(wn=requestAnimationFrame(ht),s.sleep||document.hidden){_i=0;return}const Re=performance.now(),Ke=_i?Re-_i:16;if(_i=Re,!Ni&&!s.crossing&&(En=Ke>49?En+1:Math.max(0,En-1),En>=5&&(Ni=!0,ye())),!s.crossing){const Ft=Be.scrollTop/Math.max(1,Be.scrollHeight-Be.clientHeight);s.day=Rc(Ft),s.current+=(.107+s.day*.096-s.current)*(1-Math.exp(-Ke/120));const gn=Ft>.92?"yes":"no";Be.dataset.end!==gn&&(Be.dataset.end=gn)}const St=s.current,Lt=wr(St,.06,.095,.274,.285);if(r.current&&(r.current.style.opacity=Lt.toFixed(3),r.current.style.visibility=Lt>.004?"visible":"hidden"),Lt<=.004)return;vt+=.016;const _t=Nc(St,.068,.276),Nt=$e(.19,.62,_t),xt=s.dive||0,en=Rc(_t/.68),bt=Math.sin(Math.min(xt/.82,1)*Math.PI*.5),un=$e(.32,1,xt);P.uniforms.uNight.value=Nt,oe.uniforms.uTime.value=vt,oe.uniforms.uNight.value=Nt,fe.uniforms.uTime.value=vt,fe.uniforms.uNight.value=Nt,Qe.uniforms.uTime.value=vt,Qe.uniforms.uNight.value=Nt;const mn=$e(.02,.55,xt);Qe.uniforms.uFade.value=1-mn;for(let Ft=0;Ft<j.length;Ft++)j[Ft].uniforms.uTime.value=vt,j[Ft].uniforms.uNight.value=Nt;y.color.copy(He).lerp(Ve,Nt),F.color.copy(ut).lerp(lt,Nt),X.color.copy(Et).lerp(wt,Nt),X.opacity=Math.max(0,1-bt*1.4),ot.visible=X.opacity>.01,b.strength=(.14+Nt*.42)*(1-un*.6),b.threshold=.84-Nt*.34,N.position.y=3.2+Nt*11.4,Ae.opacity=Math.max(0,Math.min(.95,(Nt-.15)*2.1))*(1-bt);const yi=Math.sin(vt*1.25)*.075*(1-bt),ar=Math.cos(vt*.95)*.025*(1-bt);_e.position.set(yi,T.y+ar,0),De.uniforms.uTime.value=vt,De.uniforms.uNight.value=Nt,De.uniforms.uDive.value=un,C.getPoint(en,rt),W.getPoint(en,Pt);const Ht=1-bt,or=Math.min(.09,Ke/1e3);s.crossing&&We&&pn(),it+=cn(Yt-it)*(1-Math.exp(-or*15));const Fs=Se+Number(gt.has("d"))-Number(gt.has("q")||gt.has("a")),cs=Ce+Number(gt.has("z")||gt.has("w"))-Number(gt.has("s")),Va=We?5.4/Math.max(1,Math.hypot(Fs,cs)):0,Ha=1-Math.exp(-or*10);kt+=((Fs*Math.cos(it)+cs*Math.sin(it))*Va-kt)*Ha,It+=((Fs*Math.sin(it)-cs*Math.cos(it))*Va-It)*Ha,at=li(at+It*or,-27,10);const Ga=3.7+.72*(10-at);qe=li(qe+kt*or,-Ga,Ga),Ot+=((We?1:0)-Ot)*(1-Math.exp(-or*(We?3.4:2.6)));const Mi=Ot*(1-$e(0,.42,xt)),zs=rt.x+Math.sin(vt*.32)*.25*Ht,ji=rt.y+Math.sin(vt*.45)*.06*Ht,Xi=rt.z,Yi=Sn.lerp(Xi,T.z+2.35,bt),us=Sn.lerp(Yi,T.z+.18,un),ds=Sn.lerp(ji,T.y+.22,bt),qi=Sn.lerp(ds,T.y,un),Vc=Sn.lerp(zs,T.x,Math.max(bt,un));if(At.set(Vc,qi,us),Ct.set(Sn.lerp(Pt.x,T.x+yi,bt),Sn.lerp(Pt.y,T.y+ar,bt),Sn.lerp(Pt.z,T.z,bt)),Mi>1e-4){const Ft=Ct.x-At.x,gn=Ct.z-At.z,cr=Math.atan2(Ft,-gn),Ui=cr+cn(it-cr)*Mi,Ki=Sn.lerp(Math.atan2(Ct.y-At.y,Math.hypot(Ft,gn)),-.295,Mi);At.x+=(qe-At.x)*Mi,At.z+=(at-At.z)*Mi,At.y+=(2.78-At.y)*Mi,Ct.set(Math.sin(Ui),Math.tan(Ki),-Math.cos(Ui)).add(At)}L.position.copy(At),_e.scale.setScalar(1-Mi*(1-$e(.55,1.65,L.position.distanceTo(T)))),L.lookAt(Ct);const Wa=rn+Mi*10+un*24;Math.abs(L.fov-Wa)>.05&&(L.fov=Wa,L.updateProjectionMatrix()),_e.lookAt(L.position),_e.rotateZ(un*.44);const $i=$e(.36,.57,_t),Za=1-Math.exp(-Ke/152),lr=et.attributes.position.array;for(let Ft=0;Ft<we;Ft++){const gn=be[Ft],cr=gn.wx+Math.sin(vt*.9+gn.phase)*1.1,Ui=gn.wy+Math.cos(vt*.75+gn.phase)*.65,Ki=gn.wz+Math.sin(vt*.6+gn.phase)*.8,Ur=gn.nx*D,Os=6.9+gn.ny*ae+mn*4.5,Hc=cr+(Ur-cr)*$i,Gc=Ui+(Os-Ui)*$i+Math.sin(vt*2.2+gn.phase)*.06*$i,ja=Ki+(gn.tz-Ki)*$i;lr[Ft*3]+=(Hc-lr[Ft*3])*Za,lr[Ft*3+1]+=(Gc-lr[Ft*3+1])*Za,lr[Ft*3+2]+=(ja-lr[Ft*3+2])*Za}if(et.attributes.position.needsUpdate=!0,l.current){const Ft=$e(.86,1,xt)*.4;l.current.style.opacity=Ft.toFixed(3)}if(c.current&&(c.current.style.opacity=(1-bt).toFixed(3)),h.current){const Ft=1-$e(.31,.36,_t);h.current.style.opacity=Ft.toFixed(3),h.current.style.transform=`translateY(${((1-Ft)*16).toFixed(1)}px)`}if(m.current){const Ft=$e(.36,.39,_t);m.current.style.opacity=Ft.toFixed(3),m.current.style.transform=`translateY(${((1-Ft)*16).toFixed(1)}px)`}if(p.current){const Ft=Math.round(1147+Nt*107),gn=String(Math.floor(Ft/60)).padStart(2,"0"),cr=String(Ft%60).padStart(2,"0");p.current.textContent=`${gn}:${cr}`}v.current&&_.current&&(v.current.style.opacity=Nt>.5?"0":"1",_.current.style.opacity=Nt>.5?"1":"0"),ue.update(or,Nt,1-mn),U.render()};return ht(),()=>{cancelAnimationFrame(wn),clearTimeout(xe),window.removeEventListener("resize",ce),sr.forEach(Re=>Re()),ue.dispose(),pe.geometry.dispose(),pe.material.dispose(),pe.dispose(),Q.dispose(),oe.dispose(),P.dispose(),Ie.dispose(),Ae.dispose(),le.dispose(),fe.dispose(),et.dispose(),Qe.dispose(),he.dispose(),ze.dispose(),X.dispose(),Xe.dispose(),De.dispose(),j.forEach(Re=>Re.dispose()),Te.forEach(Re=>Re.dispose()),b.dispose(),U.dispose(),z.dispose(),z.domElement.parentNode===g&&g.removeChild(z.domElement)}},[s]),k.jsxs("div",{ref:r,className:"stage-layer",style:{zIndex:20,opacity:0,visibility:"hidden",pointerEvents:"none"},children:[k.jsx("div",{className:"garden-scroll",tabIndex:0,"aria-label":"Fais défiler le jardin du jour à la nuit",ref:d,children:k.jsx("div",{})}),k.jsxs("div",{className:"sky-hint",children:["Fais défiler pour voir la nuit tomber ",k.jsx("span",{children:"↓"})]}),k.jsx("div",{ref:e,className:"garden-pad","aria-label":"Déplace le cercle pour marcher",role:"group",children:k.jsx("i",{})}),k.jsxs("div",{className:"walk-tip",children:["Déplace le cercle pour marcher",k.jsx("br",{}),"Glisse de côté pour tourner"]}),k.jsx("button",{ref:t,className:"garden-home","aria-label":"Retrouver la vue de départ",children:k.jsx("svg",{width:"23",height:"23",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",strokeLinejoin:"round",children:k.jsx("path",{d:"M3 5v6h6M3 11a9 9 0 1 1 2 7"})})}),k.jsx("div",{ref:a,className:"meadow",style:{position:"absolute",inset:0,width:"100%",height:"100%"}}),k.jsx("div",{style:{position:"absolute",bottom:0,left:0,right:0,height:"36vh",background:"linear-gradient(180deg, rgba(8, 6, 16, 0) 0%, rgba(8, 6, 16, 0.54) 62%, rgba(8, 6, 16, 0.78) 100%)",zIndex:8}}),k.jsxs("div",{ref:c,style:{position:"absolute",top:"calc(1rem + env(safe-area-inset-top, 0px))",left:"calc(1.1rem + env(safe-area-inset-left, 0px))",zIndex:12,display:"inline-flex",alignItems:"center",gap:"0.5rem",padding:"0.42rem 0.88rem",borderRadius:"999px",background:"rgba(10, 10, 24, 0.44)",border:"1px solid rgba(255, 255, 255, 0.14)",backdropFilter:"blur(14px)",WebkitBackdropFilter:"blur(14px)",fontSize:"0.78rem",letterSpacing:"0.1em",color:"#fff6eb"},children:[k.jsxs("span",{style:{position:"relative",width:15,height:15,display:"inline-flex"},children:[k.jsx("span",{ref:v,style:{position:"absolute",inset:0,transition:"opacity 0.4s ease"},children:k.jsx(zv,{size:15,weight:"light",color:"#fbbf24"})}),k.jsx("span",{ref:_,style:{position:"absolute",inset:0,opacity:0,transition:"opacity 0.4s ease"},children:k.jsx(Dv,{size:15,weight:"light",color:"#c4b5fd"})})]}),k.jsx("span",{ref:p,style:{fontVariantNumeric:"tabular-nums"},children:"19:07"})]}),k.jsxs("div",{className:"garden-caption-dock",children:[k.jsx("div",{ref:h,style:{position:"absolute",inset:0,opacity:0},children:k.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.85rem, 4.4vw, 3.35rem)",color:"#fffaf4",textShadow:"0 8px 30px rgba(10, 4, 14, 0.72)"},children:["Tu m’as dit que ",k.jsx("span",{style:{fontStyle:"italic"},children:"les fleurs finissent par faner…"})]})}),k.jsx("div",{ref:m,style:{position:"absolute",inset:0,opacity:0},children:k.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.85rem, 4.4vw, 3.35rem)",color:"#fff8f2",textShadow:"0 8px 30px rgba(8, 6, 20, 0.8)"},children:["Alors je t’ai fait ce jardin"," ",k.jsx("span",{style:{fontStyle:"italic",color:"#f9b8d4"},children:"qui ne fane jamais."})]})})]}),k.jsx("div",{ref:l,style:{position:"absolute",inset:0,zIndex:18,opacity:0,pointerEvents:"none",background:"radial-gradient(ellipse at 50% 48%, rgb(34, 6, 20) 0%, rgb(16, 3, 12) 56%, rgb(9, 2, 8) 100%)"}})]})}const eh=[{id:"multicolore",label:"Multicolore",accent:"#ff4da6",aura:"rgba(225, 36, 112, 0.28)",wrapDark:"#78465a",wrapMid:"#bd7f96",wrapLight:"#f6d8e3",ribbon:"#f5eaf0",roses:[{shadow:"#4c0520",mid:"#df1c62",edge:"#ffb8d4"},{shadow:"#6b3a44",mid:"#c98896",edge:"#f7dde2"},{shadow:"#6c493a",mid:"#d9b59c",edge:"#fff3e6"},{shadow:"#5b0c2e",mid:"#ea3b7d",edge:"#ffd1e3"},{shadow:"#683430",mid:"#e2887d",edge:"#fde4da"},{shadow:"#541446",mid:"#c45ca8",edge:"#f8d8f0"}],lilies:[{throat:"#d6e36a",core:"#c7166e",mid:"#ec569d",edge:"#fff8fb",spot:"#520328"},{throat:"#d9e572",core:"#b61a6b",mid:"#e84c96",edge:"#ffffff",spot:"#4c0524"},{throat:"#d4e16c",core:"#93279c",mid:"#d16be2",edge:"#fdf5ff",spot:"#42084d"}]},{id:"rose-velours",label:"Velours",accent:"#ff2e7e",aura:"rgba(244, 36, 116, 0.34)",wrapDark:"#6b5e66",wrapMid:"#a899a2",wrapLight:"#ede4e9",ribbon:"#f7f2f5",roses:[{shadow:"#4e0320",mid:"#e51666",edge:"#ffb5d4"},{shadow:"#63062b",mid:"#f42c7c",edge:"#ffd2e6"},{shadow:"#45021b",mid:"#c91254",edge:"#fca5c6"},{shadow:"#680d33",mid:"#f24b8e",edge:"#ffe0ed"}],lilies:[{throat:"#dbe478",core:"#c4125e",mid:"#f23c8c",edge:"#fff2f8",spot:"#4c0519"},{throat:"#dbe478",core:"#a81052",mid:"#eb3885",edge:"#ffffff",spot:"#500724"}]},{id:"orchidee",label:"Orchidée",accent:"#c084fc",aura:"rgba(168, 85, 247, 0.28)",wrapDark:"#55406b",wrapMid:"#9174b0",wrapLight:"#e6dcf7",ribbon:"#f5f0fc",roses:[{shadow:"#3b0a66",mid:"#9333ea",edge:"#f3d6ff"},{shadow:"#58116e",mid:"#c048e8",edge:"#fae8ff"},{shadow:"#4c1d95",mid:"#a855f7",edge:"#ede9fe"},{shadow:"#6b165c",mid:"#e858c8",edge:"#fdf2f8"}],lilies:[{throat:"#e5e87a",core:"#6b21a8",mid:"#c084fc",edge:"#ffffff",spot:"#3b0764"},{throat:"#e5e87a",core:"#86198f",mid:"#e879f9",edge:"#fdf4ff",spot:"#4a044e"}]},{id:"nacre",label:"Nacré",accent:"#fbbf24",aura:"rgba(245, 188, 108, 0.24)",wrapDark:"#705e4c",wrapMid:"#b59d84",wrapLight:"#f7ecdd",ribbon:"#fffaf0",roses:[{shadow:"#724d2c",mid:"#e2c49e",edge:"#fffdf7"},{shadow:"#6b3e30",mid:"#e8a898",edge:"#fff4ee"},{shadow:"#7d5d32",mid:"#f0d5a4",edge:"#ffffff"}],lilies:[{throat:"#e8de78",core:"#c97b84",mid:"#f3c1c8",edge:"#ffffff",spot:"#7a2e3a"},{throat:"#e8de78",core:"#b8883b",mid:"#f5d9a6",edge:"#fffdf7",spot:"#6e4814"}]}];function O4(s){const e=Math.sin(s*127.1+311.7)*43758.5453123;return e-Math.floor(e)}function k4(){const s=[".",":",",",";","-","+","r","o","s","e","j","a","d","m","M","#"],t=document.createElement("canvas");t.width=64*s.length,t.height=64;const r=t.getContext("2d");r.clearRect(0,0,t.width,t.height),r.fillStyle="#ffffff",r.textAlign="center",r.textBaseline="middle",r.font='700 50px ui-monospace, "SF Mono", Menlo, Monaco, Consolas, monospace',s.forEach((l,c)=>{r.fillText(l,c*64+64*.5,64*.54)});const a=new ls(t);return a.minFilter=$n,a.magFilter=$n,a.needsUpdate=!0,{tex:a,count:s.length}}function jm(s){const e=[],t=[],r=[],a=[],l=[],c=[],d=[],h=[],m=[],p=new tt,v=new tt,_=new tt,g=new tt,E=new tt,w=new tt,x=new Z,y=new Z,L=new Z,T=(q,O,j,Te,Y,ie,pe,se,$)=>{const he=e.length/3,ue=Y+1,Pe=ie+1;for(let Le=0;Le<Pe;Le++)for(let ze=0;ze<ue;ze++){const X=Le*ue+ze,ot=q[X],Xe=q[Le*ue+Math.max(0,ze-1)],De=q[Le*ue+Math.min(Y,ze+1)],_e=q[Math.max(0,Le-1)*ue+ze],Ie=q[Math.min(ie,Le+1)*ue+ze];x.subVectors(De,Xe),y.subVectors(Ie,_e),L.crossVectors(x,y),L.lengthSq()<1e-10?L.set(0,1,0):L.normalize(),e.push(ot.x,ot.y,ot.z),t.push(L.x,L.y,L.z);const Ae=O[X];r.push(Ae.r,Ae.g,Ae.b);const N=j[X];a.push(N.x,N.y),l.push(Te[X]),c.push(pe),d.push(se),h.push($.x,$.y,$.z)}for(let Le=0;Le<ie;Le++)for(let ze=0;ze<Y;ze++){const X=he+Le*ue+ze,ot=X+1,Xe=X+ue,De=Xe+1;m.push(X,ot,De,X,De,Xe)}},C=(q,O)=>{const j=q.clone().normalize(),Te=Math.abs(j.y)>.92?new Z(1,0,0):new Z(0,1,0),Y=new Z().crossVectors(Te,j).normalize(),ie=new Z().crossVectors(j,Y).normalize(),pe=Math.cos(O),se=Math.sin(O),$=Y.clone().multiplyScalar(pe).addScaledVector(ie,se),he=ie.clone().multiplyScalar(pe).addScaledVector(Y,-se);return{rx:$,up:j,rz:he}},W=(q,O,j,Te,Y)=>new Z(Te.x+Y.rx.x*q+Y.up.x*O+Y.rz.x*j,Te.y+Y.rx.y*q+Y.up.y*O+Y.rz.y*j,Te.z+Y.rx.z*q+Y.up.z*O+Y.rz.z*j),I=(q,O,j,Te,Y,ie)=>{const pe=C(O,Te);v.set(Y.shadow),_.set(Y.mid),g.set(Y.edge);const se=19,$=2.399963229728653;for(let he=0;he<se;he++){const ue=he/(se-1),Pe=j*(.95+.22*ue),Le=1.35-.5*ue,ze=Sn.degToRad(5+62*Math.pow(ue,1.15)),X=7,ot=7,Xe=[],De=[],_e=[],Ie=[];for(let Ae=0;Ae<=ot;Ae++){const N=Ae/ot,A=.25+N*.75,ee=.55*ue*$e(.62,1,A);for(let me=0;me<=X;me++){const le=me/X*2-1,fe=1-.2*Math.pow(Math.abs(le),2.6);let Fe=(.035+.11*ue)*j+Pe*A*fe*Math.sin(ze)*.8+.11*ee*j;Fe+=.03*le*(1-.4*ue)*j;const we=Pe*A*fe*Math.cos(ze)*(1-.12*ue)-.09*ee*j+.06*(1-ue)*j,Ee=$*he+le*Le*.54;Xe.push(W(Fe*Math.cos(Ee),we,Fe*Math.sin(Ee),q,pe));const Ye=$e(.32,1,A)*(.76+.24*ue)+.06*Math.sin(he*2.1);p.copy(v).lerp(_,Math.max(0,Math.min(1,Ye*1.12))),p.lerp(g,Math.pow(N,1.9)*(.48+.44*ue)),De.push(p.clone()),_e.push(new je(me/X,N)),Ie.push(.34+.66*Math.min(1,N*.65+ue*.45))}}T(Xe,De,_e,Ie,X,ot,0,ie+ue*.1,q)}},z=(q,O,j,Te,Y,ie)=>{const pe=C(O,Te);v.set(Y.throat),_.set(Y.core),g.set(Y.mid),E.set(Y.edge),w.set(Y.spot);for(let ue=0;ue<6;ue++){const Pe=ue%2===0,Le=ue/6*Math.PI*2,ze=j*(Pe?1.08:1),X=j*(Pe?.38:.31),ot=10,Xe=12,De=[],_e=[],Ie=[],Ae=[],N=Math.cos(Le),A=Math.sin(Le);for(let ee=0;ee<=Xe;ee++){const me=ee/Xe,le=Math.sin(Math.pow(me,.72)*Math.PI)*(.28+.86*Math.pow(me,.35)),fe=Math.pow(me,.92)*ze,Fe=(Math.sin(me*Math.PI*.78)*.46-Math.pow(Math.max(0,me-.56)/.44,2)*.38)*j+(Pe?.04:-.02)*j;for(let we=0;we<=ot;we++){const Ee=we/ot*2-1,Ye=Ee*le*X,be=(Math.abs(Ee)*.085-(1-Ee*Ee)*.03)*j*Math.sin(me*Math.PI),Ze=Math.sin(me*14+ue*2.1)*.024*j*Math.pow(Math.abs(Ee),1.8)*Math.sin(me*Math.PI);De.push(W(N*fe-A*Ye,Fe+be+Ze,A*fe+N*Ye,q,pe));const et=$e(.4,.88,Math.abs(Ee))*.92+$e(.84,1,me)*.65;p.copy(_).lerp(g,$e(.14,.76,me));const Qe=1-$e(.04,.28,me);p.lerp(v,Qe*(1-Math.abs(Ee)*.35)),p.lerp(E,Math.min(1,et)),me>.15&&me<.68&&Math.abs(Ee)<.55&&O4(ue*97+ee*31+we*17)>.74&&p.lerp(w,.82),_e.push(p.clone()),Ie.push(new je(we/ot,me)),Ae.push(.48+.52*Math.min(1,me*.8+Math.abs(Ee)*.35))}}T(De,_e,Ie,Ae,ot,Xe,1,ie+.06,q)}const se=new tt("#c2410c"),$=new tt("#fb923c"),he=new tt("#ecfccb");for(let ue=0;ue<6;ue++){const Pe=ue/6*Math.PI*2+.52,Le=Math.cos(Pe),ze=Math.sin(Pe),X=[],ot=[],Xe=[],De=[];for(let _e=0;_e<=6;_e++){const Ie=_e/6,Ae=(.04+Ie*.36)*j,N=(.06+Math.sin(Ie*Math.PI*.62)*.44)*j,A=(Ie>.74?.056:.016)*j;for(let ee=0;ee<=3;ee++){const me=ee/3*Math.PI*2;X.push(W(Le*Ae+Math.cos(me)*A,N,ze*Ae+Math.sin(me)*A,q,pe)),p.copy(Ie>.74?Ie>.88?$:se:he),ot.push(p.clone()),Xe.push(new je(ee/3,Ie)),De.push(.9)}}T(X,ot,Xe,De,3,6,1,ie+.08,q)}},U=(q,O,j,Te,Y,ie)=>{const pe=C(O,Y),se=new tt("#0c331c"),$=new tt("#1f6b3f"),he=new tt("#429c64"),ue=4,Pe=7,Le=[],ze=[],X=[],ot=[];for(let Xe=0;Xe<=Pe;Xe++){const De=Xe/Pe,_e=Math.sin(Math.pow(De,.75)*Math.PI)*Te,Ie=Math.sin(De*Math.PI*.72)*j*.36-De*De*j*.18;for(let Ae=0;Ae<=ue;Ae++){const N=Ae/ue*2-1;Le.push(W(N*_e,Ie+Math.abs(N)*.05*j,De*j,q,pe)),p.copy(se).lerp($,.28+De*.62),(Math.abs(N)<.25||De>.8)&&p.lerp(he,.38),ze.push(p.clone()),X.push(new je(Ae/ue,De)),ot.push(.45+.55*De)}}T(Le,ze,X,ot,ue,Pe,2,ie,q)},b=new Z(0,.68,0);[[0,.96,.28,1.12,.86,0],[-.56,.78,.32,1.14,.7,.16],[.56,.78,.32,1.14,.7,.19],[0,.58,.81,1.18,.68,.22],[-.46,.52,.72,1.2,.66,.26],[.46,.52,.72,1.2,.66,.29],[-.84,.48,.24,1.22,.68,.33],[.84,.48,.24,1.22,.68,.36],[-.24,.86,.45,1.14,.62,.24],[.24,.86,.45,1.14,.62,.27],[-.46,.78,-.42,1.14,.68,.31],[.46,.78,-.42,1.14,.68,.34],[0,.74,-.68,1.16,.68,.38],[-.78,.48,-.4,1.22,.64,.41],[.78,.48,-.4,1.22,.64,.44],[0,.42,-.9,1.2,.64,.46],[-.92,.34,-.1,1.22,.62,.48],[.92,.34,-.1,1.22,.62,.5]].forEach(([q,O,j,Te,Y,ie],pe)=>{const se=new Z(q,O,j).normalize(),$=b.clone().addScaledVector(se,Te);I($,se,Y,pe*1.17,s.roses[pe%s.roses.length],ie)}),[[-.32,.64,.7,1.26,.88,.24],[.36,.68,.64,1.26,.88,.28],[-.86,.56,.16,1.28,.84,.34],[.86,.54,.2,1.28,.84,.38],[0,.9,-.32,1.24,.82,.42],[-.56,.64,-.52,1.26,.8,.46],[.56,.64,-.52,1.26,.8,.49]].forEach(([q,O,j,Te,Y,ie],pe)=>{const se=new Z(q,O,j).normalize(),$=b.clone().addScaledVector(se,Te);z($,se,Y,pe*.94+.4,s.lilies[pe%s.lilies.length],ie)});for(let q=0;q<34;q++){const O=q/34*Math.PI*2+q%2*.09,j=q%2===0,Te=j?1.12:.88,Y=j?.72:.98,ie=new Z(Math.cos(O)*Te,Y,Math.sin(O)*Te),pe=new Z(Math.cos(O)*.78,j?.46:.78,Math.sin(O)*.78).normalize();U(ie,pe,j?1.05:.78,j?.32:.25,O+Math.PI*.5,.08+q/34*.16)}const B=new tt(s.wrapDark),V=new tt(s.wrapMid),Q=new tt(s.wrapLight),oe=new Z(0,-.82,0);for(let q=0;q<2;q++){const Y=q*.52,ie=[],pe=[],se=[],$=[];for(let he=0;he<=24;he++){const ue=he/24;for(let Pe=0;Pe<=84;Pe++){const Le=Pe/84,ze=Le*Math.PI*2,X=(ze/(Math.PI*2)*5+Y)%1,ot=Math.abs(X*2-1),Xe=Math.sin(ze*5*3+1.4*q)*.55+Math.sin(ze*5*5+2)*.28;let De,_e;if(ue<.32){const Ae=ue/.32;De=Sn.lerp(.76,.28,Math.pow(Ae,.85))+q*.03,_e=Sn.lerp(-1.82,-.84,Ae),De*=1+.06*Xe*(1-Ae*.7)}else{const Ae=(ue-.32)/.68,N=Math.pow(ot,1.35)*(.24+q*.05)*Math.pow(Ae,1.25);De=.28+Math.pow(Ae,1.06)*(1.56+q*.08)+N*.35,De*=1+.05*Xe*$e(.08,.5,Ae),_e=-.84+Ae*(1.68-q*.12)+N*.66}ie.push(new Z(Math.cos(ze)*De,_e,Math.sin(ze)*De));const Ie=.54+.18*Xe+.3*$e(.3,1,ue)-.14*q;p.copy(B).lerp(V,Math.max(0,Math.min(1,Ie))),p.lerp(Q,$e(.74,1,ue)*.68+$e(.95,1,ue)*.35),pe.push(p.clone()),se.push(new je(Le*4,ue)),$.push(ue<.36?.58+.35*(1-ue/.36):.52+.48*$e(.32,.95,ue))}}T(ie,pe,se,$,84,24,3,.06+q*.04,oe)}const ne=new tt(s.wrapMid).lerp(new tt(s.ribbon),.45),re=new tt(s.ribbon),H=new Z(0,-.86,.34);{const j=[],Te=[],Y=[],ie=[];for(let pe=0;pe<=6;pe++){const se=pe/6,$=-.94+se*.17,he=Math.sin(se*Math.PI)*.032;for(let ue=0;ue<=44;ue++){const Pe=ue/44*Math.PI*2,Le=.33+he;j.push(new Z(Math.cos(Pe)*Le,$,Math.sin(Pe)*Le)),p.copy(ne).lerp(re,.52+.44*Math.sin(se*Math.PI)),Te.push(p.clone()),Y.push(new je(ue/44,se)),ie.push(.92)}}T(j,Te,Y,ie,44,6,4,.1,H)}{const j=[],Te=[],Y=[],ie=[];for(let pe=0;pe<=10;pe++){const se=pe/10*Math.PI;for(let $=0;$<=16;$++){const he=$/16*Math.PI*2;j.push(new Z(Math.sin(se)*Math.cos(he)*.13,-.86+Math.cos(se)*.12,.35+Math.sin(se)*Math.sin(he)*.09)),p.copy(ne).lerp(re,.65+.32*Math.sin(se)),Te.push(p.clone()),Y.push(new je($/16,pe/10)),ie.push(.96)}}T(j,Te,Y,ie,16,10,4,.12,H)}for(const q of[-1,1]){const Te=[],Y=[],ie=[],pe=[];for(let se=0;se<=6;se++){const $=(se/6-.5)*.24;for(let he=0;he<=28;he++){const ue=he/28*Math.PI*2,Pe=q*(.05+Math.sin(ue*.5)*.64),Le=-.84+Math.sin(ue)*.23+$*Math.cos(ue*.5),ze=.38+Math.sin(ue*.5)*.22+Math.cos(ue)*.08+Math.abs($)*.18;Te.push(new Z(Pe,Le,ze)),p.copy(ne).lerp(re,.48+.48*Math.sin(ue*.5)),Y.push(p.clone()),ie.push(new je(he/28,se/6)),pe.push(.75+.25*Math.sin(ue*.5))}}T(Te,Y,ie,pe,28,6,4,.13,H)}for(const q of[-1,1]){const Te=[],Y=[],ie=[],pe=[];for(let se=0;se<=20;se++){const $=se/20,he=q*(.07+$*.48+Math.sin($*4.2)*.04),ue=-.92-$*1.02,Pe=.41+Math.sin($*3.4)*.08+$*.12,Le=.095+$*.04;for(let ze=0;ze<=5;ze++){const X=ze/5*2-1,ot=$>.92?(1-Math.abs(X))*.065:0;Te.push(new Z(he+X*Le,ue+ot,Pe+Math.abs(X)*.015)),p.copy(ne).lerp(re,.66+.26*Math.cos($*3)-Math.abs(X)*.1),Y.push(p.clone()),ie.push(new je(ze/5,$)),pe.push(.88)}}T(Te,Y,ie,pe,5,20,4,.14,H)}const de=new fn;return de.setAttribute("position",new zt(e,3)),de.setAttribute("normal",new zt(t,3)),de.setAttribute("color",new zt(r,3)),de.setAttribute("uv",new zt(a,2)),de.setAttribute("aAo",new zt(l,1)),de.setAttribute("aMatType",new zt(c,1)),de.setAttribute("aBloomOrder",new zt(d,1)),de.setAttribute("aAnchor",new zt(h,3)),de.setIndex(m),de}function B4(){const s=document.createElement("canvas");s.width=512,s.height=210;const e=s.getContext("2d");e.fillStyle="#14050c",e.fillRect(0,0,512,210),e.strokeStyle="rgba(255, 224, 236, 0.72)",e.lineWidth=4,e.strokeRect(12,12,488,186),e.beginPath(),e.arc(48,105,11,0,Math.PI*2),e.strokeStyle="#f5d093",e.lineWidth=4,e.stroke(),e.fillStyle="#fff5f8",e.font='italic 500 58px "Playfair Display", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.fillText("pour Jade",284,108);const t=new ls(s);return t.colorSpace=xn,t.anisotropy=8,t}function V4(){const s=document.createElement("canvas");s.width=256,s.height=256;const e=s.getContext("2d");e.clearRect(0,0,256,256);const t=e.createRadialGradient(34,128,12,130,108,215);t.addColorStop(0,"#e0f2fe"),t.addColorStop(.28,"#38bdf8"),t.addColorStop(.68,"#0284c7"),t.addColorStop(.9,"#1e3a8a"),t.addColorStop(1,"#0c1633"),e.beginPath(),e.moveTo(8,128),e.bezierCurveTo(40,22,222,14,240,82),e.bezierCurveTo(248,118,180,145,8,138),e.closePath(),e.fillStyle=t,e.fill(),e.beginPath(),e.moveTo(8,134),e.bezierCurveTo(135,134,210,162,182,218),e.bezierCurveTo(148,252,48,238,8,148),e.closePath(),e.fillStyle=t,e.fill();const r=new ls(s);return r.colorSpace=xn,r}function H4(){const s=document.createElement("canvas");s.width=64,s.height=64;const e=s.getContext("2d");e.clearRect(0,0,64,64);const t=e.createRadialGradient(32,28,4,32,32,28);t.addColorStop(0,"rgba(255,255,255,0.95)"),t.addColorStop(.65,"rgba(255,255,255,0.65)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.beginPath(),e.ellipse(32,32,26,17,0,0,Math.PI*2),e.fill();const r=new ls(s);return r.colorSpace=xn,r}function G4({progressRef:s}){const e=S.useRef(null),t=S.useRef(null),r=S.useRef(0),[a,l]=S.useState(0),c=eh[a],d=S.useRef(null),h=S.useRef(null),m=S.useRef(null),p=S.useRef(null),v=S.useRef(null);return S.useEffect(()=>{const _=t.current;if(!_)return;let g=_.clientWidth,E=_.clientHeight,w=Math.min(window.devicePixelRatio||1,Math.min(1.65,Math.sqrt(125e4/(g*E))));const x=new af({antialias:!0,alpha:!0,powerPreference:"high-performance"});x.setPixelRatio(w),x.setSize(g,E),x.setClearColor(0,0),x.autoClear=!1,x.toneMapping=Uc,x.toneMappingExposure=1.1,_.appendChild(x.domElement);const y=new Ii(Math.max(1,Math.floor(g*w)),Math.max(1,Math.floor(E*w)),{minFilter:$n,magFilter:$n,format:Li}),L=new Uo,T=new ai(40,g/E,.08,100);let C=Math.max(E<645&&g<E?12.4:10.8,6.35*E/g);T.position.set(0,.42,C);const W=new Di;W.position.set(0,-.22,0),L.add(W);const I=new Qt({uniforms:{uTime:{value:0},uBloom:{value:.25},uScatter:{value:0}},vertexShader:`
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
      `,vertexColors:!0,side:Wn,transparent:!0}),z=jm(eh[0]),U=new Xt(z,I);d.current=U,W.add(U);const b=new Di,P=V4(),F=new Pi({map:P,transparent:!0,side:Wn,depthWrite:!1}),B=new oi(.64,.64);B.translate(.32,0,0);const V=new oi(.64,.64);V.scale(-1,1,1),V.translate(-.32,0,0);const Q=new Xt(B,F),oe=new Xt(V,F),ne=new df(.026,.26,4,8),re=new Pi({color:"#0c1631"}),H=new Xt(ne,re);H.rotation.x=Math.PI*.5,b.add(Q,oe,H),W.add(b);const{tex:de,count:q}=k4(),O=new Uo,j=new rf(-1,1,1,-1,0,1),Te=new Qt({uniforms:{tScene:{value:y.texture},tAtlas:{value:de},uResolution:{value:new je(g*w,E*w)},uCellSize:{value:(g<768?5.2:6.2)*w},uGlyphCount:{value:q}},vertexShader:`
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
      `,transparent:!0,depthTest:!1,depthWrite:!1}),Y=new oi(2,2);O.add(new Xt(Y,Te));const ie=new Uo,pe=new Di;pe.position.copy(W.position),ie.add(pe);const se=new Di;se.position.set(.32,-.92,.52),pe.add(se);const $=new kc(.0055,.0055,.44,6),he=new Pi({color:"#f3dce6",transparent:!0,opacity:.85}),ue=new Xt($,he);ue.position.set(.16,-.17,.02),ue.rotation.z=.65,se.add(ue);const Pe=B4(),Le=new oi(.92,.38),ze=new Pi({map:Pe,side:Dr,transparent:!0,opacity:.96}),X=new Xt(Le,ze);X.position.set(.56,-.42,.064),X.rotation.z=-.32;const ot=new Xt(Le,ze);ot.position.set(.56,-.42,.056),ot.rotation.set(0,Math.PI,.32),se.add(X,ot);const Xe=54,De=H4(),_e=new oi(.18,.12),Ie=new Pi({map:De,color:"#ff96c4",side:Wn,transparent:!0,opacity:.58,depthWrite:!1}),Ae=new Fo(_e,Ie,Xe),N=[],A=new tt,ee=["#ff5ca0","#fda4af","#f472b6","#fbcfe8","#f43f5e"];for(let it=0;it<Xe;it++){const kt=Math.random()*Math.PI*2,It=2+Math.random()*2.8,li=-1.5+Math.random()*4;N.push({a:kt,rad:It,y:li,speed:.14+Math.random()*.25,rotSpeed:(Math.random()-.5)*1.8,scale:.65+Math.random()*1.15,phase:Math.random()*Math.PI*2}),A.set(ee[it%ee.length]),Ae.setColorAt(it,A)}Ae.instanceColor.needsUpdate=!0,pe.add(Ae);const me=new Cn;let le=!1,fe=0,Fe=0,we=0,Ee=.24,Ye=0,be=1,Ze=1;const et=it=>Math.hypot(it[0].clientX-it[1].clientX,it[0].clientY-it[1].clientY);function Qe(it){it.preventDefault(),Ze=Sn.clamp(Ze-it.deltaY*.004,1,3.8)}const Be=it=>{var It;if(((It=it.touches)==null?void 0:It.length)===2){Ye=et(it.touches)/Ze,le=!1;return}le=!0;const kt=it.touches?it.touches[0]:it;fe=kt.clientX,Fe=kt.clientY},mt=it=>{var It;if(((It=it.touches)==null?void 0:It.length)===2&&Ye){Ze=Sn.clamp(et(it.touches)/Ye,1,3.8);return}if(!le)return;const kt=it.touches?it.touches[0]:it;we+=(kt.clientX-fe)*.009,Ee=Math.max(-.45,Math.min(.68,Ee+(kt.clientY-Fe)*.0055)),fe=kt.clientX,Fe=kt.clientY},ft=()=>{Ye=0,le=!1},gt=x.domElement;gt.addEventListener("wheel",Qe,{passive:!1}),gt.addEventListener("dblclick",K);function K(){Ze=1}gt.addEventListener("mousedown",Be),window.addEventListener("mousemove",mt),window.addEventListener("mouseup",ft),gt.addEventListener("touchstart",Be,{passive:!0}),window.addEventListener("touchmove",mt,{passive:!0}),window.addEventListener("touchend",ft);let Oe=null;const Se=()=>{_&&(g=_.clientWidth,E=_.clientHeight,!(g<=0||E<=0)&&(w=Math.min(window.devicePixelRatio||1,Math.min(1.65,Math.sqrt(125e4/(g*E)))),T.aspect=g/E,C=Math.max(E<645&&g<E?12.4:10.8,6.35*E/g),T.updateProjectionMatrix(),x.setPixelRatio(w),x.setSize(g,E),y.setSize(Math.max(1,Math.floor(g*w)),Math.max(1,Math.floor(E*w))),Te.uniforms.uResolution.value.set(g*w,E*w),Te.uniforms.uCellSize.value=(g<768?5.2:6.2)*w))},Ce=()=>{clearTimeout(Oe),Oe=setTimeout(Se,140)};window.addEventListener("resize",Ce);const We=new Z;let qe,at=0,Ot=!1;const Yt=()=>{if(qe=requestAnimationFrame(Yt),Ot&&s.sleep)return;Ot=!0;const it=s.current,kt=wr(it,.27,.288,.436,.46);if(e.current&&(e.current.style.opacity=kt.toFixed(3),e.current.style.visibility=kt>.004?"visible":"hidden",e.current.style.pointerEvents=kt>.45?"auto":"none"),kt<=.004)return;at+=.016;const It=Nc(it,.272,.456),cn=$e(0,.25,It),Zn=Sn.lerp(2.15,C,cn),Jn=Sn.lerp(1.56,.48,cn);be+=(Ze-be)*.12;const ci=1+(be-1)*cn*(1-$e(.71,.95,It));Math.abs(T.zoom-ci)>.001&&(T.zoom=ci,T.updateProjectionMatrix()),T.position.set(0,Jn,Zn),We.set(0,Sn.lerp(1.48,.24,cn),Sn.lerp(.32,0,cn)),T.lookAt(We);const ui=.16+Math.min(1,It/.46)*.94,pn=$e(.76,1,It);I.uniforms.uTime.value=at,I.uniforms.uBloom.value=ui,I.uniforms.uScatter.value=pn,!le&&be<1.1&&(we+=.0022);const sr=-.18+It*Math.PI*.52;W.rotation.y+=(sr+we-W.rotation.y)*.08,W.rotation.x+=(Ee*cn-W.rotation.x)*.08,W.rotation.z=(1-cn)*-.2,W.position.y=-.22+Math.sin(at*1.1)*.045,pe.position.copy(W.position),pe.rotation.copy(W.rotation);const nn=$e(.14,.26,It)*(1-$e(.74,.88,It));se.visible=nn>.01,ze.opacity=nn*.96,he.opacity=nn*.85,se.rotation.z=Math.sin(at*1.6)*.055;const xi=$e(.18,.48,It),En=at*.68,_i=4.4-xi*2.75+pn*3.4+Math.sin(at*1.4)*.2;b.visible=xi>.02,b.scale.setScalar((.48+xi*.65)*(1-pn*.45)),b.position.set(Math.cos(En)*_i,2.12+(1-xi)*1.25+pn*1.9+Math.sin(at*2)*.28,Math.sin(En)*_i),b.rotation.y=-En+Math.PI*.5,b.rotation.x=.22,b.rotation.z=Math.sin(at*2)*.16;const Ni=Math.sin(at*13.5)*.85;Q.rotation.y=-Ni,oe.rotation.y=Ni;for(let rn=0;rn<Xe;rn++){const D=N[rn],ae=D.a+at*D.speed+pn*2.6,xe=D.rad*(1-pn*.45)+Math.sin(at+D.phase)*.16,ye=D.y+Math.sin(at*.9+D.phase)*.28+pn*.85;me.position.set(Math.cos(ae)*xe,ye,Math.sin(ae)*xe),me.rotation.set(at*D.rotSpeed+D.phase,ae,at*.7),me.scale.setScalar(D.scale*(.45+cn*.55+pn*.75)),me.updateMatrix(),Ae.setMatrixAt(rn,me.matrix)}if(Ae.instanceMatrix.needsUpdate=!0,h.current&&(h.current.style.opacity=(cn*(1-pn*.8)).toFixed(3)),m.current){const rn=wr(It,.14,.22,.44,.52);m.current.style.opacity=rn.toFixed(3),m.current.style.transform=`translateY(${((1-rn)*14).toFixed(1)}px)`}if(p.current){const rn=wr(It,.48,.54,.77,.86);p.current.style.opacity=rn.toFixed(3),p.current.style.transform=`translateY(${((1-rn)*14).toFixed(1)}px)`}if(v.current){const rn=wr(It,.17,.27,.74,.84);v.current.style.opacity=rn.toFixed(3),v.current.style.pointerEvents=rn>.35?"auto":"none",v.current.style.transform=`translateY(${((1-rn)*12).toFixed(1)}px)`}x.setRenderTarget(y),x.clear(),x.render(L,T),x.setRenderTarget(null),x.clear(),x.render(O,j),x.clearDepth(),x.render(ie,T),s.capture&&!s.points&&(s.points=s.capture(x.domElement))};return Yt(),()=>{cancelAnimationFrame(qe),clearTimeout(Oe),window.removeEventListener("resize",Ce),gt.removeEventListener("wheel",Qe),gt.removeEventListener("dblclick",K),gt.removeEventListener("mousedown",Be),window.removeEventListener("mousemove",mt),window.removeEventListener("mouseup",ft),gt.removeEventListener("touchstart",Be),window.removeEventListener("touchmove",mt),window.removeEventListener("touchend",ft),d.current&&d.current.geometry.dispose(),I.dispose(),y.dispose(),de.dispose(),Te.dispose(),Y.dispose(),$.dispose(),he.dispose(),Le.dispose(),ze.dispose(),Pe.dispose(),B.dispose(),V.dispose(),F.dispose(),P.dispose(),ne.dispose(),re.dispose(),_e.dispose(),Ie.dispose(),De.dispose(),x.dispose(),gt.parentNode===_&&_.removeChild(gt)}},[s]),S.useEffect(()=>{const _=d.current;if(!_||r.current===a)return;r.current=a;const g=_.geometry;_.geometry=jm(c),g.dispose()},[c]),k.jsxs("div",{ref:e,className:"stage-layer",style:{zIndex:25,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[k.jsx("div",{ref:h,style:{position:"absolute",inset:0,pointerEvents:"none",zIndex:0,opacity:0,background:`radial-gradient(circle at 50% 42%, ${c.aura} 0%, rgba(14, 3, 10, 0) 56%)`,transition:"background 0.65s ease"}}),k.jsx("div",{ref:t,style:{position:"absolute",inset:0,width:"100%",height:"100%",cursor:"grab",zIndex:1}}),k.jsx("div",{className:"scene-top-header",style:{minHeight:"105px"},children:k.jsxs("div",{style:{position:"relative",maxWidth:"680px",margin:"0 auto",minHeight:"80px"},children:[k.jsx("div",{ref:m,style:{position:"absolute",inset:0,opacity:0},children:k.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.8rem, 4.4vw, 3.3rem)",color:"#fff9fc"},children:["Un bouquet ",k.jsx("span",{style:{fontStyle:"italic"},children:"pour ma Mimi."})]})}),k.jsx("div",{ref:p,style:{position:"absolute",inset:0,opacity:0},children:k.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.8rem, 4.4vw, 3.3rem)",color:"#fff9fc"},children:["Celui-ci gardera ses couleurs"," ",k.jsx("span",{style:{fontStyle:"italic",color:"#f9a8d4"},children:"pour toujours."})]})})]})}),k.jsxs("div",{ref:v,className:"scene-bottom-dock",style:{opacity:0},children:[k.jsx("div",{style:{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"0.45rem"},children:eh.map((_,g)=>k.jsxs("button",{type:"button",onClick:()=>l(g),className:`pill-control ${g===a?"active":""}`,children:[k.jsx("span",{style:{width:7,height:7,borderRadius:"50%",background:_.accent,display:"inline-block"}}),k.jsx("span",{children:_.label})]},_.id))}),k.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"0.42rem",fontSize:"0.72rem",color:"rgba(255,255,255,0.52)"},children:[k.jsx(f1,{size:14,weight:"light"}),k.jsx("span",{children:"Glisse pour tourner · Pince pour zoomer"})]})]})]})}const Po=[{id:"normal",label:"Mimi sage",headline:"Chaque fleur finit par dessiner ton visage.",src:"./photos/portrait_normal_1.jpg",accent:"#ff7eb3"},{id:"crazy1",label:"La vraie Mimi",headline:"Bon… on connaît surtout cette version-là.",src:"./photos/portrait_crazy_1.jpg",accent:"#fbbf24"},{id:"crazy2",label:"Mode chaos",headline:"Une tête de fou certifiée 100 % Mimi.",src:"./photos/portrait_crazy_2.jpg",accent:"#c084fc"}],si=[{src:"./photos/couple_hoodies.jpg",caption:"Matchy-matchy en bleu ciel",rotate:-3.2},{src:"./photos/couple_horse_sn.jpg",caption:"The Horse & Mimi",rotate:2.5},{src:"./photos/couple_bisou.jpg",caption:"Juste nous deux",rotate:-1.8},{src:"./photos/portrait_normal_2.jpg",caption:"mimi'",rotate:3},{src:"./photos/couple_train_off.jpg",caption:"Mode off dans le train",rotate:-2.4},{src:"./photos/couple_cagoule_2.jpg",caption:"Duo de braqueurs",rotate:2.4},{src:"./photos/mimi_sourire.jpg",caption:"Ton vrai sourire",rotate:-3.2},{src:"./photos/couple_nuit_bisou.jpg",caption:"Au calme, la nuit",rotate:1.9},{src:"./photos/portrait_crazy_1.jpg",caption:"Tête de fou n°1",rotate:-3.1},{src:"./photos/couple_shoulder.jpg",caption:"Posée sur l’épaule",rotate:2.6},{src:"./photos/couple_lunettes.jpg",caption:"La moue avec les lunettes",rotate:2.1},{src:"./photos/couple_regard.jpg",caption:"Un regard qui veut tout dire",rotate:-2},{src:"./photos/couple_bouille.jpg",caption:"« Ma bouille »",rotate:-2.6},{src:"./photos/couple_train_chaud.jpg",caption:"« Le boug me donne chaud »",rotate:1.8},{src:"./photos/couple_upsidedown.jpg",caption:"À l’envers comme d’hab",rotate:-2.8},{src:"./photos/portrait_crazy_2.jpg",caption:"Tête de fou n°2",rotate:2.7},{src:"./photos/couple_escalator.jpg",caption:"En mission dans l’escalator",rotate:-2.2},{src:"./photos/portrait_normal_3.jpg",caption:"Jade au travail",rotate:2.4},{src:"./photos/couple_pieds.jpg",caption:"Attaque surprise",rotate:-1.9},{src:"./photos/mimi_miroir_chambre.jpg",caption:"Mimi dans son élément",rotate:-2.6},{src:"./photos/couple_bus.jpg",caption:"Ambiance bus de nuit",rotate:2.5},{src:"./photos/couple_verriere.jpg",caption:"Sortie du soir",rotate:2.1},{src:"./photos/mimi_cagoule_bw.jpg",caption:"Mode bandit noir & blanc",rotate:-2.9},{src:"./photos/couple_closeup_soiree.jpg",caption:"De très près",rotate:-1.8},{src:"./photos/couple_cagoule_1.jpg",caption:"« Tout ça me fume »",rotate:1.7},{src:"./photos/couple_ceiling.jpg",caption:"Pris sur le fait",rotate:2.9},{src:"./photos/couple_cou.jpg",caption:"Câlin & grimace",rotate:-2.3},{src:"./photos/couple_miroir_valise.jpg",caption:"Miroir avant de bouger",rotate:1.9},{src:"./photos/couple_lit_fun.jpg",caption:"Moments en famille",rotate:-2.1}],is={greeting:"Pour toi, Jade,",audioSrc:"./audio/lettre-jade.mp3",audioDuration:114.43,syncedParagraphs:[[{start:.45,end:2.35,text:"Juste cette fois-ci, je vais t’aimer à MA"},{start:2.55,end:2.98,text:"manière."},{start:4.02,end:5.05,text:"Celle d’un geek"},{start:5.65,end:6.24,text:"amoureux."},{start:7.45,end:11.28,text:"Tu m’as toujours dit que tu n’aimais pas les fleurs parce qu’elles finissent toujours par faner,"},{start:11.74,end:12.5,text:"par mourir."},{start:13.45,end:14.62,text:"Alors, je t’ai fait ce jardin."},{start:15.12,end:16.73,text:"Je voulais quelque chose qui reste,"},{start:17.28,end:18.8,text:"qui ne perde jamais de ses couleurs"},{start:19.9,end:20.98,text:"et que tu pourras ouvrir"},{start:21.22,end:21.82,text:"quand tu veux."}],[{start:23.12,end:25.36,text:"On le sait tous les deux, notre histoire n’a pas été facile."},{start:26.23,end:28.09,text:"On a eu nos peines, mais nos moments de joie,"},{start:28.9,end:31.36,text:"nos hauts comme nos bas aussi. Mais personnellement,"},{start:32.05,end:34.95,text:"depuis le collège et jusqu’à maintenant, je n’ai jamais cessé de te le dire :"},{start:36.4,end:37.06,text:"tu avais"},{start:37.4,end:38.5,text:"et tu as toujours eu"},{start:38.95,end:39.94,text:"une place dans mon cœur."},{start:40.45,end:41.81,text:"Et tu l’auras toujours,"},{start:42.25,end:43.68,text:"personne ne pourra te la retirer."}],[{start:44.96,end:45.38,text:"J’aime"},{start:45.66,end:46.79,text:"ce côté fou de toi,"},{start:47.05,end:48.33,text:"le fait que tu sois naturelle,"},{start:49.05,end:50.6,text:"que tu arrives même à péter devant moi,"},{start:51.3,end:52.86,text:"que tu fasses toutes tes conneries,"},{start:53.46,end:54.31,text:"tes têtes de con…"},{start:54.6,end:55.1,text:"Et puis,"},{start:55.95,end:57.36,text:"il y a moi qui reste sérieux"},{start:57.9,end:58.38,text:"à chaque fois."},{start:58.95,end:59.56,text:"Ça me fait rire."}],[{start:60.82,end:63.27,text:"Pour cette année, et comme pour toutes en fait,"},{start:64.12,end:64.9,text:"je te souhaite le meilleur,"},{start:65.35,end:65.94,text:"sincèrement."},{start:66.93,end:67.57,text:"Beaucoup de paix,"},{start:67.9,end:69.03,text:"énormément de paix,"},{start:69.75,end:70.56,text:"mais de la joie surtout."},{start:71.18,end:72.62,text:"J’espère que tu avanceras,"},{start:72.83,end:74.87,text:"que tu seras fière de tout ce que tu fais."},{start:75.7,end:77.2,text:"Moi, je suis déjà fier de toi,"},{start:77.57,end:81.02,text:"de tout le parcours que tu as accompli, de ce que tu as traversé."},{start:81.7,end:83.1,text:"Et j’espère que tu riras"},{start:83.52,end:83.88,text:"autant"},{start:84.57,end:87.12,text:"qu’il y a de fleurs et de pétales dans ce jardin que j’ai fait."}],[{start:87.72,end:89.85,text:"Je ne sais pas ce que l’avenir nous réserve,"},{start:90.24,end:92.63,text:"mais je sais que dans n’importe lequel des futurs,"},{start:93.16,end:94.38,text:"je continuerai de t’aimer."}],[{start:95.28,end:96.52,text:"Demain tu bosses mais…"},{start:97.12,end:98.26,text:"enfin, demain… aujourd’hui,"},{start:98.27,end:99.34,text:"tu bosses"},{start:99.6,end:101.68,text:"mais profite à fond de ta journée."},{start:102.2,end:104.07,text:"Tu brillais déjà avant,"},{start:104.7,end:106.17,text:"tu mérites de briller aujourd’hui"},{start:108.6,end:109.9,text:"et tu continueras de briller"},{start:110.92,end:111.55,text:"pour toujours."}]],verses:["Quand les pétales d’ailleurs s’effacent au matin,","Les nôtres restent ouverts au creux de ce jardin.","Qu’importe le chemin, la distance ou les jours,","Ta lumière demeure, aujourd’hui et toujours."],closing:"Joyeux anniversaire Jade",signature:"de Babere, juste un homme qui t’aime"};function Xm(s,e,t,r,a){const d=document.createElement("canvas");d.width=110,d.height=120;const h=d.getContext("2d",{willReadFrequently:!0}),m=s.width/s.height,p=110/120;let v=0,_=0,g=s.width,E=s.height;m>p?(g=s.height*p,v=(s.width-g)*.5):(E=s.width/p,_=(s.height-E)*.16),h.drawImage(s,v,_,g,E,0,0,110,120);const w=h.getImageData(0,0,110,120).data,x=[],y=110*.5,L=120*.48,T=e/110,C=t/120,W=[[255,62,144],[214,96,255],[255,198,88],[255,118,178],[168,85,247]];for(let I=0;I<120;I++)for(let z=0;z<110;z++){const U=(z-y)/50.6,b=(I-L)/(120*.47),P=Math.sqrt(U*U+b*b);if(P>1.08)continue;if(P>.86){const q=1-(P-.86)/.24;if(Math.random()>q)continue}const F=(I*110+z)*4;let B=w[F],V=w[F+1],Q=w[F+2];const oe=(.299*B+.587*V+.114*Q)/255;let ne=!1;if(P>.78){ne=!0;const q=Math.min(1,(P-.78)/.28),O=W[Math.floor(Math.random()*W.length)],j=Math.pow(q,.85)*.88;B=Math.min(255,Math.round(B*(1-j)+O[0]*j)),V=Math.min(255,Math.round(V*(1-j)+O[1]*j)),Q=Math.min(255,Math.round(Q*(1-j)+O[2]*j))}else B=Math.min(255,Math.max(0,Math.round((B-128)*1.08+134))),V=Math.min(255,Math.max(0,Math.round((V-128)*1.06+130))),Q=Math.min(255,Math.max(0,Math.round((Q-128)*1.05+131)));const re=r+z*T+(Math.random()-.5)*T*.38,H=a+I*C+(Math.random()-.5)*C*.38,de=Math.max(2.1,T*(ne?1.23:1.18+oe*.25));x.push({tx:re,ty:H,r:B,g:V,b:Q,size:de,rot:Math.atan2(b,U)+(Math.random()-.5)*.9,phase:Math.random()*Math.PI*2,isRim:ne,vortexAngle:Math.atan2(b,U)+P*3.8,vortexRad:150+P*370+Math.random()*110})}return x}function W4({progressRef:s}){const e=S.useRef(null),t=S.useRef(null),r=S.useRef(null),a=S.useRef(null),[l,c]=S.useState(0),d=Po[l],h=S.useRef([]),m=S.useRef({}),p=S.useRef(0),v=S.useRef(!1),_=(w,x=!0)=>{c(w),p.current=w;const y=t.current;if(!y)return;const L=m.current[Po[w].id];if(!L)return;const T=y.clientWidth,C=y.clientHeight,W=Math.min(C*.54,T*.94,560),I=Math.min(T*.86,W*(110/120)),z=(T-I)*.5,U=(C-W)*.47,b=Xm(L,I,W,z,U),P=h.current,F=T*.5,B=C*.5;x&&on.playChime(w===0?[523.25,659.25,783.99]:[587.33,739.99,880,1174.66]),h.current=b.map((V,Q)=>{const oe=P[Q%Math.max(1,P.length)],ne=Math.atan2((oe?oe.y:B)-B,(oe?oe.x:F)-F)+1.05,re=x?130+Math.random()*260:0;return{x:oe?oe.x:F+Math.cos(V.vortexAngle)*V.vortexRad,y:oe?oe.y:B+Math.sin(V.vortexAngle)*V.vortexRad,vx:Math.cos(ne)*re*.16,vy:Math.sin(ne)*re*.16,tx:V.tx,ty:V.ty,r:oe?oe.r:V.r,g:oe?oe.g:V.g,b:oe?oe.b:V.b,tr:V.r,tg:V.g,tb:V.b,size:V.size,rot:V.rot,phase:V.phase,isRim:V.isRim,vortexAngle:V.vortexAngle,vortexRad:V.vortexRad}})},g=w=>{v.current=!0,_(w,!0)},E=()=>{const w=t.current;if(!w)return;on.playChime([659.25,783.99,987.77]);const x=w.clientWidth*.5,y=w.clientHeight*.5;h.current.forEach(L=>{const T=Math.atan2(L.y-y,L.x-x)+1.18,C=16+Math.random()*30;L.vx+=Math.cos(T)*C,L.vy+=Math.sin(T)*C})};return S.useEffect(()=>{const w=t.current;if(!w)return;const x=w.getContext("2d");let y,L=w.clientWidth,T=w.clientHeight;const C={x:-9999,y:-9999,active:!1},W=ne=>{const re=w.getBoundingClientRect(),H=ne.touches?ne.touches[0]:ne;C.x=H.clientX-re.left,C.y=H.clientY-re.top,C.active=!0},I=()=>{C.active=!1};w.addEventListener("mousemove",W),w.addEventListener("mouseleave",I),w.addEventListener("touchmove",W,{passive:!0}),w.addEventListener("touchend",I);const z=Array.from({length:32},(ne,re)=>({angle:re/32*Math.PI*2,radiusX:.28+Math.random()*.24,radiusY:.3+Math.random()*.22,speed:(.22+Math.random()*.36)*(re%2===0?1:-1),flapSpeed:8+Math.random()*6,size:7+Math.random()*9,color:["#ff5ca8","#e879f9","#fde047","#38bdf8","#fb7185"][re%5],phase:Math.random()*Math.PI*2})),U=()=>{const ne=Po[p.current],re=m.current[ne.id];if(!re)return;const H=Math.min(T*.54,L*.94,560),de=Math.min(L*.86,H*(110/120)),q=(L-de)*.5,O=(T-H)*.47,j=Xm(re,de,H,q,O),Te=L*.5,Y=T*.5;h.current=j.map(ie=>({x:Te+Math.cos(ie.vortexAngle)*ie.vortexRad,y:Y+Math.sin(ie.vortexAngle)*ie.vortexRad,vx:0,vy:0,tx:ie.tx,ty:ie.ty,r:ie.r,g:ie.g,b:ie.b,tr:ie.r,tg:ie.g,tb:ie.b,size:ie.size,rot:ie.rot,phase:ie.phase,isRim:ie.isRim,vortexAngle:ie.vortexAngle,vortexRad:ie.vortexRad}))};let b=0,P=0,F=null;const B=()=>{const ne=w.clientWidth,re=w.clientHeight;if(ne<=0||re<=0||b>0&&Math.abs(ne-b)<2&&Math.abs(re-P)<120)return;b=ne,P=re;const H=Math.min(window.devicePixelRatio||1,ne<768?1.5:2);L=ne,T=re,w.width=L*H,w.height=T*H,x.setTransform(H,0,0,H,0,0),U()},V=()=>{clearTimeout(F),F=setTimeout(B,160)};Po.forEach((ne,re)=>{const H=new Image;H.crossOrigin="anonymous",H.onload=()=>{m.current[ne.id]=H,re===p.current&&h.current.length===0&&U()},H.src=ne.src}),B(),window.addEventListener("resize",V);let Q=0;const oe=()=>{y=requestAnimationFrame(oe);const ne=s.current,re=wr(ne,.436,.466,.588,.61);if(e.current&&(e.current.style.opacity=re.toFixed(3),e.current.style.visibility=re>.004?"visible":"hidden",e.current.style.pointerEvents=re>.45?"auto":"none"),re<=.004)return;Q+=.016;const H=Nc(ne,.44,.606),de=wr(H,.1,.22,.8,.9);r.current&&(r.current.style.opacity=de.toFixed(3),r.current.style.transform=`translateY(${((1-de)*10).toFixed(1)}px)`),a.current&&(a.current.style.opacity=de.toFixed(3),a.current.style.pointerEvents=de>.35?"auto":"none",a.current.style.transform=`translateY(${((1-de)*10).toFixed(1)}px)`);const q=$e(0,.22,H),O=$e(.84,1,H),j=v.current?1-O:q*(1-O);x.clearRect(0,0,L,T);const Te=L*.5,Y=T*.5,ie=x.createRadialGradient(Te,Y,30,Te,Y,Math.min(L,T)*.56);ie.addColorStop(0,"rgba(244, 114, 182, 0.18)"),ie.addColorStop(.45,"rgba(168, 85, 247, 0.12)"),ie.addColorStop(1,"rgba(0,0,0,0)"),x.fillStyle=ie,x.fillRect(0,0,L,T);const pe=h.current;for(let se=0;se<pe.length;se++){const $=pe[se],he=$.vortexAngle+Q*.55,ue=Te+Math.cos(he)*$.vortexRad,Pe=Y+Math.sin(he)*$.vortexRad,Le=$.isRim?2.4:.34,ze=ue+($.tx+Math.sin(Q*1.4+$.phase)*Le-ue)*j,X=Pe+($.ty+Math.cos(Q*1.15+$.phase)*Le-Pe)*j;if($.vx=($.vx+(ze-$.x)*.1)*.76,$.vy=($.vy+(X-$.y)*.1)*.76,C.active){const ot=$.x-C.x,Xe=$.y-C.y,De=ot*ot+Xe*Xe;if(De<6400&&De>1){const _e=Math.sqrt(De),Ie=(80-_e)/80*7.8;$.vx+=ot/_e*Ie,$.vy+=Xe/_e*Ie}}$.x+=$.vx,$.y+=$.vy,$.r+=($.tr-$.r)*.12,$.g+=($.tg-$.g)*.12,$.b+=($.tb-$.b)*.12,x.fillStyle=`rgb(${$.r|0},${$.g|0},${$.b|0})`,x.beginPath(),x.ellipse($.x,$.y,$.size*.74,$.size*.5,$.rot+Math.sin(Q+$.phase)*.12,0,Math.PI*2),x.fill()}s.capture&&pe.length&&!s.points&&(s.points=pe.map(se=>({x:se.tx/L-.5,y:se.ty/T-.5,hue:"rgb("+se.tr+","+se.tg+","+se.tb+")"})),s.points.sort((se,$)=>Math.atan2(se.y,se.x)-Math.atan2($.y,$.x))),z.forEach(se=>{se.angle+=se.speed*.012;const $=Te+Math.cos(se.angle)*L*se.radiusX+Math.sin(Q*2+se.phase)*14,he=Y+Math.sin(se.angle)*T*se.radiusY+Math.cos(Q*1.7+se.phase)*12,ue=.22+Math.abs(Math.sin(Q*se.flapSpeed+se.phase))*.88;x.save(),x.translate($,he),x.rotate(se.angle+Math.PI*.5),x.scale(se.size*ue,se.size),x.globalAlpha=.89,x.shadowColor=se.color,x.shadowBlur=6;for(let Pe of[-1,1]){x.save(),x.scale(Pe,1);const Le=x.createRadialGradient(.1,.05,0,.4,-.17,1.15);Le.addColorStop(0,"#ffecdb"),Le.addColorStop(.52,se.color),Le.addColorStop(1,"#3b0f4e"),x.fillStyle=Le,x.strokeStyle=se.color,x.lineWidth=.065,x.beginPath(),x.moveTo(0,.15),x.bezierCurveTo(.12,-.56,.86,-1.16,1.24,-1.02),x.bezierCurveTo(1.33,-.74,1.06,-.12,.66,.08),x.bezierCurveTo(1.28,.6,.35,1.27,0,.15),x.fill(),x.stroke(),x.beginPath(),x.moveTo(.04,.1),x.lineTo(1.02,-.8),x.moveTo(.04,.1),x.lineTo(.79,-.23),x.moveTo(.04,.1),x.lineTo(.6,.59),x.strokeStyle="#6b1a695e",x.lineWidth=.04,x.stroke(),x.restore()}x.fillStyle="#4d1434",x.beginPath(),x.ellipse(0,0,.075,.49,0,0,Math.PI*2),x.fill(),x.restore()})};return oe(),()=>{cancelAnimationFrame(y),clearTimeout(F),window.removeEventListener("resize",V),w.removeEventListener("mousemove",W),w.removeEventListener("mouseleave",I),w.removeEventListener("touchmove",W),w.removeEventListener("touchend",I)}},[s]),k.jsxs("div",{ref:e,className:"stage-layer",style:{zIndex:30,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[k.jsx("canvas",{ref:t,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block",cursor:"crosshair",zIndex:2}}),k.jsx("div",{ref:r,className:"scene-top-header",style:{opacity:0},children:k.jsx("h2",{className:"story-display",style:{fontSize:"clamp(1.75rem, 4.3vw, 3.15rem)",color:"#fff8ff",textShadow:"0 8px 28px rgba(8, 3, 16, 0.72)",maxWidth:"680px",margin:"0 auto"},children:d.headline})}),k.jsxs("div",{ref:a,className:"scene-bottom-dock",style:{opacity:0},children:[k.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",flexWrap:"wrap",gap:"0.5rem"},children:[Po.map((w,x)=>k.jsxs("button",{type:"button",onClick:()=>g(x),className:`pill-control ${x===l?"active":""}`,children:[x===0?k.jsx(Nv,{size:14,weight:"light"}):x===1?k.jsx(Iv,{size:14,weight:"light"}):k.jsx(Rv,{size:14,weight:"light"}),k.jsx("span",{children:w.label})]},w.id)),k.jsxs("button",{type:"button",onClick:E,className:"pill-control",style:{borderColor:"rgba(192, 132, 252, 0.4)",color:"#e9d5ff"},children:[k.jsx(kv,{size:14,weight:"light"}),k.jsx("span",{children:"Tourbillon"})]})]}),k.jsx("p",{style:{fontSize:"0.74rem",color:"rgba(255,255,255,0.48)"},children:"Effleure les pétales pour les faire danser"})]})]})}const os=[{lang:"Français",text:"Je t'aime"},{lang:"Wolof",text:"Dama la nob"},{lang:"Anglais",text:"I love you"},{lang:"Espagnol",text:"Te amo"},{lang:"Italien",text:"Ti amo"},{lang:"Portugais",text:"Eu te amo"},{lang:"Créole haïtien",text:"Mwen renmen ou"},{lang:"Créole guadeloupéen",text:"Mwen enmé-w"},{lang:"Créole martiniquais",text:"Man enmen-w"},{lang:"Arabe",text:"أحبك"},{lang:"Darija",text:"Kanbghik"},{lang:"Allemand",text:"Ich liebe dich"},{lang:"Japonais",text:"愛してる"},{lang:"Coréen",text:"사랑해"},{lang:"Chinois (Mandarin)",text:"我爱你"},{lang:"Cantonais",text:"我愛你"},{lang:"Russe",text:"Я тебя люблю"},{lang:"Grec",text:"Σ’αγαπώ"},{lang:"Turc",text:"Seni seviyorum"},{lang:"Hindi",text:"मैं तुमसे प्यार करता हूँ"},{lang:"Ourdou",text:"میں تم سے پیار کرتا ہوں"},{lang:"Bengali",text:"আমি তোমাকে ভালোবাসি"},{lang:"Tamoul",text:"நான் உன்னை காதலிக்கிறேன்"},{lang:"Télougou",text:"నేను నిన్ను ప్రేమిస్తున్నాను"},{lang:"Persan",text:"دوستت دارم"},{lang:"Hébreu",text:"אני אוהב אותך"},{lang:"Swahili",text:"Nakupenda"},{lang:"Lingala",text:"Nalingi yo"},{lang:"Yoruba",text:"Mo nifẹ rẹ"},{lang:"Igbo",text:"A hụrụ m gị n’anya"},{lang:"Haoussa",text:"Ina son ka"},{lang:"Zoulou",text:"Ngiyakuthanda"},{lang:"Xhosa",text:"Ndiyakuthanda"},{lang:"Amharique",text:"እወድሻለሁ"},{lang:"Somali",text:"Waan ku jeclahay"},{lang:"Bambara",text:"N bɛ i fɛ"},{lang:"Peul",text:"Miɗo yiɗi ma"},{lang:"Malgache",text:"Tiako ianao"},{lang:"Kinyarwanda",text:"Ndagukunda"},{lang:"Shona",text:"Ndinokuda"},{lang:"Sotho du Sud",text:"Ke a go rata"},{lang:"Twi",text:"Me dɔ wo"},{lang:"Néerlandais",text:"Ik hou van jou"},{lang:"Suédois",text:"Jag älskar dig"},{lang:"Norvégien",text:"Jeg elsker deg"},{lang:"Danois",text:"Jeg elsker dig"},{lang:"Finnois",text:"Minä rakastan sinua"},{lang:"Islandais",text:"Ég elska þig"},{lang:"Polonais",text:"Kocham cię"},{lang:"Tchèque",text:"Miluji tě"},{lang:"Slovaque",text:"Ľúbim ťa"},{lang:"Hongrois",text:"Szeretlek"},{lang:"Roumain",text:"Te iubesc"},{lang:"Bulgare",text:"Обичам те"},{lang:"Serbe",text:"Волим те"},{lang:"Croate",text:"Volim te"},{lang:"Slovène",text:"Ljubim te"},{lang:"Ukrainien",text:"Я тебе кохаю"},{lang:"Biélorusse",text:"Я цябе кахаю"},{lang:"Lituanien",text:"Aš tave myliu"},{lang:"Letton",text:"Es tevi mīlu"},{lang:"Estonien",text:"Ma armastan sind"},{lang:"Irlandais",text:"Tá grá agam duit"},{lang:"Écossais (Gaélique)",text:"Tha gaol agam ort"},{lang:"Gallois",text:"Rwy’n dy garu di"},{lang:"Breton",text:"Da garout a ran"},{lang:"Basque",text:"Maite zaitut"},{lang:"Catalan",text:"T’estimo"},{lang:"Galicien",text:"Quérote"},{lang:"Corse",text:"Ti tengu caru"},{lang:"Occitan",text:"T’aimi"},{lang:"Maltais",text:"Inħobbok"},{lang:"Albanais",text:"Të dua"},{lang:"Macédonien",text:"Те сакам"},{lang:"Bosnien",text:"Volim te"},{lang:"Luxembourgeois",text:"Ech hunn dech gär"},{lang:"Frison occidental",text:"Ik hâld fan dy"},{lang:"Féroïen",text:"Eg elski teg"},{lang:"Géorgien",text:"მიყვარხარ"},{lang:"Arménien",text:"Ես քեզ սիրում եմ"},{lang:"Azéri",text:"Mən səni sevirəm"},{lang:"Kazakh",text:"Мен сені сүйемін"},{lang:"Ouzbek",text:"Men seni sevaman"},{lang:"Kirghize",text:"Мен сени сүйөм"},{lang:"Mongol",text:"Би чамд хайртай"},{lang:"Tadjik",text:"Ман туро дӯст медорам"},{lang:"Turkmène",text:"Men seni söýýärin"},{lang:"Kurde",text:"Ez ji te hez dikim"},{lang:"Pachto",text:"زه تا سره مینه لرم"},{lang:"Népalais",text:"म तिमीलाई माया गर्छु"},{lang:"Cingalais",text:"මම ඔයාට ආදරෙයි"},{lang:"Thaï",text:"ฉันรักคุณ"},{lang:"Vietnamien",text:"Anh yêu em"},{lang:"Khmer",text:"បងស្រឡាញ់អូន"},{lang:"Lao",text:"ຂ້ອຍຮັກເຈົ້າ"},{lang:"Birman",text:"မင်းကိုချစ်တယ်"},{lang:"Indonésien",text:"Aku cinta kamu"},{lang:"Malais",text:"Saya cintakan awak"},{lang:"Tagalog",text:"Mahal kita"},{lang:"Cebuano",text:"Gihigugma tika"},{lang:"Javanais",text:"Aku tresna sampeyan"},{lang:"Soundanais",text:"Abdi bogoh ka anjeun"},{lang:"Hawaïen",text:"Aloha au iā ʻoe"},{lang:"Maori",text:"Kei te aroha au ki a koe"},{lang:"Samoan",text:"Ou te alofa ia te oe"},{lang:"Tahitien",text:"Ua here vau ia oe"},{lang:"Tongien",text:"ʻOku ou ʻofa atu"},{lang:"Fidjien",text:"Au domoni iko"},{lang:"Quechua",text:"Kuyayki"},{lang:"Guarani",text:"Rohayhu"},{lang:"Nahuatl",text:"Nimitztlazohtla"},{lang:"Navajo",text:"Ayóóʼánííníshʼní"},{lang:"Inuktitut",text:"Nagligivagit"},{lang:"Espéranto",text:"Mi amas vin"},{lang:"Latin",text:"Te amo"},{lang:"Yiddish",text:"איך האָב דיך ליב"},{lang:"Kabyle",text:"Ḥemmleɣ-kem"}];function Ym(s,e,t){const l=document.createElement("canvas");l.width=1280,l.height=1280;const c=l.getContext("2d");if(c.clearRect(0,0,1280,1280),e){const p=c.createLinearGradient(0,1280,0,0);p.addColorStop(0,"rgba(6, 28, 14, 0.96)"),p.addColorStop(.55,"rgba(11, 46, 25, 0.93)"),p.addColorStop(1,"rgba(18, 72, 39, 0.88)"),c.fillStyle=p,c.fillRect(0,0,1280,1280)}else{c.save(),c.beginPath(),c.moveTo(1280*.5,1280*.98),c.bezierCurveTo(1280*.14,1280*.94,1280*.02,1280*.56,1280*.08,1280*.24),c.bezierCurveTo(1280*.14,1280*.03,1280*.36,1280*.01,1280*.5,1280*.065),c.bezierCurveTo(1280*.64,1280*.01,1280*.86,1280*.03,1280*.92,1280*.24),c.bezierCurveTo(1280*.98,1280*.56,1280*.86,1280*.94,1280*.5,1280*.98),c.closePath(),c.clip();const p=c.createLinearGradient(0,1280,0,0);p.addColorStop(0,"rgba(46, 3, 20, 0.97)"),p.addColorStop(.38,"rgba(98, 9, 44, 0.94)"),p.addColorStop(.76,"rgba(154, 22, 74, 0.91)"),p.addColorStop(1,"rgba(204, 52, 114, 0.89)"),c.fillStyle=p,c.fillRect(0,0,1280,1280)}c.textBaseline="middle";const d=e?35:34;let h=s*37;for(let p=16;p<1268;p+=d){const v=1-p/1280;let _=-((p*23+s*127)%190);for(;_<1440;){const g=os[h%os.length];h++;const E=g.text,w=e?21+h%3*2.5:26+h%4*1.8,x=h%4===0?"italic ":"";if(c.font=`${x}600 ${w}px "Playfair Display", Georgia, serif`,e){const y=198+Math.round(v*52),L=74+Math.round(v*82),T=128+Math.round(v*62);c.fillStyle=`rgba(${L}, ${y}, ${T}, 0.98)`}else v>.82?c.fillStyle=`rgba(255, ${212+h%3*14}, ${234+h%2*14}, 0.99)`:v>.34?c.fillStyle=`rgba(255, ${138+h%4*18}, ${188+h%3*16}, 0.97)`:c.fillStyle=`rgba(244, ${82+h%3*16}, ${140+h%3*14}, 0.95)`;c.fillText(E,_,p),_+=c.measureText(E).width+(e?16:13)}}e||(c.strokeStyle="rgba(255, 206, 228, 0.62)",c.lineWidth=10,c.stroke(),c.restore());const m=new ls(l);return m.colorSpace=xn,m.anisotropy=Math.min(4,t||8),m.minFilter=ss,m.magFilter=$n,m.wrapS=e?Pc:Tr,m.wrapT=Tr,m.needsUpdate=!0,m}function Z4(s){const r=new fn,a=[],l=[],c=[],d=.62+Math.pow(s,.72)*1.82,h=.78+Math.pow(s,.65)*1.12,m=1.65-s*.72,p=.08+Math.pow(s,1.15)*.72,v=.06+Math.pow(s,1.28)*1.25,_=.06+Math.pow(s,1.45)*.62;for(let g=0;g<=18;g++){const E=g/18,w=Math.sin(Math.pow(E,.64)*Math.PI)*(.45+.68*Math.pow(E,.4)),x=E>.76?Math.pow((E-.76)/.24,1.6)*.08:0;for(let y=0;y<=18;y++){const L=y/18,T=L*2-1,C=T*m*.5*(.55+.55*w),W=p+E*v+Math.sin(E*Math.PI)*(.14+.24*s)*(1-T*T*.45),I=Math.pow(Math.max(0,E-.56)/.44,2.1)*_,z=W+I*(.72+.28*(1-T*T)),U=Math.sin(T*Math.PI*2+s*9)*.032*s*Math.pow(E,1.6),b=Math.sin(C)*z*(.75+d*.28),P=Math.cos(C)*z-p,F=E*h*(1-Math.pow(s,1.4)*.22)-I*.46-x*(1-Math.abs(T))*h+U;a.push(b,F,P),l.push(L,1-E)}}for(let g=0;g<18;g++)for(let E=0;E<18;E++){const w=g*19+E,x=w+1,y=w+19,L=y+1;c.push(w,x,L,w,L,y)}return r.setAttribute("position",new zt(a,3)),r.setAttribute("uv",new zt(l,2)),r.setIndex(c),r.computeVertexNormals(),r}function qm(s,e){const a=new fn,l=[],c=[],d=[];for(let h=0;h<=16;h++){const m=h/16,p=Math.sin(Math.pow(m,.78)*Math.PI)*(1-m*.15),v=Math.sin(m*Math.PI*.72)*.22-m*m*.34;for(let _=0;_<=12;_++){const g=_/12,E=g*2-1,w=E*s*.5*p,x=m*e,y=v+Math.abs(E)*.08*Math.sin(m*Math.PI);l.push(w,x,y),c.push(g,1-m)}}for(let h=0;h<16;h++)for(let m=0;m<12;m++){const p=h*13+m,v=p+1,_=p+13,g=_+1;d.push(p,v,g,p,g,_)}return a.setAttribute("position",new zt(l,3)),a.setAttribute("uv",new zt(c,2)),a.setIndex(d),a.computeVertexNormals(),a}function yc(s,e,t){return new Qt({uniforms:{uMap:{value:s},uWrite:{value:0},uOpacity:{value:.98},uLayerQ:{value:t}},vertexShader:`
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
    `,transparent:!1,side:Wn,depthTest:!0,depthWrite:!0})}function j4(s,e){const t=new Di,r=2.399963229728653,a=[],l=[],c=[],d=[];for(let F=0;F<24;F++){const B=F/24*Math.PI*2,V=.02+F%4*.024;d.push(Math.cos(B)*V,.14+F%3*.02,Math.sin(B)*V)}const h=new fn;h.setAttribute("position",new zt(d,3));const m=new ug({color:"#6ee7b7",size:.055,transparent:!0,opacity:.72,depthWrite:!1,blending:br}),p=new Go(h,m);t.add(p),l.push(h),c.push(m);const v=54;for(let F=0;F<v;F++){const B=F/(v-1),V=F*r,Q=Z4(B),oe=s[F%s.length],ne=yc(oe,!1,B),re=new Xt(Q,ne),H=new Di;H.rotation.y=V;const de=.04+B*.14,q=.03+Math.pow(B,1.48)*.59,O=.16-Math.pow(B,1.32)*.36,j=.02+Math.pow(B,1.05)*.2;re.position.set(0,O,j),re.rotation.x=de,re.scale.setScalar(.001),H.add(re),t.add(H),l.push(Q),c.push(ne),a.push({mesh:re,mat:ne,q:B,closedTilt:de,openTilt:q,baseZ:j})}const _=[];for(let F=0;F<5;F++){const B=qm(.42,.92),V=yc(e,!0,.5),Q=new Xt(B,V),oe=new Di;oe.rotation.y=F/5*Math.PI*2+.3,Q.position.set(0,-.22,.12),Q.rotation.x=1.95,Q.scale.setScalar(.01),oe.add(Q),t.add(oe),l.push(B),c.push(V),_.push({mesh:Q,mat:V})}const g=new zo([new Z(.06,-3.1,.05),new Z(-.1,-2.05,-.06),new Z(.12,-1.02,.07),new Z(0,-.18,0)]),E=new Bc(g,56,.115,16,!1),w=E.index.count;E.setDrawRange(0,0);const x=yc(e,!0,.8);x.uniforms.uWrite.value=1;const y=new Xt(E,x);t.add(y),l.push(E),c.push(x);const L=[];[{side:-1,y:-1.65,rotZ:1.15,rotY:-.35,startAt:.08,w:.95,len:1.55},{side:1,y:-1.18,rotZ:-1.12,rotY:.38,startAt:.13,w:.88,len:1.42},{side:-1,y:-1.35,rotZ:.88,rotY:.45,startAt:.15,w:.62,len:1.08}].forEach(F=>{const B=qm(F.w,F.len),V=yc(e,!0,.9),Q=new Xt(B,V);Q.position.set(F.side*.09,F.y,.04),Q.rotation.set(.24,F.rotY,F.rotZ),Q.scale.setScalar(.01),t.add(Q),l.push(B),c.push(V),L.push({mesh:Q,mat:V,startAt:F.startAt})});const T=520,C=new Float32Array(T*3),W=new Float32Array(T*3),I=new Float32Array(T*3),z=new Float32Array(T),U=new tt;for(let F=0;F<T;F++){const B=F<110,V=Math.random()*Math.PI*2,Q=2.6+Math.random()*3.8;if(C[F*3]=Math.cos(V)*Q,C[F*3+1]=-2.2+Math.random()*4.8,C[F*3+2]=Math.sin(V)*Q,B){const oe=Math.random();W[F*3]=(Math.random()-.5)*.8,W[F*3+1]=-2.8+oe*2.6,W[F*3+2]=(Math.random()-.5)*.5,U.set(F%2===0?"#4ade80":"#86efac")}else{const oe=.25+Math.random()*1.9;W[F*3]=Math.cos(V)*oe,W[F*3+1]=.1+Math.random()*1.35,W[F*3+2]=Math.sin(V)*oe,U.set(F%3===0?"#ff6ba8":F%3===1?"#fbcfe8":"#f43f5e")}I[F*3]=U.r,I[F*3+1]=U.g,I[F*3+2]=U.b,z[F]=Math.random()}const b=new fn;b.setAttribute("position",new hn(C,3)),b.setAttribute("aEnd",new hn(W,3)),b.setAttribute("color",new hn(I,3)),b.setAttribute("aPhase",new hn(z,1));const P=new Qt({uniforms:{uBuild:{value:0},uTime:{value:0},uPixelRatio:{value:Math.min(window.devicePixelRatio||1,2)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:br,vertexColors:!0});return t.add(new Go(b,P)),l.push(b),c.push(P),t.position.y=.25,{group:t,petals:a,sepals:_,stemGeom:E,stemTotalIndices:w,leaves:L,swarmMat:P,heartCore:p,dispose:()=>{l.forEach(F=>F.dispose()),c.forEach(F=>F.dispose())}}}function X4({active:s,progressRef:e}){const t=S.useRef(null),[r,a]=S.useState(null),[l,c]=S.useState(1),d=S.useRef({zoom:1,targetZoom:1,panX:0,panY:0,targetPanX:0,targetPanY:0}),h=S.useRef(-1),m=(g,E,w,x,y)=>{const L=Math.max(0,(w-1)*x*.42),T=Math.max(0,(w-1)*y*.42);return[Math.max(-L,Math.min(L,g)),Math.max(-T,Math.min(T,E))]},p=g=>{const E=t.current,w=d.current,x=Math.max(1,Math.min(4.5,Number((w.targetZoom+g).toFixed(2))));if(w.targetZoom=x,x<=1.02)w.targetPanX=0,w.targetPanY=0;else if(E){const[y,L]=m(w.targetPanX,w.targetPanY,x,E.clientWidth,E.clientHeight);w.targetPanX=y,w.targetPanY=L}c(x)},v=()=>{const g=d.current;g.targetZoom=1,g.targetPanX=0,g.targetPanY=0,h.current=-1,a(null),c(1)},_=()=>{v(),e.birth=performance.now(),on.playChime([523.25,659.25,783.99,1046.5])};return S.useEffect(()=>{const g=t.current;if(!g||!s)return;const E=g.getContext("2d");let w;h.current=-1,a(null);let x=g.clientWidth,y=g.clientHeight,L=[];const T=($,he)=>{const ue=he-(innerHeight<=540&&innerWidth>innerHeight?4:94),Pe=$<640||ue<420;return{cx:$*.5,cy:ue*(Pe?.51:.47),usableH:ue,isMob:Pe}},C=()=>{L=[];const{cx:$,cy:he,usableH:ue,isMob:Pe}=T(x,y),Le=Pe?Math.min(x*.92/32,ue*.88/29.5):Math.min(x*.86/32,ue*.88/30),ze=[];for(let le=0;le<240;le++){const fe=le/240*Math.PI*2,Fe=16*Math.pow(Math.sin(fe),3),we=13*Math.cos(fe)-5*Math.cos(2*fe)-2*Math.cos(3*fe)-Math.cos(4*fe);ze.push({x:$+Fe*Le,y:he-we*Le,t:fe})}const X=le=>{const fe=[];for(let we=0;we<ze.length;we++){const Ee=ze[we],Ye=ze[(we+1)%ze.length];if(Ee.y<=le&&Ye.y>le||Ye.y<=le&&Ee.y>le){const be=(le-Ee.y)/(Ye.y-Ee.y);fe.push(Ee.x+be*(Ye.x-Ee.x))}}fe.sort((we,Ee)=>we-Ee);const Fe=[];for(let we=0;we+1<fe.length;we+=2)Fe.push([fe[we],fe[we+1]]);return Fe},ot=he-(Pe?11.45:12.6)*Le,Xe=he+(Pe?16.55:16.4)*Le,De=Pe?Math.max(10.6,Math.min(13.8,Le*1.14)):Math.max(14.5,Math.min(19.5,ue/26)),_e=Pe?16:26,Ie=Pe?2:3,Ae=Pe?5.2:8,N=Pe?22:9;let A=0;const ee=[];for(let le=ot;le<=Xe;le+=De){const fe=X(le);for(const[Fe,we]of fe){const Ee=we-Fe;if(Ee<_e)continue;const Ye=[];let be=Fe+Ie;for(;be<we-(Pe?6:10);){let Qe=null,Be=0,mt=Pe?8.6:11.5;for(let ft=0;ft<N;ft++){const gt=os[(A+ft)%os.length],K=Pe?Math.max(7.6,Math.min(9.8,Le*.76)):Math.max(10.2,Math.min(13.2,Le*.78));E.font=`500 ${K}px "Playfair Display", Georgia, serif`;const Oe=E.measureText(gt.text).width;if(be+Oe<=we-Ie){Qe=gt,Be=Oe,mt=K,A=(A+ft+1)%os.length;break}}if(!Qe)break;Ye.push({item:Qe,w:Be,fs:mt}),be+=Be+Ae}if(Ye.length===0)continue;const Ze=Ye.reduce((Qe,Be)=>Qe+Be.w,0)+(Ye.length-1)*Ae;let et=Fe+(Ee-Ze)*.5;Ye.forEach(Qe=>{const Be=et+Qe.w*.5,mt=le;let ft=1/0,gt=0;for(let Oe=0;Oe<ze.length;Oe+=2){const Se=Be-ze[Oe].x,Ce=mt-ze[Oe].y,We=Se*Se+Ce*Ce;We<ft&&(ft=We,gt=ze[Oe].t)}const K=Math.sqrt(ft)/Math.max(1,Le*10);ee.push({x:Be,y:mt,w:Qe.w,item:Qe.item,fontSize:Qe.fs,distToEdge:K,outline:Qe===Ye[0]||Qe===Ye[Ye.length-1]||le-ot<De,contourT:gt,phase:Math.random()*Math.PI*2}),et+=Qe.w+Ae})}}ee.forEach(le=>{le.ring=le.outline?0:1+Math.floor(le.distToEdge*5.7),le.sortKey=le.ring*7+le.contourT}),ee.sort((le,fe)=>le.sortKey-fe.sortKey);const me=ee.filter(le=>!le.ring).length;L=ee.map((le,fe)=>({...le,revealAt:fe<me?2.95*le.contourT/(Math.PI*2):3+3.45*(fe-me)/Math.max(1,ee.length-me)}))};let W=0,I=0,z=null;const U=()=>{const $=g.clientWidth,he=g.clientHeight;if($<=0||he<=0||W>0&&Math.abs($-W)<2&&Math.abs(he-I)<120)return;W=$,I=he;const ue=Math.min(window.devicePixelRatio||1,2.5);x=$,y=he,g.width=x*ue,g.height=y*ue,E.setTransform(ue,0,0,ue,0,0),C()},b=()=>{clearTimeout(z),z=setTimeout(U,160)};U(),window.addEventListener("resize",b);const P=($,he)=>{const ue=g.getBoundingClientRect(),Pe=$-ue.left,Le=he-ue.top,ze=d.current,{cx:X,cy:ot}=T(x,y),Xe=(Pe-(X+ze.panX))/ze.zoom+X,De=(Le-(ot+ze.panY))/ze.zoom+ot;let _e=-1,Ie=1/0;const Ae=12/ze.zoom,N=14/ze.zoom;for(let A=0;A<L.length;A++){const ee=L[A],me=ee.w*.55+Ae,le=Math.abs(Xe-ee.x),fe=Math.abs(De-ee.y);if(le<=me&&fe<=N){const Fe=le/me*.6+fe/N;Fe<Ie&&(Ie=Fe,_e=A)}}_e!==h.current&&(h.current=_e,a(_e>=0?L[_e].item:null))};let F=!1,B=0,V=0,Q=0,oe=0,ne=0,re=1;const H=$=>{if(F&&d.current.targetZoom>1.02){const he=d.current,[ue,Pe]=m(Q+($.clientX-B),oe+($.clientY-V),he.targetZoom,x,y);he.targetPanX=ue,he.targetPanY=Pe}P($.clientX,$.clientY)},de=$=>{P($.clientX,$.clientY),d.current.targetZoom>1.02&&(F=!0,B=$.clientX,V=$.clientY,Q=d.current.targetPanX,oe=d.current.targetPanY)},q=()=>{F=!1},O=()=>{F=!1,h.current=-1,a(null)},j=$=>{if(s){$.preventDefault();const he=-$.deltaY*.004;p(he)}},Te=$=>{if($.touches.length===2){const he=$.touches[0].clientX-$.touches[1].clientX,ue=$.touches[0].clientY-$.touches[1].clientY;ne=Math.hypot(he,ue),re=d.current.targetZoom}else if($.touches.length===1){const he=$.touches[0];P(he.clientX,he.clientY),F=!0,B=he.clientX,V=he.clientY,Q=d.current.targetPanX,oe=d.current.targetPanY}},Y=$=>{if($.touches.length===2&&ne>10){$.preventDefault();const he=$.touches[0].clientX-$.touches[1].clientX,ue=$.touches[0].clientY-$.touches[1].clientY,Pe=Math.hypot(he,ue)/ne,Le=Math.max(1,Math.min(4.5,Number((re*Pe).toFixed(2))));d.current.targetZoom=Le,Le<=1.02&&(d.current.targetPanX=0,d.current.targetPanY=0),c(Le)}else if($.touches.length===1){const he=$.touches[0];if(d.current.targetZoom>1.02){$.preventDefault();const ue=d.current,[Pe,Le]=m(Q+(he.clientX-B),oe+(he.clientY-V),ue.targetZoom,x,y);ue.targetPanX=Pe,ue.targetPanY=Le}P(he.clientX,he.clientY)}},ie=()=>{F=!1,ne=0};g.addEventListener("mousemove",H),g.addEventListener("mousedown",de),window.addEventListener("mouseup",q),g.addEventListener("mouseleave",O),g.addEventListener("wheel",j,{passive:!1}),g.addEventListener("touchstart",Te,{passive:!0}),g.addEventListener("touchmove",Y,{passive:!1}),g.addEventListener("touchend",ie);let pe=0;const se=()=>{w=requestAnimationFrame(se),pe+=.016;const $=e.birth===0?-1:e.birth>0?(performance.now()-e.birth)/1e3:10,he=d.current;he.zoom+=(he.targetZoom-he.zoom)*.14,he.panX+=(he.targetPanX-he.panX)*.16,he.panY+=(he.targetPanY-he.panY)*.16,E.clearRect(0,0,x,y);const{cx:ue,cy:Pe}=T(x,y),Le=he.zoom>1.2?1:1+Math.pow(Math.max(0,Math.sin(pe*2.4)),8)*.028,ze=E.createRadialGradient(ue+he.panX,Pe+he.panY,16,ue+he.panX,Pe+he.panY,Math.min(x,y)*.46*Math.min(2.2,he.zoom));ze.addColorStop(0,"rgba(255, 28, 78, 0.24)"),ze.addColorStop(.55,"rgba(225, 29, 72, 0.07)"),ze.addColorStop(1,"rgba(0,0,0,0)"),E.fillStyle=ze,E.fillRect(0,0,x,y),E.save(),E.translate(ue+he.panX,Pe+he.panY),E.scale(he.zoom*Le,he.zoom*Le),E.translate(-ue,-Pe),E.textAlign="center",E.textBaseline="middle";const X=h.current,ot=e.spread;for(let Xe=0;Xe<L.length;Xe++){const De=L[Xe];let _e=De.x,Ie=De.y;if(ot){const Fe=ot*(1.3+Math.sin(De.phase)*.45);_e+=(_e-ue)*Fe*2+Math.sin(De.phase)*Fe*130,Ie+=(Ie-Pe)*Fe*2+Math.cos(De.phase)*Fe*160}const Ae=$-De.revealAt;if(Ae<0)continue;const N=1-$e(0,.42,Ae);_e+=Math.sin(De.contourT)*N*6,Ie-=Math.cos(De.contourT)*N*6;const A=Math.min(1,Ae*4.5),ee=Math.max(0,1-Ae*1.65),me=1+ee*.24,le=Xe===X,fe=.84+.16*Math.sin(pe*2+De.phase);if(le)E.font=`700 ${(De.fontSize*1.24).toFixed(2)}px "Playfair Display", Georgia, serif`,E.fillStyle="#fff8dc",E.shadowColor="rgba(255, 224, 130, 1)",E.shadowBlur=18,E.fillText(De.item.text,_e,Ie);else{E.font=`500 ${(De.fontSize*me).toFixed(2)}px "Playfair Display", Georgia, serif`;const Fe=255,we=Math.round((De.ring===0?128:96)+ee*110),Ee=Math.round((De.ring===0?162:139)+ee*90),Ye=X>=0?.62:1;E.fillStyle=`rgba(${Fe}, ${we}, ${Ee}, ${(A*fe*Ye).toFixed(3)})`,E.shadowColor=ee>.15?"rgba(255, 220, 232, 0.95)":"rgba(244, 38, 92, 0.78)",E.shadowBlur=ot?0:ee>.15?12:De.ring===0?6:1,E.fillText(De.item.text,_e,Ie)}}E.restore()};return se(),()=>{cancelAnimationFrame(w),clearTimeout(z),window.removeEventListener("resize",b),g.removeEventListener("mousemove",H),g.removeEventListener("mousedown",de),window.removeEventListener("mouseup",q),g.removeEventListener("mouseleave",O),g.removeEventListener("wheel",j),g.removeEventListener("touchstart",Te),g.removeEventListener("touchmove",Y),g.removeEventListener("touchend",ie)}},[s]),k.jsxs("div",{"data-lenis-prevent":l>1.02?"":void 0,style:{position:"relative",width:"100%",height:"100%"},children:[k.jsx("canvas",{ref:t,style:{width:"100%",height:"100%",display:"block",cursor:l>1.02?"grab":"pointer",touchAction:l>1.02?"none":"pan-y"}}),k.jsxs("div",{style:{position:"absolute",bottom:"0.35rem",left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:"0.45rem",width:"min(94vw, 520px)",pointerEvents:"none"},children:[k.jsx("div",{style:{padding:"0.4rem 1.05rem",borderRadius:"999px",background:r?"rgba(42, 8, 22, 0.88)":"rgba(20, 6, 12, 0.72)",border:r?"1px solid rgba(253, 230, 138, 0.55)":"1px solid rgba(255, 180, 200, 0.22)",backdropFilter:"blur(14px)",WebkitBackdropFilter:"blur(14px)",fontSize:"0.8rem",color:"#ffe4ef",whiteSpace:"nowrap",maxWidth:"92vw",overflow:"hidden",textOverflow:"ellipsis",transition:"border-color 0.25s ease, background-color 0.25s ease"},children:r?k.jsxs(k.Fragment,{children:[k.jsx("strong",{style:{color:"#fde68a",fontWeight:500},children:r.lang})," — « ",r.text," »"]}):k.jsx("span",{style:{color:"rgba(255, 228, 239, 0.78)"},children:"Zoome et touche un mot pour l’illuminer"})}),k.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:"0.42rem",pointerEvents:"auto"},children:[k.jsx("button",{type:"button",onClick:()=>p(-.7),className:"pill-control","aria-label":"Dézoomer le cœur",disabled:l<=1.01,style:{opacity:l<=1.01?.45:1},children:k.jsx(g1,{size:14,weight:"light"})}),k.jsxs("button",{type:"button",onClick:()=>l>1.05?v():p(1.2),className:"pill-control",children:[k.jsx(x1,{size:14,weight:"light"}),k.jsx("span",{children:l>1.05?`${l.toFixed(1)}× · Retour`:"Zoomer"})]}),k.jsx("button",{type:"button",onClick:()=>p(.75),className:"pill-control","aria-label":"Zoomer davantage",children:k.jsx("span",{children:"+"})}),k.jsxs("button",{type:"button",onClick:_,className:"pill-control","aria-label":"Revoir l'animation du cœur",children:[k.jsx(Xh,{size:14,weight:"light"}),k.jsx("span",{children:"Revoir"})]})]})]})]})}function $m({progressRef:s,chapter:e}){const t=S.useRef(null),r=S.useRef(null),a=e===4?"heart":"rose",[l,c]=S.useState(1),[d,h]=S.useState("rotate"),m=S.useRef(a),p=S.useRef(null),v=S.useRef(null);S.useEffect(()=>{x()},[e]);const _=S.useRef("rotate"),g=S.useRef({zoom:1,targetZoom:1,panX:0,panY:-.35,targetPanX:0,targetPanY:-.35}),E=(L,T)=>[Math.max(-2.1,Math.min(2.1,L)),Math.max(-2.85,Math.min(1.65,T))],w=L=>{const T=g.current,C=Math.max(1,Math.min(16,Number((T.targetZoom+L).toFixed(2))));T.targetZoom=C,C<=1.02?(T.targetPanX=0,T.targetPanY=-.35,_.current="rotate",h("rotate")):C>1.35&&T.zoom<=1.35&&(T.targetPanY=.46,_.current="pan",h("pan")),c(C)},x=()=>{const L=g.current;L.targetZoom=1,L.targetPanX=0,L.targetPanY=-.35,_.current="rotate",h("rotate"),c(1)},y=()=>{const L=_.current==="pan"?"rotate":"pan";_.current=L,h(L)};return S.useEffect(()=>{if(e===4)return;const L=r.current;if(!L)return;const T=L.clientWidth,C=L.clientHeight,W=new Uo,I=new ai(40,T/C,.06,100);let z=Math.max(10.2,6.6*C/T);I.position.set(0,-.15,z);const U=new af({antialias:!0,alpha:!0,powerPreference:"high-performance"});U.setPixelRatio(Math.min(window.devicePixelRatio||1,T<768?1.5:2)),U.setSize(T,C),U.setClearColor(0,0),U.toneMapping=Uc,U.toneMappingExposure=1.06,L.appendChild(U.domElement);const b=U.capabilities.getMaxAnisotropy(),P=[0,1,2,3].map(_e=>Ym(_e,!1,b)),F=Ym(7,!0,b),B=j4(P,F);W.add(B.group);let V=!1,Q=0,oe=0,ne=0,re=.43,H=0,de=1,q=0,O=0;const j=_e=>{if(_e.touches&&_e.touches.length===2){V=!1,H=Math.hypot(_e.touches[0].clientX-_e.touches[1].clientX,_e.touches[0].clientY-_e.touches[1].clientY),de=g.current.targetZoom,q=(_e.touches[0].clientX+_e.touches[1].clientX)*.5,O=(_e.touches[0].clientY+_e.touches[1].clientY)*.5;return}V=!0;const Ie=_e.touches?_e.touches[0]:_e;Q=Ie.clientX,oe=Ie.clientY},Te=_e=>{const Ie=g.current;if(_e.touches&&_e.touches.length===2&&H>10){_e.preventDefault();const me=Math.hypot(_e.touches[0].clientX-_e.touches[1].clientX,_e.touches[0].clientY-_e.touches[1].clientY),le=(_e.touches[0].clientX+_e.touches[1].clientX)*.5,fe=(_e.touches[0].clientY+_e.touches[1].clientY)*.5,Fe=Math.max(1,Math.min(16,Number((de*(me/H)).toFixed(2))));w(Fe-Ie.targetZoom);const we=.0065/Math.max(1,Ie.zoom*.65),[Ee,Ye]=E(Ie.targetPanX-(le-q)*we,Ie.targetPanY+(fe-O)*we);Ie.targetPanX=Ee,Ie.targetPanY=Ye,q=le,O=fe;return}if(!V)return;const Ae=_e.touches?_e.touches[0]:_e,N=Ae.clientX-Q,A=Ae.clientY-oe;if(Q=Ae.clientX,oe=Ae.clientY,_.current==="pan"||_e.shiftKey){_e.cancelable&&_e.preventDefault();const me=.0085/Math.max(.85,Ie.zoom*.65),[le,fe]=E(Ie.targetPanX-N*me,Ie.targetPanY+A*me);Ie.targetPanX=le,Ie.targetPanY=fe}else ne+=N*.009,re=Math.max(-.55,Math.min(1.15,re+A*.007))},Y=()=>{V=!1,H=0},ie=_e=>{m.current==="rose"&&(_e.preventDefault(),w(-_e.deltaY*.0045))},pe=U.domElement;pe.addEventListener("mousedown",j),window.addEventListener("mousemove",Te),window.addEventListener("mouseup",Y),pe.addEventListener("wheel",ie,{passive:!1}),pe.addEventListener("touchstart",j,{passive:!0}),pe.addEventListener("touchmove",Te,{passive:!1}),window.addEventListener("touchend",Y);let se=null;const $=()=>{if(!L)return;const _e=L.clientWidth,Ie=L.clientHeight;_e<=0||Ie<=0||(z=Math.max(10.2,6.6*Ie/_e),I.aspect=_e/Ie,I.updateProjectionMatrix(),U.setPixelRatio(Math.min(window.devicePixelRatio||1,_e<768?1.5:2)),U.setSize(_e,Ie))},he=()=>{clearTimeout(se),se=setTimeout($,140)};window.addEventListener("resize",he);const ue=v.current,Pe=ue.getContext("2d"),Le=new Z,ze=os.map(({text:_e},Ie)=>({text:_e,phase:Ie*2.39996,speed:1.55+Ie%9*.13,green:Ie%5===0,seed:Ie*71%117/117}));function X(_e){if(_e>=6.8||_e<0){ue.hidden||(ue.hidden=!0);return}ue.hidden=!1;const Ie=L.clientWidth,Ae=L.clientHeight,N=Math.min(1.6,devicePixelRatio);(ue.width!==Math.floor(Ie*N)||ue.height!==Math.floor(Ae*N))&&(ue.width=Ie*N,ue.height=Ae*N),Pe.setTransform(N,0,0,N,0,0),Pe.clearRect(0,0,Ie,Ae),Pe.textAlign="center",Pe.textBaseline="middle",Pe.font="italic "+Math.max(10,Math.min(Ie*.033,17))+"px Georgia,serif";for(const A of ze){const ee=A.green?2.45:6.48,me=(_e-A.seed*(ee-A.speed))/A.speed;if(me<=0||me>=1)continue;const fe=1-$e(0,1,me),Fe=A.phase+fe*1.85;if(A.green)Le.set(.1*Math.sin(A.phase),-3.1+A.seed*2.85,0);else{const Ye=B.petals[Math.min(53,Math.floor(A.seed*54))],be=Ye.mesh.geometry.attributes.position;Le.fromBufferAttribute(be,Math.floor(be.count*(.48+.38*Math.abs(Math.sin(A.phase))))),Le.applyMatrix4(Ye.mesh.matrixWorld).project(I)}A.green&&Le.applyMatrix4(B.group.matrixWorld).project(I);const we=(Le.x+1)*Ie/2+Math.cos(Fe)*Ie*.73*fe,Ee=(1-Le.y)*Ae/2+Math.sin(Fe)*Ae*.41*fe;Pe.globalAlpha=$e(0,.24,me)*(1-$e(.72,1,me))*.97*$e(Ae*.14,Ae*.23,Ee)*(1-$e(Ae*.68,Ae*.8,Ee)),Pe.fillStyle=A.green?"#7decb4":A.phase%3>1?"#ff8bcb":"#ffd9ea",Pe.fillText(A.text,we,Ee)}}let ot,Xe=0;const De=()=>{ot=requestAnimationFrame(De);const _e=s.current,Ie=wr(_e,.654,.672,.79,.808);if(t.current&&(t.current.style.opacity=Ie.toFixed(3),t.current.style.visibility=Ie>.004?"visible":"hidden",t.current.style.pointerEvents=Ie>.45?"auto":"none"),Ie<=.004)return;Xe+=.016;const Ae=s.birth===0?-1:s.birth>0?(performance.now()-s.birth)/1e3:10,A=.54*Math.min(1,Math.max(0,Ae/7.6));if(p.current&&(Ae<7||p.current.textContent!=="117")){const we=ze.filter(Ee=>Ae>=Ee.seed*((Ee.green?2.45:6.48)-Ee.speed)+.75*Ee.speed).length;p.current.textContent!==String(we)&&(p.current.textContent=String(we))}const ee=$e(.04,.505,A),me=$e(.005,.162,A);B.stemGeom.setDrawRange(0,Math.floor(B.stemTotalIndices*me)),B.leaves.forEach(we=>{const Ee=Math.max(0,Math.min(1,(A-we.startAt)/.1)),Ye=1-Math.pow(1-Ee,3);we.mesh.scale.setScalar(Math.max(.001,Ye)),we.mat.uniforms.uWrite.value=Ye}),B.sepals.forEach((we,Ee)=>{const Ye=Math.max(0,Math.min(1,(A-.1-Ee*.012)/.1)),be=1-Math.pow(1-Ye,3);we.mesh.scale.setScalar(Math.max(.001,be)),we.mat.uniforms.uWrite.value=be}),B.heartCore.scale.setScalar(Math.max(.01,$e(.04,.18,ee)));for(let we=0;we<B.petals.length;we++){const Ee=B.petals[we],Ye=Ee.q*.56,be=Math.max(0,Math.min(1,(ee-Ye)/.44)),Ze=1-Math.pow(1-be,3);Ee.mesh.scale.setScalar(Math.max(.001,.25+Ze*.75));const et=$e(.02+.28*(1-Ee.q),.84,s.flightOut||0);Ee.mesh.rotation.x=Ee.closedTilt+(Ee.openTilt-Ee.closedTilt)*$e(.18,1,be)+et*.43,Ee.mesh.position.y=.16-Math.pow(Ee.q,1.32)*.36+et*(.3+Ee.q*1.1),Ee.mesh.position.z=Ee.baseZ*(.45+.55*Ze)+et*(.15+Ee.q*.87),Ee.mat.uniforms.uWrite.value=Ze*(1-et),Ee.mat.uniforms.uOpacity.value=$e(0,.14,be)}B.swarmMat.uniforms.uBuild.value=ee,B.swarmMat.uniforms.uTime.value=Xe;const le=g.current;le.zoom+=(le.targetZoom-le.zoom)*.14,le.panX+=(le.targetPanX-le.panX)*.14,le.panY+=(le.targetPanY-le.panY)*.14;const fe=z;s.flightOut&&(le.targetZoom=1,le.targetPanX=0,le.targetPanY=-.35),Math.abs(I.zoom-le.zoom)>5e-4&&(I.zoom=le.zoom,I.updateProjectionMatrix()),I.position.set(le.panX,le.panY+.22/le.zoom,fe),I.lookAt(le.panX,le.panY,0),!V&&le.zoom<1.25&&(ne+=.0028);const Fe=A*Math.PI*1.85;B.group.rotation.y+=(Fe+ne-B.group.rotation.y)*.08,B.group.rotation.x+=(re-B.group.rotation.x)*.08,B.group.position.y=.28+Math.sin(Xe*1.1)*.035,U.render(W,I),X(Ae),s.capture&&!s.points&&(s.points=s.capture(U.domElement))};return De(),()=>{cancelAnimationFrame(ot),clearTimeout(se),window.removeEventListener("resize",he),pe.removeEventListener("mousedown",j),window.removeEventListener("mousemove",Te),window.removeEventListener("mouseup",Y),pe.removeEventListener("wheel",ie),pe.removeEventListener("touchstart",j),pe.removeEventListener("touchmove",Te),window.removeEventListener("touchend",Y),B.dispose(),P.forEach(_e=>_e.dispose()),F.dispose(),U.dispose(),pe.parentNode===L&&L.removeChild(pe)}},[s]),k.jsxs("div",{ref:t,className:"stage-layer love "+a+(l>1.3?" macro":""),style:{zIndex:32,opacity:e===4?1:0,visibility:e===4?"visible":"hidden",pointerEvents:e===4?"auto":"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[k.jsx("div",{ref:r,"data-lenis-prevent":a==="rose"&&(l>1.02||d==="pan")?"":void 0,style:{position:"absolute",inset:0,width:"100%",height:"100%",cursor:d==="pan"?"move":"grab",touchAction:a==="rose"&&(l>1.02||d==="pan")?"none":"pan-y",zIndex:1,opacity:a==="rose"?1:0,pointerEvents:a==="rose"?"auto":"none",transition:"opacity 0.75s cubic-bezier(0.32, 0.72, 0, 1)"}}),k.jsx("canvas",{className:"swarm",ref:v,"aria-hidden":"true"}),k.jsxs("div",{className:"scene-top-header",children:[k.jsx("div",{style:{fontSize:"0.76rem",letterSpacing:"0.14em",color:"rgba(255, 204, 224, 0.8)",marginBottom:"0.4rem",fontVariantNumeric:"tabular-nums"},children:e===3?k.jsxs(k.Fragment,{children:[k.jsx("span",{ref:p,children:"117"})," langues"]}):"117 langues"}),k.jsx("h2",{className:"story-display",style:{fontSize:"clamp(1.75rem, 4.3vw, 3.15rem)",color:"#fff6f9",maxWidth:"680px",margin:"0 auto"},children:a==="rose"?k.jsxs(k.Fragment,{children:["Une rose tissée de"," ",k.jsx("span",{style:{fontStyle:"italic",color:"#fda4af",whiteSpace:"nowrap"},children:"« Je t’aime »"})]}):k.jsxs(k.Fragment,{children:["Et mon cœur ",k.jsx("span",{style:{fontStyle:"italic",color:"#fde68a"},children:"qui bat pour toi."})]})})]}),k.jsx("div",{style:{position:"relative",width:"100%",height:"100%",minHeight:0,flex:1,zIndex:5,display:a==="heart"?"block":"none",pointerEvents:a==="heart"?"auto":"none",transition:"opacity 0.75s cubic-bezier(0.32, 0.72, 0, 1)"},children:a==="heart"&&k.jsx(X4,{active:!0,progressRef:s})}),k.jsx("div",{className:"scene-bottom-dock",children:a==="rose"&&k.jsxs("div",{style:{display:"flex",justifyContent:"center",flexWrap:"wrap",gap:"0.42rem"},children:[k.jsx("button",{type:"button",onClick:()=>w(-.75),className:"pill-control","aria-label":"Dézoomer la rose",disabled:l<=1.01,style:{opacity:l<=1.01?.45:1},children:k.jsx(g1,{size:14,weight:"light"})}),k.jsxs("button",{type:"button",onClick:()=>l>1.05?x():w(7.5),className:"pill-control",children:[k.jsx(x1,{size:14,weight:"light"}),k.jsx("span",{children:l>1.05?`${l.toFixed(1)}× · Retour`:"Zoomer"})]}),k.jsx("button",{type:"button",onClick:()=>w(1.75),className:"pill-control","aria-label":"Zoomer davantage",children:k.jsx("span",{children:"+"})}),k.jsx("button",{className:"pill-control replay-rose","aria-label":"Revoir l’éclosion",onClick:()=>{x(),s.birth=performance.now()},children:k.jsx(Xh,{size:16})}),k.jsx("button",{type:"button",onClick:y,className:`pill-control ${d==="pan"?"active":""}`,"aria-label":"Basculer entre déplacer et tourner",children:d==="pan"?k.jsxs(k.Fragment,{children:[k.jsx(bv,{size:14,weight:"light"}),k.jsx("span",{children:"Déplacer"})]}):k.jsxs(k.Fragment,{children:[k.jsx(f1,{size:14,weight:"light"}),k.jsx("span",{children:"Tourner"})]})})]})})]})}const Y4=["rose_red","orchid_pearl","rose_peach","rose_pink","orchid_purple"];function Mc(s,e,t,r){const a=document.createElement("canvas");a.width=a.height=216;const l=a.getContext("2d");l.translate(108,108);for(let c=0;c<3;c++){const d=l.createRadialGradient(0,0,9,0,0,103);d.addColorStop(0,t),d.addColorStop(.48,s),d.addColorStop(.9,e),d.addColorStop(1,"#fff6de");for(let h=0;h<r;h++){l.rotate(Math.PI*2/r),l.beginPath(),l.moveTo(0,0);const m=168/r+5,p=89+11*Math.sin(h*7.9+c);l.bezierCurveTo(-m,-25,-m*1.6,-p-9,0,-p),l.bezierCurveTo(m,-p-12,m*1.7,-p*.63,0,0),l.shadowColor="#56123170",l.shadowBlur=2,l.fillStyle=d,l.fill(),l.shadowBlur=0,l.strokeStyle="#fff9eb47",l.lineWidth=.85,l.stroke();for(let v=-2;v<=2;v++)l.beginPath(),l.moveTo(0,-12),l.quadraticCurveTo(v*5,-52,v*4,-p+6),l.stroke()}l.scale(.83,.83),l.rotate(.26)}for(let c=0;c<320;c++){const d=2.4*c,h=Math.sqrt(c)*2.1;l.fillStyle=["#984025","#ed832d","#ffd44d","#fff3bd"][c%4],l.beginPath(),l.arc(Math.cos(d)*h,Math.sin(d)*h,2.7,0,7),l.fill()}return a}function q4({open:s,enter:e}){const t=S.useRef(),r=S.useRef(null);return S.useEffect(()=>{r.current=s?performance.now():null},[s]),S.useEffect(()=>{const a=t.current,l=a.getContext("2d"),c=Y4.map(I=>{const z=new Image;return z.src="./assets/"+I+".png",z});c.push(Mc("#e35855","#ffbbb5","#a80f4f",13),Mc("#f79b45","#ffe4a8","#ac383a",16),Mc("#ae719d","#ffe7f9","#881e58",11),Mc("#fff2d6","#fff","#f8975d",15));let d,h,m,p,v,_,g=0;const E={x:-1e3,y:-1e3},w=performance.now(),x=I=>(Math.sin(I*15.422+7.13)*48372.07%1+1)%1;function y(){d=a.clientWidth,h=a.clientHeight,m=Math.min(d,h),p=Math.min(devicePixelRatio,1.8,Math.sqrt(19e5/(d*h))),a.width=d*p,a.height=h*p,v=[];const I=m*.124;for(let z=-1;z<=h/I+1;z++)for(let U=-1;U<=d/I+1;U++){const b=(z+3)*199+U+77,P=(U+x(b)*.78)*I-d/2,F=(z+x(b+11)*.75)*I-h/2,B=Math.hypot(P,F),V=Math.hypot(P/Math.min(d*.49,410),F/Math.min(h*.28,245));v.push({x:P,y:F,d:B,hole:V,k:x(b+7),seed:x(b+9),img:Math.floor(x(b+21)*c.length)})}v.sort((z,U)=>z.k-U.k)}const L=I=>{E.x=I.clientX-d/2,E.y=I.clientY-h/2},T=()=>{E.x=E.y=-1e3};window.addEventListener("pointermove",L),window.addEventListener("pointerdown",L),window.addEventListener("pointerup",T),window.addEventListener("resize",y),y();const C=matchMedia("(prefers-reduced-motion: reduce)").matches;function W(I){_=requestAnimationFrame(W);const z=r.current===null?0:(I-r.current)/1e3;if(g&&I-g<30&&!z)return;g=I;const U=C?4:.29+(I-w)/1e3;l.setTransform(p,0,0,p,d*p/2,h*p/2),l.clearRect(-d/2,-h/2,d,h);for(const b of v){const{x:P,y:F,k:B,d:V,seed:Q,hole:oe}=b,ne=$e(0,.61,U-V/Math.hypot(d,h)*1.75-Q*.24),H=1-$e(1.02,1.9,U-.15*Q)*(1-$e(.86,1.27,oe)),de=C?0:$e(0,.44,z-.12*B),q=C?0:$e(.42,1.46,z-.18*Q),O=(H+(1-H)*de)*ne;if(O<.16)continue;const j=b.img,Te=c[j].width?c[j]:c[6],Y=Math.hypot(d,h)*q*(.7+B*.39),ie=Math.atan2(F,P)+.36*q+.19*(1-ne),pe=P-E.x,se=F-E.y,$=Math.hypot(pe,se),he=C||z?0:Math.max(0,1-$/(m*.29))**2*m*.115,ue=C?0:Math.sin(U*1.08+Q*9),Pe=m*(.178+B*.115)*O*(1+.04*ue+de*.3);l.save(),l.translate(Math.cos(ie)*(V*(.66+.34*ne)+Y)+pe*he/($+1),Math.sin(ie)*(V*(.66+.34*ne)+Y)+se*he/($+1)+ue*3),l.rotate(Q*6+.14*ue-.91*(1-ne)+q*(B-.5)*5),l.drawImage(Te,-Pe*.5,-Pe*.5,Pe,Pe),l.restore()}}return W(w),()=>{cancelAnimationFrame(_),window.removeEventListener("resize",y),window.removeEventListener("pointermove",L),window.removeEventListener("pointerdown",L),window.removeEventListener("pointerup",T)}},[]),k.jsxs("div",{className:"blooms"+(s?" part":""),onClick:s?void 0:e,children:[k.jsx("canvas",{"aria-hidden":"true",ref:t}),k.jsxs("div",{className:"dedication",children:[k.jsx("small",{children:"Joyeux anniversaire"}),k.jsxs("h1",{children:["Pour ",k.jsx("i",{children:"Jade"})]}),k.jsx("p",{children:"Un jardin qui ne fane jamais."}),k.jsxs("button",{className:"start",disabled:s,children:["Viens, je t’emmène ",k.jsx(s1,{})]}),k.jsx("span",{children:"De Babere, avec amour"})]})]})}const Km=(s,e,t)=>s+(e-s)*t,xg=s=>Math.max(0,Math.min(1,s)),bc=s=>(Math.sin(s*17.217)*4397.43%1+1)%1;function $4(s){const e=document.createElement("canvas"),t=100/Math.min(s.width,s.height);e.width=Math.floor(s.width*t),e.height=Math.floor(s.height*t);const r=e.getContext("2d",{willReadFrequently:!0});r.drawImage(s,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height).data,l=[];for(let c=0;c<a.length;c+=4){const d=a[c],h=a[c+2],m=a[c+1];if(a[c+3]<38||Math.max(d,m,h)<31)continue;const p=(c/4%e.width+.5)/e.width-.5,v=(Math.floor(c/4/e.width)+.5)/e.height-.5;l.push({x:p,y:v,hue:"rgb("+Math.min(255,d*1.4+30)+","+Math.min(255,m*1.25+15)+","+Math.min(255,h*1.3+18)+")",angle:Math.atan2(v,p)})}return l.sort((c,d)=>c.angle-d.angle)}function K4(s,e,t,r){const a=s.getContext("2d"),l=1550;let c,d,h;const m=Array.from({length:l},(v,_)=>({k:bc(_+51),j:bc(_+291),a:bc(_+46)*6.283}));function p(v,_,g){return v!=null&&v.length?v[Math.floor(xg(_)*.999*v.length)]:{x:.26*Math.cos(g.a)*g.k,y:.21*Math.sin(g.a)*g.k,hue:"#ffbd93"}}return v=>{if(c!==s.clientWidth||d!==s.clientHeight){c=s.clientWidth,d=s.clientHeight,h=Math.min(c,d);const g=Math.min(devicePixelRatio,1.5);s.width=c*g,s.height=d*g,a.setTransform(g,0,0,g,c*g/2,d*g/2)}a.clearRect(-c/2,-d/2,c,d);const _=$e(.03,.31,v)*(1-$e(.68,.98,v));if(_)for(let g=0;g<l;g++){const E=m[g],w=E.k,x=$e(.08+.17*w,.82+w*.14,v),y=Math.sin(Math.PI*x),L=p(e.points,g/l,E),T=p(t.points,(g/l+.08*E.j)%1,E);let C=Km(L.x,T.x,x)*c,W=Km(L.y,T.y,x)*d;const I=y*(.6+w*2.7)*(r===1?1:-1),z=y*h*(r===1?.06+.32*E.j:.05+.16*E.j),U=C*Math.cos(I)-W*Math.sin(I)+z*Math.cos(E.a+I),b=W*Math.cos(I)+C*Math.sin(I)+z*Math.sin(E.a+I)-y*h*(r===2?.18:.04),P=h*.006*(1+1.6*y*w);a.globalAlpha=_*(.5+.5*w),a.fillStyle=x>E.j?T.hue:L.hue,r===1&&x<.36?a.fillRect(U,b,P*1.9,P*1.9):(a.beginPath(),a.ellipse(U,b,P*1.35,P*.55,E.a+I,0,6.284),a.fill())}}}function J4(s,e){const t=[...s.querySelectorAll(".cascade-polaroid")],r=s.querySelector(".envelope-shell"),a=r==null?void 0:r.getBoundingClientRect(),l=a?a.left+a.width/2:innerWidth/2,c=a?a.top+a.height/2:innerHeight*.45,d=t.map((m,p)=>{const v=m.getBoundingClientRect();return v.right<-50||v.left>innerWidth+50||!v.width?null:{card:m,x:l-v.left-v.width/2,y:c-v.top-v.height/2,k:bc(p+5),a:m.style.transform}}).filter(Boolean);return{reset:()=>d.forEach(({card:m,a:p})=>{m.style.transform=p,m.style.opacity=""}),draw(m){if(d.forEach(({card:p,x:v,y:_,k:g,a:E})=>{const w=e===4?1-$e(.24+g*.22,.83+.17*g,m):$e(g*.19,.68+g*.16,m),x=Math.sin(w*Math.PI);p.style.transform="translate3d("+(v*w+(g-.5)*x*112)+"px,"+(_*w-x*innerHeight*(e===4?.14:.05))+"px,0) rotate("+(g-.5)*x*90+"deg) scale("+(1-w*(e===4?.98:.32))+") "+E,p.style.opacity=1-$e(.79,1,w)}),r){const p=$e(.44,.9,m);r.style.transform="perspective(800px) rotateX("+-69*(1-p)+"deg) rotate("+-5*p+"deg) scale("+(.52+p*.48)+")",r.style.opacity=p}}}}function Q4(s,e,t,r,a,l){const c=Math.min(r,a),d=a<r,h=s.querySelector(".chapter"+c),m=s.querySelector(".chapter"+(c+1)),p=t[c],v=t[c+1],_=matchMedia("(prefers-reduced-motion: reduce)").matches,g=_?340:[2700,2140,2360,2110,2090,2020][c],E=p.current,w=c===1||c===2?K4(e,p,v,c):null,x=c>=4?J4(s,c):null;w&&c===1&&(p.capture=v.capture=$4,p.points=v.points=null);const y=s.querySelector(".whisper");function L(U){!d&&v.birth===0&&U>=(c===2?.37:.25)&&(v.birth=performance.now());let b=1-$e(.28,.65,U),P=$e(.35,.76,U);if(!_)switch(c){case 0:{p.dive=$e(0,.61,U),p.sleep=U>.57,v.sleep=U<.31;const F=$e(.3,1,U);v.current=.287+.098*F,b=1-$e(.4,.6,U),P=$e(.34,.56,U);const B=1-$e(.33,.86,U);m.style.transform="scale("+(1+1.12*B)+") rotate("+-8*B+"deg)";break}case 1:case 2:{w(U),b=1-$e(.11,.44,U),P=$e(.57,.91,U),c===2&&(P=$e(.33,.69,U),b=1-$e(.09,.47,U));break}case 3:{b=1-$e(.12,.77,U),P=$e(.22,.51,U),p.flightOut=U,h.style.transform="scale("+(1-.53*$e(0,.8,U))+") rotate("+-28*$e(0,.8,U)+"deg)";break}case 4:{p.spread=$e(.03,.67,U),b=1-$e(.25,.68,U),P=$e(.2,.48,U),x.draw(U);break}case 5:{b=1-$e(.64,.86,U),P=$e(.32,.54,U),x.draw(U);break}}if(h.style.opacity=b,m.style.opacity=P,h.style.setProperty("--ui",1-$e(0,.19,U)),m.style.setProperty("--ui",$e(.78,1,U)),y){const F=$e(.14,.37,U)*(1-$e(.61,.85,U));y.style.opacity=_?0:F,y.style.transform="translateY("+(.5-U)*34+"px) scale("+(.92+.08*F)+")"}}let T,C=0,W=0;function I(){cancelAnimationFrame(T);for(const b of[p,v])b.capture=null,b.points=null,b.flightOut=0,b.dive=0,b.sleep=!1,b.flight=1,b.spread=0;p.current=E,v.current=v.rest,x==null||x.reset();for(const b of[h,m])b.style.opacity="",b.style.transform="",b.style.filter="",b.style.removeProperty("--ui");const U=s.querySelector(".envelope-shell");U&&(U.style.opacity="",U.style.transform=""),e.width=1}function z(U){W&&!document.hidden&&(C+=Math.min(U-W,400)),W=U;const b=xg(C/g);L(d?1-b:b),b<1?T=requestAnimationFrame(z):l()}return L(d?1:0),T=requestAnimationFrame(z),I}const Jm=si.slice(0,15),Qm=si.slice(15);function eS({progressRef:s,onZoom:e}){const t=S.useRef(null),r=S.useRef(null),a=S.useRef(null),[l,c]=S.useState(!1),[d,h]=S.useState(null),[m,p]=S.useState(!1);S.useEffect(()=>{let g;const E=()=>{g=requestAnimationFrame(E);const w=s.current,x=wr(w,.866,.884,.924,.942);if(r.current&&(r.current.style.opacity=x.toFixed(3),r.current.style.visibility=x>.004?"visible":"hidden",r.current.style.pointerEvents=x>.45?"auto":"none"),!(x<=.004)&&a.current){const y=Nc(w,.866,.942),L=.94+Math.min(1,y/.25)*.06+Math.max(0,(y-.78)/.22)*.08;a.current.style.transform=`scale(${L.toFixed(3)})`}};return E(),()=>cancelAnimationFrame(g)},[s]),S.useEffect(()=>{if(d===null||!m)return;const g=setInterval(()=>{h(E=>E===null?null:(E+1)%si.length)},2800);return()=>clearInterval(g)},[d,m]),S.useEffect(()=>{if(d===null)return;const g=E=>{E.key==="Escape"&&(h(null),p(!1)),E.key==="ArrowRight"&&h(w=>(w+1)%si.length),E.key==="ArrowLeft"&&h(w=>(w-1+si.length)%si.length)};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[d]),S.useEffect(()=>(e(d!==null),()=>e(!1)),[d,e]);const v=d!==null?si[d]:null,_=g=>{const E=si.findIndex(w=>w.src===g);h(E>=0?E:0),p(!1)};return k.jsxs("div",{ref:r,className:"stage-layer",style:{zIndex:35,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[k.jsx("div",{className:"scene-top-header",style:{zIndex:12,paddingBottom:"0.5rem"},children:k.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(1.85rem, 4.1vw, 3rem)",color:"#f8fafc"},children:["Toi, moi ",k.jsx("span",{style:{fontStyle:"italic",color:"#bae6fd"},children:"et nos bêtises."})]})}),k.jsxs("div",{ref:a,className:l?"lane-paused":"",style:{position:"relative",flex:1,display:"flex",flexDirection:"column",justifyContent:"center",gap:"clamp(1rem, 2.4vh, 1.8rem)",overflow:"hidden",padding:"0.5rem 0",maskImage:"linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",WebkitMaskImage:"linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)",willChange:"transform"},children:[k.jsx("div",{className:"lane-track-left",children:[...Jm,...Jm].map((g,E)=>k.jsxs("div",{className:"cascade-polaroid",onClick:()=>_(g.src),style:{width:"clamp(146px, 15.5vw, 196px)",transform:`rotate(${g.rotate}deg)`},children:[k.jsx("div",{className:"cascade-photo",children:k.jsx("img",{src:g.src,alt:g.caption,loading:"lazy"})}),k.jsx("div",{className:"cascade-note",children:g.caption})]},`top-${E}`))}),k.jsx("div",{className:"lane-track-right",children:[...Qm,...Qm].map((g,E)=>k.jsxs("div",{className:"cascade-polaroid",onClick:()=>_(g.src),style:{width:"clamp(146px, 15.5vw, 196px)",transform:`rotate(${-g.rotate}deg)`},children:[k.jsx("div",{className:"cascade-photo",children:k.jsx("img",{src:g.src,alt:g.caption,loading:"lazy"})}),k.jsx("div",{className:"cascade-note",children:g.caption})]},`bot-${E}`))})]}),k.jsxs("div",{className:"scene-bottom-dock row",style:{zIndex:12,paddingTop:"0.4rem"},children:[k.jsxs("button",{type:"button",onClick:()=>c(g=>!g),className:"pill-control",children:[l?k.jsx(ih,{size:14,weight:"light"}):k.jsx(M1,{size:14,weight:"light"}),k.jsx("span",{children:l?"Reprendre le défilé":"Pause"})]}),k.jsxs("button",{type:"button",onClick:()=>{h(0),p(!0)},className:"pill-control",children:[k.jsx(ih,{size:14,weight:"light"}),k.jsx("span",{children:"Diaporama"})]})]}),v&&k.jsxs("div",{onClick:()=>{h(null),p(!1)},style:{position:"fixed",inset:0,zIndex:130,background:"rgba(5, 6, 14, 0.94)",backdropFilter:"blur(18px)",WebkitBackdropFilter:"blur(18px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"1.5rem"},children:[k.jsx("button",{type:"button",onClick:()=>{h(null),p(!1)},"aria-label":"Fermer",style:{position:"fixed",top:"1.25rem",right:"1.25rem",width:44,height:44,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.2)",background:"rgba(255,255,255,0.08)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:k.jsx(Bv,{size:20,weight:"light"})}),k.jsx("button",{type:"button","aria-label":"Photo précédente",onClick:g=>{g.stopPropagation(),p(!1),h(E=>(E-1+si.length)%si.length)},style:{position:"fixed",left:"1rem",top:"50%",transform:"translateY(-50%)",width:46,height:46,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.2)",background:"rgba(15, 20, 38, 0.72)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:k.jsx(u1,{size:22,weight:"light"})}),k.jsxs("div",{onClick:g=>g.stopPropagation(),style:{background:"linear-gradient(180deg, #fcf9f4, #f4ede3)",padding:"10px 10px 16px",borderRadius:"4px",maxWidth:"min(90vw, 450px)",maxHeight:"86vh",boxShadow:"0 34px 80px rgba(0,0,0,0.7)",display:"flex",flexDirection:"column",alignItems:"center"},children:[k.jsx("img",{src:v.src,onTouchStart:g=>{t.current=g.touches.length===1?g.touches[0].clientX:null},onTouchEnd:g=>{if(t.current===null)return;const E=t.current-g.changedTouches[0].clientX;Math.abs(E)>45&&(p(!1),h(w=>(w+Math.sign(E)+si.length)%si.length))},alt:v.caption,style:{maxWidth:"100%",maxHeight:"min(66dvh,calc(85dvh - 100px))",objectFit:"contain",borderRadius:"2px",display:"block"}}),k.jsx("div",{style:{fontFamily:"var(--font-hand)",fontSize:"clamp(16px,3dvh,24px)",fontWeight:600,color:"#26171d",marginTop:"12px",textAlign:"center"},children:v.caption}),k.jsxs("div",{style:{fontSize:"0.72rem",color:"#7c6570",marginTop:"4px"},children:[d+1," / ",si.length]})]}),k.jsx("button",{type:"button","aria-label":"Photo suivante",onClick:g=>{g.stopPropagation(),p(!1),h(E=>(E+1)%si.length)},style:{position:"fixed",right:"1rem",top:"50%",transform:"translateY(-50%)",width:46,height:46,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.2)",background:"rgba(15, 20, 38, 0.72)",color:"#fff",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:k.jsx(Pv,{size:22,weight:"light"})})]})]})}function e1(s){const e=Math.max(0,Math.floor(s||0)),t=Math.floor(e/60),r=e%60;return`${t}:${String(r).padStart(2,"0")}`}function tS(s){let e=0;return s.map(t=>{const r=[];return t.forEach(a=>{const l=a.text.split(/\s+/).filter(Boolean),c=l.map(p=>Math.max(2,p.replace(/[.,…:;!?’'«»-]/g,"").length)),d=c.reduce((p,v)=>p+v,0),h=Math.max(.15,a.end-a.start);let m=a.start;l.forEach((p,v)=>{const _=c[v]/d*h;r.push({idx:e++,text:p,start:m,end:m+_,segStart:a.start}),m+=_})}),r})}function nS({activeRef:s}){const e=S.useRef(null);return S.useEffect(()=>{const t=e.current;if(!t)return;const r=t.getContext("2d");let a,l=t.clientWidth,c=t.clientHeight;const d=Array.from({length:58},(_,g)=>({x:Math.random(),y:Math.random(),size:7+Math.random()*16,vy:24e-5+Math.random()*45e-5,sway:Math.random()*Math.PI*2,swaySpeed:.55+Math.random()*.85,alpha:.14+Math.random()*.3,color:["#fb7185","#f43f5e","#fda4af","#ffe4e6","#e11d48"][g%5]})),h=(_,g,E,w,x)=>{r.save(),r.translate(_,g),r.globalAlpha=x,r.fillStyle=w,r.shadowColor=w,r.shadowBlur=12,r.beginPath(),r.moveTo(0,E*.3),r.bezierCurveTo(-E,-E*.35,-E*.55,-E*1.1,0,-E*.45),r.bezierCurveTo(E*.55,-E*1.1,E,-E*.35,0,E*.3),r.fill(),r.restore()},m=()=>{const _=Math.min(window.devicePixelRatio||1,2);l=t.clientWidth,c=t.clientHeight,t.width=l*_,t.height=c*_,r.setTransform(_,0,0,_,0,0)};m(),window.addEventListener("resize",m);let p=0;const v=()=>{if(a=requestAnimationFrame(v),!!s.current){p+=.016,r.clearRect(0,0,l,c);for(let _=0;_<d.length;_++){const g=d[_];g.y-=g.vy,g.y<-.05&&(g.y=1.05,g.x=Math.random());const E=Math.min(1,Math.max(0,g.y/.14)),w=g.x*l+Math.sin(p*g.swaySpeed+g.sway)*18,x=g.y*c,y=.88+.16*Math.sin(p*2.1+g.sway);h(w,x,g.size*y,g.color,g.alpha*E)}}};return v(),()=>{cancelAnimationFrame(a),window.removeEventListener("resize",m)}},[s]),k.jsx("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:2}})}function iS({progressRef:s,onReplay:e,onLetterOpenChange:t,onSoundStateChange:r}){const a=S.useRef(null),l=S.useRef(null),c=S.useRef(!1),d=S.useRef(null),h=S.useRef([]),m=S.useRef(-1),p=S.useRef(0),[v,_]=S.useState("sealed"),[g,E]=S.useState(!1),[w,x]=S.useState(!1),[y,L]=S.useState(0),[T,C]=S.useState(is.audioDuration),W=S.useMemo(()=>tS(is.syncedParagraphs),[]),I=S.useMemo(()=>W.flat(),[W]);S.useEffect(()=>{t==null||t(v==="open"),v!=="open"&&d.current&&!d.current.paused&&(d.current.pause(),on.setVoiceDuck(!1),E(!1))},[v,t]),S.useEffect(()=>{let B;const V=()=>{B=requestAnimationFrame(V);const Q=s.current,oe=$e(.958,.978,Q);c.current=oe>.004,a.current&&(a.current.style.opacity=oe.toFixed(3),a.current.style.visibility=oe>.004?"visible":"hidden",a.current.style.pointerEvents=oe>.45?"auto":"none"),l.current&&oe>.004&&(l.current.style.transform=`translate3d(0, ${((1-oe)*28).toFixed(1)}px, 0)`)};return V(),()=>cancelAnimationFrame(B)},[s]),S.useEffect(()=>{if(!w)return;let B,V=0;const Q=oe=>{B=requestAnimationFrame(Q);const ne=d.current;if(!ne)return;const re=ne.currentTime;oe-V>90&&(V=oe,L(re));let H=-1;for(let de=0;de<I.length;de++){const q=I[de],O=h.current[q.idx];O&&(re>=q.start&&re<=q.end+.14?(H=q.idx,O.style.color="#be123c",O.style.textShadow="0 0 18px rgba(225, 29, 72, 0.28)",O.style.backgroundColor="rgba(225, 29, 72, 0.10)"):re>q.end+.14?(O.style.color="#320b18",O.style.textShadow="none",O.style.backgroundColor="transparent"):(O.style.color="rgba(72, 34, 48, 0.36)",O.style.textShadow="none",O.style.backgroundColor="transparent"))}if(g&&H>=0&&H!==m.current&&performance.now()>p.current){m.current=H;const de=h.current[H],q=l.current;if(de&&q){const O=de.getBoundingClientRect(),j=q.getBoundingClientRect(),Te=O.top-j.top;if(Te>j.height*.62||Te<j.height*.22){const Y=q.scrollTop+Te-j.height*.42;q.scrollTo({top:Math.max(0,Y),behavior:"smooth"})}}}};return B=requestAnimationFrame(Q),()=>cancelAnimationFrame(B)},[w,g,I]),S.useEffect(()=>()=>{on.setVoiceDuck(!1)},[]);const z=()=>{v==="sealed"&&(on.playChime([392,493.88,587.33,783.99,987.77]),_("opening"),setTimeout(()=>_("open"),780))},U=async()=>{const B=d.current;if(B)if(B.paused){on.muted&&(on.start(),r==null||r(!0)),on.setVoiceDuck(!0),B.volume=.84;try{await B.play(),x(!0),E(!0)}catch{on.setVoiceDuck(!1)}}else B.pause(),on.setVoiceDuck(!1),E(!1)},b=async B=>{const V=d.current;if(!V)return;const Q=Math.max(0,Math.min(T,B));if(V.currentTime=Q,L(Q),x(!0),V.paused){on.muted&&(on.start(),r==null||r(!0)),on.setVoiceDuck(!0),V.volume=.84;try{await V.play(),E(!0)}catch{}}},P=B=>{const V=B.currentTarget.getBoundingClientRect(),Q=Math.max(0,Math.min(1,(B.clientX-V.left)/V.width));b(Q*T)},F=T>0?Math.min(100,y/T*100):0;return k.jsxs("div",{ref:a,className:"stage-layer",style:{zIndex:40,opacity:0,visibility:"hidden",pointerEvents:"none",display:"flex",alignItems:"center",justifyContent:"center"},children:[k.jsx(nS,{activeRef:c}),k.jsx("audio",{ref:d,src:is.audioSrc,preload:"metadata",playsInline:!0,onLoadedMetadata:B=>{B.currentTarget.duration&&Number.isFinite(B.currentTarget.duration)&&C(B.currentTarget.duration)},onEnded:()=>{E(!1),on.setVoiceDuck(!1),I.forEach(B=>{const V=h.current[B.idx];V&&(V.style.color="#2d141d",V.style.backgroundColor="transparent",V.style.textShadow="none")})},onPause:()=>{E(!1),on.setVoiceDuck(!1)}}),k.jsx("div",{ref:l,"data-lenis-prevent":v==="open"?"":void 0,onTouchStart:()=>{p.current=performance.now()+3600},onWheel:()=>{p.current=performance.now()+3600},style:{position:"relative",zIndex:10,width:"100%",height:v==="open"?"100dvh":"auto",maxHeight:"100dvh",overflowX:"hidden",overflowY:v==="open"?"auto":"hidden",overscrollBehaviorY:"contain",WebkitOverflowScrolling:"touch",padding:v==="open"?"calc(4.5rem + env(safe-area-inset-top, 0px)) 1.1rem calc(3.6rem + env(safe-area-inset-bottom, 0px))":"2.2rem 1.25rem calc(4.2rem + env(safe-area-inset-bottom, 0px))",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:v==="open"?"flex-start":"center",textAlign:"center",willChange:"transform"},children:v!=="open"?k.jsxs(k.Fragment,{children:[k.jsxs("h2",{className:"story-display",style:{fontSize:"clamp(2.1rem, 4.8vw, 3.5rem)",color:"#fff9f2",marginBottom:"2.2rem"},children:["Ma lettre ",k.jsx("span",{style:{fontStyle:"italic",color:"#f7d6a6"},children:"pour toi"})]}),k.jsx("div",{className:"envelope-stage",children:k.jsxs("div",{className:`envelope-shell ${v==="opening"?"opening":""}`,onClick:z,role:"button",tabIndex:0,onKeyDown:B=>{(B.key==="Enter"||B.key===" ")&&z()},children:[k.jsx("div",{className:"envelope-peek-card",children:k.jsx("span",{style:{fontFamily:"var(--font-hand)",fontSize:"1.9rem",fontWeight:600,color:"#5b0c23"},children:"Pour toi, Jade…"})}),k.jsx("div",{className:"envelope-pocket-left"}),k.jsx("div",{className:"envelope-pocket-right"}),k.jsx("div",{className:"envelope-pocket-bottom"}),k.jsx("div",{className:"envelope-flap"}),k.jsx("div",{className:"wax-seal",children:"J"}),k.jsxs("div",{style:{position:"absolute",bottom:"1.1rem",left:0,right:0,zIndex:8,textAlign:"center",pointerEvents:"none"},children:[k.jsx("div",{style:{fontFamily:"var(--font-hand)",fontSize:"1.5rem",color:"#ffefd6"},children:"Pour Jade (Mimi)"}),k.jsx("div",{style:{fontSize:"0.68rem",letterSpacing:"0.18em",textTransform:"uppercase",color:"rgba(255, 224, 190, 0.72)",marginTop:"2px"},children:"Appuie sur le sceau pour ouvrir"})]})]})})]}):k.jsxs("div",{style:{width:"100%",maxWidth:"720px",margin:"0 auto"},children:[k.jsxs("article",{className:"animate-fade-up",style:{textAlign:"left",padding:"clamp(1.6rem, 4.2vw, 3rem)",borderRadius:"18px",background:"linear-gradient(165deg, rgba(253, 249, 243, 0.98) 0%, rgba(246, 236, 224, 0.96) 100%)",color:"#2a1019",boxShadow:"0 36px 90px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 230, 195, 0.45)",position:"relative",marginBottom:"2rem"},children:[k.jsx("img",{src:"./assets/rose_pink.png",alt:"",style:{position:"absolute",top:"-24px",right:"-14px",width:"80px",height:"80px",objectFit:"contain",pointerEvents:"none",filter:"drop-shadow(0 12px 22px rgba(45, 5, 18, 0.35))"}}),k.jsx("div",{style:{fontFamily:"var(--font-hand)",fontSize:"clamp(1.85rem, 3.8vw, 2.5rem)",fontWeight:600,color:"#7c1230",marginBottom:"1rem"},children:is.greeting}),k.jsxs("div",{style:{marginBottom:"1.55rem",padding:"0.88rem 1rem",borderRadius:"14px",background:"rgba(124, 18, 48, 0.065)",border:"1px solid rgba(124, 18, 48, 0.16)",display:"flex",flexDirection:"column",gap:"0.68rem"},children:[k.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"0.75rem",flexWrap:"wrap"},children:[k.jsxs("button",{type:"button",onClick:U,"aria-label":g?"Mettre la voix en pause":"Écouter ma voix",style:{display:"inline-flex",alignItems:"center",gap:"0.5rem",padding:"0.54rem 1.08rem",borderRadius:"999px",border:"none",background:g?"linear-gradient(135deg, #9f1239 0%, #be123c 100%)":"linear-gradient(135deg, #6b0f2a 0%, #881337 100%)",color:"#fff9f2",fontFamily:"var(--font-sans)",fontSize:"0.82rem",fontWeight:500,letterSpacing:"0.02em",cursor:"pointer",boxShadow:"0 8px 20px rgba(107, 15, 42, 0.28)",flexShrink:0,transition:"transform 0.2s ease, box-shadow 0.2s ease"},children:[g?k.jsx(M1,{size:15,weight:"fill"}):k.jsx(ih,{size:15,weight:"fill"}),k.jsx("span",{children:g?"Pause":w?"Reprendre":"Écouter ma voix"})]}),k.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"0.42rem",fontSize:"0.76rem",color:"#6e283d",fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:[k.jsx(Ov,{size:15,weight:"light"}),k.jsxs("span",{children:[e1(y)," / ",e1(T)]})]})]}),k.jsx("div",{role:"slider",tabIndex:0,"aria-label":"Avancement du message vocal","aria-valuemin":0,"aria-valuemax":Math.round(T),"aria-valuenow":Math.round(y),onClick:P,style:{position:"relative",height:"6px",borderRadius:"999px",background:"rgba(124, 18, 48, 0.16)",cursor:"pointer",overflow:"hidden"},children:k.jsx("div",{style:{height:"100%",width:`${F.toFixed(2)}%`,borderRadius:"999px",background:"linear-gradient(90deg, #9f1239 0%, #e11d48 100%)",transition:g?"width 0.1s linear":"width 0.2s ease"}})})]}),k.jsx("div",{style:{display:"flex",flexDirection:"column",gap:"1.08rem",fontFamily:"var(--font-display)",fontSize:"clamp(1.04rem, 1.9vw, 1.24rem)",lineHeight:1.72,color:"#2d141d"},children:W.map((B,V)=>k.jsx("p",{children:B.map((Q,oe)=>k.jsxs(n1.Fragment,{children:[k.jsx("span",{ref:ne=>{h.current[Q.idx]=ne},onClick:()=>b(Q.segStart),style:{borderRadius:"4px",padding:"0 1.5px",cursor:"pointer",transition:"color 0.2s ease, background-color 0.22s ease, text-shadow 0.22s ease"},children:Q.text}),oe<B.length-1?" ":""]},Q.idx))},V))}),is.verses&&k.jsx("div",{style:{marginTop:"1.75rem",padding:"1.2rem 1.35rem",borderLeft:"2px solid rgba(159, 18, 57, 0.36)",background:"rgba(159, 18, 57, 0.04)",borderRadius:"0 10px 10px 0",fontFamily:"var(--font-display)",fontStyle:"italic",fontSize:"clamp(0.98rem, 1.75vw, 1.14rem)",lineHeight:1.72,color:"#5b132a"},children:is.verses.map((B,V)=>k.jsx("div",{children:B},V))}),k.jsxs("div",{style:{marginTop:"1.85rem",paddingTop:"1.25rem",borderTop:"1px solid rgba(124, 18, 48, 0.16)",display:"flex",flexDirection:"column",alignItems:"flex-end",textAlign:"right",gap:"0.28rem"},children:[k.jsx("div",{className:"story-display",style:{fontSize:"clamp(1.3rem, 2.5vw, 1.65rem)",fontStyle:"italic",color:"#881337"},children:is.closing}),k.jsxs("div",{style:{fontFamily:"var(--font-hand)",fontSize:"clamp(1.65rem, 3.4vw, 2.1rem)",fontWeight:600,color:"#4c0519"},children:["- ",is.signature]})]})]}),k.jsxs("button",{type:"button",onClick:()=>{d.current&&(d.current.pause(),d.current.currentTime=0),on.setVoiceDuck(!1),E(!1),x(!1),L(0),_("sealed"),e()},className:"pill-control",style:{marginTop:"0.2rem"},children:[k.jsx(Cv,{size:15,weight:"light"}),k.jsx("span",{children:"Revoir depuis le début"})]})]})})]})}const rS=["rose_pink","orchid_pearl","rose_peach","rose_red","orchid_purple"];function sS(){return k.jsx("div",{className:"sparks","aria-hidden":"true",children:Array.from({length:48},(s,e)=>k.jsx("i",{style:{left:e*37.42%100+"%",animationDelay:-(e*7%16)+"s",animationDuration:8+e%9+"s",width:1+e%4}},e))})}function aS({kind:s,progressRef:e}){const t=S.useRef(),[r,a]=S.useState(0);return S.useEffect(()=>{let l;function c(){const d=e.current,[h,m]=[[.065,.28],[.28,.45],[.655,.806]][s];t.current.hidden=d<h||d>=m,t.current.style.setProperty("--night",Math.min(1,Math.max(0,(d-.08)*9))),t.current.dataset.heart=d>.744,l=requestAnimationFrame(c)}return c(),()=>cancelAnimationFrame(l)},[s]),k.jsx("div",{ref:t,className:"soft soft"+s,children:s<2?k.jsxs(k.Fragment,{children:[k.jsx("h2",{children:s?"Des fleurs pour toi, Mimi.":"Alors je t’ai fait ce jardin…"}),k.jsx("div",{children:Array.from({length:s?12:95},(l,c)=>k.jsx("img",{alt:"",src:"./assets/"+rS[c%5]+".png",style:{width:s?"38%":8+c*.23+"%",left:(s?50+Math.cos(c*2.4)*Math.sqrt(c)*8:c*37.3%110-5)+"%",top:(s?45+Math.sin(c*2.4)*Math.sqrt(c)*7:40+c*.7)+"%",rotate:c*36+"deg"}},c))})]}):k.jsxs("button",{onClick:()=>a((r+1)%117),children:[k.jsx("img",{alt:"",src:"./assets/rose_pink.png"}),k.jsx(Lv,{weight:"fill"}),k.jsx("i",{children:os[r].text}),k.jsxs("small",{children:[os[r].lang," · 117 langues"]})]})})}class th extends n1.Component{constructor(){super(...arguments);bp(this,"state",{fallback:!1})}static getDerivedStateFromError(){return{fallback:!0}}render(){return this.state.fallback?k.jsx(aS,{...this.props}):this.props.children}}const nh=[.107,.385,.505,.737,.779,.9,1],oS=["Je t’ai cueilli quelque chose","Tu reconnais ce sourire ?","Une rose pour te le dire","Regarde mon cœur battre","Tu te rappelles nos fous rires ?","J’ai encore un mot pour toi"],lS=["Le jardin","Le bouquet","Mimi","La rose","Le cœur","Nos souvenirs","Ma lettre"],t1=["","","Je t’aime.","","Depuis la 4ᵉ, j’ai toujours eu des sentiments pour toi.","Pour aujourd’hui, et tout ce qui vient après…"];function cS({index:s,model:e,zoom:t,home:r,toggle:a,standby:l}){const c=[k.jsx(th,{kind:0,progressRef:e,children:k.jsx(z4,{progressRef:e})}),k.jsx(th,{kind:1,progressRef:e,children:k.jsx(G4,{progressRef:e})}),k.jsx(W4,{progressRef:e}),k.jsx(th,{kind:2,progressRef:e,children:k.jsx($m,{progressRef:e,chapter:3})}),k.jsx($m,{progressRef:e,chapter:4}),k.jsx(eS,{progressRef:e,onZoom:t}),k.jsx(iS,{progressRef:e,onReplay:r,onSoundStateChange:a})][s];return k.jsx("section",{"aria-label":lS[s],"aria-hidden":l||void 0,className:"world chapter"+s+(l?" standby":""),children:c})}function uS(){const[s,e]=S.useState(-1),[t,r]=S.useState(null),[a,l]=S.useState(!1),[c,d]=S.useState(!1),h=S.useRef(),m=S.useRef(),p=S.useRef(!1),[v,_]=S.useState(!1),g=S.useRef(nh.map(T=>({rest:T,current:T,flight:1,spread:0}))).current;S.useEffect(()=>{if(s!==0){_(!1);return}const T=setTimeout(()=>{p.current||_(!0)},380);return()=>clearTimeout(T)},[s]),S.useLayoutEffect(()=>{g[1].sleep=s===0&&t===null,g[0].crossing=t!==null},[s,t]);function E(T){var C;if(!(p.current||c||T>6||T===s)){if(T<0){h.current.querySelector(".world").animate([{opacity:1},{opacity:0}],{duration:420,fill:"forwards"}),p.current=!0,setTimeout(()=>{on.muted||l(on.toggle()),g[0].current=nh[0],g[0].day=0,e(-1),p.current=!1},420);return}s===-1&&(on.start(),on.playChime(),l(!on.muted)),(C=h.current.querySelector("audio"))==null||C.pause(),(T===3||T===4)&&(g[T].birth=T>s&&!matchMedia("(prefers-reduced-motion: reduce)").matches?0:-1),p.current=!0,r(T)}}S.useLayoutEffect(()=>{if(t===null)return;const T=()=>{e(t),r(null),p.current=!1};if(s===-1){const C=setTimeout(T,matchMedia("(prefers-reduced-motion: reduce)").matches?350:1640);return()=>clearTimeout(C)}return Q4(h.current,m.current,g,s,t,T)},[s,t]),S.useEffect(()=>{function T(C){s<0||c||C.target.matches("input,select")||(C.key==="ArrowRight"&&E(s+1),C.key==="ArrowLeft"&&E(s-1))}return window.addEventListener("keydown",T),()=>window.removeEventListener("keydown",T)},[s,c]);const w=t??s,x=t!==null,y=x?Math.min(s,t):-1,L=()=>E(-1);return k.jsxs("main",{ref:h,className:"cinema-stage"+(x?" crossing":""),children:[nh.slice(0,5).map((T,C)=>k.jsx("div",{className:"backdrop",style:{background:Hv(T),opacity:C===Math.max(0,w)?.88:0}},C)),k.jsx("div",{className:"wine"+(w>=5?" warm":"")}),k.jsx(sS,{}),k.jsx("div",{className:"scenes",inert:x?"":void 0,children:g.map((T,C)=>{const W=C===1&&s===0&&t===null&&v;return(C===s||C===t||W)&&k.jsx(cS,{index:C,model:T,zoom:d,home:L,toggle:l,standby:W},C)})}),k.jsx("canvas",{ref:m,className:"drift","aria-hidden":"true"}),t1[y]&&k.jsx("p",{className:"whisper edge"+y,children:t1[y]}),s===-1&&k.jsx(q4,{open:x,enter:()=>E(0)}),s>=0&&!c&&k.jsxs(k.Fragment,{children:[k.jsx("button",{className:"audio","aria-label":"Ambiance sonore","aria-pressed":a,onClick:()=>l(on.toggle()),children:a?k.jsx(Uv,{}):k.jsx(Fv,{})}),k.jsxs("nav",{className:"steps","aria-label":"Navigation",children:[k.jsx("button",{className:"previous",disabled:x,"aria-label":"Précédent",onClick:()=>E(s-1),children:k.jsx(u1,{})}),s<6?k.jsxs("button",{className:"next",disabled:x,onClick:()=>E(s+1),children:[oS[s]," ",k.jsx(s1,{})]}):k.jsxs("button",{className:"next",disabled:x,onClick:L,children:[k.jsx(Xh,{})," Revoir le jardin"]})]})]})]})}iv.createRoot(document.getElementById("root")).render(k.jsx(uS,{}));
