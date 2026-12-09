var gn=Object.defineProperty;var mn=(n,s,h)=>s in n?gn(n,s,{enumerable:!0,configurable:!0,writable:!0,value:h}):n[s]=h;var S=(n,s,h)=>(mn(n,typeof s!="symbol"?s+"":s,h),h);(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const v of document.querySelectorAll('link[rel="modulepreload"]'))m(v);new MutationObserver(v=>{for(const y of v)if(y.type==="childList")for(const G of y.addedNodes)G.tagName==="LINK"&&G.rel==="modulepreload"&&m(G)}).observe(document,{childList:!0,subtree:!0});function h(v){const y={};return v.integrity&&(y.integrity=v.integrity),v.referrerPolicy&&(y.referrerPolicy=v.referrerPolicy),v.crossOrigin==="use-credentials"?y.credentials="include":v.crossOrigin==="anonymous"?y.credentials="omit":y.credentials="same-origin",y}function m(v){if(v.ep)return;v.ep=!0;const y=h(v);fetch(v.href,y)}})();function xn(n,s){return class extends n{constructor(...h){super(...h),s(this)}}}const wn=xn(Array,n=>n.fill(0));let oe=1e-6;function vn(n){function s(g=0,w=0){const x=new n(2);return g!==void 0&&(x[0]=g,w!==void 0&&(x[1]=w)),x}const h=s;function m(g,w,x){const e=x??new n(2);return e[0]=g,e[1]=w,e}function v(g,w){const x=w??new n(2);return x[0]=Math.ceil(g[0]),x[1]=Math.ceil(g[1]),x}function y(g,w){const x=w??new n(2);return x[0]=Math.floor(g[0]),x[1]=Math.floor(g[1]),x}function G(g,w){const x=w??new n(2);return x[0]=Math.round(g[0]),x[1]=Math.round(g[1]),x}function P(g,w=0,x=1,e){const u=e??new n(2);return u[0]=Math.min(x,Math.max(w,g[0])),u[1]=Math.min(x,Math.max(w,g[1])),u}function A(g,w,x){const e=x??new n(2);return e[0]=g[0]+w[0],e[1]=g[1]+w[1],e}function D(g,w,x,e){const u=e??new n(2);return u[0]=g[0]+w[0]*x,u[1]=g[1]+w[1]*x,u}function L(g,w){const x=g[0],e=g[1],u=w[0],a=w[1],o=Math.sqrt(x*x+e*e),r=Math.sqrt(u*u+a*a),c=o*r,_=c&&le(g,w)/c;return Math.acos(_)}function q(g,w,x){const e=x??new n(2);return e[0]=g[0]-w[0],e[1]=g[1]-w[1],e}const z=q;function W(g,w){return Math.abs(g[0]-w[0])<oe&&Math.abs(g[1]-w[1])<oe}function F(g,w){return g[0]===w[0]&&g[1]===w[1]}function Y(g,w,x,e){const u=e??new n(2);return u[0]=g[0]+x*(w[0]-g[0]),u[1]=g[1]+x*(w[1]-g[1]),u}function j(g,w,x,e){const u=e??new n(2);return u[0]=g[0]+x[0]*(w[0]-g[0]),u[1]=g[1]+x[1]*(w[1]-g[1]),u}function ee(g,w,x){const e=x??new n(2);return e[0]=Math.max(g[0],w[0]),e[1]=Math.max(g[1],w[1]),e}function N(g,w,x){const e=x??new n(2);return e[0]=Math.min(g[0],w[0]),e[1]=Math.min(g[1],w[1]),e}function J(g,w,x){const e=x??new n(2);return e[0]=g[0]*w,e[1]=g[1]*w,e}const $=J;function I(g,w,x){const e=x??new n(2);return e[0]=g[0]/w,e[1]=g[1]/w,e}function X(g,w){const x=w??new n(2);return x[0]=1/g[0],x[1]=1/g[1],x}const ne=X;function te(g,w,x){const e=x??new n(3),u=g[0]*w[1]-g[1]*w[0];return e[0]=0,e[1]=0,e[2]=u,e}function le(g,w){return g[0]*w[0]+g[1]*w[1]}function ce(g){const w=g[0],x=g[1];return Math.sqrt(w*w+x*x)}const ae=ce;function _e(g){const w=g[0],x=g[1];return w*w+x*x}const M=_e;function de(g,w){const x=g[0]-w[0],e=g[1]-w[1];return Math.sqrt(x*x+e*e)}const K=de;function C(g,w){const x=g[0]-w[0],e=g[1]-w[1];return x*x+e*e}const H=C;function fe(g,w){const x=w??new n(2),e=g[0],u=g[1],a=Math.sqrt(e*e+u*u);return a>1e-5?(x[0]=e/a,x[1]=u/a):(x[0]=0,x[1]=0),x}function xe(g,w){const x=w??new n(2);return x[0]=-g[0],x[1]=-g[1],x}function ie(g,w){const x=w??new n(2);return x[0]=g[0],x[1]=g[1],x}const ve=ie;function ge(g,w,x){const e=x??new n(2);return e[0]=g[0]*w[0],e[1]=g[1]*w[1],e}const we=ge;function me(g,w,x){const e=x??new n(2);return e[0]=g[0]/w[0],e[1]=g[1]/w[1],e}const Pe=me;function se(g=1,w){const x=w??new n(2),e=Math.random()*2*Math.PI;return x[0]=Math.cos(e)*g,x[1]=Math.sin(e)*g,x}function b(g){const w=g??new n(2);return w[0]=0,w[1]=0,w}function T(g,w,x){const e=x??new n(2),u=g[0],a=g[1];return e[0]=u*w[0]+a*w[4]+w[12],e[1]=u*w[1]+a*w[5]+w[13],e}function f(g,w,x){const e=x??new n(2),u=g[0],a=g[1];return e[0]=w[0]*u+w[4]*a+w[8],e[1]=w[1]*u+w[5]*a+w[9],e}function t(g,w,x,e){const u=e??new n(2),a=g[0]-w[0],o=g[1]-w[1],r=Math.sin(x),c=Math.cos(x);return u[0]=a*c-o*r+w[0],u[1]=a*r+o*c+w[1],u}function l(g,w,x){const e=x??new n(2);return fe(g,e),J(e,w,e)}function i(g,w,x){const e=x??new n(2);return ce(g)>w?l(g,w,e):ie(g,e)}function d(g,w,x){const e=x??new n(2);return Y(g,w,.5,e)}return{create:s,fromValues:h,set:m,ceil:v,floor:y,round:G,clamp:P,add:A,addScaled:D,angle:L,subtract:q,sub:z,equalsApproximately:W,equals:F,lerp:Y,lerpV:j,max:ee,min:N,mulScalar:J,scale:$,divScalar:I,inverse:X,invert:ne,cross:te,dot:le,length:ce,len:ae,lengthSq:_e,lenSq:M,distance:de,dist:K,distanceSq:C,distSq:H,normalize:fe,negate:xe,copy:ie,clone:ve,multiply:ge,mul:we,divide:me,div:Pe,random:se,zero:b,transformMat4:T,transformMat3:f,rotate:t,setLength:l,truncate:i,midpoint:d}}const At=new Map;function en(n){let s=At.get(n);return s||(s=vn(n),At.set(n,s)),s}function yn(n){function s(r,c,_){const p=new n(3);return r!==void 0&&(p[0]=r,c!==void 0&&(p[1]=c,_!==void 0&&(p[2]=_))),p}const h=s;function m(r,c,_,p){const B=p??new n(3);return B[0]=r,B[1]=c,B[2]=_,B}function v(r,c){const _=c??new n(3);return _[0]=Math.ceil(r[0]),_[1]=Math.ceil(r[1]),_[2]=Math.ceil(r[2]),_}function y(r,c){const _=c??new n(3);return _[0]=Math.floor(r[0]),_[1]=Math.floor(r[1]),_[2]=Math.floor(r[2]),_}function G(r,c){const _=c??new n(3);return _[0]=Math.round(r[0]),_[1]=Math.round(r[1]),_[2]=Math.round(r[2]),_}function P(r,c=0,_=1,p){const B=p??new n(3);return B[0]=Math.min(_,Math.max(c,r[0])),B[1]=Math.min(_,Math.max(c,r[1])),B[2]=Math.min(_,Math.max(c,r[2])),B}function A(r,c,_){const p=_??new n(3);return p[0]=r[0]+c[0],p[1]=r[1]+c[1],p[2]=r[2]+c[2],p}function D(r,c,_,p){const B=p??new n(3);return B[0]=r[0]+c[0]*_,B[1]=r[1]+c[1]*_,B[2]=r[2]+c[2]*_,B}function L(r,c){const _=r[0],p=r[1],B=r[2],E=c[0],k=c[1],O=c[2],U=Math.sqrt(_*_+p*p+B*B),R=Math.sqrt(E*E+k*k+O*O),V=U*R,re=V&&le(r,c)/V;return Math.acos(re)}function q(r,c,_){const p=_??new n(3);return p[0]=r[0]-c[0],p[1]=r[1]-c[1],p[2]=r[2]-c[2],p}const z=q;function W(r,c){return Math.abs(r[0]-c[0])<oe&&Math.abs(r[1]-c[1])<oe&&Math.abs(r[2]-c[2])<oe}function F(r,c){return r[0]===c[0]&&r[1]===c[1]&&r[2]===c[2]}function Y(r,c,_,p){const B=p??new n(3);return B[0]=r[0]+_*(c[0]-r[0]),B[1]=r[1]+_*(c[1]-r[1]),B[2]=r[2]+_*(c[2]-r[2]),B}function j(r,c,_,p){const B=p??new n(3);return B[0]=r[0]+_[0]*(c[0]-r[0]),B[1]=r[1]+_[1]*(c[1]-r[1]),B[2]=r[2]+_[2]*(c[2]-r[2]),B}function ee(r,c,_){const p=_??new n(3);return p[0]=Math.max(r[0],c[0]),p[1]=Math.max(r[1],c[1]),p[2]=Math.max(r[2],c[2]),p}function N(r,c,_){const p=_??new n(3);return p[0]=Math.min(r[0],c[0]),p[1]=Math.min(r[1],c[1]),p[2]=Math.min(r[2],c[2]),p}function J(r,c,_){const p=_??new n(3);return p[0]=r[0]*c,p[1]=r[1]*c,p[2]=r[2]*c,p}const $=J;function I(r,c,_){const p=_??new n(3);return p[0]=r[0]/c,p[1]=r[1]/c,p[2]=r[2]/c,p}function X(r,c){const _=c??new n(3);return _[0]=1/r[0],_[1]=1/r[1],_[2]=1/r[2],_}const ne=X;function te(r,c,_){const p=_??new n(3),B=r[2]*c[0]-r[0]*c[2],E=r[0]*c[1]-r[1]*c[0];return p[0]=r[1]*c[2]-r[2]*c[1],p[1]=B,p[2]=E,p}function le(r,c){return r[0]*c[0]+r[1]*c[1]+r[2]*c[2]}function ce(r){const c=r[0],_=r[1],p=r[2];return Math.sqrt(c*c+_*_+p*p)}const ae=ce;function _e(r){const c=r[0],_=r[1],p=r[2];return c*c+_*_+p*p}const M=_e;function de(r,c){const _=r[0]-c[0],p=r[1]-c[1],B=r[2]-c[2];return Math.sqrt(_*_+p*p+B*B)}const K=de;function C(r,c){const _=r[0]-c[0],p=r[1]-c[1],B=r[2]-c[2];return _*_+p*p+B*B}const H=C;function fe(r,c){const _=c??new n(3),p=r[0],B=r[1],E=r[2],k=Math.sqrt(p*p+B*B+E*E);return k>1e-5?(_[0]=p/k,_[1]=B/k,_[2]=E/k):(_[0]=0,_[1]=0,_[2]=0),_}function xe(r,c){const _=c??new n(3);return _[0]=-r[0],_[1]=-r[1],_[2]=-r[2],_}function ie(r,c){const _=c??new n(3);return _[0]=r[0],_[1]=r[1],_[2]=r[2],_}const ve=ie;function ge(r,c,_){const p=_??new n(3);return p[0]=r[0]*c[0],p[1]=r[1]*c[1],p[2]=r[2]*c[2],p}const we=ge;function me(r,c,_){const p=_??new n(3);return p[0]=r[0]/c[0],p[1]=r[1]/c[1],p[2]=r[2]/c[2],p}const Pe=me;function se(r=1,c){const _=c??new n(3),p=Math.random()*2*Math.PI,B=Math.random()*2-1,E=Math.sqrt(1-B*B)*r;return _[0]=Math.cos(p)*E,_[1]=Math.sin(p)*E,_[2]=B*r,_}function b(r){const c=r??new n(3);return c[0]=0,c[1]=0,c[2]=0,c}function T(r,c,_){const p=_??new n(3),B=r[0],E=r[1],k=r[2],O=c[3]*B+c[7]*E+c[11]*k+c[15]||1;return p[0]=(c[0]*B+c[4]*E+c[8]*k+c[12])/O,p[1]=(c[1]*B+c[5]*E+c[9]*k+c[13])/O,p[2]=(c[2]*B+c[6]*E+c[10]*k+c[14])/O,p}function f(r,c,_){const p=_??new n(3),B=r[0],E=r[1],k=r[2];return p[0]=B*c[0*4+0]+E*c[1*4+0]+k*c[2*4+0],p[1]=B*c[0*4+1]+E*c[1*4+1]+k*c[2*4+1],p[2]=B*c[0*4+2]+E*c[1*4+2]+k*c[2*4+2],p}function t(r,c,_){const p=_??new n(3),B=r[0],E=r[1],k=r[2];return p[0]=B*c[0]+E*c[4]+k*c[8],p[1]=B*c[1]+E*c[5]+k*c[9],p[2]=B*c[2]+E*c[6]+k*c[10],p}function l(r,c,_){const p=_??new n(3),B=c[0],E=c[1],k=c[2],O=c[3]*2,U=r[0],R=r[1],V=r[2],re=E*V-k*R,Z=k*U-B*V,Q=B*R-E*U;return p[0]=U+re*O+(E*Q-k*Z)*2,p[1]=R+Z*O+(k*re-B*Q)*2,p[2]=V+Q*O+(B*Z-E*re)*2,p}function i(r,c){const _=c??new n(3);return _[0]=r[12],_[1]=r[13],_[2]=r[14],_}function d(r,c,_){const p=_??new n(3),B=c*4;return p[0]=r[B+0],p[1]=r[B+1],p[2]=r[B+2],p}function g(r,c){const _=c??new n(3),p=r[0],B=r[1],E=r[2],k=r[4],O=r[5],U=r[6],R=r[8],V=r[9],re=r[10];return _[0]=Math.sqrt(p*p+B*B+E*E),_[1]=Math.sqrt(k*k+O*O+U*U),_[2]=Math.sqrt(R*R+V*V+re*re),_}function w(r,c,_,p){const B=p??new n(3),E=[],k=[];return E[0]=r[0]-c[0],E[1]=r[1]-c[1],E[2]=r[2]-c[2],k[0]=E[0],k[1]=E[1]*Math.cos(_)-E[2]*Math.sin(_),k[2]=E[1]*Math.sin(_)+E[2]*Math.cos(_),B[0]=k[0]+c[0],B[1]=k[1]+c[1],B[2]=k[2]+c[2],B}function x(r,c,_,p){const B=p??new n(3),E=[],k=[];return E[0]=r[0]-c[0],E[1]=r[1]-c[1],E[2]=r[2]-c[2],k[0]=E[2]*Math.sin(_)+E[0]*Math.cos(_),k[1]=E[1],k[2]=E[2]*Math.cos(_)-E[0]*Math.sin(_),B[0]=k[0]+c[0],B[1]=k[1]+c[1],B[2]=k[2]+c[2],B}function e(r,c,_,p){const B=p??new n(3),E=[],k=[];return E[0]=r[0]-c[0],E[1]=r[1]-c[1],E[2]=r[2]-c[2],k[0]=E[0]*Math.cos(_)-E[1]*Math.sin(_),k[1]=E[0]*Math.sin(_)+E[1]*Math.cos(_),k[2]=E[2],B[0]=k[0]+c[0],B[1]=k[1]+c[1],B[2]=k[2]+c[2],B}function u(r,c,_){const p=_??new n(3);return fe(r,p),J(p,c,p)}function a(r,c,_){const p=_??new n(3);return ce(r)>c?u(r,c,p):ie(r,p)}function o(r,c,_){const p=_??new n(3);return Y(r,c,.5,p)}return{create:s,fromValues:h,set:m,ceil:v,floor:y,round:G,clamp:P,add:A,addScaled:D,angle:L,subtract:q,sub:z,equalsApproximately:W,equals:F,lerp:Y,lerpV:j,max:ee,min:N,mulScalar:J,scale:$,divScalar:I,inverse:X,invert:ne,cross:te,dot:le,length:ce,len:ae,lengthSq:_e,lenSq:M,distance:de,dist:K,distanceSq:C,distSq:H,normalize:fe,negate:xe,copy:ie,clone:ve,multiply:ge,mul:we,divide:me,div:Pe,random:se,zero:b,transformMat4:T,transformMat4Upper3x3:f,transformMat3:t,transformQuat:l,getTranslation:i,getAxis:d,getScaling:g,rotateX:w,rotateY:x,rotateZ:e,setLength:u,truncate:a,midpoint:o}}const Mt=new Map;function mt(n){let s=Mt.get(n);return s||(s=yn(n),Mt.set(n,s)),s}function bn(n){const s=en(n),h=mt(n);function m(t,l,i,d,g,w,x,e,u){const a=new n(12);return a[3]=0,a[7]=0,a[11]=0,t!==void 0&&(a[0]=t,l!==void 0&&(a[1]=l,i!==void 0&&(a[2]=i,d!==void 0&&(a[4]=d,g!==void 0&&(a[5]=g,w!==void 0&&(a[6]=w,x!==void 0&&(a[8]=x,e!==void 0&&(a[9]=e,u!==void 0&&(a[10]=u))))))))),a}function v(t,l,i,d,g,w,x,e,u,a){const o=a??new n(12);return o[0]=t,o[1]=l,o[2]=i,o[3]=0,o[4]=d,o[5]=g,o[6]=w,o[7]=0,o[8]=x,o[9]=e,o[10]=u,o[11]=0,o}function y(t,l){const i=l??new n(12);return i[0]=t[0],i[1]=t[1],i[2]=t[2],i[3]=0,i[4]=t[4],i[5]=t[5],i[6]=t[6],i[7]=0,i[8]=t[8],i[9]=t[9],i[10]=t[10],i[11]=0,i}function G(t,l){const i=l??new n(12),d=t[0],g=t[1],w=t[2],x=t[3],e=d+d,u=g+g,a=w+w,o=d*e,r=g*e,c=g*u,_=w*e,p=w*u,B=w*a,E=x*e,k=x*u,O=x*a;return i[0]=1-c-B,i[1]=r+O,i[2]=_-k,i[3]=0,i[4]=r-O,i[5]=1-o-B,i[6]=p+E,i[7]=0,i[8]=_+k,i[9]=p-E,i[10]=1-o-c,i[11]=0,i}function P(t,l){const i=l??new n(12);return i[0]=-t[0],i[1]=-t[1],i[2]=-t[2],i[4]=-t[4],i[5]=-t[5],i[6]=-t[6],i[8]=-t[8],i[9]=-t[9],i[10]=-t[10],i}function A(t,l,i){const d=i??new n(12);return d[0]=t[0]*l,d[1]=t[1]*l,d[2]=t[2]*l,d[4]=t[4]*l,d[5]=t[5]*l,d[6]=t[6]*l,d[8]=t[8]*l,d[9]=t[9]*l,d[10]=t[10]*l,d}const D=A;function L(t,l,i){const d=i??new n(12);return d[0]=t[0]+l[0],d[1]=t[1]+l[1],d[2]=t[2]+l[2],d[4]=t[4]+l[4],d[5]=t[5]+l[5],d[6]=t[6]+l[6],d[8]=t[8]+l[8],d[9]=t[9]+l[9],d[10]=t[10]+l[10],d}function q(t,l){const i=l??new n(12);return i[0]=t[0],i[1]=t[1],i[2]=t[2],i[4]=t[4],i[5]=t[5],i[6]=t[6],i[8]=t[8],i[9]=t[9],i[10]=t[10],i}const z=q;function W(t,l){return Math.abs(t[0]-l[0])<oe&&Math.abs(t[1]-l[1])<oe&&Math.abs(t[2]-l[2])<oe&&Math.abs(t[4]-l[4])<oe&&Math.abs(t[5]-l[5])<oe&&Math.abs(t[6]-l[6])<oe&&Math.abs(t[8]-l[8])<oe&&Math.abs(t[9]-l[9])<oe&&Math.abs(t[10]-l[10])<oe}function F(t,l){return t[0]===l[0]&&t[1]===l[1]&&t[2]===l[2]&&t[4]===l[4]&&t[5]===l[5]&&t[6]===l[6]&&t[8]===l[8]&&t[9]===l[9]&&t[10]===l[10]}function Y(t){const l=t??new n(12);return l[0]=1,l[1]=0,l[2]=0,l[4]=0,l[5]=1,l[6]=0,l[8]=0,l[9]=0,l[10]=1,l}function j(t,l){const i=l??new n(12);if(i===t){let c;return c=t[1],t[1]=t[4],t[4]=c,c=t[2],t[2]=t[8],t[8]=c,c=t[6],t[6]=t[9],t[9]=c,i}const d=t[0*4+0],g=t[0*4+1],w=t[0*4+2],x=t[1*4+0],e=t[1*4+1],u=t[1*4+2],a=t[2*4+0],o=t[2*4+1],r=t[2*4+2];return i[0]=d,i[1]=x,i[2]=a,i[4]=g,i[5]=e,i[6]=o,i[8]=w,i[9]=u,i[10]=r,i}function ee(t,l){const i=l??new n(12),d=t[0*4+0],g=t[0*4+1],w=t[0*4+2],x=t[1*4+0],e=t[1*4+1],u=t[1*4+2],a=t[2*4+0],o=t[2*4+1],r=t[2*4+2],c=r*e-u*o,_=-r*x+u*a,p=o*x-e*a,B=1/(d*c+g*_+w*p);return i[0]=c*B,i[1]=(-r*g+w*o)*B,i[2]=(u*g-w*e)*B,i[4]=_*B,i[5]=(r*d-w*a)*B,i[6]=(-u*d+w*x)*B,i[8]=p*B,i[9]=(-o*d+g*a)*B,i[10]=(e*d-g*x)*B,i}function N(t){const l=t[0],i=t[0*4+1],d=t[0*4+2],g=t[1*4+0],w=t[1*4+1],x=t[1*4+2],e=t[2*4+0],u=t[2*4+1],a=t[2*4+2];return l*(w*a-u*x)-g*(i*a-u*d)+e*(i*x-w*d)}const J=ee;function $(t,l,i){const d=i??new n(12),g=t[0],w=t[1],x=t[2],e=t[4+0],u=t[4+1],a=t[4+2],o=t[8+0],r=t[8+1],c=t[8+2],_=l[0],p=l[1],B=l[2],E=l[4+0],k=l[4+1],O=l[4+2],U=l[8+0],R=l[8+1],V=l[8+2];return d[0]=g*_+e*p+o*B,d[1]=w*_+u*p+r*B,d[2]=x*_+a*p+c*B,d[4]=g*E+e*k+o*O,d[5]=w*E+u*k+r*O,d[6]=x*E+a*k+c*O,d[8]=g*U+e*R+o*V,d[9]=w*U+u*R+r*V,d[10]=x*U+a*R+c*V,d}const I=$;function X(t,l,i){const d=i??Y();return t!==d&&(d[0]=t[0],d[1]=t[1],d[2]=t[2],d[4]=t[4],d[5]=t[5],d[6]=t[6]),d[8]=l[0],d[9]=l[1],d[10]=1,d}function ne(t,l){const i=l??s.create();return i[0]=t[8],i[1]=t[9],i}function te(t,l,i){const d=i??s.create(),g=l*4;return d[0]=t[g+0],d[1]=t[g+1],d}function le(t,l,i,d){const g=d===t?t:q(t,d),w=i*4;return g[w+0]=l[0],g[w+1]=l[1],g}function ce(t,l){const i=l??s.create(),d=t[0],g=t[1],w=t[4],x=t[5];return i[0]=Math.sqrt(d*d+g*g),i[1]=Math.sqrt(w*w+x*x),i}function ae(t,l){const i=l??h.create(),d=t[0],g=t[1],w=t[2],x=t[4],e=t[5],u=t[6],a=t[8],o=t[9],r=t[10];return i[0]=Math.sqrt(d*d+g*g+w*w),i[1]=Math.sqrt(x*x+e*e+u*u),i[2]=Math.sqrt(a*a+o*o+r*r),i}function _e(t,l){const i=l??new n(12);return i[0]=1,i[1]=0,i[2]=0,i[4]=0,i[5]=1,i[6]=0,i[8]=t[0],i[9]=t[1],i[10]=1,i}function M(t,l,i){const d=i??new n(12),g=l[0],w=l[1],x=t[0],e=t[1],u=t[2],a=t[1*4+0],o=t[1*4+1],r=t[1*4+2],c=t[2*4+0],_=t[2*4+1],p=t[2*4+2];return t!==d&&(d[0]=x,d[1]=e,d[2]=u,d[4]=a,d[5]=o,d[6]=r),d[8]=x*g+a*w+c,d[9]=e*g+o*w+_,d[10]=u*g+r*w+p,d}function de(t,l){const i=l??new n(12),d=Math.cos(t),g=Math.sin(t);return i[0]=d,i[1]=g,i[2]=0,i[4]=-g,i[5]=d,i[6]=0,i[8]=0,i[9]=0,i[10]=1,i}function K(t,l,i){const d=i??new n(12),g=t[0*4+0],w=t[0*4+1],x=t[0*4+2],e=t[1*4+0],u=t[1*4+1],a=t[1*4+2],o=Math.cos(l),r=Math.sin(l);return d[0]=o*g+r*e,d[1]=o*w+r*u,d[2]=o*x+r*a,d[4]=o*e-r*g,d[5]=o*u-r*w,d[6]=o*a-r*x,t!==d&&(d[8]=t[8],d[9]=t[9],d[10]=t[10]),d}function C(t,l){const i=l??new n(12),d=Math.cos(t),g=Math.sin(t);return i[0]=1,i[1]=0,i[2]=0,i[4]=0,i[5]=d,i[6]=g,i[8]=0,i[9]=-g,i[10]=d,i}function H(t,l,i){const d=i??new n(12),g=t[4],w=t[5],x=t[6],e=t[8],u=t[9],a=t[10],o=Math.cos(l),r=Math.sin(l);return d[4]=o*g+r*e,d[5]=o*w+r*u,d[6]=o*x+r*a,d[8]=o*e-r*g,d[9]=o*u-r*w,d[10]=o*a-r*x,t!==d&&(d[0]=t[0],d[1]=t[1],d[2]=t[2]),d}function fe(t,l){const i=l??new n(12),d=Math.cos(t),g=Math.sin(t);return i[0]=d,i[1]=0,i[2]=-g,i[4]=0,i[5]=1,i[6]=0,i[8]=g,i[9]=0,i[10]=d,i}function xe(t,l,i){const d=i??new n(12),g=t[0*4+0],w=t[0*4+1],x=t[0*4+2],e=t[2*4+0],u=t[2*4+1],a=t[2*4+2],o=Math.cos(l),r=Math.sin(l);return d[0]=o*g-r*e,d[1]=o*w-r*u,d[2]=o*x-r*a,d[8]=o*e+r*g,d[9]=o*u+r*w,d[10]=o*a+r*x,t!==d&&(d[4]=t[4],d[5]=t[5],d[6]=t[6]),d}const ie=de,ve=K;function ge(t,l){const i=l??new n(12);return i[0]=t[0],i[1]=0,i[2]=0,i[4]=0,i[5]=t[1],i[6]=0,i[8]=0,i[9]=0,i[10]=1,i}function we(t,l,i){const d=i??new n(12),g=l[0],w=l[1];return d[0]=g*t[0*4+0],d[1]=g*t[0*4+1],d[2]=g*t[0*4+2],d[4]=w*t[1*4+0],d[5]=w*t[1*4+1],d[6]=w*t[1*4+2],t!==d&&(d[8]=t[8],d[9]=t[9],d[10]=t[10]),d}function me(t,l){const i=l??new n(12);return i[0]=t[0],i[1]=0,i[2]=0,i[4]=0,i[5]=t[1],i[6]=0,i[8]=0,i[9]=0,i[10]=t[2],i}function Pe(t,l,i){const d=i??new n(12),g=l[0],w=l[1],x=l[2];return d[0]=g*t[0*4+0],d[1]=g*t[0*4+1],d[2]=g*t[0*4+2],d[4]=w*t[1*4+0],d[5]=w*t[1*4+1],d[6]=w*t[1*4+2],d[8]=x*t[2*4+0],d[9]=x*t[2*4+1],d[10]=x*t[2*4+2],d}function se(t,l){const i=l??new n(12);return i[0]=t,i[1]=0,i[2]=0,i[4]=0,i[5]=t,i[6]=0,i[8]=0,i[9]=0,i[10]=1,i}function b(t,l,i){const d=i??new n(12);return d[0]=l*t[0*4+0],d[1]=l*t[0*4+1],d[2]=l*t[0*4+2],d[4]=l*t[1*4+0],d[5]=l*t[1*4+1],d[6]=l*t[1*4+2],t!==d&&(d[8]=t[8],d[9]=t[9],d[10]=t[10]),d}function T(t,l){const i=l??new n(12);return i[0]=t,i[1]=0,i[2]=0,i[4]=0,i[5]=t,i[6]=0,i[8]=0,i[9]=0,i[10]=t,i}function f(t,l,i){const d=i??new n(12);return d[0]=l*t[0*4+0],d[1]=l*t[0*4+1],d[2]=l*t[0*4+2],d[4]=l*t[1*4+0],d[5]=l*t[1*4+1],d[6]=l*t[1*4+2],d[8]=l*t[2*4+0],d[9]=l*t[2*4+1],d[10]=l*t[2*4+2],d}return{add:L,clone:z,copy:q,create:m,determinant:N,equals:F,equalsApproximately:W,fromMat4:y,fromQuat:G,get3DScaling:ae,getAxis:te,getScaling:ce,getTranslation:ne,identity:Y,inverse:ee,invert:J,mul:I,mulScalar:D,multiply:$,multiplyScalar:A,negate:P,rotate:K,rotateX:H,rotateY:xe,rotateZ:ve,rotation:de,rotationX:C,rotationY:fe,rotationZ:ie,scale:we,scale3D:Pe,scaling:ge,scaling3D:me,set:v,setAxis:le,setTranslation:X,translate:M,translation:_e,transpose:j,uniformScale:b,uniformScale3D:f,uniformScaling:se,uniformScaling3D:T}}const Dt=new Map;function Sn(n){let s=Dt.get(n);return s||(s=bn(n),Dt.set(n,s)),s}function Bn(n){const s=mt(n);function h(e,u,a,o,r,c,_,p,B,E,k,O,U,R,V,re){const Z=new n(16);return e!==void 0&&(Z[0]=e,u!==void 0&&(Z[1]=u,a!==void 0&&(Z[2]=a,o!==void 0&&(Z[3]=o,r!==void 0&&(Z[4]=r,c!==void 0&&(Z[5]=c,_!==void 0&&(Z[6]=_,p!==void 0&&(Z[7]=p,B!==void 0&&(Z[8]=B,E!==void 0&&(Z[9]=E,k!==void 0&&(Z[10]=k,O!==void 0&&(Z[11]=O,U!==void 0&&(Z[12]=U,R!==void 0&&(Z[13]=R,V!==void 0&&(Z[14]=V,re!==void 0&&(Z[15]=re)))))))))))))))),Z}function m(e,u,a,o,r,c,_,p,B,E,k,O,U,R,V,re,Z){const Q=Z??new n(16);return Q[0]=e,Q[1]=u,Q[2]=a,Q[3]=o,Q[4]=r,Q[5]=c,Q[6]=_,Q[7]=p,Q[8]=B,Q[9]=E,Q[10]=k,Q[11]=O,Q[12]=U,Q[13]=R,Q[14]=V,Q[15]=re,Q}function v(e,u){const a=u??new n(16);return a[0]=e[0],a[1]=e[1],a[2]=e[2],a[3]=0,a[4]=e[4],a[5]=e[5],a[6]=e[6],a[7]=0,a[8]=e[8],a[9]=e[9],a[10]=e[10],a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,a}function y(e,u){const a=u??new n(16),o=e[0],r=e[1],c=e[2],_=e[3],p=o+o,B=r+r,E=c+c,k=o*p,O=r*p,U=r*B,R=c*p,V=c*B,re=c*E,Z=_*p,Q=_*B,pe=_*E;return a[0]=1-U-re,a[1]=O+pe,a[2]=R-Q,a[3]=0,a[4]=O-pe,a[5]=1-k-re,a[6]=V+Z,a[7]=0,a[8]=R+Q,a[9]=V-Z,a[10]=1-k-U,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,a}function G(e,u){const a=u??new n(16);return a[0]=-e[0],a[1]=-e[1],a[2]=-e[2],a[3]=-e[3],a[4]=-e[4],a[5]=-e[5],a[6]=-e[6],a[7]=-e[7],a[8]=-e[8],a[9]=-e[9],a[10]=-e[10],a[11]=-e[11],a[12]=-e[12],a[13]=-e[13],a[14]=-e[14],a[15]=-e[15],a}function P(e,u,a){const o=a??new n(16);return o[0]=e[0]+u[0],o[1]=e[1]+u[1],o[2]=e[2]+u[2],o[3]=e[3]+u[3],o[4]=e[4]+u[4],o[5]=e[5]+u[5],o[6]=e[6]+u[6],o[7]=e[7]+u[7],o[8]=e[8]+u[8],o[9]=e[9]+u[9],o[10]=e[10]+u[10],o[11]=e[11]+u[11],o[12]=e[12]+u[12],o[13]=e[13]+u[13],o[14]=e[14]+u[14],o[15]=e[15]+u[15],o}function A(e,u,a){const o=a??new n(16);return o[0]=e[0]*u,o[1]=e[1]*u,o[2]=e[2]*u,o[3]=e[3]*u,o[4]=e[4]*u,o[5]=e[5]*u,o[6]=e[6]*u,o[7]=e[7]*u,o[8]=e[8]*u,o[9]=e[9]*u,o[10]=e[10]*u,o[11]=e[11]*u,o[12]=e[12]*u,o[13]=e[13]*u,o[14]=e[14]*u,o[15]=e[15]*u,o}const D=A;function L(e,u){const a=u??new n(16);return a[0]=e[0],a[1]=e[1],a[2]=e[2],a[3]=e[3],a[4]=e[4],a[5]=e[5],a[6]=e[6],a[7]=e[7],a[8]=e[8],a[9]=e[9],a[10]=e[10],a[11]=e[11],a[12]=e[12],a[13]=e[13],a[14]=e[14],a[15]=e[15],a}const q=L;function z(e,u){return Math.abs(e[0]-u[0])<oe&&Math.abs(e[1]-u[1])<oe&&Math.abs(e[2]-u[2])<oe&&Math.abs(e[3]-u[3])<oe&&Math.abs(e[4]-u[4])<oe&&Math.abs(e[5]-u[5])<oe&&Math.abs(e[6]-u[6])<oe&&Math.abs(e[7]-u[7])<oe&&Math.abs(e[8]-u[8])<oe&&Math.abs(e[9]-u[9])<oe&&Math.abs(e[10]-u[10])<oe&&Math.abs(e[11]-u[11])<oe&&Math.abs(e[12]-u[12])<oe&&Math.abs(e[13]-u[13])<oe&&Math.abs(e[14]-u[14])<oe&&Math.abs(e[15]-u[15])<oe}function W(e,u){return e[0]===u[0]&&e[1]===u[1]&&e[2]===u[2]&&e[3]===u[3]&&e[4]===u[4]&&e[5]===u[5]&&e[6]===u[6]&&e[7]===u[7]&&e[8]===u[8]&&e[9]===u[9]&&e[10]===u[10]&&e[11]===u[11]&&e[12]===u[12]&&e[13]===u[13]&&e[14]===u[14]&&e[15]===u[15]}function F(e){const u=e??new n(16);return u[0]=1,u[1]=0,u[2]=0,u[3]=0,u[4]=0,u[5]=1,u[6]=0,u[7]=0,u[8]=0,u[9]=0,u[10]=1,u[11]=0,u[12]=0,u[13]=0,u[14]=0,u[15]=1,u}function Y(e,u){const a=u??new n(16);if(a===e){let ue;return ue=e[1],e[1]=e[4],e[4]=ue,ue=e[2],e[2]=e[8],e[8]=ue,ue=e[3],e[3]=e[12],e[12]=ue,ue=e[6],e[6]=e[9],e[9]=ue,ue=e[7],e[7]=e[13],e[13]=ue,ue=e[11],e[11]=e[14],e[14]=ue,a}const o=e[0*4+0],r=e[0*4+1],c=e[0*4+2],_=e[0*4+3],p=e[1*4+0],B=e[1*4+1],E=e[1*4+2],k=e[1*4+3],O=e[2*4+0],U=e[2*4+1],R=e[2*4+2],V=e[2*4+3],re=e[3*4+0],Z=e[3*4+1],Q=e[3*4+2],pe=e[3*4+3];return a[0]=o,a[1]=p,a[2]=O,a[3]=re,a[4]=r,a[5]=B,a[6]=U,a[7]=Z,a[8]=c,a[9]=E,a[10]=R,a[11]=Q,a[12]=_,a[13]=k,a[14]=V,a[15]=pe,a}function j(e,u){const a=u??new n(16),o=e[0*4+0],r=e[0*4+1],c=e[0*4+2],_=e[0*4+3],p=e[1*4+0],B=e[1*4+1],E=e[1*4+2],k=e[1*4+3],O=e[2*4+0],U=e[2*4+1],R=e[2*4+2],V=e[2*4+3],re=e[3*4+0],Z=e[3*4+1],Q=e[3*4+2],pe=e[3*4+3],ue=R*pe,be=Q*V,Se=E*pe,Be=Q*k,Te=E*V,ke=R*k,Ee=c*pe,Ge=Q*_,Ae=c*V,Me=R*_,ze=c*k,Ue=E*_,Re=O*Z,Oe=re*U,Ie=p*Z,Fe=re*B,Ce=p*U,st=O*B,rt=o*Z,at=re*r,it=o*U,ot=O*r,lt=o*B,ct=p*r,Tt=ue*B+Be*U+Te*Z-(be*B+Se*U+ke*Z),kt=be*r+Ee*U+Me*Z-(ue*r+Ge*U+Ae*Z),Et=Se*r+Ge*B+ze*Z-(Be*r+Ee*B+Ue*Z),Gt=ke*r+Ae*B+Ue*U-(Te*r+Me*B+ze*U),De=1/(o*Tt+p*kt+O*Et+re*Gt);return a[0]=De*Tt,a[1]=De*kt,a[2]=De*Et,a[3]=De*Gt,a[4]=De*(be*p+Se*O+ke*re-(ue*p+Be*O+Te*re)),a[5]=De*(ue*o+Ge*O+Ae*re-(be*o+Ee*O+Me*re)),a[6]=De*(Be*o+Ee*p+Ue*re-(Se*o+Ge*p+ze*re)),a[7]=De*(Te*o+Me*p+ze*O-(ke*o+Ae*p+Ue*O)),a[8]=De*(Re*k+Fe*V+Ce*pe-(Oe*k+Ie*V+st*pe)),a[9]=De*(Oe*_+rt*V+ot*pe-(Re*_+at*V+it*pe)),a[10]=De*(Ie*_+at*k+lt*pe-(Fe*_+rt*k+ct*pe)),a[11]=De*(st*_+it*k+ct*V-(Ce*_+ot*k+lt*V)),a[12]=De*(Ie*R+st*Q+Oe*E-(Ce*Q+Re*E+Fe*R)),a[13]=De*(it*Q+Re*c+at*R-(rt*R+ot*Q+Oe*c)),a[14]=De*(rt*E+ct*Q+Fe*c-(lt*Q+Ie*c+at*E)),a[15]=De*(lt*R+Ce*c+ot*E-(it*E+ct*R+st*c)),a}function ee(e){const u=e[0],a=e[0*4+1],o=e[0*4+2],r=e[0*4+3],c=e[1*4+0],_=e[1*4+1],p=e[1*4+2],B=e[1*4+3],E=e[2*4+0],k=e[2*4+1],O=e[2*4+2],U=e[2*4+3],R=e[3*4+0],V=e[3*4+1],re=e[3*4+2],Z=e[3*4+3],Q=O*Z,pe=re*U,ue=p*Z,be=re*B,Se=p*U,Be=O*B,Te=o*Z,ke=re*r,Ee=o*U,Ge=O*r,Ae=o*B,Me=p*r,ze=Q*_+be*k+Se*V-(pe*_+ue*k+Be*V),Ue=pe*a+Te*k+Ge*V-(Q*a+ke*k+Ee*V),Re=ue*a+ke*_+Ae*V-(be*a+Te*_+Me*V),Oe=Be*a+Ee*_+Me*k-(Se*a+Ge*_+Ae*k);return u*ze+c*Ue+E*Re+R*Oe}const N=j;function J(e,u,a){const o=a??new n(16),r=e[0],c=e[1],_=e[2],p=e[3],B=e[4+0],E=e[4+1],k=e[4+2],O=e[4+3],U=e[8+0],R=e[8+1],V=e[8+2],re=e[8+3],Z=e[12+0],Q=e[12+1],pe=e[12+2],ue=e[12+3],be=u[0],Se=u[1],Be=u[2],Te=u[3],ke=u[4+0],Ee=u[4+1],Ge=u[4+2],Ae=u[4+3],Me=u[8+0],ze=u[8+1],Ue=u[8+2],Re=u[8+3],Oe=u[12+0],Ie=u[12+1],Fe=u[12+2],Ce=u[12+3];return o[0]=r*be+B*Se+U*Be+Z*Te,o[1]=c*be+E*Se+R*Be+Q*Te,o[2]=_*be+k*Se+V*Be+pe*Te,o[3]=p*be+O*Se+re*Be+ue*Te,o[4]=r*ke+B*Ee+U*Ge+Z*Ae,o[5]=c*ke+E*Ee+R*Ge+Q*Ae,o[6]=_*ke+k*Ee+V*Ge+pe*Ae,o[7]=p*ke+O*Ee+re*Ge+ue*Ae,o[8]=r*Me+B*ze+U*Ue+Z*Re,o[9]=c*Me+E*ze+R*Ue+Q*Re,o[10]=_*Me+k*ze+V*Ue+pe*Re,o[11]=p*Me+O*ze+re*Ue+ue*Re,o[12]=r*Oe+B*Ie+U*Fe+Z*Ce,o[13]=c*Oe+E*Ie+R*Fe+Q*Ce,o[14]=_*Oe+k*Ie+V*Fe+pe*Ce,o[15]=p*Oe+O*Ie+re*Fe+ue*Ce,o}const $=J;function I(e,u,a){const o=a??F();return e!==o&&(o[0]=e[0],o[1]=e[1],o[2]=e[2],o[3]=e[3],o[4]=e[4],o[5]=e[5],o[6]=e[6],o[7]=e[7],o[8]=e[8],o[9]=e[9],o[10]=e[10],o[11]=e[11]),o[12]=u[0],o[13]=u[1],o[14]=u[2],o[15]=1,o}function X(e,u){const a=u??s.create();return a[0]=e[12],a[1]=e[13],a[2]=e[14],a}function ne(e,u,a){const o=a??s.create(),r=u*4;return o[0]=e[r+0],o[1]=e[r+1],o[2]=e[r+2],o}function te(e,u,a,o){const r=o===e?o:L(e,o),c=a*4;return r[c+0]=u[0],r[c+1]=u[1],r[c+2]=u[2],r}function le(e,u){const a=u??s.create(),o=e[0],r=e[1],c=e[2],_=e[4],p=e[5],B=e[6],E=e[8],k=e[9],O=e[10];return a[0]=Math.sqrt(o*o+r*r+c*c),a[1]=Math.sqrt(_*_+p*p+B*B),a[2]=Math.sqrt(E*E+k*k+O*O),a}function ce(e,u,a,o,r){const c=r??new n(16),_=Math.tan(Math.PI*.5-.5*e);if(c[0]=_/u,c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=_,c[6]=0,c[7]=0,c[8]=0,c[9]=0,c[11]=-1,c[12]=0,c[13]=0,c[15]=0,Number.isFinite(o)){const p=1/(a-o);c[10]=o*p,c[14]=o*a*p}else c[10]=-1,c[14]=-a;return c}function ae(e,u,a,o=1/0,r){const c=r??new n(16),_=1/Math.tan(e*.5);if(c[0]=_/u,c[1]=0,c[2]=0,c[3]=0,c[4]=0,c[5]=_,c[6]=0,c[7]=0,c[8]=0,c[9]=0,c[11]=-1,c[12]=0,c[13]=0,c[15]=0,o===1/0)c[10]=0,c[14]=a;else{const p=1/(o-a);c[10]=a*p,c[14]=o*a*p}return c}function _e(e,u,a,o,r,c,_){const p=_??new n(16);return p[0]=2/(u-e),p[1]=0,p[2]=0,p[3]=0,p[4]=0,p[5]=2/(o-a),p[6]=0,p[7]=0,p[8]=0,p[9]=0,p[10]=1/(r-c),p[11]=0,p[12]=(u+e)/(e-u),p[13]=(o+a)/(a-o),p[14]=r/(r-c),p[15]=1,p}function M(e,u,a,o,r,c,_){const p=_??new n(16),B=u-e,E=o-a,k=r-c;return p[0]=2*r/B,p[1]=0,p[2]=0,p[3]=0,p[4]=0,p[5]=2*r/E,p[6]=0,p[7]=0,p[8]=(e+u)/B,p[9]=(o+a)/E,p[10]=c/k,p[11]=-1,p[12]=0,p[13]=0,p[14]=r*c/k,p[15]=0,p}function de(e,u,a,o,r,c=1/0,_){const p=_??new n(16),B=u-e,E=o-a;if(p[0]=2*r/B,p[1]=0,p[2]=0,p[3]=0,p[4]=0,p[5]=2*r/E,p[6]=0,p[7]=0,p[8]=(e+u)/B,p[9]=(o+a)/E,p[11]=-1,p[12]=0,p[13]=0,p[15]=0,c===1/0)p[10]=0,p[14]=r;else{const k=1/(c-r);p[10]=r*k,p[14]=c*r*k}return p}const K=s.create(),C=s.create(),H=s.create();function fe(e,u,a,o){const r=o??new n(16);return s.normalize(s.subtract(u,e,H),H),s.normalize(s.cross(a,H,K),K),s.normalize(s.cross(H,K,C),C),r[0]=K[0],r[1]=K[1],r[2]=K[2],r[3]=0,r[4]=C[0],r[5]=C[1],r[6]=C[2],r[7]=0,r[8]=H[0],r[9]=H[1],r[10]=H[2],r[11]=0,r[12]=e[0],r[13]=e[1],r[14]=e[2],r[15]=1,r}function xe(e,u,a,o){const r=o??new n(16);return s.normalize(s.subtract(e,u,H),H),s.normalize(s.cross(a,H,K),K),s.normalize(s.cross(H,K,C),C),r[0]=K[0],r[1]=K[1],r[2]=K[2],r[3]=0,r[4]=C[0],r[5]=C[1],r[6]=C[2],r[7]=0,r[8]=H[0],r[9]=H[1],r[10]=H[2],r[11]=0,r[12]=e[0],r[13]=e[1],r[14]=e[2],r[15]=1,r}function ie(e,u,a,o){const r=o??new n(16);return s.normalize(s.subtract(e,u,H),H),s.normalize(s.cross(a,H,K),K),s.normalize(s.cross(H,K,C),C),r[0]=K[0],r[1]=C[0],r[2]=H[0],r[3]=0,r[4]=K[1],r[5]=C[1],r[6]=H[1],r[7]=0,r[8]=K[2],r[9]=C[2],r[10]=H[2],r[11]=0,r[12]=-(K[0]*e[0]+K[1]*e[1]+K[2]*e[2]),r[13]=-(C[0]*e[0]+C[1]*e[1]+C[2]*e[2]),r[14]=-(H[0]*e[0]+H[1]*e[1]+H[2]*e[2]),r[15]=1,r}function ve(e,u){const a=u??new n(16);return a[0]=1,a[1]=0,a[2]=0,a[3]=0,a[4]=0,a[5]=1,a[6]=0,a[7]=0,a[8]=0,a[9]=0,a[10]=1,a[11]=0,a[12]=e[0],a[13]=e[1],a[14]=e[2],a[15]=1,a}function ge(e,u,a){const o=a??new n(16),r=u[0],c=u[1],_=u[2],p=e[0],B=e[1],E=e[2],k=e[3],O=e[1*4+0],U=e[1*4+1],R=e[1*4+2],V=e[1*4+3],re=e[2*4+0],Z=e[2*4+1],Q=e[2*4+2],pe=e[2*4+3],ue=e[3*4+0],be=e[3*4+1],Se=e[3*4+2],Be=e[3*4+3];return e!==o&&(o[0]=p,o[1]=B,o[2]=E,o[3]=k,o[4]=O,o[5]=U,o[6]=R,o[7]=V,o[8]=re,o[9]=Z,o[10]=Q,o[11]=pe),o[12]=p*r+O*c+re*_+ue,o[13]=B*r+U*c+Z*_+be,o[14]=E*r+R*c+Q*_+Se,o[15]=k*r+V*c+pe*_+Be,o}function we(e,u){const a=u??new n(16),o=Math.cos(e),r=Math.sin(e);return a[0]=1,a[1]=0,a[2]=0,a[3]=0,a[4]=0,a[5]=o,a[6]=r,a[7]=0,a[8]=0,a[9]=-r,a[10]=o,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,a}function me(e,u,a){const o=a??new n(16),r=e[4],c=e[5],_=e[6],p=e[7],B=e[8],E=e[9],k=e[10],O=e[11],U=Math.cos(u),R=Math.sin(u);return o[4]=U*r+R*B,o[5]=U*c+R*E,o[6]=U*_+R*k,o[7]=U*p+R*O,o[8]=U*B-R*r,o[9]=U*E-R*c,o[10]=U*k-R*_,o[11]=U*O-R*p,e!==o&&(o[0]=e[0],o[1]=e[1],o[2]=e[2],o[3]=e[3],o[12]=e[12],o[13]=e[13],o[14]=e[14],o[15]=e[15]),o}function Pe(e,u){const a=u??new n(16),o=Math.cos(e),r=Math.sin(e);return a[0]=o,a[1]=0,a[2]=-r,a[3]=0,a[4]=0,a[5]=1,a[6]=0,a[7]=0,a[8]=r,a[9]=0,a[10]=o,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,a}function se(e,u,a){const o=a??new n(16),r=e[0*4+0],c=e[0*4+1],_=e[0*4+2],p=e[0*4+3],B=e[2*4+0],E=e[2*4+1],k=e[2*4+2],O=e[2*4+3],U=Math.cos(u),R=Math.sin(u);return o[0]=U*r-R*B,o[1]=U*c-R*E,o[2]=U*_-R*k,o[3]=U*p-R*O,o[8]=U*B+R*r,o[9]=U*E+R*c,o[10]=U*k+R*_,o[11]=U*O+R*p,e!==o&&(o[4]=e[4],o[5]=e[5],o[6]=e[6],o[7]=e[7],o[12]=e[12],o[13]=e[13],o[14]=e[14],o[15]=e[15]),o}function b(e,u){const a=u??new n(16),o=Math.cos(e),r=Math.sin(e);return a[0]=o,a[1]=r,a[2]=0,a[3]=0,a[4]=-r,a[5]=o,a[6]=0,a[7]=0,a[8]=0,a[9]=0,a[10]=1,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,a}function T(e,u,a){const o=a??new n(16),r=e[0*4+0],c=e[0*4+1],_=e[0*4+2],p=e[0*4+3],B=e[1*4+0],E=e[1*4+1],k=e[1*4+2],O=e[1*4+3],U=Math.cos(u),R=Math.sin(u);return o[0]=U*r+R*B,o[1]=U*c+R*E,o[2]=U*_+R*k,o[3]=U*p+R*O,o[4]=U*B-R*r,o[5]=U*E-R*c,o[6]=U*k-R*_,o[7]=U*O-R*p,e!==o&&(o[8]=e[8],o[9]=e[9],o[10]=e[10],o[11]=e[11],o[12]=e[12],o[13]=e[13],o[14]=e[14],o[15]=e[15]),o}function f(e,u,a){const o=a??new n(16);let r=e[0],c=e[1],_=e[2];const p=Math.sqrt(r*r+c*c+_*_);r/=p,c/=p,_/=p;const B=r*r,E=c*c,k=_*_,O=Math.cos(u),U=Math.sin(u),R=1-O;return o[0]=B+(1-B)*O,o[1]=r*c*R+_*U,o[2]=r*_*R-c*U,o[3]=0,o[4]=r*c*R-_*U,o[5]=E+(1-E)*O,o[6]=c*_*R+r*U,o[7]=0,o[8]=r*_*R+c*U,o[9]=c*_*R-r*U,o[10]=k+(1-k)*O,o[11]=0,o[12]=0,o[13]=0,o[14]=0,o[15]=1,o}const t=f;function l(e,u,a,o){const r=o??new n(16);let c=u[0],_=u[1],p=u[2];const B=Math.sqrt(c*c+_*_+p*p);c/=B,_/=B,p/=B;const E=c*c,k=_*_,O=p*p,U=Math.cos(a),R=Math.sin(a),V=1-U,re=E+(1-E)*U,Z=c*_*V+p*R,Q=c*p*V-_*R,pe=c*_*V-p*R,ue=k+(1-k)*U,be=_*p*V+c*R,Se=c*p*V+_*R,Be=_*p*V-c*R,Te=O+(1-O)*U,ke=e[0],Ee=e[1],Ge=e[2],Ae=e[3],Me=e[4],ze=e[5],Ue=e[6],Re=e[7],Oe=e[8],Ie=e[9],Fe=e[10],Ce=e[11];return r[0]=re*ke+Z*Me+Q*Oe,r[1]=re*Ee+Z*ze+Q*Ie,r[2]=re*Ge+Z*Ue+Q*Fe,r[3]=re*Ae+Z*Re+Q*Ce,r[4]=pe*ke+ue*Me+be*Oe,r[5]=pe*Ee+ue*ze+be*Ie,r[6]=pe*Ge+ue*Ue+be*Fe,r[7]=pe*Ae+ue*Re+be*Ce,r[8]=Se*ke+Be*Me+Te*Oe,r[9]=Se*Ee+Be*ze+Te*Ie,r[10]=Se*Ge+Be*Ue+Te*Fe,r[11]=Se*Ae+Be*Re+Te*Ce,e!==r&&(r[12]=e[12],r[13]=e[13],r[14]=e[14],r[15]=e[15]),r}const i=l;function d(e,u){const a=u??new n(16);return a[0]=e[0],a[1]=0,a[2]=0,a[3]=0,a[4]=0,a[5]=e[1],a[6]=0,a[7]=0,a[8]=0,a[9]=0,a[10]=e[2],a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,a}function g(e,u,a){const o=a??new n(16),r=u[0],c=u[1],_=u[2];return o[0]=r*e[0*4+0],o[1]=r*e[0*4+1],o[2]=r*e[0*4+2],o[3]=r*e[0*4+3],o[4]=c*e[1*4+0],o[5]=c*e[1*4+1],o[6]=c*e[1*4+2],o[7]=c*e[1*4+3],o[8]=_*e[2*4+0],o[9]=_*e[2*4+1],o[10]=_*e[2*4+2],o[11]=_*e[2*4+3],e!==o&&(o[12]=e[12],o[13]=e[13],o[14]=e[14],o[15]=e[15]),o}function w(e,u){const a=u??new n(16);return a[0]=e,a[1]=0,a[2]=0,a[3]=0,a[4]=0,a[5]=e,a[6]=0,a[7]=0,a[8]=0,a[9]=0,a[10]=e,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,a}function x(e,u,a){const o=a??new n(16);return o[0]=u*e[0*4+0],o[1]=u*e[0*4+1],o[2]=u*e[0*4+2],o[3]=u*e[0*4+3],o[4]=u*e[1*4+0],o[5]=u*e[1*4+1],o[6]=u*e[1*4+2],o[7]=u*e[1*4+3],o[8]=u*e[2*4+0],o[9]=u*e[2*4+1],o[10]=u*e[2*4+2],o[11]=u*e[2*4+3],e!==o&&(o[12]=e[12],o[13]=e[13],o[14]=e[14],o[15]=e[15]),o}return{add:P,aim:fe,axisRotate:l,axisRotation:f,cameraAim:xe,clone:q,copy:L,create:h,determinant:ee,equals:W,equalsApproximately:z,fromMat3:v,fromQuat:y,frustum:M,frustumReverseZ:de,getAxis:ne,getScaling:le,getTranslation:X,identity:F,inverse:j,invert:N,lookAt:ie,mul:$,mulScalar:D,multiply:J,multiplyScalar:A,negate:G,ortho:_e,perspective:ce,perspectiveReverseZ:ae,rotate:i,rotateX:me,rotateY:se,rotateZ:T,rotation:t,rotationX:we,rotationY:Pe,rotationZ:b,scale:g,scaling:d,set:m,setAxis:te,setTranslation:I,translate:ge,translation:ve,transpose:Y,uniformScale:x,uniformScaling:w}}const zt=new Map;function Pn(n){let s=zt.get(n);return s||(s=Bn(n),zt.set(n,s)),s}function Tn(n){const s=mt(n);function h(b,T,f,t){const l=new n(4);return b!==void 0&&(l[0]=b,T!==void 0&&(l[1]=T,f!==void 0&&(l[2]=f,t!==void 0&&(l[3]=t)))),l}const m=h;function v(b,T,f,t,l){const i=l??new n(4);return i[0]=b,i[1]=T,i[2]=f,i[3]=t,i}function y(b,T,f){const t=f??new n(4),l=T*.5,i=Math.sin(l);return t[0]=i*b[0],t[1]=i*b[1],t[2]=i*b[2],t[3]=Math.cos(l),t}function G(b,T){const f=T??s.create(3),t=Math.acos(b[3])*2,l=Math.sin(t*.5);return l>oe?(f[0]=b[0]/l,f[1]=b[1]/l,f[2]=b[2]/l):(f[0]=1,f[1]=0,f[2]=0),{angle:t,axis:f}}function P(b,T){const f=ce(b,T);return Math.acos(2*f*f-1)}function A(b,T,f){const t=f??new n(4),l=b[0],i=b[1],d=b[2],g=b[3],w=T[0],x=T[1],e=T[2],u=T[3];return t[0]=l*u+g*w+i*e-d*x,t[1]=i*u+g*x+d*w-l*e,t[2]=d*u+g*e+l*x-i*w,t[3]=g*u-l*w-i*x-d*e,t}const D=A;function L(b,T,f){const t=f??new n(4),l=T*.5,i=b[0],d=b[1],g=b[2],w=b[3],x=Math.sin(l),e=Math.cos(l);return t[0]=i*e+w*x,t[1]=d*e+g*x,t[2]=g*e-d*x,t[3]=w*e-i*x,t}function q(b,T,f){const t=f??new n(4),l=T*.5,i=b[0],d=b[1],g=b[2],w=b[3],x=Math.sin(l),e=Math.cos(l);return t[0]=i*e-g*x,t[1]=d*e+w*x,t[2]=g*e+i*x,t[3]=w*e-d*x,t}function z(b,T,f){const t=f??new n(4),l=T*.5,i=b[0],d=b[1],g=b[2],w=b[3],x=Math.sin(l),e=Math.cos(l);return t[0]=i*e+d*x,t[1]=d*e-i*x,t[2]=g*e+w*x,t[3]=w*e-g*x,t}function W(b,T,f,t){const l=t??new n(4),i=b[0],d=b[1],g=b[2],w=b[3];let x=T[0],e=T[1],u=T[2],a=T[3],o=i*x+d*e+g*u+w*a;o<0&&(o=-o,x=-x,e=-e,u=-u,a=-a);let r,c;if(1-o>oe){const _=Math.acos(o),p=Math.sin(_);r=Math.sin((1-f)*_)/p,c=Math.sin(f*_)/p}else r=1-f,c=f;return l[0]=r*i+c*x,l[1]=r*d+c*e,l[2]=r*g+c*u,l[3]=r*w+c*a,l}function F(b,T){const f=T??new n(4),t=b[0],l=b[1],i=b[2],d=b[3],g=t*t+l*l+i*i+d*d,w=g?1/g:0;return f[0]=-t*w,f[1]=-l*w,f[2]=-i*w,f[3]=d*w,f}function Y(b,T){const f=T??new n(4);return f[0]=-b[0],f[1]=-b[1],f[2]=-b[2],f[3]=b[3],f}function j(b,T){const f=T??new n(4),t=b[0]+b[5]+b[10];if(t>0){const l=Math.sqrt(t+1);f[3]=.5*l;const i=.5/l;f[0]=(b[6]-b[9])*i,f[1]=(b[8]-b[2])*i,f[2]=(b[1]-b[4])*i}else{let l=0;b[5]>b[0]&&(l=1),b[10]>b[l*4+l]&&(l=2);const i=(l+1)%3,d=(l+2)%3,g=Math.sqrt(b[l*4+l]-b[i*4+i]-b[d*4+d]+1);f[l]=.5*g;const w=.5/g;f[3]=(b[i*4+d]-b[d*4+i])*w,f[i]=(b[i*4+l]+b[l*4+i])*w,f[d]=(b[d*4+l]+b[l*4+d])*w}return f}function ee(b,T,f,t,l){const i=l??new n(4),d=b*.5,g=T*.5,w=f*.5,x=Math.sin(d),e=Math.cos(d),u=Math.sin(g),a=Math.cos(g),o=Math.sin(w),r=Math.cos(w);switch(t){case"xyz":i[0]=x*a*r+e*u*o,i[1]=e*u*r-x*a*o,i[2]=e*a*o+x*u*r,i[3]=e*a*r-x*u*o;break;case"xzy":i[0]=x*a*r-e*u*o,i[1]=e*u*r-x*a*o,i[2]=e*a*o+x*u*r,i[3]=e*a*r+x*u*o;break;case"yxz":i[0]=x*a*r+e*u*o,i[1]=e*u*r-x*a*o,i[2]=e*a*o-x*u*r,i[3]=e*a*r+x*u*o;break;case"yzx":i[0]=x*a*r+e*u*o,i[1]=e*u*r+x*a*o,i[2]=e*a*o-x*u*r,i[3]=e*a*r-x*u*o;break;case"zxy":i[0]=x*a*r-e*u*o,i[1]=e*u*r+x*a*o,i[2]=e*a*o+x*u*r,i[3]=e*a*r-x*u*o;break;case"zyx":i[0]=x*a*r-e*u*o,i[1]=e*u*r+x*a*o,i[2]=e*a*o-x*u*r,i[3]=e*a*r+x*u*o;break;default:throw new Error(`Unknown rotation order: ${t}`)}return i}function N(b,T){const f=T??new n(4);return f[0]=b[0],f[1]=b[1],f[2]=b[2],f[3]=b[3],f}const J=N;function $(b,T,f){const t=f??new n(4);return t[0]=b[0]+T[0],t[1]=b[1]+T[1],t[2]=b[2]+T[2],t[3]=b[3]+T[3],t}function I(b,T,f){const t=f??new n(4);return t[0]=b[0]-T[0],t[1]=b[1]-T[1],t[2]=b[2]-T[2],t[3]=b[3]-T[3],t}const X=I;function ne(b,T,f){const t=f??new n(4);return t[0]=b[0]*T,t[1]=b[1]*T,t[2]=b[2]*T,t[3]=b[3]*T,t}const te=ne;function le(b,T,f){const t=f??new n(4);return t[0]=b[0]/T,t[1]=b[1]/T,t[2]=b[2]/T,t[3]=b[3]/T,t}function ce(b,T){return b[0]*T[0]+b[1]*T[1]+b[2]*T[2]+b[3]*T[3]}function ae(b,T,f,t){const l=t??new n(4);return l[0]=b[0]+f*(T[0]-b[0]),l[1]=b[1]+f*(T[1]-b[1]),l[2]=b[2]+f*(T[2]-b[2]),l[3]=b[3]+f*(T[3]-b[3]),l}function _e(b){const T=b[0],f=b[1],t=b[2],l=b[3];return Math.sqrt(T*T+f*f+t*t+l*l)}const M=_e;function de(b){const T=b[0],f=b[1],t=b[2],l=b[3];return T*T+f*f+t*t+l*l}const K=de;function C(b,T){const f=T??new n(4),t=b[0],l=b[1],i=b[2],d=b[3],g=Math.sqrt(t*t+l*l+i*i+d*d);return g>1e-5?(f[0]=t/g,f[1]=l/g,f[2]=i/g,f[3]=d/g):(f[0]=0,f[1]=0,f[2]=0,f[3]=1),f}function H(b,T){return Math.abs(b[0]-T[0])<oe&&Math.abs(b[1]-T[1])<oe&&Math.abs(b[2]-T[2])<oe&&Math.abs(b[3]-T[3])<oe}function fe(b,T){return b[0]===T[0]&&b[1]===T[1]&&b[2]===T[2]&&b[3]===T[3]}function xe(b){const T=b??new n(4);return T[0]=0,T[1]=0,T[2]=0,T[3]=1,T}const ie=s.create(),ve=s.create(),ge=s.create();function we(b,T,f){const t=f??new n(4),l=s.dot(b,T);return l<-.999999?(s.cross(ve,b,ie),s.len(ie)<1e-6&&s.cross(ge,b,ie),s.normalize(ie,ie),y(ie,Math.PI,t),t):l>.999999?(t[0]=0,t[1]=0,t[2]=0,t[3]=1,t):(s.cross(b,T,ie),t[0]=ie[0],t[1]=ie[1],t[2]=ie[2],t[3]=1+l,C(t,t))}const me=new n(4),Pe=new n(4);function se(b,T,f,t,l,i){const d=i??new n(4);return W(b,t,l,me),W(T,f,l,Pe),W(me,Pe,2*l*(1-l),d),d}return{create:h,fromValues:m,set:v,fromAxisAngle:y,toAxisAngle:G,angle:P,multiply:A,mul:D,rotateX:L,rotateY:q,rotateZ:z,slerp:W,inverse:F,conjugate:Y,fromMat:j,fromEuler:ee,copy:N,clone:J,add:$,subtract:I,sub:X,mulScalar:ne,scale:te,divScalar:le,dot:ce,lerp:ae,length:_e,len:M,lengthSq:de,lenSq:K,normalize:C,equalsApproximately:H,equals:fe,identity:xe,rotationTo:we,sqlerp:se}}const Ut=new Map;function kn(n){let s=Ut.get(n);return s||(s=Tn(n),Ut.set(n,s)),s}function En(n){function s(f,t,l,i){const d=new n(4);return f!==void 0&&(d[0]=f,t!==void 0&&(d[1]=t,l!==void 0&&(d[2]=l,i!==void 0&&(d[3]=i)))),d}const h=s;function m(f,t,l,i,d){const g=d??new n(4);return g[0]=f,g[1]=t,g[2]=l,g[3]=i,g}function v(f,t){const l=t??new n(4);return l[0]=Math.ceil(f[0]),l[1]=Math.ceil(f[1]),l[2]=Math.ceil(f[2]),l[3]=Math.ceil(f[3]),l}function y(f,t){const l=t??new n(4);return l[0]=Math.floor(f[0]),l[1]=Math.floor(f[1]),l[2]=Math.floor(f[2]),l[3]=Math.floor(f[3]),l}function G(f,t){const l=t??new n(4);return l[0]=Math.round(f[0]),l[1]=Math.round(f[1]),l[2]=Math.round(f[2]),l[3]=Math.round(f[3]),l}function P(f,t=0,l=1,i){const d=i??new n(4);return d[0]=Math.min(l,Math.max(t,f[0])),d[1]=Math.min(l,Math.max(t,f[1])),d[2]=Math.min(l,Math.max(t,f[2])),d[3]=Math.min(l,Math.max(t,f[3])),d}function A(f,t,l){const i=l??new n(4);return i[0]=f[0]+t[0],i[1]=f[1]+t[1],i[2]=f[2]+t[2],i[3]=f[3]+t[3],i}function D(f,t,l,i){const d=i??new n(4);return d[0]=f[0]+t[0]*l,d[1]=f[1]+t[1]*l,d[2]=f[2]+t[2]*l,d[3]=f[3]+t[3]*l,d}function L(f,t,l){const i=l??new n(4);return i[0]=f[0]-t[0],i[1]=f[1]-t[1],i[2]=f[2]-t[2],i[3]=f[3]-t[3],i}const q=L;function z(f,t){return Math.abs(f[0]-t[0])<oe&&Math.abs(f[1]-t[1])<oe&&Math.abs(f[2]-t[2])<oe&&Math.abs(f[3]-t[3])<oe}function W(f,t){return f[0]===t[0]&&f[1]===t[1]&&f[2]===t[2]&&f[3]===t[3]}function F(f,t,l,i){const d=i??new n(4);return d[0]=f[0]+l*(t[0]-f[0]),d[1]=f[1]+l*(t[1]-f[1]),d[2]=f[2]+l*(t[2]-f[2]),d[3]=f[3]+l*(t[3]-f[3]),d}function Y(f,t,l,i){const d=i??new n(4);return d[0]=f[0]+l[0]*(t[0]-f[0]),d[1]=f[1]+l[1]*(t[1]-f[1]),d[2]=f[2]+l[2]*(t[2]-f[2]),d[3]=f[3]+l[3]*(t[3]-f[3]),d}function j(f,t,l){const i=l??new n(4);return i[0]=Math.max(f[0],t[0]),i[1]=Math.max(f[1],t[1]),i[2]=Math.max(f[2],t[2]),i[3]=Math.max(f[3],t[3]),i}function ee(f,t,l){const i=l??new n(4);return i[0]=Math.min(f[0],t[0]),i[1]=Math.min(f[1],t[1]),i[2]=Math.min(f[2],t[2]),i[3]=Math.min(f[3],t[3]),i}function N(f,t,l){const i=l??new n(4);return i[0]=f[0]*t,i[1]=f[1]*t,i[2]=f[2]*t,i[3]=f[3]*t,i}const J=N;function $(f,t,l){const i=l??new n(4);return i[0]=f[0]/t,i[1]=f[1]/t,i[2]=f[2]/t,i[3]=f[3]/t,i}function I(f,t){const l=t??new n(4);return l[0]=1/f[0],l[1]=1/f[1],l[2]=1/f[2],l[3]=1/f[3],l}const X=I;function ne(f,t){return f[0]*t[0]+f[1]*t[1]+f[2]*t[2]+f[3]*t[3]}function te(f){const t=f[0],l=f[1],i=f[2],d=f[3];return Math.sqrt(t*t+l*l+i*i+d*d)}const le=te;function ce(f){const t=f[0],l=f[1],i=f[2],d=f[3];return t*t+l*l+i*i+d*d}const ae=ce;function _e(f,t){const l=f[0]-t[0],i=f[1]-t[1],d=f[2]-t[2],g=f[3]-t[3];return Math.sqrt(l*l+i*i+d*d+g*g)}const M=_e;function de(f,t){const l=f[0]-t[0],i=f[1]-t[1],d=f[2]-t[2],g=f[3]-t[3];return l*l+i*i+d*d+g*g}const K=de;function C(f,t){const l=t??new n(4),i=f[0],d=f[1],g=f[2],w=f[3],x=Math.sqrt(i*i+d*d+g*g+w*w);return x>1e-5?(l[0]=i/x,l[1]=d/x,l[2]=g/x,l[3]=w/x):(l[0]=0,l[1]=0,l[2]=0,l[3]=0),l}function H(f,t){const l=t??new n(4);return l[0]=-f[0],l[1]=-f[1],l[2]=-f[2],l[3]=-f[3],l}function fe(f,t){const l=t??new n(4);return l[0]=f[0],l[1]=f[1],l[2]=f[2],l[3]=f[3],l}const xe=fe;function ie(f,t,l){const i=l??new n(4);return i[0]=f[0]*t[0],i[1]=f[1]*t[1],i[2]=f[2]*t[2],i[3]=f[3]*t[3],i}const ve=ie;function ge(f,t,l){const i=l??new n(4);return i[0]=f[0]/t[0],i[1]=f[1]/t[1],i[2]=f[2]/t[2],i[3]=f[3]/t[3],i}const we=ge;function me(f){const t=f??new n(4);return t[0]=0,t[1]=0,t[2]=0,t[3]=0,t}function Pe(f,t,l){const i=l??new n(4),d=f[0],g=f[1],w=f[2],x=f[3];return i[0]=t[0]*d+t[4]*g+t[8]*w+t[12]*x,i[1]=t[1]*d+t[5]*g+t[9]*w+t[13]*x,i[2]=t[2]*d+t[6]*g+t[10]*w+t[14]*x,i[3]=t[3]*d+t[7]*g+t[11]*w+t[15]*x,i}function se(f,t,l){const i=l??new n(4);return C(f,i),N(i,t,i)}function b(f,t,l){const i=l??new n(4);return te(f)>t?se(f,t,i):fe(f,i)}function T(f,t,l){const i=l??new n(4);return F(f,t,.5,i)}return{create:s,fromValues:h,set:m,ceil:v,floor:y,round:G,clamp:P,add:A,addScaled:D,subtract:L,sub:q,equalsApproximately:z,equals:W,lerp:F,lerpV:Y,max:j,min:ee,mulScalar:N,scale:J,divScalar:$,inverse:I,invert:X,dot:ne,length:te,len:le,lengthSq:ce,lenSq:ae,distance:_e,dist:M,distanceSq:de,distSq:K,normalize:C,negate:H,copy:fe,clone:xe,multiply:ie,mul:ve,divide:ge,div:we,zero:me,transformMat4:Pe,setLength:se,truncate:b,midpoint:T}}const Rt=new Map;function Gn(n){let s=Rt.get(n);return s||(s=En(n),Rt.set(n,s)),s}function St(n,s,h,m,v,y){return{mat3:Sn(n),mat4:Pn(s),quat:kn(h),vec2:en(m),vec3:mt(v),vec4:Gn(y)}}const{mat3:An,mat4:We,quat:ws,vec2:Ot,vec3:qe,vec4:vs}=St(Float32Array,Float32Array,Float32Array,Float32Array,Float32Array,Float32Array);St(Float64Array,Float64Array,Float64Array,Float64Array,Float64Array,Float64Array);St(wn,Array,Array,Array,Array,Array);const tn=64,wt=1,vt=2,Lt=4,It=512,Ft=1024,Ct=2048,Wt=4096,qt=8192,Mn=0,Ne=new ArrayBuffer(tn),he={canvas_size:new Uint32Array(Ne,0,2),accel_flags:new Uint32Array(Ne,8,1),feature_mode:new Uint32Array(Ne,12,1),gaussian_scaling:new Float32Array(Ne,16,1),sh_bias:new Float32Array(Ne,20,1),color_K:new Uint32Array(Ne,24,1),walltime:new Float32Array(Ne,28,1),clip_plane:new Float32Array(Ne,32,4),clip_intr:new Float32Array(Ne,48,4)};function Dn(n){he.canvas_size[0]=n.width>>>0,he.canvas_size[1]=n.height>>>0,he.accel_flags[0]=(n.accel_flags??wt|vt)>>>0,he.feature_mode[0]=(n.feature_mode??Mn)>>>0,he.gaussian_scaling[0]=n.gaussian_scaling??1,he.sh_bias[0]=n.sh_bias??.5,he.color_K[0]=(n.color_K??0)>>>0,he.walltime[0]=n.walltime??0}function Bt(n,s){n.queue.writeBuffer(s,0,Ne)}function $e(n,s,h){h&&n&&s&&Bt(n,s)}function ys(n,s,h,m,v=!0){he.canvas_size[0]=n>>>0,he.canvas_size[1]=s>>>0,$e(h??null,m??null,v)}function bs(n,s,h,m=!0){he.gaussian_scaling[0]=n,$e(s??null,h??null,m)}function Ss(n,s,h,m=!0){he.sh_bias[0]=n,$e(s??null,h??null,m)}function Bs(n,s,h,m=!0){he.color_K[0]=n>>>0,$e(s??null,h??null,m)}function Ps(n,s,h,m=!0){he.feature_mode[0]=n>>>0,$e(s??null,h??null,m)}function Ts(n,s,h,m,v=!0){n?(he.clip_plane.set(n),he.clip_intr.set(s)):(he.clip_plane.set([0,0,0,0]),he.clip_intr.set([0,0,0,0])),v&&h&&m&&Bt(h,m)}function zn(n){const s=new Float32Array(1),h=new Uint32Array(s.buffer);s[0]=n;const m=h[0],v=m>>>16&32768,y=(m>>>23&255)-127+15;return y<=0?v:y>=31?v|31744:v|y<<10|m>>>13&1023}function ks(n,s=.3,h,m,v=!0){let y=he.accel_flags[0]&65535&~qt;n&&(y=y|qt|zn(s)<<16),he.accel_flags[0]=y>>>0,$e(h??null,m??null,v)}function Un(n,s,h,m=!0){let v=he.accel_flags[0];n.oac!==void 0&&(v=n.oac?v|wt:v&~wt),n.spr!==void 0&&(v=n.spr?v|vt:v&~vt),n.bfc!==void 0&&(v=n.bfc?v|Lt:v&~Lt),n.hypLegacy!==void 0&&(v=n.hypLegacy?v|It:v&~It),n.centred!==void 0&&(v=n.centred?v|Wt:v&~Wt),n.raysplat!==void 0&&(v=n.raysplat?v|Ct:v&~Ct),n.legacyPos!==void 0&&(v=n.legacyPos?v|Ft:v&~Ft),he.accel_flags[0]=v>>>0,$e(s??null,h??null,m)}const Nt=16384,$t=32768;function Rn(n,s,h,m=!0){let v=he.accel_flags[0];v=n?v&~$t:v|$t,he.accel_flags[0]=v>>>0,$e(s??null,h??null,m)}function Es(n,s,h,m=!0){let v=he.accel_flags[0];v=n?v|Nt:v&~Nt,he.accel_flags[0]=v>>>0,$e(s??null,h??null,m)}function Gs(n,s,h,m=!0){const v=n>0?Math.max(1,Math.min(63,Math.round(n*8))):0;let y=he.accel_flags[0];y=y&-505|v<<3,he.accel_flags[0]=y>>>0,$e(s??null,h??null,m)}const Qe=(()=>{try{return new URLSearchParams(window.location.search).get("lowmem")==="1"}catch{return!1}})(),On=/insufficient memory|out ?of ?memory|OutOfMemory|kIOGPUCommandBufferCallbackErrorOutOfMemory/i;let Kt=!1,Ln=!1;const nn="halloumi.gpuLossAttempts",In=18e4,ut=4,Vt=[2e3,4e3,6e3,8e3],Fn=2;function sn(){try{return new URLSearchParams(window.location.search).get("bundle")??window.location.pathname}catch{return""}}function Cn(){try{const n=JSON.parse(sessionStorage.getItem(nn)??"null");if(n&&n.key===sn()&&Date.now()-n.t<In)return n.n|0}catch{}return 0}function Wn(n){try{sessionStorage.setItem(nn,JSON.stringify({key:sn(),n,t:Date.now()}))}catch{}}function xt(n,s){const h=document.createElement("div");Object.assign(h.style,{position:"fixed",inset:"0",display:"flex",flexDirection:"column",gap:"14px",alignItems:"center",justifyContent:"center",zIndex:"10000",color:"#eee",background:"rgba(10,10,10,0.92)",font:"15px system-ui, sans-serif",padding:"24px",textAlign:"center"});const m=document.createElement("div");if(m.textContent=n,m.style.whiteSpace="pre-wrap",m.style.maxWidth="900px",h.appendChild(m),s){const v=document.createElement("button");v.textContent="Reload",Object.assign(v.style,{font:"600 14px system-ui, sans-serif",padding:"8px 18px",borderRadius:"6px",border:"1px solid #f0b060",background:"#222",color:"#f0b060",cursor:"pointer"}),v.onclick=()=>window.location.reload(),h.appendChild(v)}document.body.appendChild(h)}function rn(n,s){if(Kt)return;Kt=!0,Ln=!0,console.error(`[gpu-loss] ${n} lost: ${s}`);const h=On.test(s),m=Cn();if(m<ut){Wn(m+1);const v=new URL(window.location.href),y=h&&(Qe||m>=Fn);y&&v.searchParams.set("lowmem","1");const G=Vt[Math.min(m,Vt.length-1)],P=h?Qe?`GPU memory was not available (attempt ${m+1} of ${ut})`:"The GPU ran out of memory":"The GPU device was lost",A=y&&!Qe?"reloading the viewer in low-memory mode":"reloading the viewer",D=G>=1e3?` in ${(G/1e3).toFixed(1)} s`:"";xt(`${P} — ${A}${D}…`,!1),console.warn(`[gpu-loss] auto-reload ${m+1}/${ut} in ${G} ms${y?" (lowmem)":""}`),setTimeout(()=>window.location.replace(v.toString()),G)}else xt(h?`The GPU ran out of memory ${ut} times in a row, even in low-memory mode. This Mac shares its RAM with the GPU: close other tabs / apps (or end the browser’s "GPU Process" in its Task Manager) and reload.

Driver message (${n}): ${s.slice(0,400)}`:`The GPU device was lost again (${n}: ${s}). Reload to try once more.`,!0)}function As(n){n.lost.then(h=>{h.reason!=="destroyed"&&rn("webgpu",`${h.reason}: ${h.message}`)});let s=0;n.addEventListener("uncapturederror",h=>{var m;s++<5&&console.error("[webgpu] uncaptured error:",((m=h==null?void 0:h.error)==null?void 0:m.message)??h)})}function Ms(n){n.addEventListener("webglcontextlost",s=>{s.preventDefault(),!an&&rn("webgl","webglcontextlost")},!1)}let an=!1;function Ds(n){window.addEventListener("pagehide",()=>{an=!0;try{n()}catch(s){console.warn("[gpu-loss] release on pagehide failed:",s)}}),window.addEventListener("pageshow",s=>{s.persisted&&location.reload()})}const Zt=document.querySelector("#log");let Le=null,Je=null;function on(){if(Le)return Le;Le=document.createElement("div"),Le.className="ply-spinner-overlay";const n=document.createElement("div");return n.className="ply-spinner",Le.appendChild(n),Je=document.createElement("div"),Je.className="ply-spinner-label",Le.appendChild(Je),Le.style.display="none",document.body.appendChild(Le),Le}function ln(n){on(),Je&&n&&(Je.textContent=n),Le&&(Le.style.opacity="1",Le.style.display="flex")}function dt(n){on(),Je&&(Je.textContent=n)}function cn(){if(!Le)return;const n=Le;n.style.opacity="0",setTimeout(()=>{n.style.opacity==="0"&&(n.style.display="none")},220)}function un(n,s){if(!Zt)return;const h=document.createElement("p");h.innerText=n,s&&Object.assign(h.style,s),Zt.appendChild(h)}async function ye(n){console.log(n),un(n)}async function qn(n){console.error(n),un(n,{color:"red",backgroundColor:"rgba(255, 0, 0, 0.1)"})}let dn;function fn(){dn=performance.now()}function Ht(n){const s=performance.now()-dn;ye(`⏱️ ${n} Time: ${s.toFixed(0)} ms`)}function zs(n,s){if(!n)throw new Error(s&&(typeof s=="string"?s:s()))}function Ve(n){return n+3&-4}const Nn=2,$n=3,Kn=5,Vn=6,et=7,ht=8,tt=9,nt=10,Zn=11,Hn=12,Yn=13,jn=14;function Us(n){const s=new TextDecoder("ascii"),h=s.decode(new Uint8Array(n,0,4));if(h!=="NAT2")throw new Error(`NAT2 bad magic: '${h}'`);if(n.byteLength<4+64)throw new Error(`NAT2 truncated (${n.byteLength} bytes < 4 + 64)`);const m=new DataView(n),v=4,y=m.getUint32(v+0,!0),G=m.getUint32(v+4,!0),P=m.getUint32(v+8,!0),A=m.getUint32(v+12,!0),D=m.getUint32(v+16,!0),L=m.getFloat32(v+20,!0),q=m.getUint32(v+24,!0),z=m.getUint32(v+28,!0),W=z===Yn||z===jn,F=W?z-2:z,Y=m.getFloat32(v+32,!0),j=m.getFloat32(v+36,!0),ee=m.getFloat32(v+40,!0),N=m.getUint32(v+44,!0),J=m.getFloat32(v+48,!0),$=m.getFloat32(v+52,!0),I=m.getUint32(v+56,!0),X=m.getUint32(v+60,!0),ne=F===tt||F===nt,te=ne?X:0,le=ne?0:X&255,ce=ne?0:X>>8&255,ae=le>0?le:1;if(F===Kn||F===Vn)throw new Error(`NAT2: paired-RVQ format=${F} is retired 2026-07-23; re-bake with typeD (--bc7-codebook)`);const _e=F===tt||F===nt;if(F!==Nn&&F!==$n&&F!==Zn&&F!==Hn&&F!==et&&F!==ht&&!_e)throw new Error(`NAT2: Halloumi-WS supports BC7 (2), ASTC 4x4 (3), BC7-codebook (7), ASTC-codebook (8), probe-BC7 (9) or probe-ASTC (10); got format=${F}`);if(y%4!==0||N%4!==0)throw new Error(`NAT2 block-format dims must be 4-aligned: width=${y} layer_h=${N}`);let M=v+64;const de=(I+1)*4,K=new Uint32Array(n.slice(M,M+de));M+=de;let C;if(ae>1){const se=(ae+1)*4;if(M+se>n.byteLength)throw new Error(`NAT2 truncated at column_cuts (need ${se} from ${M})`);C=new Uint32Array(n.slice(M,M+se)),M+=se}else C=new Uint32Array([0,y]);let H=0;for(let se=0;se<ae;se++){const b=C[se+1]-C[se];b>H&&(H=b)}if(_e){const se=te&2?21:te&1?7:6,b=D*se*4;if(M+b>n.byteLength)throw new Error(`NAT2 truncated at probes: need ${b} more bytes from offset ${M}, have ${n.byteLength-M}`);const T=new Float32Array(n.slice(M,M+b));M+=b;const f=Math.max(1,te>>8&255),t=[];let l=0;for(let x=0,e=y,u=N;x<f;x++,e>>=1,u>>=1){const a=Math.max(1,e>>2)*Math.max(1,u>>2)*16;t.push(a),l+=a}const i=n.byteLength-M;if(i<l)throw new Error(`NAT2 probe atlas truncated: need ${l} bytes for ${y}x${N} x${f} mips, have ${i}`);const d=[];let g=M;for(const x of t)d.push(new Uint8Array(n.slice(g,g+x))),g+=x;const w=d[0];return{width:y,height:G,channels:P,kernel_type:A,num_rects:D,uv_extent:L,sb_number:q,format:F,sh_bias:Y,res_bias:j,compact_mult:ee,layer_h:N,atlas_scale:J,atlas_offset:$,n_layers:I,n_cols:ae,layer_cuts:K,column_cuts:C,slice_width:H,rects_expanded:T,atlas_bytes:w,mip_bytes:d,probe_mode:te&2?3:te&1?2:1}}const fe=D*4*4;if(M+fe>n.byteLength)throw new Error(`NAT2 truncated at rects: need ${fe} more bytes from offset ${M}, have ${n.byteLength-M}`);const xe=new Float32Array(n.slice(M,M+fe));M+=fe;const ie=new Float32Array(D*5);for(let se=0;se<D;se++){const b=xe[se*4+0],T=xe[se*4+1],f=xe[se*4+2],t=xe[se*4+3];let l=0;for(let x=1;x<=I&&K[x]<=T;x++)l=x;let i=0;for(let x=1;x<=ae&&C[x]<=b;x++)i=x;const d=T-K[l],g=b-C[i],w=i*I+l;ie[se*5+0]=g,ie[se*5+1]=d,ie[se*5+2]=f,ie[se*5+3]=t,ie[se*5+4]=w}let ve,ge;const we=ae,Pe=y/4*16;if(F===et||F===ht||W){if(M+24>n.byteLength)throw new Error("NAT2 truncated at typeD sub-header");const se=F===et||W?"BCCB":"ACCB",b=s.decode(new Uint8Array(n,M,4));if(b!==se)throw new Error(`NAT2 typeD bad sub-magic: expected '${se}' got '${b}'`);const T=m.getUint32(M+4,!0),f=m.getUint32(M+8,!0),t=m.getUint32(M+12,!0),l=m.getUint32(M+16,!0),i=m.getUint32(M+20,!0);if(T!==1)throw new Error(`NAT2 BCCB unsupported version ${T}`);if(t!==G/4||l!==y/4||i!==t*l)throw new Error(`NAT2 BCCB block grid mismatch: header ${y}×${G}, sub-header ${l}×${t} (${i} blocks)`);M+=24;const d=f*16;if(M+d>n.byteLength)throw new Error(`NAT2 BCCB truncated at codebook (need ${d}, have ${n.byteLength-M})`);const g=new Uint8Array(n,M,d);M+=d;const w=i*2;if(M+w>n.byteLength)throw new Error(`NAT2 BCCB truncated at indices (need ${w}, have ${n.byteLength-M})`);const x=new Uint16Array(n.slice(M,M+w));M+=w;const e=new Uint8Array(i*16);for(let u=0;u<i;u++){const a=x[u]*16;e.set(g.subarray(a,a+16),u*16)}if(ve=e,ce>1){ge=[e];for(let u=1;u<ce;u++){if(M+24>n.byteLength)throw new Error(`NAT2 truncated at mip ${u} sub-header`);const a=s.decode(new Uint8Array(n,M,4));if(a!==se)throw new Error(`NAT2 mip ${u}: bad sub-magic '${a}'`);const o=m.getUint32(M+8,!0),r=m.getUint32(M+16,!0),c=m.getUint32(M+20,!0);if(r!==u)throw new Error(`NAT2 mip section order: expected level ${u}, got ${r}`);M+=24;let _=0;for(let k=0;k<we;k++)for(let O=0;O<I;O++){const U=yt(u,C[k+1]-C[k],K[O+1]-K[O],H,N);_+=(U.cw>>2)*(U.ch>>2)}if(_!==c)throw new Error(`NAT2 mip ${u}: ${c} blocks, loader expects ${_}`);if(M+o*16+c*2>n.byteLength)throw new Error(`NAT2 truncated in mip ${u}`);const p=new Uint8Array(n,M,o*16);M+=o*16;const B=new Uint16Array(n.slice(M,M+c*2));M+=c*2;const E=new Uint8Array(c*16);for(let k=0;k<c;k++){const O=B[k]*16;E.set(p.subarray(O,O+16),k*16)}ge.push(E)}}}else{let se=0;for(let b=0;b<I;b++){const T=K[b+1]-K[b];if(T%4!==0)throw new Error(`NAT2 BC7 layer ${b} rows ${T} not 4-aligned`);se+=T/4*Pe}if(M+se>n.byteLength)throw new Error(`NAT2 truncated at atlas payload: need ${se} more bytes from offset ${M}, have ${n.byteLength-M}`);if(ve=new Uint8Array(n.slice(M,M+se)),M+=se,ce>1&&!ne){ge=[ve];for(let b=1;b<ce;b++){let T=0;for(let f=0;f<ae;f++)for(let t=0;t<I;t++){const l=yt(b,C[f+1]-C[f],K[t+1]-K[t],H,N);T+=l.cw/4*(l.ch/4)*16}if(M+T>n.byteLength)throw new Error(`NAT2 raw mip ${b}: truncated (need ${T} B)`);ge.push(new Uint8Array(n.slice(M,M+T))),M+=T}}}return{width:y,height:G,channels:P,kernel_type:A,num_rects:D,uv_extent:L,sb_number:q,format:F,sh_bias:Y,res_bias:j,compact_mult:ee,layer_h:N,atlas_scale:J,atlas_offset:$,n_layers:I,n_cols:ae,layer_cuts:K,column_cuts:C,slice_width:H,rects_expanded:ie,atlas_bytes:ve,...ge?{mip_bytes:ge}:{}}}function yt(n,s,h,m,v){const y=P=>P+3>>2<<2,G=1<<n;return{cw:Math.min(y(Math.max(1,m>>n)),y(Math.ceil(s/G))),ch:Math.min(y(Math.max(1,v>>n)),y(Math.ceil(h/G)))}}const Jn=32;async function Rs(n,s,h){if(s.format===5||s.format===6)throw new Error(`paired-RVQ format=${s.format} is retired; re-bake with typeD (--bc7-codebook)`);let m,v,y,G,P,A;if(s.format===2||s.format===et||s.format===tt){if(!n.features.has("texture-compression-bc"))return ye(`⚠️  bundle is BC7 (format=${s.format}) but texture-compression-bc not supported — atlas disabled`),null;A=s.format===tt?"BC7 atlas (proberes: shared probe texture)":s.format===et?"BC7 atlas (typeD: codebook gather)":"BC7 atlas",{texture:m,view:v,sampler:y,samplerAniso:G,samplerTri:P}=await bt(n,s,"bc7-rgba-unorm",A)}else if(s.format===3||s.format===ht||s.format===nt){if(!n.features.has("texture-compression-astc"))return ye(`⚠️  bundle is ASTC 4x4 (format=${s.format}) but texture-compression-astc not supported — atlas disabled`),null;A=s.format===nt?"ASTC 4x4 atlas (proberes: shared probe texture)":s.format===ht?"ASTC 4x4 atlas (typeD-ASTC: codebook gather)":"ASTC 4x4 atlas",{texture:m,view:v,sampler:y,samplerAniso:G,samplerTri:P}=await bt(n,s,"astc-4x4-unorm",A)}else return ye(`⚠️  unsupported atlas format ${s.format} — atlas disabled`),null;const{rects_expanded:D}=s,L=n.createBuffer({label:"atlas rects (5-stride)",size:Ve(D.byteLength),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});n.queue.writeBuffer(L,0,D);const q=n.createBuffer({label:"tex_params",size:48,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return pt(n,q,s,h),{texture:m,view:v,sampler:y,samplerAniso:G,samplerTri:P,rectsBuffer:L,texParamsBuffer:q,meta:s}}async function Os(n,s,h){if(s.format!==11&&s.format!==12)return ye(`⚠️  ?slope= file has format ${s.format}, expected 11 (BC5) or 12 (P)`),null;if(!n.features.has("texture-compression-bc"))return ye("⚠️  slope sidecar needs texture-compression-bc — disabled"),null;if(h&&(h.width!==s.width||h.layer_h!==s.layer_h||h.n_layers!==s.n_layers||h.n_cols!==s.n_cols||h.num_rects!==s.num_rects))return ye(`⚠️  slope sidecar layout ${s.width}x${s.layer_h}x${s.n_layers} does not match the atlas ${h.width}x${h.layer_h}x${h.n_layers} — disabled`),null;const m=s.atlas_bytes.byteLength/1048576,{view:v}=await bt(n,s,s.format===11?"bc5-rg-unorm":"bc7-rgba-unorm",s.format===11?"slope BC5":"slope P (BC7 alpha)");return{view:v,kind:s.format===11?"bc5":"p",scaleU:s.atlas_scale,offU:s.atlas_offset,scaleV:s.sh_bias,offV:s.res_bias,mb:m}}const Yt=48*1048576;async function bt(n,s,h,m){let v=0;const y=async()=>{n.queue.submit([]),await n.queue.onSubmittedWorkDone(),v=0},G=async M=>{v+=M,v>=Yt&&await y()},{width:P,layer_h:A,n_layers:D,n_cols:L,layer_cuts:q,column_cuts:z,slice_width:W,atlas_bytes:F}=s,j=P/4*16,ee=n.limits.maxTextureDimension2D;if(A>ee||W>ee)throw new Error(`⚠️  atlas slice dims ${W}x${A} exceed maxTextureDimension2D=${ee}. Re-bake with smaller LAYER_H or pack with column-aware atlas widths.`);const N=L*D;if(N>n.limits.maxTextureArrayLayers)throw new Error(`⚠️  ${L} cols × ${D} layers = ${N} slices > maxTextureArrayLayers=${n.limits.maxTextureArrayLayers}.`);const J=s.mip_bytes??[F],$=Qe?J.slice(0,1):J,I=$.length;Qe&&J.length>1&&console.log(`[atlas] lowmem: skipping ${J.length-1} mip level(s)`);const X=n.createTexture({label:m,size:{width:W,height:A,depthOrArrayLayers:N},mipLevelCount:I,sampleCount:1,dimension:"2d",format:h,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST});for(let M=0;M<L;M++){const de=z[M]/4,K=(z[M+1]-z[M])/4;for(let C=0;C<D;C++){const H=q[C]/4,fe=(q[C+1]-q[C])/4,xe=M*D+C,ie=H*j+de*16;n.queue.writeTexture({texture:X,mipLevel:0,origin:{x:0,y:0,z:xe},aspect:"all"},F,{offset:ie,bytesPerRow:j,rowsPerImage:fe},{width:K*4,height:fe*4,depthOrArrayLayers:1}),await G(K*fe*16)}}const ne=s.format===tt||s.format===nt;for(let M=1;M<I&&!ne;M++){let de=0;for(let K=0;K<L;K++)for(let C=0;C<D;C++){const{cw:H,ch:fe}=yt(M,z[K+1]-z[K],q[C+1]-q[C],W,A);n.queue.writeTexture({texture:X,mipLevel:M,origin:{x:0,y:0,z:K*D+C},aspect:"all"},$[M],{offset:de,bytesPerRow:(H>>2)*16,rowsPerImage:fe>>2},{width:H,height:fe,depthOrArrayLayers:1}),de+=(H>>2)*(fe>>2)*16,await G((H>>2)*(fe>>2)*16)}}for(let M=1;M<I&&ne;M++){const de=Math.max(1,W>>M),K=Math.max(1,A>>M);n.queue.writeTexture({texture:X,mipLevel:M,origin:{x:0,y:0,z:0},aspect:"all"},$[M],{offset:0,bytesPerRow:Math.max(1,de>>2)*16,rowsPerImage:Math.max(1,K>>2)},{width:de,height:K,depthOrArrayLayers:1}),await G($[M].byteLength)}I>1&&console.log(`[atlas] ${I} mip levels uploaded (${ne?"trilinear":"per-surfel integer level"})`),await y();const te=J.reduce((M,de)=>M+de.byteLength,0)/1048576;s.atlas_bytes=new Uint8Array(0),s.mip_bytes&&(s.mip_bytes=J.map(()=>new Uint8Array(0))),console.log(`[atlas] ${m}: ${te.toFixed(0)} MB uploaded in ≤${Yt/1048576} MB chunks; CPU copy released`);const le=X.createView({label:`${m} view`,dimension:"2d-array"}),ce=n.createSampler({label:`${m} sampler`,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"linear",minFilter:"linear",mipmapFilter:I>1&&ne?"linear":"nearest"}),ae=n.createSampler({label:`${m} sampler (aniso 16x)`,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:16}),_e=n.createSampler({label:`${m} sampler (trilinear)`,addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge",magFilter:"linear",minFilter:"linear",mipmapFilter:"linear",maxAnisotropy:1});return{texture:X,view:le,sampler:ce,samplerAniso:ae,samplerTri:_e}}function pt(n,s,h,m,v=1){var D;const y=new ArrayBuffer(32),G=new Uint32Array(y),P=new Float32Array(y);G[0]=m?1:0,P[1]=h.atlas_scale,P[2]=h.atlas_offset,P[3]=h.res_bias,G[4]=h.probe_mode?h.probe_mode|0:0,G[5]=h.width|0;const A=(((D=h.mip_bytes)==null?void 0:D.length)??1)>1;G[6]=v===2?2:v===3&&A?3:A&&v!==0?1:0,P[7]=h.uv_extent,n.queue.writeBuffer(s,0,y)}async function Ls(n,s){ye(`loading ply file from File... : ${n.name}`),ln("downloading PLY...");const h=await n.arrayBuffer();try{return await hn(h,s)}finally{cn()}}async function Is(n,s){ye(`loading ply file from URL... : ${n}`),ln("downloading PLY...");try{fn();const h=new URL(n,self.location.href).href;return await hn({url:h},s)}finally{cn()}}function pn(n){return new Promise((s,h)=>{const m=new Worker(new URL(""+new URL("ply-worker-70df72a6.js",import.meta.url).href,self.location),{type:"module"});m.onmessage=v=>{const y=v.data;if((y==null?void 0:y.type)==="error"){qn(`PLY worker error: ${y.message??"unknown error"}`),m.terminate(),h(new Error(y.message??"Worker error"));return}else if((y==null?void 0:y.type)==="download_progress"){const G=y.totalBytes,P=y.loadedBytes/(1024*1024),A=G?G/(1024*1024):void 0,D=(y.speedBps??0)/(1024*1024),L=G?Math.min(99,Math.floor(y.loadedBytes/G*100)):void 0,q=A?`total ${A.toFixed(1)} MB`:"total -- MB",z=A&&L!==void 0?`${P.toFixed(1)} MB downloaded (${L}%)`:`${P.toFixed(1)} MB downloaded`,W=`${D.toFixed(2)} MB/s`;dt(`downloading PLY ...
${q}, ${z}
${W}`);return}else if((y==null?void 0:y.type)==="fetched"){ye(`💾 Fetched (${y.byteLength} bytes)`),Ht("Download"),dt("parsing PLY..."),fn();return}else if((y==null?void 0:y.type)==="parse_progress"){const G=y.total??0,P=y.read??0,A=G>0?Math.floor(P/G*100):0;dt(`parsing PLY ...
${P}/${G} surfels (${A}%)`);return}else(y==null?void 0:y.type)==="done"&&(m.terminate(),Ht("Parse"),s(y))},m.onerror=v=>{m.terminate(),h(v)},n instanceof ArrayBuffer?(dt("parsing PLY..."),m.postMessage({type:"start",plyBuffer:n},[n])):m.postMessage({type:"start_url",url:n.url})})}async function Fs(n){var h,m,v,y,G,P,A,D,L,q,z,W;const s=await pn(await n.arrayBuffer());return{num_points:s.num_points,K:s.K,feature_mode:s.feature_mode??0,sh_bias:s.sh_bias,kernel_type:s.kernel_type,surfel_data:new Float32Array(s.surfelBuffer),sv_params:new Float32Array(s.svParamsBuffer),bbox:s.bbox??{min:[-1,-1,-1],max:[1,1,1]},centroid:s.centroid??[((((m=(h=s.bbox)==null?void 0:h.min)==null?void 0:m[0])??-1)+(((y=(v=s.bbox)==null?void 0:v.max)==null?void 0:y[0])??1))/2,((((P=(G=s.bbox)==null?void 0:G.min)==null?void 0:P[1])??-1)+(((D=(A=s.bbox)==null?void 0:A.max)==null?void 0:D[1])??1))/2,((((q=(L=s.bbox)==null?void 0:L.min)==null?void 0:q[2])??-1)+(((W=(z=s.bbox)==null?void 0:z.max)==null?void 0:W[2])??1))/2]}}async function hn(n,s){var F,Y,j,ee,N,J,$,I,X,ne,te,le;const h=await pn(n),m=h.num_points,v=h.K,y=h.feature_mode??0,G=h.sh_bias,P=h.kernel_type,A=h.surfelBuffer,D=h.svParamsBuffer,L=y===2?"NASG":y===1?"SB":"SV";ye(`🪐 Total surfels: ${m}, mode=${L}, K=${v}, sh_bias=${G}, kernel_type=${P}`);const q=s.createBuffer({label:"surfel input buffer",size:Ve(m*Jn),usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.STORAGE});s.queue.writeBuffer(q,0,A);const z=D.byteLength>0?D.byteLength:16,W=s.createBuffer({label:`color_params buffer (${L})`,size:Ve(z),usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.STORAGE});return D.byteLength>0&&s.queue.writeBuffer(W,0,D),{num_points:m,K:v,feature_mode:y,sh_bias:G,kernel_type:P,surfel_buffer:q,surfel_data:new Float32Array(A),sv_params_buffer:W,bbox:h.bbox??{min:[-1,-1,-1],max:[1,1,1]},centroid:h.centroid??[((((Y=(F=h.bbox)==null?void 0:F.min)==null?void 0:Y[0])??-1)+(((ee=(j=h.bbox)==null?void 0:j.max)==null?void 0:ee[0])??1))/2,((((J=(N=h.bbox)==null?void 0:N.min)==null?void 0:J[1])??-1)+(((I=($=h.bbox)==null?void 0:$.max)==null?void 0:I[1])??1))/2,((((ne=(X=h.bbox)==null?void 0:X.min)==null?void 0:ne[2])??-1)+(((le=(te=h.bbox)==null?void 0:te.max)==null?void 0:le[2])??1))/2]}}const Xn=`// 2DGS preprocess — per-alive-Gauss view-dependent color eval.
//
// Cull writes a compacted alive list with per-Gauss metadata into Splat2DGS
// + SHSolver buffers; this stage runs only over alive Gausses (indirect-
// dispatched), evaluates the per-Gauss color from EITHER:
//
//   feature_mode = 0 (SV): Spherical Voronoi softmax over K sites with
//      per-site colors and per-site τ scalars. Result per-Gauss is
//      \`max(0, Σ_k W_k·color_k + sh_bias)\`. Mirrors nest's
//      \`eval_voronoi_sv_feat\`.
//
//   feature_mode = 1 (SB): SH degree-3 base color plus K spherical-beta
//      directional lobes. Result per-Gauss is
//      \`max(0, eval_sh(view_dir, coefs) + sh_bias) + eval_sb(view_dir, lobes)\`.
//      Matches diff_surfel_bake_render's preprocessCUDA: SH is clamped first
//      (the inner ReLU), the SB sum is added unclamped on top, and the
//      fragment shader applies the outer \`max(0, color + atlas + res_bias)\`.
//
// In both modes the per-Gauss RGB is packed as f16 into Splat2DGS.color_*.
// The render fragment shader reads from there and never re-evaluates color —
// SV/SB eval is per-Gauss, not per-pixel, mirroring the CUDA path's design.

struct GeneralInfo {
  keys_size  : u32,
  dispatch_x : u32, dispatch_y : u32, dispatch_z : u32,
  l0_x : u32, l0_y : u32, l0_z : u32, l0_t : u32,
  l1_x : u32, l1_y : u32, l1_z : u32, l1_t : u32,
};

const WG_SIZE : u32 = 256u;

struct CameraUniforms {
  view     : mat4x4<f32>,
  view_inv : mat4x4<f32>,
  proj     : mat4x4<f32>,
  proj_inv : mat4x4<f32>,
  viewport : vec2<f32>,
  focal    : vec2<f32>,
};

// 32-byte RenderSettings (matches render-settings.ts canonical layout).
//   0  vec2<u32> canvas_size
//   8  u32       accel_flags    (consumed by surfel_cull; unused here)
//   12 u32       feature_mode   (0 = SV, 1 = SB, 2 = NASG)
//   16 f32       gaussian_scaling
//   20 f32       sh_bias
//   24 u32       color_K        (K — sites for SV, lobes for SB)
//   28 f32       walltime
struct RenderSettings {
  canvas_size      : vec2<u32>,
  accel_flags      : u32,
  feature_mode     : u32,
  gaussian_scaling : f32,
  sh_bias          : f32,
  color_K          : u32,
  walltime         : f32,
  // --xclip (2026-11-04): exact half-space clip, camera space. clip_plane = (a,b,c,d) with the
  // fragment REMOVED where a*x+b*y+c*z+d > 0 at its ray-surfel hit (kept half n.x+d <= 0, the
  // nest-splatting Camera.clip_plane convention, transformed per frame by the host).
  // clip_intr = (fx, fy, cx, cy) in render-target pixels; clip_intr.x == 0 => clip off.
  clip_plane       : vec4<f32>,
  clip_intr        : vec4<f32>,
};

// Splat2DGS — MUST match surfel_cull.wgsl + render_2dgs.wgsl + host TS
// (C_SIZE_2D_SPLAT = 96 in gaussian-renderer.ts).  Fields uv_base_*,
// uv_scale_*, layer are the atlas-UV precompute added 2026-07-23: this
// preprocess pass fills them so the fragment shader can do a single
// \`uv = uv_base + s * uv_scale\` mad + texture sample (see file header of
// render_2dgs.wgsl).
struct Splat2DGS {
  tu_x : f32, tu_y : f32, tu_z : f32,
  tv_x : f32, tv_y : f32, tv_z : f32,
  tw_x : f32, tw_y : f32, tw_z : f32,
  opacity      : f32,
  pos          : u32,   // 2× i16 snorm center_pix/8192 (¼-px fixed point; cull packs, render unpacks)
  extent       : u32,
  color_rg     : u32,
  color_b_shape: u32,
  gauss_id     : u32,
  depth_u      : f32,
  depth_v      : f32,
  depth_center : f32,
  uv_base_x    : f32,
  uv_base_y    : f32,
  uv_scale_x   : f32,
  uv_scale_y   : f32,
  layer        : u32,
  _pad         : u32,
};

struct SHSolver {
  dir_xy        : u32,
  dir_z_opacity : u32,
  idx           : u32,
};

// AtlasParams — same layout as gaussian-renderer.ts writes for this pass.
// Everything is a per-frame uniform; \`atlas_width\` and \`atlas_layer_h\` are
// zero when the bundle has no atlas (or user disabled it), which causes this
// pass to skip writing the UV-precomp fields (fragment shader gate will
// short-circuit via TexParams.atlas_enabled).
struct AtlasParams {
  atlas_width   : u32,      // texture_2d_array width in texels; 0 = no atlas
  atlas_layer_h : u32,      // per-layer height in texels
  uv_extent     : f32,      // surfel-uv cutoff used at bake time (≈ 4.0)
  // 0 = baked: atlas_rects is stride 5 (u0, v0, w, h, layer), diagonal affine.
  // 1 = proberes: atlas_rects is stride 6 (A00, A01, A10, A11, t0, t1),
  //     ALREADY divided by tex_res by the exporter, so we pass it straight
  //     through with no arithmetic. Single-layer texture, layer always 0.
  // 2 = proberes+WSR: stride 7 — same 6 affine floats + per-surfel occlusion
  //     (read by fs_wsr in the render pass, not here).
  probe_mode    : u32,
  // Baked atlases exported with --mips: number of levels (1 = level 0 only / mips toggled off).
  mip_count     : u32,
  // Levels subtracted from the per-surfel choice (0 = round(log2 texels/pixel)). The finetune
  // optimised the texels for level-0 point sampling, so full prefiltering loses detail the
  // model relies on; a bias keeps level 0 until a surfel is minified by 2^(bias+0.5) or more.
  lod_bias      : f32,
  // 1 = anisotropic fetch (render mip_mode 2): the per-surfel slot carries the tile's LEVEL CAP instead of a level.
  aniso         : u32,
  _p2 : u32,
};

@group(0) @binding(0) var<uniform> camera          : CameraUniforms;
@group(0) @binding(1) var<uniform> render_settings : RenderSettings;

@group(1) @binding(0) var<storage, read>       sort_infos : GeneralInfo;
@group(1) @binding(1) var<storage, read>       sh_solvers : array<SHSolver>;
@group(1) @binding(2) var<storage, read_write> splats_2d  : array<Splat2DGS>;
@group(1) @binding(3) var<storage, read>       color_params : array<f32>;

// Atlas rects laid out as fp32 [N, 5] rows: (u0, v0, w_span, h_span, layer).
// Same buffer the fragment shader used to fetch per-pixel; now consumed here
// once per alive Gauss.
@group(1) @binding(4) var<storage, read>       atlas_rects : array<f32>;
@group(1) @binding(5) var<uniform>             atlas_params : AtlasParams;
// Surfel records (8 × u32 each; x,y,z are the first three f32). Read only by the NASG path,
// which needs the view direction in f32: the SHSolver copy is f16-packed, and sharp Gabor
// lobes (k up to 40) turned that quantisation into colour errors up to ~1.0.
@group(1) @binding(6) var<storage, read>       surfels_raw  : array<f32>;
//#if PACKED
// 64 B per alive slot: the fragment record the PACKED render variant reads instead of Splat2DGS
// (layout in render_2dgs.wgsl unpack_packed).
@group(1) @binding(7) var<storage, read_write> splats_frag  : array<vec4<u32>>;
//#endif

// =============================================================================
// SV evaluation — feature_mode == 0
// Layout per Gauss (stride K*7): K sites (3 ea) + K colors (3 ea) + K taus (1 ea).
// =============================================================================
fn eval_sv(gauss_id: u32, view_dir: vec3<f32>, K: u32, sh_bias: f32) -> vec3<f32> {
    if K == 0u { return vec3<f32>(0.0); }
    let stride    = K * 7u;
    let base      = gauss_id * stride;
    let sites_ofs = base;
    let cols_ofs  = base + K * 3u;
    let taus_ofs  = base + K * 6u;

    var logits : array<f32, 8>;     // K ≤ 8 supported.
    var lmax   = -3.4e38;
    for (var k = 0u; k < K; k = k + 1u) {
        let s = vec3<f32>(
            color_params[sites_ofs + k * 3u + 0u],
            color_params[sites_ofs + k * 3u + 1u],
            color_params[sites_ofs + k * 3u + 2u],
        );
        let s_unit = s * inverseSqrt(max(dot(s, s), 1e-20));
        let tau    = exp(color_params[taus_ofs + k]);
        let d      = s_unit - view_dir;
        let dist   = sqrt(max(dot(d, d), 0.0));
        let lg     = -tau * dist;
        logits[k]  = lg;
        if lg > lmax { lmax = lg; }
    }

    var w_sum = 0.0;
    var feat  = vec3<f32>(0.0);
    for (var k = 0u; k < K; k = k + 1u) {
        let w = exp(logits[k] - lmax);
        w_sum = w_sum + w;
        let c = vec3<f32>(
            color_params[cols_ofs + k * 3u + 0u],
            color_params[cols_ofs + k * 3u + 1u],
            color_params[cols_ofs + k * 3u + 2u],
        );
        feat = feat + w * c;
    }
    feat = feat / max(w_sum, 1e-20);
    return max(vec3<f32>(0.0), feat + vec3<f32>(sh_bias));
}

// =============================================================================
// SH-DC evaluation — used in SB mode.
//
// nest-splatting freezes f_rest_* (degrees 1–3) at zero during \`--feature
// beta\` training (gaussian_model.py:824), so we evaluate ONLY the DC term:
//   color = SH_C0 · (dc_r, dc_g, dc_b)
// The SB lobes carry the entire view-dependent contribution; the atlas
// residual carries the spatial high-frequency detail.
//
// Per-Gauss buffer base = gauss_id * (3 + K*6); DC at offsets 0..2,
// SB lobes start at offset 3.
// =============================================================================
const SH_C0 : f32 = 0.28209479177387814;

fn eval_sh_dc(coef_base: u32) -> vec3<f32> {
    return SH_C0 * vec3<f32>(
        color_params[coef_base + 0u],
        color_params[coef_base + 1u],
        color_params[coef_base + 2u],
    );
}

// =============================================================================
// SB lobe evaluation — used in SB mode.
// Per-lobe: (r, g, b, theta, phi, beta_raw). Formula matches Python eval_sb
// and CUDA eval_sb in diff_surfel_bake_render/forward.cu:
//   rgb_steep = softplus_steep(r,g,b)        (steep = 10·ln(2))
//   mu        = (sin θ cos φ, sin θ sin φ, cos θ)
//   dot       = mu · view_dir
//   contrib   = (dot > 0 ? dot^(4·exp(beta_raw)) : 0) · rgb_steep
//   sum across K lobes.
// =============================================================================
fn softplus_steep(x: f32) -> f32 {
    // β = 10·ln(2) ≈ 6.9314718. softplus = log(1 + exp(β·x)) / β.
    let s = 6.9314718;
    return log(1.0 + exp(s * x)) / s;
}

fn eval_sb(lobe_base: u32, K: u32, view_dir: vec3<f32>) -> vec3<f32> {
    var rgb = vec3<f32>(0.0);
    for (var k = 0u; k < K; k = k + 1u) {
        let p = lobe_base + k * 6u;
        let r       = color_params[p + 0u];
        let g       = color_params[p + 1u];
        let b       = color_params[p + 2u];
        let theta   = color_params[p + 3u];
        let phi     = color_params[p + 4u];
        let beta_r  = color_params[p + 5u];
        let beta    = 4.0 * exp(beta_r);
        let st = sin(theta); let ct = cos(theta);
        let sp = sin(phi);   let cp = cos(phi);
        let mu = vec3<f32>(st * cp, st * sp, ct);
        let d  = dot(mu, view_dir);
        if d > 0.0 {
            let w = pow(max(d, 1e-12), beta);
            rgb = rgb + vec3<f32>(softplus_steep(r), softplus_steep(g), softplus_steep(b)) * w;
        }
    }
    return rgb;
}

// =============================================================================
// NASG-Gabor lobe evaluation — feature_mode == 2 (\`--feature nasg\`).
// Per-Gauss stride 3 + K*9: SH-DC (3) then K lobes of
//   (cosθ, cosϕ, cosτ, λ_raw, a_raw, k_raw, r, g, b).
// Port of nest-splatting gaussian_renderer.eval_nasg (itself a port of
// ../NASGabor spherical_nasg_gabor.cuh::nasg_gabor_fwd, without c0):
//   λ = min(e^λ_raw, 1e4), a = min(e^a_raw, 1e4), k = 20·(tanh k_raw + 1),
//   pdf = exp(2λ(K^(e+a·vx²/(1−vz²))·K − 1)) · K^(…) · ½(1+cos(k·vx)) · λ√(1+a)/(2π(1+1e-8−e^{−2λ}))
//   with K = (vz+1)/2; pole mask vz ≥ 1−1e-7 → pdf 1, vz ≤ −1+1e-7 → 0.
// The lobe sum goes INSIDE the inner clamp: max(0, SH_C0·dc + sh_bias + Σ pdf·rgb)
// (training injects it into the SH DC slot).
// =============================================================================
fn eval_nasg(lobe_base: u32, K: u32, d: vec3<f32>) -> vec3<f32> {
    var rgb = vec3<f32>(0.0);
    for (var i = 0u; i < K; i = i + 1u) {
        let p  = lobe_base + i * 9u;
        let ct = clamp(color_params[p + 0u], -0.999999, 0.999999);
        let cp = clamp(color_params[p + 1u], -0.999999, 0.999999);
        let cu = clamp(color_params[p + 2u], -0.999999, 0.999999);
        let st = sqrt(1.0 - ct * ct);
        let sp = sqrt(1.0 - cp * cp);
        let su = sqrt(1.0 - cu * cu);
        let x  = vec3<f32>(ct * cp * cu - st * su, st * cp * cu + ct * su, -sp * cu);
        let z  = vec3<f32>(ct * sp, st * sp, cp);
        let lam = min(exp(color_params[p + 3u]), 1e4);
        let a   = min(exp(color_params[p + 4u]), 1e4);
        let k   = (tanh(color_params[p + 5u]) + 1.0) * 20.0;
        let col = vec3<f32>(color_params[p + 6u], color_params[p + 7u], color_params[p + 8u]);
        let vz = dot(d, z);
        let vx = dot(d, x);
        var pdf = 0.0;
        if vz >= 1.0 - 1e-7 {
            pdf = 1.0;
        } else if vz > -1.0 + 1e-7 {
            let vzs    = clamp(vz, -1.0 + 1e-6, 1.0 - 1e-6);
            let kb     = (vzs + 1.0) * 0.5;
            let kexp   = 5e-6 + a * vx * vx / (1.0 - vzs * vzs);
            let ev     = pow(kb, kexp);
            let inv_n  = lam * sqrt(1.0 + a) / (6.283185307179586 * (1.0 + 1e-8 - exp(-2.0 * lam)));
            let gabor  = (1.0 + cos(k * vx)) * 0.5;
            pdf = exp(2.0 * lam * (ev * kb - 1.0)) * ev * gabor * inv_n;
        }
        rgb = rgb + pdf * col;
    }
    return rgb;
}

@compute @workgroup_size(WG_SIZE)
fn preprocess(@builtin(global_invocation_id) gid: vec3<u32>) {
    let store_idx = gid.x;
    if store_idx >= sort_infos.keys_size { return; }

    let solver = sh_solvers[store_idx];
    let dir_op = vec4<f32>(unpack2x16float(solver.dir_xy), unpack2x16float(solver.dir_z_opacity));
    let dir    = dir_op.xyz;
    let v_idx  = solver.idx;

    var rgb : vec3<f32>;
    if render_settings.feature_mode == 2u {
        // NASG: per-Gauss stride = 3 + K*9 floats. DC at 0..2, lobes at 3+.
        let K = render_settings.color_K;
        let base = v_idx * (3u + K * 9u);
        let pw = vec3<f32>(surfels_raw[v_idx * 8u + 0u], surfels_raw[v_idx * 8u + 1u], surfels_raw[v_idx * 8u + 2u]);
        let dir32 = normalize(pw - camera.view_inv[3].xyz);
        rgb = max(vec3<f32>(0.0), eval_sh_dc(base) + vec3<f32>(render_settings.sh_bias) + eval_nasg(base + 3u, K, dir32));
    } else if render_settings.feature_mode == 1u {
        // SB: per-Gauss stride = 3 + K*6 floats. DC at offset 0..2, SB lobes at 3+.
        let K = render_settings.color_K;
        let base = v_idx * (3u + K * 6u);
        let sh_color = max(vec3<f32>(0.0), eval_sh_dc(base) + vec3<f32>(render_settings.sh_bias));
        let sb_color = eval_sb(base + 3u, K, dir);
        // Inner clamp on SH only — matches CUDA preprocessCUDA. The fragment
        // shader applies the outer \`max(0, color + atlas + res_bias)\`.
        rgb = sh_color + sb_color;
    } else {
        rgb = eval_sv(v_idx, dir, render_settings.color_K, render_settings.sh_bias);
    }

    // Preserve the shape value the cull pass packed alongside (zeroed) color.b.
    let prev  = unpack2x16float(splats_2d[store_idx].color_b_shape);
    let shape = prev.y;
    splats_2d[store_idx].color_rg      = pack2x16float(vec2<f32>(rgb.r, rgb.g));
    splats_2d[store_idx].color_b_shape = pack2x16float(vec2<f32>(rgb.b, shape));

    // Atlas UV precomputation — fold everything Gauss-uniform in the atlas UV
    // mapping into (uv_base, uv_scale). Fragment does \`uv = uv_base + s * uv_scale\`
    // (2 fmadd) then one HW texture fetch. Kills 5 storage-buffer reads + 2
    // fp32 divides per fragment vs the pre-2026-07-23 shader that fetched
    // atlas_rects and normalised divisors per pixel.
    //
    // Derivation, per axis, s = surfel-uv in [−E, E]:
    //   au = u0 + (s + E) / (2E) * w_span            (atlas pixel)
    //   uv = (au + 0.5) / atlas_width                (normalised)
    //      = ((u0 + 0.5 + w_span/2)          + s * (w_span / (2E))) / atlas_width
    //      = uv_base                          + s * uv_scale
    // where uv_base and uv_scale are Gauss-uniform.
    //
    // Untextured mixed_3d Gauss and no-atlas bundles: cull writes gauss_id with
    // its high bit set OR the bundle has atlas_width=0. Either way we skip the
    // rect fetch and write sentinel zeros — fragment gates on tex_params.atlas_enabled.
    // NB: don't reuse \`gid\` here — that's the workgroup-builtin param name.
    let gid_raw   = splats_2d[store_idx].gauss_id;
    let is_texd   = (gid_raw & 0x80000000u) == 0u;
    let src_gauss = gid_raw & 0x3FFFFFFFu;   // bit 31 = untextured EWA, bit 30 = --tex3d kernel
    if is_texd && atlas_params.atlas_width > 0u && atlas_params.probe_mode != 0u {
        // Proberes: stage the per-surfel affine into Splat2DGS so the fragment
        // needs ZERO storage-buffer reads (the baked path's whole reason for
        // the UV precompute). The 6 probe floats fit the 6 free slots exactly:
        // 4 f32 + the layer/_pad u32 pair, reinterpreted via bitcast. Safe
        // because this atlas is single-layer, so \`layer\` is identically 0 and
        // the fragment hardcodes layer = 0 under probe_mode.
        // Values are already divided by tex_res by the exporter.
        // probe_mode 2 (WSR) = stride-7 records (6 affine floats + occlusion).
        // probe_mode 3 (pair format) = stride-21 records: 6 affine floats + a 3x4 matrix and bias (15) read by the fragment.
        let po = src_gauss * select(select(6u, 7u, atlas_params.probe_mode == 2u), 21u, atlas_params.probe_mode == 3u);
        splats_2d[store_idx].uv_base_x  = atlas_rects[po + 4u];                 // t0
        splats_2d[store_idx].uv_base_y  = atlas_rects[po + 5u];                 // t1
        splats_2d[store_idx].uv_scale_x = atlas_rects[po + 0u];                 // A00
        splats_2d[store_idx].uv_scale_y = atlas_rects[po + 3u];                 // A11
        splats_2d[store_idx].layer      = bitcast<u32>(atlas_rects[po + 1u]);   // A01
        splats_2d[store_idx]._pad       = bitcast<u32>(atlas_rects[po + 2u]);   // A10
    } else if is_texd && atlas_params.atlas_width > 0u {
        let base_off = src_gauss * 5u;
        let u0     = atlas_rects[base_off + 0u];
        let v0     = atlas_rects[base_off + 1u];
        let w_span = atlas_rects[base_off + 2u];
        let h_span = atlas_rects[base_off + 3u];
        let layer  = u32(atlas_rects[base_off + 4u]);
        let E      = atlas_params.uv_extent;
        let inv_w  = 1.0 / f32(atlas_params.atlas_width);
        let inv_h  = 1.0 / f32(atlas_params.atlas_layer_h);
        let inv_2E = 1.0 / (2.0 * E);
        // ---- per-surfel mip level (typeD bundles exported with --mips) ----------------
        // The cull stores the CONIC form of the ray-splat (surfel_cull.wgsl): tu = (u0, v0, J⁻¹00),
        // tv = (J⁻¹01, J⁻¹10, J⁻¹11), with s = (u0, v0) + J⁻¹·Δpix / (1 + dw·Δpix). At the centre,
        // uv moves J⁻¹ per pixel, so texel motion per pixel is diag(w, h)/2E · J⁻¹ and the
        // minification is its larger column norm (the pixel axis that sweeps most texels).
        // ONE integer level per surfel (nearest-level sampler → still a single bilinear
        // fetch), rounded, clamped to the levels shipped and to the tile's own alignment:
        // the box filter is per-tile exact only up to countTrailingZeros(u0 | v0 | w | h).
        var lod = 0.0;
        var fx  = 1.0;
        var fy  = 1.0;
        if (atlas_params.mip_count > 1u || atlas_params.aniso != 0u) && w_span >= 2.0 && h_span >= 2.0 {
            let sp   = splats_2d[store_idx];
            let kx   = w_span * inv_2E;
            let ky   = h_span * inv_2E;
            let c0   = vec2<f32>(kx * sp.tu_z, ky * sp.tv_y);   // d(texel)/d(pix.x): (J⁻¹00, J⁻¹10)
            let c1   = vec2<f32>(kx * sp.tv_x, ky * sp.tv_z);   // d(texel)/d(pix.y): (J⁻¹01, J⁻¹11)
            let tpp  = max(length(c0), length(c1));
            let amax = countTrailingZeros(u32(u0) | u32(v0) | u32(w_span) | u32(h_span));
            // ...and down to ONE texel on the short side (a 64x4 tile ends at 16x1): level l of a tile
            // is exact as long as the tile is 2^l-aligned (amax) and 2^l <= its short side (side).
            // (Until 2026-11-09 the chain stopped at a 4-texel short side to match the --mip_view_lod
            // training pyramid; that left 4 texels/pixel unfiltered on zoomed-out 16-64 px tiles.)
            let side = countTrailingZeros(u32(min(w_span, h_span)));
            let lmax = f32(min(min(atlas_params.mip_count - 1u, amax), side));
            lod = clamp(floor(log2(max(tpp, 1.0)) + 0.5 - atlas_params.lod_bias), 0.0, lmax);
            // Per-pixel modes (anisotropic 2 / textbook trilinear 3): the fragment picks the level; hand it the cap only.
            lod = select(lod, lmax, atlas_params.aniso != 0u);
            // Level-l tiles stay inside their rect by the fragment's CLAMP (half a level-l texel
            // in from each edge, the CUDA/training convention), not by shrinking the uv span.
        }
        // Texel i of the bake sits at s_i = (i + ½)·2E/w − E, i.e. at atlas x = u0 + w/2 + s·w/2E
        // (normalised: ÷ width; texel i's centre is at i + ½). Matches CUDA / Vulkan
        // (u0 − ½ + w/2 base, sampled at au + ½). The pre-2026-09-19 base carried an extra +½:
        // every fetch was half a texel off (−0.7 dB vs CUDA on garden). w = 0 (no texture)
        // keeps pointing at texel (u0, v0)'s centre.
        splats_2d[store_idx].uv_base_x  = (u0 + 0.5 * max(w_span, 1.0)) * inv_w;
        splats_2d[store_idx].uv_base_y  = (v0 + 0.5 * max(h_span, 1.0)) * inv_h;
        splats_2d[store_idx].uv_scale_x = w_span * fx * inv_2E * inv_w;
        splats_2d[store_idx].uv_scale_y = h_span * fy * inv_2E * inv_h;
        splats_2d[store_idx].layer      = layer;
        splats_2d[store_idx]._pad       = bitcast<u32>(lod);   // render reads it as sp.lod
    } else {
        splats_2d[store_idx].uv_base_x  = 0.0;
        splats_2d[store_idx].uv_base_y  = 0.0;
        splats_2d[store_idx].uv_scale_x = 0.0;
        splats_2d[store_idx].uv_scale_y = 0.0;
        splats_2d[store_idx].layer      = 0u;
        splats_2d[store_idx]._pad       = 0u;
    }
//#if PACKED
    {
        let r = splats_2d[store_idx];
        let b = store_idx * 4u;
        splats_frag[b]      = vec4<u32>(pack2x16float(vec2<f32>(r.tu_x, r.tu_y)), pack2x16float(vec2<f32>(r.tu_z, r.tv_x)),
                                        pack2x16float(vec2<f32>(r.tv_y, r.tv_z)), pack2x16float(vec2<f32>(r.tw_x, r.tw_y)));
        splats_frag[b + 1u] = vec4<u32>(r.pos, r.color_rg, r.color_b_shape, pack2x16float(vec2<f32>(r.opacity, bitcast<f32>(r._pad))));
        splats_frag[b + 2u] = vec4<u32>(pack2x16float(vec2<f32>(r.depth_u, r.depth_v)), pack2x16float(vec2<f32>(r.depth_center, r.tw_z)),
                                        r.gauss_id, r.layer);
        splats_frag[b + 3u] = vec4<u32>(bitcast<u32>(r.uv_base_x), bitcast<u32>(r.uv_base_y),
                                        pack2x16float(vec2<f32>(r.uv_scale_x, r.uv_scale_y)), r.extent);
    }
//#endif
}
`,Xe=`//#if F16
enable f16;
//#endif
// F16 build variant: fragment kernel + colour arithmetic in f16 (shader-f16); the ray/plane
// intersection, depth and uv stay f32. PACKED build variant: the FETCH_BY_ID fragment reads a 64 B
// record (4 x vec4<u32>, f16 conic/depth/scale, f32 uv_base) written by preprocess_2dgs.wgsl
// instead of the 96 B Splat2DGS. Both are measured on the device-bench page (bitymi_f16 / _packed).
// 2DGS render — vertex+fragment.
//
// Fragment does CONIC-corrected rational reconstruction (see the CONIC block
// below) + optional BC7/typeD atlas residual lookup via a SINGLE HW-decoded
// texture fetch.
//
// Atlas UV precomputation
// -----------------------
// The atlas UV mapping \`au = u0 + (s.x + E)/(2E)*w_span\` etc. is Gauss-uniform
// in everything except \`s.x\`/\`s.y\`. Two coefficients per axis (\`uv_base\`,
// \`uv_scale\`) and the array layer live inside Splat2DGS, computed once per
// alive Gauss in preprocess_2dgs.wgsl. Fragment then does:
//   \`uv = uv_base + s * uv_scale\` (2 fmadd, 0 divides, 0 storage-buffer loads).
// Prior versions read atlas_rects[gauss_id*5..gauss_id*5+4] per pixel and did
// 2 fp32 divides for the atlas_width/atlas_layer_h normalisation. That path
// showed up as a large fraction of "textures on" latency on TBDR mobile GPUs
// (Adreno / Mali / Apple), which pay more for storage-buffer reads than for
// texture reads.
//
// Paired-RVQ path
// ---------------
// Removed 2026-07-23. The per-fragment SW codebook decode was unusably slow
// on TBDR mobile GPUs. All shipped bundles are typeD (atlas_format=7, BC7
// codebook expanded to a normal BC7 texture at load time); the fragment
// shader below only knows about the single HW-decoded texture-fetch path.
// See memory/reference_atlas_format_typeD_default.md.

const FILTER_INV_SQUARE : f32 = 2.0;             // 1 / (2 · FilterSize²) with FilterSize=√2/2
const FILTER_SIZE       : f32 = 0.7071067811865476;
const K_BETA            : f32 = 3.0;
const K_BETA_SQ         : f32 = 9.0;

// Compile-time constant: 1 = beta_scaled bake (--kernel beta_scaled,
// shape > 0 per Gauss), 0 = Gaussian bake (--kernel gaussian, shape == 0
// always). Host sets it at pipeline-build time from bake_meta.json.kernel
// and the shader dead-strips the unused branch.
override BETA_KERNEL : u32 = 1u;
// Kernel evaluation mode (pipeline constant, diagnostic sweep 2026-11-11):
//   0 = learned beta per surfel (fast paths for 0.5/1/2/4, pow() otherwise)   [default]
//   1 = beta snapped to {0, 0.5, 1, 2, 4} (no pow(); 0 = flat disc)
//   2 = flat disc for every surfel (support + low-pass + opacity only)
// Mode 3 (Gaussian falloff) is BETA_KERNEL = 0, set by the host.
override KMODE : u32 = 0u;

// Splat2DGS — layout MUST match the same struct in preprocess_2dgs.wgsl,
// surfel_cull.wgsl, and gaussian-renderer.ts::C_SIZE_2D_SPLAT (96 B stride).
// Fields added over the 80-byte v1:
//   uv_base_x/y, uv_scale_x/y : normalised atlas UV precomp (see file header)
//   layer                     : atlas array layer (u32; preprocess writes it)
//   _pad                      : keeps stride at 96 = 24*4 for 16-B alignment
struct Splat2DGS {
  tu_x : f32, tu_y : f32, tu_z : f32,
  tv_x : f32, tv_y : f32, tv_z : f32,
  tw_x : f32, tw_y : f32, tw_z : f32,
  opacity      : f32,
  pos          : u32,   // 2× i16 centre in ¼-px units (unpack_center)
  extent       : u32,
  color_rg     : u32,
  color_b_shape: u32,
  gauss_id     : u32,
  depth_u      : f32,
  depth_v      : f32,
  depth_center : f32,
  uv_base_x    : f32,
  uv_base_y    : f32,
  uv_scale_x   : f32,
  uv_scale_y   : f32,
  layer        : u32,
  _pad         : u32,
};

// ---------------------------------------------------------------------------
// Build variants (host-side line preprocessor in gaussian-renderer.ts —
// \`//#if NAME\` / \`//#else\` / \`//#endif\`, no nesting needed):
//
//   FETCH_BY_ID — the vertex stage emits ONLY the compacted splat slot
//     (one flat u32); the fragment re-reads Splat2DGS[slot] from the storage
//     buffer. Replaces 13 flat varyings (≈ 176 B/primitive of interpolator
//     storage). Measured faster than 7 flat vec4s in the Vulkan port on a
//     5090 (docs/VULKAN_HW_RASTER.md §3); on TBDR mobile GPUs the varying
//     store is per-tile, so this is expected to matter more there. ?byid=0
//     restores the varying path for an A/B.
//   LEAN — fs_main compiled without the viewer-only fragment paths (clip plane, heat map,
//     per-pixel mip modes 2/3 + textureSampleGrad, probe atlases, accel-bit intersection
//     alternatives, re-fetch rank varying, slope/re-fetch entry points). Same image for baked
//     bundles; measured 2026-11-11 on an M3 Pro: the never-taken uniform branches cost ~20 %
//     of the frame (register pressure / occupancy). ?lean=1 in the viewer, +lean in the bench.
//   OCT — 8-vertex triangle-strip octagon tangent to the EXACT projected
//     cutoff ellipse (the same conic the cull's SnugBox uses, rebuilt here
//     from the CONIC coefficients), unioned with the low-pass disc, instead
//     of the axis-aligned quad. ~21 % fewer fragments per surfel at 2× the
//     vertex invocations; an earlier corner-cut-quad attempt was a net loss
//     on most GPUs, so this is OFF by default (?oct=1 to A/B). NB the
//     hyperbolic-surfel drop that gave the big Vulkan fragment win lives in
//     surfel_cull.wgsl (accel bit 9), independent of this.
// ---------------------------------------------------------------------------

//#if FETCH_BY_ID
struct VertexOutput {
  @builtin(position) position : vec4<f32>,
  @location(0) @interpolate(flat) slot : u32,
//#if LEAN
//#else
  @location(1) @interpolate(flat) rank : u32,   // instance index = back-to-front draw rank (re-fetch upscaling)
//#endif
};
//#else
struct VertexOutput {
  @builtin(position) position : vec4<f32>,
  @location(0)  @interpolate(flat) Tu          : vec3<f32>,
  @location(1)  @interpolate(flat) Tv          : vec3<f32>,
  @location(2)  @interpolate(flat) Tw          : vec3<f32>,
  @location(3)  @interpolate(flat) color       : vec4<f32>,
  @location(4)  @interpolate(flat) shape       : f32,
  @location(5)  @interpolate(flat) center_pix  : vec2<f32>,
  @location(6)  @interpolate(flat) depth_plane : vec3<f32>,
  @location(7)  @interpolate(flat) gauss_id    : u32,
  @location(8)  @interpolate(flat) uv_base     : vec2<f32>,
  @location(9)  @interpolate(flat) uv_scale    : vec2<f32>,
  @location(10) @interpolate(flat) layer       : u32,
  // Proberes off-diagonal terms (A01, A10) / tex_res. Unused when probe_mode==0.
  @location(11) @interpolate(flat) uv_skew     : vec2<f32>,
  // Proberes mip LOD: log2(texels per pixel), computed once per Gauss in the
  // vertex stage. Compute passes have no implicit derivatives, so the fragment
  // must use textureSampleLevel with an explicit level. 0 when probe_mode==0.
  @location(12) @interpolate(flat) lod         : f32,
//#if LEAN
//#else
  @location(13) @interpolate(flat) rank        : u32,   // instance index = back-to-front draw rank (re-fetch upscaling)
//#endif
};
//#endif

// Per-splat inputs to shade() — identical content whichever variant delivers
// it (varyings or a storage re-read).
struct SplatIn {
  Tu          : vec3<f32>,
  Tv          : vec3<f32>,
  Tw          : vec3<f32>,
  color       : vec4<f32>,
  shape       : f32,
  center_pix  : vec2<f32>,
  depth_plane : vec3<f32>,
  gauss_id    : u32,
  uv_base     : vec2<f32>,
  uv_scale    : vec2<f32>,
  layer       : u32,
  uv_skew     : vec2<f32>,
  lod         : f32,
};

// 64-byte RenderSettings — same layout as preprocess_2dgs.wgsl. We only read
// \`canvas_size\` here (vertex shader uses it to convert pixel coords → NDC)
// plus accel_flags bit 0 (OAC) under OCT to rebuild the cull's cutoff.
struct RenderSettings {
  canvas_size      : vec2<u32>,
  accel_flags      : u32,
  _pad0            : u32,
  gaussian_scaling : f32,
  sh_bias          : f32,
  sv_number        : u32,
  walltime         : f32,
  // --xclip (2026-11-04): exact half-space clip, camera space. clip_plane = (a,b,c,d) with the
  // fragment REMOVED where a*x+b*y+c*z+d > 0 at its ray-surfel hit (kept half n.x+d <= 0, the
  // nest-splatting Camera.clip_plane convention, transformed per frame by the host).
  // clip_intr = (fx, fy, cx, cy) in render-target pixels; clip_intr.x == 0 => clip off.
  clip_plane       : vec4<f32>,
  clip_intr        : vec4<f32>,
};

// 32-byte TexParams. Bundle without atlas → host writes \`atlas_enabled = 0\`
// and the fragment shader's single \`if atlas_enabled != 0u\` short-circuits.
//
// Cut down from 48 B in the pre-2026-07-23 shader: the RVQ tail
// (rvq_block / pair_scale / pair_offset) was removed with the RVQ code path.
struct TexParams {
  atlas_enabled : u32,     // 0 = no atlas / user toggle off ; nonzero = sample
  atlas_scale   : f32,
  atlas_offset  : f32,
  res_bias      : f32,     // additive RGB bias after the residual is folded in
  // 0 = baked (per-surfel rect, diagonal affine, multi-layer atlas)
  // 1 = proberes (shared single-layer texture, general 2x2 affine + low-pass
  //     centre collapse). Set by the loader for NAT2 atlas_format 9/10.
  probe_mode    : u32,
  // Atlas width in texels — needed for the proberes mip LOD, since the probe
  // affine arrives NORMALISED (already divided by tex_res by the exporter) and
  // LOD needs an absolute texel count. Claims the former _pad0.
  atlas_width   : u32,
  // Mip LOD policy (proberes). 0 = force level 0 (pre-mip behaviour, point-ish
  // minification); 1 = trilinear at the computed LOD. Runtime-toggleable so the
  // same bundle can be A/B'd — the chain is resident either way.
  mip_mode      : u32,
  // Explicit u32 pad (NOT vec3<f32>): a vec3 aligns to 16 and would push the
  // struct to 48 B, mismatching buildStubAtlas's 32-byte TexParams buffer.
  // uv extent E of the bake (surfel uv ∈ [−E, E] ↔ the tile): the fragment clamp needs the
  // tile's half span, = |uv_scale|·E.
  uv_extent : f32,
};

@group(0) @binding(0) var<uniform>       render_settings : RenderSettings;
@group(1) @binding(0) var<storage, read> splats_2d       : array<Splat2DGS>;
@group(1) @binding(1) var<storage, read> indices         : array<u32>;
//#if PACKED
@group(1) @binding(2) var<storage, read> splats_frag     : array<vec4<u32>>;
//#endif
//#if F16
alias hf = f16;
alias hf3 = vec3<f16>;
//#else
alias hf = f32;
alias hf3 = vec3<f32>;
//#endif
@group(2) @binding(0) var                atlas           : texture_2d_array<f32>;
@group(2) @binding(1) var                atlas_samp      : sampler;
@group(2) @binding(2) var<uniform>       tex_params      : TexParams;
// Per-surfel probe records (the same buffer preprocess reads as atlas_rects). Only read under probe_mode == 3 (pair
// format: stride 21 = 6 affine floats + 3x4 matrix row-major + bias), one 60-byte read per shaded fragment.
@group(2) @binding(3) var<storage, read> probe_recs      : array<f32>;

// Splat2DGS.pos → centre in pixels (¼-px integer grid, see surfel_cull
// pack_center). Sign-extend each i16 lane with a shift pair.
fn unpack_center(p: u32) -> vec2<f32> {
    // accel bit 10 (?legacy=1): the cull packed f16 instead — read it back the
    // old way so the two stages always agree within a frame.
    if (render_settings.accel_flags & 1024u) != 0u {
        return unpack2x16float(p);
    }
    let x = (i32(p << 16u)) >> 16u;
    let y = (i32(p)) >> 16u;
    return vec2<f32>(f32(x), f32(y)) * 0.25;
}

// Bound margin: 0.25 px + 0.1 % over the cull's tight bbox (see vs_main), or
// nothing under ?legacy=1.
fn bound_pad(extent_pix: vec2<f32>) -> vec2<f32> {
    if (render_settings.accel_flags & 1024u) != 0u { return extent_pix; }
    return extent_pix * 1.001 + vec2<f32>(0.25);
}

// Unpack a Splat2DGS record into the shade() inputs. Shared by the vertex
// stage (varying variant) and the fragment stage (FETCH_BY_ID variant) so the
// two variants are the same math by construction.
fn unpack_splat(splat: Splat2DGS) -> SplatIn {
    var sp : SplatIn;
    sp.Tu = vec3<f32>(splat.tu_x, splat.tu_y, splat.tu_z);
    sp.Tv = vec3<f32>(splat.tv_x, splat.tv_y, splat.tv_z);
    sp.Tw = vec3<f32>(splat.tw_x, splat.tw_y, splat.tw_z);
    let rg = unpack2x16float(splat.color_rg);
    let bs = unpack2x16float(splat.color_b_shape);
    sp.color       = vec4<f32>(rg.x, rg.y, bs.x, splat.opacity);
    sp.shape       = bs.y;
    sp.center_pix  = unpack_center(splat.pos);
    sp.depth_plane = vec3<f32>(splat.depth_u, splat.depth_v, splat.depth_center);
    sp.gauss_id    = splat.gauss_id;
    sp.uv_base     = vec2<f32>(splat.uv_base_x,  splat.uv_base_y);
    sp.uv_scale    = vec2<f32>(splat.uv_scale_x, splat.uv_scale_y);
    sp.layer       = splat.layer;
    // Under probe_mode the layer/_pad slots carry A01/A10 (see preprocess).
    // Harmless otherwise — probe_mode==0 never reads uv_skew.
    sp.uv_skew     = vec2<f32>(bitcast<f32>(splat.layer), bitcast<f32>(splat._pad));

    // ---- proberes mip LOD ----------------------------------------------------
    // The probe maps surfel-uv -> NORMALISED texture uv, so a column's length
    // times atlas_width is that axis's texel span across uv 0..1. The surfel
    // spans uv in [-3,3] (6 units) over 2*extent_pix screen pixels, hence
    //     texels_per_pixel = 6*|A_col|*atlas_width / (2*extent_pix)
    // and lod = log2 of the larger axis, clamped at 0 (magnification stays on
    // level 0, where plain bilinear is already correct).
//#if LEAN
    sp.lod = sp.uv_skew.y;   // baked atlas: integer level from preprocess (0 without a chain)
//#else
    sp.lod = 0.0;
    if tex_params.probe_mode != 0u {
        let extent_pix = unpack2x16float(splat.extent);
        let a_col0 = vec2<f32>(sp.uv_scale.x, sp.uv_skew.y);   // (A00, A10)
        let a_col1 = vec2<f32>(sp.uv_skew.x,  sp.uv_scale.y);  // (A01, A11)
        let texw   = f32(tex_params.atlas_width);
        let px     = max(2.0 * max(extent_pix.x, extent_pix.y), 1.0);
        let tpp    = 6.0 * texw * max(length(a_col0), length(a_col1)) / px;
        sp.lod     = max(0.0, log2(max(tpp, 1.0)));
    } else {
        // Baked atlas: preprocess picked the integer level and stored it in \`_pad\`
        // (0.0 for bundles without a chain), see preprocess_2dgs.wgsl.
        sp.lod     = sp.uv_skew.y;
    }
//#endif
    return sp;
}

//#if PACKED
// 64 B fragment record (preprocess_2dgs.wgsl writes it under PACKED):
//   q0 = (Tu.xy, Tu.z|Tv.x, Tv.yz, Tw.xy)          f16 pairs
//   q1 = (pos, color_rg, color_b_shape, opacity|lod)
//   q2 = (depth_u|depth_v, depth_center|Tw.z, gauss_id, layer)
//   q3 = (uv_base_x f32, uv_base_y f32, uv_scale xy f16, extent)
fn unpack_packed(slot: u32) -> SplatIn {
    let b  = slot * 4u;
    let q0 = splats_frag[b];
    let q1 = splats_frag[b + 1u];
    let q2 = splats_frag[b + 2u];
    let q3 = splats_frag[b + 3u];
    var sp : SplatIn;
    let t0 = unpack2x16float(q0.x); let t1 = unpack2x16float(q0.y);
    let t2 = unpack2x16float(q0.z); let t3 = unpack2x16float(q0.w);
    let dz = unpack2x16float(q2.y);
    sp.Tu = vec3<f32>(t0.x, t0.y, t1.x);
    sp.Tv = vec3<f32>(t1.y, t2.x, t2.y);
    sp.Tw = vec3<f32>(t3.x, t3.y, dz.y);
    sp.center_pix = unpack_center(q1.x);
    let rg = unpack2x16float(q1.y); let bs = unpack2x16float(q1.z); let ol = unpack2x16float(q1.w);
    sp.color = vec4<f32>(rg.x, rg.y, bs.x, ol.x);
    sp.shape = bs.y;
    let duv = unpack2x16float(q2.x);
    sp.depth_plane = vec3<f32>(duv.x, duv.y, dz.x);
    sp.gauss_id = q2.z;
    sp.layer    = q2.w;
    sp.uv_base  = vec2<f32>(bitcast<f32>(q3.x), bitcast<f32>(q3.y));
    sp.uv_scale = unpack2x16float(q3.z);
    sp.uv_skew  = vec2<f32>(0.0);
    sp.lod      = ol.y;
    return sp;
}
//#endif

fn splat_in(in: VertexOutput) -> SplatIn {
//#if FETCH_BY_ID
//#if PACKED
    if tex_params.probe_mode == 0u { return unpack_packed(in.slot); }
//#endif
    return unpack_splat(splats_2d[in.slot]);
//#else
    var sp : SplatIn;
    sp.Tu = in.Tu; sp.Tv = in.Tv; sp.Tw = in.Tw;
    sp.color = in.color; sp.shape = in.shape; sp.center_pix = in.center_pix;
    sp.depth_plane = in.depth_plane; sp.gauss_id = in.gauss_id;
    sp.uv_base = in.uv_base; sp.uv_scale = in.uv_scale; sp.layer = in.layer;
    sp.uv_skew = in.uv_skew; sp.lod = in.lod;
    return sp;
//#endif
}

//#if OCT
// ---- OCT bound: exact cutoff ellipse rebuilt from the CONIC coefficients ----
// The fragment's rational reconstruction is s(d) = c + J·d / (1 + dw·d) with
// c = (u0, v0), so with M = J + c ⊗ dw:  |s|² ≤ k²  ⇔  |c + M d|² ≤ k²(1+dw·d)²
// (denom > 0 side), a quadratic in d:
//     dᵀ Q d + 2 gᵀ d + q0 ≤ 0,   Q = MᵀM − k² dw dwᵀ,  g = Mᵀc − k² dw,
//     q0 = |c|² − k².
// Completing the square gives centre δ = −Q⁻¹g and dᵀQd ≤ t = gᵀQ⁻¹g − q0.
// For a cull-alive surfel this is exactly the SnugBox ellipse (same cutoff k,
// same conic), so δ ≈ 0 — it is kept anyway so fp drift never shrinks the
// bound. The cutoff must be rebuilt with the cull's formula (OAC included).
fn oct_cutoff(opacity: f32, shape: f32) -> f32 {
    let oac = (render_settings.accel_flags & 1u) != 0u;
    if shape > 1e-6 {
        if !oac { return 3.0; }
        let inv = 1.0 / (255.0 * max(opacity, 1.0 / 255.0));
        let inv_pow = pow(inv, 1.0 / max(shape, 1e-3));
        return max(0.5, 3.0 * sqrt(max(0.0, 1.0 - inv_pow)));
    }
    if !oac { return 3.5; }
    return max(0.5, sqrt(2.0 * log(255.0 * max(opacity, 1.0 / 255.0))));
}

// 8 unit normals at 45° steps (CCW) — support directions of the octagon.
const OCT_N = array<vec2<f32>, 8>(
    vec2<f32>( 1.0,  0.0), vec2<f32>( 0.7071067811865476,  0.7071067811865476),
    vec2<f32>( 0.0,  1.0), vec2<f32>(-0.7071067811865476,  0.7071067811865476),
    vec2<f32>(-1.0,  0.0), vec2<f32>(-0.7071067811865476, -0.7071067811865476),
    vec2<f32>( 0.0, -1.0), vec2<f32>( 0.7071067811865476, -0.7071067811865476),
);

// Corner \`k\` (0..7, CCW) of the polygon bounding this splat, in pixel offsets
// from center_pix. Ellipse support h(n) = sqrt(t · nᵀQ⁻¹n), unioned with the
// low-pass disc (radius filter_r, as the quad path) and the cull's box
// half-extents (never smaller than the legacy quad); + PAD px of slack.
fn oct_corner(sp: SplatIn, extent_pix: vec2<f32>, k: u32) -> vec2<f32> {
    let filter_r = K_BETA * FILTER_SIZE;
    let ext_pad = bound_pad(extent_pix);
    let half = vec2<f32>(max(ext_pad.x, filter_r), max(ext_pad.y, filter_r));
    var use_ell = false;
    var Qa = 1.0; var Qb = 0.0; var Qe = 1.0; var t = 0.0; var delta = vec2<f32>(0.0);
    // \`--tex3d\` rows (bit 30): the footprint is the EWA box the cull wrote, not the
    // plane disc — use the box support only.
    if (sp.gauss_id & 0xC0000000u) == 0u {
        let c  = vec2<f32>(sp.Tu.x, sp.Tu.y);
        let J00 = sp.Tu.z; let J01 = sp.Tv.x; let J10 = sp.Tv.y; let J11 = sp.Tv.z;
        let dw = vec2<f32>(sp.Tw.x, sp.Tw.y);
        let kk = oct_cutoff(sp.color.a, sp.shape); let k2 = kk * kk;
        let M00 = J00 + c.x * dw.x; let M01 = J01 + c.x * dw.y;
        let M10 = J10 + c.y * dw.x; let M11 = J11 + c.y * dw.y;
        Qa = M00 * M00 + M10 * M10 - k2 * dw.x * dw.x;
        Qb = M00 * M01 + M10 * M11 - k2 * dw.x * dw.y;
        Qe = M01 * M01 + M11 * M11 - k2 * dw.y * dw.y;
        let g = vec2<f32>(M00 * c.x + M10 * c.y - k2 * dw.x,
                          M01 * c.x + M11 * c.y - k2 * dw.y);
        let q0 = dot(c, c) - k2;
        let det = Qa * Qe - Qb * Qb;
        if det > 1e-12 && Qa > 0.0 && Qe > 0.0 {
            // Q⁻¹ = [E −B; −B A] / det
            let Qig = vec2<f32>(Qe * g.x - Qb * g.y, -Qb * g.x + Qa * g.y) / det;
            delta = -Qig;
            t = dot(g, Qig) - q0;
            use_ell = t > 0.0;
        }
    }
    // Same slack as the quad path (centre now exact for the CONIC; f16 extent
    // only enters through \`half\`).
    let PAD = select(0.25, 0.0, (render_settings.accel_flags & 1024u) != 0u);
    var h : array<f32, 8>;
    for (var j = 0u; j < 8u; j = j + 1u) {
        let n = OCT_N[j];
        // Box support (== legacy quad when the ellipse is unavailable).
        var hj = half.x * abs(n.x) + half.y * abs(n.y);
        if use_ell {
            let det = Qa * Qe - Qb * Qb;
            let he = sqrt(max(t * (Qe * n.x * n.x - 2.0 * Qb * n.x * n.y + Qa * n.y * n.y) / det, 0.0));
            // ellipse ∪ low-pass disc, offset by the completed-square centre
            hj = max(he + dot(n, delta), filter_r);
        }
        h[j] = hj + PAD;
    }
    // Corner k = intersection of the tangent lines n_k·x = h_k and
    // n_{k+1}·x = h_{k+1}  (2×2 Cramer, determinant sin 45°).
    let n0 = OCT_N[k]; let n1 = OCT_N[(k + 1u) & 7u];
    let h0 = h[k];     let h1 = h[(k + 1u) & 7u];
    return vec2<f32>(h0 * n1.y - n0.y * h1, n0.x * h1 - h0 * n1.x) * 1.4142135623730951;
}
//#endif

@vertex
fn vs_main(
    @builtin(vertex_index)   vid : u32,
    @builtin(instance_index) iid : u32,
) -> VertexOutput {
    var out : VertexOutput;
//#if LEAN
//#else
    out.rank = iid;
//#endif

    let slot       = indices[iid];
    let splat      = splats_2d[slot];
    let center_pix = unpack_center(splat.pos);
    let extent_pix = unpack2x16float(splat.extent);
    let sp         = unpack_splat(splat);

//#if OCT
    // 8-vertex triangle strip over the CCW octagon corners in zig-zag order
    // 0,1,7,2,6,3,5,4 → triangles (0,1,7)(1,7,2)(7,2,6)(2,6,3)(6,3,5)(3,5,4)
    // tile the convex polygon exactly. drawIndirect vertex_count == 8.
    let k = select((8u - (vid >> 1u)) & 7u, (vid + 1u) >> 1u, (vid & 1u) == 1u);
    let corner_pix = center_pix + oct_corner(sp, extent_pix, k);
//#else
    // Quad half-extent: max(extent_pix, k·FilterSize) on each axis. The cull
    // pass already wrote the tight bbox, so this just adds the filter margin.
    // Margin: the stored centre is on a ¼-px grid (≤ ⅛ px from the ellipse's
    // true centre) and the f16 extent carries 0.05 % relative error, so the
    // bare tight bbox clipped fragments on the edge. For hard-edged surfels
    // (beta shape → 0, α ≈ opacity right up to ρ = 3) those were fully
    // visible fragments: measured ~100 px/frame, |Δ| up to 46/255 on room
    // before the ¼-px centre, 16/255 after. 0.25 px + 0.1 % restores them.
    let filter_r = K_BETA * FILTER_SIZE;
    let ext_pad  = bound_pad(extent_pix);
    let half     = vec2<f32>(max(ext_pad.x, filter_r), max(ext_pad.y, filter_r));

    // 4-vertex triangle-strip axis-aligned quad (matches websplatter).
    //   vid 0: ( 1,  1)   vid 1: (-1,  1)
    //   vid 2: ( 1, -1)   vid 3: (-1, -1)
    let ox = select(-1.0, 1.0, (vid & 1u) == 0u);
    let oy = select(-1.0, 1.0, vid < 2u);
    let corner_pix = center_pix + vec2<f32>(ox, oy) * half;
//#endif

    // Pixel → NDC. Framebuffer y grows downward; clip y grows upward.
    let vp = vec2<f32>(f32(render_settings.canvas_size.x), f32(render_settings.canvas_size.y));
    let ndc = vec2<f32>(
        (corner_pix.x * 2.0 - (vp.x - 1.0)) / vp.x,
        -((corner_pix.y * 2.0 - (vp.y - 1.0)) / vp.y),
    );
//#if HW_DEPTH
    // Hardware depth from geometry: z_ndc of the SURFEL PLANE at this corner.
    // For a plane, 1/z_view is affine in screen space, and z_ndc = P22 + P32/z
    // is too, so linear interpolation of the corner values reproduces the exact
    // ray/plane depth at every pixel — the z-buffer can then test and reject
    // fragments BEFORE the fragment shader runs (early-Z; no frag_depth).
    // Flat varyings are unaffected by w, so w = 1.
    let zc    = corner_depth(sp, corner_pix);
    let z_ndc = clamp(camera.proj[2][2] + camera.proj[3][2] / zc, 0.0, 0.999999);
    out.position = vec4<f32>(ndc, z_ndc, 1.0);
//#else
    out.position = vec4<f32>(ndc, 0.0, 1.0);
//#endif

//#if FETCH_BY_ID
    out.slot = slot;
//#else
    out.Tu = sp.Tu; out.Tv = sp.Tv; out.Tw = sp.Tw;
    out.color       = sp.color;
    out.shape       = sp.shape;
    out.center_pix  = center_pix;
    out.depth_plane = sp.depth_plane;
    out.gauss_id    = sp.gauss_id;
    out.uv_base     = sp.uv_base;
    out.uv_scale    = sp.uv_scale;
    out.layer       = sp.layer;
    out.uv_skew     = sp.uv_skew;
    out.lod         = sp.lod;
//#endif
    return out;
}

// Shared fragment evaluation — returns un-premultiplied rgb, alpha, and the
// per-pixel VIEW-SPACE depth of the exact ray-splat intersection (zv). All
// fragment entry points call this; a discard inside culls the fragment.
//
// Split in two stages (2026-10-06, for the two-pass path below):
//   shade_geom()  — ray/splat intersection \`s\`, kernel alpha \`a\`, depth \`zv\`,
//                   and the low-pass flag; every discard lives here.
//   shade_color() — SV/SH base colour + the atlas residual fetch + biases.
// shade() = both, and is what fs_main uses; fs_front runs the geometry stage
// first so fragments hidden behind the opaque layer never pay for the fetch.
struct ShadeOut {
    rgb : vec3<f32>,
    a   : f32,
    zv  : f32,
};

struct ShadeGeom {
    s   : vec2<f32>,   // ray/splat intersection in surfel uv (unused for EWA)
    a   : f32,         // kernel alpha (opacity · falloff, low-pass included)
    zv  : f32,         // view-space depth of the intersection
    lp  : bool,        // low-pass kernel won (rho3d > rho2d) — probe uv collapses
    pix : vec2<f32>,   // fragment position (the anisotropic fetch re-intersects the two neighbouring pixels)
};

// Ray/splat intersection \`s\` (surfel uv) at pixel \`pixf\`. Three equivalent
// formulations selected by accel bits (see below); \`ok == false\` where the
// fragment path discards (degenerate / wrong side of the conic expansion).
// Shared by shade_geom() and, under HW_DEPTH, by the vertex stage, which needs
// the plane depth at the bound corners.
struct Isect { s : vec2<f32>, ok : bool };

fn intersect_uv(in: SplatIn, pixf: vec2<f32>) -> Isect {
    var s : vec2<f32>;
//#if LEAN
    {
//#else
    if (render_settings.accel_flags & 4096u) != 0u {
        // CENTRED (accel bit 12): same cross-product, but in coordinates
        // centred on the splat. in.Tu = k_c, in.Tv = l_c, in.Tw = Tw, and the
        // offset d is at most the quad half-extent -- so nothing here subtracts
        // two numbers of magnitude ~1e3 to get one of magnitude ~1.
        let d2 = pixf - in.center_pix;
        let kk = in.Tu + d2.x * in.Tw;
        let ll = in.Tv + d2.y * in.Tw;
        let pp = cross(kk, ll);
        if abs(pp.z) < 1e-12 { return Isect(vec2<f32>(0.0), false); }
        s = pp.xy / pp.z;
    } else if (render_settings.accel_flags & 2048u) != 0u {
        // accel bit 11 (?raysplat=1): original 2DGS per-fragment ray-splat from
        // the RAW transmat rows the cull stored under the same bit. Every
        // cancellation in \`pix*Tw - Tu\` happens AT this pixel, so the error
        // cannot grow with the quad.
        let kk = pixf.x * in.Tw - in.Tu;
        let ll = pixf.y * in.Tw - in.Tv;
        let pp = cross(kk, ll);
        if abs(pp.z) < 1e-12 { return Isect(vec2<f32>(0.0), false); }
        s = pp.xy / pp.z;
    } else {
//#endif
        // CONIC OPTION A: (u0, v0, J⁻¹, dw) precomputed about the splat centre.
        // Exact in exact arithmetic, but the cancellation is baked into the
        // per-Gauss constants and the extrapolation multiplies whatever error
        // they carry by the distance from the centre.
        let u0 = in.Tu.x; let v0 = in.Tu.y;
        let J00 = in.Tu.z; let J01 = in.Tv.x;
        let J10 = in.Tv.y; let J11 = in.Tv.z;
        let dwdxr = in.Tw.x; let dwdyr = in.Tw.y;
        let d = pixf - in.center_pix;
        let du_lin = J00 * d.x + J01 * d.y;
        let dv_lin = J10 * d.x + J11 * d.y;
        // Correction denominator crosses zero at the expansion's validity
        // boundary — sign flips there produce the foggy/bowtie artifact.
        let denom  = 1.0 + dwdxr * d.x + dwdyr * d.y;
        if denom < 0.1 { return Isect(vec2<f32>(0.0), false); }
        let inv_d  = 1.0 / denom;
        s = vec2<f32>(u0 + du_lin * inv_d, v0 + dv_lin * inv_d);
    }
    return Isect(s, true);
}

fn shade_geom(in: SplatIn, pos: vec2<f32>) -> ShadeGeom {
    let pixf = floor(pos);

    // \`--method mixed_3d\` untextured branch — Gauss is a 3D EWA ellipsoid,
    // not a 2DGS surfel. Top bit of gauss_id is the untextured flag (set in
    // surfel_cull at store time). When set:
    //   * Tu carries the inverse 2D covariance (a, b, c), NOT the transmat;
    //   * Falloff is \`α·exp(-½·m)\` with m = a·dx² + 2b·dx·dy + c·dy²;
    //   * No atlas residual — untextured Gausses carry a zero-area atlas rect
    //     at bake time; skip the sample entirely.
    //   * Depth = depth_center (no surfel-plane interpolation).
    // Matches diff_surfel_bake_render/cuda_rasterizer/forward.cu:457.
    // \`--tex3d\` 3D kernel (gauss_id bit 30): alpha from the EWA conic of the
    // (sx, sy, sz) ellipsoid (a = Tw.z, b = depth_u, c = depth_v), run's kernel on the
    // Mahalanobis m, no screen-space low-pass (the conic carries eps2d). The texture
    // is still fetched at the plane-hit uv (CONIC form), clamped to the disc |s| <= 3.
    // Matches diff_surfel_mixed_3d_tex training + the CUDA lean bake renderer.
    if (in.gauss_id & 0x40000000u) != 0u {
        let dx_t = pixf - in.center_pix;
        let m_t  = in.Tw.z * dx_t.x * dx_t.x
                 + 2.0 * in.depth_plane.x * dx_t.x * dx_t.y
                 + in.depth_plane.y * dx_t.y * dx_t.y;
        if m_t < 0.0 { discard; }
        var ka : f32;
        if BETA_KERNEL == 0u {
            ka = exp(-0.5 * m_t);
        } else {
            if m_t >= K_BETA_SQ + 1e-6 { discard; }
            ka = pow(max(0.0, 1.0 - m_t / K_BETA_SQ), in.shape);
        }
        let a_t = min(0.99, in.color.a * ka);
        if a_t < 1.0 / 255.0 { discard; }
        if in.depth_plane.z < 0.2 { discard; }
        // Plane-hit uv: exact rational CONIC form; a near-zero denominator means the ray
        // grazes the plane far outside the disc, which the clamp maps to the rim.
        let J00 = in.Tu.z; let J01 = in.Tv.x; let J10 = in.Tv.y; let J11 = in.Tv.z;
        let du_lin = J00 * dx_t.x + J01 * dx_t.y;
        let dv_lin = J10 * dx_t.x + J11 * dx_t.y;
        let den = 1.0 + in.Tw.x * dx_t.x + in.Tw.y * dx_t.y;
        let den_s = select(den, select(-1e-6, 1e-6, den >= 0.0), abs(den) < 1e-6);
        var s_t = vec2<f32>(in.Tu.x + du_lin / den_s, in.Tu.y + dv_lin / den_s);
        let r2 = dot(s_t, s_t);
        if r2 > 9.0 { s_t = s_t * sqrt(9.0 / r2); }
        return ShadeGeom(s_t, a_t, in.depth_plane.z, false, pos);
    }

    if (in.gauss_id & 0x80000000u) != 0u {
        let dx_e = pixf - in.center_pix;
        let m_e  = in.Tu.x * dx_e.x * dx_e.x
                 + 2.0 * in.Tu.y * dx_e.x * dx_e.y
                 + in.Tu.z * dx_e.y * dx_e.y;
        if m_e < 0.0 { discard; }
        let alpha_e = min(0.99, in.color.a * exp(-0.5 * m_e));
        if alpha_e < 1.0 / 255.0 { discard; }
        if in.depth_plane.z < 0.2 { discard; }
        return ShadeGeom(vec2<f32>(0.0), alpha_e, in.depth_plane.z, false, pos);
    }

    // CONIC OPTION A: fragment reads precomputed (u₀, v₀, J⁻¹, ∇p.z/p_c.z)
    // from the tu/tv/tw slots (see surfel_cull's textured branch). Skips the
    // per-fragment cross-product + perspective divide. Formula is
    // MATHEMATICALLY EXACT (not linearized) because p.x, p.z are both linear
    // in pix → u = p.x/p.z is a rational function of pix, and:
    //   u = u₀ + (J⁻¹·Δpix).x / (1 + dwdxr·dx + dwdyr·dy)
    // Slot layout: tu=(u₀, v₀, J00), tv=(J01, J10, J11), tw=(dwdxr, dwdyr, 0).
    // Ray/surfel intersection (three equivalent formulations, see intersect_uv).
    let isect = intersect_uv(in, pixf);
    if !isect.ok { discard; }
    let s = isect.s;
    let rho3d  = dot(s, s);

    // Screen-space low-pass (alpha_lp) for sub-pixel splats.
    let d_pix = in.center_pix - pixf;
    let rho2d_lp = FILTER_INV_SQUARE * dot(d_pix, d_pix);
    // Low-pass toggle (accel bit 15, render-settings.ts setLowPass / viewer "Low-pass" button, bench +nolp):
    // off → rho2d = +inf, so alpha = opacity · falloff only and the depth always comes from the plane.
    let rho2d = select(rho2d_lp, 1e30, (render_settings.accel_flags & 32768u) != 0u);

    // Per-pixel intersection depth — with the CUDA low-pass fallback
    // (forward.cu: \`depth = (rho3d <= rho2d) ? plane : Tw.z\`). When the
    // screen-space low-pass kernel wins (sub-pixel / edge-on splats), the
    // ray-plane intersection \`s\` is a wild extrapolation and the plane-
    // interpolated depth is meaningless — fall back to the splat's CENTER
    // depth. Invisible in ht=0 (zv unused; order comes from the sort), but
    // in HT modes this is the CORE SORT KEY: keying an edge-on splat at an
    // extrapolated depth costs it its core slot and buries it in the tail
    // at huge \`rel\` → thin structures vanish/shimmer under ht=1/2.
    let depth_plane_interp = dot(in.depth_plane, vec3<f32>(s, 1.0));
    let depth = select(in.depth_plane.z, depth_plane_interp, rho3d <= rho2d);
    if depth < 0.2 { discard; }
//#if LEAN
//#else
    // --xclip: exact per-fragment half-space clip at the ray-surfel hit (camera space:
    // p = depth * ((px+0.5-cx)/fx, (py+0.5-cy)/fy, 1)), identical to the CUDA bake renderer.
    if render_settings.clip_intr.x != 0.0 {
        let cp = render_settings.clip_plane;
        let ci = render_settings.clip_intr;
        let hx = depth * (pixf.x + 0.5 - ci.z) / ci.x;
        let hy = depth * (pixf.y + 0.5 - ci.w) / ci.y;
        if cp.x * hx + cp.y * hy + cp.z * depth + cp.w > 0.0 { discard; }
    }
//#endif

    // Kernel dispatch — BETA_KERNEL is a pipeline constant. \`hf\` is f16 under the F16 build
    // variant (kernel falloff, low-pass and the opacity product), f32 otherwise.
    let rho3d_h = hf(rho3d);
    var alpha_beta : hf;
    if BETA_KERNEL == 0u {
        alpha_beta = exp(-rho3d_h * hf(0.5));
    } else {
        if rho3d >= K_BETA_SQ + 1e-6 { discard; }
        let base = max(hf(0.0), hf(1.0) - rho3d_h * hf(1.0 / K_BETA_SQ));
        let sh = hf(in.shape);
        if KMODE == 2u {
            alpha_beta = hf(1.0);                                   // flat disc, support test only
        } else if KMODE == 1u {
            // Snapped exponent: no pow(). Learned β is below 1 for ~95 % of the surfels (rebuttal §9).
            if sh < hf(0.25)      { alpha_beta = hf(1.0); }         // β≈0
            else if sh < hf(0.75) { alpha_beta = sqrt(base); }      // β≈0.5
            else if sh < hf(1.5)  { alpha_beta = base; }            // β≈1
            else if sh < hf(3.0)  { alpha_beta = base * base; }     // β≈2
            else { let b2 = base * base; alpha_beta = b2 * b2; }    // β≈4
        } else {
        // Fast paths for shape ∈ {0.5, 1, 2, 4}.
        if sh >= hf(1.99) && sh <= hf(2.01) {
            alpha_beta = base * base;                               // β=2
        } else if sh >= hf(0.99) && sh <= hf(1.01) {
            alpha_beta = base;                                      // β=1
        } else if sh >= hf(0.49) && sh <= hf(0.51) {
            alpha_beta = sqrt(base);                                // β=0.5
        } else if sh >= hf(3.99) && sh <= hf(4.01) {
            let b2 = base * base;                                   // β=4
            alpha_beta = b2 * b2;
        } else {
            alpha_beta = pow(base, sh);                             // fallback
        }
        }
    }
    let alpha_lp   = exp(-hf(rho2d) * hf(0.5));
    let opa        = hf(in.color.a);
    let b          = min(hf(0.99), opa * max(alpha_beta, alpha_lp));
    if b < hf(1.0 / 255.0) { discard; }

    return ShadeGeom(s, f32(b), depth, rho3d > rho2d, pos);
}

fn shade_color(in: SplatIn, g: ShadeGeom) -> vec3<f32> {
    var color = hf3(in.color.rgb);
    let s = g.s;

//#if LEAN
//#else
    // Adaptive-upscaling heatmap (accel_flags bits 3..8 = tau in 1/8 steps, render-settings.ts setAdaptHeat).
    // Per fragment: q = atlas texels per screen pixel (area of the pixel's footprint on the tile, from the
    // ray/plane uv at the two neighbouring pixels, the same footprint the anisotropic path uses). Colour = the
    // largest render factor the ?rs=auto rule would allow here (f · q <= tau): red = native only, yellow = 1/2,
    // green = 1/4, blue = surfel without texture (SV only, no texels to lose). Alpha-blended like the colour.
    let heat = (render_settings.accel_flags >> 3u) & 63u;
    if heat != 0u {
        var col = vec3<f32>(0.25, 0.4, 1.0);
        if tex_params.atlas_enabled != 0u && (in.gauss_id & 0x80000000u) == 0u && tex_params.probe_mode == 0u
           && in.uv_scale.x != 0.0 && in.uv_scale.y != 0.0 {
            let pixf = floor(g.pix);
            let ix   = intersect_uv(in, pixf + vec2<f32>(1.0, 0.0));
            let iy   = intersect_uv(in, pixf + vec2<f32>(0.0, 1.0));
            let dsdx = select(vec2<f32>(0.0), ix.s - s, ix.ok);
            let dsdy = select(vec2<f32>(0.0), iy.s - s, iy.ok);
            let dims = vec2<f32>(textureDimensions(atlas));
            let tdx  = in.uv_scale * dsdx * dims;
            let tdy  = in.uv_scale * dsdy * dims;
            let q    = sqrt(abs(tdx.x * tdy.y - tdx.y * tdy.x));
            let tau  = f32(heat) / 8.0;
            col = vec3<f32>(1.0, 0.15, 0.1);
            if 2.0 * q <= tau { col = vec3<f32>(1.0, 0.85, 0.1); }
            if 4.0 * q <= tau { col = vec3<f32>(0.15, 0.9, 0.2); }
        }
        return col;
    }
//#endif

    // Atlas residual — single HW-decoded BC7 texture fetch per fragment.
    // uv_base / uv_scale are precomputed in preprocess_2dgs.wgsl so the entire
    // atlas UV mapping reduces to two fmadd + one texture sample. Untextured
    // (EWA, top bit of gauss_id) Gausses carry a zero-area rect: skip.
    // Skip-texture surfels carry a zero-area rect whose slice id is ONE PAST the last layer
    // (sentinel): the CUDA bake-render skips the lookup (SV only). Sampling it would clamp
    // the array index and read texel (0,0) of the last layer as a bogus residual (found
    // 2026-10-13 in the WebGL2 port; ~0.3 % of garden's surfels).
    if tex_params.atlas_enabled != 0u && (in.gauss_id & 0x80000000u) == 0u
       && (tex_params.probe_mode != 0u || (in.uv_scale.x != 0.0 && in.uv_scale.y != 0.0)) {
//#if LEAN
        // LEAN: baked atlas only — tile clamp at the per-surfel level, one textureSampleLevel.
        let lvl  = select(0.0, in.lod, tex_params.mip_mode != 0u);
        let dims = vec2<f32>(textureDimensions(atlas));
        let hw   = max(abs(in.uv_scale) * tex_params.uv_extent - 0.5 * exp2(lvl) / dims, vec2<f32>(0.0));
        let uv   = clamp(in.uv_base + s * in.uv_scale, in.uv_base - hw, in.uv_base + hw);
        let rgba = textureSampleLevel(atlas, atlas_samp, uv, i32(in.layer), lvl);
        color = color + hf3(rgba.rgb) * hf(tex_params.atlas_scale) + hf3(hf(tex_params.atlas_offset));
//#else
        var uv    : vec2<f32>;
        var layer : i32 = i32(in.layer);
        var aniso_dx = vec2<f32>(0.0);   // mip_mode 2: atlas-uv footprint handed to textureSampleGrad
        var aniso_dy = vec2<f32>(0.0);
        var lod_s    = 0.0;              // explicit level for textureSampleLevel (modes 1 and 3)
        if tex_params.probe_mode != 0u {
            // ---- Proberes: shared single-layer texture, general 2x2 affine ----
            // Mirrors the CUDA ground truth (diff_surfel_3D_sh_res_probe
            // forward.cu case 5, flag 0x1000):
            //     uv = (rho3d <= rho2d) ? s : (0,0)
            //     tx = A00*uv.x + A01*uv.y + t0
            //     ty = A10*uv.x + A11*uv.y + t1
            //
            // The low-pass collapse is NOT foldable into the affine: when the
            // screen-space kernel wins, the sample point is the probe CENTRE,
            // not the ray-splat point. Dropping it corrupts distant geometry.
            let uv_eff = select(s, vec2<f32>(0.0), g.lp);
            // Zero storage reads — all six coefficients arrive as flat varyings.
            // uv_scale = (A00, A11) diagonal, uv_skew = (A01, A10) off-diagonal.
            uv = vec2<f32>(
                in.uv_scale.x * uv_eff.x + in.uv_skew.x  * uv_eff.y + in.uv_base.x,
                in.uv_skew.y  * uv_eff.x + in.uv_scale.y * uv_eff.y + in.uv_base.y,
            );
            layer = 0;
        } else if tex_params.mip_mode == 2u {
            // Anisotropic filtering (mip_mode 2, ?mipbias=aniso). The pixel's footprint on the tile — the
            // ray/plane uv at the two neighbouring pixels, scaled to texels — goes to the sampler as explicit
            // gradients: the hardware picks the mip level from the SHORT axis and takes up to 16 taps along the
            // LONG one (the long axis of a grazing surfel is what shimmers under level-0 bilinear). Works on
            // bundles without a chain too (level 0, taps only). in.lod carries the tile's exact-box-filter
            // level cap in this mode (preprocess_2dgs); the footprint is shrunk so the HW level never exceeds
            // it or spans more than the tile, and the clamp range is narrowed by the footprint + the bilinear
            // reach of that level, so no tap reads a neighbouring tile. Mirrors vk_raster --aniso (splat.frag ANISO).
            let pixf = floor(g.pix);
            let ix   = intersect_uv(in, pixf + vec2<f32>(1.0, 0.0));
            let iy   = intersect_uv(in, pixf + vec2<f32>(0.0, 1.0));
            let dsdx = select(vec2<f32>(0.0), ix.s - s, ix.ok);
            let dsdy = select(vec2<f32>(0.0), iy.s - s, iy.ok);
            let dims = vec2<f32>(textureDimensions(atlas));
            var tdx  = in.uv_scale * dsdx * dims;                              // texels per pixel step
            var tdy  = in.uv_scale * dsdy * dims;
            let tile = 2.0 * abs(in.uv_scale) * tex_params.uv_extent * dims;   // tile size in texels
            let hx   = 0.5 * (abs(tdx.x) + abs(tdy.x));                        // footprint half extents
            let hy   = 0.5 * (abs(tdx.y) + abs(tdy.y));
            let pmx  = max(length(tdx), length(tdy));
            let pmn  = min(length(tdx), length(tdy));
            let lodlen = max(pmn, pmx / 16.0);                                 // what the HW derives the level from
            var sc   = min(1.0, exp2(in.lod) / max(lodlen, 1e-6));
            sc = max(0.0, min(sc, 0.5 * min((tile.x - 1.0) / max(hx, 1e-6), (tile.y - 1.0) / max(hy, 1e-6))));
            tdx *= sc; tdy *= sc;
            let mg   = (vec2<f32>(hx, hy) * sc + 0.5 * (max(lodlen * sc, 1.0) - 1.0)) / dims;
            let hw   = max(abs(in.uv_scale) * tex_params.uv_extent - 0.5 / dims - mg, vec2<f32>(0.0));
            uv = clamp(in.uv_base + s * in.uv_scale, in.uv_base - hw, in.uv_base + hw);
            aniso_dx = tdx / dims; aniso_dy = tdy / dims;
        } else if tex_params.mip_mode == 3u {
            // Textbook trilinear mipmapping (mip_mode 3, ?mipbias=tri). Per PIXEL: the texel footprint from the
            // ray/plane uv at the two neighbouring pixels (same as the anisotropic path), the level from the LONGER
            // axis (rho = max |d texel / d pixel|, the GL/Vulkan implicit-LOD rule with isotropy 1), fractional,
            // sampled with textureSampleLevel through a sampler whose mipmapFilter is linear, so the two adjacent
            // levels blend — no per-surfel level, no pops, no seams. in.lod carries the tile's exact-box-filter
            // level cap (preprocess_2dgs: alignment + short side, down to 1 texel); the clamp keeps the bilinear
            // taps of the COARSER blended level inside the tile.
            let pixf = floor(g.pix);
            let ix   = intersect_uv(in, pixf + vec2<f32>(1.0, 0.0));
            let iy   = intersect_uv(in, pixf + vec2<f32>(0.0, 1.0));
            let dsdx = select(vec2<f32>(0.0), ix.s - s, ix.ok);
            let dsdy = select(vec2<f32>(0.0), iy.s - s, iy.ok);
            let dims = vec2<f32>(textureDimensions(atlas));
            let tdx  = in.uv_scale * dsdx * dims;                              // texels per pixel step
            let tdy  = in.uv_scale * dsdy * dims;
            let rho  = max(length(tdx), length(tdy));
            lod_s    = clamp(log2(max(rho, 1.0)), 0.0, in.lod);
            let mg   = 0.5 * exp2(ceil(lod_s)) / dims;
            let hw   = max(abs(in.uv_scale) * tex_params.uv_extent - mg, vec2<f32>(0.0));
            uv = clamp(in.uv_base + s * in.uv_scale, in.uv_base - hw, in.uv_base + hw);
        } else {
            // Clamp to the tile's texel-centre range at the sampled level (CUDA: au ∈ [u0, u0+w−1.001]
            // before the +½), so bilinear taps never reach the neighbouring tile in the atlas.
            let lvl  = select(0.0, in.lod, tex_params.mip_mode != 0u);
            lod_s    = lvl;
            let dims = vec2<f32>(textureDimensions(atlas));
            let hw   = max(abs(in.uv_scale) * tex_params.uv_extent - 0.5 * exp2(lvl) / dims, vec2<f32>(0.0));
            uv = clamp(in.uv_base + s * in.uv_scale, in.uv_base - hw, in.uv_base + hw);
        }
        var rgba : vec4<f32>;
        if tex_params.mip_mode == 2u && tex_params.probe_mode == 0u {
            rgba = textureSampleGrad(atlas, atlas_samp, uv, layer, aniso_dx, aniso_dy);
        } else {
            // modes 0/1/3 (lod_s = 0 / per-surfel integer level / per-pixel fractional level); probe atlases
            // keep their own per-surfel trilinear LOD in in.lod.
            let lod_eff = select(lod_s, in.lod, tex_params.probe_mode != 0u && tex_params.mip_mode != 0u);
            rgba = textureSampleLevel(atlas, atlas_samp, uv, layer, lod_eff);
        }
        if tex_params.probe_mode == 3u {
            // Pair format: two surfels share one RGBA texel; this surfel decodes it with its own 3x4 matrix + bias
            // (record floats 6..20). The exporter folds the per-channel dequantisation into the matrix, so the header's
            // atlas_scale/offset are 1/0 and are not applied here.
            let b = (in.gauss_id & 0x3FFFFFFFu) * 21u + 6u;
            let r = vec4<f32>(rgba.r, rgba.g, rgba.b, rgba.a);
            color = color + hf3(vec3<f32>(
                dot(vec4<f32>(probe_recs[b + 0u], probe_recs[b + 1u], probe_recs[b + 2u],  probe_recs[b + 3u]),  r) + probe_recs[b + 12u],
                dot(vec4<f32>(probe_recs[b + 4u], probe_recs[b + 5u], probe_recs[b + 6u],  probe_recs[b + 7u]),  r) + probe_recs[b + 13u],
                dot(vec4<f32>(probe_recs[b + 8u], probe_recs[b + 9u], probe_recs[b + 10u], probe_recs[b + 11u]), r) + probe_recs[b + 14u]));
        } else {
            color = color + hf3(rgba.rgb) * hf(tex_params.atlas_scale) + hf3(hf(tex_params.atlas_offset));
        }
//#endif
    }
    return vec3<f32>(max(hf3(0.0), color + hf3(hf(tex_params.res_bias))));
}

fn shade(in: SplatIn, pos: vec2<f32>) -> ShadeOut {
    let g = shade_geom(in, pos);
    return ShadeOut(shade_color(in, g), g.a, g.zv);
}

// ---------------------------------------------------------------------------
// Sorted path (default): premultiplied output, blend order = radix-sorted
// instance order. Popping-prone when opaque surfels interpenetrate (per-splat
// center-depth global order vs per-pixel intersection order).
// ---------------------------------------------------------------------------
@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4<f32> {
    let sp = splat_in(in);
    let sh = shade(sp, in.position.xy);
    return vec4<f32>(sh.rgb, 1.0) * sh.a;
}

//#if LEAN
//#else
// ---------------------------------------------------------------------------
// Texture-aware upscaling (nest-splatting docs/UPSCALING_GRADIENT_AWARE.md, "green gather" mode).
// Second render target, same premultiplied back-to-front blend as the colour: (α·∂Y/∂x, α·∂Y/∂y, 0, α).
// The blend then yields Σ α_i T_i · slope_i, the image-space slope contributed by the surfel textures.
// slope_i = d(residual)/d(pixel) of the atlas at this fragment: one textureGather of the green channel
// (luminance proxy; no extra data, no bake step) gives the 2x2 texels around the sample, their bilinear
// derivative in texel units, chained with d(texel)/d(pixel) from the ray-splat at the neighbouring
// pixels. Units: residual per LOW-RES pixel, which is what the upscaler's Hermite slopes are in.
// ---------------------------------------------------------------------------
// Slope source (pipeline constant): 0 = green-channel gather of the colour atlas (no data, FD + λ·slope in the
// upscaler), 1 = P field in the alpha of a BC7 sidecar (vk_raster --grad 5), 2 = BC5 slope sidecar (dY/du, dY/dv per
// texel, vk_raster --grad 4). 1/2 are finetuned for slope-only Hermite and follow the Vulkan path exactly: uv clamped
// to the tile's texel-centre range, no magnification gate, luminance-weighted ReLU gate (in fs_slope).
override SLOPE_SRC : u32 = 0u;
@group(3) @binding(6) var                slope_tex    : texture_2d_array<f32>;
@group(3) @binding(7) var<uniform>       slope_params : vec4<f32>;   // scale_u, off_u, scale_v, off_v (P: scale_p in .x)

fn tex_slope(in: SplatIn, g: ShadeGeom, pos: vec2<f32>) -> vec2<f32> {
    if tex_params.atlas_enabled == 0u || (in.gauss_id & 0xC0000000u) != 0u || tex_params.probe_mode != 0u
       || in.uv_scale.x == 0.0 || in.uv_scale.y == 0.0 || g.lp {
        return vec2<f32>(0.0);
    }
    let pixf = floor(pos);
    let ix = intersect_uv(in, pixf + vec2<f32>(1.0, 0.0));
    let iy = intersect_uv(in, pixf + vec2<f32>(0.0, 1.0));
    if !ix.ok || !iy.ok { return vec2<f32>(0.0); }
    let dsdx = ix.s - g.s;
    let dsdy = iy.s - g.s;
    let dims = vec2<f32>(textureDimensions(atlas));
    let k    = in.uv_scale * dims;                      // texels per unit of surfel uv
    var dPu : f32; var dPv : f32;
    if SLOPE_SRC == 0u {
        let uv   = in.uv_base + g.s * in.uv_scale;
        // Only where the texture is MAGNIFIED: with more than ~1.5 texels per low-res pixel the bilinear slope of
        // the 2x2 footprint says nothing about the image (minified / grazing surfels) and overshoots.
        let tpp  = max(length(abs(k) * dsdx), length(abs(k) * dsdy));
        if tpp > 1.5 { return vec2<f32>(0.0); }
        // The gathered 2x2 footprint must stay inside this surfel's tile (else it mixes in a neighbour tile).
        let half = abs(in.uv_scale) * tex_params.uv_extent - 1.0 / dims;
        if any(abs(uv - in.uv_base) > half) { return vec2<f32>(0.0); }
        let f    = fract(uv * dims - 0.5);                 // position inside the gathered 2x2 footprint
        let g4   = textureGather(1, atlas, atlas_samp, uv, i32(in.layer));   // x (i0,j1) y (i1,j1) z (i1,j0) w (i0,j0)
        dPu = mix(g4.z - g4.w, g4.y - g4.x, f.y) * tex_params.atlas_scale;   // per texel, residual units
        dPv = mix(g4.x - g4.w, g4.y - g4.z, f.x) * tex_params.atlas_scale;
    } else {
        // Mip-matched slope (accel bit 14, ?slope_mip=1): fetch the sidecar at the surfel's colour mip level
        // (in.lod — computed by preprocess for the CURRENT render target, i.e. the low-res one under upscaling)
        // so the slope is the derivative of the texture band-limited to the render rate. Level 0 otherwise.
        let nlev = f32(textureNumLevels(slope_tex));
        var lvl  = 0.0;
        if (render_settings.accel_flags & 16384u) != 0u && tex_params.mip_mode == 1u {   // aniso (2) stores the level CAP in lod, not a level
            lvl = clamp(round(in.lod), 0.0, max(nlev - 1.0, 0.0));
        }
        let sc   = exp2(lvl);
        let dimsl = dims / sc;                               // texel grid of the sampled level
        // Same tile clamp as shade_color (CUDA / vk_raster: au in [u0, u0+w-1]) at the sampled level.
        let hw = max(abs(in.uv_scale) * tex_params.uv_extent - 0.5 * sc / dims, vec2<f32>(0.0));
        let uv = clamp(in.uv_base + g.s * in.uv_scale, in.uv_base - hw, in.uv_base + hw);
        if SLOPE_SRC == 1u {
            let f  = fract(uv * dimsl - 0.5);
            var g4 : vec4<f32>;
            if lvl == 0.0 {
                g4 = textureGather(3, slope_tex, atlas_samp, uv, i32(in.layer));
            } else {
                // textureGather is level-0 only: read the 2x2 texel centres of level \`lvl\` with point-exact
                // bilinear taps (x (i0,j1) y (i1,j1) z (i1,j0) w (i0,j0), the gather's component order).
                let c0 = (floor(uv * dimsl - 0.5) + 0.5) / dimsl;
                let du = vec2<f32>(1.0 / dimsl.x, 0.0); let dv = vec2<f32>(0.0, 1.0 / dimsl.y);
                g4 = vec4<f32>(textureSampleLevel(slope_tex, atlas_samp, c0 + dv,      i32(in.layer), lvl).a,
                               textureSampleLevel(slope_tex, atlas_samp, c0 + du + dv, i32(in.layer), lvl).a,
                               textureSampleLevel(slope_tex, atlas_samp, c0 + du,      i32(in.layer), lvl).a,
                               textureSampleLevel(slope_tex, atlas_samp, c0,           i32(in.layer), lvl).a);
            }
            // per texel OF THE SAMPLED LEVEL → per level-0 texel (k below is in level-0 texels per uv unit)
            dPu = mix(g4.z - g4.w, g4.y - g4.x, f.y) * slope_params.x / sc;
            dPv = mix(g4.x - g4.w, g4.y - g4.z, f.x) * slope_params.x / sc;
        } else {
            let t = textureSampleLevel(slope_tex, atlas_samp, uv, i32(in.layer), lvl).rg;
            dPu = t.x * slope_params.x + slope_params.y;
            dPv = t.y * slope_params.z + slope_params.w;
        }
        // Texel-rate gate (same idea as the green mode's 1.5 cut, soft): at grazing / minified fragments the
        // pixel step crosses more than a texel OF THE SAMPLED LEVEL, so the per-texel slope times that step is
        // texel noise amplified by the step length — the speckle on edge-on surfels. Full weight up to 1 texel
        // per pixel, zero from 2. (The Vulkan finetune path has no gate; magnified fragments are unchanged.)
        let tppl = max(length(abs(k) * dsdx), length(abs(k) * dsdy)) / sc;
        let gate = clamp(2.0 - tppl, 0.0, 1.0);
        dPu *= gate; dPv *= gate;
    }
    return vec2<f32>(dPu * k.x * dsdx.x + dPv * k.y * dsdx.y,
                     dPu * k.x * dsdy.x + dPv * k.y * dsdy.y);
}

struct SlopeOut {
    @location(0) c : vec4<f32>,
    @location(1) g : vec4<f32>,
};

@fragment
fn fs_slope(in: VertexOutput) -> SlopeOut {
    let sp = splat_in(in);
    let g  = shade_geom(sp, in.position.xy);
    let rgb = shade_color(sp, g);
    var sl = tex_slope(sp, g, in.position.xy);
    if SLOPE_SRC != 0u {   // channels clamped by the outer ReLU carry no slope (mode 0: rgb == 0 there)
        sl *= dot(vec3<f32>(0.299, 0.587, 0.114), select(vec3<f32>(0.0), vec3<f32>(1.0), rgb > vec3<f32>(0.0)));
    }
    return SlopeOut(vec4<f32>(rgb, 1.0) * g.a, vec4<f32>(sl, 0.0, 1.0) * g.a);
}

//#endif
// ---------------------------------------------------------------------------
// Two-pass "opaque layer + translucent front" path (?twopass=1, 2026-10-06,
// hardware depth 2026-10-07).
// Video-game style: pass 1 rasterises every surfel with the hardware depth
// test and keeps, per pixel, the NEAREST fragment whose kernel alpha exceeds
// \`thresh\` — its SV+atlas colour is written opaque into a depth32float-backed
// pass (no sort needed). Pass 2 draws the same sorted list again with the
// depth test LESS against that layer (read-only), so fragments at or behind
// the layer are rejected by the z-buffer — on hardware with early-Z before the
// fragment shader runs — and only the fragments in front are alpha-blended
// (sub-threshold by construction: anything above the threshold in front would
// have won pass 1). Pixels with no layer keep the clear depth (1.0) and
// composite exactly as the sorted path does.
//
// The depth comes from the VERTEX stage (HW_DEPTH build variant, see vs_main):
// the bound corners carry the surfel plane's z_ndc, which interpolates to the
// exact per-pixel ray/plane depth. The low-pass centre-depth fallback of the
// fragment path is not reproduced (sub-pixel splats test at their plane depth
// instead of their centre depth) — a negligible approximation.
// ---------------------------------------------------------------------------
struct CameraUniforms {
  view     : mat4x4<f32>,
  view_inv : mat4x4<f32>,
  proj     : mat4x4<f32>,
  proj_inv : mat4x4<f32>,
  viewport : vec2<f32>,
  focal    : vec2<f32>,
};
struct TwoPassParams {
  thresh : f32,   // kernel-alpha threshold for the opaque layer
  _p0    : f32,
  _p1    : u32,
  _p2    : u32,
};
@group(3) @binding(0) var<uniform> camera  : CameraUniforms;
@group(3) @binding(1) var<uniform> twopass : TwoPassParams;

// View-space depth of the surfel plane at screen position \`pix\` (vertex stage).
// EWA ellipsoids (top bit of gauss_id) are billboards at their centre depth.
// Where the plane is degenerate at the corner (behind the eye / conic expansion
// invalid) fall back to the centre depth so the quad stays drawable.
fn corner_depth(sp: SplatIn, pix: vec2<f32>) -> f32 {
    var z = sp.depth_plane.z;
    if (sp.gauss_id & 0xC0000000u) == 0u {   // EWA + --tex3d kernels: centre depth
        let is = intersect_uv(sp, pix);
        if is.ok {
            let zp = dot(sp.depth_plane, vec3<f32>(is.s, 1.0));
            if zp >= 0.2 { z = zp; }
        }
    }
    return max(z, 0.2);
}

// ---------------------------------------------------------------------------
// Histology overlay (histo-layer.ts, GaussianRenderer.histo): the sorted surfels are split per FRAGMENT against the
// depth layer of the overlay mesh, read as a texture. The test uses the same view depth the fragment shades with
// (ray/plane hit, CENTRE depth where the low-pass kernel wins), not the HW_DEPTH vertex z: interpolating the plane
// depth from the quad corners is wrong for edge-on surfels (a corner behind the eye falls back to the centre depth,
// and the low-pass footprint is not on the plane at all), which drew long translucent streaks of surfels that lie
// BEHIND the section over it (2026-12-09).
@group(3) @binding(2) var histo_depth : texture_depth_2d;

fn histo_in_front(zv: f32, fc: vec4<f32>) -> bool {
    let zl = textureLoad(histo_depth, vec2<i32>(fc.xy), 0);
    let zn = camera.proj[2][2] + camera.proj[3][2] / max(zv, 0.2);
    return zn < zl;
}

@fragment
fn fs_histo_front(in: VertexOutput) -> @location(0) vec4<f32> {
    let sp = splat_in(in);
    let sh = shade(sp, in.position.xy);
    if !histo_in_front(sh.zv, in.position) { discard; }
    return vec4<f32>(sh.rgb, 1.0) * sh.a;
}

@fragment
fn fs_histo_behind(in: VertexOutput) -> @location(0) vec4<f32> {
    let sp = splat_in(in);
    let sh = shade(sp, in.position.xy);
    if histo_in_front(sh.zv, in.position) { discard; }
    return vec4<f32>(sh.rgb, 1.0) * sh.a;
}

// Pass 1 — opaque layer. No blending; depth test LESS + write.
@fragment
fn fs_opaque(in: VertexOutput) -> @location(0) vec4<f32> {
    let sp = splat_in(in);
    let g  = shade_geom(sp, in.position.xy);
    if g.a <= twopass.thresh { discard; }
    let rgb = shade_color(sp, g);
    return vec4<f32>(rgb, 1.0);
}

// Pass 2 — translucent front, sorted back-to-front, premultiplied over the
// pass-1 image; depth test LESS against the layer (read-only). The threshold
// discard is redundant with the depth test (see above) and kept so the layer
// fragment itself can never blend twice.
@fragment
fn fs_front(in: VertexOutput) -> @location(0) vec4<f32> {
    let sp = splat_in(in);
    let g  = shade_geom(sp, in.position.xy);
    if g.a > twopass.thresh { discard; }
    let rgb = shade_color(sp, g);
    return vec4<f32>(rgb, 1.0) * g.a;
}

// ---------------------------------------------------------------------------
// Overdraw counters (the "Overdraw" view): each entry point adds 1.0 to an
// r16float target under additive blending, so the target holds per-pixel
// fragment counts (exact up to 2048). \`raster\` counts every fragment the
// rasteriser invokes (no discards); \`shaded\` counts fragments that survive
// every cull, i.e. the ones that pay for the colour stage. The two-pass
// variants pair with the same depth states as fs_opaque / fs_front, so with
// early-Z the counts show what the z-buffer rejected.
// ---------------------------------------------------------------------------
@fragment
fn fs_count_raster(in: VertexOutput) -> @location(0) vec4<f32> {
    return vec4<f32>(1.0);
}
@fragment
fn fs_count_shaded(in: VertexOutput) -> @location(0) vec4<f32> {
    let sp = splat_in(in);
    let g  = shade_geom(sp, in.position.xy);
    if g.a < 0.0 { discard; }   // keeps the geometry stage live; never true
    return vec4<f32>(1.0);
}
@fragment
fn fs_count_opaque(in: VertexOutput) -> @location(0) vec4<f32> {
    let sp = splat_in(in);
    let g  = shade_geom(sp, in.position.xy);
    if g.a <= twopass.thresh { discard; }
    return vec4<f32>(1.0);
}
@fragment
fn fs_count_front(in: VertexOutput) -> @location(0) vec4<f32> {
    let sp = splat_in(in);
    let g  = shade_geom(sp, in.position.xy);
    if g.a > twopass.thresh { discard; }
    return vec4<f32>(1.0);
}


// ---------------------------------------------------------------------------
// Re-fetch upscaling (?up=refetch; nest-splatting scripts/topk_refetch_eval.py, docs/UPSCALING_GRADIENT_AWARE.md).
// The low-res pass keeps, per low-res pixel, the RF_K front-most surfels whose kernel alpha reaches rf.thr and their
// exact blend weights w = alpha * T; the full-res pass then upscales the low-res colour with FD-Hermite and adds, for
// each of the 4 low-res pixels around the output pixel (bilinear weights) and each kept surfel,
//     w * (feat(uv at the output pixel) - feat(uv at the low-res pixel)),
// i.e. the surfel's own texture re-fetched at the output pixel's exact ray/plane uv. Pass order per frame:
//   1. fs_refetch_select  — atomicMax insertion of (rank + 1) into RF_K slots (larger rank = nearer, back-to-front sort)
//   2. fs_refetch_cw      — colour + slot weights in one blended pass: only slot k's surfel writes alpha into channel k,
//                           every fragment attenuates it (premultiplied over), so channel k ends at alpha_k * T_k
//   3. fs_refetch_up      — full-res fullscreen pass (vs_rf_full)
//#if LEAN
//#else
// ---------------------------------------------------------------------------
const RF_K : u32 = 4u;
struct RefetchParams { wl : u32, hl : u32, W : u32, H : u32, thr : f32, gain : f32, edge : u32, _p1 : u32 };
@group(3) @binding(10) var<storage, read_write> rf_keys : array<atomic<u32>>;
@group(3) @binding(11) var<uniform>             rf      : RefetchParams;
@group(3) @binding(12) var                      rf_wa   : texture_2d<f32>;
@group(3) @binding(13) var                      rf_wb   : texture_2d<f32>;
@group(3) @binding(14) var                      rf_low  : texture_2d<f32>;
@group(3) @binding(15) var                      rf_wc   : texture_2d<f32>;

fn rf_base(pos: vec2<f32>) -> u32 {
    let p = vec2<u32>(floor(pos));
    return (min(p.y, rf.hl - 1u) * rf.wl + min(p.x, rf.wl - 1u)) * RF_K;
}

@fragment
fn fs_refetch_select(in: VertexOutput) -> @location(0) vec4<f32> {
    let sp = splat_in(in);
    let g  = shade_geom(sp, in.position.xy);
    if g.a >= rf.thr {
        let base = rf_base(in.position.xy);
        var v = in.rank + 1u;
        for (var k = 0u; k < RF_K; k++) {
            let old = atomicMax(&rf_keys[base + k], v);
            if old == 0u { break; }
            v = min(old, v);         // the smaller of the two moves on to the next slot
        }
    }
    return vec4<f32>(0.0);
}

struct RefetchOut {
    @location(0) c  : vec4<f32>,
    @location(1) wa : vec4<f32>,
    @location(2) wb : vec4<f32>,
    @location(3) wc : vec4<f32>,
};

// Targets after the blend: wa = (w0, w1, w2), wb = (w3, S.r, S.g), wc = (S.b, -, -), with w_k = alpha_k T_k of slot k
// and S = sum_k w_k feat_k (the slots' share of the low-res colour) — premultiplied over gives both directly.
@fragment
fn fs_refetch_cw(in: VertexOutput) -> RefetchOut {
    let sp  = splat_in(in);
    let g   = shade_geom(sp, in.position.xy);
    let rgb = shade_color(sp, g);
    let base = rf_base(in.position.xy);
    let key  = in.rank + 1u;
    var m = vec4<f32>(0.0);
    for (var k = 0u; k < RF_K; k++) {
        if atomicLoad(&rf_keys[base + k]) == key { m[k] = 1.0; }
    }
    let inslot = min(1.0, m.x + m.y + m.z + m.w);
    let sf = rgb * inslot;
    return RefetchOut(vec4<f32>(rgb, 1.0) * g.a, vec4<f32>(m.xyz, 1.0) * g.a,
                      vec4<f32>(m.w, sf.r, sf.g, 1.0) * g.a, vec4<f32>(sf.b, 0.0, 0.0, 1.0) * g.a);
}

// Kernel alpha of 2D surfel \`in\` at (fractional) low-res pixel \`pixf\`, for a render whose pixels are 1/lp_scale of a
// low-res pixel (the screen-space low-pass width scales with the render's pixel size); 0 where the fragment path
// discards. Same formula as shade_geom's 2D branch (pixf = the pixel index there), without the depth test.
fn rf_alpha(in: SplatIn, isect: Isect, pixf: vec2<f32>, lp_scale: f32) -> f32 {
    if !isect.ok { return 0.0; }
    let rho3d = dot(isect.s, isect.s);
    let d_pix = (in.center_pix - pixf) * lp_scale;
    let rho2d = FILTER_INV_SQUARE * dot(d_pix, d_pix);
    let alp = exp(-rho2d * 0.5);
    var ab : f32;
    if BETA_KERNEL == 0u {
        ab = exp(-rho3d * 0.5);
    } else if rho3d >= K_BETA_SQ + 1e-6 {
        ab = 0.0;
    } else {
        let bs = max(0.0, 1.0 - rho3d / K_BETA_SQ);
        ab = select(pow(bs, in.shape), alp, bs <= 0.0);   // pow only where the base is positive
    }
    let b = min(0.99, in.color.a * max(ab, alp));
    return select(b, 0.0, b < 1.0 / 255.0);
}

@vertex
fn vs_rf_full(@builtin(vertex_index) i: u32) -> @builtin(position) vec4<f32> {
    var pos = array<vec2<f32>, 3>(vec2<f32>(-1.0, -1.0), vec2<f32>(3.0, -1.0), vec2<f32>(-1.0, 3.0));
    return vec4<f32>(pos[i], 0.0, 1.0);
}
fn rf_f(x: i32, y: i32) -> vec3<f32> {
    return textureLoad(rf_low, vec2<i32>(clamp(x, 0, i32(rf.wl) - 1), clamp(y, 0, i32(rf.hl) - 1)), 0).rgb;
}
fn rf_gx(x: i32, y: i32) -> vec3<f32> {
    if (x <= 0) { return rf_f(1, y) - rf_f(0, y); }
    if (x >= i32(rf.wl) - 1) { return rf_f(x, y) - rf_f(x - 1, y); }
    return 0.5 * (rf_f(x + 1, y) - rf_f(x - 1, y));
}
fn rf_gy(x: i32, y: i32) -> vec3<f32> {
    if (y <= 0) { return rf_f(x, 1) - rf_f(x, 0); }
    if (y >= i32(rf.hl) - 1) { return rf_f(x, y) - rf_f(x, y - 1); }
    return 0.5 * (rf_f(x, y + 1) - rf_f(x, y - 1));
}
fn rf_gxy(x: i32, y: i32) -> vec3<f32> {
    if (y <= 0) { return rf_gx(x, 1) - rf_gx(x, 0); }
    if (y >= i32(rf.hl) - 1) { return rf_gx(x, y) - rf_gx(x, y - 1); }
    return 0.5 * (rf_gx(x, y + 1) - rf_gx(x, y - 1));
}

@fragment
fn fs_refetch_up(@builtin(position) fc: vec4<f32>) -> @location(0) vec4<f32> {
    let X = fc.x - 0.5; let Y = fc.y - 0.5;
    let rx = f32(rf.wl) / f32(rf.W); let ry = f32(rf.hl) / f32(rf.H);
    let x = (X + 0.5) * rx - 0.5; let y = (Y + 0.5) * ry - 0.5;     // output pixel in low-res pixel coordinates
    // FD-Hermite base (same as the upscaler's mode 2)
    let sx = clamp(x, 0.0, f32(rf.wl) - 1.0); let sy = clamp(y, 0.0, f32(rf.hl) - 1.0);
    let i0 = clamp(i32(floor(sx)), 0, max(i32(rf.wl) - 2, 0)); let j0 = clamp(i32(floor(sy)), 0, max(i32(rf.hl) - 2, 0));
    let tx = clamp(sx - f32(i0), 0.0, 1.0); let ty = clamp(sy - f32(j0), 0.0, 1.0);
    let tx2 = tx * tx; let tx3 = tx2 * tx; let ty2 = ty * ty; let ty3 = ty2 * ty;
    let Hx = vec2<f32>(2.0 * tx3 - 3.0 * tx2 + 1.0, -2.0 * tx3 + 3.0 * tx2); let Gx = vec2<f32>(tx3 - 2.0 * tx2 + tx, tx3 - tx2);
    let Hy = vec2<f32>(2.0 * ty3 - 3.0 * ty2 + 1.0, -2.0 * ty3 + 3.0 * ty2); let Gy = vec2<f32>(ty3 - 2.0 * ty2 + ty, ty3 - ty2);
    var c = vec3<f32>(0.0);
    for (var b = 0; b < 2; b++) {
        for (var a = 0; a < 2; a++) {
            let i = i0 + a; let j = j0 + b;
            c += rf_f(i, j) * (Hx[a] * Hy[b]) + rf_gx(i, j) * (Gx[a] * Hy[b]) + rf_gy(i, j) * (Hx[a] * Gy[b]) + rf_gxy(i, j) * (Gx[a] * Gy[b]);
        }
    }
    // Re-fetch correction over the 4 surrounding low-res records (bilinear weights bw, edge-clamped like the prototype).
    // Texture term:  sum_n bw_n (sum_k w'_nk f_hi(surfel_nk) - S_n),  S_n = sum_k w_nk f_lo,nk (stored by fs_refetch_cw),
    // so only the full-res side is evaluated here: one unpack, one ray/plane intersection, one atlas fetch per slot.
    // (A merge of the 4 neighbours' slots by surfel was tried and was 6x SLOWER: runtime-indexed local arrays spill.)
    // Edge recompose (rf.edge): w'_k = alpha'_k T'_k with alpha'_k the kernel alpha re-evaluated at the OUTPUT pixel
    // (native low-pass width) and T'_k = T_k * prod_{j<k} (1 - alpha'_j) / (1 - alpha_j) — the stack re-chained with the
    // sub-threshold leaks kept; T_k = w_k / alpha_k from the stored weight and the alpha recomputed at the low-res pixel.
    // What is behind the stack, R_n = C_lo,n - S_n = T_K,n B_n, is rescaled to the new transmittance with ONE behind
    // colour per output pixel, B = sum bw R / sum bw T_K, regularised towards the Hermite colour where every
    // neighbour's stack is opaque (nothing known behind it). edge = 0 reproduces the plain texture re-fetch exactly.
    var corr = vec3<f32>(0.0);
    if rf.gain > 0.0 && tex_params.atlas_enabled != 0u && tex_params.probe_mode == 0u {
        let fx0 = floor(x); let fy0 = floor(y);
        let fx = x - fx0; let fy = y - fy0;
        let pix_hi = vec2<f32>(x, y);
        let lp = f32(rf.W) / f32(rf.wl);          // output pixels per low-res pixel
        let edge = rf.edge != 0u;
        var rsum = vec3<f32>(0.0); var tk_sum = 0.0; var tkp_sum = 0.0;
        for (var b = 0; b < 2; b++) {
            for (var a = 0; a < 2; a++) {
                let li = clamp(i32(fx0) + a, 0, i32(rf.wl) - 1); let lj = clamp(i32(fy0) + b, 0, i32(rf.hl) - 1);
                let bw = select(1.0 - fx, fx, a == 1) * select(1.0 - fy, fy, b == 1);
                if bw <= 0.0 { continue; }
                let q = vec2<i32>(li, lj);
                let wa = textureLoad(rf_wa, q, 0); let wb = textureLoad(rf_wb, q, 0); let wc = textureLoad(rf_wc, q, 0);
                let s_n = vec3<f32>(wb.g, wb.b, wc.r);
                var acc = -s_n;
                let wk = vec4<f32>(wa.r, wa.g, wa.b, wb.r);
                let base = (u32(lj) * rf.wl + u32(li)) * RF_K;
                let pix_lo = vec2<f32>(f32(li), f32(lj));
                var rho = 1.0; var tk = 1.0; var tkp = 1.0;
                for (var k = 0u; k < RF_K; k++) {
                    let key = atomicLoad(&rf_keys[base + k]);
                    if key == 0u { break; }
                    let sp = unpack_splat(splats_2d[indices[key - 1u]]);
                    var w_new = wk[k];
                    var hi = intersect_uv(sp, pix_hi);
                    if edge && (sp.gauss_id & 0xC0000000u) == 0u {
                        let a_lo = max(rf_alpha(sp, intersect_uv(sp, pix_lo), pix_lo, 1.0), 1e-3);
                        let a_hi = rf_alpha(sp, hi, pix_hi, lp);
                        let t_k = wk[k] / a_lo;                 // transmittance in front of slot k at low res (leaks included)
                        w_new = a_hi * rho * t_k;
                        tk  = t_k * (1.0 - a_lo);
                        tkp = rho * t_k * (1.0 - a_hi);
                        rho *= (1.0 - a_hi) / max(1.0 - a_lo, 0.01);
                    }
                    if w_new <= 0.0 { continue; }
                    if !hi.ok { hi = intersect_uv(sp, pix_lo); }   // rare conic-validity edge: no re-fetch
                    var su = hi.s;
                    if (sp.gauss_id & 0x40000000u) != 0u { let r2 = dot(su, su); if r2 > 9.0 { su = su * sqrt(9.0 / r2); } }   // tex3d disc clamp
                    // EWA rows (top bit) skip the atlas inside shade_color: f = base colour = their f_lo, exact.
                    acc += w_new * shade_color(sp, ShadeGeom(su, 1.0, 1.0, false, pix_hi));
                }
                corr += bw * acc;
                if edge {
                    rsum += bw * (rf_f(li, lj) - s_n);
                    tk_sum += bw * tk; tkp_sum += bw * tkp;
                }
            }
        }
        if edge {
            let eps = 0.05;
            let behind = (rsum + eps * c) / (tk_sum + eps);
            corr += (tkp_sum - tk_sum) * behind;
        }
    }
    return vec4<f32>(max(c + rf.gain * corr, vec3<f32>(0.0)), 1.0);
}

//#endif
`,Qn=`const WG_SIZE = 256u;
const TILE_SIZE = 256u;
override RS_RADIX_LOG2 = 8u;  // 2 bit radices
override RS_RADIX_SIZE = 1u << RS_RADIX_LOG2;    // 4 entries into the radix table

struct GeneralInfo{
  keys_size : u32,  dispatch_x: u32, dispatch_y: u32, dispatch_z: u32,
  l0_x : u32, l0_y : u32, l0_z : u32, l0_t : u32, // t0
  l1_x : u32, l1_y : u32, l1_z : u32, l1_t : u32, // t1
};

struct DrawIndirect {
    vertex_count: u32,
    instance_count: u32,
    first_vertex: u32,
    first_instance: u32,
}

@group(0) @binding(0) var<storage, read_write> infos: GeneralInfo;
@group(0) @binding(1) var<storage, read_write> draw_indirect: DrawIndirect;

@compute @workgroup_size(1)
fn write_dispatch_triples(
    @builtin(workgroup_id)        wid: vec3<u32>,
    @builtin(local_invocation_id) lid: vec3<u32>
) {
    if wid.x == 0u && lid.x == 0u {
        draw_indirect.instance_count = infos.keys_size;
        // Histogram/Scatter dispatch X (elements divided by WG_SIZE)
        infos.dispatch_x = (infos.keys_size + WG_SIZE - 1u) / WG_SIZE;
        infos.dispatch_y = 1u;
        infos.dispatch_z = 1u;

        // Two-level tile counts
        let t0 = (infos.dispatch_x + TILE_SIZE - 1u) / TILE_SIZE;
        let t1 = (t0 + TILE_SIZE - 1u) / TILE_SIZE;

        // Triples for L0/L1 plus t0/t1
        infos.l0_x = t0; infos.l0_y = RS_RADIX_SIZE; infos.l0_z = 1u; infos.l0_t = t0;
        infos.l1_x = t1; infos.l1_y = RS_RADIX_SIZE; infos.l1_z = 1u; infos.l1_t = t1;
    }
}`,es=`// 2DGS surfel cull pass — forked from gaussian_cull.wgsl.
//
// Reads per-Gauss \`Surfel\` (position + 2D scale + rotation + opacity + shape),
// builds the transmat T = (splat2world)^T · world2ndc · ndc2pix, computes the
// axis-aligned screen-space bbox via compute_aabb, AABB-culls against the
// viewport, and writes the alive Gauss compactly into:
//   • splats_2d  : Splat2DGS (Tu/Tv/Tw + opacity + pos + extent + depth_plane + gauss_id + shape)
//   • sh_solvers : SHSolver  (view_dir + opacity + gauss_id, for later SH/SV eval)
//   • sort_depths/sort_indices : keys & payload for radix sort
//
// Compaction uses workgroup-local prefix sum + a single atomicAdd per workgroup
// to allocate the output offset. No inter-workgroup spin-wait.

struct GeneralInfo {
  keys_size  : atomic<u32>,
  dispatch_x : u32, dispatch_y : u32, dispatch_z : u32,
  l0_x : u32, l0_y : u32, l0_z : u32, l0_t : u32,
  l1_x : u32, l1_y : u32, l1_z : u32, l1_t : u32,
};

const WG_SIZE : u32 = 256u;

struct CameraUniforms {
  view     : mat4x4<f32>,
  view_inv : mat4x4<f32>,
  proj     : mat4x4<f32>,
  proj_inv : mat4x4<f32>,
  viewport : vec2<f32>,
  focal    : vec2<f32>,
};

// 32-byte input surfel (matches PLY worker output).
//
// IMPORTANT: WGSL would naturally size this struct at 28 bytes (3 f32 +
// 4 u32, all 4-aligned) with \`array<Surfel>\` stride 28, but the JS-side
// SurfelPlyParser writes 32 bytes per record (xyz f32 + 4 u32 + 1 pad u32).
// Without the explicit \`_pad\` field below, surfel N would read at offset
// N*28 in WGSL while JS wrote it at N*32 — every surfel past #0 ends up
// reading garbage from the middle of an earlier record. That single
// alignment bug is what made the renderer look completely broken.
struct Surfel {
  x : f32, y : f32, z : f32,
  opacity_shape : u32,            // 2× f16: [opacity, shape]
  scale_rot     : array<u32, 3>,  // 6× f16: [scale_x, scale_y, rot_w, rot_x, rot_y, rot_z]
  // \`--method mixed_3d\` aux word — was \`_pad\` before mixed_3d. JS PLY parser
  // writes 1 (is_textured=true, scale_z=0) for every Gauss in pre-mixed_3d
  // bundles, so the textured branch below is bit-identically the old path
  // (the EWA branch is gated on \`(aux >> 16) & 1 == 0u\`).
  //   bits  0..15 : scale_z (f16, exp'd from log-space PLY column);
  //                 ignored when is_textured = 1.
  //   bit      16 : is_textured (1 = 2DGS surfel + atlas residual path;
  //                              0 = mixed_3d untextured 3D EWA ellipsoid).
  //   bits 17..31 : reserved.
  aux           : u32,
};

// 96-byte output splat. Extended 2026-07-23 with atlas-UV precomp fields
// (uv_base_*, uv_scale_*, layer) that preprocess_2dgs.wgsl fills once per
// alive Gauss so the fragment shader can do \`uv = uv_base + s * uv_scale\`
// and a single HW texture fetch — kills 5 storage-buffer reads + 2 fp32
// divides per fragment on the atlas path. Cull just zero-initialises the
// new fields; preprocess overwrites.
//
// Stride must match preprocess_2dgs.wgsl + render_2dgs.wgsl + the host TS
// (\`C_SIZE_2D_SPLAT = 96\` in gaussian-renderer.ts).
struct Splat2DGS {
  tu_x : f32, tu_y : f32, tu_z : f32,
  tv_x : f32, tv_y : f32, tv_z : f32,
  tw_x : f32, tw_y : f32, tw_z : f32,
  opacity      : f32,
  pos          : u32, // 2× i16 center_pix in ¼-px units (pack_center / unpack_center)
  extent       : u32, // 2× f16 extent_pix
  color_rg     : u32, // 2× f16, written by preprocess
  color_b_shape: u32, // 2× f16, .x=color.b .y=shape
  gauss_id     : u32,
  depth_u      : f32,
  depth_v      : f32,
  depth_center : f32,
  uv_base_x    : f32,
  uv_base_y    : f32,
  uv_scale_x   : f32,
  uv_scale_y   : f32,
  layer        : u32,
  _pad         : u32,
};

// 12-byte solver — view dir + opacity + idx. Preprocess reads this to evaluate
// per-frame view-dependent color and writes the result into Splat2DGS.color_*.
struct SHSolver {
  dir_xy        : u32, // 2× f16 = [dir.x, dir.y]
  dir_z_opacity : u32, // 2× f16 = [dir.z, opacity]
  idx           : u32, // gauss_id (input vertex index)
};

// 32-byte RenderSettings (matches render-settings.ts canonical layout).
//   word at offset 8 = accel_flags
//     bit 0 → OAC: opacity-aware cutoff (shrink k per-surfel by opacity·shape)
//     bit 1 → SPR: sub-pixel rejection (drop tiny low-opacity surfels)
//     bit 2 → BFC: backface cull (drop surfels where normal points away from
//             camera; only safe on 1-sided bakes — many 2DGS bakes train
//             double-sided so leave OFF unless visually verified)
struct RenderSettings {
  canvas_size      : vec2<u32>,
  accel_flags      : u32,
  _pad0            : u32,
  gaussian_scaling : f32,
  kernel_size      : f32,
  mip_spatting     : u32,
  walltime         : f32,
  // --xclip (2026-11-04): exact half-space clip, camera space. clip_plane = (a,b,c,d) with the
  // fragment REMOVED where a*x+b*y+c*z+d > 0 at its ray-surfel hit (kept half n.x+d <= 0, the
  // nest-splatting Camera.clip_plane convention, transformed per frame by the host).
  // clip_intr = (fx, fy, cx, cy) in render-target pixels; clip_intr.x == 0 => clip off.
  clip_plane       : vec4<f32>,
  clip_intr        : vec4<f32>,
};

@group(0) @binding(0) var<uniform> camera          : CameraUniforms;
@group(0) @binding(1) var<uniform> render_settings : RenderSettings;

@group(1) @binding(0) var<storage, read>       surfels   : array<Surfel>;
@group(1) @binding(1) var<storage, read_write> splats_2d : array<Splat2DGS>;

@group(2) @binding(0) var<storage, read_write> sort_infos    : GeneralInfo;
@group(2) @binding(1) var<storage, read_write> sort_depths   : array<u32>;
@group(2) @binding(2) var<storage, read_write> sort_indices  : array<u32>;
@group(2) @binding(3) var<storage, read_write> sh_solvers    : array<SHSolver>;

// Backface-cull params (centroid-oriented BFC — matches nest-splatting's
// train.py --backface_cull + the CUDA lean_occ set_backface_cull):
//   n_out = disc_normal * sign(dot(disc_normal, pos − centroid))
//   cull when dot(normalize(pos − cam), n_out) > cos_thr
// cos_thr > 1.0 is the OFF sentinel → the ACCEL_BFC bit falls back to the
// legacy sign-naive test (old bundles keep their behavior). Host seeds the
// centroid from the loaded surfel cloud's mean at boot.
struct BfcParams {
  cos_thr : f32,
  cx : f32, cy : f32, cz : f32,
};
@group(3) @binding(1) var<uniform> bfc_params : BfcParams;
//#if CONES
// Learned visibility cones (nest-splatting --learn_cull, bundle chunk kind 6): one u32 per surfel,
// low byte = side-0 cos threshold, next byte = side-1, both round(c / cmax * 255). cone_params =
// (enabled, band, cmax, 0). Side 0 = the camera sees the + normal side (dot(view_dir, n) > 0).
@group(3) @binding(3) var<storage, read> cone_thr : array<u32>;
@group(3) @binding(4) var<uniform> cone_params : vec4<f32>;
//#endif
//#if STATIC_KEYS
// Fixed per-surfel sort keys (portal background): > 0 replaces the live view depth as the
// radix-sort key, so these surfels keep one global order however the camera moves.
@group(3) @binding(2) var<storage, read> static_keys : array<f32>;
//#endif

// Splat2DGS.pos: centre in ¼-px units as two i16 (low = x, high = y).
// Exact integer grid (pack2x16snorm's 1/32767 scale is NOT a ¼-px grid and
// drifts 0.12 px by x = 4000). Unpack in render_2dgs.wgsl: unpack_center.
fn pack_center(c: vec2<f32>) -> u32 {
    let q = vec2<i32>(round(c * 4.0));
    return (u32(q.x) & 0xFFFFu) | (u32(q.y) << 16u);
}

fn quat_to_rotmat(q: vec4<f32>) -> mat3x3<f32> {
    let qn = q * inverseSqrt(max(dot(q, q), 1e-20));
    let w = qn.x; let x = qn.y; let y = qn.z; let z = qn.w;
    let x2 = x*x; let y2 = y*y; let z2 = z*z;
    let xy = x*y; let xz = x*z; let yz = y*z;
    let wx = w*x; let wy = w*y; let wz = w*z;
    return mat3x3<f32>(
        vec3<f32>(1.0 - 2.0*(y2 + z2), 2.0*(xy + wz),       2.0*(xz - wy)),
        vec3<f32>(2.0*(xy - wz),       1.0 - 2.0*(x2 + z2), 2.0*(yz + wx)),
        vec3<f32>(2.0*(xz + wy),       2.0*(yz - wx),       1.0 - 2.0*(x2 + y2))
    );
}

// Opacity-aware cutoff (OAC) — BetaScaled kernel.
// The fragment shader discards when \`opacity · (1 − ρ²/k²)^shape < 1/255\`.
// Solve for ρ:
//   k_eff = k · √(1 − (1/(255·opa))^(1/shape))
// Tighter than the compact-support k, especially for low-opacity surfels.
// Returns at least 0.5 to avoid the bbox shrinking below the minimum quad
// the vertex shader applies.
fn opacity_aware_cutoff(k: f32, opacity: f32, shape: f32) -> f32 {
    let inv = 1.0 / (255.0 * max(opacity, 1.0 / 255.0));
    let inv_pow = pow(inv, 1.0 / max(shape, 1e-3));
    let inside = max(0.0, 1.0 - inv_pow);
    return max(0.5, k * sqrt(inside));
}

// Opacity-aware cutoff — Gaussian kernel (--kernel gaussian, shape == 0).
// Solve \`α · exp(-ρ²/2) = 1/255\` → ρ = √(2·log(255·α)).
// For α = 1 → ρ ≈ 3.33; α = 0.5 → 3.0; α = 0.1 → 2.5. Tighter than the
// hardcoded 3.0 in the beta path's caller for low-α surfels, which is
// exactly the win we want on Gaussian bakes (loose binning was leaving the
// SnugBox+AccuTile pass over-emitting tiles for these). Same 0.5 floor.
fn opacity_aware_cutoff_gaussian(opacity: f32) -> f32 {
    let log_term = log(255.0 * max(opacity, 1.0 / 255.0));
    return max(0.5, sqrt(2.0 * log_term));
}

// Axis-aligned bbox of the projected disk via the standard transmat conic
// (matches CUDA \`compute_aabb\` in diff_surfel_bake_render). Returns
// (cx, cy, hx, hy) in pixel coords. hx<0 ⇒ degenerate (caller culls).
fn compute_aabb(T: mat3x3<f32>, cutoff: f32) -> vec4<f32> {
    let t = vec3<f32>(cutoff * cutoff, cutoff * cutoff, -1.0);
    let d = dot(t, T[2] * T[2]);
    if d >= 0.0 { return vec4<f32>(0.0, 0.0, -1.0, -1.0); }
    let f = (1.0 / d) * t;
    let p  = vec2<f32>(dot(f, T[0] * T[2]), dot(f, T[1] * T[2]));
    let h0 = p * p - vec2<f32>(dot(f, T[0] * T[0]), dot(f, T[1] * T[1]));
    if any(h0 < vec2<f32>(0.0)) { return vec4<f32>(0.0, 0.0, -1.0, -1.0); }
    let h = sqrt(h0);
    return vec4<f32>(p.x, p.y, h.x, h.y);
}

// SnugBox AABB — same ellipse, computed via the cross-product / quadratic
// form Q(p) = A·px² + 2B·px·py + E·py² + 2D·px + 2F·py + G ≤ 0 with
// coefficients derived from {n0,n1,n2} = {Tv×Tw, Tw×Tu, Tu×Tv}. Numerically
// stable: doesn't catastrophically lose digits on edge-on splats where the
// standard \`compute_aabb\` returns negative axes (caller would cull). Ports
// directly from Halloumi-web-splat's preprocess_2dgs.wgsl::compute_aabb_snugbox.
// On bonsai's foreground glass orb this recovers ~12% of foreground pixels.
fn compute_aabb_snugbox(T: mat3x3<f32>, cutoff: f32) -> vec4<f32> {
    let k_sq = cutoff * cutoff;
    let Tu = T[0];
    let Tv = T[1];
    let Tw = T[2];

    let n0 = cross(Tv, Tw);  // coef of px
    let n1 = cross(Tw, Tu);  // coef of py
    let n2 = cross(Tu, Tv);  // constant

    let A_ = n0.x*n0.x + n0.y*n0.y - k_sq * n0.z*n0.z;
    let B_ = n0.x*n1.x + n0.y*n1.y - k_sq * n0.z*n1.z;
    let E_ = n1.x*n1.x + n1.y*n1.y - k_sq * n1.z*n1.z;
    let D_ = n0.x*n2.x + n0.y*n2.y - k_sq * n0.z*n2.z;
    let F_ = n1.x*n2.x + n1.y*n2.y - k_sq * n1.z*n2.z;

    let det = A_*E_ - B_*B_;
    if !(det > 0.0) || !(A_ > 0.0) || !(E_ > 0.0) {
        return vec4<f32>(0.0, 0.0, -1.0, -1.0);
    }

    // Center p = ellipse gradient zero (Cramer on ∇Q = 0).
    let p_x = (B_*F_ - E_*D_) / det;
    let p_y = (B_*D_ - A_*F_) / det;

    // t = -Q(p). Evaluating via the cross-product form (each component
    // O(1) after gradient cancellation) keeps ~7 more digits than the
    // direct (D·p + F·p + G) form.
    let cx_p = p_x*n0.x + p_y*n1.x + n2.x;
    let cy_p = p_x*n0.y + p_y*n1.y + n2.y;
    let cz_p = p_x*n0.z + p_y*n1.z + n2.z;
    let t_   = -(cx_p*cx_p + cy_p*cy_p - k_sq * cz_p*cz_p);
    if !(t_ > 0.0) {
        return vec4<f32>(0.0, 0.0, -1.0, -1.0);
    }

    // Axis-aligned bbox half-extents of the centered ellipse:
    //   max |px| s.t. A·dx² + 2B·dx·dy + E·dy² ≤ t  ⇒  dx² = t·E / det
    let hx = sqrt(t_ * E_ / det);
    let hy = sqrt(t_ * A_ / det);
    return vec4<f32>(p_x, p_y, hx, hy);
}

// \`--method mixed_3d\` untextured EWA 3D-ellipsoid projection. Ports the
// FastGS-verbatim path I just landed in diff_surfel_bake_render's CUDA
// preprocess (cuda_rasterizer/forward.cu compute_ewa_conic + the AccuTile
// AABB block I added at forward.cu:617). Returns:
//   .xy   = pixel-space center (CUDA convention — same as compute_aabb_snugbox);
//   .zw   = per-axis tight half-extents (in pixels).
// Conic (a, b, c) = inverse 2D covariance is returned via out_conic; degenerate
// conics return half-extent < 0 so the caller culls.
fn compute_ewa_cov2d_pixel(
    xyz: vec3<f32>,
    scales: vec3<f32>,           // (sx, sy, sz), already exp'd from log-space + multiplied by gaussian_scaling.
    rot: vec4<f32>,
    camspace: vec3<f32>,         // camera-space position (camera.view * xyz).xyz
    opacity: f32,
    out_conic: ptr<function, vec3<f32>>,
    out_coef: ptr<function, f32>,
) -> vec4<f32> {
    *out_coef = 1.0;
    // World covariance Σw = R · diag(sx²,sy²,sz²) · Rᵀ. Quat → R.
    let R = quat_to_rotmat(rot);
    let s2 = scales * scales;
    let r0 = R[0]; let r1 = R[1]; let r2 = R[2];

    // Σw is symmetric 3x3 — keep 6 components.
    let cw_xx = s2.x*r0.x*r0.x + s2.y*r1.x*r1.x + s2.z*r2.x*r2.x;
    let cw_xy = s2.x*r0.x*r0.y + s2.y*r1.x*r1.y + s2.z*r2.x*r2.y;
    let cw_xz = s2.x*r0.x*r0.z + s2.y*r1.x*r1.z + s2.z*r2.x*r2.z;
    let cw_yy = s2.x*r0.y*r0.y + s2.y*r1.y*r1.y + s2.z*r2.y*r2.y;
    let cw_yz = s2.x*r0.y*r0.z + s2.y*r1.y*r1.z + s2.z*r2.y*r2.z;
    let cw_zz = s2.x*r0.z*r0.z + s2.y*r1.z*r1.z + s2.z*r2.z*r2.z;

    // T = J · W, where W is the view rotation submatrix and J is the FastGS
    // Jacobian of the perspective projection at camera-space position t:
    //   J = [[fx/t.z,    0,    -fx·t.x/t.z²],
    //        [   0,   fy/t.z,  -fy·t.y/t.z²],
    //        [   0,      0,         0      ]]   (last row dropped)
    // Σs (screen-space 2D cov) = T · Σw · Tᵀ.
    let t  = camspace;
    let tz = sign(t.z) * max(abs(t.z), 1e-6);   // protect against /0 without flipping sign
    let zi = 1.0 / tz;
    let fx = camera.focal.x;
    let fy = camera.focal.y;
    let view_R = mat3x3<f32>(
        camera.view[0].xyz, camera.view[1].xyz, camera.view[2].xyz,
    );

    // T (2x3) — 2 rows (the screen-x and screen-y row), 3 world cols.
    // Row 0 = J row 0 · W:  (fx·zi, 0, -fx·t.x·zi²) · W
    // Row 1 = J row 1 · W:  (0, fy·zi, -fy·t.y·zi²) · W
    let j0 = vec3<f32>(fx * zi, 0.0, -fx * t.x * zi * zi);
    let j1 = vec3<f32>(0.0,     fy * zi, -fy * t.y * zi * zi);
    let T0 = vec3<f32>(dot(j0, view_R[0]), dot(j0, view_R[1]), dot(j0, view_R[2]));
    let T1 = vec3<f32>(dot(j1, view_R[0]), dot(j1, view_R[1]), dot(j1, view_R[2]));

    // Σs = T · Σw · Tᵀ. Symmetric 2x2 → 3 entries (xx, xy, yy).
    // Tw0 = Σw · T0 (3-vec), Tw1 = Σw · T1.
    let Tw0 = vec3<f32>(
        cw_xx*T0.x + cw_xy*T0.y + cw_xz*T0.z,
        cw_xy*T0.x + cw_yy*T0.y + cw_yz*T0.z,
        cw_xz*T0.x + cw_yz*T0.y + cw_zz*T0.z,
    );
    let Tw1 = vec3<f32>(
        cw_xx*T1.x + cw_xy*T1.y + cw_xz*T1.z,
        cw_xy*T1.x + cw_yy*T1.y + cw_yz*T1.z,
        cw_xz*T1.x + cw_yz*T1.y + cw_zz*T1.z,
    );
    var sxx = dot(T0, Tw0);
    var sxy = dot(T0, Tw1);
    var syy = dot(T1, Tw1);

    // Mip low-pass (FastGS eps2d = 0.3) — adds a sub-pixel filter so
    // far-away EWA Gaussians don't degenerate to a near-zero conic.
    // ?mip2d=1 (accel bit 13): Mip-Splatting 2D Mip filter — same dilation (k from bits
    // 16..31, f16; 0 ⇒ 0.3) plus the opacity normalisation sqrt(det_before / det_after).
    // Off: k = 0.3 and coef = 1, i.e. exactly the previous code.
    let mip2d = (render_settings.accel_flags & 8192u) != 0u;
    var kd = 0.3;
    var det0 = 0.0;
    if mip2d {
        let kh = unpack2x16float(render_settings.accel_flags >> 16u).x;
        if kh > 0.0 { kd = kh; }
        det0 = sxx * syy - sxy * sxy;
    }
    sxx = sxx + kd;
    syy = syy + kd;

    let det = sxx * syy - sxy * sxy;
    if !(det > 0.0) {
        *out_conic = vec3<f32>(0.0);
        return vec4<f32>(0.0, 0.0, -1.0, -1.0);
    }

    // Conic = Σ⁻¹.
    let inv = 1.0 / det;
    *out_conic = vec3<f32>(syy * inv, -sxy * inv, sxx * inv);

    // Opacity-aware Mahalanobis-squared cutoff: 1/255 alpha-floor =>
    //   α · exp(-m/2) > 1/255   ⇔   m < 2·log(255·α).
    // Anything outside this iso-line is culled by the fragment shader's
    // \`α·exp(-m/2) < 1/255\` check, so binning to it is lossless.
    var opa_eff = opacity;
    if mip2d {
        *out_coef = sqrt(max(det0, 0.0) / det);
        opa_eff = opacity * (*out_coef);
    }
    let t_cut = max(0.5, 2.0 * log(255.0 * max(opa_eff, 1.0 / 255.0)));
    let r_cut = sqrt(t_cut);

    // Per-axis tight half-extents at the cutoff iso-line. Σs.xx == sxx, so
    // half_w = r_cut · √Σs.xx (no inverse-roundtrip needed). Screen-axis-
    // aligned bbox is slightly loose for rotated EWA ellipses (vs. tight
    // principal-axes bbox), but the per-surfel atan2+cos+sin cost of computing
    // the principal-axis rotation in WGSL outweighs the saved fragments in
    // practice. Sticking with the simpler axis-aligned form.
    let hx = r_cut * sqrt(sxx);
    let hy = r_cut * sqrt(syy);

    // Pixel-space center in CUDA convention (matches compute_aabb_snugbox).
    // Use proj_raw (Y-flip undone) so wgpu's NDC matches the CUDA-convention
    // pixel coords the rest of the pipeline already produces for textured.
    var proj_raw = camera.proj;
    proj_raw[0].y = -proj_raw[0].y;
    proj_raw[1].y = -proj_raw[1].y;
    proj_raw[2].y = -proj_raw[2].y;
    proj_raw[3].y = -proj_raw[3].y;
    let pos2d_cuda = proj_raw * vec4<f32>(camspace, 1.0);
    let inv_w = 1.0 / pos2d_cuda.w;
    let ndc_cuda = pos2d_cuda.xy * inv_w;
    let W = camera.viewport.x;
    let H = camera.viewport.y;
    let cx = ndc_cuda.x * (W * 0.5) + (W - 1.0) * 0.5;
    let cy = ndc_cuda.y * (H * 0.5) + (H - 1.0) * 0.5;
    return vec4<f32>(cx, cy, hx, hy);
}

var<workgroup> scan0      : array<u32, WG_SIZE>;
var<workgroup> scan1      : array<u32, WG_SIZE>;
var<workgroup> group_base : u32;

@compute @workgroup_size(WG_SIZE)
fn surfel_cull(
  @builtin(global_invocation_id) gid : vec3<u32>,
  @builtin(local_invocation_id)  lid : vec3<u32>
) {
    var alive : u32 = 0u;

    // Per-element staging that the alive lane will commit at the end.
    var tu : vec3<f32>;
    var tv : vec3<f32>;
    var tw : vec3<f32>;
    var center_pix : vec2<f32>;
    var extent_pix : vec2<f32>;
    var depth_u    : f32;
    var depth_v    : f32;
    var depth_center : f32;
    var depth      : f32;
    var opacity    : f32;
    var shape      : f32;
    var view_dir   : vec3<f32>;
    // \`--method mixed_3d\` per-Gauss textured/untextured flag, persisted out of
    // the inner block so the store can OR it into gauss_id's top bit. Default 1
    // (textured) — bit-identical to the pre-mixed_3d path when every surfel is
    // textured (which is every existing bundle on the demo site).
    var is_textured_flag : u32 = 1u;
    // \`--tex3d\` (aux bit 17): textured surfel rendered as a 3D EWA kernel with the
    // atlas on its XY plane. Stored in gauss_id bit 30 for the fragment.
    var tex3d_flag : u32 = 0u;

    let idx = gid.x;
    if idx < arrayLength(&surfels) {
        let s = surfels[idx];
        let xyz = vec3<f32>(s.x, s.y, s.z);

        let opa_shape = unpack2x16float(s.opacity_shape);
        opacity = opa_shape.x;
        shape   = opa_shape.y;

        // View clip (pos2d / w  ∈ [−1.2, 1.2]).
        let camspace = camera.view * vec4<f32>(xyz, 1.0);
        let pos2d    = camera.proj * camspace;
//#if WIDE_FRUSTUM
        // Portal: keep every surfel whose CENTRE projects anywhere Splat2DGS.pos can store
        // (±8191 px, ¼-px i16). The 1.2 test below drops big surfels (sky, clouds) whose
        // centre sits just off-screen although their footprint covers the view, so they
        // pop in and out as the camera moves; training (CUDA) never culls on the centre.
        let bounds   = (8000.0 / (0.5 * max(camera.viewport.x, camera.viewport.y))) * pos2d.w;
//#else
        let bounds   = 1.2 * pos2d.w;
//#endif
        let z_ndc    = pos2d.z / pos2d.w;

        if z_ndc > 0.0 && z_ndc < 1.0
            && pos2d.x >= -bounds && pos2d.x <= bounds
            && pos2d.y >= -bounds && pos2d.y <= bounds
            && opacity > 1.0 / 255.0 {


            let scale_packed = unpack2x16float(s.scale_rot[0]);
            let rot_wx       = unpack2x16float(s.scale_rot[1]);
            let rot_yz       = unpack2x16float(s.scale_rot[2]);

            let scaling = render_settings.gaussian_scaling;
            let sx = scale_packed.x * scaling;
            let sy = scale_packed.y * scaling;
            let rot = vec4<f32>(rot_wx.x, rot_wx.y, rot_yz.x, rot_yz.y);

            let R = quat_to_rotmat(rot);

            // \`--method mixed_3d\` aux split: bit 16 = is_textured (default 1 →
            // standard 2DGS path), bits 0..15 = scale_z (f16, exp'd from
            // log-space, ignored when textured). For mixed_3d untextured rows
            // we jump to the EWA branch at the bottom; textured rows take the
            // existing 2DGS path verbatim.
            is_textured_flag = (s.aux >> 16u) & 1u;
            tex3d_flag = ((s.aux >> 17u) & 1u) & is_textured_flag;
            let aux_lo16 = s.aux & 0xFFFFu;
            let sz       = unpack2x16float(aux_lo16).x * scaling;

            if is_textured_flag != 0u {

            // Backface cull (BFC, bit 2). 2DGS surfels lie in the local x-y
            // plane, so the local z-axis (R column 2) is the surface normal.
            // Cull when (pos − cam)·n > 0 — the normal points away from the
            // camera, i.e. we're looking at the back side.
            //
            // The win is downstream: a smaller alive list shrinks the sort
            // input by ~½ and the HW raster's vertex-instance count along
            // with it. We can't bail out of the surrounding \`if z_ndc > 0\`
            // block (would skip workgroupBarrier() and break compaction),
            // so backface lanes still finish the per-surfel math but never
            // set \`alive = 1u\`.
            //
            // Off by default — many 2DGS bakes train double-sided, so
            // enabling this can punch holes in surfaces. Verify visually
            // per-scene before relying on it.
            var alive_geom : bool = true;
            if (render_settings.accel_flags & 4u) != 0u {
                let camera_pos = camera.view_inv[3].xyz;
                if bfc_params.cos_thr <= 1.0 {
                    // Centroid-oriented BFC (training-matched): orient the
                    // disc normal outward via the cloud centroid, fade the
                    // surfel out as it turns away past the cos threshold.
                    // Required for --backface_cull-trained checkpoints —
                    // their back shell is unsupervised garbage without it.
                    //
                    // SMOOTH fade (±BFC_FADE_BAND around the threshold)
                    // instead of a binary kill: a hard per-view predicate
                    // pops silhouette surfels in/out as the camera orbits
                    // (the decision boundary sweeps across them). Fading
                    // opacity over the band is stateless and view-continuous
                    // — same surfel set, no temporal popping.
                    const BFC_FADE_BAND : f32 = 0.08;
                    var n = R[2];
                    let rel = xyz - vec3<f32>(bfc_params.cx, bfc_params.cy, bfc_params.cz);
                    if dot(n, rel) < 0.0 { n = -n; }
                    let vd = xyz - camera_pos;
                    let inv_len = inverseSqrt(max(dot(vd, vd), 1e-24));
                    let facing = dot(vd, n) * inv_len;
                    let fade = 1.0 - smoothstep(bfc_params.cos_thr - BFC_FADE_BAND,
                                                bfc_params.cos_thr + BFC_FADE_BAND,
                                                facing);
                    opacity = opacity * fade;
                    if opacity <= 1.0 / 255.0 {
                        alive_geom = false;
                    }
                } else if dot(R[2], xyz - camera_pos) > 0.0 {
                    // Legacy sign-naive test (pre-centroid bundles).
                    alive_geom = false;
                }
            }
//#if CONES
            // Learned per-surfel visibility cone (--learn_cull): the side the camera sees picks the
            // threshold; fade = 1 - smoothstep(c - band, c + band, |f|), f = dot(view_dir, n), the
            // training fade (train.py _learn_cull_fade, eval hook). Independent of the BFC accel bit.
            if cone_params.x > 0.5 {
                let cvd = xyz - camera.view_inv[3].xyz;
                let cf = dot(cvd, R[2]) * inverseSqrt(max(dot(cvd, cvd), 1e-24));
                let pk = cone_thr[idx];
                let craw = select(f32((pk >> 8u) & 255u), f32(pk & 255u), cf > 0.0);
                let cth = craw * cone_params.z * (1.0 / 255.0);
                let cfade = 1.0 - smoothstep(cth - cone_params.y, cth + cone_params.y, abs(cf));
                opacity = opacity * cfade;
                if opacity <= 1.0 / 255.0 {
                    alive_geom = false;
                }
            }
//#endif

            let L0 = R[0] * sx;
            let L1 = R[1] * sy;
            depth_u = (camera.view * vec4<f32>(L0, 0.0)).z;
            depth_v = (camera.view * vec4<f32>(L1, 0.0)).z;
            depth_center = camspace.z;

            // Build T = (splat2world)^T · world2ndc · ndc2pix. We undo the wgpu
            // Y-flip that's baked into camera.proj so the math runs in the
            // CUDA-standard Y-up NDC, then ndc2pix converts to pixel coords.
            let s2w_r0 = vec4<f32>(L0, 0.0);
            let s2w_r1 = vec4<f32>(L1, 0.0);
            let s2w_r2 = vec4<f32>(xyz, 1.0);

            var proj_raw = camera.proj;
            proj_raw[0].y = -proj_raw[0].y;
            proj_raw[1].y = -proj_raw[1].y;
            proj_raw[2].y = -proj_raw[2].y;
            proj_raw[3].y = -proj_raw[3].y;
            let M = transpose(proj_raw * camera.view);

            let I0 = vec4<f32>(dot(s2w_r0, M[0]), dot(s2w_r0, M[1]), dot(s2w_r0, M[2]), dot(s2w_r0, M[3]));
            let I1 = vec4<f32>(dot(s2w_r1, M[0]), dot(s2w_r1, M[1]), dot(s2w_r1, M[2]), dot(s2w_r1, M[3]));
            let I2 = vec4<f32>(dot(s2w_r2, M[0]), dot(s2w_r2, M[1]), dot(s2w_r2, M[2]), dot(s2w_r2, M[3]));

            let W = camera.viewport.x;
            let H = camera.viewport.y;
            let np0 = vec4<f32>(W / 2.0, 0.0, 0.0, (W - 1.0) / 2.0);
            let np1 = vec4<f32>(0.0, H / 2.0, 0.0, (H - 1.0) / 2.0);
            let np2 = vec4<f32>(0.0, 0.0, 0.0, 1.0);

            let T_mat = mat3x3<f32>(
                vec3<f32>(dot(I0, np0), dot(I1, np0), dot(I2, np0)),
                vec3<f32>(dot(I0, np1), dot(I1, np1), dot(I2, np1)),
                vec3<f32>(dot(I0, np2), dot(I1, np2), dot(I2, np2)),
            );

            // Per-Gauss cutoff selection. shape > 0 ⇒ BetaScaled bake (k=3
            // compact support). shape ≈ 0 ⇒ Gaussian-kernel bake — natural
            // cutoff is √(2·log(255·α)) ≈ 3.33 at α=1, much smaller at low α.
            // The OAC flag (bit 0) shrinks per-surfel based on actual opacity
            // (and shape for beta); when OAC is off we use a conservative
            // global value per kernel.
            var cutoff : f32;
            if (shape > 1e-6) {
                cutoff = 3.0;
                if (render_settings.accel_flags & 1u) != 0u {
                    cutoff = opacity_aware_cutoff(3.0, opacity, shape);
                }
            } else {
                // Gaussian. Default 3.5 covers the α≈1 tail with a small
                // margin; OAC tightens to the exact per-α iso-line.
                cutoff = 3.5;
                if (render_settings.accel_flags & 1u) != 0u {
                    cutoff = opacity_aware_cutoff_gaussian(opacity);
                }
            }
            // SnugBox first — numerically more robust for edge-on splats.
            // Fall back to the standard transmat compute_aabb only when
            // SnugBox itself is degenerate (det ≤ 0 or t ≤ 0), so we get
            // identical conservative behavior in the rare cases SnugBox
            // can't handle.
            var aabb = vec4<f32>(0.0, 0.0, -1.0, -1.0);
            var conic3 = vec3<f32>(0.0);
            if tex3d_flag != 0u {
                // \`--tex3d\`: footprint = EWA projection of the (sx, sy, sz) ellipsoid
                // (FastGS conic, eps2d 0.3). compute_ewa_cov2d_pixel bins to the Gaussian
                // iso-line m = t_g; rescale the extents to the beta kernel's support
                // (m < 9, opacity-aware under OAC). The CONIC uv below still comes from
                // T_mat (the texture lives on the surfel plane).
                var mcoef = 1.0;
                aabb = compute_ewa_cov2d_pixel(xyz, vec3<f32>(sx, sy, sz), rot, camspace.xyz, opacity, &conic3, &mcoef);
                opacity = opacity * mcoef;   // ?mip2d: stored opacity (fragment alpha + OAC below) carries the 2D Mip coef
                if opacity <= 1.0 / 255.0 { alive_geom = false; }
                if aabb.z >= 0.0 && shape > 1e-6 {
                    let t_g = max(0.5, 2.0 * log(255.0 * max(opacity, 1.0 / 255.0)));
                    var t_b = 9.0;
                    if (render_settings.accel_flags & 1u) != 0u {
                        let inv = 1.0 / (255.0 * max(opacity, 1.0 / 255.0));
                        t_b = max(0.25, 9.0 * (1.0 - pow(inv, 1.0 / max(shape, 1e-3))));
                    }
                    let sc = sqrt(t_b / t_g);
                    aabb = vec4<f32>(aabb.x, aabb.y, aabb.z * sc, aabb.w * sc);
                }
            } else {
                aabb = compute_aabb_snugbox(T_mat, cutoff);
            }
            // SnugBox failing (det/A/E/t ≤ 0) means the conic is NOT an
            // ellipse: the cutoff disc crosses the camera plane and its
            // projection is unbounded. compute_aabb returns a garbage rect
            // for these (Vulkan port, room: 161 surfels, up to 765k px) and
            // every one of their fragments fails the denom/depth culls in
            // the fragment shader — a full-screen quad of pure discard work.
            // Drop them (bit-identical on 13/13 scenes). accel bit 9
            // (?hyp_legacy=1) restores the old fallback for an A/B.
            if aabb.z < 0.0 && tex3d_flag == 0u {
                aabb = compute_aabb(T_mat, cutoff);
                // Garbage-rect guard (default on; accel bit 9 = ?hyp_legacy=1
                // disables it). Measured offline on room cam 0: the SnugBox
                // failures are NOT hyperbolic surfels — they are 99 thin,
                // edge-on surfels (depth 3–10 m, ≤ 81 px) whose det is
                // ~1e-6·A·E, so fp32 cancellation ruins the centre / t test;
                // compute_aabb recovers them fine and they ARE visible (370 px,
                // α up to 0.99), so culling every failure costs real pixels.
                // Only a rect wider than twice the viewport can be the
                // camera-plane-crossing garbage (Vulkan port, room: up to
                // 765k px half-extent, every fragment failing the denom /
                // depth culls) — cull just those.
                if (render_settings.accel_flags & 512u) == 0u
                    && max(aabb.z, aabb.w) > 2.0 * max(camera.viewport.x, camera.viewport.y) {
                    aabb = vec4<f32>(0.0, 0.0, -1.0, -1.0);
                }
            }
            if alive_geom && aabb.z >= 0.0 {
                // CONIC OPTION A (precomputed): compute (u₀, v₀, J⁻¹, ∇p.z/p_c.z)
                // once here, so the fragment shader skips the ray-splat entirely.
                // Same math as the CUDA lean fork's LEAN_CONIC + exact rational
                // correction — matches production ray-splat to fp32 precision.
                // Repurposes the tu/tv/tw slots (36 B — same footprint):
                //   tu = (u0, v0, J⁻¹[0,0])
                //   tv = (J⁻¹[0,1], J⁻¹[1,0], J⁻¹[1,1])
                //   tw = (dwdxr, dwdyr, 0)
                let Tux = T_mat[0].x; let Tuy = T_mat[0].y; let Tuz = T_mat[0].z;
                let Tvx = T_mat[1].x; let Tvy = T_mat[1].y; let Tvz = T_mat[1].z;
                let Twx = T_mat[2].x; let Twy = T_mat[2].y; let Twz = T_mat[2].z;
                // Quantise the centre to the ¼-px grid Splat2DGS.pos stores
                // BEFORE deriving the CONIC, so (u₀, v₀, J⁻¹, ∇w) are exact for
                // the centre the fragment actually subtracts — zero systematic
                // shift, whatever the canvas width. (Extent stays relative to
                // the true centre; the vertex pads for the ≤ ⅛ px difference.)
                // accel bit 10 (?legacy=1) restores the unquantised centre.
                let legacy_pos = (render_settings.accel_flags & 1024u) != 0u;
                let cxc = select(round(aabb.x * 4.0) * 0.25, aabb.x, legacy_pos);
                let cyc = select(round(aabb.y * 4.0) * 0.25, aabb.y, legacy_pos);
                let k_c = vec3<f32>(cxc*Twx - Tux, cxc*Twy - Tuy, cxc*Twz - Tuz);
                let l_c = vec3<f32>(cyc*Twx - Tvx, cyc*Twy - Tvy, cyc*Twz - Tvz);
                let p_c = cross(k_c, l_c);
                var u0f: f32 = 1e10; var v0f: f32 = 1e10;   // "always cull" defaults
                var J00f: f32 = 0.0; var J01f: f32 = 0.0;
                var J10f: f32 = 0.0; var J11f: f32 = 0.0;
                var dwdxrf: f32 = 0.0; var dwdyrf: f32 = 0.0;
                if abs(p_c.z) > 1e-12 {
                    u0f = p_c.x / p_c.z;
                    v0f = p_c.y / p_c.z;
                    let w_c = Twx*u0f + Twy*v0f + Twz;
                    let det_kl = k_c.x*l_c.y - k_c.y*l_c.x;
                    if abs(det_kl) > 1e-12 && abs(w_c) > 1e-8 {
                        let scale = w_c / det_kl;
                        J00f = -l_c.y * scale;
                        J01f =  k_c.y * scale;
                        J10f =  l_c.x * scale;
                        J11f = -k_c.x * scale;
                        // ∂p.z/∂pix is CONSTANT (bilinear cross-terms cancel):
                        //   ∂p.z/∂pix.x = Tw.y·Tv.x - Tw.x·Tv.y
                        //   ∂p.z/∂pix.y = Tu.y·Tw.x - Tu.x·Tw.y
                        // Exact rational reconstruction:
                        //   u = u₀ + (J·Δpix).x / (1 + dwdxr·dx + dwdyr·dy)
                        let dpz_dpx = Twy*Tvx - Twx*Tvy;
                        let dpz_dpy = Tuy*Twx - Tux*Twy;
                        dwdxrf = dpz_dpx / p_c.z;
                        dwdyrf = dpz_dpy / p_c.z;
                    } else {
                        // Degenerate Jacobian → force cull (u₀ huge → rho3d always > cutoff).
                        u0f = 1e10; v0f = 1e10;
                    }
                }
                // accel bit 11 (?raysplat=1): hand the fragment the RAW transmat
                // rows instead of the conic expansion, so it can do the original
                // per-fragment ray/surfel intersection. Same math, but the
                // cancellation in \`pix*Tw - Tu\` is evaluated AT the fragment
                // rather than baked into u0/v0/J and extrapolated outward.
                if tex3d_flag != 0u {
                    // \`--tex3d\`: CONIC uv (always the conic form) + the EWA conic in the
                    // free slots: tw.z = a, depth_u = b, depth_v = c (the fragment reads
                    // depth_center only for these rows).
                    tu = vec3<f32>(u0f, v0f, J00f);
                    tv = vec3<f32>(J01f, J10f, J11f);
                    tw = vec3<f32>(dwdxrf, dwdyrf, conic3.x);
                    depth_u = conic3.y;
                    depth_v = conic3.z;
                } else if (render_settings.accel_flags & 4096u) != 0u {
                    // CENTRED (accel bit 12): hand over k_c / l_c / Tw so the
                    // fragment can form k = k_c + dx*Tw with dx only a few px.
                    tu = k_c;
                    tv = l_c;
                    tw = vec3<f32>(Twx, Twy, Twz);
                } else if (render_settings.accel_flags & 2048u) != 0u {
                    tu = T_mat[0];
                    tv = T_mat[1];
                    tw = T_mat[2];
                } else {
                    tu = vec3<f32>(u0f, v0f, J00f);
                    tv = vec3<f32>(J01f, J10f, J11f);
                    tw = vec3<f32>(dwdxrf, dwdyrf, 0.0);
                }
                center_pix = vec2<f32>(cxc, cyc);
                extent_pix = aabb.zw;

                // SPR (sub-pixel rejection): drop surfels whose tight ellipse
                // extent is well under one pixel AND whose opacity is low
                // enough that the lp-filtered contribution to neighbouring
                // pixels falls below 1/255. Conservative threshold (extent <
                // 0.25 px AND opa < 0.5) is safe for SV bakes — it catches
                // degenerate / numerically-vanishing surfels without killing
                // visible signal. Bit 1 of accel_flags gates it.
                let drop_subpixel = (render_settings.accel_flags & 2u) != 0u
                    && max(extent_pix.x, extent_pix.y) < 0.25
                    && opacity < 0.5;

                if !drop_subpixel {
                    let camera_pos = camera.view_inv[3].xyz;
                    view_dir = normalize(xyz - camera_pos);

                    // Sort key = front-to-back distance (back has smaller value
                    // with this CUDA convention; matches keksboter's bitcast).
                    let zfar = -camera.proj[3][2] / (camera.proj[2][2] - 1.0);
                    depth = zfar - pos2d.z;
                    alive = 1u;
                }
            }

            } else {
                // ===== \`--method mixed_3d\` UNTEXTURED — EWA 3D ellipsoid =====
                // Mirrors the CUDA bake-render branch I added at
                // diff_surfel_bake_render/cuda_rasterizer/forward.cu:617.
                // Color is per-Gauss SV (no atlas tap — untextured rows
                // carry a zero atlas rect by construction); geometry is
                // the FastGS EWA conic + opacity-aware Mahalanobis cutoff.
                // The fragment shader's untextured branch reads (a, b, c)
                // out of tu_x/y/z (transmat slot is repurposed).
                let camera_pos = camera.view_inv[3].xyz;
                view_dir = normalize(xyz - camera_pos);

                var conic : vec3<f32>;
                var mcoef_u = 1.0;
                let aabb_e = compute_ewa_cov2d_pixel(
                    xyz,
                    vec3<f32>(sx, sy, sz),
                    rot,
                    camspace.xyz,
                    opacity,
                    &conic,
                    &mcoef_u,
                );
                opacity = opacity * mcoef_u;   // ?mip2d: 2D Mip coef on the stored opacity
                if aabb_e.z >= 0.0 && opacity > 1.0 / 255.0 {
                    tu = conic;
                    tv = vec3<f32>(0.0);
                    tw = vec3<f32>(0.0);
                    center_pix = aabb_e.xy;
                    extent_pix = aabb_e.zw;
                    depth_u = 0.0;
                    depth_v = 0.0;
                    depth_center = camspace.z;

                    // SPR (same threshold as textured path).
                    let drop_subpixel = (render_settings.accel_flags & 2u) != 0u
                        && max(extent_pix.x, extent_pix.y) < 0.25
                        && opacity < 0.5;
                    if !drop_subpixel {
                        let zfar = -camera.proj[3][2] / (camera.proj[2][2] - 1.0);
                        depth = zfar - pos2d.z;
                        alive = 1u;
                    }
                }
            }
        }
    }

    // Workgroup-local Hillis-Steele inclusive scan over \`alive\` flags.
    scan0[lid.x] = alive;
    workgroupBarrier();
    if (lid.x >=   1u) { scan1[lid.x] = scan0[lid.x] + scan0[lid.x -   1u]; } else { scan1[lid.x] = scan0[lid.x]; } workgroupBarrier();
    if (lid.x >=   2u) { scan0[lid.x] = scan1[lid.x] + scan1[lid.x -   2u]; } else { scan0[lid.x] = scan1[lid.x]; } workgroupBarrier();
    if (lid.x >=   4u) { scan1[lid.x] = scan0[lid.x] + scan0[lid.x -   4u]; } else { scan1[lid.x] = scan0[lid.x]; } workgroupBarrier();
    if (lid.x >=   8u) { scan0[lid.x] = scan1[lid.x] + scan1[lid.x -   8u]; } else { scan0[lid.x] = scan1[lid.x]; } workgroupBarrier();
    if (lid.x >=  16u) { scan1[lid.x] = scan0[lid.x] + scan0[lid.x -  16u]; } else { scan1[lid.x] = scan0[lid.x]; } workgroupBarrier();
    if (lid.x >=  32u) { scan0[lid.x] = scan1[lid.x] + scan1[lid.x -  32u]; } else { scan0[lid.x] = scan1[lid.x]; } workgroupBarrier();
    if (lid.x >=  64u) { scan1[lid.x] = scan0[lid.x] + scan0[lid.x -  64u]; } else { scan1[lid.x] = scan0[lid.x]; } workgroupBarrier();
    if (lid.x >= 128u) { scan0[lid.x] = scan1[lid.x] + scan1[lid.x - 128u]; } else { scan0[lid.x] = scan1[lid.x]; } workgroupBarrier();

    // Single global atomicAdd per workgroup, broadcast the base offset.
    if (lid.x == 0u) {
        let group_cnt = scan0[WG_SIZE - 1u];
        if (group_cnt != 0u) {
            group_base = atomicAdd(&sort_infos.keys_size, group_cnt);
        }
    }
    workgroupBarrier();

    if (alive == 1u) {
        let store_idx = group_base + scan0[lid.x] - 1u;
        // \`--method mixed_3d\` untextured marker: top bit of gauss_id. The
        // fragment shader checks this to dispatch the EWA Mahalanobis path
        // vs the standard 2DGS ray-disk path. Bits 0..30 still hold the
        // original surfel index (we never have >2^31 Gausses) so any
        // downstream lookup that needs the real index can mask with
        // 0x7FFFFFFFu. SHSolver.idx (used for color eval) stays unmasked
        // — preprocess never sees the untex flag, just the raw index.
        let gauss_id_packed : u32 = idx | ((1u - is_textured_flag) << 31u) | (tex3d_flag << 30u);
        // We leave color_* and the atlas UV precompute fields (uv_base_*,
        // uv_scale_*, layer) zero — preprocess_2dgs.wgsl fills them per frame
        // per alive Gauss (color from SV/SB eval, UV precomp from atlas_rects
        // + atlas dims). Fragment shader gates the atlas fetch on
        // tex_params.atlas_enabled so zero UV precomp is harmless when the
        // bundle has no atlas.
        splats_2d[store_idx] = Splat2DGS(
            tu.x, tu.y, tu.z,
            tv.x, tv.y, tv.z,
            tw.x, tw.y, tw.z,
            opacity,
            // ¼-px fixed point (2×i16, exact grid), NOT f16: f16 has
            // 1 px spacing beyond x=1024 and 0.5 px beyond 512, which shifted
            // every splat on the right/bottom of a retina canvas by up to
            // 0.5 px (the CONIC u0/v0 are exact for the TRUE centre) and let
            // the vertex quad miss up to 0.5 px of the ellipse edge (measured:
            // 100 px/frame with α up to 0.18 on room). Range ±8191.75 px
            // covers canvases up to ~7400 px wide (cull keeps |centre| ≤ 1.1·viewport).
            select(pack_center(center_pix),
                   pack2x16float(center_pix),
                   (render_settings.accel_flags & 1024u) != 0u),
            pack2x16float(extent_pix),
            0u,
            pack2x16float(vec2<f32>(0.0, shape)),
            gauss_id_packed,
            depth_u,
            depth_v,
            depth_center,
            0.0, 0.0,      // uv_base_x, uv_base_y
            0.0, 0.0,      // uv_scale_x, uv_scale_y
            0u,            // layer
            0u,            // _pad
        );
        sh_solvers[store_idx] = SHSolver(
            pack2x16float(view_dir.xy),
            pack2x16float(vec2<f32>(view_dir.z, opacity)),
            idx,
        );
//#if STATIC_KEYS
        let static_key = static_keys[idx];
        sort_depths[store_idx]  = bitcast<u32>(select(depth, static_key, static_key > 0.0));
//#else
        sort_depths[store_idx]  = bitcast<u32>(depth);
//#endif
        sort_indices[store_idx] = store_idx;
    }
}
`,ts=`// shader implementing gpu radix sort.

override PASS_ID = 0u;  // Pass ID for current radix sort pass
const WG_SIZE = 256u;
const WORDS_PER_WG   : u32 = WG_SIZE / 32u; // 8 for 256
override RS_RADIX_LOG2 = 8u;  // 8 bit radices
override RS_RADIX_SIZE = 1u << RS_RADIX_LOG2;    // 256 entries into the radix table
override MAX_BIN_SIZE = RS_RADIX_SIZE * WORDS_PER_WG; // legacy (pre-padding)

struct GeneralInfo{
  keys_size : u32,  dispatch_x: u32, dispatch_y: u32, dispatch_z: u32,
  l0_x : u32, l0_y : u32, l0_z : u32, l0_t : u32, // t0
  l1_x : u32, l1_y : u32, l1_z : u32, l1_t : u32, // t1
};

@group(0) @binding(0) var<storage, read> infos: GeneralInfo;
@group(0) @binding(1) var<storage, read> digit_base : array<u32>;
@group(0) @binding(2) var<storage, read> keys_src : array<u32>;
@group(0) @binding(3) var<storage, read_write> keys_dst : array<u32>;
@group(0) @binding(4) var<storage, read> payload_src : array<u32>;
@group(0) @binding(5) var<storage, read_write> payload_dst : array<u32>;
@group(0) @binding(6) var<storage, read> wg_prefixes : array<u32>;
// --------------------------------------------------------------------------------------------------------------
// Pass 3: Scatter elements to final positions
// --------------------------------------------------------------------------------------------------------------
// var<workgroup> sh_digits : array<u32, WG_SIZE>;
// var<workgroup> bin_flags : array<atomic<u32>, MAX_BIN_SIZE>;

struct BinWords { words: array<atomic<u32>, WORDS_PER_WG + 1> }
var<workgroup> bin_flags : array<BinWords, RS_RADIX_SIZE>; // For each digit: 8 x 32-bit words bitmap

@compute @workgroup_size(WG_SIZE)
fn scatter_elements(@builtin(workgroup_id) wid: vec3<u32>, @builtin(local_invocation_id) lid: vec3<u32>, @builtin(num_workgroups) wgs: vec3<u32>) {
    // for (var i = lid.x; i < RS_RADIX_SIZE * WORDS_PER_WG; i += WG_SIZE) {
    //     let d = i / WORDS_PER_WG;
    //     let w = i % WORDS_PER_WG;
    //     atomicStore(&bin_flags[d].words[w], 0u);
    // }
    atomicStore(&bin_flags[lid.x].words[0], 0u);
    atomicStore(&bin_flags[lid.x].words[1], 0u);
    atomicStore(&bin_flags[lid.x].words[2], 0u);
    atomicStore(&bin_flags[lid.x].words[3], 0u);
    atomicStore(&bin_flags[lid.x].words[4], 0u);
    atomicStore(&bin_flags[lid.x].words[5], 0u);
    atomicStore(&bin_flags[lid.x].words[6], 0u);
    atomicStore(&bin_flags[lid.x].words[7], 0u);

    workgroupBarrier();

    let wg_base  = wid.x * WG_SIZE;
    let pos = wg_base + lid.x;

    var key: u32;
    var digit : u32;

    if (pos < infos.keys_size) {
        key = keys_src[pos];
        digit = extractBits(key, PASS_ID * RS_RADIX_LOG2, RS_RADIX_LOG2);
        // 3) Set bit in this digit's bitmap: one 32-thread word
        let myWord = lid.x >> 5u;                 // /32
        let myBit  = 1u << (lid.x & 31u);         // %32
        atomicOr(&bin_flags[digit].words[myWord], myBit);
    }
    workgroupBarrier();

    if (pos < infos.keys_size) {

        let myWord = lid.x >> 5u;                 // /32
        let myBit  = 1u << (lid.x & 31u);         // %32
        var rank_in_row : u32 = 0u;

        // Accumulate bit counts in preceding full words
        for (var w = 0u; w < myWord; w++) {
            let bits = atomicLoad(&bin_flags[digit].words[w]);
            rank_in_row += countOneBits(bits);
        }
        // Add bits below my bit in the current word
        let cur  = atomicLoad(&bin_flags[digit].words[myWord]);
        rank_in_row  += countOneBits(cur & (myBit - 1u));

        let global_pos =
            digit_base[digit] +
            wg_prefixes[digit * wgs.x + wid.x] +
            rank_in_row;

        // Write back key/payload
        keys_dst[global_pos]    = key;
        payload_dst[global_pos] = payload_src[pos];
    }
}
`,ns=`// shader implementing gpu radix sort.

override PASS_ID = 0u;  // Pass ID for current radix sort pass
const WG_SIZE = 256u;
override RS_RADIX_LOG2 = 8u;  // 8 bit radices
override RS_RADIX_SIZE = 1u << RS_RADIX_LOG2;    // 256 entries into the radix table

struct GeneralInfo{
  keys_size : u32,  dispatch_x: u32, dispatch_y: u32, dispatch_z: u32,
  l0_x : u32, l0_y : u32, l0_z : u32, l0_t : u32, // t0
  l1_x : u32, l1_y : u32, l1_z : u32, l1_t : u32, // t1
};

@group(0) @binding(0) var<storage, read> infos: GeneralInfo;
@group(0) @binding(1) var<storage, read> keys_src : array<u32>;
@group(0) @binding(2) var<storage, read_write> wg_histograms : array<u32>;
// --------------------------------------------------------------------------------------------------------------
// NEW MULTI-PASS RADIX SORT IMPLEMENTATION
// Pass 1: Local histogram generation per workgroup
// --------------------------------------------------------------------------------------------------------------
var<workgroup> local_histogram : array<atomic<u32>, RS_RADIX_SIZE>;
@compute @workgroup_size(WG_SIZE)
fn local_histogram_pass(@builtin(workgroup_id) wid: vec3<u32>, @builtin(local_invocation_id) lid: vec3<u32>, @builtin(num_workgroups) wgs: vec3<u32>) {
    // Zero local histogram
    if lid.x < RS_RADIX_SIZE {
        atomicStore(&local_histogram[lid.x], 0u);
    }
    workgroupBarrier();
    
    // Process elements and build local histogram + ranks
    let pos = wid.x * WG_SIZE + lid.x;
    if (pos < infos.keys_size) {
        let key = keys_src[pos];
        let digit = extractBits(key, PASS_ID * RS_RADIX_LOG2, RS_RADIX_LOG2);
        
        atomicAdd(&local_histogram[digit], 1u);
    }
    workgroupBarrier();
    
    // Write workgroup histogram to global memory
    if lid.x < RS_RADIX_SIZE {
        wg_histograms[wid.x + lid.x * wgs.x] = atomicLoad(&local_histogram[lid.x]);
    }
}
`,ss=`// ============================================================================
// 2-Level (Nested) Blelloch Prefix Scan Kernels (Radix Sort histogram phase)
// ----------------------------------------------------------------------------
// This file implements a hierarchical exclusive prefix sum over workgroup
// histograms laid out as [digit][workgroup]. We use a tile size equal to the
// workgroup size so each invocation owns exactly one element (no inner loops).
//
// Pipeline of passes for one radix digit plane (repeated for all digits):
//   (A) prefix_l0_tile_scan              : per-element scan in tiles of wg histograms
//       -> produces wg_prefixes (exclusive) + l0_sums (per tile totals)
//   (B) prefix_l1_tile_scan_on_l0_sums   : scan l0_sums producing l0_offsets + l1_sums
//   (C) prefix_scan_l1_sums              : scan l1_sums producing l1_offsets
//   (D) prefix_add_l1_to_l0_offsets      : add l1_offsets back to l0_offsets
//   (E) prefix_add_l0_to_elements        : add final l0_offsets to element prefixes
//   (F) compute_digit_base               : final scan across digits to get digit_base
//
// All scans are Blelloch (exclusive) using a shared workgroup array \`temp\`.
// We intentionally keep loops with compile-time bounds (WG_SIZE) for the
// compiler to unroll/optimize. No algorithmic / memory access pattern change
// has been made—only clarity improvements and richer commentary.
//
// NOTE: RS_RADIX_SIZE == WG_SIZE (256) here, allowing reuse of the same
// Blelloch logic for digit_base without an extra buffer.
// ============================================================================

override WG_SIZE        : u32 = 256u;  // 1 thread ↔ 1 element (no inner striding)

// Dispatch / tiling metadata passed from host.
// l0_t: number of L0 tiles      (ceil(dispatch_x / WG_SIZE))
// l1_t: number of L1 tiles over l0_t (ceil(l0_t / WG_SIZE))
struct GeneralInfo {
  keys_size  : u32,  // Total number of keys (for context)
  dispatch_x : u32,  // Number of workgroups along x for histogram source
  dispatch_y : u32,  // (digits) normally RS_RADIX_SIZE or batched digits
  dispatch_z : u32,
  l0_x       : u32,  // Mirrors grid dims for L0 (informational)
  l0_y       : u32,
  l0_z       : u32,
  l0_t       : u32,  // Number of L0 tiles per digit
  l1_x       : u32,  // Mirrors grid dims for L1 (informational)
  l1_y       : u32,
  l1_z       : u32,
  l1_t       : u32,  // Number of L1 tiles over L0 tiles per digit
};

// in/out buffers
@group(0) @binding(0) var<storage, read>        infos         : GeneralInfo;
@group(0) @binding(1) var<storage, read>        wg_histograms : array<u32>; // [digit][wg]
@group(0) @binding(2) var<storage, read_write>  wg_prefixes   : array<u32>; // [digit][wg] (exclusive prefix for each digit)
@group(0) @binding(3) var<storage, read_write>  l0_sums       : array<u32>; // [digit][t0]   per L0 tile total
@group(0) @binding(4) var<storage, read_write>  l0_offsets    : array<u32>; // [digit][t0]   exclusive scan over l0_sums
@group(0) @binding(5) var<storage, read_write>  l1_sums       : array<u32>; // [digit][t1]   per L1 tile total (over l0_sums)
@group(0) @binding(6) var<storage, read_write>  l1_offsets    : array<u32>; // [digit][t1]   exclusive scan over l1_sums
@group(0) @binding(7) var<storage, read_write>  digit_base    : array<u32>; // length RS_RADIX_SIZE exclusive base per digit

fn idx_hist(d: u32, wg: u32) -> u32 { return d * infos.dispatch_x + wg; }
fn idx_l0 (d: u32, t0: u32) -> u32 { return d * infos.l0_t + t0; }
fn idx_l1 (d: u32, t1: u32) -> u32 { return d * infos.l1_t + t1; }
// Shared scratch used by all kernels (size == WG_SIZE). For digit_base the
// size matches RS_RADIX_SIZE.
var<workgroup> temp : array<u32, WG_SIZE>;

// ---------------------------------------------------------------------------
// Reusable Blelloch scan helpers (tile-sized, operating on \`temp\`).
// We split into up-sweep (returning total) and down-sweep (producing exclusive)
// so callers needing the tile total (for hierarchical sums) can read it.
// These operate over the full WG_SIZE; inactive lanes should have been
// initialized with 0 beforehand.
// ---------------------------------------------------------------------------
// NOTE: Manually unrolled for WG_SIZE == 256u (log2=8). If WG_SIZE changes,
// regenerate this sequence (offsets: 1,2,4,8,16,32,64,128).
fn blelloch_up_sweep_tile(tid: u32) -> u32 {
  let ui1 = (tid + 1u) * 2u * 1u - 1u;   if (ui1   < WG_SIZE) { temp[ui1]   += temp[ui1 - 1u]; }     workgroupBarrier();
  let ui2 = (tid + 1u) * 2u * 2u - 1u;   if (ui2   < WG_SIZE) { temp[ui2]   += temp[ui2 - 2u]; }     workgroupBarrier();
  let ui4 = (tid + 1u) * 2u * 4u - 1u;   if (ui4   < WG_SIZE) { temp[ui4]   += temp[ui4 - 4u]; }     workgroupBarrier();
  let ui8 = (tid + 1u) * 2u * 8u - 1u;   if (ui8   < WG_SIZE) { temp[ui8]   += temp[ui8 - 8u]; }     workgroupBarrier();
  let ui16 = (tid + 1u) * 2u * 16u - 1u; if (ui16  < WG_SIZE) { temp[ui16]  += temp[ui16 - 16u]; }   workgroupBarrier();
  let ui32 = (tid + 1u) * 2u * 32u - 1u; if (ui32  < WG_SIZE) { temp[ui32]  += temp[ui32 - 32u]; }   workgroupBarrier();
  let ui64 = (tid + 1u) * 2u * 64u - 1u; if (ui64  < WG_SIZE) { temp[ui64]  += temp[ui64 - 64u]; }   workgroupBarrier();
  let ui128 = (tid + 1u) * 2u * 128u - 1u; if (ui128 < WG_SIZE) { temp[ui128] += temp[ui128 - 128u]; } workgroupBarrier();
  return temp[WG_SIZE - 1u]; // inclusive total
}

fn blelloch_down_sweep_tile_exclusive(tid: u32) {
  if (tid == 0u) { temp[WG_SIZE - 1u] = 0u; }
  workgroupBarrier();
  let di128 = (tid + 1u) * 2u * 128u - 1u; if (di128 < WG_SIZE) { let t = temp[di128 - 128u]; temp[di128 - 128u] = temp[di128]; temp[di128] += t; } workgroupBarrier();
  let di64  = (tid + 1u) * 2u * 64u  - 1u; if (di64  < WG_SIZE) { let t = temp[di64  - 64u];  temp[di64  - 64u]  = temp[di64];  temp[di64]  += t; } workgroupBarrier();
  let di32  = (tid + 1u) * 2u * 32u  - 1u; if (di32  < WG_SIZE) { let t = temp[di32  - 32u];  temp[di32  - 32u]  = temp[di32];  temp[di32]  += t; } workgroupBarrier();
  let di16  = (tid + 1u) * 2u * 16u  - 1u; if (di16  < WG_SIZE) { let t = temp[di16  - 16u];  temp[di16  - 16u]  = temp[di16];  temp[di16]  += t; } workgroupBarrier();
  let di8   = (tid + 1u) * 2u * 8u   - 1u; if (di8   < WG_SIZE) { let t = temp[di8   - 8u];   temp[di8   - 8u]   = temp[di8];   temp[di8]   += t; } workgroupBarrier();
  let di4   = (tid + 1u) * 2u * 4u   - 1u; if (di4   < WG_SIZE) { let t = temp[di4   - 4u];   temp[di4   - 4u]   = temp[di4];   temp[di4]   += t; } workgroupBarrier();
  let di2   = (tid + 1u) * 2u * 2u   - 1u; if (di2   < WG_SIZE) { let t = temp[di2   - 2u];   temp[di2   - 2u]   = temp[di2];   temp[di2]   += t; } workgroupBarrier();
  let di1   = (tid + 1u) * 2u * 1u   - 1u; if (di1   < WG_SIZE) { let t = temp[di1   - 1u];   temp[di1   - 1u]   = temp[di1];   temp[di1]   += t; } workgroupBarrier();
}

// Separate helpers for digit_base scan (RS_RADIX_SIZE may conceptually differ
// though equal here). Kept distinct to avoid introducing an extra branch.
fn blelloch_up_sweep_digits(d: u32) {
  // Unrolled for RS_RADIX_SIZE == 256u
  let ui1 = (d + 1u) * 2u * 1u - 1u;   if (ui1   < WG_SIZE) { temp[ui1]   += temp[ui1 - 1u]; }     workgroupBarrier();
  let ui2 = (d + 1u) * 2u * 2u - 1u;   if (ui2   < WG_SIZE) { temp[ui2]   += temp[ui2 - 2u]; }     workgroupBarrier();
  let ui4 = (d + 1u) * 2u * 4u - 1u;   if (ui4   < WG_SIZE) { temp[ui4]   += temp[ui4 - 4u]; }     workgroupBarrier();
  let ui8 = (d + 1u) * 2u * 8u - 1u;   if (ui8   < WG_SIZE) { temp[ui8]   += temp[ui8 - 8u]; }     workgroupBarrier();
  let ui16 = (d + 1u) * 2u * 16u - 1u; if (ui16  < WG_SIZE) { temp[ui16]  += temp[ui16 - 16u]; }   workgroupBarrier();
  let ui32 = (d + 1u) * 2u * 32u - 1u; if (ui32  < WG_SIZE) { temp[ui32]  += temp[ui32 - 32u]; }   workgroupBarrier();
  let ui64 = (d + 1u) * 2u * 64u - 1u; if (ui64  < WG_SIZE) { temp[ui64]  += temp[ui64 - 64u]; }   workgroupBarrier();
  let ui128 = (d + 1u) * 2u * 128u - 1u; if (ui128 < WG_SIZE) { temp[ui128] += temp[ui128 - 128u]; } workgroupBarrier();
}

fn blelloch_down_sweep_digits(d: u32) {
  if (d == 0u) { temp[WG_SIZE - 1u] = 0u; }
  workgroupBarrier();
  let di128 = (d + 1u) * 2u * 128u - 1u; if (di128 < WG_SIZE) { let t = temp[di128 - 128u]; temp[di128 - 128u] = temp[di128]; temp[di128] += t; } workgroupBarrier();
  let di64  = (d + 1u) * 2u * 64u  - 1u; if (di64  < WG_SIZE) { let t = temp[di64  - 64u];  temp[di64  - 64u]  = temp[di64];  temp[di64]  += t; } workgroupBarrier();
  let di32  = (d + 1u) * 2u * 32u  - 1u; if (di32  < WG_SIZE) { let t = temp[di32  - 32u];  temp[di32  - 32u]  = temp[di32];  temp[di32]  += t; } workgroupBarrier();
  let di16  = (d + 1u) * 2u * 16u  - 1u; if (di16  < WG_SIZE) { let t = temp[di16  - 16u];  temp[di16  - 16u]  = temp[di16];  temp[di16]  += t; } workgroupBarrier();
  let di8   = (d + 1u) * 2u * 8u   - 1u; if (di8   < WG_SIZE) { let t = temp[di8   - 8u];   temp[di8   - 8u]   = temp[di8];   temp[di8]   += t; } workgroupBarrier();
  let di4   = (d + 1u) * 2u * 4u   - 1u; if (di4   < WG_SIZE) { let t = temp[di4   - 4u];   temp[di4   - 4u]   = temp[di4];   temp[di4]   += t; } workgroupBarrier();
  let di2   = (d + 1u) * 2u * 2u   - 1u; if (di2   < WG_SIZE) { let t = temp[di2   - 2u];   temp[di2   - 2u]   = temp[di2];   temp[di2]   += t; } workgroupBarrier();
  let di1   = (d + 1u) * 2u * 1u   - 1u; if (di1   < WG_SIZE) { let t = temp[di1   - 1u];   temp[di1   - 1u]   = temp[di1];   temp[di1]   += t; } workgroupBarrier();
}

// ---------------------------------------------------------------------------
// (A) L0 pass
// Per-digit tile scan over wg_histograms -> produces:
//   - wg_prefixes (exclusive per element inside each digit plane)
//   - l0_sums     (tile totals for hierarchical accumulation)
// ---------------------------------------------------------------------------
@compute @workgroup_size(WG_SIZE)
fn prefix_l0_tile_scan(
  @builtin(workgroup_id)        wid : vec3<u32>,   // x: t0, y: digit
  @builtin(local_invocation_id) lid : vec3<u32>
) {
  let t0    = wid.x;
  let digit = wid.y;

  let start = t0 * WG_SIZE;
  // Number of active (in-bounds) lanes for this tile along dispatch_x.
  let valid = select(0u, min(WG_SIZE, infos.dispatch_x - start), infos.dispatch_x > start);

  let tid = lid.x; // lane id

  var v : u32 = 0u;
  if (tid < valid) { v = wg_histograms[idx_hist(digit, start + tid)]; }
  temp[tid] = v;
  workgroupBarrier();

  // Blelloch scan over tile
  let total = blelloch_up_sweep_tile(tid);
  blelloch_down_sweep_tile_exclusive(tid);

  if (tid < valid) { wg_prefixes[idx_hist(digit, start + tid)] = temp[tid]; }
  if (tid == 0u)    { l0_sums[idx_l0(digit, t0)] = select(0u, total, valid > 0u); }
}

// ---------------------------------------------------------------------------
// (B) L1 pass over l0_sums
// Scan l0_sums in tiles to produce l0_offsets (exclusive within tile) and
// l1_sums (totals per L1 tile). This is structurally identical to (A) but the
// source array is l0_sums and destination for element-level offsets is l0_offsets.
// ---------------------------------------------------------------------------
@compute @workgroup_size(WG_SIZE)
fn prefix_l1_tile_scan_on_l0_sums(
  @builtin(workgroup_id)        wid : vec3<u32>,   // x: t1, y: digit
  @builtin(local_invocation_id) lid : vec3<u32>
) {
  let t1    = wid.x;
  let digit = wid.y;

  let t0_len = infos.l0_t;
  let start  = t1 * WG_SIZE;
  let valid  = select(0u, min(WG_SIZE, t0_len - start), t0_len > start);

  let tid = lid.x;

  var v : u32 = 0u;
  if (tid < valid) { v = l0_sums[idx_l0(digit, start + tid)]; }
  temp[tid] = v;
  workgroupBarrier();

  let total = blelloch_up_sweep_tile(tid);
  blelloch_down_sweep_tile_exclusive(tid);

  if (tid < valid) { l0_offsets[idx_l0(digit, start + tid)] = temp[tid]; }
  if (tid == 0u)    { l1_sums[idx_l1(digit, t1)] = select(0u, total, valid > 0u); }
}

// ---------------------------------------------------------------------------
// (C) Scan l1_sums -> l1_offsets (single workgroup per digit)
// Assumes infos.l1_t <= WG_SIZE. Add further level if this can be exceeded.
// ---------------------------------------------------------------------------
@compute @workgroup_size(WG_SIZE)
fn prefix_scan_l1_sums(
  @builtin(workgroup_id)        wid : vec3<u32>,   // y: digit
  @builtin(local_invocation_id) lid : vec3<u32>
) {
  let digit = wid.y;
  let T = infos.l1_t;

  let tid = lid.x;

  var v : u32 = 0u;
  if (tid < T) { v = l1_sums[idx_l1(digit, tid)]; }
  temp[tid] = v;
  workgroupBarrier();

  blelloch_up_sweep_tile(tid); // total not needed here
  blelloch_down_sweep_tile_exclusive(tid);
  if (tid < T) { l1_offsets[idx_l1(digit, tid)] = temp[tid]; }
}

// ---------------------------------------------------------------------------
// (D) Add l1_offsets into l0_offsets for each corresponding L0 tile.
// ---------------------------------------------------------------------------
@compute @workgroup_size(WG_SIZE)
fn prefix_add_l1_to_l0_offsets(
  @builtin(workgroup_id)        wid : vec3<u32>,   // x: t1, y: digit
  @builtin(local_invocation_id) lid : vec3<u32>
) {
  let t1    = wid.x;
  let digit = wid.y;

  let t0_len = infos.l0_t;
  let start  = t1 * WG_SIZE;
  let valid  = select(0u, min(WG_SIZE, t0_len - start), t0_len > start);
  let add    = l1_offsets[idx_l1(digit, t1)];

  let tid = lid.x;
  if (tid < valid) {
    let idx = idx_l0(digit, start + tid);
    l0_offsets[idx] += add;
  }
}

// ---------------------------------------------------------------------------
// (E) Add final l0_offsets back to element-level wg_prefixes.
// ---------------------------------------------------------------------------
@compute @workgroup_size(WG_SIZE)
fn prefix_add_l0_to_elements(
  @builtin(workgroup_id)        wid : vec3<u32>,   // x: t0, y: digit
  @builtin(local_invocation_id) lid : vec3<u32>
) {
  let t0    = wid.x;
  let digit = wid.y;

  let start = t0 * WG_SIZE;
  let valid = select(0u, min(WG_SIZE, infos.dispatch_x - start), infos.dispatch_x > start);
  let add   = l0_offsets[idx_l0(digit, t0)];

  let tid = lid.x;
  if (tid < valid) {
    let idx = idx_hist(digit, start + tid);
    wg_prefixes[idx] += add;
  }
}

@compute @workgroup_size(WG_SIZE)
fn compute_digit_base(
  @builtin(local_invocation_id) lid : vec3<u32>
) {
  let d = lid.x; // digit 0..255

  // Gather total count for digit d into temp[d]
  var tot : u32 = 0u;
  if (infos.dispatch_x > 0u) {
    let last = infos.dispatch_x - 1u;
    let idx  = idx_hist(d, last);
    tot = wg_prefixes[idx] + wg_histograms[idx];
  }
  temp[d] = tot;
  workgroupBarrier();

  // Blelloch exclusive scan over digits -------------------------------
  blelloch_up_sweep_digits(d);
  blelloch_down_sweep_digits(d);
  // Exclusive result -> digit_base
  digit_base[d] = temp[d];
}

@compute @workgroup_size(WG_SIZE)
fn compute_digit_base1(
  @builtin(local_invocation_id) lid : vec3<u32>
) {
  let d = lid.x; // digit 0..255 (one lane per digit)
  // Gather total count for digit d (tile total for that digit plane)
  let idx  = idx_hist(d, infos.dispatch_x - 1u);
  temp[d] = wg_prefixes[idx] + wg_histograms[idx];
  workgroupBarrier();
  // Hillis-Steele inclusive scan (log2(256)=8 iterations)
  // offset 1
  let add1   = select(0u, temp[d - 1u],   d >= 1u);
  workgroupBarrier(); temp[d] = temp[d] + select(0u, add1,   d >= 1u);   workgroupBarrier();
  // offset 2
  let add2   = select(0u, temp[d - 2u],   d >= 2u);
  workgroupBarrier(); temp[d] = temp[d] + select(0u, add2,   d >= 2u);   workgroupBarrier();
  // offset 4
  let add4   = select(0u, temp[d - 4u],   d >= 4u);
  workgroupBarrier(); temp[d] = temp[d] + select(0u, add4,   d >= 4u);   workgroupBarrier();
  // offset 8
  let add8   = select(0u, temp[d - 8u],   d >= 8u);
  workgroupBarrier(); temp[d] = temp[d] + select(0u, add8,   d >= 8u);   workgroupBarrier();
  // offset 16
  let add16  = select(0u, temp[d - 16u],  d >= 16u);
  workgroupBarrier(); temp[d] = temp[d] + select(0u, add16,  d >= 16u);  workgroupBarrier();
  // offset 32
  let add32  = select(0u, temp[d - 32u],  d >= 32u);
  workgroupBarrier(); temp[d] = temp[d] + select(0u, add32,  d >= 32u);  workgroupBarrier();
  // offset 64
  let add64  = select(0u, temp[d - 64u],  d >= 64u);
  workgroupBarrier(); temp[d] = temp[d] + select(0u, add64,  d >= 64u);  workgroupBarrier();
  // offset 128
  let add128 = select(0u, temp[d - 128u], d >= 128u);
  workgroupBarrier(); temp[d] = temp[d] + select(0u, add128, d >= 128u); workgroupBarrier();
  // Convert inclusive -> exclusive: shift right by one (digit 0 -> 0)
  digit_base[d] = select(0u, temp[d - 1u], d > 0u);
}`,rs=256;function Ze(n,s){const h=[],m=[];let v=!0;for(const y of n.split(`
`)){const G=y.trim();let P;if((P=/^\/\/#if\s+(\w+)\s*$/.exec(G))!==null){const A=!!s[P[1]];m.push({parent:v,taken:A}),v=v&&A;continue}if(/^\/\/#else\s*$/.test(G)){const A=m[m.length-1];if(A===void 0)throw new Error("preprocessWGSL: #else without #if");v=A.parent&&!A.taken;continue}if(/^\/\/#endif\s*$/.test(G)){const A=m.pop();if(A===void 0)throw new Error("preprocessWGSL: #endif without #if");v=A.parent;continue}v&&h.push(y)}if(m.length!==0)throw new Error("preprocessWGSL: unterminated #if");return h.join(`
`)}const as=tn,is=8,os=96,ls=12,Pt=8,Ke=1<<Pt,Ye=256,_t=32/Pt,cs=0,ft=_t&1;function jt(n,s){return{sort_indices_buffer:s.createBuffer({label:"ping-pong payload (indices)",size:n*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),sort_depths_buffer:s.createBuffer({label:"ping-pong keys (depths)",size:n*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC})}}function us(n,s){const h=n.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:4,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:5,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:6,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:7,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),m=n.createPipelineLayout({bindGroupLayouts:[h]}),v=y=>n.createComputePipeline({layout:m,compute:{module:s,entryPoint:y,constants:{WG_SIZE:Ye}}});return{l0TileScan:v("prefix_l0_tile_scan"),l1TileScanOnL0:v("prefix_l1_tile_scan_on_l0_sums"),l1ScanSums:v("prefix_scan_l1_sums"),addL1ToL0:v("prefix_add_l1_to_l0_offsets"),addL0ToElems:v("prefix_add_l0_to_elements"),computeDigitBase:v("compute_digit_base"),prefixBindGroupLayout:h}}function ds(n,s,h){const m=n.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),v=n.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:4,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:5,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:6,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}}]}),y=n.createPipelineLayout({bindGroupLayouts:[m]}),G=n.createPipelineLayout({bindGroupLayouts:[v]}),P=[];for(let A=0;A<_t;A++){const D={PASS_ID:A+cs,RS_RADIX_LOG2:Pt,RS_RADIX_SIZE:Ke};P.push({localHistogram:n.createComputePipeline({layout:y,compute:{module:s,entryPoint:"local_histogram_pass",constants:D}}),scatterElements:n.createComputePipeline({layout:G,compute:{module:h,entryPoint:"scatter_elements",constants:D}})})}return{passes:P,localHistogramBindGroupLayout:m,scatterBindGroupLayout:v}}function fs(n){const s=n.createShaderModule({label:"local histogram",code:ns}),h=n.createShaderModule({label:"scatter",code:ts}),m=n.createShaderModule({label:"blelloch prefix",code:ss}),v=us(n,m),y=ds(n,s,h);return{localHistogramBindGroupLayout:y.localHistogramBindGroupLayout,scatterBindGroupLayout:y.scatterBindGroupLayout,passes:y.passes,hierarchicalBlelloch:v}}function Jt(n){const s=n.createTexture({label:"atlas stub (4x4x1 zero RGBA8)",size:{width:4,height:4,depthOrArrayLayers:1},format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),h=s.createView({dimension:"2d-array"}),m=n.createSampler({magFilter:"linear",minFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge",addressModeW:"clamp-to-edge"}),v=n.createBuffer({label:"atlas rects stub (5 zero floats)",size:4*5,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),y=n.createBuffer({label:"tex_params stub (atlas_enabled=0)",size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});n.queue.writeBuffer(y,0,new ArrayBuffer(32));const G={width:0,height:0,channels:0,kernel_type:0,num_rects:0,uv_extent:0,sb_number:0,format:4294967295,sh_bias:0,res_bias:0,compact_mult:0,layer_h:0,atlas_scale:0,atlas_offset:0,n_layers:0,n_cols:1,layer_cuts:new Uint32Array,column_cuts:new Uint32Array([0,0]),slice_width:0,rects_expanded:new Float32Array,atlas_bytes:new Uint8Array};return{texture:s,view:h,sampler:m,rectsBuffer:v,texParamsBuffer:y,meta:G}}const je=class je{constructor(s,h,m,v,y,G=null,P={}){S(this,"device");S(this,"pc");S(this,"presentationFormat");S(this,"camera_buffer");S(this,"render_settings_buffer");S(this,"draw_indirect_buffer");S(this,"splat_2d_buffer");S(this,"querySet");S(this,"resolveBuffer");S(this,"resultBuffer");S(this,"queriesPerFrame",is);S(this,"queryCapacityFrames",200);S(this,"sort_prefixBindGroup");S(this,"sort_pipelines");S(this,"sort_localHistogramBindGroups");S(this,"sort_scatterBindGroups");S(this,"lastFrame",0);S(this,"frameCount",0);S(this,"preprocessPipeline");S(this,"cullPipeline");S(this,"renderPipeline");S(this,"indirectPipeline");S(this,"renderShaderModule");S(this,"betaKernel",1);S(this,"fetchById");S(this,"octBound");S(this,"acc16");S(this,"f16");S(this,"packed");S(this,"kmode");S(this,"lean");S(this,"splat_frag_buffer");S(this,"accTexture",null);S(this,"accView",null);S(this,"accW",0);S(this,"accH",0);S(this,"legacyRenderPipeline",null);S(this,"varyingsPipeline",null);S(this,"msaa",!1);S(this,"msaaTexture",null);S(this,"msaaView",null);S(this,"msaaW",0);S(this,"msaaH",0);S(this,"msaaPipelines",new Map);S(this,"mkVariant",null);S(this,"fullByIdPipeline",null);S(this,"slopeTarget",null);S(this,"viewport",null);S(this,"slopeSource",0);S(this,"slopePipelines",new Map);S(this,"rendererBgls",[]);S(this,"betaKernelConst",1);S(this,"slopeBgl",null);S(this,"slopeBg",null);S(this,"slopeDummy",null);S(this,"refetch",null);S(this,"rfTsIndex",-1);S(this,"refetchApplied",!1);S(this,"rfKeys",null);S(this,"rfKeysCap",0);S(this,"rfParams",null);S(this,"rfLowBgl",null);S(this,"rfUpBgl",null);S(this,"rfSplatsBgl",null);S(this,"rfLowBg",null);S(this,"rfUpBg",null);S(this,"rfUpKey",[]);S(this,"rfSplatsBg",null);S(this,"rfSplatsKey",[]);S(this,"rfPipelines",new Map);S(this,"rfWl",0);S(this,"rfHl",0);S(this,"legacyRenderer",!1);S(this,"accResolvePipeline",null);S(this,"accResolveBgl",null);S(this,"accResolveBindGroup",null);S(this,"twoPass",!1);S(this,"twoPassThresh",.5);S(this,"twoPassParamsBuffer",null);S(this,"twoPassBgl",null);S(this,"twoPassBg",null);S(this,"twoPassSplatsBgl",null);S(this,"twoPassSplatsBg",null);S(this,"twoPassModules",new Map);S(this,"twoPassPipelines",new Map);S(this,"twoPassDepth",null);S(this,"twoPassDepthView",null);S(this,"twoPassW",0);S(this,"twoPassH",0);S(this,"overdrawMode",0);S(this,"overdrawMax",48);S(this,"ovTexture",null);S(this,"ovView",null);S(this,"ovW",0);S(this,"ovH",0);S(this,"ovParamsBuffer",null);S(this,"ovResolvePipeline",null);S(this,"ovResolveBgl",null);S(this,"ovResolveBg",null);S(this,"ovStatsPipeline",null);S(this,"ovStatsBgl",null);S(this,"ovStatsBg",null);S(this,"ovStatsBuffer",null);S(this,"ovReadback",null);S(this,"ovReadState","idle");S(this,"ovLastStats",null);S(this,"ovPipelines",new Map);S(this,"renderSettingsBgl");S(this,"preprocessBgl2");S(this,"renderSplatsBgl");S(this,"atlasBgl");S(this,"sort_info_buffer");S(this,"sort_ping_pong");S(this,"crsBg");S(this,"gsBg");S(this,"cullBg2");S(this,"preprocessBg1");S(this,"renderSplatsBindGroup");S(this,"renderSettingsBindGroup");S(this,"atlasBindGroup");S(this,"indirectBindGroup");S(this,"sh_solvers_buffer");S(this,"bfcParamsBuffer");S(this,"bfcBindGroupLayout");S(this,"bfcBindGroup");S(this,"staticSortKeys",null);S(this,"wideFrustum",!1);S(this,"staticKeysBuffer",null);S(this,"coneBuffer",null);S(this,"coneParamsBuffer",null);S(this,"coneBand",.1);S(this,"coneCmax",1.1);S(this,"bgColor",[0,0,0,0]);S(this,"showPerfDialogNext",!1);S(this,"requestReorderNextFrame",!1);S(this,"reorderInFlight",!1);S(this,"downloadOnceNextRead",!1);S(this,"downloadOnceFileName","fps_metrics");S(this,"allFrameTimes",[]);S(this,"lastStageBreakdownMs",null);S(this,"timeQueryEnabled");S(this,"atlas");S(this,"atlasParamsBuffer");S(this,"_atlasEnabled",!0);S(this,"mipLodBias",1);S(this,"_mipMode",1);S(this,"preFrame",null);S(this,"capPass",null);S(this,"histo",null);S(this,"histoPipelines",new Map);S(this,"histoBgl",null);S(this,"histoBg",null);S(this,"histoBgView",null);this.fetchById=P.fetchById??!0,this.staticSortKeys=P.staticSortKeys??null,this.wideFrustum=P.wideFrustum??!1,this.octBound=P.octBound??!1,this.acc16=P.acc16??!1,this.f16=(P.f16??!1)&&y.includes("shader-f16"),this.packed=P.packed??!1,this.kmode=P.kmode??0,this.lean=P.lean??!1,(P.f16??!1)&&!this.f16&&console.warn("[render_2dgs] f16 variant requested but the device has no shader-f16; using f32"),ye(`[render_2dgs] variants: fetch_by_id=${this.fetchById} oct_bound=${this.octBound} acc16=${this.acc16} f16=${this.f16} packed=${this.packed} kmode=${this.kmode} lean=${this.lean}`);const A=y.includes("timestamp-query");this.timeQueryEnabled=A,A&&ye("⏰ using timestamp-query"),this.pc=s,this.device=h,this.presentationFormat=m,this.camera_buffer=v,this.atlas=G??Jt(h),this.atlasParamsBuffer=h.createBuffer({label:"atlas_params UBO",size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.writeAtlasParams(),h.addEventListener("uncapturederror",we=>{console.error("A WebGPU error was not captured:",we.error)}),this._setupTimestampQueries(),this._setupBuffers();const D=(Math.floor((this.pc.num_points+Ye-1)/Ye)+1)*Ye,L=Math.ceil(D/Ye);console.log(`keys count adjusted: ${D}`),console.log(`key size: ${this.pc.num_points}`);const q=h.createBuffer({label:"sort info",size:16*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC|GPUBufferUsage.INDIRECT});this.sort_pipelines=fs(h);const z=[jt(D,h),jt(D,h)],W=h.createBuffer({label:"workgroup histograms",size:L*Ke*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),F=h.createBuffer({label:"workgroup prefixes",size:L*Ke*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),Y=h.createBuffer({label:"digit base",size:Ke*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),j=Math.ceil(L/Ye),ee=Math.ceil(j/Ye),N=h.createBuffer({label:"prefix l0 sums",size:j*Ke*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),J=h.createBuffer({label:"prefix l0 offsets",size:j*Ke*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),$=h.createBuffer({label:"prefix l1 sums",size:ee*Ke*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC}),I=h.createBuffer({label:"prefix l1 offsets",size:ee*Ke*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});this.sort_prefixBindGroup=h.createBindGroup({label:"prefix 2L bind group",layout:this.sort_pipelines.hierarchicalBlelloch.prefixBindGroupLayout,entries:[{binding:0,resource:{buffer:q}},{binding:1,resource:{buffer:W}},{binding:2,resource:{buffer:F}},{binding:3,resource:{buffer:N}},{binding:4,resource:{buffer:J}},{binding:5,resource:{buffer:$}},{binding:6,resource:{buffer:I}},{binding:7,resource:{buffer:Y}}]}),this.sort_localHistogramBindGroups=[h.createBindGroup({label:"localHistogram src=0",layout:this.sort_pipelines.localHistogramBindGroupLayout,entries:[{binding:0,resource:{buffer:q}},{binding:1,resource:{buffer:z[0].sort_depths_buffer}},{binding:2,resource:{buffer:W}}]}),h.createBindGroup({label:"localHistogram src=1",layout:this.sort_pipelines.localHistogramBindGroupLayout,entries:[{binding:0,resource:{buffer:q}},{binding:1,resource:{buffer:z[1].sort_depths_buffer}},{binding:2,resource:{buffer:W}}]})],this.sort_scatterBindGroups=[h.createBindGroup({label:"scatter 0->1",layout:this.sort_pipelines.scatterBindGroupLayout,entries:[{binding:0,resource:{buffer:q}},{binding:1,resource:{buffer:Y}},{binding:2,resource:{buffer:z[0].sort_depths_buffer}},{binding:3,resource:{buffer:z[1].sort_depths_buffer}},{binding:4,resource:{buffer:z[0].sort_indices_buffer}},{binding:5,resource:{buffer:z[1].sort_indices_buffer}},{binding:6,resource:{buffer:F}}]}),h.createBindGroup({label:"scatter 1->0",layout:this.sort_pipelines.scatterBindGroupLayout,entries:[{binding:0,resource:{buffer:q}},{binding:1,resource:{buffer:Y}},{binding:2,resource:{buffer:z[1].sort_depths_buffer}},{binding:3,resource:{buffer:z[0].sort_depths_buffer}},{binding:4,resource:{buffer:z[1].sort_indices_buffer}},{binding:5,resource:{buffer:z[0].sort_indices_buffer}},{binding:6,resource:{buffer:F}}]})],this.sort_info_buffer=q,this.sort_ping_pong=z;const X=this.device.createBindGroupLayout({label:"camera + renderSettings",entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}}]}),ne=this.device.createBindGroupLayout({label:"gaussians + splats",entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),te=this.device.createBindGroupLayout({label:"cullBgl2",entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),le=this.device.createBindGroupLayout({label:"preprocessBgl2",entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:4,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:5,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}},{binding:6,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:7,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]});this.crsBg=this.device.createBindGroup({label:"camera + renderSettings",layout:X,entries:[{binding:0,resource:{buffer:this.camera_buffer}},{binding:1,resource:{buffer:this.render_settings_buffer}}]}),this.gsBg=this.device.createBindGroup({label:"surfels + splats",layout:ne,entries:[{binding:0,resource:{buffer:this.pc.surfel_buffer}},{binding:1,resource:{buffer:this.splat_2d_buffer}}]}),this.cullBg2=this.device.createBindGroup({label:"cullBg2",layout:te,entries:[{binding:0,resource:{buffer:this.sort_info_buffer}},{binding:1,resource:{buffer:this.sort_ping_pong[0].sort_depths_buffer}},{binding:2,resource:{buffer:this.sort_ping_pong[0].sort_indices_buffer}},{binding:3,resource:{buffer:this.sh_solvers_buffer}}]}),this.preprocessBgl2=le,this.preprocessBg1=this.device.createBindGroup({label:"preprocessBg1",layout:le,entries:[{binding:0,resource:{buffer:this.sort_info_buffer}},{binding:1,resource:{buffer:this.sh_solvers_buffer}},{binding:2,resource:{buffer:this.splat_2d_buffer}},{binding:3,resource:{buffer:this.pc.sv_params_buffer}},{binding:4,resource:{buffer:this.atlas.rectsBuffer}},{binding:5,resource:{buffer:this.atlasParamsBuffer}},{binding:6,resource:{buffer:this.pc.surfel_buffer}},{binding:7,resource:{buffer:this.splat_frag_buffer}}]});const ce=this.device.createShaderModule({code:Qn});this.indirectPipeline=this.device.createComputePipeline({label:"indirect dispatch calc",layout:"auto",compute:{module:ce,entryPoint:"write_dispatch_triples",constants:{RS_RADIX_SIZE:256}}}),this.indirectBindGroup=this.device.createBindGroup({label:"indirect dispatch bind group",layout:this.indirectPipeline.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.sort_info_buffer}},{binding:1,resource:{buffer:this.draw_indirect_buffer}}]}),this.bfcParamsBuffer=this.device.createBuffer({label:"bfc params (uniform, 16 B)",size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.device.queue.writeBuffer(this.bfcParamsBuffer,0,new Float32Array([2,0,0,0]));const ae=[{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}}],_e=[{binding:1,resource:{buffer:this.bfcParamsBuffer}}];if(this.staticSortKeys){if(this.staticSortKeys.length!==this.pc.num_points)throw new Error(`staticSortKeys has ${this.staticSortKeys.length} entries, expected ${this.pc.num_points}`);this.staticKeysBuffer=this.device.createBuffer({label:"static sort keys",size:Ve(this.staticSortKeys.byteLength),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.device.queue.writeBuffer(this.staticKeysBuffer,0,this.staticSortKeys),ae.push({binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}}),_e.push({binding:2,resource:{buffer:this.staticKeysBuffer}})}const M=this.pc.cones??null;M&&M.n===this.pc.num_points?(this.coneBand=M.band,this.coneCmax=M.cmax,this.coneBuffer=this.device.createBuffer({label:"learned cones (u32 per surfel)",size:Ve(M.packed.byteLength),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.device.queue.writeBuffer(this.coneBuffer,0,M.packed),this.coneParamsBuffer=this.device.createBuffer({label:"cone params (uniform, 16 B)",size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.setCones(!0),ae.push({binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}}),ae.push({binding:4,visibility:GPUShaderStage.COMPUTE,buffer:{type:"uniform"}}),_e.push({binding:3,resource:{buffer:this.coneBuffer}}),_e.push({binding:4,resource:{buffer:this.coneParamsBuffer}})):M&&console.warn(`[cones] bundle has ${M.n} cones for ${this.pc.num_points} surfels: ignored`),this.bfcBindGroupLayout=this.device.createBindGroupLayout({label:"bfc params (cull group 3)",entries:ae}),this.bfcBindGroup=this.device.createBindGroup({label:"bfc params bind",layout:this.bfcBindGroupLayout,entries:_e});const de=this.device.createShaderModule({code:Ze(es,{STATIC_KEYS:this.staticSortKeys!==null,CONES:this.coneBuffer!==null,WIDE_FRUSTUM:this.wideFrustum})});this.cullPipeline=this.device.createComputePipeline({label:"surfel_cull",layout:this.device.createPipelineLayout({bindGroupLayouts:[X,ne,te,this.bfcBindGroupLayout]}),compute:{module:de,entryPoint:"surfel_cull"}});const K=this.device.createShaderModule({code:Ze(Xn,{PACKED:this.packed})});this.preprocessPipeline=this.device.createComputePipeline({label:"preprocess_2dgs",layout:this.device.createPipelineLayout({bindGroupLayouts:[X,le]}),compute:{module:K,entryPoint:"preprocess"}});const C=this.device.createShaderModule({label:"render_2dgs",code:Ze(Xe,{FETCH_BY_ID:this.fetchById,OCT:this.octBound,F16:this.f16,PACKED:this.packed&&this.fetchById,LEAN:this.lean})});C.getCompilationInfo().then(we=>{we.messages.length>0?(console.group("[render_2dgs.wgsl] compilation messages"),we.messages.forEach(me=>{(me.type==="error"?console.error:me.type==="warning"?console.warn:console.log)(`${me.type} (line ${me.lineNum}:${me.linePos}): ${me.message}`)}),console.groupEnd()):console.log("[render_2dgs.wgsl] compiled clean")});const H=this.device.createBindGroupLayout({label:"render_settings (vertex+fragment)",entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),fe=this.fetchById?GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT:GPUShaderStage.VERTEX,xe=this.device.createBindGroupLayout({label:"splats_2d + indices (vertex)",entries:[{binding:0,visibility:fe,buffer:{type:"read-only-storage"}},{binding:1,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"read-only-storage"}}]}),ie=this.device.createBindGroupLayout({label:"atlas (fragment)",entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array",multisampled:!1}},{binding:1,visibility:GPUShaderStage.FRAGMENT,sampler:{type:"filtering"}},{binding:2,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:3,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"read-only-storage"}}]}),ve=this.atlas.meta.format!==4294967295&&this.atlas.meta.kernel_type===0?0:1;this.device.pushErrorScope("validation"),this.renderPipeline=this.device.createRenderPipeline({label:"render_2dgs",layout:this.device.createPipelineLayout({bindGroupLayouts:[H,xe,ie]}),vertex:{module:C,entryPoint:"vs_main"},fragment:{module:C,entryPoint:"fs_main",constants:{BETA_KERNEL:this.kmode===3?0:ve,KMODE:this.kmode===3?0:this.kmode},targets:[{format:this.presentationFormat,blend:{color:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"}}}]},primitive:{topology:"triangle-strip",cullMode:"none"}});const ge=(we,me,Pe,se=1,b=this.lean)=>{const T=this.device.createShaderModule({label:`render_2dgs (${we})`,code:Ze(Xe,{FETCH_BY_ID:me,OCT:Pe,F16:this.f16,PACKED:this.packed&&me,LEAN:b})});return this.device.createRenderPipeline({label:`render_2dgs_${we}`,multisample:{count:se},layout:this.device.createPipelineLayout({bindGroupLayouts:[H,xe,ie]}),vertex:{module:T,entryPoint:"vs_main"},fragment:{module:T,entryPoint:"fs_main",constants:{BETA_KERNEL:this.kmode===3?0:ve,KMODE:this.kmode===3?0:this.kmode},targets:[{format:this.presentationFormat,blend:{color:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"}}}]},primitive:{topology:"triangle-strip",cullMode:"none"}})};this.rendererBgls=[H,xe,ie],this.betaKernelConst=ve,this.varyingsPipeline=ge("varyings",!1,this.octBound),this.legacyRenderPipeline=this.octBound?ge("legacy",!1,!1):this.varyingsPipeline,this.mkVariant=ge,this.device.popErrorScope().then(we=>{we?console.error("[render_2dgs] pipeline create validation error:",we.message):console.log("[render_2dgs] pipeline created OK")}),this.renderSettingsBindGroup=this.device.createBindGroup({label:"render_settings (vertex)",layout:H,entries:[{binding:0,resource:{buffer:this.render_settings_buffer}}]}),this.renderSplatsBindGroup=this.device.createBindGroup({label:"splats_2d + indices (vertex)",layout:xe,entries:[{binding:0,resource:{buffer:this.splat_2d_buffer}},{binding:1,resource:{buffer:this.sort_ping_pong[ft].sort_indices_buffer}},{binding:2,resource:{buffer:this.splat_frag_buffer}}]}),this.atlasBindGroup=this.device.createBindGroup({label:"atlas (fragment)",layout:ie,entries:[{binding:0,resource:this.atlas.view},{binding:1,resource:this.atlasSampler()},{binding:2,resource:{buffer:this.atlas.texParamsBuffer}},{binding:3,resource:{buffer:this.atlas.rectsBuffer}}]}),this.renderShaderModule=C,this.betaKernel=ve,this.renderSettingsBgl=H,this.renderSplatsBgl=xe,this.atlasBgl=ie}get totalQueryCount(){return this.queriesPerFrame*this.queryCapacityFrames}get resolvesIntoTarget(){return this.msaa||this.acc16||this.overdrawMode!==0||this.histoActive}setSlopeAtlas(s,h){this.slopeBgl||(this.slopeBgl=this.device.createBindGroupLayout({label:"slope sidecar",entries:[{binding:6,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"float",viewDimension:"2d-array"}},{binding:7,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]})),s||(this.slopeDummy??(this.slopeDummy=this.device.createTexture({size:[1,1,1],format:"rgba8unorm",usage:GPUTextureUsage.TEXTURE_BINDING})),s=this.slopeDummy.createView({dimension:"2d-array"}));const m=this.device.createBuffer({label:"slope params",size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.device.queue.writeBuffer(m,0,new Float32Array(h)),this.slopeBg=this.device.createBindGroup({layout:this.slopeBgl,entries:[{binding:6,resource:s},{binding:7,resource:{buffer:m}}]})}slopePipelineFor(s,h){this.slopeBg||this.setSlopeAtlas(null,[0,0,0,0]);const m=`${s?1:0}${h?1:0}${this.slopeSource}`;let v=this.slopePipelines.get(m);if(!v){const y=this.device.createShaderModule({label:`render_2dgs slope (${m})`,code:Ze(Xe,{FETCH_BY_ID:s,OCT:h})}),G={color:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"}};v=this.device.createRenderPipeline({label:`render_2dgs_slope_${m}`,layout:this.device.createPipelineLayout({bindGroupLayouts:[...this.rendererBgls,this.slopeBgl]}),vertex:{module:y,entryPoint:"vs_main"},fragment:{module:y,entryPoint:"fs_slope",constants:{BETA_KERNEL:this.betaKernelConst,SLOPE_SRC:this.slopeSource},targets:[{format:this.presentationFormat,blend:G},{format:"rgba16float",blend:G}]},primitive:{topology:"triangle-strip",cullMode:"none"}}),this.slopePipelines.set(m,v)}return v}rfEnsure(s,h){var A;const m=this.device;this.rfLowBgl||(this.rfLowBgl=m.createBindGroupLayout({label:"refetch (low)",entries:[{binding:10,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"storage"}},{binding:11,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),this.rfUpBgl=m.createBindGroupLayout({label:"refetch (up)",entries:[{binding:10,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"storage"}},{binding:11,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:12,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"unfilterable-float"}},{binding:13,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"unfilterable-float"}},{binding:14,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"unfilterable-float"}},{binding:15,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"unfilterable-float"}}]}),this.rfSplatsBgl=m.createBindGroupLayout({label:"refetch splats",entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"read-only-storage"}},{binding:1,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"read-only-storage"}}]}),this.rfParams=m.createBuffer({label:"refetch params",size:32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}));const v=s*h*4*4;(!this.rfKeys||this.rfKeysCap<v)&&((A=this.rfKeys)==null||A.destroy(),this.rfKeysCap=Math.ceil(v*1.25/256)*256,this.rfKeys=m.createBuffer({label:"refetch keys",size:this.rfKeysCap,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.rfLowBg=null,this.rfUpBg=null),this.rfLowBg||(this.rfLowBg=m.createBindGroup({layout:this.rfLowBgl,entries:[{binding:10,resource:{buffer:this.rfKeys}},{binding:11,resource:{buffer:this.rfParams}}]}));const y=this.refetch,G=new Uint32Array([s,h,y.W,y.H,0,0,0,0]),P=new Float32Array(G.buffer);P[4]=y.thr,P[5]=y.gain,G[6]=y.edge?1:0,m.queue.writeBuffer(this.rfParams,0,G),this.rfWl=s,this.rfHl=h}rfPipeline(s,h,m){const v=s==="up"?"up":`${s}${h?1:0}${m?1:0}`;let y=this.rfPipelines.get(v);if(y)return y;const G=this.device.createShaderModule({label:`render_2dgs refetch (${v})`,code:Ze(Xe,{FETCH_BY_ID:s==="up"?!1:h,OCT:s==="up"?!1:m})}),P={color:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"}},A={BETA_KERNEL:this.betaKernelConst};if(s==="up")y=this.device.createRenderPipeline({label:"render_2dgs_refetch_up",layout:this.device.createPipelineLayout({bindGroupLayouts:[this.rendererBgls[0],this.rfSplatsBgl,this.rendererBgls[2],this.rfUpBgl]}),vertex:{module:G,entryPoint:"vs_rf_full"},fragment:{module:G,entryPoint:"fs_refetch_up",constants:A,targets:[{format:this.presentationFormat}]},primitive:{topology:"triangle-list"}});else{const D=this.device.createPipelineLayout({bindGroupLayouts:[...this.rendererBgls,this.rfLowBgl]});y=this.device.createRenderPipeline({label:`render_2dgs_refetch_${v}`,layout:D,vertex:{module:G,entryPoint:"vs_main"},fragment:s==="select"?{module:G,entryPoint:"fs_refetch_select",constants:A,targets:[{format:"rgba16float",writeMask:0}]}:{module:G,entryPoint:"fs_refetch_cw",constants:A,targets:[{format:this.presentationFormat,blend:P},{format:"rgba16float",blend:P},{format:"rgba16float",blend:P},{format:"rgba16float",blend:P}]},primitive:{topology:"triangle-strip",cullMode:"none"}})}return this.rfPipelines.set(v,y),y}refetchPass(s,h){const m=this.refetch,v=[this.splat_2d_buffer,this.sort_ping_pong[ft].sort_indices_buffer];(!this.rfSplatsBg||v.some((A,D)=>A!==this.rfSplatsKey[D]))&&(this.rfSplatsBg=this.device.createBindGroup({layout:this.rfSplatsBgl,entries:[{binding:0,resource:{buffer:v[0]}},{binding:1,resource:{buffer:v[1]}}]}),this.rfSplatsKey=v);const y=[this.rfKeys,m.wa,m.wb,m.wc,m.low];(!this.rfUpBg||y.some((A,D)=>A!==this.rfUpKey[D]))&&(this.rfUpBg=this.device.createBindGroup({layout:this.rfUpBgl,entries:[{binding:10,resource:{buffer:this.rfKeys}},{binding:11,resource:{buffer:this.rfParams}},{binding:12,resource:m.wa},{binding:13,resource:m.wb},{binding:14,resource:m.low},{binding:15,resource:m.wc}]}),this.rfUpKey=y);const G={label:"refetch_up",colorAttachments:[{view:h,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:1}}]};this.rfTsIndex>=0&&(G.timestampWrites={querySet:this.querySet,endOfPassWriteIndex:this.rfTsIndex},this.rfTsIndex=-1);const P=s.beginRenderPass(G);P.setPipeline(this.rfPipeline("up",!1,!1)),P.setBindGroup(0,this.renderSettingsBindGroup),P.setBindGroup(1,this.rfSplatsBg),P.setBindGroup(2,this.atlasBindGroup),P.setBindGroup(3,this.rfUpBg),P.draw(3),P.end()}get hasCones(){return this.coneBuffer!==null}setCones(s){this.coneParamsBuffer&&this.device.queue.writeBuffer(this.coneParamsBuffer,0,new Float32Array([s?1:0,this.coneBand,this.coneCmax,0]))}setBfcParams(s,h){this.device.queue.writeBuffer(this.bfcParamsBuffer,0,new Float32Array([s,h[0],h[1],h[2]]))}get texParamsBuffer(){return this.atlas.texParamsBuffer}get hasAtlas(){return this.atlas.meta.format!==4294967295}writeAtlasParams(){var v;const s=new ArrayBuffer(32),h=new Uint32Array(s),m=new Float32Array(s);h[0]=(this.atlas.meta.slice_width||this.atlas.meta.width)|0,h[1]=this.atlas.meta.layer_h|0,m[2]=this.atlas.meta.uv_extent||0,h[3]=this.atlas.meta.probe_mode|0||0,h[4]=this._mipMode!==0?Math.max(1,((v=this.atlas.meta.mip_bytes)==null?void 0:v.length)??1):1,m[5]=this.mipLodBias,h[6]=this._mipMode===2||this._mipMode===3?1:0,this.device.queue.writeBuffer(this.atlasParamsBuffer,0,s)}setMsaa(s){s!==this.msaa&&(this.msaa=s,ye(`[render_2dgs] MSAA 4x: ${s?"ON":"OFF"}`))}get isMsaa(){return this.msaa}msaaPipelineFor(s,h){const m=`${s?"byid":"var"}_${h?"oct":"quad"}`;let v=this.msaaPipelines.get(m);return v||(v=this.mkVariant(`msaa4_${m}`,s,h,4),this.msaaPipelines.set(m,v)),v}ensureMsaaResources(s,h){var m;this.msaaTexture!==null&&this.msaaW===s&&this.msaaH===h||((m=this.msaaTexture)==null||m.destroy(),this.msaaTexture=this.device.createTexture({label:"msaa4 colour",size:{width:s,height:h},sampleCount:4,format:this.presentationFormat,usage:GPUTextureUsage.RENDER_ATTACHMENT}),this.msaaView=this.msaaTexture.createView(),this.msaaW=s,this.msaaH=h)}setTwoPass(s){s!==this.twoPass&&(this.twoPass=s,ye(`[render_2dgs] two-pass layer path: ${s?"ON":"OFF"} (thresh ${this.twoPassThresh.toFixed(2)})`))}get isTwoPass(){return this.twoPass}setOpaqueThresh(s){this.twoPassThresh=Math.min(.999,Math.max(.001,s)),this.writeTwoPassParams()}get opaqueThresh(){return this.twoPassThresh}writeTwoPassParams(){this.twoPassParamsBuffer!==null&&this.device.queue.writeBuffer(this.twoPassParamsBuffer,0,new Float32Array([this.twoPassThresh,0,0,0]))}ensureSplatsVF(){this.twoPassSplatsBg===null&&(this.twoPassSplatsBgl=this.device.createBindGroupLayout({label:"splats_2d + indices (vertex+fragment)",entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"read-only-storage"}},{binding:1,visibility:GPUShaderStage.VERTEX,buffer:{type:"read-only-storage"}}]}),this.twoPassSplatsBg=this.device.createBindGroup({label:"splats_2d + indices (vertex+fragment)",layout:this.twoPassSplatsBgl,entries:[{binding:0,resource:{buffer:this.splat_2d_buffer}},{binding:1,resource:{buffer:this.sort_ping_pong[ft].sort_indices_buffer}}]}))}ensureTwoPassResources(s,h){var m;this.ensureSplatsVF(),this.twoPassParamsBuffer===null&&(this.twoPassParamsBuffer=this.device.createBuffer({label:"twopass params",size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.writeTwoPassParams(),this.twoPassBgl=this.device.createBindGroupLayout({label:"twopass (camera + params)",entries:[{binding:0,visibility:GPUShaderStage.VERTEX,buffer:{type:"uniform"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),this.twoPassBg=this.device.createBindGroup({label:"twopass (camera + params)",layout:this.twoPassBgl,entries:[{binding:0,resource:{buffer:this.camera_buffer}},{binding:1,resource:{buffer:this.twoPassParamsBuffer}}]})),!(this.twoPassDepth!==null&&this.twoPassW===s&&this.twoPassH===h)&&((m=this.twoPassDepth)==null||m.destroy(),this.twoPassDepth=this.device.createTexture({label:"twopass layer depth",size:{width:Math.max(1,s),height:Math.max(1,h),depthOrArrayLayers:1},format:"depth32float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.twoPassDepthView=this.twoPassDepth.createView(),this.twoPassW=s,this.twoPassH=h)}renderModuleFor(s,h,m){const v=`${s?"byid":"vary"}_${h?"oct":"quad"}_${m?"hwz":"z0"}`,y=this.twoPassModules.get(v);if(y!==void 0)return y;const G=this.device.createShaderModule({label:`render_2dgs (${v})`,code:Ze(Xe,{FETCH_BY_ID:s,OCT:h,HW_DEPTH:m})});return G.getCompilationInfo().then(P=>{for(const A of P.messages)A.type==="error"&&console.error(`[render_2dgs ${v}] (line ${A.lineNum}:${A.linePos}): ${A.message}`)}),this.twoPassModules.set(v,G),G}twoPassPipelinesFor(s,h){const m=`${s?"byid":"vary"}_${h?"oct":"quad"}`,v=this.twoPassPipelines.get(m);if(v!==void 0)return v;const y=this.renderModuleFor(s,h,!0),G=this.device.createPipelineLayout({bindGroupLayouts:[this.renderSettingsBgl,this.twoPassSplatsBgl,this.atlasBgl,this.twoPassBgl]});this.device.pushErrorScope("validation");const P=this.device.createRenderPipeline({label:`render_2dgs_opaque_${m}`,layout:G,vertex:{module:y,entryPoint:"vs_main"},fragment:{module:y,entryPoint:"fs_opaque",constants:{BETA_KERNEL:this.betaKernel},targets:[{format:this.presentationFormat}]},depthStencil:{format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"},primitive:{topology:"triangle-strip",cullMode:"none"}}),A=this.device.createRenderPipeline({label:`render_2dgs_front_${m}`,layout:G,vertex:{module:y,entryPoint:"vs_main"},fragment:{module:y,entryPoint:"fs_front",constants:{BETA_KERNEL:this.betaKernel},targets:[{format:this.presentationFormat,blend:je.BLEND_OVER}]},depthStencil:{format:"depth32float",depthWriteEnabled:!1,depthCompare:"less"},primitive:{topology:"triangle-strip",cullMode:"none"}});this.device.popErrorScope().then(L=>{L?console.error(`[render_2dgs twopass ${m}] pipeline validation error:`,L.message):console.log(`[render_2dgs twopass ${m}] pipelines created OK`)});const D={opaque:P,front:A};return this.twoPassPipelines.set(m,D),D}setOverdrawMode(s){s!==this.overdrawMode&&(this.overdrawMode=s,this.ovLastStats=null,ye(`[render_2dgs] overdraw view: ${["off","shaded fragments","rasterised fragments"][s]}`))}get overdrawModeValue(){return this.overdrawMode}setOverdrawMax(s){this.overdrawMax=Math.max(1,s),this.ovParamsBuffer&&this.device.queue.writeBuffer(this.ovParamsBuffer,0,new Float32Array([this.overdrawMax,0,0,0]))}ensureOverdrawResources(s,h){var m;if(this.ensureSplatsVF(),this.ovResolvePipeline===null){this.ovParamsBuffer=this.device.createBuffer({label:"overdraw params",size:16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.device.queue.writeBuffer(this.ovParamsBuffer,0,new Float32Array([this.overdrawMax,0,0,0]));const v=`
struct OvParams { max_count : f32, _a : f32, _b : u32, _c : u32 };
@group(0) @binding(0) var cnt : texture_2d<f32>;
@group(0) @binding(1) var<uniform> ov : OvParams;
@vertex fn vs_main(@builtin(vertex_index) vid : u32) -> @builtin(position) vec4<f32> {
    const pos = array(vec2<f32>(-1.0, -1.0), vec2<f32>(3.0, -1.0), vec2<f32>(-1.0, 3.0));
    return vec4<f32>(pos[vid], 0.0, 1.0);
}
// 0 → near-black, ¼ → blue, ½ → green, ¾ → yellow, 1 → red, beyond → white.
fn ramp(t : f32) -> vec3<f32> {
    let c0 = vec3<f32>(0.03, 0.03, 0.12); let c1 = vec3<f32>(0.10, 0.35, 1.00);
    let c2 = vec3<f32>(0.10, 0.90, 0.30); let c3 = vec3<f32>(1.00, 0.90, 0.10);
    let c4 = vec3<f32>(1.00, 0.15, 0.10);
    if t >= 1.0 { return mix(c4, vec3<f32>(1.0), clamp((t - 1.0) * 4.0, 0.0, 1.0)); }
    let u = t * 4.0;
    if u < 1.0 { return mix(c0, c1, u); }
    if u < 2.0 { return mix(c1, c2, u - 1.0); }
    if u < 3.0 { return mix(c2, c3, u - 2.0); }
    return mix(c3, c4, u - 3.0);
}
@fragment fn fs_main(@builtin(position) p : vec4<f32>) -> @location(0) vec4<f32> {
    let dims = vec2<i32>(textureDimensions(cnt));
    let q = clamp(vec2<i32>(floor(p.xy)), vec2<i32>(0), dims - vec2<i32>(1));
    let c = textureLoad(cnt, q, 0).r;
    if c <= 0.0 { return vec4<f32>(0.0, 0.0, 0.0, 1.0); }
    return vec4<f32>(ramp(c / ov.max_count), 1.0);
}`,y=this.device.createShaderModule({label:"overdraw_resolve",code:v});this.ovResolveBgl=this.device.createBindGroupLayout({label:"overdraw resolve",entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"unfilterable-float"}},{binding:1,visibility:GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}}]}),this.ovResolvePipeline=this.device.createRenderPipeline({label:"overdraw_resolve",layout:this.device.createPipelineLayout({bindGroupLayouts:[this.ovResolveBgl]}),vertex:{module:y,entryPoint:"vs_main"},fragment:{module:y,entryPoint:"fs_main",targets:[{format:this.presentationFormat}]},primitive:{topology:"triangle-list"}});const G=`
@group(0) @binding(0) var cnt : texture_2d<f32>;
@group(0) @binding(1) var<storage, read_write> stats : array<atomic<u32>, 4>;   // sum, max, covered px, pad
var<workgroup> w_sum : atomic<u32>;
var<workgroup> w_max : atomic<u32>;
var<workgroup> w_cov : atomic<u32>;
@compute @workgroup_size(16, 16)
fn main(@builtin(global_invocation_id) gid : vec3<u32>, @builtin(local_invocation_index) li : u32) {
    if li == 0u { atomicStore(&w_sum, 0u); atomicStore(&w_max, 0u); atomicStore(&w_cov, 0u); }
    workgroupBarrier();
    let dims = textureDimensions(cnt);
    if gid.x < dims.x && gid.y < dims.y {
        let c = u32(textureLoad(cnt, vec2<i32>(gid.xy), 0).r + 0.5);
        if c > 0u { atomicAdd(&w_sum, c); atomicMax(&w_max, c); atomicAdd(&w_cov, 1u); }
    }
    workgroupBarrier();
    if li == 0u {
        atomicAdd(&stats[0], atomicLoad(&w_sum));
        atomicMax(&stats[1], atomicLoad(&w_max));
        atomicAdd(&stats[2], atomicLoad(&w_cov));
    }
}`,P=this.device.createShaderModule({label:"overdraw_stats",code:G});this.ovStatsBgl=this.device.createBindGroupLayout({label:"overdraw stats",entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,texture:{sampleType:"unfilterable-float"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}}]}),this.ovStatsPipeline=this.device.createComputePipeline({label:"overdraw_stats",layout:this.device.createPipelineLayout({bindGroupLayouts:[this.ovStatsBgl]}),compute:{module:P,entryPoint:"main"}}),this.ovStatsBuffer=this.device.createBuffer({label:"overdraw stats",size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),this.ovReadback=this.device.createBuffer({label:"overdraw stats readback",size:16,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}this.ovTexture!==null&&this.ovW===s&&this.ovH===h||((m=this.ovTexture)==null||m.destroy(),this.ovTexture=this.device.createTexture({label:"overdraw counts",size:{width:Math.max(1,s),height:Math.max(1,h),depthOrArrayLayers:1},format:"r16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.ovView=this.ovTexture.createView(),this.ovResolveBg=this.device.createBindGroup({label:"overdraw resolve",layout:this.ovResolveBgl,entries:[{binding:0,resource:this.ovView},{binding:1,resource:{buffer:this.ovParamsBuffer}}]}),this.ovStatsBg=this.device.createBindGroup({label:"overdraw stats",layout:this.ovStatsBgl,entries:[{binding:0,resource:this.ovView},{binding:1,resource:{buffer:this.ovStatsBuffer}}]}),this.ovW=s,this.ovH=h)}ovPipelineFor(s,h,m){const v=`${s}_${h?"byid":"vary"}_${m?"oct":"quad"}`,y=this.ovPipelines.get(v);if(y!==void 0)return y;const G=s.startsWith("tp_"),P=this.renderModuleFor(h,m,G),A=this.device.createPipelineLayout({bindGroupLayouts:G?[this.renderSettingsBgl,this.twoPassSplatsBgl,this.atlasBgl,this.twoPassBgl]:[this.renderSettingsBgl,this.twoPassSplatsBgl,this.atlasBgl]}),D={single_raster:"fs_count_raster",single_shaded:"fs_count_shaded",tp_raster:"fs_count_raster",tp_opaque:"fs_count_opaque",tp_front:"fs_count_front"}[s];let L;s==="tp_raster"?L={format:"depth32float",depthWriteEnabled:!1,depthCompare:"always"}:s==="tp_opaque"?L={format:"depth32float",depthWriteEnabled:!0,depthCompare:"less"}:s==="tp_front"&&(L={format:"depth32float",depthWriteEnabled:!1,depthCompare:"less"}),this.device.pushErrorScope("validation");const q=this.device.createRenderPipeline({label:`render_2dgs_${v}`,layout:A,vertex:{module:P,entryPoint:"vs_main"},fragment:{module:P,entryPoint:D,constants:{BETA_KERNEL:this.betaKernel},targets:[{format:"r16float",blend:je.BLEND_ADD}]},depthStencil:L,primitive:{topology:"triangle-strip",cullMode:"none"}});return this.device.popErrorScope().then(z=>{z&&console.error(`[render_2dgs overdraw ${v}] pipeline validation error:`,z.message)}),this.ovPipelines.set(v,q),q}async readOverdrawStats(){if(this.ovReadState!=="copied"||this.ovReadback===null)return this.ovLastStats;this.ovReadState="mapping";try{await this.ovReadback.mapAsync(GPUMapMode.READ);const s=new Uint32Array(this.ovReadback.getMappedRange().slice(0));this.ovReadback.unmap();const h=Math.max(1,this.ovW*this.ovH);this.ovLastStats={mean:s[0]/h,meanCovered:s[2]>0?s[0]/s[2]:0,max:s[1],coveredFrac:s[2]/h}}finally{this.ovReadState="idle"}return this.ovLastStats}ensureAccResources(s,h){var m;if(this.accResolvePipeline===null){const v=`
@group(0) @binding(0) var src : texture_2d<f32>;
@vertex fn vs_main(@builtin(vertex_index) vid : u32) -> @builtin(position) vec4<f32> {
    const pos = array(vec2<f32>(-1.0, -1.0), vec2<f32>(3.0, -1.0), vec2<f32>(-1.0, 3.0));
    return vec4<f32>(pos[vid], 0.0, 1.0);
}
@fragment fn fs_main(@builtin(position) p : vec4<f32>) -> @location(0) vec4<f32> {
    let dims = vec2<i32>(textureDimensions(src));
    let q = clamp(vec2<i32>(floor(p.xy)), vec2<i32>(0), dims - vec2<i32>(1));
    return textureLoad(src, q, 0);
}`,y=this.device.createShaderModule({label:"acc16_resolve",code:v});this.accResolveBgl=this.device.createBindGroupLayout({label:"acc16_resolve src",entries:[{binding:0,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"unfilterable-float"}}]}),this.accResolvePipeline=this.device.createRenderPipeline({label:"acc16_resolve",layout:this.device.createPipelineLayout({bindGroupLayouts:[this.accResolveBgl]}),vertex:{module:y,entryPoint:"vs_main"},fragment:{module:y,entryPoint:"fs_main",targets:[{format:this.presentationFormat}]},primitive:{topology:"triangle-list"}})}this.accTexture!==null&&this.accW===s&&this.accH===h||((m=this.accTexture)==null||m.destroy(),this.accTexture=this.device.createTexture({label:"acc16 target",size:{width:Math.max(1,s),height:Math.max(1,h),depthOrArrayLayers:1},format:"rgba16float",usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.accView=this.accTexture.createView(),this.accResolveBindGroup=this.device.createBindGroup({label:"acc16_resolve bind",layout:this.accResolveBgl,entries:[{binding:0,resource:this.accView}]}),this.accW=s,this.accH=h)}setAtlas(s){this.atlas=s??Jt(this.device),this.writeAtlasParams(),this.preprocessBg1=this.device.createBindGroup({label:"preprocessBg1",layout:this.preprocessBgl2,entries:[{binding:0,resource:{buffer:this.sort_info_buffer}},{binding:1,resource:{buffer:this.sh_solvers_buffer}},{binding:2,resource:{buffer:this.splat_2d_buffer}},{binding:3,resource:{buffer:this.pc.sv_params_buffer}},{binding:4,resource:{buffer:this.atlas.rectsBuffer}},{binding:5,resource:{buffer:this.atlasParamsBuffer}},{binding:6,resource:{buffer:this.pc.surfel_buffer}},{binding:7,resource:{buffer:this.splat_frag_buffer}}]}),this.atlasBindGroup=this.device.createBindGroup({label:"atlas (fragment)",layout:this.atlasBgl,entries:[{binding:0,resource:this.atlas.view},{binding:1,resource:this.atlasSampler()},{binding:2,resource:{buffer:this.atlas.texParamsBuffer}},{binding:3,resource:{buffer:this.atlas.rectsBuffer}}]}),this.atlas.meta.format!==4294967295&&pt(this.device,this.atlas.texParamsBuffer,this.atlas.meta,this._atlasEnabled,this._mipMode)}setAtlasEnabled(s){this.atlas.meta.format!==4294967295&&(this._atlasEnabled=s,pt(this.device,this.atlas.texParamsBuffer,this.atlas.meta,s,this._mipMode))}setMipLodBias(s){this.mipLodBias=s,this.writeAtlasParams()}setFetchById(s){s!==this.fetchById&&(this.fetchById=s,ye(`[render_2dgs] fragment inputs: ${s?"fetch-by-id (storage re-read)":"13 flat varyings"}`))}get isFetchById(){return this.fetchById}setLowPass(s){Rn(s,this.device,this.render_settings_buffer)}setLegacyRenderer(s){if(s===this.legacyRenderer)return;this.legacyRenderer=s,Un({legacyPos:s,hypLegacy:s},this.device,this.render_settings_buffer);const h=!s&&this.octBound?8:4;this.device.queue.writeBuffer(this.draw_indirect_buffer,0,new Uint32Array([h])),ye(`[render_2dgs] renderer: ${s?"LEGACY (varyings, quad, f16 centres)":"current"}`)}get isLegacyRenderer(){return this.legacyRenderer}atlasSampler(){return this._mipMode===2&&this.atlas.samplerAniso?this.atlas.samplerAniso:this._mipMode===3&&this.atlas.samplerTri?this.atlas.samplerTri:this.atlas.sampler}byIdPipelineForMip(){return!this.lean||this._mipMode!==2&&this._mipMode!==3?this.renderPipeline:(this.fullByIdPipeline||(this.fullByIdPipeline=this.mkVariant("byid_full",!0,this.octBound,1,!1)),this.fullByIdPipeline)}setMipMode(s){if(this.atlas.meta.format===4294967295)return;const h=this.atlasSampler();this._mipMode=typeof s=="boolean"?s?1:0:s,h!==this.atlasSampler()&&this.atlasBgl&&(this.atlasBindGroup=this.device.createBindGroup({label:"atlas (fragment)",layout:this.atlasBgl,entries:[{binding:0,resource:this.atlas.view},{binding:1,resource:this.atlasSampler()},{binding:2,resource:{buffer:this.atlas.texParamsBuffer}},{binding:3,resource:{buffer:this.atlas.rectsBuffer}}]})),this.writeAtlasParams(),pt(this.device,this.atlas.texParamsBuffer,this.atlas.meta,this._atlasEnabled,this._mipMode)}get hasMips(){var s;return(((s=this.atlas.meta.mip_bytes)==null?void 0:s.length)??1)>1}async debugReadSortedIndices(s=30){const h=Math.max(0,Math.min(s,this.pc.num_points)),m=h*Uint32Array.BYTES_PER_ELEMENT;if(m===0){console.log("[DEBUG] No indices to read.");return}const v=this.device.createBuffer({size:m,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ}),y=this.device.createCommandEncoder();y.copyBufferToBuffer(this.sort_ping_pong[ft].sort_indices_buffer,0,v,0,m),this.device.queue.submit([y.finish()]),await v.mapAsync(GPUMapMode.READ);const G=new Uint32Array(v.getMappedRange());console.log("[DEBUG] Sorted indices (first",h,"):",Array.from(G)),v.unmap()}get histoActive(){return this.histo!==null&&this.histo.enabled&&!this.twoPass&&this.overdrawMode===0&&!this.acc16&&!this.f16&&!this.packed&&!this.lean&&!this.legacyRenderer}histoBindGroup(){return this.histoBgl===null&&(this.histoBgl=this.device.createBindGroupLayout({label:"histo (camera + layer depth)",entries:[{binding:0,visibility:GPUShaderStage.VERTEX|GPUShaderStage.FRAGMENT,buffer:{type:"uniform"}},{binding:2,visibility:GPUShaderStage.FRAGMENT,texture:{sampleType:"depth"}}]})),(this.histoBg===null||this.histoBgView!==this.twoPassDepthView)&&(this.histoBgView=this.twoPassDepthView,this.histoBg=this.device.createBindGroup({label:"histo (camera + layer depth)",layout:this.histoBgl,entries:[{binding:0,resource:{buffer:this.camera_buffer}},{binding:2,resource:this.twoPassDepthView}]})),this.histoBg}histoPipelinesFor(s,h){const m=`${s?"byid":"vary"}_${h?"oct":"quad"}`,v=this.histoPipelines.get(m);if(v!==void 0)return v;this.histoBindGroup();const y=this.renderModuleFor(s,h,!1),G=this.device.createPipelineLayout({bindGroupLayouts:[this.renderSettingsBgl,this.twoPassSplatsBgl,this.atlasBgl,this.histoBgl]});this.device.pushErrorScope("validation");const P=D=>this.device.createRenderPipeline({label:`render_2dgs_${D}_${m}`,layout:G,vertex:{module:y,entryPoint:"vs_main"},fragment:{module:y,entryPoint:D,constants:{BETA_KERNEL:this.betaKernel},targets:[{format:this.presentationFormat,blend:je.BLEND_OVER}]},primitive:{topology:"triangle-strip",cullMode:"none"}}),A={front:P("fs_histo_front"),behind:P("fs_histo_behind")};return this.device.popErrorScope().then(D=>{D&&console.error(`[render_2dgs histo ${m}] pipeline validation error:`,D.message)}),this.histoPipelines.set(m,A),A}writeSortKeys(s){if(!this.staticKeysBuffer)throw new Error("writeSortKeys: renderer built without staticSortKeys");this.device.queue.writeBuffer(this.staticKeysBuffer,0,s)}frame(s,h,m=!0){this.preFrame&&this.preFrame();const y=(this.lastFrame+this.frameCount)%this.queryCapacityFrames*this.queriesPerFrame,G=m&&this.timeQueryEnabled;{s.clearBuffer(this.sort_info_buffer,0,4);const P={label:"cull"};G&&(P.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:y+0,endOfPassWriteIndex:y+1});const A=s.beginComputePass(P);A.setPipeline(this.cullPipeline),A.setBindGroup(0,this.crsBg),A.setBindGroup(1,this.gsBg),A.setBindGroup(2,this.cullBg2),A.setBindGroup(3,this.bfcBindGroup);const D=Math.ceil(this.pc.num_points/rs);A.dispatchWorkgroups(D,1,1),A.end()}{const P=s.beginComputePass({label:"calculate indirect dispatch"});P.setPipeline(this.indirectPipeline),P.setBindGroup(0,this.indirectBindGroup),P.dispatchWorkgroups(1,1,1),P.end()}{const P={label:"preprocess"};G&&(P.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:y+2,endOfPassWriteIndex:y+3});const A=s.beginComputePass(P);A.setPipeline(this.preprocessPipeline),A.setBindGroup(0,this.crsBg),A.setBindGroup(1,this.preprocessBg1),A.dispatchWorkgroupsIndirect(this.sort_info_buffer,4),A.end()}for(let P=0;P<_t;P++){const A=P&1,D=this.sort_pipelines.passes[P],L=this.sort_localHistogramBindGroups[A],q=this.sort_scatterBindGroups[A];{const z={label:`upsweep_round${P}`};G&&P==0&&(z.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:y+4});const W=s.beginComputePass(z);W.setPipeline(D.localHistogram),W.setBindGroup(0,L),W.dispatchWorkgroupsIndirect(this.sort_info_buffer,4),W.end()}{const z=s.beginComputePass({label:`prefix_round${P} - l0TileScan`});z.setPipeline(this.sort_pipelines.hierarchicalBlelloch.l0TileScan),z.setBindGroup(0,this.sort_prefixBindGroup),z.dispatchWorkgroupsIndirect(this.sort_info_buffer,16),z.end()}{const z=s.beginComputePass({label:`prefix_round${P} - l1TileScanOnL0`});z.setPipeline(this.sort_pipelines.hierarchicalBlelloch.l1TileScanOnL0),z.setBindGroup(0,this.sort_prefixBindGroup),z.dispatchWorkgroupsIndirect(this.sort_info_buffer,32),z.end()}{const z=s.beginComputePass({label:`prefix_round${P} - l1ScanSums`});z.setPipeline(this.sort_pipelines.hierarchicalBlelloch.l1ScanSums),z.setBindGroup(0,this.sort_prefixBindGroup),z.dispatchWorkgroups(1,Ke,1),z.end()}{const z=s.beginComputePass({label:`prefix_round${P} - addL1ToL0`});z.setPipeline(this.sort_pipelines.hierarchicalBlelloch.addL1ToL0),z.setBindGroup(0,this.sort_prefixBindGroup),z.dispatchWorkgroupsIndirect(this.sort_info_buffer,32),z.end()}{const z=s.beginComputePass({label:`prefix_round${P} - addL0ToElems`});z.setPipeline(this.sort_pipelines.hierarchicalBlelloch.addL0ToElems),z.setBindGroup(0,this.sort_prefixBindGroup),z.dispatchWorkgroupsIndirect(this.sort_info_buffer,16),z.end()}{const z=s.beginComputePass({label:`prefix_round${P} - computeDigitBase`});z.setPipeline(this.sort_pipelines.hierarchicalBlelloch.computeDigitBase),z.setBindGroup(0,this.sort_prefixBindGroup),z.dispatchWorkgroups(1,1,1),z.end()}{const z={label:`scatter_round${P}`};G&&P==_t-1&&(z.timestampWrites={querySet:this.querySet,endOfPassWriteIndex:y+5});const W=s.beginComputePass(z);W.setPipeline(D.scatterElements),W.setBindGroup(0,q),W.dispatchWorkgroupsIndirect(this.sort_info_buffer,4),W.end()}}{const P=he.canvas_size[0],A=he.canvas_size[1],D=this.overdrawMode!==0;this.refetchApplied=!1;let L=h;D?(this.ensureOverdrawResources(P,A),L=this.ovView):this.acc16&&(this.ensureAccResources(P,A),L=this.accView);const q=D?{r:0,g:0,b:0,a:0}:this.bgColor,z=D||this.acc16,W=this.fetchById&&!this.legacyRenderer,F=this.octBound&&!this.legacyRenderer;if(this.twoPass){this.ensureTwoPassResources(P,A);let Y,j;if(D)this.overdrawMode===1?(Y=this.ovPipelineFor("tp_opaque",W,F),j=this.ovPipelineFor("tp_front",W,F)):Y=j=this.ovPipelineFor("tp_raster",W,F);else{const I=this.twoPassPipelinesFor(W,F);Y=I.opaque,j=I.front}const ee={label:"render_opaque_layer",colorAttachments:[{view:L,loadOp:"clear",storeOp:"store",clearValue:q}],depthStencilAttachment:{view:this.twoPassDepthView,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}};G&&(ee.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:y+6});const N=s.beginRenderPass(ee);N.setPipeline(Y),N.setBindGroup(0,this.renderSettingsBindGroup),N.setBindGroup(1,this.twoPassSplatsBg),N.setBindGroup(2,this.atlasBindGroup),N.setBindGroup(3,this.twoPassBg),N.drawIndirect(this.draw_indirect_buffer,0),N.end();const J={label:"render_front",colorAttachments:[{view:L,loadOp:"load",storeOp:"store"}],depthStencilAttachment:{view:this.twoPassDepthView,depthReadOnly:!0}};G&&!z&&(J.timestampWrites={querySet:this.querySet,endOfPassWriteIndex:y+7});const $=s.beginRenderPass(J);$.setPipeline(j),$.setBindGroup(0,this.renderSettingsBindGroup),$.setBindGroup(1,this.twoPassSplatsBg),$.setBindGroup(2,this.atlasBindGroup),$.setBindGroup(3,this.twoPassBg),$.drawIndirect(this.draw_indirect_buffer,0),$.end()}else if(this.histoActive){const Y=this.histo;this.ensureTwoPassResources(P,A),Y.writeParams();const j=this.histoPipelinesFor(W,F),ee=this.histoBindGroup(),N=Y.opacity<.999,J=this.twoPassDepthView,$=this.viewport,I=(te,le,ce)=>{const ae={label:te,colorAttachments:[{view:L,loadOp:le==="clear"?"clear":"load",storeOp:"store",clearValue:q}]};le==="clear"?ae.depthStencilAttachment={view:J,depthClearValue:1,depthLoadOp:"clear",depthStoreOp:"store"}:le==="read"&&(ae.depthStencilAttachment={view:J,depthReadOnly:!0}),ce&&(ae.timestampWrites=ce);const _e=s.beginRenderPass(ae);return $!==null&&(_e.setViewport(0,0,$[0],$[1],0,1),_e.setScissorRect(0,0,$[0],$[1])),_e},X=(te,le,ce)=>{const ae=I(te,"none",ce);ae.setPipeline(le),ae.setBindGroup(0,this.renderSettingsBindGroup),ae.setBindGroup(1,this.twoPassSplatsBg),ae.setBindGroup(2,this.atlasBindGroup),ae.setBindGroup(3,ee),ae.drawIndirect(this.draw_indirect_buffer,0),ae.end()},ne=I("histo_layer","clear",G?{querySet:this.querySet,beginningOfPassWriteIndex:y+6}:void 0);if(Y.draw(ne,N?"depth":"opaque"),ne.end(),N){X("histo_behind",j.behind);const te=I("histo_blend","read");Y.draw(te,"blend"),te.end()}X("histo_front",j.front,G?{querySet:this.querySet,endOfPassWriteIndex:y+7}:void 0)}else{const Y=this.msaa&&!D&&!this.acc16;Y&&this.ensureMsaaResources(P,A);const j=this.refetch!==null&&!Y&&!D&&!this.acc16&&!this.legacyRenderer,ee=!j&&this.slopeTarget!==null&&!Y&&!D&&!this.acc16&&!this.legacyRenderer;this.refetchApplied=j;let N=!1;this.capPass&&!Y&&!D&&!this.acc16&&(s.beginRenderPass({label:"cap clear",colorAttachments:[{view:L,loadOp:"clear",storeOp:"store",clearValue:q}]}).end(),N=this.capPass(s,L,this.viewport));const J=[Y?{view:this.msaaView,resolveTarget:L,loadOp:"clear",storeOp:"discard",clearValue:q}:{view:L,loadOp:N?"load":"clear",storeOp:"store",clearValue:q}];if(ee&&J.push({view:this.slopeTarget,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}),j){const X=this.viewport??[P,A];this.rfEnsure(X[0],X[1]),s.clearBuffer(this.rfKeys,0,X[0]*X[1]*16);const ne=s.beginRenderPass({label:"refetch_select",colorAttachments:[{view:this.refetch.wa,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:0}}]});ne.setPipeline(this.rfPipeline("select",this.fetchById,F)),ne.setViewport(0,0,X[0],X[1],0,1),ne.setScissorRect(0,0,X[0],X[1]),ne.setBindGroup(0,this.renderSettingsBindGroup),ne.setBindGroup(1,this.renderSplatsBindGroup),ne.setBindGroup(2,this.atlasBindGroup),ne.setBindGroup(3,this.rfLowBg),ne.drawIndirect(this.draw_indirect_buffer,0),ne.end();const te={r:0,g:0,b:0,a:0};J.push({view:this.refetch.wa,loadOp:"clear",storeOp:"store",clearValue:te},{view:this.refetch.wb,loadOp:"clear",storeOp:"store",clearValue:te},{view:this.refetch.wc,loadOp:"clear",storeOp:"store",clearValue:te})}const $={label:"render",colorAttachments:J};G&&($.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:y+6,...z||j?{}:{endOfPassWriteIndex:y+7}}),this.rfTsIndex=j&&G?y+7:-1;const I=s.beginRenderPass($);D?(I.setPipeline(this.ovPipelineFor(this.overdrawMode===1?"single_shaded":"single_raster",W,F)),I.setBindGroup(1,this.twoPassSplatsBg)):j?(I.setPipeline(this.rfPipeline("cw",this.fetchById,F)),I.setBindGroup(1,this.renderSplatsBindGroup),I.setBindGroup(3,this.rfLowBg)):ee?(I.setPipeline(this.slopePipelineFor(this.fetchById,F)),I.setBindGroup(1,this.renderSplatsBindGroup),I.setBindGroup(3,this.slopeBg)):(I.setPipeline(Y?this.msaaPipelineFor(W,F):this.legacyRenderer?this.legacyRenderPipeline:this.fetchById?this.byIdPipelineForMip():this.varyingsPipeline),I.setBindGroup(1,this.renderSplatsBindGroup)),this.viewport!==null&&!Y&&(I.setViewport(0,0,this.viewport[0],this.viewport[1],0,1),I.setScissorRect(0,0,this.viewport[0],this.viewport[1])),I.setBindGroup(0,this.renderSettingsBindGroup),I.setBindGroup(2,this.atlasBindGroup),I.drawIndirect(this.draw_indirect_buffer,0),I.end()}if(D){s.clearBuffer(this.ovStatsBuffer,0,16);const Y=s.beginComputePass({label:"overdraw_stats"});Y.setPipeline(this.ovStatsPipeline),Y.setBindGroup(0,this.ovStatsBg),Y.dispatchWorkgroups(Math.ceil(P/16),Math.ceil(A/16),1),Y.end();const j={label:"overdraw_resolve",colorAttachments:[{view:h,loadOp:"clear",storeOp:"store",clearValue:{r:0,g:0,b:0,a:1}}]};G&&(j.timestampWrites={querySet:this.querySet,endOfPassWriteIndex:y+7});const ee=s.beginRenderPass(j);ee.setPipeline(this.ovResolvePipeline),ee.setBindGroup(0,this.ovResolveBg),ee.draw(3),ee.end(),this.ovReadState==="idle"&&(s.copyBufferToBuffer(this.ovStatsBuffer,0,this.ovReadback,0,16),this.ovReadState="copied")}else if(this.acc16){const Y={label:"acc16_resolve",colorAttachments:[{view:h,loadOp:"clear",storeOp:"store",clearValue:this.bgColor}]};G&&(Y.timestampWrites={querySet:this.querySet,endOfPassWriteIndex:y+7});const j=s.beginRenderPass(Y);j.setPipeline(this.accResolvePipeline),j.setBindGroup(0,this.accResolveBindGroup),j.draw(3),j.end()}}this.frameCount++}async readPerfMetrics(s){const h=(s==null?void 0:s.silent)??!1;if(this.frameCount<=0)return;const m=this.device.createCommandEncoder({label:"timestamp resolve encoder"});m.resolveQuerySet(this.querySet,0,this.totalQueryCount,this.resolveBuffer,0),m.copyBufferToBuffer(this.resolveBuffer,0,this.resultBuffer,0,this.totalQueryCount*8),this.device.queue.submit([m.finish()]),await this.device.queue.onSubmittedWorkDone();const v=[["Total",7,0],["Culling",1,0],["Preprocess",3,2],["Sort",5,4],["Render",7,6]];await this.resultBuffer.mapAsync(GPUMapMode.READ);const y=new BigInt64Array(this.resultBuffer.getMappedRange()),G=Math.min(this.frameCount,this.queryCapacityFrames),P=(this.lastFrame+this.frameCount-G)%this.queryCapacityFrames,A=Array.from({length:v.length},()=>[]);let D=0;for(let ee=0;ee<G;ee++){const N=(P+ee)%this.queryCapacityFrames,J=N*this.queriesPerFrame;let $=!0;for(let I=0;I<v.length;I++){const[X,ne,te]=v[I];if(y[J+te]===0n||y[J+ne]===0n||y[J+ne]<y[J+te]){$=!1;break}}if(!$){!h&&N%60===0&&console.debug("[timestamp] frame slot",N,"contains unwritten (0) timestamps, skipped in stats");continue}D++;for(let I=0;I<v.length;I++){const[X,ne,te]=v[I],le=Number(y[J+te]),ce=Number(y[J+ne]);A[I].push((ce-le)/1e6)}}if(D===0){this.resultBuffer.unmap(),h||console.warn("[timestamp] No complete frames available (some timestamps are 0). It may be the first frame or the GPU is still filling.");return}this.allFrameTimes.push(...A[0]);const L=[];let q=0,z=0,W=0;for(let ee=0;ee<v.length;ee++){const N=v[ee][0],J=A[ee];let $=0;if(N==="Total"){const I=this.allFrameTimes;$=I.reduce((te,le)=>te+le,0)/I.length;const X=[...I].sort((te,le)=>te-le);q=X[Math.floor(X.length*.99)]||0;const ne=I.reduce((te,le)=>te+Math.pow(le-$,2),0)/I.length;z=Math.sqrt(ne),W=$}else $=J.reduce((I,X)=>I+X,0)/J.length;L.push([N,$])}this.lastFrame+=this.frameCount,this.frameCount=0;const F=Object.fromEntries(L);this.lastStageBreakdownMs={cull:F.Culling??0,preprocess:F.Preprocess??0,sort:F.Sort??0,render:F.Render??0,total:F.Total??0};const j=`[TIMESTAMP - ${this.constructor.name}]
`+L.map(([ee,N])=>`${ee}: ${N.toFixed(3)}ms`).join(`
`)+`
Total P99: ${q.toFixed(3)}ms
Total STD: ${z.toFixed(3)}ms
Total AVG: ${W.toFixed(3)}ms
Stats computed over ${this.allFrameTimes.length} frames (cumulative)
${this.lastFrame} frames rendered since start`;if(h||(console.log(j),console.log("All Frame Times (Total, ms):",JSON.stringify(this.allFrameTimes))),this.downloadOnceNextRead){this.downloadOnceNextRead=!1;const ee=`Stage,ms
`,N=L.map(([I,X])=>`${I},${X.toFixed(3)}`).join(`
`),J="data:text/csv;charset=utf-8,"+encodeURIComponent(ee+N),$=document.createElement("a");$.href=J,$.download=`${this.downloadOnceFileName}.csv`,document.body.appendChild($),$.click(),$.remove()}if(this.showPerfDialogNext){this.showPerfDialogNext=!1;try{alert(j)}catch{console.warn("Unable to show dialog; metrics printed to console.")}}this.resultBuffer.unmap()}_setupTimestampQueries(){this.querySet=this.device.createQuerySet({type:"timestamp",count:this.totalQueryCount});const s=this.totalQueryCount*8;this.resolveBuffer=this.device.createBuffer({size:s,usage:GPUBufferUsage.QUERY_RESOLVE|GPUBufferUsage.COPY_SRC}),this.resultBuffer=this.device.createBuffer({size:s,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ})}_setupBuffers(){this.render_settings_buffer=this.device.createBuffer({label:"render settings",size:as,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});const s=document.querySelector("canvas"),h=s?s.width:1,m=s?s.height:1;Dn({width:h,height:m,sh_bias:this.pc.sh_bias,color_K:this.pc.K,feature_mode:this.pc.feature_mode}),Bt(this.device,this.render_settings_buffer),this.splat_2d_buffer=this.device.createBuffer({label:"splats_2d (Splat2DGS)",size:Ve(this.pc.num_points*os),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST}),this.splat_frag_buffer=this.device.createBuffer({label:"splats_frag (packed fragment records)",size:this.packed?Ve(this.pc.num_points*64):16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),this.draw_indirect_buffer=this.device.createBuffer({label:"draw indirect",size:4*4,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC|GPUBufferUsage.INDIRECT}),this.device.queue.writeBuffer(this.draw_indirect_buffer,0,new Uint32Array([this.octBound?8:4,0,0,0])),this.sh_solvers_buffer=this.device.createBuffer({label:"sh_solvers",size:Ve(this.pc.num_points*ls),usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST})}requestPerfDialog(){this.showPerfDialogNext=!0}requestDownloadMetrics(s){if(s&&s.trim().length>0){const h=s.trim().replace(/[^a-zA-Z0-9_\-]/g,"_");this.downloadOnceFileName=h.length>0?h:this.downloadOnceFileName}else{const h=new Date,m=`${h.getFullYear()}${String(h.getMonth()+1).padStart(2,"0")}${String(h.getDate()).padStart(2,"0")}_${String(h.getHours()).padStart(2,"0")}${String(h.getMinutes()).padStart(2,"0")}${String(h.getSeconds()).padStart(2,"0")}`;this.downloadOnceFileName=`fps_metrics_${m}`}this.downloadOnceNextRead=!0}requestReorder(){}async maybeReorderAfterSubmit(){}};S(je,"BLEND_OVER",{color:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"},alpha:{operation:"add",srcFactor:"one",dstFactor:"one-minus-src-alpha"}}),S(je,"BLEND_ADD",{color:{operation:"add",srcFactor:"one",dstFactor:"one"},alpha:{operation:"add",srcFactor:"one",dstFactor:"one"}});let Xt=je;function ps(n,s){return 2*Math.atan(s/(2*n))}function hs(n,s,h,m){const v=Math.tan(m/2),y=Math.tan(h/2),G=v*n,P=-G,A=y*n,D=-A,L=We.create();return L[0]=2*n/(A-D),L[5]=-2*n/(G-P),L[2]=(A+D)/(A-D),L[6]=(G+P)/(G-P),L[14]=1,L[10]=s/(s-n),L[11]=-(s*n)/(s-n),We.transpose(L,L),L}async function Cs(n){ye(`loading scene camera file... : ${n}`);const h=await(await fetch(n)).json();return ye(`loaded cameras count: ${h.length}`),h.map(m=>{const v=qe.clone(m.position),y=An.create(...m.rotation.flat()),G=y[0],P=y[4],A=y[8],D=y[1],L=y[5],q=y[9],z=y[2],W=y[6],F=y[10];G*(L*F-q*W)-P*(D*F-q*z)+A*(D*W-L*z)<0&&(y[1]=-y[1],y[5]=-y[5],y[9]=-y[9]);const j=We.fromMat3(y);return{position:v,rotation:j,img_name:m.img_name,id:m.id}})}const _s=4*2,gs=4*16,_n=4*gs+2*_s;function ms(n){return n.createBuffer({label:"camera uniform",size:_n,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST})}const He=new Float32Array(_n/Float32Array.BYTES_PER_ELEMENT),gt=class gt{constructor(s,h){S(this,"_renderSize",null);S(this,"_refSize",null);S(this,"uniform_buffer");S(this,"position",qe.create());S(this,"rotation",We.create());S(this,"zfar",100);S(this,"fovY",45/180*Math.PI);S(this,"fovX");S(this,"focalRatioX",1);S(this,"focal",Ot.create());S(this,"viewport",Ot.create());S(this,"view_matrix",We.identity());S(this,"view_inv_matrix",We.identity());S(this,"proj_matrix",We.identity());S(this,"proj_inv_matrix",We.identity());S(this,"_negPos",qe.create());S(this,"look",qe.create(0,0,1));S(this,"up",qe.create(0,1,0));S(this,"right",qe.create(1,0,0));this.canvas=s,this.device=h,this.uniform_buffer=h?ms(h):null,this.on_update_canvas()}getFovY(){return this.fovY}setRenderSize(s,h,m,v){this._renderSize=[s,h],this._refSize=m&&v?[m,v]:null,this.on_update_canvas()}clearRenderSize(){this._renderSize=null,this._refSize=null,this.on_update_canvas()}getRenderSize(){return this._renderSize}getViewMatrix(){return this.view_matrix}on_update_canvas(){const s=this._renderSize?this._renderSize[0]:this.canvas.width,h=this._renderSize?this._renderSize[1]:this.canvas.height;if(this._refSize){const[m,v]=this._refSize,y=.5*v/Math.tan(this.fovY*.5);this.focal[0]=y*this.focalRatioX*(s/m),this.focal[1]=y*(h/v)}else{const m=.5*h/Math.tan(this.fovY*.5);this.focal[0]=m*this.focalRatioX,this.focal[1]=m}this.fovX=ps(this.focal[0],s),this.viewport[0]=s,this.viewport[1]=h,this.proj_matrix=hs(.01,this.zfar,this.fovX,this.fovY),We.inverse(this.proj_matrix,this.proj_inv_matrix),this.update_buffer()}update_buffer(){this._negPos[0]=-this.position[0],this._negPos[1]=-this.position[1],this._negPos[2]=-this.position[2],We.copy(this.rotation,this.view_matrix),We.translate(this.view_matrix,this._negPos,this.view_matrix),We.inverse(this.view_matrix,this.view_inv_matrix),qe.transformMat4Upper3x3(gt.Z_AXIS,this.view_inv_matrix,this.look),qe.normalize(this.look,this.look),qe.cross(this.up,this.look,this.right),qe.normalize(this.right,this.right);let s=0;He.set(this.view_matrix,s),s+=16,He.set(this.view_inv_matrix,s),s+=16,He.set(this.proj_matrix,s),s+=16,He.set(this.proj_inv_matrix,s),s+=16,He.set(this.viewport,s),s+=2,He.set(this.focal,s),s+=2,this.device&&this.device.queue.writeBuffer(this.uniform_buffer,0,He)}set_preset(s){qe.copy(s.position,this.position),We.copy(s.rotation,this.rotation),this.update_buffer()}setFov(s){this.fovY=s,this.on_update_canvas()}setFocalRatio(s){this.focalRatioX=s,this.on_update_canvas()}getFov(){return this.fovY}};S(gt,"Z_AXIS",qe.create(0,0,1));let Qt=gt;export{Fs as A,zs as B,Qt as C,Ms as D,Ds as E,As as F,Xt as G,ns as H,ts as I,ss as J,Qn as K,Qe as L,Ne as R,We as a,dt as b,Rs as c,Is as d,Cs as e,ks as f,Un as g,cn as h,ys as i,Ss as j,bs as k,Ls as l,An as m,Es as n,Gs as o,Us as p,ws as q,Ln as r,ln as s,Os as t,Ps as u,qe as v,Bs as w,Bt as x,Ts as y,ye as z};
