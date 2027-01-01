import{t as e}from"./index-816C1e0j.js";var t=globalThis.Event||class{},n=class extends t{constructor(t,n={}){let r=Object.assign({},n);delete r.oldState,delete r.newState,super(t,r),e(this,`oldState`,void 0),e(this,`newState`,void 0),this.oldState=String(n.oldState||``),this.newState=String(n.newState||``)}},r=new WeakMap;function i(e,t,i){r.set(e,setTimeout(()=>{r.has(e)&&e.dispatchEvent(new n(`toggle`,{cancelable:!1,oldState:t,newState:i}))},0))}var a=globalThis.ShadowRoot||function(){},o=globalThis.HTMLDialogElement||function(){},s=new WeakMap,c=new WeakMap,l=new WeakMap,u=new WeakMap;function d(e){return u.get(e)||`hidden`}var f=new WeakMap;function p(e){return[...e].pop()}function m(e){let t=e.popoverTargetElement;if(!(t instanceof HTMLElement))return;let n=d(t);e.popoverTargetAction===`show`&&n===`showing`||e.popoverTargetAction===`hide`&&n===`hidden`||(n===`showing`?D(t,!0,!0):h(t,!1)&&(f.set(t,e),E(t)))}function h(e,t){return!(e.popover!==`auto`&&e.popover!==`manual`&&e.popover!==`hint`||!e.isConnected||t&&d(e)!==`showing`||!t&&d(e)!==`hidden`||e instanceof o&&e.hasAttribute(`open`)||document.fullscreenElement===e)}function g(e){if(!e)return 0;let t=c.get(document)||new Set,n=l.get(document)||new Set;return n.has(e)?[...n].indexOf(e)+t.size+1:t.has(e)?[...t].indexOf(e)+1:0}function _(e){let t,n=l.get(e)||new Set,r=c.get(e)||new Set,i=n.size>0?n:r.size>0?r:null;return i?(t=p(i)).isConnected?t:(i.delete(t),_(e)):null}function v(e){for(let t of e||[])if(!t.isConnected)e.delete(t);else return t;return null}function y(e){return typeof e.getRootNode==`function`?e.getRootNode():e.parentNode?y(e.parentNode):e}function b(e){for(;e;){if(e instanceof HTMLElement&&e.popover===`auto`&&u.get(e)===`showing`)return e;if((e=e instanceof Element&&e.assignedSlot||e.parentElement||y(e))instanceof a&&(e=e.host),e instanceof Document)return}}function x(e){for(;e;){let t=e.popoverTargetElement;if(t instanceof HTMLElement)return t;if((e=e.parentElement||y(e))instanceof a&&(e=e.host),e instanceof Document)return}}function S(e,t){let n=new Map,r=0;for(let e of t||[])n.set(e,r),r+=1;n.set(e,r),r+=1;let i=null;return function(t){if(!t)return;let r=!1,a=null;for(;!r;){if((a=b(t)||null)===null||!n.has(a))return;(e.popover===`hint`||a.popover===`auto`)&&(r=!0),r||(t=a.parentElement)}let o=n.get(a)??null;(i===null||n.get(i)<o)&&(i=a)}(e.parentElement||y(e)),i}function C(e){return e.hidden||e instanceof a||(e instanceof HTMLButtonElement||e instanceof HTMLInputElement||e instanceof HTMLSelectElement||e instanceof HTMLTextAreaElement||e instanceof HTMLOptGroupElement||e instanceof HTMLOptionElement||e instanceof HTMLFieldSetElement)&&e.disabled||e instanceof HTMLInputElement&&e.type===`hidden`||e instanceof HTMLAnchorElement&&e.href===``?!1:typeof e.tabIndex==`number`&&e.tabIndex!==-1}function w(e){if(e.shadowRoot&&e.shadowRoot.delegatesFocus!==!0)return null;let t=e;t.shadowRoot&&(t=t.shadowRoot);let n=t.querySelector(`[autofocus]`);if(n)return n;{let e=t.querySelectorAll(`slot`);for(let t of e){let e=t.assignedElements({flatten:!0});for(let t of e)if(t.hasAttribute(`autofocus`))return t;else if(n=t.querySelector(`[autofocus]`))return n}}let r=e.ownerDocument.createTreeWalker(t,NodeFilter.SHOW_ELEMENT),i=r.currentNode;for(;i;){if(C(i))return i;i=r.nextNode()}}var T=new WeakMap;function E(e){if(!h(e,!1))return;let t=e.ownerDocument;if(!e.dispatchEvent(new n(`beforetoggle`,{cancelable:!0,oldState:`closed`,newState:`open`}))||!h(e,!1))return;let r=!1,a=e.popover,o=null,d=S(e,c.get(t)||new Set),p=S(e,l.get(t)||new Set);if(a===`auto`&&(k(l.get(t)||new Set,r,!0),j(d||t,r,!0),o=`auto`),a===`hint`&&(p?(j(p,r,!0),o=`hint`):(k(l.get(t)||new Set,r,!0),d?(j(d,r,!0),o=`auto`):o=`hint`)),a===`auto`||a===`hint`){if(a!==e.popover||!h(e,!1))return;_(t)||(r=!0),o===`auto`?(c.has(t)||c.set(t,new Set),c.get(t).add(e)):o===`hint`&&(l.has(t)||l.set(t,new Set),l.get(t).add(e))}T.delete(e);let m=t.activeElement;e.classList.add(`:popover-open`),u.set(e,`showing`),s.has(t)||s.set(t,new Set),s.get(t).add(e),F(f.get(e),!0),function(e){var t;(t=w(e))==null||t.focus()}(e),r&&m&&e.popover===`auto`&&T.set(e,m),i(e,`closed`,`open`)}function D(e,t=!1,r=!1){var a,o;if(!h(e,!0))return;let d=e.ownerDocument;if([`auto`,`hint`].includes(e.popover)&&(j(e,t,r),!h(e,!0)))return;let m=c.get(d)||new Set,g=m.has(e)&&p(m)===e;if(F(f.get(e),!1),f.delete(e),r&&(e.dispatchEvent(new n(`beforetoggle`,{oldState:`open`,newState:`closed`})),g&&p(m)!==e&&j(e,t,r),!h(e,!0)))return;(a=s.get(d))==null||a.delete(e),m.delete(e),(o=l.get(d))==null||o.delete(e),e.classList.remove(`:popover-open`),u.set(e,`hidden`),r&&i(e,`open`,`closed`);let _=T.get(e);_&&(T.delete(e),t&&_.focus())}function O(e,t=!1,n=!1){let r=_(e);for(;r;)D(r,t,n),r=_(e)}function k(e,t=!1,n=!1){let r=v(e);for(;r;)D(r,t,n),r=v(e)}function A(e,t,n,r){let i=!1,a=!1;for(;i||!a;){a=!0;let o=null,s=!1;for(let n of t)if(n===e)s=!0;else if(s){o=n;break}if(!o)return;for(;d(o)===`showing`&&t.size;)D(p(t),n,r);t.has(e)&&p(t)!==e&&(i=!0),i&&(r=!1)}}function j(e,t,n){let r=e.ownerDocument||e;if(e instanceof Document)return O(r,t,n);l.get(r)?.has(e)?A(e,l.get(r),t,n):(k(l.get(r)||new Set,t,n),c.get(r)?.has(e)&&A(e,c.get(r),t,n))}var M=new WeakMap;function N(e){if(!e.isTrusted)return;let t=e.composedPath()[0];if(!t)return;let n=t.ownerDocument||t;if(!_(n))return;let r=function(e){let t=b(e),n=x(e);return g(t)>g(n)?t:n}(t);if(r&&e.type===`pointerdown`)M.set(n,r);else if(e.type===`pointerup`){let e=M.get(n)===r;M.delete(n),e&&j(r||n,!1,!0)}}var P=new WeakMap;function F(e,t=!1){if(!e)return;P.has(e)||P.set(e,e.getAttribute(`aria-expanded`));let n=e.popoverTargetElement;if(n instanceof HTMLElement&&n.popover===`auto`)e.setAttribute(`aria-expanded`,String(t));else{let t=P.get(e);t?e.setAttribute(`aria-expanded`,t):e.removeAttribute(`aria-expanded`)}}var I=globalThis.ShadowRoot||function(){},L=`popover-polyfill`;function R(e,t,n){let r=e[t];Object.defineProperty(e,t,{value(e){return r.call(this,n(e))}})}var z=/(^|[^\\]):popover-open\b/g,B=null;function V(e,t){let n=function(e){let t=typeof globalThis.CSSLayerBlockRule==`function`,n=(e??window.POPOVER_POLYFILL_OPTIONS?.layerName??L).split(`.`).map(e=>CSS.escape(e)).join(`.`);return`
${t?`@layer ${n} {`:``}
  :where([popover]) {
    position: fixed;
    z-index: 2147483647;
    inset: 0;
    padding: 0.25em;
    width: fit-content;
    height: fit-content;
    border-width: initial;
    border-color: initial;
    border-image: initial;
    border-style: solid;
    background-color: canvas;
    color: canvastext;
    overflow: auto;
    margin: auto;
  }

  :where([popover]:not(.\\:popover-open)) {
    display: none;
  }

  :where(dialog[popover].\\:popover-open) {
    display: block;
  }

  :where(dialog[popover][open]) {
    display: revert;
  }

  :where([anchor].\\:popover-open) {
    inset: auto;
  }

  :where([anchor]:popover-open) {
    inset: auto;
  }

  @supports not (background-color: canvas) {
    :where([popover]) {
      background-color: white;
      color: black;
    }
  }

  @supports (width: -moz-fit-content) {
    :where([popover]) {
      width: -moz-fit-content;
      height: -moz-fit-content;
    }
  }

  @supports not (inset: 0) {
    :where([popover]) {
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
    }
  }
${t?`}`:``}
`}(t);if(B===null)try{(B=new CSSStyleSheet).replaceSync(n)}catch{B=!1}if(B===!1||!e.adoptedStyleSheets){let t=document.createElement(`style`);t.textContent=n,e instanceof Document?e.head.prepend(t):e.prepend(t)}else e.adoptedStyleSheets=[B,...e.adoptedStyleSheets]}typeof HTMLElement<`u`&&typeof HTMLElement.prototype==`object`&&`popover`in HTMLElement.prototype&&`showPopover`in HTMLElement.prototype||function(e){if(typeof window>`u`)return;window.ToggleEvent=window.ToggleEvent||n;function t(e){return e?.includes(`:popover-open`)&&(e=e.replace(z,`$1.\\:popover-open`)),e}R(Document.prototype,`querySelector`,t),R(Document.prototype,`querySelectorAll`,t),R(Element.prototype,`querySelector`,t),R(Element.prototype,`querySelectorAll`,t),R(Element.prototype,`matches`,t),R(Element.prototype,`closest`,t),R(DocumentFragment.prototype,`querySelectorAll`,t),Object.defineProperties(HTMLElement.prototype,{popover:{enumerable:!0,configurable:!0,get(){if(!this.hasAttribute(`popover`))return null;let e=(this.getAttribute(`popover`)||``).toLowerCase();return e===``||e==`auto`?`auto`:e==`hint`?`hint`:`manual`},set(e){e===null?this.removeAttribute(`popover`):this.setAttribute(`popover`,e)}},showPopover:{enumerable:!0,configurable:!0,writable:!0,value(e={}){E(this)}},hidePopover:{enumerable:!0,configurable:!0,writable:!0,value(){D(this,!0,!0)}},togglePopover:{enumerable:!0,configurable:!0,writable:!0,value(e={}){return typeof e==`boolean`&&(e={force:e}),u.get(this)===`showing`&&e.force===void 0||e.force===!1?D(this,!0,!0):(e.force===void 0||e.force===!0)&&E(this),u.get(this)===`showing`}}});let r=Element.prototype.attachShadow;r&&Object.defineProperties(Element.prototype,{attachShadow:{enumerable:!0,configurable:!0,writable:!0,value(e){let t=r.call(this,e);return V(t,void 0),t}}});let i=HTMLElement.prototype.attachInternals;i&&Object.defineProperties(HTMLElement.prototype,{attachInternals:{enumerable:!0,configurable:!0,writable:!0,value(){let e=i.call(this);return e.shadowRoot&&V(e.shadowRoot,void 0),e}}});let a=new WeakMap;function o(e){Object.defineProperties(e.prototype,{popoverTargetElement:{enumerable:!0,configurable:!0,set(e){if(e===null)this.removeAttribute(`popovertarget`),a.delete(this);else if(e instanceof Element)this.setAttribute(`popovertarget`,``),a.set(this,e);else throw TypeError(`popoverTargetElement must be an element or null`)},get(){if(this.localName!==`button`&&this.localName!==`input`||this.localName===`input`&&this.type!==`reset`&&this.type!==`image`&&this.type!==`button`||this.disabled||this.form&&this.type===`submit`)return null;let e=a.get(this);if(e&&e.isConnected)return e;if(e&&!e.isConnected)return a.delete(this),null;let t=y(this),n=this.getAttribute(`popovertarget`);return(t instanceof Document||t instanceof I)&&n&&t.getElementById(n)||null}},popoverTargetAction:{enumerable:!0,configurable:!0,get(){let e=(this.getAttribute(`popovertargetaction`)||``).toLowerCase();return e===`show`||e===`hide`?e:`toggle`},set(e){this.setAttribute(`popovertargetaction`,e)}}})}o(HTMLButtonElement),o(HTMLInputElement);let s=e=>{if(e.defaultPrevented)return;let t=e.composedPath(),n=t[0];if(!(n instanceof Element)||n?.shadowRoot)return;let r=y(n);if(!(r instanceof I||r instanceof Document))return;let i=t.find(e=>e.matches?.call(e,`[popovertargetaction],[popovertarget]`));i&&(m(i),e.preventDefault())},c=e=>{let t=e.key,n=e.target;!e.defaultPrevented&&n&&(t===`Escape`||t===`Esc`)&&j(n.ownerDocument||n,!0,!0)};(e=>{e.addEventListener(`click`,s),e.addEventListener(`keydown`,c),e.addEventListener(`pointerdown`,N),e.addEventListener(`pointerup`,N)})(document),V(document,void 0)}();