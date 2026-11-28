/* Familien-Wichteln: gemeinsamer Code für Wunschzettel (index.html) und Admin-Seite (admin.html).
   Speicher: Firestore-Dokumente im Projekt posmaster-1fb94, per REST, ohne Schlüssel.
   Ein Index-Dokument listet die Wunsch-Runden; jede Runde ist ein eigenes Dokument.
   Jedes Dokument hält Einträge mit Zeitstempel t; beim Abgleich gewinnt pro Eintrag der neueste. */
(function(){
"use strict";
var W={};
W.BASE="https://firestore.googleapis.com/v1/projects/posmaster-1fb94/databases/(default)/documents/sync/";
W.INDEX_ID="vrzsr9en5wk2";
W.FIRST_ROUND={id:"hvfygadkm8jt",name:"Familien-Wichteln 2026",c:1795773600000};
W.LS="wichteln26:";
var ALPH="abcdefghjkmnpqrstuvwxyz23456789";
W.RID=/^[a-z0-9]{12}$/;W.KID=/^[a-z0-9]{10}$/;
W.ICON={
  edit:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  del:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/></svg>',
  link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/></svg>',
  more:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.3C1 8.5 3 5 6.6 5c2 0 3.5 1.1 4.4 2.5C11.9 6.1 13.4 5 15.4 5 19 5 21 8.5 19.6 11.7 17.5 16.4 12 21 12 21z"/></svg>',
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  gift:'<svg viewBox="0 0 40 40"><rect width="40" height="40" rx="10" fill="#0b2a1f"/><rect x="9" y="17" width="22" height="16" rx="2" fill="#d8324f"/><rect x="7" y="13" width="26" height="6" rx="2" fill="#e8445f"/><rect x="18" y="13" width="4" height="20" fill="#f2c94c"/><path d="M20 13c-3-6-9-6-7-2 1 2 7 2 7 2zm0 0c3-6 9-6 7-2-1 2-7 2-7 2z" fill="#f2c94c"/></svg>'
};
W.gid=function(n){var a=new Uint32Array(n||10);crypto.getRandomValues(a);return Array.prototype.map.call(a,function(x){return ALPH[x%ALPH.length];}).join("");};
W.now=function(){return Date.now();};
W.lsGet=function(k,d){try{var v=localStorage.getItem(W.LS+k);return v==null?d:v;}catch(_){return d;}};
W.lsSet=function(k,v){try{localStorage.setItem(W.LS+k,v);}catch(_){}};
W.$=function(id){return document.getElementById(id);};
W.el=function(tag,attrs,kids){var e=document.createElement(tag);if(attrs)for(var k in attrs){var v=attrs[k];if(v==null||v===false)continue;
  if(k==="text")e.textContent=v;else if(k==="on")for(var ev in v)e.addEventListener(ev,v[ev]);else if(k==="cls")e.className=v;else if(k==="icon")e.innerHTML=W.ICON[v];else e.setAttribute(k,v===true?"":v);}
  (kids||[]).forEach(function(c){if(c!=null)e.appendChild(typeof c==="string"?document.createTextNode(c):c);});return e;};
W.cut=function(s,n){return String(s==null?"":s).trim().slice(0,n);};
W.safeUrl=function(u){u=W.cut(u,600);if(!u)return "";if(!/^https?:\/\//i.test(u))u="https://"+u;try{var x=new URL(u);return (x.protocol==="https:"||x.protocol==="http:")&&/\.[a-z]{2,}$/i.test(x.hostname)?x.href:"";}catch(_){return "";}};
W.host=function(u){try{return new URL(u).hostname.replace(/^www\./,"");}catch(_){return "Link";}};
W.pathOf=function(u){try{var x=new URL(u);var p=decodeURIComponent(x.pathname).replace(/\/+$/,"");return p&&p!=="/"?p:"";}catch(_){return "";}};
W.euro=function(v){v=String(v||"").trim().replace(/\s*(€|eur|euro)\s*$/i,"").trim();return v?v+" €":"";};
W.day=function(t){return new Date(t).toLocaleDateString("de-DE",{day:"numeric",month:"long",year:"numeric"});};
W.email=function(v){v=W.cut(v,120);return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)?v:"";};
/* Freitext oder Link: eine URL im Text wird zum Link, der Rest bleibt Text. */
var URLRE=/(https?:\/\/[^\s]+|www\.[^\s]+|\b[a-z0-9-]+(\.[a-z0-9-]+)*\.(de|com|at|ch|net|org|eu|shop|co\.uk|io)(\/[^\s]*)?)/i;
W.parseWish=function(v){v=W.cut(v,700);var m=v.match(URLRE);if(!m)return {title:W.cut(v,140),link:""};
  var link=W.safeUrl(m[0].replace(/[),.;!?]+$/,""));if(!link)return {title:W.cut(v,140),link:""};
  var rest=W.cut(v.replace(m[0],"").replace(/\s{2,}/g," ").replace(/^[\s:–-]+|[\s:–-]+$/g,""),140);
  return {title:rest,link:link};};
W.wishText=function(w){return [w.title,w.link].filter(Boolean).join(" ");};

/* ---------- Zusammenführen pro Eintrag ---------- */
function mergeMap(a,b){var m={};[a,b].forEach(function(X){Object.keys(X).forEach(function(k){var o=m[k];if(!o||X[k].t>o.t)m[k]=X[k];});});
  var old=W.now()-60*864e5;Object.keys(m).forEach(function(k){if(m[k].del&&m[k].t<old)delete m[k];});return m;}
function canonOf(S,keys){return JSON.stringify(keys.map(function(k){var M=S[k];return Object.keys(M).sort().map(function(i){return [i,M[i].t];});}));}
W.mergeMap=mergeMap;W.canonOf=canonOf;
var cut=W.cut,KID=W.KID,RID=W.RID;

/* Wunsch-Runde: Budget, Personen, Wünsche */
W.ROUND={
  empty:function(){return {budget:{v:"",t:0},people:{},wishes:{}};},
  clean:function(j){var S=W.ROUND.empty();if(!j||typeof j!=="object")return S;
    if(j.budget&&typeof j.budget.t==="number")S.budget={v:cut(j.budget.v,60),t:j.budget.t};
    var P=j.people||{},Wi=j.wishes||{};
    Object.keys(P).forEach(function(k){var p=P[k];if(!KID.test(k)||!p||typeof p.t!=="number")return;S.people[k]={name:cut(p.name,40),t:p.t,del:!!p.del};});
    Object.keys(Wi).forEach(function(k){var w=Wi[k];if(!KID.test(k)||!w||typeof w.t!=="number")return;
      var note=cut(w.note,500);if(w.price&&note.indexOf(String(w.price))<0)note=cut((note?note+"\n":"")+"ca. "+cut(w.price,30),500);
      S.wishes[k]={p:cut(w.p,10),title:cut(w.title,140),link:W.safeUrl(w.link),note:note,c:+w.c||w.t,t:w.t,del:!!w.del};});
    return S;},
  merge:function(A,B){return {budget:A.budget.t>=B.budget.t?A.budget:B.budget,people:mergeMap(A.people,B.people),wishes:mergeMap(A.wishes,B.wishes)};},
  canon:function(S){return JSON.stringify([S.budget.t,canonOf(S,["people","wishes"])]);},
  body:function(S){return JSON.stringify({v:3,budget:S.budget,people:S.people,wishes:S.wishes});}
};
/* Liste der Wunsch-Runden fürs Hauptmenü */
W.INDEX={
  empty:function(){return {rounds:{}};},
  clean:function(j){var S=W.INDEX.empty();var R=(j&&j.rounds)||{};
    Object.keys(R).forEach(function(k){var r=R[k];if(!RID.test(k)||!r||typeof r.t!=="number")return;S.rounds[k]={name:cut(r.name,60),c:+r.c||r.t,t:r.t,del:!!r.del};});
    return S;},
  merge:function(A,B){return {rounds:mergeMap(A.rounds,B.rounds)};},
  canon:function(S){return canonOf(S,["rounds"]);},
  body:function(S){return JSON.stringify({v:1,rounds:S.rounds});}
};
/* Admin: Gruppen, Teilnehmer (mit E-Mail und Partner), Auslosungen */
W.ADMIN={
  empty:function(){return {groups:{},people:{},draws:{}};},
  clean:function(j){var S=W.ADMIN.empty();if(!j||typeof j!=="object")return S;
    var G=j.groups||{},P=j.people||{},D=j.draws||{};
    Object.keys(G).forEach(function(k){var g=G[k];if(!KID.test(k)||!g||typeof g.t!=="number")return;
      S.groups[k]={name:cut(g.name,60),c:+g.c||g.t,t:g.t,del:!!g.del,noPartners:g.noPartners!==false,avoidLast:g.avoidLast!==false,
        subject:cut(g.subject,200),message:cut(g.message,3000)};});
    Object.keys(P).forEach(function(k){var p=P[k];if(!KID.test(k)||!p||typeof p.t!=="number")return;
      S.people[k]={g:cut(p.g,10),name:cut(p.name,40),email:W.email(p.email),partner:KID.test(p.partner||"")?p.partner:"",c:+p.c||p.t,t:p.t,del:!!p.del};});
    Object.keys(D).forEach(function(k){var d=D[k];if(!KID.test(k)||!d||typeof d.t!=="number")return;
      var pairs={},sent={};Object.keys(d.pairs||{}).forEach(function(a){if(KID.test(a)&&KID.test(d.pairs[a]))pairs[a]=d.pairs[a];});
      Object.keys(d.sent||{}).forEach(function(a){if(KID.test(a)&&typeof d.sent[a]==="number")sent[a]=d.sent[a];});
      S.draws[k]={g:cut(d.g,10),name:cut(d.name,60),budget:cut(d.budget,60),round:RID.test(d.round||"")?d.round:"",c:+d.c||d.t,t:d.t,del:!!d.del,pairs:pairs,sent:sent};});
    return S;},
  merge:function(A,B){return {groups:mergeMap(A.groups,B.groups),people:mergeMap(A.people,B.people),draws:mergeMap(A.draws,B.draws)};},
  canon:function(S){return canonOf(S,["groups","people","draws"]);},
  body:function(S){return JSON.stringify({v:1,groups:S.groups,people:S.people,draws:S.draws});}
};

/* ---------- Ein Dokument mit Abgleich ----------
   hooks: render(), isCur(store), setSt(state,text), getSt() */
W.Store=function(id,kind,hooks){
  var lsGet=W.lsGet,lsSet=W.lsSet,now=W.now;
  function isCur(){return hooks.isCur?hooks.isCur(s):true;}
  function setSt(a,b){if(hooks.setSt)hooks.setSt(a,b);}
  var s={id:id,kind:kind,loaded:false,busy:false,again:false,dirty:lsGet("dirty:"+id,"")==="1",fresh:{},waiters:[],
    S:(function(){try{return kind.clean(JSON.parse(lsGet("cache:"+id,"null")));}catch(_){return kind.empty();}})()};
  s.change=function(fn){fn(s.S);s.dirty=true;lsSet("dirty:"+id,"1");lsSet("cache:"+id,JSON.stringify(s.S));if(hooks.render)hooks.render();s.sync();};
  /* Promise, die erfüllt wird, sobald alles gespeichert ist (für die Admin-Seite). */
  s.saved=function(){return new Promise(function(ok,no){if(!s.dirty&&!s.busy&&s.loaded)return ok();s.waiters.push({ok:ok,no:no});s.sync();});};
  function settle(err){var w=s.waiters;if(err&&s.dirty){s.waiters=[];w.forEach(function(x){x.no(err);});return;}
    if(!s.dirty&&!s.busy){s.waiters=[];w.forEach(function(x){x.ok();});}}
  s.sync=function(){
    if(s.busy){s.again=true;return;}
    if(navigator.onLine===false){if(isCur())setSt("offline",s.dirty?"Offline · wird später gespeichert":"Offline");settle(new Error("offline"));return;}
    s.busy=true;var wasDirty=s.dirty;if(wasDirty&&isCur())setSt("sync","Speichert …");
    var tries=0,url=W.BASE+id;
    (function attempt(){
      fetch(url,{cache:"no-store"}).then(function(r){
        if(r.status===404)return {exists:false,S:kind.empty()};
        if(!r.ok)throw new Error("GET "+r.status);
        return r.json().then(function(d){var j=null;try{j=JSON.parse(d.fields.data.stringValue);}catch(_){}return {exists:true,updateTime:d.updateTime,S:kind.clean(j)};});
      }).then(function(R){
        var before=kind.canon(s.S),M=kind.merge(s.S,R.S);
        if(M.wishes&&s.loaded)Object.keys(M.wishes).forEach(function(k){if(!M.wishes[k].del&&(!s.S.wishes[k]||s.S.wishes[k].t<M.wishes[k].t))s.fresh[k]=1;});
        s.S=M;lsSet("cache:"+id,JSON.stringify(M));
        if(kind.canon(M)!==before||!s.loaded){s.loaded=true;if(hooks.render)hooks.render();}
        if(R.exists&&kind.canon(M)===kind.canon(R.S)){s.dirty=false;lsSet("dirty:"+id,"");return;}
        if(!R.exists&&!s.dirty)return;
        var pre=R.exists?"?currentDocument.updateTime="+encodeURIComponent(R.updateTime):"?currentDocument.exists=false";
        return fetch(url+pre,{method:"PATCH",headers:{"Content-Type":"application/json"},
          body:JSON.stringify({fields:{data:{stringValue:kind.body(M)},updated:{integerValue:String(now())}}})}).then(function(r){
          if((r.status===400||r.status===409||r.status===412)&&tries<4){tries++;return new Promise(function(ok){setTimeout(ok,200+Math.random()*500);}).then(attempt);}
          if(!r.ok)throw new Error("PATCH "+r.status);
          s.dirty=false;lsSet("dirty:"+id,"");
        });
      }).then(function(){s.busy=false;if(isCur()&&(wasDirty||(hooks.getSt&&hooks.getSt()!=="ok")))setSt("ok","Gespeichert");
        if(s.again){s.again=false;s.sync();}else settle();},
      function(e){s.busy=false;if(window.console)console.warn(e);
        if(isCur())setSt(navigator.onLine===false?"offline":"error",s.dirty?"Nicht gespeichert · neuer Versuch läuft":"Keine Verbindung · neuer Versuch läuft");
        settle(e);setTimeout(s.sync,8000);});
    })();
  };
  return s;
};

/* ---------- Auslosung ----------
   people: [{id, partner}], opts: {noPartners, last:{giver:receiver}}
   Liefert {giver:receiver} oder null, wenn die Regeln keine Lösung zulassen. */
W.draw=function(people,opts){
  var ids=people.map(function(p){return p.id;}),by={};people.forEach(function(p){by[p.id]=p;});
  if(ids.length<2)return null;
  function ok(g,r){if(g===r)return false;if(opts.noPartners&&by[g].partner&&by[g].partner===r)return false;
    if(opts.last&&opts.last[g]===r)return false;return true;}
  function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
  var options={};ids.forEach(function(g){options[g]=shuffle(ids.filter(function(r){return ok(g,r);}));});
  var order=shuffle(ids).sort(function(a,b){return options[a].length-options[b].length;});
  var used={},res={},steps=0;
  function go(i){if(i===order.length)return true;if(++steps>200000)return false;var g=order[i],o=options[g];
    for(var k=0;k<o.length;k++){var r=o[k];if(used[r])continue;used[r]=1;res[g]=r;if(go(i+1))return true;delete used[r];delete res[g];}
    return false;}
  return go(0)?res:null;
};
/* Eine neue Wunsch-Runde mit vorausgefüllten Namen anlegen. Gibt die Runden-ID zurück. */
W.createRound=function(name,names,budget,hooks){
  var rid=W.gid(12),t=W.now();
  var idx=W.Store(W.INDEX_ID,W.INDEX,hooks||{}),rd=W.Store(rid,W.ROUND,hooks||{});
  rd.change(function(S){names.forEach(function(n,i){S.people[W.gid()]={name:n,t:t+i,del:false};});if(budget)S.budget={v:W.euro(budget),t:t};});
  idx.change(function(S){S.rounds[rid]={name:name,c:t,t:t,del:false};});
  return Promise.all([rd.saved(),idx.saved()]).then(function(){return rid;});
};
W.roundUrl=function(rid){return new URL("./#"+rid,location.href).href;};
window.Wichteln=W;
})();
