var Sa=Object.defineProperty;var Aa=(t,e,n)=>e in t?Sa(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Xe=(t,e,n)=>Aa(t,typeof e!="symbol"?e+"":e,n);import{k as Ea,u as ja,s as Ye,a as Ta,i as La,b as Ft,z as Ma}from"./vendor-CSYf6iwd.js";(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();const qa={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function $(t){return String(t??"").replace(/[&<>"']/g,e=>qa[e]??e)}const oe=/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)|\$([^$\n]+?)\$/g;function Ca(t,e){try{return Ea.renderToString(t,{displayMode:e,throwOnError:!1,output:"mathml",strict:!1,trust:!1})}catch{return $(e?`$$${t}$$`:`$${t}$`)}}function Ve(t){let e="",n=0;oe.lastIndex=0;for(let a=oe.exec(t);a;a=oe.exec(t)){e+=$(t.slice(n,a.index)).replace(/\n/g,"<br>");const s=!!(a[1]||a[2]),r=(a[1]??a[2]??a[3]??a[4]??"").trim();e+=r?Ca(r,s):$(a[0]),n=a.index+a[0].length}return e+=$(t.slice(n)).replace(/\n/g,"<br>"),e}const Na=new Set(["IMG","BR","B","STRONG","I","EM","U","SUB","SUP","P","DIV","SPAN","CODE"]);function _a(t){return t.replace(/!\[([^\]\n]*)\]\((https?:\/\/[^\s)]+)\)/g,'<img src="$2" alt="$1">')}function O(t){const e=_a(String(t??""));if(!e)return"";if(!/<[a-z][\s\S]*>/i.test(e))return Ve(e);const a=new DOMParser().parseFromString(`<div>${e}</div>`,"text/html").body.firstElementChild;if(!a)return $(e);const s=r=>{if(r.nodeType===Node.TEXT_NODE)return Ve(r.textContent??"");if(r.nodeType!==Node.ELEMENT_NODE)return"";const o=r,i=o.tagName,l=Array.from(o.childNodes).map(s).join("");if(!Na.has(i))return l;if(i==="IMG"){const c=o.getAttribute("src")??"";if(!/^(https?:|data:image\/|blob:|\/)/i.test(c))return"";const p=$(o.getAttribute("alt")??"");return`<img src="${$(c)}" alt="${p}" loading="lazy" referrerpolicy="no-referrer">`}const u=i.toLowerCase();return`<${u}>${l}</${u}>`};return Array.from(a.childNodes).map(s).join("")}function N(t){return String(t??"").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/\s+/g,"")}function zt(t){const e=Array.isArray(t)?t:typeof t=="number"?[t]:[];return Array.from(new Set(e.filter(n=>Number.isInteger(n)))).sort((n,a)=>n-a)}function Ia(t){return typeof t=="string"}function K(t,e=[]){return typeof t=="string"?t:zt(t).map(n=>{const a=String.fromCharCode(65+n),s=(e[n]??"").replace(/^\s*[A-Ha-h]\s*[.、．)：:]\s*/,"");return s?`${a}. ${s}`:a}).join("、")}function Bt(t){const e=[...t];for(let n=e.length-1;n>0;n-=1){const a=Math.floor(Math.random()*(n+1));[e[n],e[a]]=[e[a],e[n]]}return e}function Da(t){const e=t.opts.length;if(typeof t.a=="string"||e<2)return t;const n=Bt(t.opts.map((o,i)=>i)),a=n.map(o=>t.opts[o]),s=new Map;n.forEach((o,i)=>s.set(o,i));let r;if(Array.isArray(t.a))r=t.a.map(o=>s.get(o)).filter(o=>o!==void 0).sort((o,i)=>o-i);else{const o=s.get(t.a);r=o===void 0?t.a:o}return{...t,opts:a,a:r}}function Ln(t,e){const n=zt(e);if(!n.length||t.length!==n.length)return!1;const a=[...new Set(t)].sort((s,r)=>s-r);return a.length===n.length&&a.every((s,r)=>s===n[r])}function Oa(t){if(typeof t=="number")return t;if(Array.isArray(t))return t.map(Number).filter(Number.isInteger);if(typeof t=="string"){const e=t.trim();if(!e)return"";try{const n=JSON.parse(e);if(typeof n=="number")return n;if(Array.isArray(n))return n.map(Number).filter(Number.isInteger);if(typeof n=="string")return n}catch{}return e}return""}let Q=null;function Pa(){return Q&&document.body.contains(Q)||(Q=document.createElement("div"),Q.className="toast-host",Q.setAttribute("role","status"),Q.setAttribute("aria-live","polite"),document.body.appendChild(Q)),Q}function ie(t,e="info",n=2600){if(!t)return;const a=document.createElement("div");a.className=`toast toast-${e}`,a.innerHTML=`<span class="toast-dot"></span><span class="toast-text">${$(t)}</span>`,Pa().appendChild(a),requestAnimationFrame(()=>a.classList.add("in")),window.setTimeout(()=>{a.classList.remove("in"),window.setTimeout(()=>a.remove(),220)},n)}const b={info:t=>ie(t,"info"),ok:t=>ie(t,"success"),error:t=>ie(t,"error",3200)},he="oq:queue",Ra=200;function Ae(){try{const t=localStorage.getItem(he),e=t?JSON.parse(t):[];return Array.isArray(e)?e.filter(n=>n&&n.path):[]}catch{return[]}}function Mn(t){try{t.length?localStorage.setItem(he,JSON.stringify(t.slice(-Ra))):localStorage.removeItem(he)}catch{}}function Ha(){return Ae().length}function za(t,e,n){const a=Ae();a.push({id:`${Date.now()}-${Math.random().toString(36).slice(2,7)}`,path:t,body:e,label:n,at:Date.now()}),Mn(a)}let ce=!1;async function Qe(){if(ce)return 0;const t=Ae();if(!t.length)return 0;ce=!0;let e=0;const n=[];for(const a of t)try{const s=await fetch(a.path,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(a.body),...Ze()?{headers:{"Content-Type":"application/json",Accept:"application/json",...Ze()}}:{}});if(s.ok||s.status>=400&&s.status<500){s.ok&&(e+=1);continue}n.push(a)}catch{n.push(a);break}return ce=!1,Mn([...n,...t.slice(t.length)]),e&&b.ok(`已补传 ${e} 条离线操作`),e}function Ze(){try{const e=(localStorage.getItem("oq:oq:token")||localStorage.getItem("oq:token")||"").replace(/^"|"$/g,"");return e?{Authorization:`Bearer ${e}`}:{}}catch{return{}}}function Ba(){window.addEventListener("online",()=>{Qe()}),navigator.onLine&&Ha()&&setTimeout(()=>void Qe(),1500)}const Ee="oq:",je="oq:user",Te="oq:token",Ua={theme:"auto",vibration:!0,autoDelay:600,streakAlert:!0},R={...Ua,...st("settings",{})};["auto","light","dark","eye"].includes(R.theme)||(R.theme="auto");function st(t,e){try{const n=localStorage.getItem(Ee+t);return n===null?e:JSON.parse(n)}catch{return e}}function rt(t,e){try{localStorage.setItem(Ee+t,JSON.stringify(e))}catch{}}function ve(t){try{localStorage.removeItem(Ee+t)}catch{}}function Yt(t){Object.assign(R,t),rt("settings",R)}function Fa(t){Yt({theme:t})}function P(){return st(je,"")||""}function qn(t){rt(je,t)}function Wa(){ve(je),ve(Te)}function Le(){return st(Te,"")||""}function Cn(t){rt(Te,t)}function ot(t){return`u:${P()||"anon"}:${t}`}function Me(){return st(ot("notes"),{})}function Ga(t,e){const n=Me(),a=String(t);e.trim()?n[a]=e:delete n[a],rt(ot("notes"),n)}function Nn(){const t=st(ot("progress"),{});return Number(t.sequential_index)||0}function Ka(t){rt(ot("progress"),{sequential_index:t,updatedAt:Date.now()})}function _n(){const t=st(ot("session"),null);return!t||!Array.isArray(t.ids)||!t.ids.length||Date.now()-t.savedAt>24*3600*1e3?null:t}function Ja(t){rt(ot("session"),t)}function In(){ve(ot("session"))}function Xa(){return st(ot("recent"),[])}function Ya(t){const e=[...t,...Xa()].slice(0,30);rt(ot("recent"),Array.from(new Set(e)))}function Dn(){return st("appearance",{color:"",image:"",dim:.35})}function Va(t){rt("appearance",{...Dn(),...t})}function Qa(){return st("welcomed","")===new Date().toDateString()}function Za(){rt("welcomed",new Date().toDateString())}const On="oq:geo",ts=600*1e3;function qe(){try{const t=localStorage.getItem(On);if(!t)return null;const e=JSON.parse(t);return!Number.isFinite(e.lat)||!Number.isFinite(e.lng)?null:e}catch{return null}}function Pn(){const t=qe();return t?`${t.lat},${t.lng},${t.acc??0}`:""}function Rn(t=!1){const e=qe();return!t&&e&&Date.now()-e.at<ts?Promise.resolve(e):typeof navigator>"u"||!navigator.geolocation?Promise.resolve(null):new Promise(n=>{let a=!1;const s=o=>{a||(a=!0,n(o))},r=setTimeout(()=>s(e??null),12e3);navigator.geolocation.getCurrentPosition(o=>{clearTimeout(r);const i={lat:Number(o.coords.latitude.toFixed(5)),lng:Number(o.coords.longitude.toFixed(5)),acc:Number.isFinite(o.coords.accuracy)?Math.round(o.coords.accuracy):void 0,at:Date.now()};try{localStorage.setItem(On,JSON.stringify(i))}catch{}s(i)},()=>{clearTimeout(r),s(e??null)},{enableHighAccuracy:!0,timeout:1e4,maximumAge:6e4})})}const ye="geo-gate";function Hn(){document.getElementById(ye)?.remove()}function es(t){if(document.getElementById(ye))return;const e=document.createElement("div");e.id=ye,e.setAttribute("style",["position:fixed","inset:0","z-index:99999","background:#f3f4f6","display:flex","align-items:center","justify-content:center","padding:24px","font-family:inherit"].join(";")),e.innerHTML=`
    <div style="width:100%;max-width:380px;background:#fff;border:1px solid rgba(10,12,15,.14);padding:26px 22px">
      <div style="font-size:12px;letter-spacing:.18em;color:#0a0c0f;font-weight:700;margin-bottom:14px">需要定位权限</div>
      <div style="font-size:19px;font-weight:800;line-height:1.4;color:#0a0c0f">请允许获取位置后再使用</div>
      <p style="margin:14px 0 0;font-size:13.5px;line-height:1.75;color:#4a4f57">${t}</p>
      <ol style="margin:12px 0 0;padding-left:18px;font-size:13px;line-height:1.8;color:#4a4f57">
        <li>点下面的「授权定位」，在弹出的框里选<b>允许</b></li>
        <li>如果没弹框：点浏览器地址栏左边的锁/盾牌图标 → 位置 → 允许 → 刷新页面</li>
        <li>iPhone 还需在「设置 → 隐私 → 定位服务」里给浏览器打开</li>
      </ol>
      <button data-act="ask" style="margin-top:20px;width:100%;height:48px;border:0;background:#0a0c0f;color:#fff;font-size:15px;font-weight:700;cursor:pointer">授权定位</button>
      <button data-act="reload" style="margin-top:10px;width:100%;height:44px;border:1px solid rgba(10,12,15,.18);background:#fff;color:#0a0c0f;font-size:14px;cursor:pointer">刷新页面</button>
      <div data-role="hint" style="margin-top:12px;font-size:12.5px;color:#b8492f;min-height:18px"></div>
    </div>`,document.body.append(e);const n=e.querySelector('[data-role="hint"]');e.addEventListener("click",a=>{const s=a.target.closest("[data-act]");if(!s)return;const r=s.dataset.act;if(r==="reload"){location.reload();return}r==="ask"&&(n.textContent="正在获取定位…",Rn(!0).then(o=>{o?(Hn(),location.reload()):n.textContent="没拿到定位。请按上面第 2、3 步在浏览器里手动允许位置。"}))})}async function Ce(t=!1){return typeof document>"u"||!t&&qe()||await Rn(t)&&Hn(),!0}function ns(){es("服务端要求带上位置信息。请点「授权定位」，允许后就能继续。")}class L extends Error{constructor(n,a){super(a);Xe(this,"status");this.name="ApiError",this.status=n}}let Ne=null;function as(t){Ne=t}async function zn(t,e={}){const n=new Headers(e.headers);e.body&&!(e.body instanceof FormData)&&n.set("Content-Type","application/json");const a=Le();a&&n.set("Authorization",`Bearer ${a}`),n.set("Accept","application/json");const s=Pn();s&&n.set("X-Geo",s);let r;try{r=await fetch(t,{...e,headers:n})}catch{throw new L(0,"网络连接失败，请检查网络后重试")}const o=r.headers.get("content-type")??"";let i=null;o.includes("application/json")?i=await r.json().catch(()=>null):i=await r.text().catch(()=>"");const l=i??{};if(r.status===401)throw Ne?.(),new L(401,typeof l.error=="string"?l.error:"登录已过期，请重新登录");if(r.status===403&&l.code==="need_geo"&&ns(),!r.ok||l.ok===!1){const u=typeof l.error=="string"&&l.error?l.error:`请求失败（HTTP ${r.status}）`;throw new L(r.status,u)}return i}const le=t=>zn(t),Y=(t,e)=>zn(t,{method:"POST",body:JSON.stringify(e)});async function ss(t,e,n){const a=new Headers({"Content-Type":"application/json"}),s=Le();s&&a.set("Authorization",`Bearer ${s}`);const r=Pn();r&&a.set("X-Geo",r);const o=await fetch("/api/ai",{method:"POST",headers:a,body:JSON.stringify({...t,stream:!0}),signal:n});if(!o.ok||!o.body){const f=await o.json().catch(()=>({}));if(o.status===401)throw Ne?.(),new L(401,"登录已过期，请重新登录");if(typeof f.result=="string")return e(f.result),{text:f.result,cached:!1,provider:typeof f.provider=="string"?f.provider:void 0};throw new L(o.status,typeof f.error=="string"?f.error:"AI 解析失败")}const i=o.body.getReader(),l=new TextDecoder;let u="",c="",p=!1,d;for(;;){const{value:f,done:g}=await i.read();if(g)break;u+=l.decode(f,{stream:!0});const y=u.split(`

`);u=y.pop()??"";for(const T of y){const v=T.split(`
`).find(x=>x.startsWith("data:"));if(!v)continue;let w;try{w=JSON.parse(v.slice(5).trim())}catch{continue}if(typeof w.delta=="string"&&w.delta&&(c+=w.delta,e(w.delta)),typeof w.error=="string")throw new L(502,w.error);w.done&&(p=w.cached===!0,typeof w.provider=="string"&&(d=w.provider))}}return{text:c,cached:p,provider:d}}function $e(t){return{id:Number(t.id),q:String(t.q??""),opts:Array.isArray(t.opts)?t.opts.map(String):[],a:Oa(t.a),chapter:String(t.chapter??""),subject:String(t.subject??"默认题库"),created_at:typeof t.created_at=="string"?t.created_at:void 0}}function rs(t){return{...$e(t),answer:String(t.answer??""),user_choice:String(t.user_choice??""),user_choice_text:String(t.user_choice_text??""),wrong_count:Number(t.wrong_count??1),right_streak:Number(t.right_streak??0)}}async function ct(t,e,n){try{return await Y(t,e)}catch(a){if(a instanceof L&&a.status===0)return za(t,e,n),{ok:!0,queued:!0,offline:!0};throw a}}const j={auth:{check:t=>Y("/api/auth",{action:"check",username:t}),set:(t,e)=>Y("/api/auth",{action:"set",username:t,password:e}),login:(t,e)=>Y("/api/auth",{action:"login",username:t,password:e}),change:(t,e)=>Y("/api/auth",{action:"change",username:P(),oldPassword:t,newPassword:e})},questions:{async list(){const t=P();if(!t)return[];const e=await le(`/api/questions?user_id=${encodeURIComponent(t)}`);return(Array.isArray(e)?e:e.questions??[]).map(a=>$e(a))},add:t=>ct("/api/questions-add",{user_id:P(),questions:t},`导入 ${t.length} 道题`),update:(t,e,n)=>ct("/api/questions-update",{id:t,user_id:P(),...e,...n?.baseUpdatedAt?{base_updated_at:n.baseUpdatedAt}:{},...n?.force?{force:!0}:{}},"保存题目"),remove:t=>ct("/api/questions-delete",{ids:t,user_id:P()},`删除 ${t.length} 道题`)},wrong:{async list(){const t=P();if(!t)return[];const e=await le(`/api/wrong?user_id=${encodeURIComponent(t)}`);return(Array.isArray(e)?e:e.questions??[]).map(a=>rs(a))},add:t=>ct("/api/wrong-add",{user_id:P(),q:t.q,opts:t.opts,a:t.a,chapter:t.chapter??"",subject:t.subject??"默认题库",user_choice:t.user_choice??""},"记录错题"),remove:t=>ct("/api/wrong-delete",{ids:t,user_id:P()},"移除错题"),streak:t=>ct("/api/wrong-streak",{q:t,user_id:P()},"更新错题进度")},favorites:{async list(){const t=P();if(!t)return[];const e=await le(`/api/favorites?user_id=${encodeURIComponent(t)}`);return(Array.isArray(e)?e:e.questions??[]).map(a=>$e(a))},add:t=>ct("/api/favorites-add",{user_id:P(),question_id:t},"收藏题目"),remove:t=>ct("/api/favorites-remove",{user_id:P(),question_id:t},"取消收藏")},ai:{explain:t=>Y("/api/ai",{action:"explain",prompt:t}),grade:t=>Y("/api/ai",{action:"grade",prompt:t}),extract:t=>Y("/api/ai",{action:"extract",...t}),classify:t=>Y("/api/ai",{action:"classify",prompt:t}),generate:t=>Y("/api/ai",{action:"generate",prompt:t}),explainStream:(t,e,n)=>ss({action:"explain",prompt:t},e,n)}},qt='fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"',St=[{id:"home",label:"首页",icon:`<svg viewBox="0 0 24 24" ${qt} aria-hidden="true"><path d="M3.5 10.6 12 3.8l8.5 6.8"/><path d="M5.8 9.8V20h12.4V9.8"/></svg>`},{id:"bank",label:"题库",icon:`<svg viewBox="0 0 24 24" ${qt} aria-hidden="true"><path d="M4 6.4h16M4 12h16M4 17.6h10.5"/></svg>`},{id:"wrong",label:"错题",icon:`<svg viewBox="0 0 24 24" ${qt} aria-hidden="true"><path d="M6.2 3.6v16.8"/><path d="M6.2 4.6h11.2l-2.1 3.9 2.1 3.9H6.2"/></svg>`},{id:"fav",label:"收藏",icon:`<svg viewBox="0 0 24 24" ${qt} aria-hidden="true"><path d="M12 4.2l2.3 4.8 5.2.7-3.8 3.6.9 5.2-4.6-2.5-4.6 2.5.9-5.2L4.5 9.7l5.2-.7z"/></svg>`},{id:"me",label:"我的",icon:`<svg viewBox="0 0 24 24" ${qt} aria-hidden="true"><circle cx="12" cy="8.4" r="3.4"/><path d="M4.8 20c1.2-3.9 3.9-5.9 7.2-5.9s6 2 7.2 5.9"/></svg>`}],tn=["保持热爱，奔赴山海","每一次练习，都是成长的伏笔","慢慢来，比较快","你的努力，终将闪闪发光","关关难过关关过，前路漫漫亦灿灿","别怕路长，进一步有进一步的欢喜","在知识的海洋里，做一只快乐的小鲸鱼","走过的每一步，都算数"],m={tab:"home",user:P(),token:Le(),bank:null,wrong:null,favs:null,loading:{bank:!1,wrong:!1,fav:!1},favoriteIds:new Set,authed:!1},Nt=new Map;function Wt(t,e){return Nt.has(t)||Nt.set(t,new Set),Nt.get(t).add(e),()=>Nt.get(t)?.delete(e)}function I(t){Nt.get(t)?.forEach(e=>e())}function Ut(t){m.tab!==t&&(m.tab=t,I("nav"))}const Bn=window.matchMedia("(prefers-color-scheme: dark)");function en(){return R.theme==="auto"?Bn.matches?"dark":"light":R.theme}function _e(){document.documentElement.dataset.theme=en();const t=document.querySelector('meta[name="theme-color"]');t&&(t.content=en()==="dark"?"#0b0c0f":"#f4f5f7")}function os(t){Fa(t),_e()}Bn.addEventListener("change",()=>{R.theme==="auto"&&_e()});function is(t){Va(t)}function Ie(){const{color:t,image:e,dim:n}=Dn(),a=document.body;a.style.backgroundImage=e?`url("${e}")`:"",a.style.backgroundSize="cover",a.style.backgroundPosition="center",a.style.backgroundAttachment="fixed",a.dataset.dim=String(n),t&&!e?a.style.backgroundColor=t:a.style.backgroundColor=""}async function cs(t,e){const n=await j.auth.login(t,e);Cn(n.token),qn(t),m.user=t,m.token=n.token,m.authed=!0,H(),I("auth"),Ce()}async function ls(t,e){const n=await j.auth.set(t,e);Cn(n.token),qn(t),m.user=t,m.token=n.token,m.authed=!0,H(),I("auth"),Ce()}function Un(){m.user="",m.token="",m.authed=!1,m.bank=null,m.wrong=null,m.favs=null,m.favoriteIds=new Set,Wa(),In(),I("auth")}const ds=300*1e3,mt={bank:0,wrong:0,fav:0},Vt=new Map;function H(t){t?mt[t]=0:(mt.bank=mt.wrong=mt.fav=0,m.bank=null,m.wrong=null,m.favs=null)}function us(t,e){const n=Vt.get(t);if(n)return n;const a=e().finally(()=>Vt.delete(t));return Vt.set(t,a),a}async function De(t,e,n,a){if(!m.user)return[];const s=Vt.get(t);if(s)return s;const r=Date.now()-mt[t]<ds;if(!e&&r)return[];m.loading[t]=!0,I("data");try{const o=await us(t,n);return a(o),mt[t]=Date.now(),o}catch(o){throw o instanceof L&&o.status!==401&&b.error(o.message),o}finally{m.loading[t]=!1,I("data")}}function Fn(){return`oq:cache:bank:${m.user}`}function ps(){if(!m.bank)try{const t=localStorage.getItem(Fn());if(!t)return;const e=JSON.parse(t);Array.isArray(e.rows)&&(m.bank=e.rows)}catch{}}function fs(t){try{const e=JSON.stringify({at:Date.now(),rows:t});if(e.length>25e5)return;localStorage.setItem(Fn(),e)}catch{}}async function nt(t=!1){ps();try{await De("bank",t,()=>j.questions.list(),e=>{m.bank=e,fs(e)})}catch{}return m.bank??[]}async function ut(t=!1){try{await De("wrong",t,()=>j.wrong.list(),e=>{m.wrong=e})}catch{}return m.wrong??[]}async function Et(t=!1){try{await De("fav",t,()=>j.favorites.list(),e=>{m.favs=e,m.favoriteIds=new Set(e.map(n=>n.id))})}catch{}return m.favs??[]}function we(t){return m.favoriteIds.has(t)}async function ms(t){const e=!we(t);try{return e?await j.favorites.add(t):await j.favorites.remove(t),e?m.favoriteIds.add(t):m.favoriteIds.delete(t),m.favs=null,mt.fav=0,b.ok(e?"已加入收藏":"已取消收藏"),I("data"),e}catch(n){return b.error(n instanceof L?n.message:"操作失败"),we(t)}}function gs(){const t=new Date().getHours();return`${t<6?"夜深了":t<11?"早上好":t<14?"中午好":t<18?"下午好":"晚上好"}，${tn[Math.floor(Math.random()*tn.length)]}`}function _t(t){is(t),Ie()}const S={step:"name",username:"",busy:!1,error:""};function bs(){S.step="name",S.username="",S.busy=!1,S.error=""}function hs(){const t=`
    <div class="auth-brand">
      <div class="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 100 100" width="20" height="20" focusable="false">
          <rect x="18.5" y="18.5" width="63" height="63" fill="none" stroke="currentColor" stroke-width="4.2" />
          <circle cx="50" cy="50" r="10" fill="currentColor" />
        </svg>
      </div>
      <div>
        <div class="auth-title">基准</div>
        <div class="brand-sub">刷题 / 错题 / 收藏</div>
      </div>
    </div>`,e=S.error?`<div class="auth-error" role="alert">${$(S.error)}</div>`:"";if(S.step==="name")return`
      <div class="auth-screen">
        <div class="auth-card">
          ${t}
          <p class="auth-hint">输入一个用户名即可开始，数据保存在你自己的账号下。</p>
          <form class="stack" data-form="name">
            <label class="field">
              <span class="field-label">用户名</span>
              <input class="input" name="username" autocomplete="username" enterkeyhint="go"
                     placeholder="比如 alice" maxlength="32" value="${$(S.username)}" required>
            </label>
            ${e}
            <button class="btn btn-primary btn-block btn-lg" type="submit" ${S.busy?"disabled":""}>
              ${S.busy?"检查中…":"继续"}
            </button>
          </form>
          <p class="auth-foot">第一次使用会自动创建账号并设置密码。</p>
        </div>
      </div>`;const n=S.step==="create";return`
    <div class="auth-screen">
      <div class="auth-card">
        ${t}
        <p class="auth-hint">${n?"为":"欢迎回来，"} <strong>${$(S.username)}</strong>${n?" 设置一个密码":""}</p>
        <form class="stack" data-form="${n?"create":"login"}">
          <label class="field">
            <span class="field-label">密码</span>
            <input class="input" name="password" type="password" autocomplete="${n?"new-password":"current-password"}"
                   placeholder="至少 6 位" minlength="6" required>
          </label>
          ${n?`<label class="field">
                   <span class="field-label">再输一次</span>
                   <input class="input" name="confirm" type="password" autocomplete="new-password" placeholder="确认密码" minlength="6" required>
                 </label>`:""}
          ${e}
          <button class="btn btn-primary btn-block btn-lg" type="submit" ${S.busy?"disabled":""}>
            ${S.busy?"请稍候…":n?"创建并进入":"登录"}
          </button>
          <button class="btn btn-ghost btn-block" type="button" data-act="back" ${S.busy?"disabled":""}>换个账号</button>
        </form>
      </div>
    </div>`}async function Wn(t,e){if(t==="back")return S.step="name",S.error="",!0;if(t==="submit"){const n=e,a=new FormData(n);if(S.step==="name"){const r=String(a.get("username")??"").trim();if(!/^[\w\u4e00-\u9fa5.@-]{2,32}$/.test(r))return S.error="用户名需 2–32 位，可用中英文、数字、. _ - @",!0;S.busy=!0,S.error="";try{const{hasPassword:o,allowRegister:i}=await j.auth.check(r);if(!o&&i===!1)return S.error="管理员已关闭注册，新账号暂时无法创建",!0;S.username=r,S.step=o?"password":"create"}catch(o){S.error=o instanceof L?o.message:"网络异常，请重试"}finally{S.busy=!1}return!0}if(S.busy)return!0;const s=String(a.get("password")??"");if(S.step==="create"){const r=String(a.get("confirm")??"");if(s!==r)return S.error="两次输入的密码不一致",!0}if(s.length<6)return S.error="密码至少 6 位",!0;S.busy=!0,S.error="";try{S.step==="create"?await ls(S.username,s):await cs(S.username,s),S.step==="create"&&b.ok("账号已创建，开始刷题吧"),bs()}catch(r){S.error=r instanceof L?r.message:"登录失败，请重试"}finally{S.busy=!1}return!0}return!1}function vs(t){return t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}function Gn(t,e){const n=e.trim();if(!n)return t;const a=new RegExp(vs(n),"gi");return t.replace(/<[^>]+>|[^<]+/g,s=>s.startsWith("<")?s:s.replace(a,r=>`<mark class="hl">${r}</mark>`))}const vt={single:"单选",multi:"多选",judge:"判断",blank:"填空",essay:"简答",calc:"计算"},ys=[{value:"",label:"自动识别"},{value:"single",label:"单项选择"},{value:"multi",label:"多项选择"},{value:"judge",label:"判断题"},{value:"blank",label:"填空题"},{value:"essay",label:"简答题"},{value:"calc",label:"计算题"}],$s=["single","multi","judge","blank","essay","calc"];function J(t){const e=t.type??"";if(e&&$s.includes(e))return e;const n=t.opts??[],a=String(t.q??"");if(!n.length)return/(计算|求|试算|解：|画出|绘制)/.test(a)?"calc":/_{2,}|（\s*）|\(\s*\)|【\s*】/.test(a)?"blank":"essay";if(n.length===2){const s=n.map(r=>r.replace(/^[A-Za-z][.、)）]\s*/,"").trim()).join("|");if(/^(正确|对|是|√|True)|\|(错误|错|否|×|False)$/i.test(s)||/正确\|错误|对\|错/.test(s))return"judge"}return Array.isArray(t.a)?"multi":"single"}function ws(t){return t==="essay"||t==="calc"||t==="blank"}let F=null,Dt=0;function Kn(){return F&&document.body.contains(F)||(F=document.createElement("div"),F.className="modal-root",F.setAttribute("role","dialog"),F.setAttribute("aria-modal","true"),document.body.appendChild(F)),F}function xs(){Dt+=1,document.body.classList.add("is-locked")}function nn(){Dt=Math.max(0,Dt-1),Dt===0&&document.body.classList.remove("is-locked")}function ne(){Kn().innerHTML="",Dt=0,document.body.classList.remove("is-locked")}function C(t){const e=Kn(),n=t.dismissible!==!1;return new Promise(a=>{let s=!1;const r=d=>{if(s)return;s=!0,p(),o.classList.remove("open"),o.style.pointerEvents="none",window.matchMedia("(prefers-reduced-motion: reduce)").matches?(o.remove(),nn()):window.setTimeout(()=>{o.remove(),nn()},80),a(d)},o=document.createElement("div");o.className="modal-layer",o.style.position="absolute",o.style.inset="0",o.style.display="grid",o.style.placeItems="center",o.style.padding="var(--space-4)",o.innerHTML=`
      <div class="modal-overlay" data-close></div>
      <div class="modal-card" role="document">
        ${n?'<button class="icon-btn modal-close" data-close aria-label="关闭">✕</button>':""}
        ${t.title?`<h2 class="modal-title">${$(t.title)}</h2>`:""}
        ${t.description?`<p class="modal-desc">${$(t.description)}</p>`:""}
        <div class="modal-body"></div>
        ${t.actions?.length?`<div class="modal-actions">${t.actions.map((d,f)=>`<button class="btn btn-${d.variant??"ghost"}" data-idx="${f}">${$(d.label)}</button>`).join("")}</div>`:""}
      </div>`;const i=o.querySelector(".modal-card"),l=i.querySelector(".modal-body");typeof t.body=="string"?l.innerHTML=t.body:t.body&&l.appendChild(t.body);const u=d=>{d.key==="Escape"&&n&&(d.stopPropagation(),r(null))},c=d=>{const f=d.target;if(f.closest("[data-close]")&&n){r(null);return}const g=f.closest("[data-idx]");if(!g)return;const y=t.actions?.[Number(g.dataset.idx)];y&&(y.keepOpen||r(y.value))},p=()=>{document.removeEventListener("keydown",u,!0),o.removeEventListener("click",c),F&&F.children.length===0&&F.classList.remove("open")};o.addEventListener("click",c),document.addEventListener("keydown",u,!0),e.appendChild(o),e.classList.add("open"),xs(),t.onMount?.(i),requestAnimationFrame(()=>{o.classList.add("open");const d=i.querySelector("input, textarea, button.btn-primary, button");d&&window.matchMedia("(pointer: fine)").matches&&d.focus({preventScroll:!0})})})}function at(t){return C({title:t.title??"确认",description:t.message,actions:[{label:t.cancelText??"取消",value:!1},{label:t.okText??"确定",value:!0,variant:t.danger?"danger":"primary"}]}).then(e=>e===!0)}function ks(t,e=1400,n=.82){return new Promise((a,s)=>{const r=URL.createObjectURL(t),o=new Image;o.onload=()=>{URL.revokeObjectURL(r);const i=Math.min(1,e/Math.max(o.width,o.height)),l=document.createElement("canvas");l.width=Math.max(1,Math.round(o.width*i)),l.height=Math.max(1,Math.round(o.height*i));const u=l.getContext("2d");if(!u){s(new Error("canvas 不可用"));return}u.fillStyle="#fff",u.fillRect(0,0,l.width,l.height),u.drawImage(o,0,0,l.width,l.height),a(l.toDataURL("image/jpeg",n))},o.onerror=()=>{URL.revokeObjectURL(r),s(new Error("图片解码失败"))},o.src=r})}const Ss=new Set(["B","STRONG","I","EM","U","SUB","SUP","BR","P","DIV","SPAN","IMG","CODE"]);function Gt(t){const n=new DOMParser().parseFromString(`<div>${t}</div>`,"text/html").body.firstElementChild;if(!n)return"";const a=s=>{if(s.nodeType===Node.TEXT_NODE)return(s.textContent??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/\u00a0/g," ");if(s.nodeType!==Node.ELEMENT_NODE)return"";const r=s,o=r.tagName,i=Array.from(r.childNodes).map(a).join("");if(!Ss.has(o))return i;if(o==="IMG"){const u=r.getAttribute("src")??"";if(!/^(https?:|data:image\/|blob:|\/)/i.test(u))return"";const c=(r.getAttribute("alt")??"").replace(/"/g,"&quot;");return`<img src="${u.replace(/"/g,"&quot;")}" alt="${c}">`}if(o==="BR")return"<br>";const l=o.toLowerCase();return l==="div"||l==="p"?i.trim()?`${i}<br>`:"<br>":`<${l}>${i}</${l}>`};return Array.from(n.childNodes).map(a).join("").replace(/(<br>)+$/g,"").trim()}const As=[{cmd:"bold",label:"B",title:"加粗（Ctrl/⌘+B）"},{cmd:"italic",label:"I",title:"斜体（Ctrl/⌘+I）"},{cmd:"underline",label:"U",title:"下划线（Ctrl/⌘+U）"},{cmd:"superscript",label:"x²",title:"上标"},{cmd:"subscript",label:"x₂",title:"下标"},{cmd:"insertUnorderedList",label:"≡",title:"列表"}];function Es(t={}){const e=document.createElement("div");e.className="rt";const n=document.createElement("div");n.className="rt-bar";const a=document.createElement("div");a.className="rt-area",a.contentEditable="true",a.spellcheck=!1,a.dataset.role="rich",a.style.minHeight=`${t.minHeight??96}px`,t.placeholder&&(a.dataset.placeholder=t.placeholder),a.innerHTML=Gt(t.value??"");const s=(o,i)=>{a.focus(),document.execCommand(o,!1,i),r()};if(t.toolbar!==!1){for(const c of As){const p=document.createElement("button");p.type="button",p.className="rt-btn",p.title=c.title,p.textContent=c.label,p.addEventListener("mousedown",d=>d.preventDefault()),p.addEventListener("click",()=>s(c.cmd,c.arg)),n.appendChild(p)}const o=document.createElement("span");o.className="rt-sep",n.appendChild(o);const i=document.createElement("button");i.type="button",i.className="rt-btn",i.textContent="∑",i.title="公式：选中内容包成 $…$",i.addEventListener("mousedown",c=>c.preventDefault()),i.addEventListener("click",()=>{const c=window.getSelection()?.toString()??"";if(c){s("insertText",`$${c}$`);return}s("insertText","$$");const p=window.getSelection();if(p&&p.rangeCount){const d=p.getRangeAt(0);typeof p.modify=="function"?p.modify("move","backward","character"):d.startContainer.nodeType===Node.TEXT_NODE&&(d.setStart(d.startContainer,Math.max(0,d.startOffset-1)),d.collapse(!0),p.removeAllRanges(),p.addRange(d))}}),n.appendChild(i);const l=document.createElement("button");l.type="button",l.className="rt-btn",l.textContent="▣",l.title="插入图片（自动压缩）",l.addEventListener("mousedown",c=>c.preventDefault()),l.addEventListener("click",()=>{const c=document.createElement("input");c.type="file",c.accept="image/*",c.onchange=async()=>{const p=c.files?.[0];if(p)try{l.textContent="…";const d=await ks(p);a.focus(),document.execCommand("insertHTML",!1,`<img src="${d}" alt="题图"><br>`),r(),b.ok(`图片已插入（${Math.round(d.length*.75/1024)} KB）`)}catch{b.error("图片读取失败，换一张试试")}finally{l.textContent="▣"}},c.click()}),n.appendChild(l);const u=document.createElement("button");u.type="button",u.className="rt-btn rt-clear",u.textContent="⌫",u.title="清除格式",u.addEventListener("mousedown",c=>c.preventDefault()),u.addEventListener("click",()=>s("removeFormat")),n.appendChild(u)}function r(){const o=(a.textContent??"").trim().length>0,i=!!a.querySelector("img");a.classList.toggle("is-empty",!o&&!i)}return a.addEventListener("input",r),a.addEventListener("blur",r),a.addEventListener("paste",o=>{const i=o.clipboardData?.getData("text/html");i&&(o.preventDefault(),document.execCommand("insertHTML",!1,Gt(i)))}),r(),e.append(n,a),{el:e,getValue:()=>Gt(a.innerHTML),setValue:o=>{a.innerHTML=Gt(o),r()},focus:()=>a.focus()}}function an(t){const e=t.name.toLowerCase(),n=t.type.toLowerCase();return e.endsWith(".pdf")||n==="application/pdf"?"pdf":n.startsWith("image/")||/\.(png|jpe?g|webp|gif|bmp|heic)$/.test(e)?"image":e.endsWith(".docx")?"docx":e.endsWith(".json")?"json":/\.(txt|md|csv|tsv|text)$/.test(e)||n.startsWith("text/")?"text":"unknown"}function kt(t){return String(t??"").replace(/\r\n?/g,`
`).trim()}function Jn(t,e){if(Array.isArray(t)){const o=t.map(i=>typeof i=="number"?i:js(String(i),e.length)).filter(i=>i!==null);return o.length?o.length===1?o[0]:[...new Set(o)].sort((i,l)=>i-l):t.map(String).join("、")}if(typeof t=="number"&&Number.isFinite(t))return t;const n=kt(t);if(!n)return"";const s=(/^[A-Ha-h][\s,，、/;；]*[A-Ha-h\s,，、/;；]*$/.test(n)?n:"")||(/^选?[A-Ha-h][\s,，、/]*[A-Ha-h]?$/.test(n)?n:"");if(s){const o=[...new Set(s.toUpperCase().split("").map(i=>i.charCodeAt(0)-65))].filter(i=>i>=0&&i<e.length);if(o.length)return o.length===1?o[0]:o.sort((i,l)=>i-l)}const r=/^([A-Ha-h])\s*[.、．)）:：]?\s*(.+)$/.exec(n);if(r&&e.length){const o=r[1].charCodeAt(0)-65;if(o>=0&&o<e.length){const i=r[2].trim();return e.findIndex(u=>u.replace(/^\s*[A-Ha-h]\s*[.、．)）:：]\s*/,"").trim()===i)>=0||i,o}}return n}function js(t,e){const n=t.trim().toUpperCase();if(!/^[A-H]$/.test(n))return null;const a=n.charCodeAt(0)-65;return a<e?a:null}function Ts(t){const e=kt(t.q??t.question??t.title??t.题目??t.题干);if(!e)return null;const n=t.opts??t.options??t.choices??t.选项;let a=[];Array.isArray(n)?a=n.map(o=>kt(o)).filter(Boolean):typeof n=="string"&&(a=Ns(n));const s=t.a??t.answer??t.correct??t.答案??t.正确答案,r=a.length?Jn(s,a):kt(s);return{q:e,opts:a,a:r,...t.figure?{figure:t.figure}:{},chapter:kt(t.chapter??t.章节??t.知识点),subject:kt(t.subject??t.科目??t.题库)||"默认题库"}}function Oe(t){const e=t.replace(/^\uFEFF/,"").trim(),n=/```(?:json)?([\s\S]*?)```/i.exec(e)?.[1]??e,a=n.indexOf("["),s=n.indexOf("{"),r=a>=0&&(s<0||a<s)?a:s;if(r<0)return[];const o=Math.max(n.lastIndexOf("]"),n.lastIndexOf("}"));if(o<=r)return[];let i;try{i=JSON.parse(n.slice(r,o+1))}catch{return[]}return(Array.isArray(i)?i:Array.isArray(i?.questions)?i.questions:Array.isArray(i?.data)?i.data:[]).filter(u=>!!u&&typeof u=="object").map(Ts).filter(u=>!!u)}const Ls=/^\s*([A-Ha-h])\s*[.、．)）:：]\s*(.+?)\s*$/,Ms=/^\s*(?:正确)?(?:参考)?答案\s*[:：]?\s*(.*)$/,qs=/^\s*(?:章节|知识点|科目|题库|分类|解析)\s*[:：]\s*(.*)$/,Cs=/^\s*(?:第\s*)?(\d{1,3})\s*(?:题)?\s*[.、．)）]\s*(.*)$/;function Ns(t){return t.replace(/^\s*[A-Ha-h]\s*[.、．)）:：]\s*/,"").split(/\s*[A-Ha-h]\s*[.、．)）:：]\s*/).map(n=>n.trim()).filter(Boolean)}function _s(t){const e=[...t.matchAll(/(?:^|\s)([A-Ha-h])\s*[.、．)）:：]/g)];return e.length<2?[]:e.map((n,a)=>{const s=(n.index??0)+n[0].length,r=a+1<e.length?e[a+1].index??t.length:t.length;return t.slice(s,r).trim()})}function Is(t){const n=t.replace(/^\uFEFF/,"").replace(/\r\n?/g,`
`).replace(/!\[[^\]]*\]\((data:image\/[^)]+)\)/g,(c,p)=>`<img src="${p}" alt="题图">`).split(`
`),a=[];let s="",r=[],o="",i="",l="";const u=()=>{const c=s.trim();if(!c){s="",r=[],o="";return}if(!r.length&&!o.trim()&&c.length<=24){s="",r=[],o="";return}const p=r.map(f=>f.replace(/^\s*[A-Ha-h]\s*[.、．)）:：]\s*/,"").trim()),d=p.length?Jn(o,p):o.trim();a.push({q:c,opts:p,a:d,chapter:i,subject:l||"默认题库"}),s="",r=[],o="",i="",l=""};for(const c of n){if(!c.trim())continue;if(/^\s*<img\b/i.test(c)){s=`${s}${s?`
`:""}${c.trim()}`;continue}const p=Cs.exec(c),d=Ls.exec(c),f=Ms.exec(c),g=qs.exec(c);if(p&&!d){u();const y=_s(p[2]);y.length>=2?(s=p[2].split(/(?:^|\s)[A-Ha-h]\s*[.、．)）:：]/)[0].trim(),r=y):s=p[2].trim();continue}if(d&&s){r.push(d[2].trim());continue}if(f&&(s||r.length)){o=f[1].trim();continue}if(g){const y=g[0].trim(),T=g[1].trim();/章节|知识点/.test(y)?i=T:/科目|题库|分类/.test(y)&&(l=T);continue}s?r.length?r[r.length-1]=`${r[r.length-1]} ${c.trim()}`.trim():s=`${s} ${c.trim()}`.trim():s=c.replace(/^\s*(?:题目|题干)\s*[:：]\s*/,"").trim()}return u(),a.filter(c=>c.q.length>1)}function Qt(t){const e=t.trim();if(!e)return[];if(/^[[{]/.test(e)||/```(?:json)?/i.test(e)||/"(q|question|题目)"\s*:/.test(e)){const n=Oe(e);if(n.length)return n}return Is(e)}function Ds(t){for(const e of[Ta,La])try{return e(t)}catch{}return null}function Kt(t){return t.replace(/\\(?:([nrtbf()\\])|([0-7]{1,3}))/g,(e,n,a)=>n?{n:`
`,r:"\r",t:"	",b:"\b",f:"\f","(":"(",")":")","\\":"\\"}[n]??"":String.fromCharCode(parseInt(a??"0",8)))}function sn(t){const e=t.replace(/\s+/g,"");if(e.length%2||!/^[0-9A-Fa-f]+$/.test(e))return"";const n=new Uint8Array(e.length/2);for(let a=0;a<n.length;a++)n[a]=parseInt(e.slice(a*2,a*2+2),16);try{return new TextDecoder("utf-8").decode(n)}catch{return""}}function de(t){let e="";for(let a=0;a<t.length;a+=32768)e+=String.fromCharCode(...t.subarray(a,a+32768));return e}function rn(t){const e=new Uint8Array(t),n=de(e),a=[],s=/stream\r?\n([\s\S]*?)endstream/g;let r;for(;r=s.exec(n);){const u=n.lastIndexOf("<<",r.index),c=u>=0?n.slice(u,r.index):"",p=r[0].indexOf(`
`),d=r.index+(p>=0?p+1:6);let g=r.index+r[0].length-9;for(;g>d&&(e[g-1]===10||e[g-1]===13||e[g-1]===32||e[g-1]===9);)g--;const y=e.subarray(d,g);if(/FlateDecode/.test(c)){const T=Ds(y);T&&a.push(de(T))}else a.push(de(y))}const o=a.join(`
`),i=[];for(const u of o.matchAll(/\(((?:\\.|[^()\\])*)\)\s*Tj|<([0-9A-Fa-f\s]+)>\s*Tj/g)){const c=u[1]!==void 0?Kt(u[1]):sn(u[2]);c.trim()&&i.push(c)}for(const u of o.matchAll(/\[((?:\\.|[^\]])*)\]\s*TJ/g)){let c="";for(const p of u[1].matchAll(/\(((?:\\.|[^()\\])*)\)|<([0-9A-Fa-f\s]+)>/g))c+=p[1]!==void 0?Kt(p[1]):sn(p[2]);c.trim()&&i.push(c)}for(const u of o.matchAll(/(?:^|[\r\n])\s*'((?:\\.|[^'\\])*)'|"((?:\\.|[^"\\])*)"/g)){const c=u[1]!==void 0?Kt(u[1]):Kt(u[2]);c.trim()&&i.push(c)}const l=Os(i.join(`
`).replace(/[\r\n]{3,}/g,`

`).trim());if(!l)throw new Error("这份 PDF 里没有可提取的文字（多半是扫描件），请截图让我识别，或转成 Word / 文本再导入");return l}function Os(t){if(!/[\u0080-\u00ff]/.test(t))return t;const e=new Uint8Array(t.length);for(let a=0;a<t.length;a++)e[a]=t.charCodeAt(a)&255;const n=new TextDecoder("utf-8").decode(e);return/[\u4e00-\u9fff]/.test(n)?n:t}function on(t){const e=ja(new Uint8Array(t)),n=e["word/document.xml"];if(!n)throw new Error("这个 docx 里没有正文，另存为 .docx 再试一次");const a=e["word/_rels/document.xml.rels"],s=new Map;if(a){const i=Ye(a);for(const l of i.matchAll(/<Relationship\b[^>]*>/g)){const u=l[0],c=/\bId="([^"]+)"/.exec(u)?.[1],p=/\bTarget="([^"]+)"/.exec(u)?.[1],d=/\bType="([^"]+)"/.exec(u)?.[1]??"";if(!c||!p||!/image/i.test(d))continue;const f=p.startsWith("/")?p.slice(1):`word/${p.replace(/^\.\//,"")}`,g=e[f];g&&s.set(c,`data:${Ps(f)};base64,${Rs(g)}`)}}return Ye(n).replace(/<a:blip\b[^>]*r:embed="([^"]+)"[^>]*\/?>/g,(i,l)=>{const u=s.get(l);return u?`[[IMG:${u}]]`:""}).replace(/<w:tab\b[^>]*\/>/g,"	").replace(/<w:br\b[^>]*\/>/g,`
`).replace(/<\/w:p>/g,`
`).replace(/<[^>]+>/g,"").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").replace(/\[\[IMG:([^\]]+)\]\]/g,(i,l)=>`
![docx 图片](${l})
`).replace(/\n{3,}/g,`

`).trim()}function Ps(t){const e=t.split(".").pop()?.toLowerCase()??"";return e==="jpg"||e==="jpeg"?"image/jpeg":e==="gif"?"image/gif":e==="bmp"?"image/bmp":e==="webp"?"image/webp":e==="svg"?"image/svg+xml":"image/png"}function Rs(t){let e="";for(let a=0;a<t.length;a+=32768)e+=String.fromCharCode(...t.subarray(a,a+32768));return btoa(e)}function cn(t){return new Promise((e,n)=>{const a=new FileReader;a.onload=()=>e(String(a.result??"")),a.onerror=()=>n(new Error("文件读取失败")),a.readAsText(t,"utf-8")})}function Jt(t){return new Promise((e,n)=>{const a=new FileReader;a.onload=()=>e(a.result),a.onerror=()=>n(new Error("文件读取失败")),a.readAsArrayBuffer(t)})}function ln(t){return new Promise((e,n)=>{const a=new FileReader;a.onload=()=>e(String(a.result??"")),a.onerror=()=>n(new Error("图片读取失败")),a.readAsDataURL(t)})}function Hs(t,e){if(!t.length)return'<p class="muted small">还没解析出题目。可以继续编辑上面的文本，或点「AI 解析」让我读一遍。</p>';const n=t.slice(0,4),a=n.map((o,i)=>{const l=(o.opts??[]).length,u=dn(o),c=(o.q.match(/<img\b/gi)??[]).length,p=o.q.replace(/<img\b[^>]*>/gi," ").replace(/\s+/g," ").trim();return`<li><b>${i+1}.</b> ${$(p).slice(0,90)}${c?`<span class="muted"> · 含 ${c} 张图</span>`:""}${l?`<span class="muted"> · ${l} 个选项</span>`:'<span class="muted"> · 简答</span>'}${u?`<span class="tag-warn">${u}</span>`:""}</li>`}).join(""),s=t.length>n.length?`<li class="muted">…还有 ${t.length-n.length} 道</li>`:"",r=t.map(dn).filter(Boolean).length;return`
    <div class="import-summary">
      <span class="tag tag-ok">识别到 ${t.length} 道题</span>
      ${r?`<span class="tag tag-warn">${r} 道待确认</span>`:""}
      ${e?`<span class="muted small">${$(e)}</span>`:""}
    </div>
    <ul class="import-list">${a}${s}</ul>`}function dn(t){const e=(t.opts??[]).length,n=t.a;return(Array.isArray(n)?n.length>0:n!==""&&n!==null&&n!==void 0)?e===1?"只有 1 个选项":e>=2&&typeof n=="number"&&(n<0||n>=e)?"答案越界":"":"没识别到答案"}function Xt(t,e){return t==="json"?Oe(e):Qt(e)}async function zs(){const t=document.createElement("div");t.className="import",t.innerHTML=`
    <div class="dropzone" data-role="drop">
      <span class="dz-icon">⇪</span>
      <span class="dz-title">把文件拖进来，或点下面选</span>
      <span class="dz-hint">支持 .json / .txt / .md / .csv / .tsv / .docx / .pdf / 图片，可一次选多个；也能直接 Ctrl+V 粘贴截图</span>
      <div class="dz-actions">
        <button type="button" class="dz-btn" data-role="pick-file">📄 选文件</button>
        <button type="button" class="dz-btn" data-role="pick-image">📷 拍照 / 选图</button>
      </div>
      <input type="file" hidden multiple data-role="file"
             accept=".json,.txt,.md,.csv,.tsv,.docx,.pdf">
      <input type="file" hidden multiple data-role="image" accept="image/*">
    </div>
    <div class="import-or"><span>或者直接粘贴文字</span></div>
    <textarea class="textarea import-text" data-role="text" rows="7"
      placeholder="1. 普通硅酸盐水泥的初凝时间不得早于？&#10;A. 45min&#10;B. 60min&#10;C. 90min&#10;D. 30min&#10;答案：A&#10;章节：建筑材料"></textarea>
    <div class="import-preview" data-role="preview"></div>`;const e=t.querySelector('[data-role="drop"]'),n=t.querySelector('[data-role="file"]'),a=t.querySelector('[data-role="image"]'),s=t.querySelector('[data-role="text"]'),r=t.querySelector('[data-role="preview"]');let o=[],i="",l="",u=!1;const c=()=>{r.innerHTML=Hs(o,l||(i?"图片将由 AI 识别":""));const v=document.querySelector('[data-idx="1"]');v&&(v.textContent=o.length?`导入 ${o.length} 道题`:"AI 解析并导入")},p=(v,w,x)=>{s.value=v,o=Xt(w,v),l=x,c()},d=async()=>{const v=s.value.trim();if(!v&&!i)return[];b.info(i?"AI 正在识别图片…":"AI 正在解析文字…");const w=await j.ai.extract({...v?{prompt:v}:{},...i?{imageBase64:i}:{}});return Qt(w.result??"")},f=async v=>{const w=an(v);try{if(w==="image"){i=await ln(v),o=[],l=`${v.name}（${Math.round(v.size/1024)}KB，AI 识别）`,c();try{o=await d(),o.length||b.error("这张图没读出题目，换张更清晰的试试")}catch(k){b.error(k instanceof L?k.message:"AI 识别失败")}c();return}if(w==="docx"){const k=await Jt(v);p(on(k),"docx",v.name);return}if(w==="pdf"){const k=await Jt(v);p(rn(k),"text",v.name);return}if(w==="unknown"){b.error("这种文件识别不了，换成 txt / json / docx / pdf / 图片试试");return}const x=await cn(v);p(x,w,v.name)}catch(x){b.error(x instanceof Error?x.message:"文件解析失败")}},g=async v=>{if(!v.length)return;if(v.length===1){await f(v[0]);return}const w=[],x=[];for(const k of v)try{const M=an(k);if(M==="image"){const W=await ln(k),it=await j.ai.extract({imageBase64:W});w.push(...Qt(it.result??"")),x.push(k.name);continue}if(M==="docx"){w.push(...Xt("docx",on(await Jt(k)))),x.push(k.name);continue}if(M==="pdf"){w.push(...Xt("text",rn(await Jt(k)))),x.push(k.name);continue}if(M==="unknown"){b.error(`${k.name}：这种文件识别不了，先跳过`);continue}w.push(...Xt(M,await cn(k))),x.push(k.name)}catch(M){b.error(`${k.name} 没读出来：${M instanceof Error?M.message:"格式不对"}`)}o=w,i="",l=`${v.length} 个文件（${x.join("、")}）`,s.value="",c()};n.addEventListener("change",()=>{g([...n.files??[]])}),a.addEventListener("change",()=>{g([...a.files??[]])}),t.querySelector('[data-role="pick-file"]').addEventListener("click",v=>{v.stopPropagation(),n.click()}),t.querySelector('[data-role="pick-image"]').addEventListener("click",v=>{v.stopPropagation(),a.click()}),e.addEventListener("click",v=>{v.target.closest(".dz-btn")||n.click()});for(const v of["dragenter","dragover"])e.addEventListener(v,w=>{w.preventDefault(),e.classList.add("is-over")});for(const v of["dragleave","drop"])e.addEventListener(v,w=>{w.preventDefault(),e.classList.remove("is-over")});e.addEventListener("drop",v=>{const w=[...v.dataTransfer?.files??[]];g(w)}),s.addEventListener("paste",v=>{const x=[...v.clipboardData?.items??[]].find(M=>M.kind==="file"&&M.type.startsWith("image/"));if(!x)return;const k=x.getAsFile();k&&(v.preventDefault(),f(k))});let y=0;if(s.addEventListener("input",()=>{window.clearTimeout(y),y=window.setTimeout(()=>{o=Qt(s.value),i="",l="",c()},280)}),!(!await C({title:"导入题库",body:t,actions:[{label:"取消",value:!1},{label:"导入",value:!0,variant:"primary"}],onMount:()=>c()})||u))try{const v=o.length?o:await d();if(!v.length){b.error("没解析出题目，检查一下格式，或换张更清晰的图");return}u=!0;const w=await j.questions.add(v);H("bank"),nt(!0),b.ok(`已导入 ${w.added??v.length} 道题`)}catch(v){b.error(v instanceof L?v.message:"导入失败")}}const xe="#0a0c0f",dt="#8b9099",Bs="#ffffff",Ot="#1440ff";function Pe(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Re(t,e,n,a){const s=a?`<text x="${t/2}" y="${e-12}" text-anchor="middle" font-size="12.5" fill="${dt}" stroke="none">${Pe(a)}</text>`:"";return`<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${e}" viewBox="0 0 ${t} ${e}" fill="none">
  <rect width="${t}" height="${e}" fill="${Bs}"/>
  <g stroke="${xe}" stroke-width="1.6" stroke-linecap="square" color="${xe}" font-family="system-ui,-apple-system,'Segoe UI',sans-serif">
  ${n}
  ${s}
  </g>
</svg>`}function Us(t){const n=t.caption?210:186,a=Number(t.span)>0?Number(t.span):6,s=Number(t.value)>0?Number(t.value):20,r=44,o=316,i=96,l=(r+o)/2,u=t.load==="point"?"kN":"kN/m",c=t.load==="point"?`P = ${s} ${u}`:`q = ${s} ${u}`,p=[];if(t.load==="point")p.push(`<path d="M${l} 44 V${i-6}"/><path d="M${l-5} ${i-14} L${l} ${i-4} L${l+5} ${i-14}"/>`);else{for(let d=0;d<=8;d+=1){const f=r+(o-r)*d/8;p.push(`<path d="M${f} 56 V${i-10}"/><path d="M${f-4} ${i-18} L${f} ${i-9} L${f+4} ${i-18}"/>`)}p.push(`<path d="M${r} 56 H${o}"/>`)}return Re(360,n,`${p.join("")}
  <path d="M${r} ${i} H${o}"/>
  <path d="M${r} ${i} l-9 15 h18 z"/>
  <path d="M${o} ${i} l-9 15 h18 z">
  </path>
  <path d="M${r} ${i+15} H${o}" stroke="${dt}" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="${l}" y="46" text-anchor="middle" font-size="12" fill="${Ot}" stroke="none">${Pe(c)}</text>
  <text x="${l}" y="${i+34}" text-anchor="middle" font-size="12" fill="${dt}" stroke="none">L = ${a} m</text>`,t.caption)}function Fs(t){const n=t.caption?220:196,a=Number(t.width)>0?Number(t.width):300,s=Number(t.height)>0?Number(t.height):500,r=132,o=92,i=(300-r)/2,l=62;return Re(300,n,`<text x="${300/2}" y="40" text-anchor="middle" font-size="12" fill="${Ot}" stroke="none">截面示意图（单位 mm）</text>
  <rect x="${i}" y="${l}" width="${r}" height="${o}"/>
  <path d="M${i-12} ${l} H${i-12} V${l+o} H${i-12}" stroke="${dt}" stroke-width="1"/>
  <text x="${i-18}" y="${l+o/2}" text-anchor="middle" font-size="11" fill="${dt}" stroke="none" transform="rotate(-90 ${i-18} ${l+o/2})">h = ${s}</text>
  <text x="${300/2}" y="${l+o+22}" text-anchor="middle" font-size="11" fill="${dt}" stroke="none">b = ${a}</text>`,t.caption)}function Ws(t){const e=(t.steps??[]).filter(c=>c&&c.name).slice(0,6),n=360,s=74+Math.max(1,e.length)*30+(t.caption?22:6),r=Math.max(1,...e.map(c=>Number(c.start)+Number(c.duration))),o=92,i=n-24,l=(i-o)/r,u=e.map((c,p)=>{const d=62+p*30,f=o+Number(c.start)*l,g=Math.max(6,Number(c.duration)*l);return`<text x="${o-10}" y="${d+11}" text-anchor="end" font-size="11" fill="${xe}" stroke="none">${Pe(c.name)}</text>
  <rect x="${f}" y="${d}" width="${g}" height="14" fill="${Ot}" opacity="0.12" stroke="${Ot}" stroke-width="1"/>
  <text x="${f+g/2}" y="${d+11}" text-anchor="middle" font-size="10" fill="${Ot}" stroke="none">${c.duration}</text>`}).join(`
  `);return Re(n,s,`<text x="${o}" y="38" font-size="11" fill="${dt}" stroke="none">施工进度（天）→</text>
  <path d="M${o} 48 H${i}" stroke="${dt}" stroke-width="1"/>
  ${u}`,t.caption)}function Gs(t){if(!t||!t.kind)return"";let e="";return t.kind==="beam"?e=Us(t):t.kind==="section"?e=Fs(t):t.kind==="flow"&&(e=Ws(t)),e?`data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}`:""}function Ks(t){if(!t||typeof t!="object")return null;const e=t,n=String(e.kind??e.type??"").toLowerCase();if(n!=="beam"&&n!=="section"&&n!=="flow")return null;const a=o=>{const i=Number(o);return Number.isFinite(i)&&i>0?i:void 0},s=String(e.load??"").toLowerCase(),r=Array.isArray(e.steps)?e.steps.map(o=>({name:String(o.name??o.title??""),start:Number(o.start??0),duration:Number(o.duration??0)})).filter(o=>o.duration>0):void 0;return{kind:n,caption:typeof e.caption=="string"?e.caption.slice(0,40):void 0,span:a(e.span),load:s==="point"?"point":s==="uniform"?"uniform":void 0,value:a(e.value),width:a(e.width),height:a(e.height),steps:r}}const Js=[10,20,50,100,200,500,1e3],un=20,Xs=1e3,pn=t=>new Promise(e=>setTimeout(e,t));function fn(t){return N(t).replace(/^【[^】]*】/,"").replace(/[\s，。、；：？！,.;:?!'"“”‘’()（）\[\]【】]/g,"").slice(0,40)}async function Ys(){const t=m.bank??[],e=document.createElement("div");if(e.innerHTML=`
    <label class="field">
      <span class="field-label">想要什么题 <span class="muted small">（学科、题型、难度、考点，一句话说清楚）</span></span>
      <textarea class="textarea" data-role="ask" rows="4" placeholder="例如：初级会计的增值税计算题，难度中等
再如：高中生物光合作用的选择题，带解析
又如：英语四级词汇题，50 道四选一"></textarea>
    </label>
    <label class="field" style="margin-top:10px">
      <span class="field-label">数量</span>
      <select class="input" data-role="count">
        ${Js.map(A=>`<option value="${A}"${A===50?" selected":""}>${A} 道</option>`).join("")}
      </select>
    </label>
    <p class="muted small" style="margin:10px 0 0">
      AI 会按你的描述出题，学科、题型、难度都由你说了算；没提到的部分按默认（单选、四选项、基础难度）。
      按每批 ${un} 道分批生成，边生成边去重；生成完你可以先看前 12 道再决定是否入库。
      数量越多越慢（100 道约 1–2 分钟），中途可取消。
    </p>`,!await C({title:"AI 出题",body:e,actions:[{label:"取消",value:!1},{label:"开始生成",value:!0,variant:"primary"}]}))return;const a=e.querySelector('[data-role="ask"]')?.value.trim()??"";if(!a){b.error("先描述一下你想要什么题");return}const s=Math.min(Xs,Math.max(1,Number(e.querySelector('[data-role="count"]')?.value)||20)),r=document.createElement("div");r.innerHTML=`
    <div class="gen-progress">
      <div class="gen-bar"><i data-role="bar" style="width:0%"></i></div>
      <div class="row" style="justify-content:space-between;margin-top:8px">
        <span class="muted small" data-role="line">准备中…</span>
        <span class="muted small" data-role="pct">0%</span>
      </div>
    </div>
    <div class="import-list gen-scroll" data-role="feed" style="margin-top:12px"></div>`;const o=()=>r.querySelector('[data-role="bar"]'),i=()=>r.querySelector('[data-role="line"]'),l=()=>r.querySelector('[data-role="pct"]'),u=()=>r.querySelector('[data-role="feed"]');let c=!1,p="";const d=(A,_,X="")=>{const wt=Math.min(100,Math.round(A/Math.max(1,_)*100));o().style.width=`${wt}%`,l().textContent=`${wt}%`,i().textContent=`已生成 ${A} / ${_} 道${X?` · ${X}`:""}`},f=A=>{const _=document.createElement("div");_.className="import-item gen-item";const X=N(A.q).replace(/\s+/g," ").slice(0,56);for(_.innerHTML=`<div class="gen-row"><span class="gen-text">${$(X)}</span></div>`,u().prepend(_);u().childElementCount>12;)u().lastElementChild?.remove()};C({title:"正在生成",body:r,dismissible:!1,onMount:A=>{const _=document.createElement("button");_.className="btn btn-block",_.textContent="取消生成",_.addEventListener("click",()=>{c=!0,_.textContent="正在停止…"}),A.append(_)},actions:[]});const g=new Set(t.map(A=>fn(A.q??""))),y=[];let T=0,v=0,w=0,x=0,k=0;const M=2,W=async A=>{if(c||y.length>=s)return;const _=Math.min(un,s-y.length),X=[...y.slice(-6),...t.slice(0,6)].map(z=>`· ${N(z.q).slice(0,40)}`),wt=[`出题需求：${a}`,`本批数量：${_} 道`,A?`这是第 ${A+1} 批，请换一批考点，不要重复前面出过的题。`:"",X.length?`不要与这些题相同或近似：
${X.join(`
`)}`:""].filter(Boolean).join(`
`);let Mt=[];try{const z=await j.ai.generate(wt);Mt=Oe(z.result??""),w=0}catch(z){w+=1;const xt=z instanceof L?z.message:"网络异常";p=xt,/次数|配额|429/.test(xt)&&(c=!0);return}if(!Mt.length){w+=1,w>=3&&(p="模型没有返回可用题目，先停在这里");return}const xa=y.length;for(const z of Mt){if(y.length>=s)break;const xt=fn(z.q);if(!xt||g.has(xt)){v+=1;continue}g.add(xt);const Ke=Ks(z.figure),Je=Gs(Ke);if(Je){T+=1;const ka=(Ke?.caption??"示意图").replace(/"/g,"");y.push({...z,q:`${z.q}
<img src="${Je}" alt="${ka}">`})}else y.push(z);f(z)}x=y.length>xa?0:x+1,x>=3&&(c=!0,p="模型开始重复出同一批题，先停在这里"),d(y.length,s,v?`去重 ${v} 道`:"")},it=async()=>{for(;!c&&y.length<s;){const A=k;k+=1,await W(A),await pn(60)}};if(await Promise.all(Array.from({length:M},()=>it())),ne(),await pn(180),!y.length){b.error(p||"一道题也没生成出来，换个提示再试");return}const ft=document.createElement("div");if(ft.innerHTML=`
    <div class="muted small" style="margin-bottom:8px">
      共 ${y.length} 道${T?`（${T} 道带示意图）`:""}${v?`，自动去重 ${v} 道`:""}${p?` · 提前结束：${$(p)}`:""}，确认后写入题库（科目由 AI 按题目内容归类）
    </div>
    <div class="import-list gen-scroll">
      ${y.slice(0,12).map((A,_)=>{const X=/<img\b[^>]*src="([^"]+)"/i.exec(String(A.q??"")),wt=X?`<img class="gen-thumb" src="${X[1]}" alt="示意图">`:"",Mt=N(A.q).replace(/\s+/g," ").slice(0,64);return`<div class="import-item gen-item"><div class="gen-row">${wt}<span class="gen-text"><b>${_+1}.</b> ${$(Mt)}${Array.isArray(A.opts)&&A.opts.length?` <span class="muted">· ${A.opts.length} 选项</span>`:""}</span></div></div>`}).join("")}
      ${y.length>12?`<div class="muted small" style="padding:8px 2px">还有 ${y.length-12} 道未展示…</div>`:""}
    </div>`,!await C({title:"确认导入",body:ft,actions:[{label:"不要了",value:!1},{label:`导入 ${y.length} 道`,value:!0,variant:"primary"}]}))return;const yt=y.map(A=>({...A,subject:A.subject||"默认题库",chapter:A.chapter||""}));let $t=0;try{for(let A=0;A<yt.length;A+=20){const _=yt.slice(A,A+20);await j.questions.add(_),$t+=_.length,b.info(`已写入 ${$t} / ${yt.length} 道`)}H("bank"),nt(!0),b.ok(`已导入 ${$t} 道题`)}catch(A){b.error(A instanceof L?A.message:`导入中断，已写入 ${$t} 道`),H("bank")}}const Vs=`
  @page { size: A4; margin: 18mm 16mm 16mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    color: #111;
    background: #fff;
    font: 15px/1.75 "Songti SC", "SimSun", "Noto Serif SC", serif;
  }
  .sheet-head { border-bottom: 2px solid #111; padding-bottom: 10px; margin-bottom: 22px; }
  .sheet-kicker { font: 600 10px/1.4 system-ui, sans-serif; letter-spacing: .22em; color: #555; text-transform: uppercase; }
  .sheet-title { font-size: 26px; font-weight: 700; margin: 6px 0 4px; letter-spacing: .02em; }
  .sheet-meta { font: 12px/1.6 system-ui, sans-serif; color: #666; }
  .q { margin: 0 0 20px; page-break-inside: avoid; }
  .q-no { font: 600 12px/1 system-ui, sans-serif; color: #888; letter-spacing: .1em; margin-bottom: 6px; }
  .q-body { font-size: 15px; }
  .q-body img { max-width: 100%; max-height: 260px; object-fit: contain; display: block; margin: 8px 0; }
  .q-opts { margin: 8px 0 0; padding: 0; list-style: none; }
  .q-opts li { margin: 3px 0 3px 4px; }
  .q-opts .k { display: inline-block; width: 1.6em; color: #111; font-weight: 600; }
  .q-tag { font: 500 10px/1 system-ui, sans-serif; color: #666; letter-spacing: .08em; }
  .answer-key { page-break-before: always; }
  .answer-key h2 { font-size: 18px; border-bottom: 1px solid #111; padding-bottom: 8px; margin: 0 0 14px; }
  .answer-key li { margin: 4px 0; font-size: 13px; }
  .answer-key .k { display: inline-block; width: 3em; color: #888; }
  .tips { margin-top: 26px; font: 11px/1.6 system-ui, sans-serif; color: #999; }
  mark.hl { background: #ffe58a; }
`;function Ct(t){return String(t??"").replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]??e)}function mn(t,e={}){if(!t.length){b.info("没有可导出的题目");return}const n=e.title||"练习试卷",a=new Date().toLocaleDateString("zh-CN"),s=e.answers!==!1,r=t.map((u,c)=>{const p=J(u),d=(u.opts??[]).map((f,g)=>{const y=f.replace(/^\s*[A-Ha-h]\s*[.、．)：:]\s*/,"");return`<li><span class="k">${String.fromCharCode(65+g)}</span>${O(y)}</li>`}).join("");return`<article class="q">
        <div class="q-no">${String(c+1).padStart(2,"0")} · ${vt[p]}${u.chapter?` · ${Ct(u.chapter)}`:""}</div>
        <div class="q-body">${O(u.q)}</div>
        ${d?`<ul class="q-opts">${d}</ul>`:'<p class="q-tag">（简答题，请在答题纸上作答）</p>'}
      </article>`}).join(""),o=s?`<section class="answer-key">
        <h2>参考答案</h2>
        <ol>${t.map((u,c)=>`<li><span class="k">${String(c+1).padStart(2,"0")}</span>${Ct(K(u.a,u.opts??[]))}</li>`).join("")}</ol>
      </section>`:"",i=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<title>${Ct(n)} · ${a}</title>
<style>${Vs}</style></head>
<body>
  <header class="sheet-head">
    <div class="sheet-kicker">基准 DATUM / Practice Sheet</div>
    <h1 class="sheet-title">${Ct(n)}</h1>
    <div class="sheet-meta">${a} · 共 ${t.length} 题${e.subtitle?" · "+Ct(e.subtitle):""} · 姓名 __________ 得分 ______</div>
  </header>
  ${r}
  ${o}
  <p class="tips">由「基准」导出 · 打印对话框里选择「另存为 PDF」即可保存。</p>
</body></html>`,l=window.open("","_blank");if(!l){b.error("浏览器拦住了新窗口，请允许弹出窗口后重试");return}l.document.open(),l.document.write(i),l.document.close(),l.focus(),b.ok(`已生成 ${t.length} 题的打印版，在打印里选「另存为 PDF」`)}const Xn=914400,Qs=6.4*Xn,Zs=4.2*Xn,tr=t=>t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");function Yn(t,e={}){return`<w:r><w:rPr>${['<w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="宋体"/>',e.bold?"<w:b/>":"",e.italic?"<w:i/>":"",`<w:sz w:val="${e.size??21}"/><w:szCs w:val="${e.size??21}"/>`,e.color?`<w:color w:val="${e.color}"/>`:""].join("")}</w:rPr><w:t xml:space="preserve">${tr(t)}</w:t></w:r>`}function Z(t,e={}){const n=e.before||e.after?`<w:spacing w:before="${e.before??0}" w:after="${e.after??0}"/>`:"",a=e.indent||e.hanging?`<w:ind w:left="${e.indent??0}" w:hanging="${e.hanging??0}"/>`:"";return`<w:p><w:pPr>${n}${a}</w:pPr>${t?Yn(t,e):""}</w:p>`}function er(t,e,n,a){return`<w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="${Math.round(n)}" cy="${Math.round(a)}"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="${e}" name="Picture ${e}"/><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="${e}" name="image${e}.png"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="${t}"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${Math.round(n)}" cy="${Math.round(a)}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>`}function nr(t){return new Promise(e=>{const n=new Image;n.onload=()=>e({w:n.naturalWidth||640,h:n.naturalHeight||480}),n.onerror=()=>e(null),n.src=t})}function ar(t){const e=/^data:image\/([a-zA-Z+]+);base64,(.+)$/.exec(t);if(!e)return null;try{const n=atob(e[2]),a=new Uint8Array(n.length);for(let r=0;r<n.length;r+=1)a[r]=n.charCodeAt(r);const s=e[1].toLowerCase()==="jpeg"?"jpeg":e[1].toLowerCase();return{bytes:a,ext:s}}catch{return null}}function sr(t){const e=new DOMParser().parseFromString(`<div>${t}</div>`,"text/html"),n=[],a=s=>{if(s.nodeType===Node.TEXT_NODE){const o=s.textContent??"";o.trim()&&n.push({kind:"text",value:o.replace(/\s+/g," ")});return}if(s.nodeType!==Node.ELEMENT_NODE)return;const r=s;if(r.tagName==="IMG"){n.push({kind:"img",value:r.getAttribute("src")??""});return}if(r.tagName==="BR"){n.push({kind:"br",value:""});return}r.childNodes.forEach(a)};return e.body.firstElementChild?.childNodes.forEach(a),n}async function rr(t,e){const n=[],a=[];let s=0;n.push(Z(e.title??"题库练习卷",{size:32,bold:!0,after:80}));const r=[e.subtitle??"",`${t.length} 题`,"姓名 ________","得分 ________"].filter(Boolean).join("　　");n.push(Z(r,{size:18,color:"666666",after:200}));for(let d=0;d<t.length;d+=1){const f=t[d],g=J(f),y=String(d+1).padStart(2,"0");n.push(Z(`${y}　${vt[g]}${f.chapter?"　·　"+f.chapter:""}`,{size:18,bold:!0,color:"1440FF",before:200,after:60}));const T=sr(f.q);let v="";const w=()=>{v.trim()&&n.push(Z(v.trim(),{after:60})),v=""};for(const x of T)if(x.kind==="text")v+=x.value;else if(x.kind==="br")w();else{w();const k=ar(x.value);if(!k)continue;const W=await nr(x.value)??{w:640,h:480};let it=W.w*9525,ft=W.h*9525;const re=Math.min(Qs/it,Zs/ft,1);it*=re,ft*=re,s+=1;const yt=`rId${100+s}`,$t=`image${s}.${k.ext}`;a.push({relId:yt,name:$t,bytes:k.bytes,cx:it,cy:ft,id:s}),n.push(er(yt,s,it,ft))}if(w(),Array.isArray(f.opts)&&f.opts.length)f.opts.forEach((x,k)=>{const M=String.fromCharCode(65+k),W=String(x).replace(/^\s*[A-Ha-h]\s*[.、．)：:]\s*/,"");n.push(Z(`${M}. ${W}`,{size:20,hanging:280,indent:280,after:20}))});else if(g==="blank")n.push(Z("答：________________________________",{after:40}));else if(g==="essay"){for(let x=0;x<3;x+=1)n.push(Z("　",{after:60}));n.push(Z("（请在答题纸上作答）",{size:18,color:"999999",after:40}))}}e.withAnswers!==!1&&(n.push(`<w:p><w:pPr><w:pageBreakBefore/></w:pPr>${Yn("参考答案",{size:28,bold:!0})}</w:p>`),t.forEach((d,f)=>{const g=String(f+1).padStart(2,"0");n.push(Z(`${g}　${K(d.a,d.opts)||"（无）"}`,{size:20,after:40}))}));const o=`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"><w:body>${n.join("")}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1134" w:header="851" w:footer="992" w:gutter="0"/></w:sectPr></w:body></w:document>`,i='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Default Extension="jpeg" ContentType="image/jpeg"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',l='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',u='<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'+a.map(d=>`<Relationship Id="${d.relId}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/${d.name}"/>`).join("")+"</Relationships>",c={"[Content_Types].xml":Ft(i),"_rels/.rels":Ft(l),"word/document.xml":Ft(o),"word/_rels/document.xml.rels":Ft(u)};for(const d of a)c[`word/media/${d.name}`]=d.bytes;const p=Ma(c,{level:6});return new Blob([p],{type:"application/vnd.openxmlformats-officedocument.wordprocessingml.document"})}async function gn(t,e={}){if(!t.length){b.error("没有可导出的题目");return}try{const n=await rr(t,e),a=URL.createObjectURL(n),s=document.createElement("a"),r=new Date().toISOString().slice(0,10);s.href=a,s.download=`${(e.title??"题库试卷").replace(/[\\/:*?"<>|]/g,"-")}-${r}.docx`,document.body.appendChild(s),s.click(),s.remove(),setTimeout(()=>URL.revokeObjectURL(a),4e3),b.ok(`已导出 ${t.length} 题的 Word 文档`)}catch(n){b.error(n instanceof Error?`导出失败：${n.message}`:"导出失败")}}function or(t){const e=t.replace(/```json/gi,"```").trim(),n=/```([\s\S]*?)```/.exec(e)?.[1]??e,a=n.indexOf("{"),s=n.lastIndexOf("}");return a===-1||s<=a?"{}":n.slice(a,s+1)}const lt=20,h={search:"",subject:"all",type:"all",edit:!1,page:0,selected:new Set};function Vn(){h.search="",h.subject="all",h.type="all",h.edit=!1,h.page=0,h.selected.clear()}function G(){return m.bank??[]}function ir(){return["all",...Array.from(new Set(G().map(t=>t.subject||"默认题库")))]}function It(){const t=h.search.trim().toLowerCase();return G().filter(e=>h.subject!=="all"&&(e.subject||"默认题库")!==h.subject||h.type!=="all"&&J(e)!==h.type?!1:t?N(e.q).toLowerCase().includes(t)||e.opts.some(n=>N(n).toLowerCase().includes(t)):!0)}function Qn(t){return typeof t.a=="string"?"简答":(Array.isArray(t.a)?t.a:[t.a]).map(n=>String.fromCharCode(65+n)).join(" / ")}function cr(){const t=It(),e=Math.max(1,Math.ceil(t.length/lt));h.page>e-1&&(h.page=e-1),h.page<0&&(h.page=0);const n=t.slice(h.page*lt,h.page*lt+lt),a=new Map;G().forEach(c=>{const p=c.subject||"默认题库";a.set(p,(a.get(p)??0)+1)});const s=ir().map(c=>`<button class="chip" data-act="subject" data-subject="${$(c)}" aria-pressed="${h.subject===c}">
          ${c==="all"?"全部":$(c)} <span class="chip-n">${c==="all"?G().length:a.get(c)??0}</span>
        </button>`).join(""),r=G().filter(c=>h.subject==="all"||(c.subject||"默认题库")===h.subject),o={single:0,multi:0,judge:0,blank:0,essay:0};r.forEach(c=>{o[J(c)]+=1});const i=[["all","全部",r.length],["single","单选",o.single],["multi","多选",o.multi],["judge","判断",o.judge],["blank","填空",o.blank],["essay","简答",o.essay]].filter(([c,,p])=>c==="all"||p>0).map(([c,p,d])=>`<button class="chip" data-act="type" data-type="${c}" aria-pressed="${h.type===c}">${p} <span class="chip-n">${d}</span></button>`).join(""),l=n.map((c,p)=>{const d=J(c),f=String(h.page*lt+p+1).padStart(2,"0");return`<tr class="q-row ${h.edit?"selectable":"is-clickable"}" data-id="${c.id}" ${h.edit?"":'data-act="peek"'}>
        <td class="c-no">${h.edit?`<button class="checkbox" data-act="select" data-id="${c.id}" aria-pressed="${h.selected.has(c.id)}">✓</button>`:f}</td>
        <td class="c-q">
          <div class="q-cell">${Gn(O(c.q),h.search)}</div>
          ${c.opts.length?`<div class="q-sub">${c.opts.length} 个选项</div>`:""}
        </td>
        <td class="c-type"><span class="tag tag-type">${vt[d]}</span></td>
        <td class="c-chapter muted">${$(c.chapter||"—")}</td>
        <td class="c-ans"><span class="tag tag-ok">${$(Qn(c))}</span></td>
        <td class="c-act"><button class="icon-btn sm" data-act="edit" data-id="${c.id}" aria-label="编辑">✎</button></td>
      </tr>`}).join(""),u=m.loading.bank&&!m.bank?`<div class="list">${Array.from({length:5}).map(()=>'<div class="item"><div class="skeleton sk-line w80"></div></div>').join("")}</div>`:t.length?`<div class="table-wrap">
          <table class="q-table">
            <thead><tr>
              <th class="c-no">NO</th><th class="c-q">题干</th><th class="c-type">题型</th>
              <th class="c-chapter">章节</th><th class="c-ans">答案</th><th class="c-act"></th>
            </tr></thead>
            <tbody>${l}</tbody>
          </table>
        </div>
        ${e>1?`<div class="pager">
                 <button class="btn btn-sm" data-act="page-prev" ${h.page===0?"disabled":""}>← 上一页</button>
                 <span class="pager-info">${h.page+1} / ${e} 页 · 共 ${t.length} 题</span>
                 <button class="btn btn-sm" data-act="page-next" ${h.page>=e-1?"disabled":""}>下一页 →</button>
               </div>`:`<p class="muted small table-count">共 ${t.length} 题</p>`}`:`<div class="empty"><div class="empty-ico">▤</div><div class="empty-title">${h.search?"没有匹配的题目":"题库还是空的"}</div><div class="empty-desc">${h.search?"换个关键词试试":"点右上角「⇪」导入 JSON / TXT / Word / 图片，或点「＋」手写"}</div></div>`;return`
    <h1 class="page-title">题库</h1>
    <div class="search-box">
      <span class="ico">⌕</span>
      <input type="search" placeholder="搜索题干或选项（/ 聚焦）" data-role="search" value="${$(h.search)}" enterkeyhint="search">
    </div>
    <div class="tool-row">
      <button class="tool-btn" data-act="import" title="导入题库">⇪<span>导入</span></button>
      <button class="tool-btn" data-act="generate" title="AI 出题">✦<span>出题</span></button>
      <button class="tool-btn" data-act="add" title="添加题目">＋<span>新建</span></button>
      <button class="tool-btn" data-act="print" title="导出试卷（打印 / 存 PDF）">⎙<span>试卷</span></button>
      <button class="tool-btn" data-act="docx" title="导出 Word（.docx）">⤓<span>Word</span></button>
      <button class="tool-btn" data-act="toggle-edit" title="批量管理">${h.edit?"✓":"☰"}<span>批量</span></button>
    </div>
    <div class="chips">${s}</div>
    <div class="chips chips-type">${i}</div>
    ${h.edit?`<div class="row between" style="margin-bottom:12px;flex-wrap:wrap;gap:8px">
        <div class="btn-row" style="gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm btn-ghost" data-act="select-all">全选本页</button>
          <button class="btn btn-sm btn-ghost" data-act="select-filtered">全选筛选（${t.length} 题）</button>
          ${h.subject!=="all"?`<button class="btn btn-sm btn-danger" data-act="delete-subject">删除本学科全部（${r.length} 题）</button>`:""}
        </div>
        <div class="btn-row" style="gap:8px;flex-wrap:wrap">
          <span class="muted small" style="align-self:center">已选 ${h.selected.size} 题</span>
          <button class="btn btn-sm" data-act="export" ${h.selected.size?"":"disabled"}>导出 JSON</button>
          <button class="btn btn-sm" data-act="print-selected" ${h.selected.size?"":"disabled"}>导出试卷</button>
          <button class="btn btn-sm" data-act="docx-selected" ${h.selected.size?"":"disabled"}>导出 Word</button>
          <button class="btn btn-sm btn-danger" data-act="delete-selected" ${h.selected.size?"":"disabled"}>删除选中</button>
        </div>
      </div>`:""}
    ${u}`}async function ke(t){const e=!t,n={editor:null},a=document.createElement("div");if(a.innerHTML=`
    <label class="field">
      <span class="field-label">题干</span>
      <div data-role="q-host"></div>
    </label>
    <div class="row" style="gap:8px;margin-top:-8px;flex-wrap:wrap">
      <span class="muted small">粗体 / 上下标 / 列表 / ∑ 公式 / ▣ 图片（自动压缩内联）</span>
    </div>
    <label class="field">
      <span class="field-label">选项（每行一个，留空表示简答题）</span>
      <textarea class="textarea" data-role="opts" placeholder="A. 选项一&#10;B. 选项二">${$((t?.opts??[]).join(`
`))}</textarea>
    </label>
    <label class="field">
      <span class="field-label">题型 <span class="muted small">（自动识别不准时手动指定）</span></span>
      <select class="input" data-role="type">
        ${ys.map(d=>`<option value="${d.value}"${(t?.type??"")===d.value?" selected":""}>${d.label}</option>`).join("")}
      </select>
    </label>
    <label class="field">
      <span class="field-label">答案（单选 A；多选 A,B；简答直接写文字）</span>
      <input class="input" data-role="a" value="${$(t?typeof t.a=="string"?t.a:Qn(t):"")}" placeholder="A">
    </label>
    <div class="row" style="gap:10px">
      <label class="field grow">
        <span class="field-label">章节</span>
        <input class="input" data-role="chapter" value="${$(t?.chapter??"")}" placeholder="如 第三章">
      </label>
      <label class="field grow">
        <span class="field-label">题库</span>
        <input class="input" data-role="subject" value="${$(t?.subject??"默认题库")}" placeholder="默认题库">
      </label>
    </div>
    <label class="field">
      <span class="field-label">解析 <span class="muted small">（错题复习时直接看，不用每次问 AI）</span></span>
      <textarea class="textarea" data-role="explain" rows="3" placeholder="为什么选它、其他选项错在哪">${$(t?.explain??"")}</textarea>
    </label>
    <div class="row" style="justify-content:flex-end;gap:8px;margin-top:-4px">
      <button type="button" class="btn btn-ghost btn-sm" data-role="gen-explain">✦ 生成解析</button>
      <button type="button" class="btn btn-ghost btn-sm" data-role="classify">✦ AI 归类</button>
    </div>`,!await C({title:e?"添加题目":"编辑题目",body:a,actions:[{label:"取消",value:!1},{label:e?"添加":"保存",value:!0,variant:"primary"}],onMount:d=>{const f=d.querySelector('[data-role="q-host"]');f&&(n.editor=Es({value:t?.q??"",placeholder:"输入题干；可用工具栏插图、写公式（$…$）",minHeight:110}),f.appendChild(n.editor.el));const g=d.querySelector('[data-role="gen-explain"]');g?.addEventListener("click",async()=>{const T=N(n.editor?.getValue()??"").trim(),v=d.querySelector('[data-role="opts"]')?.value??"",w=d.querySelector('[data-role="a"]')?.value??"";if(!T){b.error("先写题干，AI 才能写解析");return}const x=d.querySelector('[data-role="explain"]'),k=g.textContent??"";g.disabled=!0,g.textContent="生成中…";try{const M=await j.ai.explain(`题目：${T}
选项：${v.split(`
`).join("；")}
正确答案：${w}`);x&&(x.value=(M.result??"").trim()),b.ok("解析已生成，可再手动润色")}catch(M){b.error(M instanceof L?M.message:"生成失败")}finally{g.disabled=!1,g.textContent=k}});const y=d.querySelector('[data-role="classify"]');y&&y.addEventListener("click",async()=>{const T=N(n.editor?.getValue()??"").trim();if(!T){b.error("先写题干，AI 才能判断归类");return}const v=d.querySelector('[data-role="opts"]')?.value??"",w=y.textContent??"";y.disabled=!0,y.textContent="归类中…";try{const x=await j.ai.classify(`题目：${T}
选项：${v.split(`
`).join("；")}`),k=JSON.parse(or(x.result??"{}")),M=d.querySelector('[data-role="subject"]'),W=d.querySelector('[data-role="chapter"]');k.subject&&M&&(M.value=String(k.subject).slice(0,24)),k.chapter&&W&&(W.value=String(k.chapter).slice(0,24)),b.ok("已根据题目填入题库与章节")}catch{b.error("AI 归类失败，可手动填写")}finally{y.disabled=!1,y.textContent=w}})}}))return;const r=d=>a.querySelector(`[data-role="${d}"]`).value,o=(n.editor?.getValue()??"").trim();if(!N(o).trim()&&!/<img/i.test(o)){b.error("题干不能为空");return}const i=r("opts").split(`
`).map(d=>d.replace(/^[A-Za-z][.、)]\s*/,"").trim()).filter(Boolean),l=r("a").trim();let u="";if(i.length){const f=l.toUpperCase().split(/[,，\s/]+/).filter(Boolean).map(g=>g.charCodeAt(0)-65).filter(g=>g>=0&&g<i.length);if(!f.length){b.error("答案请填选项字母，如 A 或 A,B");return}u=f.length===1?f[0]:f}else u=l;const c=a.querySelector('[data-role="type"]'),p={q:o,opts:i,a:u,chapter:r("chapter").trim(),subject:r("subject").trim()||"默认题库",explain:r("explain").trim(),type:c?.value??""};try{if(e)await j.questions.add([p]);else try{await j.questions.update(t.id,p,{baseUpdatedAt:t.updated_at})}catch(d){if(d instanceof L&&d.status===409){if(!await at({title:"这道题在别处被改过",message:"另一台设备保存了这题的更新版本。要用你现在的内容覆盖它吗？",okText:"覆盖",danger:!0}))return;await j.questions.update(t.id,p,{force:!0})}else throw d}H("bank"),nt(!0),b.ok(e?"题目已添加":"题目已保存")}catch(d){b.error(d instanceof L?d.message:"保存失败")}}async function lr(){await zs()}function dr(){const t=G().filter(s=>h.selected.has(s.id)).map(s=>({q:s.q,opts:s.opts,a:s.a,chapter:s.chapter,subject:s.subject,type:s.type,explain:s.explain}));if(!t.length){b.info("先选择要导出的题目");return}const e=new Blob([JSON.stringify(t,null,2)],{type:"application/json"}),n=URL.createObjectURL(e),a=document.createElement("a");a.href=n,a.download=`题库-${t.length}题.json`,a.click(),URL.revokeObjectURL(n),b.ok(`已导出 ${t.length} 题`)}async function ur(){await nt()}async function pr(t,e){switch(t){case"subject":return h.subject=e.dataset.subject??"all",!0;case"toggle-edit":return h.edit=!h.edit,h.selected.clear(),!0;case"select":{const n=Number(e.dataset.id);return h.selected.has(n)?h.selected.delete(n):h.selected.add(n),!0}case"add":return await ke(),!0;case"edit":{const n=G().find(a=>a.id===Number(e.dataset.id));return n&&await ke(n),!0}case"delete-selected":{const n=[...h.selected];if(!n.length||!await at({title:"删除题目",message:`确定删除选中的 ${n.length} 道题？`,danger:!0,okText:"删除"}))return!0;try{await j.questions.remove(n),m.bank=m.bank?.filter(a=>!n.includes(a.id))??null,h.selected.clear(),H("bank"),nt(!0),b.ok(`已删除 ${n.length} 道题`)}catch(a){b.error(a instanceof L?a.message:"删除失败")}return!0}case"delete-subject":{if(h.subject==="all")return!0;const a=G().filter(s=>(s.subject||"默认题库")===h.subject).map(s=>s.id);if(!a.length)return b.info("这个学科下没有题目"),!0;if(!await at({title:"删除本学科全部题目",message:`确定删除「${h.subject}」的全部 ${a.length} 道题？此操作不可恢复。`,danger:!0,okText:"全部删除"}))return!0;try{const s=h.subject;await j.questions.remove(a),m.bank=m.bank?.filter(r=>!a.includes(r.id))??null,h.selected.clear(),h.subject="all",H("bank"),nt(!0),b.ok(`已删除「${s}」的 ${a.length} 道题`)}catch(s){b.error(s instanceof L?s.message:"删除失败")}return!0}case"export":return dr(),!0;case"print":return mn(It(),{title:`题库 · ${h.subject==="all"?"全部":h.subject}`}),!0;case"docx":return await gn(It(),{title:`题库 · ${h.subject==="all"?"全部":h.subject}`,subtitle:"基准"}),!0;case"docx-selected":return await gn(G().filter(n=>h.selected.has(n.id)),{title:"选中题目 · 试卷",subtitle:"基准"}),!0;case"print-selected":return mn(G().filter(n=>h.selected.has(n.id)),{title:"选中题目 · 试卷"}),!0;case"page-prev":return h.page=Math.max(0,h.page-1),!0;case"page-next":return h.page+=1,!0;case"select-all":{const n=It().slice(h.page*lt,h.page*lt+lt),a=n.every(s=>h.selected.has(s.id));return n.forEach(s=>a?h.selected.delete(s.id):h.selected.add(s.id)),!0}case"select-filtered":{const n=It().map(s=>s.id),a=n.length>0&&n.every(s=>h.selected.has(s));return n.forEach(s=>a?h.selected.delete(s):h.selected.add(s)),!0}case"generate":return await Ys(),!0;case"import":return await lr(),!0;case"type":{const n=e.dataset.type;return n&&(h.type=n,h.page=0),!0}case"peek":{const n=Number(e.dataset.id),a=G().find(s=>s.id===n);return a&&await fr(a),!0}case"search":return!0;default:return!1}}async function fr(t){const e=J(t),n=document.createElement("div");n.className="peek",n.innerHTML=`
    <div class="peek-meta">
      <span class="tag tag-type">${vt[e]}</span>
      ${t.subject?`<span class="tag">${$(t.subject)}</span>`:""}
      ${t.chapter?`<span class="tag">${$(t.chapter)}</span>`:""}
    </div>
    <div class="peek-q q-text">${O(t.q)}</div>
    ${t.opts.length?`<ul class="peek-opts">${t.opts.map((s,r)=>`<li class="${(Array.isArray(t.a)?t.a.includes(r):t.a===r)?"is-hit":""}"><b>${String.fromCharCode(65+r)}</b>${O(String(s).replace(/^\s*[A-Ha-h]\s*[.、．)：:]\s*/,""))}</li>`).join("")}</ul>`:""}
    <div class="peek-ans"><span class="muted">答案</span> ${$(K(t.a,t.opts)||"（无）")}</div>`,await C({title:"题目预览",body:n,actions:[{label:"关闭",value:"close"},{label:"编辑这题",value:"edit",variant:"primary"}]})==="edit"&&await ke(t)}function mr(t){return t.dataset.role==="search"?(h.search=t.value,h.page=0,!0):!1}const gr="modulepreload",br=function(t){return"/"+t},bn={},hr=function(e,n,a){let s=Promise.resolve();if(n&&n.length>0){let o=function(u){return Promise.all(u.map(c=>Promise.resolve(c).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),l=i?.nonce||i?.getAttribute("nonce");s=o(n.map(u=>{if(u=br(u),u in bn)return;bn[u]=!0;const c=u.endsWith(".css"),p=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${p}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":gr,c||(d.as="script"),d.crossOrigin="",d.href=u,l&&d.setAttribute("nonce",l),document.head.appendChild(d),c)return new Promise((f,g)=>{d.addEventListener("load",f),d.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(o){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=o,window.dispatchEvent(i),!i.defaultPrevented)throw o}return s.then(o=>{for(const i of o||[])i.status==="rejected"&&r(i.reason);return e().catch(r)})};function Zn(t){return new Promise(e=>window.setTimeout(e,t))}function vr(t,e,n=620,a="%"){const s=performance.now(),r=o=>{const i=Math.min((o-s)/n,1),l=1-Math.pow(1-i,3);t.innerHTML=`${Math.round(e*l)}<span>${a}</span>`,i<1&&requestAnimationFrame(r)};requestAnimationFrame(r)}function Zt(t=12){R.vibration&&navigator.vibrate?.(t)}const ta="oq:log",yr=4e3;function ea(){try{const t=localStorage.getItem(ta),e=t?JSON.parse(t):[];return Array.isArray(e)?e:[]}catch{return[]}}function na(t){try{localStorage.setItem(ta,JSON.stringify(t.slice(-yr)))}catch{}}function $r(t,e){const n=ea();n.push({ts:Date.now(),type:t,ok:e}),na(n)}const wr=t=>String(t).padStart(2,"0");function aa(){const t=ea(),e=new Date().toDateString(),n=new Map,a=new Map;let s=0,r=0,o=0,i=0;for(const f of t){const g=new Date(f.ts);s+=1,f.ok&&(r+=1),g.toDateString()===e&&(o+=1,f.ok&&(i+=1));const y=n.get(f.type)??{n:0,ok:0};y.n+=1,f.ok&&(y.ok+=1),n.set(f.type,y);const T=`${g.getFullYear()}-${g.getMonth()+1}-${wr(g.getDate())}`,v=a.get(T)??{n:0,ok:0,ts:g.setHours(0,0,0,0)};v.n+=1,f.ok&&(v.ok+=1),a.set(T,v)}const l=[...n.entries()].map(([f,g])=>({type:f,n:g.n,ok:g.ok,rate:g.n?g.ok/g.n:0})).sort((f,g)=>g.n-f.n),u=[...a.entries()].sort((f,g)=>f[1].ts-g[1].ts).map(([f,g])=>({label:f.slice(5),n:g.n,ok:g.ok})),c=new Set(t.map(f=>new Date(f.ts).toDateString()));let p=0;const d=new Date;for(c.has(d.toDateString())||d.setDate(d.getDate()-1);c.has(d.toDateString());)p+=1,d.setDate(d.getDate()-1);return{total:s,ok:r,rate:s?r/s:0,today:{n:o,ok:i,rate:o?i/o:0},byType:l,days:u,days7:u.slice(-7),streak:p}}function xr(){na([])}let E=null,Pt=null;function Lt(){return E?E.options.questions[E.idx]??null:null}function ae(t){const e=E;let n=e.records.get(t.id);return n||(n={id:t.id,picked:[],text:"",correct:null,submitted:!1,time:Date.now()},e.records.set(t.id,n)),n}function sa(){const t=E;return t.options.questions.filter(e=>t.records.get(e.id)?.submitted).length}function kr(){const t=E;return t.options.questions.filter(e=>t.records.get(e.id)?.correct===!0).length}function B(t){const e=J(t);return e==="blank"||e==="essay"||e==="calc"||Ia(t.a)}function Sr(t,e){if(B(t))return`
      <div class="essay-box">
        <textarea class="textarea" data-role="essay" placeholder="写下你的答案，可以和标准答案比对着看…" ${e.submitted?"readonly":""}>${$(e.text)}</textarea>
      </div>`;const n=zt(t.a);return`<div class="opts" data-multi="${n.length>1}">${t.opts.map((s,r)=>{let o="";return e.submitted?n.includes(r)?o="correct":e.picked.includes(r)?o="wrong":o="muted":e.picked.includes(r)&&(o="picked"),`<button class="opt" data-act="pick" data-idx="${r}" data-state="${o}" ${e.submitted?"disabled":""}>
        <span class="opt-key">${String.fromCharCode(65+r)}</span>
        <span class="opt-text">${O(s.replace(/^\s*[A-Ha-h]\s*[.、．)：:]\s*/,""))}</span>
      </button>`}).join("")}</div>`}function Ar(t,e){if(!e.submitted)return"";const n=B(t)?String(t.a):K(t.a,t.opts),a=B(t)?N(e.text)||"（空）":K(e.picked.length?e.picked:[],t.opts)||"（未选）";if(B(t)){const i=e.correct===null||e.correct===void 0?`<div class="essay-actions">
          <button class="btn btn-sm btn-primary" data-act="ai-grade" ${E?.busy?"disabled":""}>✦ AI 阅卷</button>
          <button class="btn btn-sm" data-act="mark" data-ok="1">我答对了</button>
          <button class="btn btn-sm" data-act="mark" data-ok="0">没答对</button>
        </div>`:`<div class="essay-actions"><span class="tag ${e.correct?"tag-ok":"tag-bad"}">${e.correct?"已标记：答对":"已标记：答错"}</span></div>`;return`<div class="answer-panel">
      <div class="ai-title">参考答案</div>${$(n)}
      <div class="divider"></div>
      <div class="ai-title" style="color:var(--text-3)">你的作答</div>${$(a)}
      <div class="divider"></div>
      ${i}
    </div>`}const s=(t.explain??"").trim(),r=e.correct===!0?"✅ 回答正确":e.correct===!1?"❌ 回答错误":"📖 正确答案",o=e.correct===void 0||e.correct===null?"":`<br>你的选择：${$(a)}`;return`<div class="answer-panel">
    <div class="ai-title">${r}</div>
    正确答案：${$(K(t.a,t.opts))}
    ${o}
    ${s?`<div class="divider"></div><div class="ai-title" style="color:var(--text-3)">解析</div><div class="explain-body">${O(s)}</div>`:""}
  </div>`}function Er(){const t=E,e=Lt();if(!e)return"";const n=ae(e),a=t.options.questions.length,s=a?Math.round((t.idx+(n.submitted?1:0))/a*100):0,r=!B(e)&&zt(e.a).length>1,o=we(e.id),i=!!Me()[String(e.id)],l=t.options.source==="wrong"&&e.wrongCount?`<span class="tag tag-danger">错 ${e.wrongCount} 次</span>`:"",u=[e.subject,e.chapter].filter(c=>!!c).map(c=>$(c)).join(" · ");return`
    <div class="quiz-top">
      <button class="text-btn" data-act="exit">退出</button>
      <div class="quiz-count">第 ${t.idx+1} 题<em> / ${a}</em></div>
      <div class="header-spacer"></div>
      <button class="text-btn" data-act="nav">答题卡</button>
    </div>
    <div class="quiz-progress"><i style="width:${s}%"></i></div>
    <div class="quiz-body">
      <div class="q-card">
        <div class="q-meta">
          <span class="q-type">${vt[J(e)]}</span>
        </div>
        <div class="q-text"><span class="q-no">第 ${t.idx+1} 题</span>${O(e.q)}</div>
        ${u||l?`<div class="q-sub">${l}${u?`<span>${u}</span>`:""}</div>`:""}
        <div class="q-tools">
          <button class="q-tool" data-act="fav" data-on="${o}">${o?"已收藏":"收藏"}</button>
          <button class="q-tool" data-act="note" data-on="${i}">${i?"有笔记":"笔记"}</button>
          <button class="q-tool" data-act="ai">AI 解析</button>
          ${t.options.source==="wrong"?'<button class="q-tool" data-act="master">已掌握</button>':""}
        </div>
        ${Sr(e,n)}
        ${Ar(e,n)}
      </div>
    </div>
    <div class="quiz-foot">
      <button class="btn" data-act="prev" ${t.idx===0?"disabled":""}>上一题</button>
      ${n.submitted?"":`<button class="btn" data-act="skip">${t.idx===a-1?"结束":"下一题"}</button>`}
      ${n.submitted?`<button class="btn btn-primary grow" data-act="next">${t.idx===a-1?"完成本次":"下一题"}</button>`:`<button class="btn btn-primary grow" data-act="submit">${r||B(e)?"提交答案":"查看答案"}</button>`}
    </div>`}function ra(t,e){const n=e.shuffleOptions?e.questions.map(a=>Da(a)):e.questions;E={options:{...e,questions:n},idx:Math.min(Math.max(e.startIndex??0,0),Math.max(e.questions.length-1,0)),records:new Map,textDraft:"",busy:!1,root:t},U(),Pt=a=>{const s=E;if(!s)return;const r=a.target,o=!!(r&&["input","textarea"].includes(r.tagName.toLowerCase()));if(a.key==="Escape"){if(document.querySelector(".modal-layer"))return;Be();return}if(o)return;const i=Lt();if(!i)return;const l=ae(i);if(a.key===" "||a.key==="Enter"){const c=s.root?.querySelector('[data-act="submit"]'),p=s.root?.querySelector('[data-act="next"]');c?(a.preventDefault(),V("submit",c)):p&&(a.preventDefault(),V("next",p));return}if(a.key==="ArrowRight"){a.preventDefault(),l.submitted?At():V("submit",s.root.querySelector('[data-act="submit"]'));return}if(a.key==="ArrowLeft"){a.preventDefault(),V("prev",s.root);return}const u=a.key.toLowerCase();if(/^[1-9]$/.test(u)||/^[a-h]$/.test(u)){const c=/^[1-9]$/.test(u)?Number(u)-1:u.charCodeAt(0)-97;if(c<i.opts.length){a.preventDefault();const p=s.root?.querySelector(`.opt[data-idx="${c}"]`);p&&V("pick",p)}return}u==="s"?V("fav",s.root):u==="n"?V("note",s.root):u==="e"?V("ai",s.root):u==="g"?V("ai-grade",s.root):u==="?"&&hr(()=>Promise.resolve().then(()=>io),void 0).then(c=>c.openShortcuts())},document.addEventListener("keydown",Pt),t.addEventListener("submit",a=>a.preventDefault()),t.addEventListener("input",ia)}function U(){const t=E;t?.root&&(t.root.innerHTML=Er(),jr(t.root))}function jr(t){const e=t.querySelector(".quiz-body"),n=t.querySelector(".q-card");if(!e||!n)return;let a=0,s=0,r=0,o=!1,i="none";const l=()=>{n.style.transition="transform .22s ease-out, opacity .22s ease-out",n.style.transform="",n.style.opacity=""};e.addEventListener("touchstart",c=>{c.touches.length===1&&(a=c.touches[0].clientX,s=c.touches[0].clientY,r=0,o=!0,i="none")},{passive:!0}),e.addEventListener("touchmove",c=>{if(!o||c.touches.length!==1)return;r=c.touches[0].clientX-a;const p=c.touches[0].clientY-s;if(i==="none"){if(Math.abs(r)<10&&Math.abs(p)<10)return;i=Math.abs(r)>Math.abs(p)*1.3?"x":"y",i==="x"&&(n.style.transition="none")}i==="x"&&(c.preventDefault(),n.style.transform=`translateX(${r*.5}px)`,n.style.opacity=String(1-Math.min(Math.abs(r)/640,.28)))},{passive:!1});const u=()=>{if(!o||(o=!1,i!=="x"))return;const c=v=>{v.stopPropagation(),v.preventDefault()};document.addEventListener("click",c,!0),setTimeout(()=>document.removeEventListener("click",c,!0),340);const p=E,d=p?.options.questions.length??0,f=n.offsetWidth||320,g=Math.min(90,f*.24),y=r<-g?1:r>g?-1:0,T=y>0?(p?.idx??0)<d-1:(p?.idx??0)>0;if(!y||!T){l();return}n.style.transition="transform .17s ease-out, opacity .17s ease-out",n.style.transform=`translateX(${y>0?-f:f}px)`,n.style.opacity="0",setTimeout(()=>{y>0?At():oa()},168)};e.addEventListener("touchend",u,{passive:!0}),e.addEventListener("touchcancel",u,{passive:!0})}function oa(){const t=E;!t||t.idx<=0||(t.idx-=1,t.textDraft="",U(),t.root?.querySelector(".quiz-body")?.scrollTo({top:0}))}function ia(t){const e=t.target;e?.dataset.role!=="essay"||!E||(E.textDraft=e.value)}async function ue(t,e){const n=E;e.submitted=!0;const a=J(t);if(ws(a))if(a==="blank"){const s=r=>String(r).replace(/[\s，。、；：""''（）()【】\[\]]/g,"").toLowerCase();e.correct=s(e.text??"")!==""&&s(e.text??"")===s(String(t.a??""))}else e.correct=null;else if(e.correct=Ln(e.picked,t.a),e.correct){Zt(10),Lr(t);const s=Tr();s>=3&&s%3===0&&b.ok(`连对 ${s} 题，保持住`)}else Zt([14,40,14]),He(t,e);ca(t,e),U(),e.correct&&n.options.questions.length>n.idx+1&&(await Zn(600),E&&E.idx===n.idx&&At())}function ca(t,e){if(!e.submitted||e.correct===null||e.correct===void 0)return;const n=e;n.counted||(n.counted=!0,$r(J(t),e.correct===!0))}function Tr(){const t=E;let e=0;for(let n=t.idx;n>=0;n-=1){const a=t.records.get(t.options.questions[n].id);if(a?.submitted)if(a.correct===!0)e+=1;else break}return e}async function Lr(t){try{const e=await j.wrong.streak(t.q);if(!e||!e.tracked)return;H("wrong"),e.removed?b.ok("这题连对 3 次，已从错题本移除"):e.need===1&&b.info("这题再对 1 次就移出错题本")}catch{}}async function He(t,e){if(!e.mastered)try{await j.wrong.add({q:t.q,opts:t.opts,a:t.a,chapter:t.chapter,subject:t.subject,user_choice:B(t)?e.text:e.picked}),H("wrong")}catch(n){n instanceof L&&n.status!==401&&b.error(`错题保存失败：${n.message}`)}}function At(){const t=E,e=t.options.questions.length;if(t.idx>=e-1){Mr();return}t.idx+=1,t.textDraft="",U(),t.root?.querySelector(".quiz-body")?.scrollTo({top:0})}function ze(){Pt&&document.removeEventListener("keydown",Pt),Pt=null,E?.root?.removeEventListener("input",ia),E?.root?.replaceChildren(),E=null}async function Be(){const t=E;if(!t)return;const e=sa();if(!await at({title:"结束本次练习？",message:e?`已作答 ${e} 题，退出后进度会保留。`:"还没有开始作答，确定要退出吗？",okText:"退出",cancelText:"继续答题",danger:!0}))return;Lt()&&la();const s=t.options.onExit;ze(),s?.()}function la(){const t=E;if(!t)return;t.options.source==="sequential"&&Ka(t.idx);const e=t.options.questions.slice(0,5).map(n=>N(n.q).slice(0,40));Ya(e)}async function Mr(){const t=E;la();const e=t.root,n=t.options.questions.length,a=sa(),s=kr(),r=a-s,o=a?Math.round(s/a*100):0;if(ze(),await C({title:"本次完成",body:`
      <div class="result-acc">
        <div class="result-acc-num" data-role="acc">0<span>%</span></div>
        <div class="result-acc-label">正确率</div>
      </div>
      <div class="result-stats">
        <div class="result-stat"><div class="result-stat-num ok">${s}</div><div class="result-stat-label">正确</div></div>
        <div class="result-stat"><div class="result-stat-num bad">${r}</div><div class="result-stat-label">错误</div></div>
        <div class="result-stat"><div class="result-stat-num">${a}</div><div class="result-stat-label">已作答</div></div>
      </div>
      <p class="muted small" style="margin:14px 0 0;text-align:center">共 ${n} 题</p>`,actions:[{label:"返回首页",value:"home"},{label:"再来一组",value:"retry",variant:"primary"}],onMount:l=>{const u=l.querySelector('[data-role="acc"]');u&&vr(u,o)}})==="retry"&&e){const l=t.options.source==="all"?Bt(t.options.questions):t.options.questions;ra(e,{...t.options,questions:l,startIndex:0});return}t.options.onExit?.()}function qr(t,e,n){e.correct=n,e.submitted=!0,ca(t,e),n?Zt(10):He(t,e),U(),n&&b.ok("已记为答对")}async function Cr(t,e){const n=E;if(n){n.busy=!0,U();try{const a=[`题目：${N(t.q)}`,`标准答案：${String(t.a)}`,`学生回答：${N(e.text)||"（空）"}`,"请判断学生回答是否表达了标准答案的主要意思，只输出「得分」或「不得分」。"].join(`
`),s=await j.ai.grade(a),r=String(s.result||""),o=r.includes("得分")&&!r.includes("不得分");e.correct=o,o?Zt(10):He(t,e),b.ok(o?"AI 阅卷：答对":"AI 阅卷：答错")}catch(a){b.error(a instanceof L?a.message:"AI 阅卷失败，请稍后再试")}finally{n.busy=!1,U()}}}async function Nr(){const t=Lt();if(!t)return;const e=Me()[String(t.id)]??"",n=document.createElement("div");n.innerHTML=`<textarea class="textarea" data-role="note" rows="6" placeholder="记录解题思路、易错点…">${$(e)}</textarea>`;const a=n.querySelector("textarea");await C({title:"我的笔记",body:n,actions:[{label:"取消",value:!1},{label:"保存",value:!0,variant:"primary"}],onMount:()=>a.focus()})&&(Ga(t.id,a.value),b.ok("笔记已保存"),U())}async function _r(){const t=Lt();if(!t)return;const e=ae(t),n=[`题目：${N(t.q)}`,t.opts.length?`选项：${t.opts.map((o,i)=>`${String.fromCharCode(65+i)}. ${N(o)}`).join("；")}`:"",`正确答案：${B(t)?t.a:K(t.a,t.opts)}`,e.submitted?`我的作答：${B(t)?e.text:K(e.picked,t.opts)}`:"","请用中文简洁地讲解：考点、为什么选它、其他选项错在哪、容易混淆的知识点。"].filter(Boolean).join(`
`),a=document.createElement("div");a.innerHTML='<div class="answer-panel" data-role="ai"><div class="ai-title">✦ AI 解析中…</div><span data-role="text" class="cursor"></span></div>',C({title:"AI 深度解析",body:a,actions:[{label:"关闭",value:"close"}]});const s=a.querySelector('[data-role="text"]'),r=a.querySelector(".ai-title");try{let o="";const i=await j.ai.explainStream(n,u=>{o+=u,s.innerHTML=`${$(o).replace(/\n/g,"<br>")}<span class="cursor"></span>`}),l=i.provider==="deepseek"?"DeepSeek":i.provider==="zhipu"?"智谱":"";r.textContent=o?`✦ AI 解析${l?` · ${l}`:""}${i.cached?" · 缓存命中":""}`:"✦ AI 解析",o?s.innerHTML=$(i.text||o).replace(/\n/g,"<br>"):await Ir(s,i.text??""),s.classList.remove("cursor")}catch(o){const i=o instanceof L?o.message:"AI 解析失败，请稍后重试";b.error(i),r.textContent="✦ 解析失败",s.classList.remove("cursor"),s.textContent=i}}async function Ir(t,e){for(let n=0;n<e.length;n+=2)t.innerHTML=$(e.slice(0,n+2)).replace(/\n/g,"<br>"),await Zn(12)}function Dr(){const t=E;if(!t)return;const e=t.options.questions.map((n,a)=>{const s=t.records.get(n.id),r=a===t.idx?"current":s?.correct===!0?"done":s?.submitted?"wrong":"";return`<button class="nav-cell" data-idx="${a}" data-state="${r}">${a+1}</button>`}).join("");C({title:"题目导航",body:`<div class="nav-grid">${e}</div>
      <div class="legend"><span><i style="background:var(--ok)"></i>答对</span><span><i style="background:var(--danger)"></i>答错</span><span><i style="background:var(--accent)"></i>当前</span></div>`,actions:[{label:"结束本次练习",value:"finish",variant:"danger"},{label:"继续",value:"close",variant:"primary"}],onMount:n=>{n.querySelectorAll(".nav-cell").forEach(a=>{a.addEventListener("click",()=>{const s=Number(a.dataset.idx);!Number.isFinite(s)||!E||(E.idx=s,E.textDraft="",ne(),U())})})}}).then(n=>{n==="finish"&&Be()})}async function V(t,e){const n=E;if(!n)return!1;const a=Lt();if(!a)return!1;const s=ae(a);switch(t){case"pick":{if(s.submitted)return!0;const r=Number(e.dataset.idx);return B(a)||(zt(a.a).length>1?(s.picked=s.picked.includes(r)?s.picked.filter(i=>i!==r):[...s.picked,r],U()):(s.picked=[r],await ue(a,s))),!0}case"submit":{if(B(a)){const r=n.root?.querySelector('[data-role="essay"]');if(s.text=r?.value??n.textDraft,!s.text.trim())return b.info("先写点什么再提交吧"),!0;await ue(a,s)}else{if(!s.picked.length)return s.submitted=!0,U(),!0;await ue(a,s)}return!0}case"ai-grade":return!B(a)||E?.busy||await Cr(a,s),!0;case"mark":return B(a)&&qr(a,s,e.dataset.ok==="1"),!0;case"next":return At(),!0;case"skip":return At(),!0;case"prev":return oa(),!0;case"jump":return n.idx=Number(e.dataset.idx),n.textDraft="",ne(),U(),!0;case"nav":return Dr(),!0;case"exit":return await Be(),!0;case"fav":return await ms(a.id),U(),!0;case"note":return await Nr(),!0;case"ai":return _r(),!0;case"master":{if(n.options.source!=="wrong")return!0;try{await j.wrong.remove([a.id]),H("wrong"),s.submitted=!0,s.correct=null,s.mastered=!0,b.ok("已掌握，这题移出错题本了"),At()}catch(r){b.error(r instanceof L?r.message:"操作失败")}return!0}default:return!1}}let tt=null;function Or(){return!!(tt&&document.body.contains(tt))}function bt(t){if(!t.questions.length){b.info("这里还没有题目");return}hn(),tt=document.createElement("div"),tt.className="quiz",document.body.appendChild(tt),document.body.classList.add("is-locked"),ra(tt,{...t,onExit:()=>{hn(),t.onExit?.()}}),Ja({ids:t.questions.map(e=>e.id),idx:t.startIndex??0,source:t.source,savedAt:Date.now()})}function hn(){tt&&(ze(),tt.remove(),tt=null,document.body.classList.remove("is-locked"))}async function pe(t="random"){const e=m.bank??[];if(!e.length){b.info("题库还是空的，先去添加题目吧");return}const n=await ua(e);if(n===null)return;const a=n?e.filter(r=>(r.subject?.trim()||"默认题库")===n):e;if(t==="chapter"){const r=await zr(a);if(!r?.length)return;const o=a.filter(l=>r.includes(l.chapter||"未分类")),i=await te(o.length);if(i===null)return;bt({questions:o.slice(0,i),source:"chapter",title:"章节练习"});return}const s=await te(a.length);if(s!==null){if(t==="sequential"){const r=Math.min(Nn(),Math.max(a.length-1,0));bt({questions:a.slice(0,s),source:"sequential",title:"顺序练习",startIndex:r<s?r:0});return}bt({questions:Bt(a).slice(0,s),source:"all",title:"随机练习",shuffleOptions:!0})}}async function Pr(){const t=m.bank??[];if(!t.length){b.info("题库还是空的，先去添加题目吧");return}const e=await ua(t);if(e===null)return;const n=e?t.filter(a=>(a.subject?.trim()||"默认题库")===e):t;bt({questions:Bt(n),source:"all",shuffleOptions:!0,title:`乱序练习 · ${n.length} 题${e?` · ${e}`:""}`})}async function da(t="all"){const e=m.wrong??await ut(!0),n=t&&t!=="all"?e.filter(r=>(r.subject||"默认题库")===t):e;if(!n.length){b.info(t&&t!=="all"?"这个学科下没有错题":"错题本是空的，先去刷几题吧");return}const a=await te(n.length);if(a===null)return;const s=n.slice(0,a).map(r=>({id:r.id,q:r.q,opts:r.opts,a:r.a,chapter:r.chapter,subject:r.subject,wrongCount:r.wrong_count}));bt({questions:s,source:"wrong",title:`错题重练 · ${n.length} 题${t&&t!=="all"?` · ${t}`:""}`})}function Rr(t){if(!t.length){b.info("还没有收藏题目");return}te(t.length).then(e=>{e!==null&&bt({questions:Bt(t).slice(0,e),source:"fav",title:"收藏练习"})})}async function Hr(){const t=_n();if(!t)return b.info("没有可以继续的练习"),!1;const e=t.source==="wrong"?"wrong":t.source==="fav"?"fav":"bank";let n=m.bank??[];e==="wrong"?(m.wrong||await ut(!0),n=m.wrong??[]):e==="fav"&&(m.favs||await Et(!0),n=m.favs??[]);const a=new Map(n.map(r=>[r.id,r])),s=t.ids.map(r=>a.get(r)).filter(r=>!!r);return s.length?(bt({questions:s,source:t.source==="wrong"||t.source==="fav"?t.source:"sequential",title:"继续上次练习",startIndex:Math.min(t.idx,s.length-1)}),!0):(In(),b.info("上次的题目已经不在了"),!1)}function te(t){const e=[10,20,30].filter(s=>s<t);if(!e.length)return Promise.resolve(t);const n=document.createElement("div");n.innerHTML=`
    <div class="segmented" data-role="count">
      ${e.map(s=>`<button type="button" data-n="${s}">${s} 题</button>`).join("")}
      <button type="button" data-n="${t}" aria-pressed="true">全部 ${t}</button>
    </div>
    <p class="muted small" style="margin:12px 0 0">共 ${t} 道可用题目</p>`;const a=n.querySelector('[data-role="count"]');return a.addEventListener("click",s=>{const r=s.target.closest("button[data-n]");r&&(a.querySelectorAll("button").forEach(o=>o.setAttribute("aria-pressed","false")),r.setAttribute("aria-pressed","true"))}),C({title:"练多少题",body:n,actions:[{label:"取消",value:-1},{label:"开始",value:-2,variant:"primary"}]}).then(s=>{if(s===null||s===-1)return null;const r=a.querySelector('button[aria-pressed="true"]');return Number(r?.dataset.n??t)})}async function zr(t){const e=new Map;t.forEach(o=>{const i=o.chapter?.trim()||"未分类";e.set(i,(e.get(i)??0)+1)});const n=[...e.entries()].sort((o,i)=>i[1]-o[1]);if(!n.length)return null;const a=document.createElement("div");if(a.innerHTML=`<div class="list">${n.map(([o,i],l)=>`
      <button class="item" data-chapter="${$(o)}" data-checked="${l===0}" style="text-align:left">
        <div class="row between"><span style="font-weight:600">${$(o)}</span><span class="tag">${i} 题</span></div>
      </button>`).join("")}</div>`,a.addEventListener("click",o=>{const i=o.target.closest("[data-chapter]");i&&(i.dataset.checked=i.dataset.checked==="true"?"false":"true")}),!await C({title:"选择章节",body:a,actions:[{label:"取消",value:!1},{label:"开始",value:!0,variant:"primary"}]}))return null;const r=Array.from(a.querySelectorAll("[data-chapter]")).filter(o=>o.dataset.checked==="true").map(o=>o.dataset.chapter??"");return r.length?r:null}async function ua(t){const e=new Map;t.forEach(i=>{const l=i.subject?.trim()||"默认题库";e.set(l,(e.get(l)??0)+1)});const n=[...e.entries()].sort((i,l)=>l[1]-i[1]);if(n.length<2)return"";const a=document.createElement("div");a.innerHTML=`
    <div class="chip-row" data-role="subject">
      <button type="button" class="chip is-on" data-sub="" aria-pressed="true">全部 · ${t.length}</button>
      ${n.map(([i,l])=>`<button type="button" class="chip" data-sub="${$(i)}" aria-pressed="false">${$(i)} · ${l}</button>`).join("")}
    </div>
    <p class="muted small" style="margin:12px 0 0">选科目后只会练这个科目下的题</p>`;const s=a.querySelector('[data-role="subject"]');return s.addEventListener("click",i=>{const l=i.target.closest("button[data-sub]");l&&(s.querySelectorAll("button").forEach(u=>{u.classList.remove("is-on"),u.setAttribute("aria-pressed","false")}),l.classList.add("is-on"),l.setAttribute("aria-pressed","true"))}),await C({title:"练哪个科目",body:a,actions:[{label:"取消",value:!1},{label:"开始",value:!0,variant:"primary"}]})?s.querySelector("button.is-on")?.dataset.sub??"":null}const gt=new Set,jt={subject:"all"};function Br(){gt.clear(),jt.subject="all"}function Ue(){return m.favs??[]}function Se(){const t=Ue();return jt.subject==="all"?t:t.filter(e=>(e.subject||"默认题库")===jt.subject)}function Ur(){const t=new Map;for(const e of Ue()){const n=e.subject||"默认题库";t.set(n,(t.get(n)??0)+1)}return[...t.entries()].map(([e,n])=>({name:e,count:n}))}function Fr(){const t=Se(),e=Ue().length,n=Ur(),a=n.length?`<div class="chips" style="margin-bottom:12px">
        <button class="chip" data-act="subject" data-subject="all" aria-pressed="${jt.subject==="all"}">全部 <b>${e}</b></button>
        ${n.map(r=>`<button class="chip" data-act="subject" data-subject="${$(r.name)}" aria-pressed="${jt.subject===r.name}">
                ${$(r.name)} <b>${r.count}</b>
              </button>`).join("")}
      </div>`:"",s=m.loading.fav&&!m.favs?`<div class="list">${Array.from({length:3}).map(()=>'<div class="item"><div class="skeleton sk-line w80"></div><div class="skeleton sk-line w60"></div></div>').join("")}</div>`:t.length?`<div class="list">${t.map(r=>`
        <div class="item" data-id="${r.id}">
          <div class="item-q">${O(r.q)}</div>
          <div class="item-meta">
            ${r.subject?`<span class="tag tag-accent">${$(r.subject)}</span>`:""}
            ${r.chapter?`<span class="tag">${$(r.chapter)}</span>`:""}
            <span class="grow"></span>
            <button class="btn btn-sm btn-ghost" data-act="reveal" data-id="${r.id}">${gt.has(r.id)?"收起":"看答案"}</button>
            <button class="btn btn-sm btn-ghost" data-act="remove" data-id="${r.id}">取消收藏</button>
          </div>
          ${gt.has(r.id)?`<div class="item-answer"><div class="right">${$(K(r.a,r.opts))}</div></div>`:""}
        </div>`).join("")}</div>`:`<div class="empty"><div class="empty-ico">☆</div><div class="empty-title">${e?"这个科目下还没有收藏":"还没有收藏"}</div><div class="empty-desc">${e?"切到「全部」看看":"练习时点「收藏」，好题就不会丢"}</div></div>`;return`
    <h1 class="page-title">收藏</h1>
    <p class="muted small" style="margin:4px 0 14px">共 ${e} 道好题</p>
    ${t.length?`<button class="btn btn-primary btn-block" data-act="practice" style="margin-bottom:14px">练习收藏（${t.length} 题）</button>`:""}
    ${a}
    ${s}`}async function Wr(){await Et()}async function Gr(t,e){switch(t){case"subject":return jt.subject=e.dataset.subject??"all",!0;case"practice":return Se().length?(await Rr(Se()),!0):(b.info("还没有收藏的题"),!0);case"reveal":{const n=Number(e.dataset.id);return gt.has(n)?gt.delete(n):gt.add(n),!0}case"remove":{const n=Number(e.dataset.id);try{await j.favorites.remove(n),gt.delete(n),H("fav"),await Et(!0),b.ok("已取消收藏")}catch(a){b.error(a instanceof L?a.message:"操作失败")}return!0}default:return!1}}let D=null,Tt=null,Rt=null;const Kr=t=>String.fromCharCode(65+t),Jr=t=>typeof t.a=="number"||Array.isArray(t.a);function pa(t){const e=Math.max(0,Math.round(t/1e3)),n=Math.floor(e/60),a=e%60;return`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}async function Xr(){const t=(m.bank??[]).filter(Jr);if(t.length<3){b.error("题库里的客观题不足 3 道，先导入或手写几道再考");return}const e=document.createElement("div");if(e.innerHTML=`
    <div class="row" style="gap:10px;align-items:flex-end">
      <label class="field grow">
        <span class="field-label">题量</span>
        <input class="input" data-role="count" type="number" min="3" max="${t.length}" value="${Math.min(20,t.length)}">
      </label>
      <label class="field grow">
        <span class="field-label">时长 / 分钟</span>
        <input class="input" data-role="min" type="number" min="1" max="180" value="15">
      </label>
    </div>
    <p class="muted small" style="margin:12px 0 0">可选 ${t.length} 道客观题；考试中不显示对错。</p>`,!await C({title:"模拟考试",body:e,actions:[{label:"取消",value:!1},{label:"开始考试",value:!0,variant:"primary"}]}))return;const a=(i,l)=>{const u=e.querySelector(`[data-role="${i}"]`),c=Number(u?.value);return Number.isFinite(c)&&c>0?c:l},s=Math.min(t.length,a("count",Math.min(20,t.length))),r=Math.min(180,a("min",15));D={questions:[...t].sort(()=>Math.random()-.5).slice(0,s),picks:new Map,idx:0,endsAt:Date.now()+r*60*1e3,timer:window.setInterval(Vr,1e3),submitted:!1},Yr()}function Yr(){const t=document.getElementById("app-root")??document.body,e=document.createElement("div");e.className="exam",t.appendChild(e),Tt=e,se(),Rt=n=>{if(!(!D||document.querySelector(".modal-layer"))){if(n.key==="ArrowRight")n.preventDefault(),ee(1);else if(n.key==="ArrowLeft")n.preventDefault(),ee(-1);else if(/^[a-h1-8]$/i.test(n.key)){const a=/^\d$/.test(n.key)?Number(n.key)-1:n.key.toLowerCase().charCodeAt(0)-97;fa(a)}}},document.addEventListener("keydown",Rt)}function Vr(){const t=D;if(!t||t.submitted)return;if(Date.now()>=t.endsAt){Fe(!0);return}const e=Tt?.querySelector(".exam-clock");if(e){const n=t.endsAt-Date.now();e.textContent=pa(n),e.classList.toggle("is-urgent",n<=6e4)}}function se(){const t=D;if(!t||!Tt)return;const e=t.questions[t.idx],n=t.picks.get(e.id)??[],a=t.endsAt-Date.now(),s=t.questions.filter(o=>(t.picks.get(o.id)??[]).length>0).length,r=Array.isArray(e.a)&&e.a.length>1;Tt.innerHTML=`
    <div class="exam-bar">
      <button class="icon-btn" data-ex="exit" aria-label="退出">←</button>
      <div class="exam-progress">${t.idx+1} / ${t.questions.length} · 已答 ${s}</div>
      <span class="exam-clock ${a<=6e4?"is-urgent":""}">${pa(a)}</span>
      <button class="icon-btn" data-ex="sheet" aria-label="答题卡">▦</button>
    </div>
    <div class="exam-body">
      <article class="q-card">
        <div class="q-head">
          <div class="q-tags">
            ${e.chapter?`<span class="tag">${e.chapter}</span>`:""}
            ${e.subject&&e.subject!=="默认题库"?`<span class="tag">${e.subject}</span>`:""}
          </div>
          <span class="muted small">${r?"多选":"单选"}</span>
        </div>
        <div class="q-text">${O(e.q)}</div>
        <div class="opts">
          ${e.opts.map((o,i)=>`<button class="opt ${n.includes(i)?"is-picked":""}" data-ex="pick" data-idx="${i}">
                <span class="opt-key">${Kr(i)}</span>
                <span class="opt-text">${O(String(o).replace(/^\s*[A-Ha-h]\s*[.、．)：:]\s*/,""))}</span>
              </button>`).join("")}
        </div>
      </article>
    </div>
    <div class="exam-foot">
      <button class="btn" data-ex="prev" ${t.idx===0?"disabled":""}>上一题</button>
      ${t.idx===t.questions.length-1?"":'<button class="btn" data-ex="next">下一题</button>'}
      <button class="btn btn-primary" data-ex="submit">交卷</button>
    </div>`}function fa(t){const e=D;if(!e)return;const n=e.questions[e.idx];if(t<0||t>=n.opts.length)return;const a=Array.isArray(n.a)&&n.a.length>1,s=e.picks.get(n.id)??[];a?e.picks.set(n.id,s.includes(t)?s.filter(r=>r!==t):[...s,t]):e.picks.set(n.id,[t]),se()}function ee(t){const e=D;if(!e)return;const n=e.idx+t;n<0||n>=e.questions.length||(e.idx=n,se())}function Qr(){const t=D;if(!t)return;const e=document.createElement("div");e.className="nav-grid",e.innerHTML=t.questions.map((n,a)=>`<button class="nav-cell ${(t.picks.get(n.id)??[]).length>0?"is-done":""} ${a===t.idx?"is-cur":""}" data-idx="${a}">${a+1}</button>`).join(""),e.addEventListener("click",n=>{const a=n.target.closest(".nav-cell");if(!a||!D)return;const s=Number(a.dataset.idx);Number.isFinite(s)&&(D.idx=s,document.querySelector(".modal-layer")?.remove(),se())}),C({title:"答题卡",body:e,actions:[{label:"继续答题",value:"close"},{label:"交卷",value:"submit",variant:"primary"}]}).then(n=>{n==="submit"&&Fe(!1)})}async function Fe(t){const e=D;if(!e||e.submitted)return;const n=e.questions.filter(i=>(e.picks.get(i.id)??[]).length===0).length;if(!t&&n>0&&!await at({title:"还有题没答",message:`还有 ${n} 道没答，确定交卷？`,okText:"交卷"}))return;e.submitted=!0,window.clearInterval(e.timer);let a=0;const s=[];for(const i of e.questions){const l=e.picks.get(i.id)??[];l.length&&Ln(l,i.a)?a+=1:s.push(i)}const r=Math.round(a/e.questions.length*100);for(const i of s)j.wrong.add({q:i.q,opts:i.opts,a:i.a,chapter:i.chapter,subject:i.subject,explain:i.explain,user_choice:e.picks.get(i.id)??[]}).catch(()=>{});const o=document.createElement("div");o.className="exam-result",o.innerHTML=`
    <div class="score-big">${r}<span>分</span></div>
    <div class="score-sub">答对 ${a} / ${e.questions.length} · ${t?"时间到自动交卷":"手动交卷"}</div>
    ${s.length?`<div class="wrong-list">${s.slice(0,8).map(i=>`<div class="wrong-item">
                <div class="wrong-q">${O(i.q)}</div>
                <div class="wrong-a">
                  <b class="bad">你选 ${K(e.picks.get(i.id)??[],i.opts)||"未答"}</b>
                  <span class="ok">正确 ${K(i.a,i.opts)}</span>
                </div>
              </div>`).join("")}${s.length>8?`<div class="muted small">…还有 ${s.length-8} 道已进错题本</div>`:""}</div>`:'<div class="all-right">全对，厉害</div>'}`,await C({title:"考试结果",body:o,actions:[{label:"知道了",value:"close",variant:"primary"}]}),ma()}function ma(){D&&window.clearInterval(D.timer),D=null,Rt&&document.removeEventListener("keydown",Rt),Rt=null,Tt?.remove(),Tt=null}function ga(t,e){if(!D)return!1;switch(t){case"pick":return fa(Number(e.dataset.idx)),!0;case"prev":return ee(-1),!0;case"next":return ee(1),!0;case"sheet":return Qr(),!0;case"submit":return Fe(!1),!0;case"exit":return(async()=>await at({title:"退出考试",message:"退出后本次作答不保留，确定吗？",danger:!0,okText:"退出"})&&ma())(),!0;default:return!1}}function ba(){return!!D}function Zr(){const t=new Date,e=a=>String(a).padStart(2,"0"),n="日一二三四五六"[t.getDay()];return`${t.getFullYear()}.${e(t.getMonth()+1)}.${e(t.getDate())} · 周${n}`}const vn=t=>String(t).padStart(2,"0");function to(){const t=m.bank,e=m.wrong,n=m.favs,a=_n(),s=Nn(),r=!!(t&&!t.length),o=c=>c===void 0?"—":vn(c),i=aa(),l=i.today.n,u=i.today.n?`${Math.round(i.today.rate*100)}%`:"—";return`
    <section class="masthead">
      <div class="mast-meta">
        <span>${Zr()}</span>
        <span class="mast-dot" aria-hidden="true"></span>
        <span>${m.user?`@${$(m.user)}`:"未登录"}</span>
      </div>
      <div class="today">
        <div class="today-head">
          <span class="today-num">${vn(l)}</span>
          <span class="today-unit">题 · 今日已练</span>
          <span class="today-side">${i.today.n?`正确率 <b>${u}</b>${i.streak>1?` · 连练 <b>${i.streak}</b> 天`:""}`:"今天还没开始"}</span>
        </div>
      </div>
      <div class="stat-strip">
        <button class="stat" data-act="goto" data-tab="bank">
          <span class="stat-num">${o(t?.length)}</span><span class="stat-label">题库</span>
        </button>
        <button class="stat" data-act="goto" data-tab="wrong">
          <span class="stat-num">${o(e?.length)}</span><span class="stat-label">错题</span>
        </button>
        <button class="stat" data-act="goto" data-tab="fav">
          <span class="stat-num">${o(n?.length)}</span><span class="stat-label">收藏</span>
        </button>
      </div>
    </section>

    <div class="primary-row">
      ${r?`<button class="cta cta-compact" data-act="goto" data-tab="bank">
               <span class="cta-kicker">EMPTY / 题库为空</span>
               <span class="cta-title">先导入题库</span>
               <span class="cta-arrow" aria-hidden="true">→</span>
             </button>`:`<button class="cta cta-compact" data-act="random" ${t?"":"disabled"}>
               <span class="cta-kicker">START / 随机抽题</span>
               <span class="cta-title">开始练习</span>
               <span class="cta-arrow" aria-hidden="true">→</span>
             </button>`}
      <button class="ghost-card" data-act="exam" ${r?"disabled":""}>
        <span class="ghost-kicker">MOCK EXAM</span>
        <span class="ghost-title">模拟考试</span>
        <span class="ghost-arrow" aria-hidden="true">→</span>
      </button>
    </div>

    <div class="tile-grid tile-grid-sm">
      <button class="tile tile-sm" data-act="sequential" ${r?"disabled":""}>
        <span class="tile-idx">01</span>
        <span class="tile-name">顺序练习</span>
        <span class="tile-desc">${r?"题库为空":s>0?`停在第 ${s+1} 题`:"按顺序推进"}</span>
      </button>
      <button class="tile tile-sm" data-act="shuffle" ${r?"disabled":""}>
        <span class="tile-idx">02</span>
        <span class="tile-name">乱序练习</span>
        <span class="tile-desc">${r?"题库为空":`打乱全部 ${t?.length??0} 题`}</span>
      </button>
      <button class="tile tile-sm" data-act="wrong" ${e&&!e.length?"disabled":""}>
        <span class="tile-idx">03</span>
        <span class="tile-name">错题重练</span>
        <span class="tile-desc">${e?`${e.length} 道待消灭`:"暂无错题"}</span>
      </button>
      ${a?`<button class="tile tile-sm tile-accent" data-act="resume">
               <span class="tile-idx">04</span>
               <span class="tile-name">继续上次</span>
               <span class="tile-desc">${a.ids.length} 题 · 第 ${a.idx+1} 题</span>
             </button>`:`<button class="tile tile-sm" data-act="goto" data-tab="bank">
               <span class="tile-idx">04</span>
               <span class="tile-name">题库管理</span>
               <span class="tile-desc">导入 / 编辑</span>
             </button>`}
    </div>`}async function eo(){Qa()||(Za(),window.setTimeout(()=>b.info(gs()),320)),await Promise.allSettled([nt(),ut(),Et()])}async function no(t,e){switch(t){case"goto":return Ut(e.dataset.tab??"bank"),!0;case"random":return await pe("random"),!0;case"sequential":return await pe("sequential"),!0;case"shuffle":return await Pr(),!0;case"chapter":return await pe("chapter"),!0;case"wrong":return await da(),!0;case"resume":return Hr(),!0;case"exam":return await Xr(),!0;default:return!1}}const fe=8;function ao(){const t=[],e=(n,a,s)=>{(n??[]).forEach(r=>t.push({id:r.id,q:r,source:a,tab:s}))};return e(m.bank,"题库","bank"),e(m.wrong,"错题","wrong"),e(m.favs,"收藏","fav"),t}function so(t,e){const n=e.toLowerCase();return n?N(t.q.q).toLowerCase().includes(n)||(t.q.opts??[]).some(a=>N(a).toLowerCase().includes(n))||N(t.q.chapter??"").toLowerCase().includes(n)||N(t.q.subject??"").toLowerCase().includes(n):!0}function yn(t=""){const e=document.createElement("div");e.className="search-panel",e.innerHTML=`
    <div class="search-box">
      <span class="ico">⌕</span>
      <input class="search-input" type="search" data-role="kw" placeholder="搜题干、选项、章节、题库…" value="${t.replace(/"/g,"&quot;")}">
    </div>
    <div class="search-results" data-role="hits"></div>
    <p class="muted small search-foot" data-role="foot"></p>`;const n=ao(),a=e.querySelector('[data-role="hits"]'),s=e.querySelector('[data-role="foot"]'),r=e.querySelector('[data-role="kw"]'),o=()=>{const i=r.value.trim(),l=n.filter(p=>so(p,i));if(!i){const p=l.filter(d=>d.tab==="bank").slice(0,12);a.innerHTML=p.length?p.map(d=>`<button class="hit" data-act="open" data-tab="${d.tab}" data-id="${d.id}">
                <span class="hit-src">${d.source}</span>
                <span class="hit-q">${O(d.q.q)}</span>
              </button>`).join(""):'<p class="muted small">题库还是空的，先去导入吧。</p>',s.textContent=p.length?"输入关键词可以跨题库 / 错题 / 收藏一起搜":"";return}const u=p=>l.filter(d=>d.source===p),c=[];["题库","错题","收藏"].forEach(p=>{const d=u(p);d.length&&(c.push(`<div class="hit-group">${p} · ${d.length}</div>`),c.push(d.slice(0,fe).map(f=>{const g=J(f.q);return`<button class="hit" data-act="open" data-tab="${f.tab}" data-id="${f.id}">
              <span class="hit-src">${vt[g]}</span>
              <span class="hit-q">${Gn(O(f.q.q),i)}</span>
            </button>`}).join("")),d.length>fe&&c.push(`<div class="hit-more muted small">还有 ${d.length-fe} 条，缩小关键词试试</div>`))}),a.innerHTML=c.length?c.join(""):`<p class="muted small">没有找到「${i}」</p>`,s.textContent=`共命中 ${l.length} 条`};r.addEventListener("input",o),C({title:"全局搜索",body:e,actions:[{label:"关闭",value:"close"}],onMount:i=>{o();const l=i.querySelector('[data-role="kw"]');l?.focus(),l?.setSelectionRange(l.value.length,l.value.length),i.addEventListener("click",u=>{const c=u.target.closest(".hit");if(!c)return;const p=c.dataset.tab??"bank",d=Number(c.dataset.id),f=n.find(g=>g.id===d&&g.tab===p);if(ne(),Ut(p),f){const g=N(f.q.q).slice(0,12);if(p==="bank"){const y=document.querySelector('.view input[data-role="search"]');y&&g&&(y.value=g,y.dispatchEvent(new Event("input",{bubbles:!0})))}}})}})}const We=[{keys:"1–4 / A–D",desc:"选择对应选项",scope:"答题中"},{keys:"Enter",desc:"提交答案 / 下一题",scope:"答题中"},{keys:"← →",desc:"上一题 / 下一题",scope:"答题中"},{keys:"S",desc:"收藏这道题",scope:"答题中"},{keys:"N",desc:"打开笔记",scope:"答题中"},{keys:"E",desc:"AI 深度解析",scope:"答题中"},{keys:"G",desc:"AI 阅卷（简答题）",scope:"答题中"},{keys:"Esc",desc:"关闭弹窗 / 结束练习",scope:"全局"},{keys:"1–5",desc:"切换 首页 / 题库 / 错题 / 收藏 / 我的",scope:"非答题时"},{keys:"/ 或 Ctrl+K",desc:"全局搜索（题库 / 错题 / 收藏）",scope:"全局"},{keys:"?",desc:"打开这份快捷键说明",scope:"全局"}];function Ge(){const t=We.map(e=>`<div class="kbd-row">
      <kbd class="kbd">${e.keys}</kbd>
      <span class="kbd-desc">${e.desc}</span>
      <span class="kbd-scope">${e.scope}</span>
    </div>`).join("");C({title:"键盘快捷键",body:`<div class="kbd-list">${t}</div>
      <p class="muted small" style="margin:14px 0 0">手机上直接用手指点，这些快捷键主要给电脑端用。</p>`,actions:[{label:"知道了",value:"ok",variant:"primary"}]})}const ro=["home","bank","wrong","fav","me"];function oo(t){const e=t;if(!e)return!1;const n=e.tagName.toLowerCase();return n==="input"||n==="textarea"||n==="select"||e.isContentEditable}function ha(){document.addEventListener("keydown",t=>{if((t.metaKey||t.ctrlKey)&&t.key.toLowerCase()==="k"){if(document.querySelector(".quiz"))return;t.preventDefault(),yn();return}if(t.metaKey||t.ctrlKey||t.altKey||document.querySelector(".quiz")||oo(t.target)||document.querySelector(".modal-layer"))return;if(t.key==="?"){t.preventDefault(),Ge();return}if(t.key==="/"){t.preventDefault(),yn();return}const n=Number(t.key);n>=1&&n<=5&&(t.preventDefault(),Ut(ro[n-1]))})}const io=Object.freeze(Object.defineProperty({__proto__:null,SHORTCUTS:We,installShortcuts:ha,openShortcuts:Ge},Symbol.toStringTag,{value:"Module"})),co=`<svg viewBox="0 0 100 100" width="30" height="30" aria-hidden="true" focusable="false">
  <rect x="18.5" y="18.5" width="63" height="63" fill="none" stroke="currentColor" stroke-width="4.2" />
  <circle cx="50" cy="50" r="10" fill="currentColor" />
</svg>`,lo="2.0.0";function uo(){const t=m.bank?.length??0,e=m.wrong?.length??0,n=m.favs?.length??0,a=We.map(s=>`<div class="kbd-row">
      <kbd class="kbd">${s.keys}</kbd>
      <span class="kbd-desc">${s.desc}</span>
      <span class="kbd-scope">${s.scope}</span>
    </div>`).join("");C({body:`<div class="about">
      <div class="about-head">
        <span class="about-mark">${co}</span>
        <span class="about-txt">
          <span class="about-name">基准</span>
          <span class="about-latin">DATUM</span>
        </span>
        <span class="about-ver">v${lo}</span>
      </div>

      <p class="about-line">多科目刷题、错题本、收藏夹。数据存在你自己的 Cloudflare D1，别人看不到。</p>

      <div class="about-stats">
        <div class="about-stat"><b>${t}</b><span>题库</span></div>
        <div class="about-stat"><b>${e}</b><span>错题</span></div>
        <div class="about-stat"><b>${n}</b><span>收藏</span></div>
      </div>

      <div class="about-sec">键盘快捷键</div>
      <div class="kbd-list">${a}</div>

      <p class="about-foot">本地优先 · 可离线打开 · AI 解析与出题由 DeepSeek 提供</p>
    </div>`,actions:[{label:"关闭",value:"ok",variant:"primary"}]})}const po=[{value:"auto",label:"跟随系统"},{value:"light",label:"明亮"},{value:"dark",label:"深色"},{value:"eye",label:"护眼"}],fo=[{value:0,label:"立即"},{value:300,label:"0.3 秒"},{value:600,label:"0.6 秒"},{value:1200,label:"1.2 秒"}];function $n(t,e,n){return`<div class="segmented">${t.map(a=>`<button class="seg" data-act="${n}" data-value="${a.value}" aria-pressed="${String(a.value)===String(e)}">${a.label}</button>`).join("")}</div>`}function wn(t,e){const n=new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),a=URL.createObjectURL(n),s=document.createElement("a");s.href=a,s.download=t,s.click(),URL.revokeObjectURL(a)}async function mo(){const t=document.createElement("div");if(t.innerHTML=`
    <label class="field"><span class="field-label">原密码</span>
      <input class="input" type="password" data-role="old" autocomplete="current-password"></label>
    <label class="field"><span class="field-label">新密码（至少 6 位）</span>
      <input class="input" type="password" data-role="next" autocomplete="new-password"></label>`,!await C({title:"修改密码",body:t,actions:[{label:"取消",value:!1},{label:"确认修改",value:!0,variant:"primary"}]}))return;const n=t.querySelector('[data-role="old"]').value,a=t.querySelector('[data-role="next"]').value;if(a.length<6){b.error("新密码至少 6 位");return}try{await j.auth.change(n,a),b.ok("密码已更新")}catch(s){b.error(s instanceof L?s.message:"修改失败")}}function go(){const t=m.user,e=$((t||"?").slice(0,1).toUpperCase()),n=(()=>{try{return JSON.parse(localStorage.getItem("oq:appearance")??"{}")}catch{return{}}})(),a=aa(),s=o=>o>0?`${Math.round(o*100)}%`:"—",r=Math.max(1,...a.days7.map(o=>o.n));return`
    <div class="profile">
      <div class="profile-avatar">${e}</div>
      <div class="profile-body">
        <div class="profile-name">${$(t)}</div>
        <div class="profile-desc">${m.bank?.length??0} 道题 · ${m.wrong?.length??0} 道错题 · ${m.favs?.length??0} 条收藏</div>
      </div>
    </div>

    <div class="section-title">练习记录</div>
    <div class="card card-pad">
      <div class="stat-grid">
        <div class="stat-cell">
          <span class="stat-big">${a.today.n}</span>
          <span class="stat-cap">今日答题</span>
        </div>
        <div class="stat-cell">
          <span class="stat-big">${a.total}</span>
          <span class="stat-cap">累计答题</span>
        </div>
        <div class="stat-cell">
          <span class="stat-big">${s(a.rate)}</span>
          <span class="stat-cap">总正确率</span>
        </div>
      </div>

      ${a.byType.length?`<div class="type-stats">${a.byType.map(o=>`
            <div class="type-row">
              <span class="type-name">${vt[o.type]}</span>
              <span class="type-bar"><i style="width:${Math.round(o.rate*100)}%"></i></span>
              <span class="type-val">${o.ok}/${o.n}</span>
            </div>`).join("")}</div>`:'<p class="muted small" style="margin:10px 0 0">还没有练习记录，去刷几题吧</p>'}

      ${a.days7.length?`<div class="days">${a.days7.map(o=>`<div class="day"><i style="height:${Math.max(6,Math.round(o.n/r*46))}px"></i><span>${o.label}</span></div>`).join("")}</div>`:""}

      <div class="row between" style="margin-top:14px">
        <span class="muted small">只统计本机练习；换设备不同步</span>
        <button class="btn btn-sm btn-ghost" data-act="clear-stats">清空记录</button>
      </div>
    </div>

    <div class="section-title">外观</div>

    <div class="card card-pad">
      <div class="setting-row">
        <div><div class="setting-title">主题</div><div class="setting-desc">深色模式也会跟随系统自动切换</div></div>
      </div>
      ${$n(po,R.theme,"theme")}
      <div class="divider"></div>
      <div class="setting-row">
        <div><div class="setting-title">背景色</div><div class="setting-desc">给首页换个心情</div></div>
        <input class="color-input" type="color" value="${$(n.color||"#f4f5f7")}" data-act="pick-color" aria-label="背景色">
      </div>
      <div class="divider"></div>
      <div class="setting-row">
        <div><div class="setting-title">背景图</div><div class="setting-desc">选一张图当首页背景，会自动压缩</div></div>
        <div class="row-actions">
          <button class="btn btn-sm" data-act="pick-bg">选择图片</button>
          ${n.image?'<button class="btn btn-sm btn-ghost" data-act="clear-bg">移除</button>':""}
        </div>
      </div>
      ${n.image?`<label class="setting-row dim-row">
              <div><div class="setting-title">背景暗化</div><div class="setting-desc">让文字更清楚一点</div></div>
              <input class="range" type="range" min="0" max="0.85" step="0.05" value="${(n.dim??.35).toFixed(2)}" data-act="dim" aria-label="背景暗化程度">
            </label>`:""}
      <button class="btn btn-sm btn-ghost" data-act="reset-bg">恢复默认背景</button>
    </div>

    <div class="section-title">帮助</div>
    <div class="card card-pad">
      <button class="btn btn-ghost btn-block" data-act="about">关于基准与快捷键</button>
    </div>

    <div class="section-title">练习</div>
    <div class="card card-pad">
      <div class="setting-row">
        <div><div class="setting-title">答对后自动跳题</div><div class="setting-desc">答对稍作停留就去下一题</div></div>
      </div>
      ${$n(fo,R.autoDelay,"delay")}
      <div class="divider"></div>
      <label class="setting-row">
        <div><div class="setting-title">答题震动</div><div class="setting-desc">答对答错给一点反馈</div></div>
        <span class="switch" role="switch" data-act="toggle-vibration" aria-checked="${R.vibration}"><i></i></span>
      </label>
      <label class="setting-row">
        <div><div class="setting-title">连对鼓励</div><div class="setting-desc">连续答对时来点掌声</div></div>
        <span class="switch" role="switch" data-act="toggle-streak" aria-checked="${R.streakAlert}"><i></i></span>
      </label>
    </div>

    <div class="section-title">数据</div>
    <div class="card card-pad">
      <button class="btn btn-ghost btn-block" data-act="export-bank">导出题库（JSON）</button>
      <div class="divider"></div>
      <button class="btn btn-ghost btn-block" data-act="export-wrong">导出错题（JSON）</button>
    </div>

    <div class="section-title">账号</div>
    <div class="card card-pad">
      <button class="btn btn-ghost btn-block" data-act="change-password">修改密码</button>
      <div class="divider"></div>
      <button class="btn btn-ghost btn-block danger-text" data-act="logout">退出登录</button>
    </div>

    <p class="muted small" style="text-align:center;margin:22px 0 6px">DATUM v2.0.0</p>
    <p class="muted small" style="text-align:center;margin:0 0 10px">数据存放在你自己的 Cloudflare D1 里</p>`}async function bo(){const t=document.createElement("input");t.type="file",t.accept="image/*",t.onchange=async()=>{const e=t.files?.[0];if(e){if(e.size>8*1024*1024){b.error("图片太大了（最多 8MB）");return}try{const n=await ho(e);_t({image:n,color:""}),b.ok("背景已更新"),I("render")}catch{b.error("这张图片读不出来，换一张试试")}}},t.click()}function ho(t){return new Promise((e,n)=>{const a=URL.createObjectURL(t),s=new Image;s.onload=()=>{URL.revokeObjectURL(a);const r=Math.min(1,1600/Math.max(s.width,s.height)),o=document.createElement("canvas");o.width=Math.round(s.width*r),o.height=Math.round(s.height*r);const i=o.getContext("2d");if(!i){n(new Error("canvas unavailable"));return}i.drawImage(s,0,0,o.width,o.height),e(o.toDataURL("image/jpeg",.82))},s.onerror=()=>{URL.revokeObjectURL(a),n(new Error("image load failed"))},s.src=a})}function vo(){Ie()}async function yo(t,e){switch(t){case"theme":return os(e.dataset.value),I("render"),!0;case"delay":return Yt({autoDelay:Number(e.dataset.value)}),I("render"),!0;case"toggle-vibration":return Yt({vibration:!R.vibration}),I("render"),!0;case"toggle-streak":return Yt({streakAlert:!R.streakAlert}),I("render"),!0;case"pick-color":return _t({color:e.value,image:""}),!0;case"pick-bg":return await bo(),!0;case"clear-bg":return _t({image:""}),I("render"),!0;case"dim":return _t({dim:Number(e.value)}),!0;case"shortcuts":return Ge(),!0;case"about":return uo(),!0;case"clear-stats":return await at({title:"清空练习记录",message:"本机的答题统计会被清除，题库不受影响。",okText:"清空",danger:!0})&&(xr(),I("render"),b.ok("练习记录已清空")),!0;case"reset-bg":return _t({color:"",image:"",dim:.35}),b.ok("背景已恢复"),I("render"),!0;case"export-bank":return m.bank?.length?(wn(`题库-${m.user}.json`,m.bank),b.ok("已导出"),!0):(b.info("题库是空的"),!0);case"export-wrong":return m.wrong?.length?(wn(`错题-${m.user}.json`,m.wrong),b.ok("已导出"),!0):(b.info("没有错题"),!0);case"change-password":return await mo(),!0;case"logout":return await at({title:"退出登录",message:"退出后需要重新输入密码，确定吗？",okText:"退出",danger:!0})&&(Un(),b.info("已退出登录")),!0;default:return!1}}const q={subject:"all",edit:!1,selected:new Set};function $o(){q.subject="all",q.edit=!1,q.selected.clear()}function va(){const t=m.wrong??[];return q.subject==="all"?t:t.filter(e=>(e.subject||"默认题库")===q.subject)}function wo(){return["all",...Array.from(new Set((m.wrong??[]).map(t=>t.subject||"默认题库")))]}function xo(){const t=va(),e=m.wrong?.length??0,n=m.wrong??[],a=wo().map(r=>{const o=r==="all"?n.length:n.filter(i=>(i.subject||"默认题库")===r).length;return`<button class="chip" data-act="subject" data-subject="${$(r)}" aria-pressed="${q.subject===r}">
          ${r==="all"?"全部":$(r)} <b>${o}</b>
        </button>`}).join(""),s=m.loading.wrong&&!m.wrong?`<div class="list">${Array.from({length:3}).map(()=>'<div class="item"><div class="skeleton sk-line w80"></div><div class="skeleton sk-line w60"></div></div>').join("")}</div>`:t.length?`<div class="list">${t.map(r=>`
        <div class="item" data-id="${r.id}" data-checked="${q.selected.has(r.id)}">
          ${q.edit?`<span class="checkbox" data-act="select" data-id="${r.id}">✓</span>`:""}
          <div class="item-q">${O(r.q)}</div>
          <div class="item-meta">
            ${r.subject?`<span class="tag tag-accent">${$(r.subject)}</span>`:""}
            ${r.chapter?`<span class="tag">${$(r.chapter)}</span>`:""}
            ${(r.wrong_count??1)>1?`<span class="tag tag-danger">错 ${r.wrong_count} 次</span>`:""}
            ${(r.right_streak??0)>0?`<span class="tag tag-ok">连对 ${r.right_streak}/3</span>`:""}
          </div>
          <div class="item-answer">
            ${r.user_choice_text?`<div class="mine">你的选择：${$(r.user_choice_text)}</div>`:""}
            ${r.answer?`<div class="right">正确答案：${$(r.answer)}</div>`:""}
          </div>
          ${q.edit?"":`<div class="item-meta" style="margin-top:10px">
                   <span class="grow"></span>
                   <button class="btn btn-sm btn-outline" data-act="remove" data-id="${r.id}">已掌握</button>
                 </div>`}
        </div>`).join("")}</div>`:`<div class="empty"><div class="empty-ico">⚑</div><div class="empty-title">${e?"这个题库下没有错题":"还没有错题"}</div><div class="empty-desc">${e?"切到「全部」看看":"答错的题会自动收集到这里，方便集中消灭"}</div></div>`;return`
    <div class="row between" style="margin-bottom:4px">
      <h1 class="page-title" style="margin:0">错题集</h1>
      <button class="icon-btn" data-act="toggle-edit" aria-label="批量管理">${q.edit?"✓":"☰"}</button>
    </div>
    <p class="muted small" style="margin:4px 0 14px">共 ${e} 道，消灭一题少一题</p>
    ${e?`<button class="btn btn-primary btn-block" data-act="practice" style="margin-bottom:14px">开始重练（${t.length} 题）</button>`:""}
    ${a}
    ${q.edit?`<div class="row between" style="margin-bottom:12px">
             <span class="muted small">已选 ${q.selected.size} 题</span>
             <button class="btn btn-sm btn-danger" data-act="remove-selected" ${q.selected.size?"":"disabled"}>删除</button>
           </div>`:""}
    ${s}`}async function ko(){await ut()}async function So(t,e){switch(t){case"subject":return q.subject=e.dataset.subject??"all",!0;case"toggle-edit":return q.edit=!q.edit,q.selected.clear(),!0;case"select":{const n=Number(e.dataset.id);return q.selected.has(n)?q.selected.delete(n):q.selected.add(n),!0}case"practice":return va().length?(await da(q.subject),!0):(b.info("没有可练的错题"),!0);case"remove":{const n=Number(e.dataset.id);try{await j.wrong.remove([n]),q.selected.delete(n),H("wrong"),await ut(!0),b.ok("已标记掌握，继续加油")}catch(a){b.error(a instanceof L?a.message:"操作失败")}return!0}case"remove-selected":{const n=[...q.selected];if(!n.length||!await at({title:"删除错题",message:`确定删除选中的 ${n.length} 道错题？`,danger:!0,okText:"删除"}))return!0;try{await j.wrong.remove(n),q.selected.clear(),H("wrong"),await ut(!0),b.ok("已删除")}catch(a){b.error(a instanceof L?a.message:"删除失败")}return!0}default:return!1}}const ht={home:{render:to,mount:eo,handle:no},bank:{render:cr,mount:ur,handle:pr,onInput:mr,reset:Vn},wrong:{render:xo,mount:ko,handle:So,reset:$o},fav:{render:Fr,mount:Wr,handle:Gr,reset:Br},me:{render:go,mount:vo,handle:yo}};let Ht=!1,pt=!1,me=!1,ge=!1;function ya(){return document.getElementById("app-root")}function Ao(){pt=!1,ya().innerHTML=`
    <div class="app-shell">
      <aside class="sidebar" aria-label="主导航">
        <div class="sidebar-brand">基准</div>
        <nav class="sidebar-nav">
          ${St.map(t=>`<button class="side-btn" data-act="tab" data-tab="${t.id}" aria-label="${t.label}">
                 <span class="side-ico">${t.icon}</span><span class="side-label">${t.label}</span>
               </button>`).join("")}
        </nav>
        <div class="sidebar-foot">
          <span class="side-user">${m.user?`@${m.user}`:"未登录"}</span>
          <span class="side-ver" title="构建时间">${Lo()}</span>
        </div>
      </aside>
      <header class="app-header">
        <div class="header-inner">
          <div class="brand">
            <span class="brand-dot"></span>
            <span class="brand-name">基准</span>
          </div>
          <button class="avatar" data-act="tab" data-tab="me" aria-label="我的">${(m.user||"?").slice(0,1).toUpperCase()}</button>
        </div>
      </header>
      <main id="view" class="view"></main>
      <nav class="tabbar" role="tablist" style="--tab-count:${St.length}">
        <span class="tab-ind" aria-hidden="true"></span>
        ${St.map(t=>`<button class="tab-btn" role="tab" data-act="tab" data-tab="${t.id}" aria-label="${t.label}">
               <span class="tab-ico">${t.icon}</span><span class="tab-label">${t.label}</span>
             </button>`).join("")}
      </nav>
    </div>`,Ht=!0}function Eo(){document.querySelectorAll(".tab-btn").forEach(e=>{const n=e.dataset.tab===m.tab;e.classList.toggle("is-active",n),e.setAttribute("aria-selected",String(n))}),document.querySelectorAll(".side-btn").forEach(e=>{const n=e.dataset.tab===m.tab;e.classList.toggle("is-active",n),e.setAttribute("aria-current",n?"page":"false")});const t=document.querySelector(".tabbar");if(t){const e=Math.max(0,St.findIndex(n=>n.id===m.tab));t.style.setProperty("--tab-index",String(e))}}function xn(t,e){const n=document.querySelector(t);if(!n)return;let a=!1,s=!1,r=!1,o=0,i=null,l;const u=d=>{const f=Array.from(n.querySelectorAll(".tab-btn, .side-btn"));if(!f.length)return 0;let g=0,y=Number.POSITIVE_INFINITY;return f.forEach((T,v)=>{const w=T.getBoundingClientRect(),x=e==="x"?w.left+w.width/2:w.top+w.height/2,k=Math.abs(d-x);k<y&&(y=k,g=v)}),g},c=()=>{if(!s&&(s=!0,n.classList.add("is-dragging"),i!==null))try{n.setPointerCapture(i)}catch{}};n.addEventListener("pointerdown",d=>{d.button===0&&(a=!0,s=!1,r=!1,i=d.pointerId,o=e==="x"?d.clientX:d.clientY,l=window.setTimeout(c,140))}),n.addEventListener("pointermove",d=>{if(!a)return;const f=e==="x"?d.clientX:d.clientY;if(!s){if(Math.abs(f-o)<6)return;c()}r=!0;const y=n.querySelectorAll(".tab-btn, .side-btn")[u(f)],T=St[u(f)],v=y?.dataset.tab??T?.id,w=St.find(x=>x.id===v)?.id;w&&w!==m.tab&&Ut(w)});const p=d=>{if(a){if(a=!1,l&&window.clearTimeout(l),n.classList.remove("is-dragging"),s)try{n.releasePointerCapture(d.pointerId)}catch{}if(i=null,r){const f=g=>{g.stopPropagation(),g.preventDefault()};n.addEventListener("click",f,{capture:!0,once:!0}),window.setTimeout(()=>n.removeEventListener("click",f,{capture:!0}),260)}}};n.addEventListener("pointerup",p),n.addEventListener("pointercancel",p)}function jo(){xn(".tabbar","x"),xn(".sidebar","y")}function To(){const t=document.getElementById("view");if(!t)return;const e=document.activeElement,n=!!(e&&t.contains(e)&&/^(INPUT|TEXTAREA)$/.test(e.tagName)),a=n?e.getAttribute("data-role"):null,s=n&&e instanceof HTMLInputElement?e.selectionStart:null,r=ht[m.tab]??ht.home;if(t.innerHTML=`<div class="view-inner">${r.render()}</div>`,Eo(),n&&a){const o=t.querySelector(`[data-role="${a}"]`);o&&(o.focus(),s!==null&&o.setSelectionRange&&o.setSelectionRange(s,s))}r.mount?.()}function et(){if(me){ge=!0;return}me=!0;try{if(!m.authed&&!m.token){pt=!0,Ht=!1,ya().innerHTML=hs();return}Ht||(Ao(),jo()),To()}finally{me=!1,ge&&(ge=!1,queueMicrotask(et))}}let be=!1;function Lo(){try{return"2026-12-02 10:15"}catch{return"dev"}}const Mo=typeof requestAnimationFrame=="function"?t=>requestAnimationFrame(t):t=>{setTimeout(t,16)};function kn(){be||(be=!0,Mo(()=>{be=!1,et()}))}async function $a(t){await t(),pt&&et()}function wa(t){const e=t.dataset.act??"";if(ba()&&t.closest(".exam")&&ga(t.dataset.ex??"",t))return;if(Or()&&t.closest(".quiz")){V(e,t).then(a=>{a||I("render")});return}if(e==="tab"){Ut(t.dataset.tab??"home");return}if(pt){$a(()=>Wn(e,t));return}const n=ht[m.tab]??ht.home;n.handle&&Promise.resolve(n.handle(e,t)).then(a=>{a&&et()})}function qo(t){const e=t.target;if(!e)return;const n=e.closest("[data-ex]");if(n&&ba()&&n.closest(".exam")){ga(n.dataset.ex??"",n);return}const a=e.closest("[data-act]");a&&(a.closest(".modal-layer")||wa(a))}function Sn(t){const e=t.target;if(!e)return;if(e.matches("[data-act]")&&e.type==="color"){wa(e);return}if(pt)return;const n=document.getElementById("view");if(!n||!n.contains(e))return;(ht[m.tab]??ht.home).onInput?.(e)&&e.getAttribute("data-role")==="search"&&et()}function Co(t){const e=t.target;!(e instanceof HTMLFormElement)||!e.matches("[data-form]")||(t.preventDefault(),pt&&$a(()=>Wn("submit",e)))}function No(){_e(),Ie(),as(()=>{Un(),Ht=!1,pt=!1,b.error("登录已过期，请重新登录"),I("auth")}),Wt("nav",()=>{Object.entries(ht).forEach(([t,e])=>{t!==m.tab&&e.reset?.()}),et()}),Wt("auth",()=>{Ht=!1,pt=!1,m.authed?(Vn(),et(),Promise.allSettled([nt(!0),ut(!0),Et(!0)])):et()}),Wt("render",kn),Wt("data",kn),document.addEventListener("click",qo),document.addEventListener("change",Sn),document.addEventListener("input",Sn),document.addEventListener("submit",Co),ha(),m.token&&(m.authed=!0),et(),m.token&&Promise.allSettled([nt(),ut(),Et()])}let An=!1,En=null;function _o(t=document.body){if(An)return;An=!0,En=t;let e=null;const n=()=>document.querySelector(".view")??En;function a(o){return o.scrollTop<=0}function s(o){return o.scrollTop+o.clientHeight>=o.scrollHeight-1}document.addEventListener("touchstart",o=>{const i=n();!i||o.touches.length!==1||o.target?.closest(".modal-layer, .quiz, input, textarea, .opts")||(e={id:o.touches[0].identifier,startY:o.touches[0].clientY,startScroll:i.scrollTop,dy:0,active:!1})},{passive:!0}),document.addEventListener("touchmove",o=>{if(!e)return;const i=n();if(!i)return;const l=[...o.touches].find(f=>f.identifier===e.id);if(!l)return;const u=l.clientY-e.startY;e.dy=u;const c=u>0&&a(i),p=u<0&&s(i);if(!c&&!p){e.active&&(i.style.transition="transform 200ms cubic-bezier(.22,1,.36,1)",i.style.transform="",e.active=!1);return}const d=Math.max(-96,Math.min(96,u*.42));i.style.transition="none",i.style.transform=`translateY(${d}px)`,e.active=!0,o.cancelable&&o.preventDefault()},{passive:!1});const r=()=>{if(!e)return;const o=n();e.active&&o&&(o.style.transition="transform 320ms cubic-bezier(.22,1.2,.36,1)",o.style.transform="",window.setTimeout(()=>{o&&(o.style.transition="")},340)),e=null};document.addEventListener("touchend",r,{passive:!0}),document.addEventListener("touchcancel",r,{passive:!0})}async function jn(){try{const t=await fetch(`/version.json?t=${Date.now()}`,{cache:"no-store"});if(!t.ok)return;const e=await t.json();if(!e.build||e.build==="2026-12-02 10:15")return;Io(e.build)}catch{}}function Io(t){if(document.querySelector(".update-bar"))return;const e=document.createElement("div");e.className="update-bar",e.innerHTML='<span>有新版本可用</span><button type="button">立即更新</button>',e.querySelector("button")?.addEventListener("click",async()=>{try{if("caches"in window){const n=await caches.keys();await Promise.all(n.map(a=>caches.delete(a)))}if("serviceWorker"in navigator){const n=await navigator.serviceWorker.getRegistrations();await Promise.all(n.map(a=>a.unregister()))}}catch{}location.replace(`${location.pathname}?v=${encodeURIComponent(t)}`)}),document.body.appendChild(e)}function Tn(){try{Ce(),_o(),No(),Ba(),window.setTimeout(()=>void jn(),1200),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&window.setTimeout(()=>void jn(),400)})}catch(t){console.error("[datum] 启动失败",t);const e=document.getElementById("app-root");e&&(e.innerHTML=`<div class="fatal"><h1>页面加载失败</h1><p>${String(t instanceof Error?t.message:t)}</p><button onclick="location.reload()">刷新重试</button></div>`)}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Tn,{once:!0}):Tn();
