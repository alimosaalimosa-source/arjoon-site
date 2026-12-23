(function(){"use strict";
var C=window.ARJOON_CONFIG,$=function(s){return document.querySelector(s)},f=$("#f"),e=f.elements;
function wa(t){return "https://wa.me/"+C.WHATSAPP_NUMBER+"?text="+encodeURIComponent(t)}
$("#waTop").href=wa("أهلاً، عايز أستفسر عن علب التمور المطبوعة");
var h="";for(var i=0;i<11;i++){var x=128+i*26.5,y=i%2?262:278;h+='<ellipse cx="'+x+'" cy="'+y+'" rx="17" ry="23" transform="rotate('+(i%2?20:-18)+' '+x+' '+y+')" fill="'+(i%3?"#8a4318":"#a65a22")+'"/><path d="M'+(x-6)+' '+(y-10)+'q5-7 10-3" stroke="#d99a5b" stroke-width="3" fill="none" stroke-linecap="round"/>'}
$("#dates").innerHTML=h;
var bn=$("#boxName");$("#nameTry").addEventListener("input",function(){var v=this.value.trim()||"تمور الواحة";bn.textContent=v;bn.setAttribute("font-size",v.length>16?28:v.length>12?34:42);if(!e.business.dataset.t)e.business.value=this.value.trim()});
e.business.addEventListener("input",function(){this.dataset.t=1});
C.GOVERNORATES.forEach(function(g){e.gov.add(new Option(g,g))});
var q=new URLSearchParams(location.search),src=q.get("src")||"";if(src)sessionStorage.setItem("aj_src",src);src=sessionStorage.getItem("aj_src")||"website";
function lat(v){return String(v).replace(/[٠-٩]/g,function(d){return "٠١٢٣٤٥٦٧٨٩".indexOf(d)})}
function id(){var r=sessionStorage.getItem("aj_rid");if(r)return r;var d=new Date(),p=function(n){return("0"+n).slice(-2)},c="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",a=new Uint32Array(5),s="";crypto.getRandomValues(a);a.forEach(function(n){s+=c[n%c.length]});r="AJ-"+String(d.getFullYear()).slice(2)+p(d.getMonth()+1)+p(d.getDate())+"-"+s;sessionStorage.setItem("aj_rid",r);return r}
function done(r,name,demo){sessionStorage.removeItem("aj_rid");f.hidden=true;$("#rid").textContent=r;$("#waOk").href=wa("أهلاً، أنا "+name+"، رقم طلبي في عرجون: "+r);$("#demo").hidden=!demo;$("#ok").hidden=false;$("#ok").focus()}
f.addEventListener("submit",function(ev){ev.preventDefault();var er=[],box=$("#err"),go=$("#go");[].forEach.call(e,function(x){x.classList.remove("bad")});
function bad(x,m){x.classList.add("bad");er.push(m)}
var ph=lat(e.phone.value).replace(/[\s\-()]/g,"").replace(/^(\+|00)?20(?=1)/,"0"),qty=parseInt(lat(e.qty.value).replace(/[,٬\s]/g,""),10);
if(e.name.value.trim().length<2)bad(e.name,"اكتب الاسم");
if(!/^01[0125]\d{8}$/.test(ph))bad(e.phone,"اكتب رقم موبايل مصري صحيح من 11 رقم");
if(!e.gov.value)bad(e.gov,"اختار المحافظة");if(!(qty>=1&&qty<=1000000))bad(e.qty,"اكتب عدد العلب");
if(!e.consent.checked)bad(e.consent,"لازم توافق على التواصل وسياسة الخصوصية");
box.hidden=!er.length;box.innerText=er.join("\n");if(er.length)return;
var r=id(),n=e.name.value.trim();if(e.website.value)return done(r,n,false);
var o={requestId:r,name:n,business:e.business.value.trim(),phone:ph,gov:e.gov.value,kind:e.kind.value,box:e.box.value,weight:e.weight.value,qty:qty,notes:e.notes.value.trim(),source:src};
if(!C.API_URL){if(location.hostname==="localhost")return done(r,n,true);box.textContent="استقبال الطلبات من الموقع لسه بيتجهز. كلمنا على واتساب ونسجل طلبك.";box.hidden=false;return}
go.disabled=true;go.textContent="جاري الإرسال…";
fetch(C.API_URL,{method:"POST",body:JSON.stringify({action:"quote",quote:o})}).then(function(x){return x.json()}).then(function(x){if(!x.ok)throw 0;done(r,n,false)}).catch(function(){go.disabled=false;go.textContent="ابعت الطلب";box.textContent="الطلب ماوصلش. جرّب تاني أو كلمنا على واتساب.";box.hidden=false})});
})();

/* عداد الزوار: يسجل فتح الصفحة برقم زائر عشوائي بدون بيانات شخصية. لاستبعاد جهازك افتح الموقع مرة بـ ?notrack=1 (وللرجوع ?notrack=0). */
(function () {
  function hit() {
    try {
      var api = (window.ARJOON_CONFIG || {}).API_URL, q = new URLSearchParams(location.search), nt = q.get("notrack"), LS = localStorage;
      if (nt === "1") LS.setItem("visit_off", "1");
      if (nt === "0") LS.removeItem("visit_off");
      if (LS.getItem("visit_off") || navigator.webdriver || !api || !window.fetch || /^(localhost|127\.)/.test(location.hostname)) return;
      var id = LS.getItem("visit_id"), isNew = !id;
      if (isNew) {
        id = Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(12)), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
        LS.setItem("visit_id", id);
      }
      var ref = "";
      try { ref = document.referrer ? new URL(document.referrer).hostname : ""; } catch (e) { ref = ""; }
      if (ref === location.hostname) ref = "";
      var src = q.get("src") || q.get("utm_source") || (/facebook|fb\.com/.test(ref) ? "facebook" : /google/.test(ref) ? "google" : ref);
      if (src) sessionStorage.setItem("visit_src", src); else src = sessionStorage.getItem("visit_src") || "";
      var page = location.pathname.replace(/^\/+|\/+$/g, "").replace(/(^|\/)index\.html$|\.html$/, "") || "index";
      fetch(api, { method: "POST", mode: "no-cors", keepalive: true, headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: "hit", v: id, p: page, s: src, r: ref, m: /Mobi|Android|iPhone/i.test(navigator.userAgent) ? 1 : 0, n: isNew ? 1 : 0 }) }).catch(function () {});
    } catch (e) { /* العداد لا يعطل الصفحة */ }
  }
  if (document.readyState === "complete") hit(); else window.addEventListener("load", hit);
})();
